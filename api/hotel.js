'use strict';
const H=require('./_hotel'); const crypto=require('crypto');
function send(res,status,obj){ res.statusCode=status; res.setHeader('Content-Type','application/json'); res.end(JSON.stringify(obj)); }
async function readBody(req){ if(req.body&&typeof req.body==='object') return req.body;
 let data=''; for await(const chunk of req) data+=chunk; try{return JSON.parse(data||'{}');}catch(e){return {};} }
async function currentUser(db,req,body){ const token=(req.headers&&req.headers['x-session-token'])||(body&&body.token)||'';
 if(!token||!db) return null;
 const r=await db.query('SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=$1 AND s.expires_at>now()',[H.sha256(token)]);
 return r.rows[0]||null; }
module.exports=async(req,res)=>{
 const url=new URL(req.url,'http://x'); const action=url.searchParams.get('action')||'';
 const body=req.method==='POST'?await readBody(req):{};
 const act=action||body.action||'status'; const db=H.getPool();
 let status=200;
 try{
  if(!db){ // demo/offline: serve defaults so frontend can fall back
    if(act==='weather'||act==='attractions'){ const seed=seedHotel(url,body);
      if(act==='attractions') return send(res,200,{ok:true,demo:true,city:seed.city,attractions:H.attractionsFor(seed.city)});
      return send(res,200,{ok:true,demo:true,hotel:seed.name,city:seed.city,weather:await H.fetchWeather(seed.lat,seed.lng)}); }
    if(act==='stayCompare') return send(res,200,{ok:true,demo:true,
      compare:H.stayQuoteCompare(H.seedHotelsWithRooms(),{...Object.fromEntries(url.searchParams),...body,site:H.mergeSite(null)})});
    if(act==='itinerary'){ const seed=seedHotel(url,body);
      return send(res,200,{ok:true,demo:true,itinerary:H.itineraryFor(body.city||url.searchParams.get('city')||seed.city,body.days||url.searchParams.get('days'))}); }
    if(act==='roomRecommend') return send(res,200,{ok:true,demo:true,
      recommendation:H.roomRecommendation(H.seedHotelsWithRooms(),{...Object.fromEntries(url.searchParams),...body})});
    if(act==='stayBudget') return send(res,200,{ok:true,demo:true,
      plan:H.stayBudgetPlan(H.seedHotelsWithRooms(),{...Object.fromEntries(url.searchParams),...body})});
    if(act==='packingList') return send(res,200,{ok:true,demo:true,
      packing:H.packingList({...Object.fromEntries(url.searchParams),...body})});
    if(act==='cancellationRefund') return send(res,200,{ok:true,demo:true,
      refund:H.cancellationRefund({...Object.fromEntries(url.searchParams),...body})});
    if(act==='amenityCoverage') return send(res,200,{ok:true,demo:true,
      coverage:H.amenityCoverage(H.seedHotelsWithRooms(),{...Object.fromEntries(url.searchParams),...body})});
    if(act==='site'||act==='status') return send(res,200,{ok:true,demo:true,site:H.mergeSite(null),integrations:H.integrationsStatus(),message:'DATABASE_URL not set — demo mode'});
    return send(res,503,{ok:false,demo:true,error:'Database not configured (demo mode)'}); }
  await H.ensureDb(db); const site=await H.getSite(db);
  const admin=H.isAdmin(req,body);
  const needAdmin=()=>{ if(!admin) throw Object.assign(new Error(process.env.ADMIN_PASSWORD?'Admin password required':'ADMIN_PASSWORD not set (fail-closed)'),{status:401}); };
  const q=(s,p)=>db.query(s,p);
  let out;
  switch(act){
   case 'status': out={ok:true,demo:true,demoPayment:true,databaseLive:true,demoNote:'Demo reservation software — demo/Stripe-test payment only, no real payment is taken.',site,integrations:H.integrationsStatus()}; break;
   case 'site': out={ok:true,site,integrations:H.integrationsStatus()}; break;
   case 'updateSite': needAdmin(); { const merged=H.mergeSite(body.site||{});
     await q('INSERT INTO site_content(id,content,updated_at) VALUES(1,$1,now()) ON CONFLICT(id) DO UPDATE SET content=$1,updated_at=now()',[JSON.stringify(merged)]);
     out={ok:true,site:merged}; } break;
   case 'hotels': { const city=(url.searchParams.get('city')||body.city||'').toLowerCase();
     const stars=parseInt(url.searchParams.get('stars')||body.stars||'0',10);
     const maxPrice=parseFloat(url.searchParams.get('maxPrice')||body.maxPrice||'0');
     const amen=(url.searchParams.get('amenities')||body.amenities||'').split(',').filter(Boolean);
     let rows=(await q(`SELECT h.*,COALESCE(AVG(r.rating),0)::float AS rating,COUNT(r.id)::int AS review_count
       FROM hotels h LEFT JOIN reviews r ON r.hotel_id=h.id AND r.approved WHERE h.active GROUP BY h.id ORDER BY h.stars DESC,h.base_price`)).rows;
     rows=rows.filter(h=>(!city||(h.city+' '+h.country+' '+h.name).toLowerCase().includes(city))
       &&(!stars||h.stars>=stars)&&(!maxPrice||Number(h.base_price)<=maxPrice)
       &&amen.every(a=>(h.amenities||'').split(',').includes(a)));
     out={ok:true,hotels:rows}; } break;
   case 'hotel': { const id=parseInt(url.searchParams.get('id')||body.id,10);
     const h=(await q('SELECT * FROM hotels WHERE id=$1',[id])).rows[0]; if(!h) throw Object.assign(new Error('Hotel not found'),{status:404});
     const rooms=(await q('SELECT * FROM rooms WHERE hotel_id=$1 AND active ORDER BY price',[id])).rows;
     const reviews=(await q('SELECT * FROM reviews WHERE hotel_id=$1 AND approved ORDER BY created_at DESC LIMIT 50',[id])).rows;
     out={ok:true,hotel:h,rooms,reviews}; } break;
   case 'availability': { const roomId=parseInt(body.roomId||url.searchParams.get('roomId'),10);
     const ci=body.checkIn||url.searchParams.get('checkIn'),co=body.checkOut||url.searchParams.get('checkOut');
     const room=(await q('SELECT * FROM rooms WHERE id=$1',[roomId])).rows[0]; if(!room) throw Object.assign(new Error('Room not found'),{status:404});
     const booked=(await q(`SELECT COALESCE(SUM(rooms_count),0)::int AS n FROM bookings WHERE room_id=$1 AND status IN('confirmed','checked_in','pending_payment') AND check_in<$3 AND check_out>$2`,[roomId,ci,co])).rows[0].n;
     const occupancy=room.total_units?booked/room.total_units:0;
     out={ok:true,available:Math.max(0,room.total_units-booked),totalUnits:room.total_units,occupancyRate:+occupancy.toFixed(2),
       price:H.priceBooking({roomPrice:Number(room.price),checkIn:ci,checkOut:co,rooms:body.rooms,addons:body.addons,promoCode:body.promoCode,site,occupancy})}; } break;
   case 'priceCalendar': { const roomId=parseInt(body.roomId||url.searchParams.get('roomId'),10);
     const room=(await q('SELECT * FROM rooms WHERE id=$1',[roomId])).rows[0]; if(!room) throw Object.assign(new Error('Room not found'),{status:404});
     const start=new Date(); start.setUTCDate(1);
     const occRows=(await q(`SELECT check_in,check_out,rooms_count FROM bookings WHERE room_id=$1 AND status IN('confirmed','checked_in','pending_payment') AND check_out>$2`,[roomId,start.toISOString().slice(0,10)])).rows;
     const days=[]; for(let i=0;i<42;i++){ const d=new Date(start); d.setUTCDate(start.getUTCDate()+i);
       const ds=d.toISOString().slice(0,10);
       const booked=occRows.filter(b=>String(b.check_in).slice(0,10)<=ds&&String(b.check_out).slice(0,10)>ds)
         .reduce((a,b)=>a+b.rooms_count,0);
       const occupancy=room.total_units?booked/room.total_units:0;
       const f=H.dynamicFactor(ds,occupancy);
       days.push({date:ds,price:Math.round(Number(room.price)*f.factor),factor:f.factor,weekend:f.weekend,season:f.season,occupancyFactor:f.occupancy,occupancyRate:+occupancy.toFixed(2)}); }
     out={ok:true,days,dynamicPricing:true}; } break;
   case 'register': { const {name,email,password}=body;
     if(!name||!/.+@.+\..+/.test(email||'')||String(password||'').length<6) throw Object.assign(new Error('Name, valid email and 6+ char password required'),{status:400});
     const u=(await q('INSERT INTO users(name,email,pass_hash) VALUES($1,$2,$3) RETURNING id,name,email,loyalty_points',[name,String(email).toLowerCase(),H.hashPassword(password)])).rows[0];
     out={ok:true,user:u,...await makeSession(db,u)}; } break;
   case 'login': { const u=(await q('SELECT * FROM users WHERE email=$1',[String(body.email||'').toLowerCase()])).rows[0];
     if(!u||!H.verifyPassword(body.password||'',u.pass_hash)) throw Object.assign(new Error('Invalid email or password'),{status:401});
     out={ok:true,user:{id:u.id,name:u.name,email:u.email,loyalty_points:u.loyalty_points},...await makeSession(db,u)}; } break;
   case 'me': { const u=await currentUser(db,req,body); if(!u) throw Object.assign(new Error('Not signed in'),{status:401});
     out={ok:true,user:{id:u.id,name:u.name,email:u.email,loyalty_points:u.loyalty_points},
       notifications:(await q('SELECT * FROM notifications WHERE user_id=$1 ORDER BY created_at DESC LIMIT 20',[u.id])).rows}; } break;
   case 'book': { const room=(await q('SELECT r.*,h.name AS hotel_name,h.city AS hotel_city FROM rooms r JOIN hotels h ON h.id=r.hotel_id WHERE r.id=$1',[parseInt(body.roomId,10)])).rows[0];
     if(!room) throw Object.assign(new Error('Room not found'),{status:404});
     if(!body.guestName||!/.+@.+\..+/.test(body.guestEmail||'')) throw Object.assign(new Error('Guest name and valid email required'),{status:400});
     // server recomputes price (dynamic + group + gift card); demo card never sent/stored.
     // Stripe: Checkout Session created server-side; booking stays pending_payment until verified return.
     const booked=(await q(`SELECT COALESCE(SUM(rooms_count),0)::int AS n FROM bookings WHERE room_id=$1 AND status IN('confirmed','checked_in','pending_payment') AND check_in<$3 AND check_out>$2`,[room.id,body.checkIn,body.checkOut])).rows[0].n;
     const occupancy=room.total_units?booked/room.total_units:0;
     let gift=null;
     if(body.giftCardCode){ gift=(await q('SELECT * FROM gift_cards WHERE upper(code)=upper($1)',[String(body.giftCardCode).trim()])).rows[0];
       if(!gift||Number(gift.balance)<=0||gift.status!=='active') throw Object.assign(new Error('Gift card invalid or empty'),{status:400}); }
     const price=H.priceBooking({roomPrice:Number(room.price),checkIn:body.checkIn,checkOut:body.checkOut,rooms:body.rooms,addons:body.addons,promoCode:body.promoCode,site,occupancy,giftCardBalance:gift?Number(gift.balance):0});
     if(booked+price.rooms>room.total_units) throw Object.assign(new Error('No rooms available for those dates'),{status:409});
     if(price.isGroup&&body.company!==undefined&&String(body.company).length>120) throw Object.assign(new Error('Company name too long'),{status:400});
     const integ=H.integrationsStatus();
     const wantStripe=body.paymentMethod==='stripe';
     const useStripe=wantStripe&&integ.stripeConfigured&&price.total>0;
     const user=await currentUser(db,req,body); const code='LH-'+crypto.randomBytes(4).toString('hex').toUpperCase();
     const b=(await q(`INSERT INTO bookings(code,user_id,hotel_id,room_id,guest_name,guest_email,check_in,check_out,guests,rooms_count,addons,promo_code,subtotal,discount,tax,total,points_earned,company,is_group,gift_card_code,gift_amount,dynamic_multiplier,status,payment_status,payment_provider,points_awarded,special_requests,arrival_time)
       VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24,$25,$26,$27,$28) RETURNING *`,
       [code,user?user.id:null,room.hotel_id,room.id,body.guestName,body.guestEmail,body.checkIn,body.checkOut,parseInt(body.guests,10)||1,price.rooms,JSON.stringify(price.addons),price.promo,price.subtotal,price.discount,price.tax,price.total,price.points,
        price.isGroup?(String(body.company||'').slice(0,120)||null):null,price.isGroup,gift?gift.code:null,price.giftCardApplied,price.dynamic.avgMultiplier,
        useStripe?'pending_payment':'confirmed',useStripe?'pending':'demo_paid',useStripe?'stripe':'demo',!useStripe,
        String(body.specialRequests||'').slice(0,500)||null,H.cleanArrivalTime(body.arrivalTime)])).rows[0];
     if(gift&&price.giftCardApplied>0){ const upd=(await q(`UPDATE gift_cards SET balance=balance-$1,status=CASE WHEN balance-$1<=0 THEN 'redeemed' ELSE status END WHERE id=$2 AND balance>=$1 RETURNING balance`,[price.giftCardApplied,gift.id])).rows[0];
       if(!upd) throw Object.assign(new Error('Gift card balance changed, please retry'),{status:409}); }
     if(useStripe){
       try{ const checkout=await H.createStripeCheckout({booking:b,hotelName:room.hotel_name,roomName:room.name,origin:body.origin});
         const upd=(await q('UPDATE bookings SET stripe_session_id=$1 WHERE id=$2 RETURNING *',[checkout.sessionId,b.id])).rows[0];
         out={ok:true,booking:upd,price,demoPayment:false,stripe:{configured:true,testMode:checkout.testMode,sessionId:checkout.sessionId,checkoutUrl:checkout.checkoutUrl},
          email:{configured:integ.emailConfigured,queued:false,sent:false,note:'Confirmation email sends after Stripe payment completes.'}};
       }catch(e){ await refundGift(db,b); await q("UPDATE bookings SET status='cancelled',payment_status='failed' WHERE id=$1",[b.id]); throw e; }
     }else{
       if(user){ await q('UPDATE users SET loyalty_points=loyalty_points+$1 WHERE id=$2',[price.points,user.id]);
         await q('INSERT INTO notifications(user_id,kind,body) VALUES($1,$2,$3)',[user.id,'booking',`Booking ${code} confirmed at ${room.hotel_name}. +${price.points} loyalty points.`]); }
       const email=await queueOrSendEmail(db,{booking:b,hotelName:room.hotel_name,roomName:room.name,city:room.hotel_city,siteName:site.siteName,
         paymentNote:wantStripe&&!integ.stripeConfigured?'Stripe is not configured yet, so demo payment was used — no real money was taken.':'no real payment was taken (demo payment).'});
       out={ok:true,booking:b,price,demoPayment:true,
        stripe:wantStripe?{configured:false,note:'Stripe not configured (STRIPE_SECRET_KEY unset) — demo payment used.'}:{configured:integ.stripeConfigured},
        email}; } } break;
   case 'stripeReturn': { const code=String(body.bookingCode||url.searchParams.get('booking')||'').trim();
     const result=String(body.result||url.searchParams.get('payment')||'');
     const b=(await q(`SELECT b.*,h.name AS hotel_name,h.city AS hotel_city,r.name AS room_name FROM bookings b
       JOIN hotels h ON h.id=b.hotel_id JOIN rooms r ON r.id=b.room_id WHERE b.code=$1`,[code])).rows[0];
     if(!b) throw Object.assign(new Error('Booking not found'),{status:404});
     if(result==='cancel'){
       if(b.status==='pending_payment'){ await refundGift(db,b);
         const upd=(await q("UPDATE bookings SET status='cancelled',payment_status='cancelled' WHERE id=$1 RETURNING *",[b.id])).rows[0];
         out={ok:true,cancelled:true,booking:upd,note:'Stripe checkout cancelled — booking cancelled, no payment taken.'}; }
       else out={ok:true,cancelled:false,booking:b,note:'Booking was not pending payment; nothing changed.'};
       break; }
     if(b.status==='confirmed'&&b.payment_status==='paid'){ out={ok:true,paid:true,alreadyConfirmed:true,booking:b}; break; }
     const sessionId=body.sessionId||url.searchParams.get('session_id')||b.stripe_session_id;
     const verified=await H.verifyStripeSession(sessionId);
     if(!verified.configured) throw Object.assign(new Error(verified.note),{status:503});
     if(verified.bookingCode&&verified.bookingCode!==b.code) throw Object.assign(new Error('Stripe session does not match this booking'),{status:400});
     if(!verified.paid){ out={ok:true,paid:false,booking:b,stripe:verified,note:'Stripe payment not completed yet.'}; break; }
     if(verified.amountTotal!=null&&verified.amountTotal!==Math.round(Number(b.total)*100))
       throw Object.assign(new Error('Stripe amount does not match booking total'),{status:400});
     const upd=(await q("UPDATE bookings SET status='confirmed',payment_status='paid',stripe_session_id=$1,points_awarded=true WHERE id=$2 RETURNING *",[verified.sessionId,b.id])).rows[0];
     if(b.user_id&&!b.points_awarded&&b.points_earned){ await q('UPDATE users SET loyalty_points=loyalty_points+$1 WHERE id=$2',[b.points_earned,b.user_id]);
       await q('INSERT INTO notifications(user_id,kind,body) VALUES($1,$2,$3)',[b.user_id,'booking',`Booking ${b.code} confirmed at ${b.hotel_name}. +${b.points_earned} loyalty points.`]); }
     const email=await queueOrSendEmail(db,{booking:upd,hotelName:b.hotel_name,roomName:b.room_name,city:b.hotel_city,siteName:site.siteName,
       paymentNote:verified.testMode?'Stripe TEST payment completed — no real money was taken.':'Stripe payment completed.'});
     out={ok:true,paid:true,testMode:verified.testMode,booking:upd,email}; } break;
   case 'myBookings': { const user=await currentUser(db,req,body);
     const email=body.email||(user&&user.email); if(!email&&!user) throw Object.assign(new Error('Sign in or give booking email'),{status:400});
     out={ok:true,bookings:(await q(`SELECT b.*,h.name AS hotel_name,h.city,r.name AS room_name FROM bookings b JOIN hotels h ON h.id=b.hotel_id JOIN rooms r ON r.id=b.room_id
       WHERE ($1::int IS NOT NULL AND b.user_id=$1) OR lower(b.guest_email)=lower($2) ORDER BY b.created_at DESC`,[user?user.id:null,email||''])).rows}; } break;
   case 'cancelBooking': { const user=await currentUser(db,req,body);
     const b=(await q('SELECT * FROM bookings WHERE id=$1 OR code=$2',[parseInt(body.id,10)||0,body.code||''])).rows[0];
     if(!b) throw Object.assign(new Error('Booking not found'),{status:404});
     if(!admin&&!(user&&b.user_id===user.id)&&String(body.email||'').toLowerCase()!==String(b.guest_email).toLowerCase())
       throw Object.assign(new Error('Not your booking'),{status:403});
     if(b.status==='cancelled') throw Object.assign(new Error('Already cancelled'),{status:409});
     await q("UPDATE bookings SET status='cancelled' WHERE id=$1",[b.id]);
     await refundGift(db,b);
     if(b.user_id&&b.points_earned&&b.points_awarded) await q('UPDATE users SET loyalty_points=GREATEST(0,loyalty_points-$1) WHERE id=$2',[b.points_earned,b.user_id]);
     out={ok:true,cancelled:b.code}; } break;
   case 'review': { const rating=parseInt(body.rating,10);
     if(!(rating>=1&&rating<=5)||!body.comment) throw Object.assign(new Error('Rating 1-5 and comment required'),{status:400});
     const user=await currentUser(db,req,body);
     out={ok:true,review:(await q('INSERT INTO reviews(hotel_id,user_id,author,rating,comment) VALUES($1,$2,$3,$4,$5) RETURNING *',
       [parseInt(body.hotelId,10),user?user.id:null,body.author||(user&&user.name)||'Guest',rating,String(body.comment).slice(0,1000)])).rows[0]}; } break;
   case 'chat': { const user=await currentUser(db,req,body);
     if(req.method==='POST'){ if(!body.body) throw Object.assign(new Error('Message required'),{status:400});
       out={ok:true,message:(await q('INSERT INTO messages(hotel_id,user_id,sender,body) VALUES($1,$2,$3,$4) RETURNING *',
         [parseInt(body.hotelId,10)||null,user?user.id:null,'guest',String(body.body).slice(0,1000)])).rows[0]}; }
     else out={ok:true,messages:(await q('SELECT * FROM messages WHERE hotel_id=$1 ORDER BY created_at DESC LIMIT 50',[parseInt(url.searchParams.get('hotelId'),10)||0])).rows.reverse()}; } break;
   case 'weather': { const h=await hotelFor(db,url,body);
     out={ok:true,hotel:h.name,city:h.city,weather:await H.fetchWeather(h.lat,h.lng)}; } break;
   case 'attractions': { const h=await hotelFor(db,url,body);
     out={ok:true,hotel:h.name,city:h.city,attractions:H.attractionsFor(h.city)}; } break;
   case 'giftCardBuy': { const amount=Math.round(Number(body.amount)||0);
     if(!(amount>=10&&amount<=1000)) throw Object.assign(new Error('Gift card amount £10–£1000'),{status:400});
     if(!/.+@.+\..+/.test(body.buyerEmail||'')) throw Object.assign(new Error('Valid buyer email required'),{status:400});
     const code='GC-'+crypto.randomBytes(5).toString('hex').toUpperCase();
     const card=(await q('INSERT INTO gift_cards(code,amount,balance,buyer_name,buyer_email,recipient) VALUES($1,$2,$2,$3,$4,$5) RETURNING code,amount,balance,status,created_at',
       [code,amount,String(body.buyerName||'').slice(0,80),body.buyerEmail,String(body.recipient||'').slice(0,80)])).rows[0];
     out={ok:true,giftCard:card,demoPayment:true}; } break;
   case 'giftCardBalance': { const card=(await q('SELECT code,amount,balance,status,recipient,created_at FROM gift_cards WHERE upper(code)=upper($1)',[String(body.code||url.searchParams.get('code')||'').trim()])).rows[0];
     if(!card) throw Object.assign(new Error('Gift card not found'),{status:404});
     out={ok:true,giftCard:card}; } break;
   // ---- admin ----
   case 'adminCheck': needAdmin(); out={ok:true,admin:true,integrations:H.integrationsStatus()}; break;
   case 'adminData': needAdmin(); out={ok:true,
     hotels:(await q('SELECT * FROM hotels ORDER BY id')).rows,
     rooms:(await q('SELECT r.*,h.name AS hotel_name FROM rooms r JOIN hotels h ON h.id=r.hotel_id ORDER BY r.hotel_id,r.price')).rows,
     bookings:(await q(`SELECT b.*,h.name AS hotel_name,r.name AS room_name FROM bookings b JOIN hotels h ON h.id=b.hotel_id JOIN rooms r ON r.id=b.room_id ORDER BY b.created_at DESC LIMIT 200`)).rows,
     reviews:(await q('SELECT rv.*,h.name AS hotel_name FROM reviews rv JOIN hotels h ON h.id=rv.hotel_id ORDER BY rv.created_at DESC LIMIT 100')).rows,
     messages:(await q('SELECT m.*,h.name AS hotel_name FROM messages m LEFT JOIN hotels h ON h.id=m.hotel_id ORDER BY m.created_at DESC LIMIT 100')).rows,
     users:(await q('SELECT id,name,email,loyalty_points,created_at FROM users ORDER BY id')).rows,
     logs:(await q('SELECT * FROM api_logs ORDER BY created_at DESC LIMIT 100')).rows,
     giftCards:(await q('SELECT code,amount,balance,status,buyer_email,recipient,created_at FROM gift_cards ORDER BY created_at DESC LIMIT 100')).rows,
     housekeeping:await housekeeping(db),integrations:H.integrationsStatus(),
     emailQueue:(await q('SELECT id,booking_code,to_email,subject,status,detail,provider_id,created_at,sent_at FROM email_queue ORDER BY created_at DESC LIMIT 50')).rows,
     analytics:await analytics(db),arrivals:await H.arrivalsBoard(db),site}; break;
   case 'saveHotel': needAdmin(); { const h=body.hotel||{};
     if(h.id) out={ok:true,hotel:(await q('UPDATE hotels SET name=$1,city=$2,country=$3,stars=$4,lat=$5,lng=$6,base_price=$7,amenities=$8,image=$9,description=$10,active=$11 WHERE id=$12 RETURNING *',
       [h.name,h.city,h.country,parseInt(h.stars,10)||4,parseFloat(h.lat)||0,parseFloat(h.lng)||0,parseFloat(h.base_price)||0,h.amenities||'',h.image||'',h.description||'',h.active!==false,h.id])).rows[0]};
     else out={ok:true,hotel:(await q('INSERT INTO hotels(name,city,country,stars,lat,lng,base_price,amenities,image,description) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *',
       [h.name,h.city,h.country,parseInt(h.stars,10)||4,parseFloat(h.lat)||0,parseFloat(h.lng)||0,parseFloat(h.base_price)||0,h.amenities||'',h.image||'',h.description||''])).rows[0]}; } break;
   case 'deleteHotel': needAdmin(); await q('DELETE FROM hotels WHERE id=$1',[parseInt(body.id,10)]); out={ok:true}; break;
   case 'saveRoom': needAdmin(); { const r=body.room||{};
     if(r.id) out={ok:true,room:(await q('UPDATE rooms SET hotel_id=$1,name=$2,price=$3,capacity=$4,size_m2=$5,image=$6,total_units=$7,active=$8 WHERE id=$9 RETURNING *',
       [r.hotel_id,r.name,parseFloat(r.price)||0,parseInt(r.capacity,10)||2,parseInt(r.size_m2,10)||30,r.image||'',parseInt(r.total_units,10)||10,r.active!==false,r.id])).rows[0]};
     else out={ok:true,room:(await q('INSERT INTO rooms(hotel_id,name,price,capacity,size_m2,image,total_units) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING *',
       [r.hotel_id,r.name,parseFloat(r.price)||0,parseInt(r.capacity,10)||2,parseInt(r.size_m2,10)||30,r.image||'',parseInt(r.total_units,10)||10])).rows[0]}; } break;
   case 'deleteRoom': needAdmin(); await q('DELETE FROM rooms WHERE id=$1',[parseInt(body.id,10)]); out={ok:true}; break;
   case 'setBookingStatus': needAdmin(); { const allowed=['pending_payment','confirmed','checked_in','checked_out','cancelled','no_show'];
     if(!allowed.includes(body.status)) throw Object.assign(new Error('Bad status'),{status:400});
     out={ok:true,booking:(await q('UPDATE bookings SET status=$1 WHERE id=$2 RETURNING *',[body.status,parseInt(body.id,10)])).rows[0]}; } break;
   case 'moderateReview': needAdmin();
     if(body.delete) await q('DELETE FROM reviews WHERE id=$1',[parseInt(body.id,10)]);
     else await q('UPDATE reviews SET approved=$1 WHERE id=$2',[!!body.approved,parseInt(body.id,10)]);
     out={ok:true}; break;
   case 'adminReply': needAdmin(); out={ok:true,message:(await q('INSERT INTO messages(hotel_id,sender,body) VALUES($1,$2,$3) RETURNING *',
     [parseInt(body.hotelId,10)||null,'hotel',String(body.body||'').slice(0,1000)])).rows[0]}; break;
   case 'housekeeping': needAdmin(); out={ok:true,housekeeping:await housekeeping(db)}; break;
   case 'setRoomStatus': needAdmin(); { const allowed=['clean','dirty','occupied','maintenance'];
     if(!allowed.includes(body.status)) throw Object.assign(new Error('Bad room status'),{status:400});
     await ensureRoomStatus(db);
     out={ok:true,unit:(await q(`INSERT INTO room_status(room_id,unit_no,status,updated_by,updated_at) VALUES($1,$2,$3,'admin',now())
       ON CONFLICT(room_id,unit_no) DO UPDATE SET status=$3,updated_by='admin',updated_at=now() RETURNING *`,
       [parseInt(body.roomId,10),parseInt(body.unitNo,10),body.status])).rows[0]}; } break;
   case 'apiLogs': needAdmin(); out={ok:true,logs:(await q('SELECT * FROM api_logs ORDER BY created_at DESC LIMIT 200')).rows}; break;
   case 'retry_email_queue':
   case 'retryEmailQueue': needAdmin();
     out={ok:true,...await H.retryEmailQueue(db,{limit:body.limit})}; break;
   case 'onlineCheckin': { const user=await currentUser(db,req,body);
     const r=await H.onlineCheckin(db,{code:body.code,
       email:body.email||(user&&user.email),admin});
     out={ok:true,booking:r.booking,alreadyCheckedIn:r.alreadyCheckedIn,
       note:'Online check-in complete (demo) — show your booking code at reception.'}; } break;
   case 'redeemLoyalty': { const user=await currentUser(db,req,body);
     if(!user) throw Object.assign(new Error('Sign in to redeem loyalty points'),{status:401});
     out={ok:true,...await H.redeemLoyalty(db,user,body.points)}; } break;
   case 'cheapestDates': { const roomId=parseInt(body.roomId||url.searchParams.get('roomId'),10);
     const hotelId=parseInt(body.hotelId||url.searchParams.get('hotelId'),10);
     let room=null;
     if(roomId) room=(await q('SELECT * FROM rooms WHERE id=$1',[roomId])).rows[0];
     else if(hotelId) room=(await q('SELECT * FROM rooms WHERE hotel_id=$1 AND active ORDER BY price LIMIT 1',[hotelId])).rows[0];
     if(!room) throw Object.assign(new Error('Room not found (give roomId or hotelId)'),{status:404});
     const nights=Math.min(90,Math.max(1,parseInt(body.nights||url.searchParams.get('nights'),10)||2));
     const from=body.from||url.searchParams.get('from')||new Date().toISOString().slice(0,10);
     const occRows=(await q(`SELECT check_in,check_out,rooms_count FROM bookings
       WHERE room_id=$1 AND status IN('confirmed','checked_in','pending_payment') AND check_out>$2`,
       [room.id,from])).rows;
     const occupancyByDate={};
     for(const b of occRows){ let d=String(b.check_in).slice(0,10); const end=String(b.check_out).slice(0,10);
       let guard=0;
       while(d<end&&guard++<365){ occupancyByDate[d]=(occupancyByDate[d]||0)+
         (room.total_units?b.rooms_count/room.total_units:0);
         d=new Date(Date.parse(d+'T12:00:00Z')+864e5).toISOString().slice(0,10); } }
     out={ok:true,roomId:room.id,roomName:room.name,nights,demo:true,
       dates:H.cheapestDates({roomPrice:Number(room.price),nights,from,site,occupancyByDate,
         windowDays:body.windowDays,limit:body.limit}),
       note:'Demo dynamic prices incl. tax, 1 room, no add-ons/promo.'}; } break;
   case 'stayCompare': { const hotels=(await q('SELECT * FROM hotels WHERE active ORDER BY stars DESC,base_price')).rows;
     const rooms=(await q('SELECT * FROM rooms WHERE active ORDER BY price')).rows;
     hotels.forEach(h=>{h.rooms=rooms.filter(r=>r.hotel_id===h.id);});
     out={ok:true,compare:H.stayQuoteCompare(hotels,{...Object.fromEntries(url.searchParams),...body,site})}; } break;
   case 'itinerary': { const h=await hotelFor(db,url,body).catch(()=>null);
     const city=body.city||url.searchParams.get('city')||(h&&h.city)||'London';
     out={ok:true,itinerary:H.itineraryFor(city,body.days||url.searchParams.get('days'))}; } break;
   case 'exportBookingsCsv': needAdmin(); { const rows=(await q(
     `SELECT b.*,h.name AS hotel_name,h.city,r.name AS room_name FROM bookings b
      JOIN hotels h ON h.id=b.hotel_id JOIN rooms r ON r.id=b.room_id
      ORDER BY b.created_at DESC LIMIT 500`)).rows;
     out={ok:true,demo:true,filename:'linn-hotels-bookings.csv',rows:rows.length,csv:H.bookingsCsv(rows),
      note:'Admin export. Guest name/email are excluded.'}; } break;
   case 'roomRecommend': { const hotels=(await q('SELECT * FROM hotels WHERE active ORDER BY stars DESC,base_price')).rows;
     const rooms=(await q('SELECT * FROM rooms WHERE active ORDER BY price')).rows;
     hotels.forEach(h=>{h.rooms=rooms.filter(r=>r.hotel_id===h.id);});
     out={ok:true,recommendation:H.roomRecommendation(hotels,{...Object.fromEntries(url.searchParams),...body})}; } break;
   case 'stayBudget': { const hotels=(await q('SELECT * FROM hotels WHERE active ORDER BY stars DESC,base_price')).rows;
     const rooms=(await q('SELECT * FROM rooms WHERE active ORDER BY price')).rows;
     hotels.forEach(h=>{h.rooms=rooms.filter(r=>r.hotel_id===h.id);});
     out={ok:true,plan:H.stayBudgetPlan(hotels,{...Object.fromEntries(url.searchParams),...body})}; } break;
   case 'packingList': out={ok:true,packing:H.packingList({...Object.fromEntries(url.searchParams),...body})}; break;
   case 'cancellationRefund': out={ok:true,refund:H.cancellationRefund({...Object.fromEntries(url.searchParams),...body})}; break;
   case 'amenityCoverage': { const hotels=(await q('SELECT * FROM hotels WHERE active ORDER BY stars DESC,base_price')).rows;
     out={ok:true,coverage:H.amenityCoverage(hotels,{...Object.fromEntries(url.searchParams),...body})}; } break;
   case 'setHotelActive': needAdmin(); {
     const hid=parseInt(body.id,10);
     if(!hid||typeof body.active!=='boolean')
       throw Object.assign(new Error('id and active (boolean) required'),{status:400});
     const rows=(await q('UPDATE hotels SET active=$1 WHERE id=$2 RETURNING id,name,city,active',
       [body.active,hid])).rows;
     if(!rows.length) throw Object.assign(new Error('Hotel not found'),{status:404});
     out={ok:true,hotel:rows[0]}; } break;
   case 'arrivals': needAdmin();
     out={ok:true,...await H.arrivalsBoard(db,body.date||url.searchParams.get('date'))}; break;
   default: throw Object.assign(new Error('Unknown action: '+act),{status:400});
  }
  await H.logApi(db,req.method,url.pathname,act,200,JSON.stringify(H.redact(body)).slice(0,300));
  return send(res,200,out);
 }catch(e){ status=e.status||500; await H.logApi(db,req.method,url.pathname,act,status,e.message);
  return send(res,status,{ok:false,error:e.message}); }
};

async function refundGift(db,b){ if(!b||!b.gift_card_code||!(Number(b.gift_amount)>0)||b.gift_refunded) return;
 await db.query(`UPDATE gift_cards SET balance=balance+$1,status='active' WHERE upper(code)=upper($2)`,[b.gift_amount,b.gift_card_code]);
 await db.query('UPDATE bookings SET gift_refunded=true WHERE id=$1',[b.id]); }
async function queueOrSendEmail(db,opts){ const email=await H.sendBookingEmail(opts);
 const status=email.sent?'sent':'queued';
 const content=H.bookingEmailContent(opts); // stored so retry_email_queue can resend verbatim
 try{ await db.query(`INSERT INTO email_queue(booking_code,to_email,subject,status,detail,provider_id,sent_at,body_text,body_html)
   VALUES($1,$2,$3,$4,$5,$6,CASE WHEN $4='sent' THEN now() ELSE NULL END,$7,$8)`,
  [(opts.booking||{}).code,(opts.booking||{}).guest_email,email.subject,status,email.note,email.providerId||null,content.text,content.html]);
  await db.query('UPDATE bookings SET email_status=$1 WHERE code=$2',[status,(opts.booking||{}).code]); }catch(e){}
 return email; }
async function makeSession(db,user){ const token=crypto.randomBytes(32).toString('hex');
 await db.query("INSERT INTO sessions(user_id,token_hash,expires_at) VALUES($1,$2,now()+interval '30 days')",[user.id,H.sha256(token)]);
 return {token}; }
async function analytics(db){
 const totals=(await db.query(`SELECT count(*)::int AS bookings,COALESCE(SUM(total) FILTER(WHERE status<>'cancelled'),0)::float AS revenue,
  count(*) FILTER(WHERE status='cancelled')::int AS cancelled FROM bookings`)).rows[0];
 const byCity=(await db.query(`SELECT h.city,count(*)::int AS bookings,COALESCE(SUM(b.total),0)::float AS revenue
  FROM bookings b JOIN hotels h ON h.id=b.hotel_id WHERE b.status<>'cancelled' GROUP BY h.city ORDER BY revenue DESC`)).rows;
 const byDay=(await db.query(`SELECT to_char(created_at,'YYYY-MM-DD') AS day,count(*)::int AS bookings,COALESCE(SUM(total),0)::float AS revenue
  FROM bookings WHERE created_at>now()-interval '30 days' GROUP BY day ORDER BY day`)).rows;
 const byStatus=(await db.query('SELECT status,count(*)::int AS n FROM bookings GROUP BY status')).rows;
 const byHotel=(await db.query(`SELECT h.name AS hotel,h.city,count(b.id)::int AS bookings,
  COALESCE(SUM(b.total) FILTER(WHERE b.status<>'cancelled'),0)::float AS revenue,
  COALESCE(SUM(b.rooms_count*(b.check_out-b.check_in)) FILTER(WHERE b.status IN('confirmed','checked_in','checked_out')),0)::int AS room_nights
  FROM hotels h LEFT JOIN bookings b ON b.hotel_id=h.id GROUP BY h.id ORDER BY revenue DESC`)).rows;
 const occ=(await db.query(`SELECT
  COALESCE(SUM(b.rooms_count*GREATEST(0,LEAST(b.check_out,CURRENT_DATE+30)-GREATEST(b.check_in,CURRENT_DATE))),0)::int AS booked_room_nights,
  (SELECT COALESCE(SUM(total_units),0)::int*30 FROM rooms WHERE active) AS capacity_room_nights,
  COALESCE(SUM(b.total) FILTER(WHERE b.status<>'cancelled'),0)::float AS revenue
  FROM bookings b WHERE b.status IN('confirmed','checked_in','pending_payment') AND b.check_out>CURRENT_DATE AND b.check_in<CURRENT_DATE+30`)).rows[0];
 const occupancyRate=occ.capacity_room_nights?+(occ.booked_room_nights/occ.capacity_room_nights).toFixed(3):0;
 const adr=occ.booked_room_nights?+(occ.revenue/occ.booked_room_nights).toFixed(2):0;
 const revpar=+(adr*occupancyRate).toFixed(2);
 const gift=(await db.query(`SELECT count(*)::int AS cards,COALESCE(SUM(amount),0)::float AS sold,
  COALESCE(SUM(balance),0)::float AS outstanding FROM gift_cards`)).rows[0];
 return {totals,byCity,byDay,byStatus,byHotel,occupancy:{...occ,occupancyRate,adr,revpar},giftCards:gift};
}
function seedHotel(url,body){ const id=parseInt(url.searchParams.get('hotelId')||url.searchParams.get('id')||(body&&body.hotelId),10);
 const city=String(url.searchParams.get('city')||(body&&body.city)||'').toLowerCase();
 const h=H.HOTELS.find((x,i)=>i+1===id)||H.HOTELS.find(x=>x[1].toLowerCase()===city)||H.HOTELS[0];
 return {name:h[0],city:h[1],country:h[2],lat:h[4],lng:h[5]}; }
async function hotelFor(db,url,body){ const id=parseInt(url.searchParams.get('hotelId')||url.searchParams.get('id')||body.hotelId,10);
 const city=url.searchParams.get('city')||body.city;
 let h=null;
 if(id) h=(await db.query('SELECT * FROM hotels WHERE id=$1',[id])).rows[0];
 else if(city) h=(await db.query('SELECT * FROM hotels WHERE lower(city)=lower($1) ORDER BY stars DESC LIMIT 1',[city])).rows[0];
 else if(body.lat!=null&&body.lng!=null) return {name:'Custom location',city:'',lat:Number(body.lat),lng:Number(body.lng)};
 if(!h) throw Object.assign(new Error('Hotel not found (give hotelId or city)'),{status:404});
 return h; }
async function ensureRoomStatus(db){
 await db.query(`INSERT INTO room_status(room_id,unit_no,status)
  SELECT r.id,u,'clean' FROM rooms r CROSS JOIN LATERAL generate_series(1,LEAST(r.total_units,50)) AS u
  ON CONFLICT(room_id,unit_no) DO NOTHING`); }
async function housekeeping(db){ await ensureRoomStatus(db);
 const units=(await db.query(`SELECT rs.*,r.name AS room_name,r.hotel_id,h.name AS hotel_name,h.city
  FROM room_status rs JOIN rooms r ON r.id=rs.room_id JOIN hotels h ON h.id=r.hotel_id
  ORDER BY h.id,r.id,rs.unit_no`)).rows;
 const summary={clean:0,dirty:0,occupied:0,maintenance:0};
 units.forEach(u=>{ if(summary[u.status]!=null) summary[u.status]++; });
 return {units,summary}; }
module.exports.analytics=analytics; module.exports.housekeeping=housekeeping; module.exports.currentUser=currentUser;
module.exports.queueOrSendEmail=queueOrSendEmail; // shared with api/stripe-webhook.js
