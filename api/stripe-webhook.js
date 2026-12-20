'use strict';
/* Stripe webhook: POST /api/stripe-webhook
   Point a Stripe webhook endpoint (test mode: dashboard.stripe.com/test/
   webhooks) at this URL subscribed to checkout.session.completed, and set
   its signing secret as STRIPE_WEBHOOK_SECRET. The raw body is verified
   (HMAC-SHA256, timing-safe, 5-minute timestamp tolerance) before any JSON
   is trusted; the secret is never returned or logged. When the secret is
   unset this returns 503 {configured:false} and nothing is confirmed.
   A paid session confirms its pending_payment booking exactly once
   (conditional UPDATE): repeats/concurrent deliveries and the browser
   stripeReturn path cannot double-award points or double-send email.
   Non-matching events are acked 200 so Stripe does not retry them for days. */
const H = require('./_hotel');
const hotelApi = require('./hotel'); // queueOrSendEmail (confirmation email)

function send(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(obj));
}

function createHandler(deps) {
  deps = deps || {};
  return async (req, res) => {
    try {
      if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return send(res, 405, { ok: false, error: 'Method not allowed' });
      }
      const raw = await H.readRawBody(req);
      const verified = H.verifyStripeWebhook(raw,
        req.headers && req.headers['stripe-signature'],
        { env: deps.env, toleranceSec: deps.toleranceSec, nowSec: deps.nowSec });
      if (!verified.configured)
        return send(res, 503, { ok: false, configured: false, error: verified.note });
      const event = verified.event;
      if (!event || event.type !== 'checkout.session.completed')
        return send(res, 200, { ok: true, received: true, ignored: true, type: (event && event.type) || null });
      const session = (event.data && event.data.object) || {};
      if (session.payment_status !== 'paid')
        return send(res, 200, { ok: true, received: true, confirmed: false, reason: 'payment_status is not paid' });

      const db = deps.db || H.getPool();
      if (!db)
        return send(res, 503, { ok: false, configured: false, error: 'Database not configured (DATABASE_URL unset)' });
      if (!deps.db) await H.ensureDb(db);

      const ref = (session.metadata && session.metadata.booking_code) || session.client_reference_id || null;
      const cols = `b.*,h.name AS hotel_name,h.city AS hotel_city,r.name AS room_name
        FROM bookings b JOIN hotels h ON h.id=b.hotel_id JOIN rooms r ON r.id=b.room_id`;
      let b = null;
      if (ref) b = (await db.query(`SELECT ${cols} WHERE b.code=$1`, [ref])).rows[0] || null;
      if (!b && session.id)
        b = (await db.query(`SELECT ${cols} WHERE b.stripe_session_id=$1`, [session.id])).rows[0] || null;
      if (!b)
        return send(res, 200, { ok: true, received: true, confirmed: false, reason: 'booking not found' });
      if (b.status === 'confirmed' && b.payment_status === 'paid')
        return send(res, 200, { ok: true, received: true, confirmed: true, alreadyConfirmed: true, bookingCode: b.code });
      if (b.status !== 'pending_payment')
        return send(res, 200, { ok: true, received: true, confirmed: false, bookingCode: b.code, reason: 'booking is ' + b.status });
      if (b.stripe_session_id && session.id && b.stripe_session_id !== session.id)
        return send(res, 200, { ok: true, received: true, confirmed: false, bookingCode: b.code, reason: 'Stripe session does not match this booking' });
      if (session.currency && session.currency !== 'gbp')
        return send(res, 200, { ok: true, received: true, confirmed: false, bookingCode: b.code, reason: 'Stripe currency does not match booking currency' });
      if (session.amount_total != null && session.amount_total !== Math.round(Number(b.total) * 100))
        return send(res, 200, { ok: true, received: true, confirmed: false, bookingCode: b.code, reason: 'Stripe amount does not match booking total' });

      // Only the first delivery (or browser return) wins this transition.
      const upd = (await db.query(
        "UPDATE bookings SET status='confirmed',payment_status='paid',stripe_session_id=$1,points_awarded=true WHERE id=$2 AND status='pending_payment' RETURNING *",
        [session.id || b.stripe_session_id, b.id])).rows[0];
      if (!upd)
        return send(res, 200, { ok: true, received: true, confirmed: true, alreadyConfirmed: true, bookingCode: b.code });

      if (b.user_id && !b.points_awarded && b.points_earned) {
        await db.query('UPDATE users SET loyalty_points=loyalty_points+$1 WHERE id=$2', [b.points_earned, b.user_id]);
        await db.query('INSERT INTO notifications(user_id,kind,body) VALUES($1,$2,$3)',
          [b.user_id, 'booking', `Booking ${b.code} confirmed at ${b.hotel_name}. +${b.points_earned} loyalty points.`]);
      }
      const site = await H.getSite(db);
      const testMode = session.livemode === false;
      const email = await hotelApi.queueOrSendEmail(db, {
        booking: upd, hotelName: b.hotel_name, roomName: b.room_name, city: b.hotel_city,
        siteName: site.siteName, env: deps.env,
        paymentNote: testMode ? 'Stripe TEST payment completed — no real money was taken.' : 'Stripe payment completed.',
      });
      await H.logApi(db, 'POST', '/api/stripe-webhook', 'stripe_webhook', 200,
        'checkout.session.completed confirmed ' + b.code);
      return send(res, 200, {
        ok: true, received: true, confirmed: true, bookingCode: b.code,
        email: { sent: !!email.sent, queued: !!email.queued },
      });
    } catch (e) {
      return send(res, e.status || 500, { ok: false, error: H.stripSecrets(e.message, deps.env) });
    }
  };
}

module.exports = createHandler();
module.exports.createHandler = createHandler; // test hook: inject db/env
/* Web-standard handler: Vercel routes named method exports with a Web
   Request, whose arrayBuffer() yields the exact signed bytes. (The legacy
   Node handler above remains for tests/local use; on Vercel its req.body
   is pre-parsed JSON, which cannot verify the Stripe signature.) */
async function webHandler(request) {
  const raw = request.method === 'POST'
    ? Buffer.from(await request.arrayBuffer()) : Buffer.alloc(0);
  const headers = {};
  request.headers.forEach((v, k) => { headers[k.toLowerCase()] = v; });
  let status = 500;
  let payload = '{"ok":false,"error":"Internal error"}';
  const res = {
    statusCode: 200,
    setHeader() {},
    end(body) { status = this.statusCode; payload = body; },
  };
  await module.exports({ method: request.method, headers, body: raw }, res);
  return new Response(payload, {
    status, headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
module.exports.POST = webHandler;
module.exports.GET = webHandler;
module.exports.config = { api: { bodyParser: false } }; // raw body for signature verification
