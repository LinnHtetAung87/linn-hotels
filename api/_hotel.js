'use strict';
const crypto=require('crypto');
let Pool=null; try{({Pool}=require('pg'));}catch(e){}
let pool=null;
function getPool(){ if(!process.env.DATABASE_URL||!Pool) return null; if(!pool) pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:{rejectUnauthorized:false},max:3}); return pool; }
const IMG={
 london:'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80',
 singapore:'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80',
 yangon:'https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1200&q=80',
 bangkok:'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
 tokyo:'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80',
 paris:'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
 dubai:'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
 sydney:'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80',
 newyork:'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80',
 kl:'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=80',
 bali:'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
 mandalay:'https://images.unsplash.com/photo-1625505826533-5c80aca7d157?auto=format&fit=crop&w=1200&q=80',
 room1:'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80',
 room2:'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80',
 room3:'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80',
 hero:'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80'};
const HOTELS=[
 ['The Linn Grand London','London','United Kingdom',5,51.5074,-0.1278,189,'pool,spa,wifi,gym,restaurant,bar,parking',IMG.london,'Luxury hotel by the Thames with spa, pool and skyline restaurant.'],
 ['Marina Bay Linn Suites','Singapore','Singapore',5,1.2834,103.8607,240,'pool,spa,wifi,gym,restaurant,bar',IMG.singapore,'Infinity pool suites overlooking Marina Bay.'],
 ['Shwedagon View Hotel','Yangon','Myanmar',4,16.7983,96.1496,85,'pool,wifi,gym,restaurant,parking',IMG.yangon,'Warm Burmese hospitality with pagoda views and garden pool.'],
 ['Chao Phraya Riverside','Bangkok','Thailand',5,13.7235,100.5149,130,'pool,spa,wifi,gym,restaurant,bar',IMG.bangkok,'Riverside resort in the heart of Bangkok.'],
 ['Shibuya Sky Hotel','Tokyo','Japan',4,35.6595,139.7005,165,'wifi,gym,restaurant,bar',IMG.tokyo,'Modern tower hotel above Shibuya crossing.'],
 ['Seine Lumière Paris','Paris','France',5,48.8566,2.3522,280,'spa,wifi,gym,restaurant,bar',IMG.paris,'Elegant Parisian hotel near the Seine.'],
 ['Palm Jumeirah Linn Resort','Dubai','UAE',5,25.1124,55.1390,320,'pool,spa,wifi,gym,restaurant,bar,beach,parking',IMG.dubai,'Beach resort on the Palm with private cabanas.'],
 ['Harbour Lights Sydney','Sydney','Australia',4,-33.8568,151.2153,175,'pool,wifi,gym,restaurant,bar',IMG.sydney,'Harbour-view rooms near the Opera House.'],
 ['Manhattan Linn Tower','New York','USA',4,40.7580,-73.9855,260,'wifi,gym,restaurant,bar',IMG.newyork,'Times Square tower with city-view suites.'],
 ['KLCC Linn Residence','Kuala Lumpur','Malaysia',4,3.1579,101.7116,95,'pool,wifi,gym,restaurant,parking',IMG.kl,'Residences facing the Petronas Towers.'],
 ['Ubud Jungle Retreat','Bali','Indonesia',5,-8.5069,115.2625,140,'pool,spa,wifi,restaurant,bar',IMG.bali,'Jungle villas, yoga deck and spa in Ubud.'],
 ['Mandalay Palace Hotel','Mandalay','Myanmar',4,21.9588,96.0891,70,'pool,wifi,restaurant,parking,gym',IMG.mandalay,'Garden hotel near Mandalay Hill and the palace moat.']];
const ROOM_TYPES=[['Deluxe King',1,2,32,IMG.room1],['Executive Twin',1.35,3,42,IMG.room2],['Grand Suite',2.2,4,75,IMG.room3]];
const DEFAULT_SITE={
 siteName:'Linn Hotels',logoText:'🏨 Linn Hotels',
 heroTitle:'Find your perfect stay',heroSubtitle:'Hand-picked hotels in 12 cities — book in minutes, demo payment only.',
 heroImage:IMG.hero,announcement:'🎉 WELCOME10 — 10% off your first booking (demo)',
 promoBanners:[{id:'p1',title:'Stay 3+ nights, save more',text:'Use LONGSTAY15 for 15% off (demo).',image:IMG.hero,active:true}],
 colors:{bg:'#f6f7fb',accent:'#0b6e4f',header:'#0f2a3d',footer:'#0f2a3d',button:'#0b6e4f'},
 font:'system-ui',footerText:'© Linn Hotels — demo reservation software. No real payment is taken.',
 sections:{hero:true,search:true,featured:true,hotels:true,promos:true,reviews:true,loyalty:true,footer:true},
 featuredHotelIds:[1,3,7,11],
 currencies:{GBP:{rate:1,symbol:'£'},USD:{rate:1.27,symbol:'$'},EUR:{rate:1.17,symbol:'€'},MMK:{rate:4200,symbol:'K '},SGD:{rate:1.70,symbol:'S$'},JPY:{rate:190,symbol:'¥'}},
 promoCodes:[{code:'WELCOME10',percent:10,active:true},{code:'LONGSTAY15',percent:15,active:true,minNights:3},{code:'LINN20',percent:20,active:true}],
 loyaltyRate:1, // points per GBP spent
};
function mergeSite(stored){ // deep merge defaults <- stored (plain objects), arrays/scalars replace
 if(!stored||typeof stored!=='object') return JSON.parse(JSON.stringify(DEFAULT_SITE));
 const out=JSON.parse(JSON.stringify(DEFAULT_SITE));
 (function merge(dst,src){ for(const k of Object.keys(src)){ const v=src[k];
   if(v&&typeof v==='object'&&!Array.isArray(v)&&dst[k]&&typeof dst[k]==='object'&&!Array.isArray(dst[k])) merge(dst[k],v);
   else if(v!==undefined) dst[k]=v; } })(out,stored);
 return out;
}
function hashPassword(pw){ const salt=crypto.randomBytes(16).toString('hex');
 const hash=crypto.pbkdf2Sync(String(pw),salt,120000,32,'sha256').toString('hex'); return salt+':'+hash; }
function verifyPassword(pw,stored){ try{ const [salt,hash]=String(stored).split(':');
 const calc=crypto.pbkdf2Sync(String(pw),salt,120000,32,'sha256');
 return crypto.timingSafeEqual(calc,Buffer.from(hash,'hex')); }catch(e){ return false; } }
function sha256(s){ return crypto.createHash('sha256').update(String(s)).digest('hex'); }
function timingSafeEq(a,b){ const ba=Buffer.from(String(a||'')),bb=Buffer.from(String(b||''));
 if(ba.length!==bb.length){ crypto.timingSafeEqual(ba,ba); return false; } return crypto.timingSafeEqual(ba,bb); }
function isAdmin(req,body){ const expected=process.env.ADMIN_PASSWORD; if(!expected) return false; // fail-closed
 const given=(req&&req.headers&&(req.headers['x-admin-password']||req.headers['X-Admin-Password']))||(body&&body.adminPassword)||'';
 return timingSafeEq(given,expected); }
const ADDONS={breakfast:{price:15,perNight:true,label:'Breakfast'},spa:{price:40,perNight:false,label:'Spa session'},
 roomService:{price:25,perNight:false,label:'Room service credit'},airportTransfer:{price:35,perNight:false,label:'Airport transfer'}};
function nightsBetween(a,b){ const ms=Date.parse(b)-Date.parse(a); return Math.round(ms/86400000); }

const ATTRACTIONS={
 'London':[['Tower of London','Landmark','3.2 km',4.8],['British Museum','Museum','2.1 km',4.9],['London Eye','Viewpoint','1.4 km',4.6],['Borough Market','Food','2.8 km',4.7]],
 'Singapore':[['Gardens by the Bay','Garden','0.8 km',4.8],['Marina Bay Sands SkyPark','Viewpoint','0.5 km',4.7],['Merlion Park','Landmark','1.1 km',4.5],['Chinatown','Culture','2.4 km',4.6]],
 'Yangon':[['Shwedagon Pagoda','Temple','1.2 km',4.9],['Bogyoke Aung San Market','Market','2.0 km',4.5],['Kandawgyi Lake','Park','1.6 km',4.6],['Chaukhtatgyi Buddha','Temple','2.7 km',4.7]],
 'Bangkok':[['Grand Palace','Landmark','2.3 km',4.8],['Wat Arun','Temple','3.1 km',4.8],['Chatuchak Market','Market','8.5 km',4.6],['ICONSIAM','Shopping','1.9 km',4.7]],
 'Tokyo':[['Shibuya Crossing','Landmark','0.3 km',4.7],['Meiji Shrine','Shrine','1.5 km',4.8],['Shibuya Sky','Viewpoint','0.2 km',4.8],['Yoyogi Park','Park','1.2 km',4.6]],
 'Paris':[['Eiffel Tower','Landmark','2.6 km',4.8],['Louvre Museum','Museum','1.3 km',4.8],['Notre-Dame','Cathedral','0.9 km',4.8],['Montmartre','Culture','4.2 km',4.7]],
 'Dubai':[['Burj Khalifa','Landmark','12 km',4.8],['Palm Jumeirah Boardwalk','Beach','0.6 km',4.6],['Dubai Marina','Waterfront','4.5 km',4.7],['Aquaventure Waterpark','Water park','1.1 km',4.7]],
 'Sydney':[['Sydney Opera House','Landmark','0.7 km',4.8],['Harbour Bridge','Landmark','1.0 km',4.8],['The Rocks','Culture','0.9 km',4.6],['Bondi Beach','Beach','8.0 km',4.7]],
 'New York':[['Times Square','Landmark','0.2 km',4.6],['Central Park','Park','1.6 km',4.8],['Empire State Building','Viewpoint','1.1 km',4.7],['MoMA','Museum','0.8 km',4.7]],
 'Kuala Lumpur':[['Petronas Towers','Landmark','0.4 km',4.8],['KLCC Park','Park','0.5 km',4.7],['Batu Caves','Temple','13 km',4.6],['Jalan Alor','Food','2.2 km',4.5]],
 'Bali':[['Sacred Monkey Forest','Nature','1.0 km',4.6],['Tegalalang Rice Terrace','Nature','9.5 km',4.7],['Ubud Palace','Culture','0.8 km',4.5],['Campuhan Ridge Walk','Walk','1.4 km',4.7]],
 'Mandalay':[['Mandalay Hill','Viewpoint','3.0 km',4.7],['Kuthodaw Pagoda','Temple','2.5 km',4.8],['U Bein Bridge','Landmark','11 km',4.8],['Mandalay Palace','Palace','1.8 km',4.5]]};
function attractionsFor(city){ const list=ATTRACTIONS[city]||[];
 return list.map(a=>({name:a[0],type:a[1],distance:a[2],rating:a[3],city})); }
const WMO={0:'Clear sky',1:'Mainly clear',2:'Partly cloudy',3:'Overcast',45:'Fog',48:'Fog',51:'Light drizzle',53:'Drizzle',55:'Drizzle',61:'Light rain',63:'Rain',65:'Heavy rain',71:'Light snow',73:'Snow',75:'Heavy snow',80:'Rain showers',81:'Rain showers',82:'Violent showers',95:'Thunderstorm',96:'Thunderstorm, hail',99:'Thunderstorm, hail'};
const weatherCache=new Map();
async function fetchWeather(lat,lng){
 const key=Number(lat).toFixed(2)+','+Number(lng).toFixed(2); const hit=weatherCache.get(key);
 if(hit&&Date.now()-hit.at<30*60*1000) return {...hit.data,cached:true};
 try{ const url=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=5`;
  const r=await fetch(url,{signal:AbortSignal.timeout(8000)}); if(!r.ok) throw new Error('Open-Meteo '+r.status);
  const j=await r.json(); const cur=j.current||{},daily=j.daily||{};
  const data={source:'Open-Meteo (live)',demo:false,lat:Number(lat),lng:Number(lng),
   current:{tempC:cur.temperature_2m,humidity:cur.relative_humidity_2m,windKmh:cur.wind_speed_10m,code:cur.weather_code,condition:WMO[cur.weather_code]||'—',time:cur.time},
   daily:(daily.time||[]).map((d,i)=>({date:d,code:daily.weather_code[i],condition:WMO[daily.weather_code[i]]||'—',
     maxC:daily.temperature_2m_max[i],minC:daily.temperature_2m_min[i],rainChance:daily.precipitation_probability_max[i]}))};
  weatherCache.set(key,{at:Date.now(),data}); return data;
 }catch(e){ // deterministic demo fallback, clearly labelled
  const seed=Math.abs(Math.round(Number(lat)*10+Number(lng)))%7;
  return {source:'Demo fallback (Open-Meteo unreachable: '+e.message+')',demo:true,lat:Number(lat),lng:Number(lng),
   current:{tempC:24+seed,humidity:60+seed,windKmh:10+seed,code:2,condition:'Partly cloudy',time:new Date().toISOString()},
   daily:[0,1,2,3,4].map(i=>{const d=new Date(Date.now()+i*864e5);return{date:d.toISOString().slice(0,10),code:2,condition:'Partly cloudy',maxC:28+((seed+i)%4),minC:21+((seed+i)%3),rainChance:20+((seed+i)%5)*10};})}; }
}
// Dynamic pricing: weekend + season + occupancy multipliers, shown to guest
function dynamicFactor(dateStr,occupancy){
 const d=new Date(dateStr+'T12:00:00Z'); const dow=d.getUTCDay(),month=d.getUTCMonth()+1;
 const weekend=(dow===5||dow===6)?1.25:(dow===0?1.10:1);
 const season=[12,1,7,8].includes(month)?1.20:([4,5,9,10].includes(month)?1.10:0.95);
 const occ=Number(occupancy)||0;
 const occupancyF=occ>=0.9?1.35:(occ>=0.75?1.20:(occ>=0.5?1.10:(occ>=0.25?1:0.92)));
 return {factor:+(weekend*season*occupancyF).toFixed(3),weekend,season,occupancy:occupancyF,occupancyRate:+occ.toFixed(2)};
}
function nightlyPrices(roomPrice,checkIn,nights,occupancy){
 const out=[]; const start=new Date(checkIn+'T12:00:00Z');
 for(let i=0;i<nights;i++){ const d=new Date(start.getTime()+i*864e5); const ds=d.toISOString().slice(0,10);
  const f=dynamicFactor(ds,occupancy); out.push({date:ds,factor:f.factor,weekend:f.weekend,season:f.season,
   occupancyFactor:f.occupancy,price:Math.round(roomPrice*f.factor)}); }
 return out;
}
const GROUP_MIN_ROOMS=5, GROUP_DISCOUNT_PERCENT=10;
function priceBooking({roomPrice,checkIn,checkOut,rooms=1,addons=[],promoCode,site,occupancy=0,giftCardBalance=0}){
 const nights=nightsBetween(checkIn,checkOut);
 if(!Number.isFinite(nights)||nights<1||nights>90) throw Object.assign(new Error('Invalid dates: 1-90 nights'),{status:400});
 if(!(roomPrice>0)) throw Object.assign(new Error('Invalid room price'),{status:400});
 rooms=Math.min(50,Math.max(1,parseInt(rooms,10)||1));
 const nightly=nightlyPrices(roomPrice,checkIn,nights,occupancy);
 const avgMultiplier=+(nightly.reduce((a,n)=>a+n.factor,0)/nights).toFixed(3);
 const base=+(nightly.reduce((a,n)=>a+n.price,0)*rooms).toFixed(2);
 let addonsTotal=0; const addonLines=[];
 for(const key of (addons||[])){ const a=ADDONS[key]; if(!a) continue;
   const amt=+(a.price*(a.perNight?nights:1)*rooms).toFixed(2); addonsTotal+=amt; addonLines.push({key,label:a.label,amount:amt}); }
 const subtotal=+(base+addonsTotal).toFixed(2);
 let discount=0,promo=null;
 if(promoCode){ const codes=(site&&site.promoCodes)||DEFAULT_SITE.promoCodes;
   const found=codes.find(c=>c.active!==false&&String(c.code).toUpperCase()===String(promoCode).trim().toUpperCase());
   if(found&&(!found.minNights||nights>=found.minNights)){ promo=found.code; discount=+(subtotal*found.percent/100).toFixed(2); } }
 const isGroup=rooms>=GROUP_MIN_ROOMS;
 const groupDiscount=isGroup?+((subtotal-discount)*GROUP_DISCOUNT_PERCENT/100).toFixed(2):0;
 const tax=+((subtotal-discount-groupDiscount)*0.10).toFixed(2);
 const totalBeforeGift=+(subtotal-discount-groupDiscount+tax).toFixed(2);
 const giftCardApplied=+Math.min(Math.max(0,Number(giftCardBalance)||0),totalBeforeGift).toFixed(2);
 const total=+(totalBeforeGift-giftCardApplied).toFixed(2);
 const loyaltyRate=(site&&site.loyaltyRate!=null)?Number(site.loyaltyRate):1;
 const points=Math.floor(total*loyaltyRate);
 return {nights,rooms,base,addons:addonLines,addonsTotal:+addonsTotal.toFixed(2),subtotal,promo,discount,tax,total,points,currency:'GBP',
  dynamic:{avgMultiplier,occupancyRate:+(Number(occupancy)||0).toFixed(2),nightly},
  isGroup,groupDiscount,groupDiscountPercent:isGroup?GROUP_DISCOUNT_PERCENT:0,giftCardApplied,totalBeforeGift};
}
async function ensureDb(db){
 await db.query(`CREATE TABLE IF NOT EXISTS hotels(id SERIAL PRIMARY KEY,name TEXT,city TEXT,country TEXT,stars INT,lat DOUBLE PRECISION,lng DOUBLE PRECISION,base_price NUMERIC,amenities TEXT,image TEXT,description TEXT,active BOOLEAN DEFAULT true,created_at TIMESTAMPTZ DEFAULT now())`);
 await db.query(`CREATE TABLE IF NOT EXISTS rooms(id SERIAL PRIMARY KEY,hotel_id INT REFERENCES hotels(id) ON DELETE CASCADE,name TEXT,price NUMERIC,capacity INT,size_m2 INT,image TEXT,total_units INT DEFAULT 10,active BOOLEAN DEFAULT true)`);
 await db.query(`CREATE TABLE IF NOT EXISTS users(id SERIAL PRIMARY KEY,name TEXT,email TEXT UNIQUE,pass_hash TEXT,loyalty_points INT DEFAULT 0,created_at TIMESTAMPTZ DEFAULT now())`);
 await db.query(`CREATE TABLE IF NOT EXISTS sessions(id SERIAL PRIMARY KEY,user_id INT REFERENCES users(id) ON DELETE CASCADE,token_hash TEXT,expires_at TIMESTAMPTZ,created_at TIMESTAMPTZ DEFAULT now())`);
 await db.query(`CREATE TABLE IF NOT EXISTS bookings(id SERIAL PRIMARY KEY,code TEXT UNIQUE,user_id INT,hotel_id INT,room_id INT,guest_name TEXT,guest_email TEXT,check_in DATE,check_out DATE,guests INT,rooms_count INT,addons JSONB,promo_code TEXT,subtotal NUMERIC,discount NUMERIC,tax NUMERIC,total NUMERIC,points_earned INT,status TEXT DEFAULT 'confirmed',created_at TIMESTAMPTZ DEFAULT now())`);
 await db.query(`CREATE TABLE IF NOT EXISTS reviews(id SERIAL PRIMARY KEY,hotel_id INT,user_id INT,author TEXT,rating INT,comment TEXT,approved BOOLEAN DEFAULT true,created_at TIMESTAMPTZ DEFAULT now())`);
 await db.query(`CREATE TABLE IF NOT EXISTS messages(id SERIAL PRIMARY KEY,hotel_id INT,user_id INT,sender TEXT,body TEXT,created_at TIMESTAMPTZ DEFAULT now())`);
 await db.query(`CREATE TABLE IF NOT EXISTS notifications(id SERIAL PRIMARY KEY,user_id INT,kind TEXT,body TEXT,is_read BOOLEAN DEFAULT false,created_at TIMESTAMPTZ DEFAULT now())`);
 await db.query(`CREATE TABLE IF NOT EXISTS api_logs(id SERIAL PRIMARY KEY,method TEXT,path TEXT,action TEXT,status INT,detail TEXT,created_at TIMESTAMPTZ DEFAULT now())`);
 await db.query(`CREATE TABLE IF NOT EXISTS gift_cards(id SERIAL PRIMARY KEY,code TEXT UNIQUE,amount NUMERIC,balance NUMERIC,buyer_name TEXT,buyer_email TEXT,recipient TEXT,status TEXT DEFAULT 'active',created_at TIMESTAMPTZ DEFAULT now())`);
 await db.query(`CREATE TABLE IF NOT EXISTS room_status(id SERIAL PRIMARY KEY,room_id INT REFERENCES rooms(id) ON DELETE CASCADE,unit_no INT,status TEXT DEFAULT 'clean',updated_by TEXT,updated_at TIMESTAMPTZ DEFAULT now(),UNIQUE(room_id,unit_no))`);
 await db.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS company TEXT`);
 await db.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS is_group BOOLEAN DEFAULT false`);
 await db.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS gift_card_code TEXT`);
 await db.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS gift_amount NUMERIC DEFAULT 0`);
 await db.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS dynamic_multiplier NUMERIC`);
 await db.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS payment_status TEXT DEFAULT 'demo_paid'`);
 await db.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS payment_provider TEXT DEFAULT 'demo'`);
 await db.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS stripe_session_id TEXT`);
 await db.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS email_status TEXT`);
 await db.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS points_awarded BOOLEAN DEFAULT false`);
 await db.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS gift_refunded BOOLEAN DEFAULT false`);
 await db.query(`CREATE TABLE IF NOT EXISTS email_queue(id SERIAL PRIMARY KEY,booking_code TEXT,to_email TEXT,subject TEXT,status TEXT,detail TEXT,provider_id TEXT,created_at TIMESTAMPTZ DEFAULT now(),sent_at TIMESTAMPTZ)`);
 await db.query(`ALTER TABLE email_queue ADD COLUMN IF NOT EXISTS body_text TEXT`);
 await db.query(`ALTER TABLE email_queue ADD COLUMN IF NOT EXISTS body_html TEXT`);
 await db.query(`ALTER TABLE email_queue ADD COLUMN IF NOT EXISTS attempts INT DEFAULT 0`);
 await db.query(`ALTER TABLE email_queue ADD COLUMN IF NOT EXISTS last_attempt_at TIMESTAMPTZ`);
 await db.query(`CREATE TABLE IF NOT EXISTS site_content(id INT PRIMARY KEY,content JSONB,updated_at TIMESTAMPTZ DEFAULT now())`);
 await db.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS special_requests TEXT`);
 await db.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS arrival_time TEXT`);
 await db.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS checked_in_at TIMESTAMPTZ`);
 const c=await db.query('SELECT count(*)::int AS n FROM hotels');
 if(c.rows[0].n===0){
  for(const h of HOTELS){ const r=await db.query('INSERT INTO hotels(name,city,country,stars,lat,lng,base_price,amenities,image,description) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING id',h);
   for(const rt of ROOM_TYPES) await db.query('INSERT INTO rooms(hotel_id,name,price,capacity,size_m2,image) VALUES($1,$2,$3,$4,$5,$6)',[r.rows[0].id,rt[0],Math.round(h[6]*rt[1]),rt[2],rt[3],rt[4]]); }
  const seedReviews=[[1,'Aung',5,'Beautiful Thames view, spotless room.'],[3,'May',5,'Pagoda view at sunset is unforgettable.'],[7,'Sara',4,'Great beach, spa was excellent.']];
  for(const rv of seedReviews) await db.query('INSERT INTO reviews(hotel_id,author,rating,comment) VALUES($1,$2,$3,$4)',rv);
 }
 const s=await db.query('SELECT content FROM site_content WHERE id=1');
 if(!s.rows.length) await db.query('INSERT INTO site_content(id,content) VALUES(1,$1)',[JSON.stringify(DEFAULT_SITE)]);
}
async function getSite(db){ if(!db) return mergeSite(null);
 const r=await db.query('SELECT content FROM site_content WHERE id=1'); return mergeSite(r.rows[0]&&r.rows[0].content); }
async function logApi(db,method,path,action,status,detail){ if(!db) return;
 try{ await db.query('INSERT INTO api_logs(method,path,action,status,detail) VALUES($1,$2,$3,$4,$5)',[method,path,action,status,String(detail||'').slice(0,500)]); }catch(e){} }
function redact(obj){ const clone=JSON.parse(JSON.stringify(obj||{}));
 (function walk(o){ for(const k of Object.keys(o)){ if(/pass|token|card|cvv|secret|api_?key|authorization|stripe|resend/i.test(k)) o[k]='[redacted]';
   else if(o[k]&&typeof o[k]==='object') walk(o[k]); } })(clone); return clone; }

// ---- Stripe (test mode) + Resend integrations: env-ready, keys never exposed ----
function integrationsStatus(env){ env=env||process.env;
 const stripeKey=String(env.STRIPE_SECRET_KEY||'').trim();
 const resendKey=String(env.RESEND_API_KEY||'').trim();
 const emailFrom=String(env.EMAIL_FROM||'').trim();
 return {stripeConfigured:!!stripeKey,stripeTestMode:stripeKey.startsWith('sk_test_'),
  stripeWebhookConfigured:!!String(env.STRIPE_WEBHOOK_SECRET||'').trim(),
  resendConfigured:!!resendKey,emailFromConfigured:!!emailFrom,
  emailConfigured:!!(resendKey&&emailFrom)}; }
function safeOrigin(origin){ try{ const u=new URL(String(origin||''));
  if(u.protocol==='https:'||u.hostname==='localhost'||u.hostname==='127.0.0.1') return u.origin; }catch(e){}
 return 'https://linn-hotels.vercel.app'; }
function stripSecrets(text,env){ let out=String(text||'');
 for(const k of ['STRIPE_SECRET_KEY','RESEND_API_KEY','STRIPE_WEBHOOK_SECRET']){ const v=String((env||process.env)[k]||'').trim();
  if(v) out=out.split(v).join('[redacted]'); }
 return out.replace(/sk_(test|live)_[A-Za-z0-9]+/g,'[redacted]').replace(/re_[A-Za-z0-9_]+/g,'[redacted]')
  .replace(/whsec_[A-Za-z0-9]+/g,'[redacted]'); }
function escHtml(s){ return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
async function createStripeCheckout(opts){ opts=opts||{}; const env=opts.env||process.env;
 const key=String(env.STRIPE_SECRET_KEY||'').trim();
 if(!key) return {configured:false,demoPayment:true,
  note:'Stripe not configured (STRIPE_SECRET_KEY unset) — demo payment used. Free test mode: dashboard.stripe.com/test/apikeys'};
 const booking=opts.booking||{}; const total=Number(booking.total);
 if(!(total>0)) return {configured:true,skipped:true,note:'Nothing to pay (total £0).'};
 const origin=safeOrigin(opts.origin);
 const params=new URLSearchParams();
 params.set('mode','payment');
 params.set('success_url',origin+'/?payment=success&booking='+encodeURIComponent(booking.code||'')+'&session_id={CHECKOUT_SESSION_ID}');
 params.set('cancel_url',origin+'/?payment=cancel&booking='+encodeURIComponent(booking.code||''));
 if(booking.guest_email) params.set('customer_email',booking.guest_email);
 params.set('client_reference_id',String(booking.code||''));
 params.set('metadata[booking_code]',String(booking.code||''));
 params.set('metadata[booking_id]',String(booking.id||''));
 params.set('payment_intent_data[metadata][booking_code]',String(booking.code||''));
 params.set('line_items[0][quantity]','1');
 params.set('line_items[0][price_data][currency]','gbp');
 params.set('line_items[0][price_data][unit_amount]',String(Math.round(total*100)));
 params.set('line_items[0][price_data][product_data][name]',
  ((opts.hotelName||'Linn Hotels')+' — '+(opts.roomName||'Room')).slice(0,120));
 params.set('line_items[0][price_data][product_data][description]',
  ('Booking '+(booking.code||'')+' · '+String(booking.check_in||'').slice(0,10)+' → '+String(booking.check_out||'').slice(0,10)+
   (key.startsWith('sk_test_')?' · Stripe TEST mode (no real money)':'')).slice(0,250));
 const fetchImpl=opts.fetchImpl||fetch;
 const r=await fetchImpl('https://api.stripe.com/v1/checkout/sessions',{method:'POST',
  headers:{Authorization:'Bearer '+key,'Content-Type':'application/x-www-form-urlencoded'},
  body:params.toString(),signal:AbortSignal.timeout(15000)});
 const j=await r.json().catch(()=>({}));
 if(!r.ok||!j.url) throw Object.assign(new Error('Stripe checkout failed: '+
  stripSecrets((j.error&&j.error.message)||('HTTP '+r.status),env)),{status:502});
 return {configured:true,testMode:key.startsWith('sk_test_'),sessionId:j.id,checkoutUrl:j.url}; }
async function verifyStripeSession(sessionId,opts){ opts=opts||{}; const env=opts.env||process.env;
 const key=String(env.STRIPE_SECRET_KEY||'').trim();
 if(!key) return {configured:false,paid:false,note:'Stripe not configured (STRIPE_SECRET_KEY unset).'};
 if(!/^cs_[A-Za-z0-9_]+$/.test(String(sessionId||''))) throw Object.assign(new Error('Invalid Stripe session id'),{status:400});
 const fetchImpl=opts.fetchImpl||fetch;
 const r=await fetchImpl('https://api.stripe.com/v1/checkout/sessions/'+encodeURIComponent(sessionId),
  {headers:{Authorization:'Bearer '+key},signal:AbortSignal.timeout(15000)});
 const j=await r.json().catch(()=>({}));
 if(!r.ok) throw Object.assign(new Error('Stripe session check failed: '+
  stripSecrets((j.error&&j.error.message)||('HTTP '+r.status),env)),{status:502});
 return {configured:true,testMode:key.startsWith('sk_test_'),sessionId:j.id,
  paid:j.payment_status==='paid',paymentStatus:j.payment_status||null,status:j.status||null,
  amountTotal:j.amount_total,currency:j.currency,bookingCode:(j.metadata&&j.metadata.booking_code)||j.client_reference_id||null}; }
function verifyStripeWebhook(rawBody,signatureHeader,opts){ opts=opts||{}; const env=opts.env||process.env;
 const secret=String(env.STRIPE_WEBHOOK_SECRET||'').trim();
 if(!secret) return {configured:false,ok:false,note:'Stripe webhook not configured (STRIPE_WEBHOOK_SECRET unset).'};
 const fail=(msg)=>{ throw Object.assign(new Error(msg),{status:400}); };
 let t=null; const sigs=[];
 for(const part of String(signatureHeader||'').split(',')){ const i=part.indexOf('='); if(i<0) continue;
  const k=part.slice(0,i).trim(),v=part.slice(i+1).trim();
  if(k==='t') t=v; else if(k==='v1'&&v) sigs.push(v); }
 if(!t||!sigs.length) fail('Invalid Stripe webhook signature header');
 const ts=Number(t); if(!Number.isFinite(ts)) fail('Invalid Stripe webhook timestamp');
 const tolerance=opts.toleranceSec==null?300:Number(opts.toleranceSec);
 const now=opts.nowSec==null?Math.floor(Date.now()/1000):Number(opts.nowSec);
 if(tolerance>0&&Math.abs(now-ts)>tolerance) fail('Stripe webhook timestamp outside tolerance');
 const payload=Buffer.isBuffer(rawBody)?Buffer.concat([Buffer.from(t+'.','utf8'),rawBody])
  :Buffer.from(t+'.'+String(rawBody==null?'':rawBody),'utf8');
 const expected=crypto.createHmac('sha256',secret).update(payload).digest();
 const ok=sigs.some(sig=>{ const given=Buffer.from(sig,'hex');
  return given.length===expected.length&&crypto.timingSafeEqual(given,expected); });
 if(!ok) fail('Stripe webhook signature verification failed');
 let event; try{ event=JSON.parse(Buffer.isBuffer(rawBody)?rawBody.toString('utf8'):String(rawBody||'')); }
 catch(e){ fail('Invalid Stripe webhook JSON'); }
 return {configured:true,ok:true,event}; }
async function readRawBody(req,limit){ limit=limit||1024*1024;
 const tooLarge=()=>Object.assign(new Error('Body too large'),{status:413});
 /* Stream first: accessing req.body triggers Vercel's JSON parser and
    destroys the exact signed bytes. */
 if(req&&typeof req.on==='function'&&typeof req[Symbol.asyncIterator]==='function'&&req.readable!==false){
  const chunks=[];let total=0;
  for await(const chunk of req){const b=Buffer.isBuffer(chunk)?chunk:Buffer.from(String(chunk));
   total+=b.length;if(total>limit)throw tooLarge();chunks.push(b);}
  if(total>0)return Buffer.concat(chunks);}
 if(Buffer.isBuffer(req.body)){ if(req.body.length>limit) throw tooLarge(); return req.body; }
 if(typeof req.body==='string'){ const b=Buffer.from(req.body,'utf8'); if(b.length>limit) throw tooLarge(); return b; }
 if(req.body&&typeof req.body==='object'&&Object.keys(req.body).length)
  throw Object.assign(new Error('Raw body unavailable (body already parsed) — cannot verify webhook signature'),{status:400});
 if(!req||typeof req[Symbol.asyncIterator]!=='function')
  throw Object.assign(new Error('Raw body unavailable — cannot verify webhook signature'),{status:400});
 return Buffer.alloc(0); }
async function sendEmail(opts){ opts=opts||{}; const env=opts.env||process.env;
 const key=String(env.RESEND_API_KEY||'').trim(); const from=String(env.EMAIL_FROM||'').trim();
 if(!key||!from) return {configured:false,queued:true,sent:false,
  note:'queued — no mail provider configured (set RESEND_API_KEY + EMAIL_FROM)'};
 if(!/.+@.+\..+/.test(opts.to||'')) return {configured:true,queued:true,sent:false,note:'queued — recipient email invalid'};
 try{ const fetchImpl=opts.fetchImpl||fetch;
  const r=await fetchImpl('https://api.resend.com/emails',{method:'POST',
   headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
   body:JSON.stringify({from,to:[opts.to],subject:opts.subject,html:opts.html||undefined,text:opts.text||undefined}),
   signal:AbortSignal.timeout(15000)});
  const j=await r.json().catch(()=>({}));
  if(!r.ok) return {configured:true,queued:true,sent:false,
   note:'queued — Resend send failed: '+stripSecrets(j.message||j.name||('HTTP '+r.status),env)};
  return {configured:true,queued:false,sent:true,providerId:j.id||null,note:'Confirmation email sent via Resend.'};
 }catch(e){ return {configured:true,queued:true,sent:false,
  note:'queued — Resend unreachable: '+stripSecrets(e.message,env)}; } }
const EMAIL_RETRY_DEFAULT=20,EMAIL_RETRY_MAX=50;
function emailRetryLimit(v){ const n=parseInt(v,10);
 return Number.isFinite(n)&&n>0?Math.min(EMAIL_RETRY_MAX,n):EMAIL_RETRY_DEFAULT; }
/* Admin retry of queued confirmation emails. Claims a capped batch
   (queued -> sending, stale sending rows reclaimable after 10 min) so two
   admins cannot double-send; success -> sent + provider_id/sent_at, failure
   -> back to queued with the provider note in detail. Unconfigured Resend
   is a no-op: rows are left untouched. */
async function retryEmailQueue(db,opts){ opts=opts||{}; const env=opts.env||process.env;
 const limit=emailRetryLimit(opts.limit);
 if(!integrationsStatus(env).emailConfigured) return {configured:false,attempted:0,sent:0,failed:0,skipped:0,limit,results:[],
  note:'Email not configured (RESEND_API_KEY + EMAIL_FROM unset) — queued rows left untouched.'};
 const claimed=(await db.query(`UPDATE email_queue SET status='sending',attempts=COALESCE(attempts,0)+1,last_attempt_at=now()
  WHERE id IN (SELECT id FROM email_queue WHERE status='queued'
   OR (status='sending' AND last_attempt_at<now()-interval '10 minutes')
   ORDER BY created_at ASC,id ASC LIMIT $1) RETURNING *`,[limit])).rows;
 let sent=0,failed=0,skipped=0; const results=[];
 for(const row of claimed){
  let subject=row.subject,text=row.body_text,html=row.body_html;
  if(!text&&!html){ // legacy rows queued before body storage: rebuild from the booking
   const b=(await db.query(`SELECT b.*,h.name AS hotel_name,h.city AS hotel_city,r.name AS room_name
     FROM bookings b JOIN hotels h ON h.id=b.hotel_id JOIN rooms r ON r.id=b.room_id WHERE b.code=$1`,[row.booking_code])).rows[0];
   if(b){ const site=await getSite(db);
    const c=bookingEmailContent({booking:b,hotelName:b.hotel_name,roomName:b.room_name,city:b.hotel_city,siteName:site.siteName,
     paymentNote:b.payment_status==='paid'?'Stripe payment completed.':'no real payment was taken (demo payment).'});
    subject=subject||c.subject; text=c.text; html=c.html; } }
  if(!text&&!html){ skipped++;
   await db.query(`UPDATE email_queue SET status='queued',detail=$1 WHERE id=$2`,
    ['queued — no stored body and booking not found; cannot resend',row.id]);
   results.push({id:row.id,to:row.to_email,status:'queued',note:'skipped — no stored body and booking not found'}); continue; }
  const r=await sendEmail({env,fetchImpl:opts.fetchImpl,to:row.to_email,subject,text,html});
  if(r.sent){ sent++;
   await db.query(`UPDATE email_queue SET status='sent',detail=$1,provider_id=$2,sent_at=now() WHERE id=$3`,
    [r.note,r.providerId||null,row.id]);
   if(row.booking_code) await db.query(`UPDATE bookings SET email_status='sent' WHERE code=$1`,[row.booking_code]);
   results.push({id:row.id,to:row.to_email,status:'sent',providerId:r.providerId||null});
  }else{ failed++;
   await db.query(`UPDATE email_queue SET status='queued',detail=$1 WHERE id=$2`,[r.note,row.id]);
   results.push({id:row.id,to:row.to_email,status:'queued',note:r.note}); } }
 return {configured:true,attempted:claimed.length,sent,failed,skipped,limit,results}; }
function bookingEmailContent(opts){ const b=opts.booking||{}; const siteName=opts.siteName||'Linn Hotels';
 const subject=siteName+' booking confirmed — '+(b.code||'');
 const lines=[`Hello ${b.guest_name||'guest'},`,'',
  `Your booking at ${opts.hotelName||'Linn Hotels'}${opts.city?' ('+opts.city+')':''} is confirmed.`,'',
  'Booking code: '+(b.code||''),'Room: '+(opts.roomName||''),
  'Check-in: '+String(b.check_in||'').slice(0,10),'Check-out: '+String(b.check_out||'').slice(0,10),
  'Guests: '+(b.guests||1)+' · Rooms: '+(b.rooms_count||1),
  'Total: £'+Number(b.total||0).toFixed(2),
  b.points_earned?('Loyalty points earned: +'+b.points_earned):'','',
  'Demo reservation software — '+(opts.paymentNote||'no real payment was taken.')];
 const text=lines.filter(x=>x!=='').join('\n');
 const html='<div style="font-family:system-ui,sans-serif;line-height:1.6"><h2>'+escHtml(subject)+'</h2>'+
  lines.filter(Boolean).map(l=>'<p>'+escHtml(l)+'</p>').join('')+'</div>';
 return {subject,text,html}; }
async function sendBookingEmail(opts){ opts=opts||{}; const env=opts.env||process.env;
 const key=String(env.RESEND_API_KEY||'').trim(); const from=String(env.EMAIL_FROM||'').trim();
 const content=bookingEmailContent(opts); const to=(opts.booking||{}).guest_email;
 if(!key||!from) return {configured:false,queued:true,sent:false,subject:content.subject,
  note:'queued — no mail provider configured (set RESEND_API_KEY + EMAIL_FROM; Resend free tier available)'};
 if(!/.+@.+\..+/.test(to||'')) return {configured:true,queued:true,sent:false,subject:content.subject,note:'queued — guest email invalid'};
 try{ const fetchImpl=opts.fetchImpl||fetch;
  const r=await fetchImpl('https://api.resend.com/emails',{method:'POST',
   headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
   body:JSON.stringify({from,to:[to],subject:content.subject,html:content.html,text:content.text}),
   signal:AbortSignal.timeout(15000)});
  const j=await r.json().catch(()=>({}));
  if(!r.ok) return {configured:true,queued:true,sent:false,subject:content.subject,
   note:'queued — Resend send failed: '+stripSecrets(j.message||j.name||('HTTP '+r.status),env)};
  return {configured:true,queued:false,sent:true,subject:content.subject,providerId:j.id||null,
   note:'Confirmation email sent via Resend.'};
 }catch(e){ return {configured:true,queued:true,sent:false,subject:content.subject,
  note:'queued — Resend unreachable: '+stripSecrets(e.message,env)}; } }

/* ---- Online check-in, loyalty redemption, cheapest dates, arrivals ---- */
const LOYALTY_REDEEM={points:1000,amount:10}; // 1000 points -> £10 gift card (demo)
function cleanArrivalTime(v){ const m=String(v||'').trim().match(/^([01]\d|2[0-3]):([0-5]\d)$/);
 return m?m[0]:null; }
function dateStr(v){ return v instanceof Date?v.toISOString().slice(0,10):String(v||'').slice(0,10); }
/* Guest online check-in: booking code + guest email must match (admin may
   pass admin=true). Allowed from the day before check-in until check-out,
   only from confirmed. Idempotent once checked in. */
async function onlineCheckin(db,{code,email,admin,today}={}){
 const b=(await db.query('SELECT * FROM bookings WHERE upper(code)=upper($1)',[String(code||'').trim()])).rows[0];
 if(!b) throw Object.assign(new Error('Booking not found'),{status:404});
 if(!admin&&String(email||'').toLowerCase()!==String(b.guest_email).toLowerCase())
  throw Object.assign(new Error('Email does not match this booking'),{status:403});
 if(b.status==='checked_in') return {booking:b,alreadyCheckedIn:true};
 if(b.status!=='confirmed')
  throw Object.assign(new Error('Booking is '+b.status+'; online check-in needs a confirmed booking'),{status:409});
 const todayStr=today||new Date().toISOString().slice(0,10);
 const dayBefore=new Date(Date.parse(dateStr(b.check_in)+'T00:00:00Z')-864e5).toISOString().slice(0,10);
 if(todayStr<dayBefore)
  throw Object.assign(new Error('Online check-in opens the day before check-in ('+dayBefore+')'),{status:409});
 if(todayStr>=dateStr(b.check_out))
  throw Object.assign(new Error('This stay has already ended'),{status:409});
 const upd=(await db.query("UPDATE bookings SET status='checked_in',checked_in_at=now() WHERE id=$1 RETURNING *",[b.id])).rows[0];
 if(b.user_id) await db.query('INSERT INTO notifications(user_id,kind,body) VALUES($1,$2,$3)',
  [b.user_id,'checkin','Online check-in complete for booking '+b.code+'.']);
 return {booking:upd,alreadyCheckedIn:false}; }
/* Redeem loyalty points for a gift card. Points are deducted with a guarded
   UPDATE so concurrent redeems cannot overspend; gift card is demo value. */
async function redeemLoyalty(db,user,pointsWanted){
 const blocks=Math.max(1,Math.floor((parseInt(pointsWanted,10)||LOYALTY_REDEEM.points)/LOYALTY_REDEEM.points));
 const points=blocks*LOYALTY_REDEEM.points, amount=blocks*LOYALTY_REDEEM.amount;
 const upd=(await db.query(
  'UPDATE users SET loyalty_points=loyalty_points-$1 WHERE id=$2 AND loyalty_points>=$1 RETURNING loyalty_points',
  [points,user.id])).rows[0];
 if(!upd) throw Object.assign(new Error('Not enough loyalty points: '+points+' needed for a £'+amount+' gift card'),{status:409});
 const code='GC-'+crypto.randomBytes(5).toString('hex').toUpperCase();
 try{
  const card=(await db.query(
   'INSERT INTO gift_cards(code,amount,balance,buyer_name,buyer_email,recipient,status) VALUES($1,$2,$2,$3,$4,$5,$6) RETURNING code,amount,balance,status,created_at',
   [code,amount,user.name||'',user.email||'',user.name||'','active'])).rows[0];
  return {giftCard:card,pointsRedeemed:points,loyaltyPoints:upd.loyalty_points,demo:true,
   note:'Demo gift card from loyalty points — no real money.'};
 }catch(e){ // refund the points if card creation failed
  await db.query('UPDATE users SET loyalty_points=loyalty_points+$1 WHERE id=$2',[points,user.id]);
  throw e; } }
/* Cheapest start dates for an N-night stay in the next `windowDays`, using
   the same dynamic pricing as booking (occupancy per night when known). */
function cheapestDates({roomPrice,nights=2,from,windowDays=60,occupancyByDate={},site,limit=5}={}){
 nights=Math.min(90,Math.max(1,parseInt(nights,10)||2));
 windowDays=Math.min(180,Math.max(nights,parseInt(windowDays,10)||60));
 const startStr=/^\d{4}-\d{2}-\d{2}$/.test(from||'')?from:new Date().toISOString().slice(0,10);
 const out=[];
 for(let i=0;i+nights<=windowDays;i++){
  const ci=new Date(Date.parse(startStr+'T12:00:00Z')+i*864e5).toISOString().slice(0,10);
  const co=new Date(Date.parse(ci+'T12:00:00Z')+nights*864e5).toISOString().slice(0,10);
  let occSum=0;
  for(let n=0;n<nights;n++){
   const ds=new Date(Date.parse(ci+'T12:00:00Z')+n*864e5).toISOString().slice(0,10);
   occSum+=Number(occupancyByDate[ds])||0; }
  const price=priceBooking({roomPrice,checkIn:ci,checkOut:co,rooms:1,site,occupancy:occSum/nights});
  out.push({checkIn:ci,checkOut:co,nights,total:price.total,
   perNight:+(price.total/nights).toFixed(2),avgMultiplier:price.dynamic.avgMultiplier}); }
 out.sort((a,b)=>a.total-b.total||a.checkIn.localeCompare(b.checkIn));
 return out.slice(0,Math.min(20,Math.max(1,parseInt(limit,10)||5))); }
/* Admin arrivals/departures board for one date (default today). */
async function arrivalsBoard(db,date){
 const day=/^\d{4}-\d{2}-\d{2}$/.test(date||'')?date:new Date().toISOString().slice(0,10);
 const cols=`b.*,h.name AS hotel_name,h.city,r.name AS room_name`;
 const arrivals=(await db.query(
  `SELECT ${cols} FROM bookings b JOIN hotels h ON h.id=b.hotel_id JOIN rooms r ON r.id=b.room_id
   WHERE b.check_in=$1 AND b.status IN('confirmed','checked_in') ORDER BY h.name,b.guest_name`,[day])).rows;
 const departures=(await db.query(
  `SELECT ${cols} FROM bookings b JOIN hotels h ON h.id=b.hotel_id JOIN rooms r ON r.id=b.room_id
   WHERE b.check_out=$1 AND b.status IN('confirmed','checked_in') ORDER BY h.name,b.guest_name`,[day])).rows;
 const inHouse=(await db.query(
  `SELECT count(*)::int AS n,COALESCE(SUM(rooms_count),0)::int AS rooms FROM bookings
   WHERE status='checked_in' AND check_in<=$1 AND check_out>$1`,[day])).rows[0];
 return {date:day,arrivals,departures,inHouse}; }

/* ===== Round-2 free features: stay-quote compare, itinerary, CSV export =====
   Seed/dynamic-pricing logic only — no external/paid API calls. */
function seedHotelsWithRooms(){
 return HOTELS.map((h,i)=>({id:i+1,name:h[0],city:h[1],country:h[2],stars:h[3],
  base_price:h[6],amenities:h[7],
  rooms:ROOM_TYPES.map((r,j)=>({id:(i+1)*10+j+1,name:r[0],price:Math.round(h[6]*r[1]),capacity:r[2]}))}));}
/* Cheapest room per hotel for the dates, total incl. tax (dynamic pricing,
   occupancy unknown = 0 unless caller supplies it per room). */
function stayQuoteCompare(hotels,opts){
 opts=opts||{};
 const checkIn=/^\d{4}-\d{2}-\d{2}$/.test(opts.checkIn||'')?opts.checkIn:new Date().toISOString().slice(0,10);
 let checkOut=/^\d{4}-\d{2}-\d{2}$/.test(opts.checkOut||'')?opts.checkOut:'';
 if(!checkOut||nightsBetween(checkIn,checkOut)<1)
  checkOut=new Date(Date.parse(checkIn+'T12:00:00Z')+2*864e5).toISOString().slice(0,10);
 const guests=Math.max(1,Math.min(10,parseInt(opts.guests,10)||2));
 const city=String(opts.city||'').trim().toLowerCase();
 const maxTotal=Number(opts.maxTotalGBP)||0;
 const site=opts.site||mergeSite(null);
 const quotes=[];
 for(const h of (hotels||[])){
  if(city&&!(h.city+' '+h.country+' '+h.name).toLowerCase().includes(city))continue;
  const rooms=(h.rooms||[]).filter(r=>!r.capacity||r.capacity>=guests)
   .sort((a,b)=>Number(a.price)-Number(b.price));
  if(!rooms.length)continue;
  const room=rooms[0];
  const price=priceBooking({roomPrice:Number(room.price),checkIn,checkOut,rooms:1,site});
  if(maxTotal&&price.total>maxTotal)continue;
  quotes.push({hotelId:h.id,hotel:h.name,city:h.city,country:h.country,stars:h.stars,
   roomId:room.id,room:room.name,capacity:room.capacity||null,
   nights:price.nights,totalGBP:price.total,perNightGBP:+(price.total/price.nights).toFixed(2),
   taxGBP:price.tax,avgMultiplier:price.dynamic.avgMultiplier,pointsEarned:price.points});
 }
 quotes.sort((a,b)=>a.totalGBP-b.totalGBP);
 return {checkIn,checkOut,guests,city:city||null,quotes:quotes.slice(0,12),demo:true,
  note:'DEMO stay quotes with dynamic pricing incl. 10% tax. Availability is not checked here — open the hotel to book.'};}
/* Day-by-day plan from the bundled attraction list (no weather/provider call). */
function itineraryFor(city,days){
 const list=attractionsFor(city);
 const n=Math.max(1,Math.min(7,parseInt(days,10)||2));
 const slots=['Morning','Afternoon','Evening'];
 const plan=[];
 for(let d=0;d<n;d++){
  const items=list.length?slots.map((slot,i)=>{
    const a=list[(d*slots.length+i)%list.length];
    return {slot,name:a.name,type:a.type,distance:a.distance,rating:a.rating};})
   :[{slot:'Morning',name:'Explore '+city,type:'Free time',distance:'—',rating:null}];
  plan.push({day:d+1,items});}
 return {city,days:n,plan,demo:true,
  note:'DEMO itinerary from the bundled attraction list — check opening hours/tickets on official sources.'};}
function csvCell(v){const s=String(v??'');return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;}
/* Admin CSV of bookings WITHOUT guest name/email. */
function bookingsCsv(bookings){
 const head=['id','code','hotel','city','room','check_in','check_out','guests','rooms','status','payment_status','total_gbp','points_earned','created_at'];
 const lines=[head.join(',')];
 for(const b of (bookings||[]))lines.push([b.id,b.code||'',b.hotel_name||'',b.city||'',b.room_name||'',
  String(b.check_in||'').slice(0,10),String(b.check_out||'').slice(0,10),b.guests||'',b.rooms_count||'',
  b.status||'',b.payment_status||'',Number(b.total)||0,b.points_earned||0,
  b.created_at?new Date(b.created_at).toISOString():''].map(csvCell).join(','));
 return lines.join('\n')+'\n';}

/* Round-3 free features: room recommendation + stay budget plan (demo, pure;
   availability is NOT checked — opening the hotel checks real availability). */
function roomRecommendation(hotels,opts){
 opts=opts||{};
 const guests=Math.max(1,Math.min(10,parseInt(opts.guests,10)||2));
 const city=String(opts.city||'').trim().toLowerCase();
 const maxNightly=Number(opts.maxNightlyGBP)||0;
 const want=String(opts.amenities||'').split(',').map(s=>s.trim().toLowerCase()).filter(Boolean);
 const rows=[];
 for(const h of (hotels||[])){
  if(city&&!(h.city+' '+h.country+' '+h.name).toLowerCase().includes(city))continue;
  const amen=String(h.amenities||'').toLowerCase().split(',');
  if(!want.every(a=>amen.includes(a)))continue;
  for(const r of (h.rooms||[])){
   if(Number(r.capacity)<guests)continue;
   if(maxNightly&&Number(r.price)>maxNightly)continue;
   rows.push({hotelId:h.id,hotel:h.name,city:h.city,country:h.country,stars:h.stars,
     roomId:r.id,room:r.name,capacity:Number(r.capacity),
     nightlyGBP:Math.round(Number(r.price)*100)/100,amenities:h.amenities});}}
 rows.sort((a,b)=>a.nightlyGBP-b.nightlyGBP||b.stars-a.stars);
 return {guests,city:opts.city||null,maxNightlyGBP:maxNightly||null,
   recommendations:rows.slice(0,10),demo:true,
   note:'DEMO recommendation from listed room prices; availability for your dates is checked when you open the hotel.'};
}
function stayBudgetPlan(hotels,opts){
 opts=opts||{};
 const budget=Math.max(20,Math.min(20000,Number(opts.totalBudgetGBP)||300));
 const nights=Math.max(1,Math.min(30,parseInt(opts.nights,10)||2));
 const guests=Math.max(1,Math.min(10,parseInt(opts.guests,10)||2));
 const city=String(opts.city||'').trim().toLowerCase();
 const taxRate=0.10, options=[];
 for(const h of (hotels||[])){
  if(city&&!(h.city+' '+h.country+' '+h.name).toLowerCase().includes(city))continue;
  const fitting=(h.rooms||[]).filter(r=>Number(r.capacity)>=guests)
    .sort((a,b)=>Number(a.price)-Number(b.price))[0];
  if(!fitting)continue;
  const est=Math.round(Number(fitting.price)*nights*(1+taxRate)*100)/100;
  if(est<=budget)options.push({hotelId:h.id,hotel:h.name,city:h.city,country:h.country,
    stars:h.stars,room:fitting.name,nightlyGBP:Number(fitting.price),
    estimatedTotalGBP:est,leftGBP:Math.round((budget-est)*100)/100});}
 options.sort((a,b)=>b.leftGBP-a.leftGBP);
 return {totalBudgetGBP:budget,nights,guests,
   maxNightlyBeforeTaxGBP:Math.round(budget/nights/(1+taxRate)*100)/100,
   options:options.slice(0,10),demo:true,
   note:'DEMO budget plan: cheapest fitting room x nights + 10% tax, before dynamic pricing/add-ons. Availability not checked.'};
}


/* ===== Round-4 free features: packing list, cancellation estimate, amenity coverage ===== */
function packingList(opts){
 opts=opts||{};
 const city=String(opts.city||'').trim()||'your destination';
 const days=Math.max(1,Math.min(30,parseInt(opts.days,10)||3));
 const purpose=['leisure','business','beach'].includes(String(opts.purpose||'').toLowerCase())
  ?String(opts.purpose).toLowerCase():'leisure';
 const month=/^\d{4}-(\d{2})/.test(String(opts.checkIn||''))
  ?Number(String(opts.checkIn).slice(5,7)):new Date().getUTCMonth()+1;
 const warm=[5,6,7,8,9].includes(month);
 const items=['Passport / ID','Phone charger','Travel adapter','Toiletries','Medicines',
  Math.min(days,7)+'× outfits','Comfortable walking shoes','Reusable water bottle'];
 if(warm)items.push('Light layers','Sun cream','Sunglasses','Swimwear');
 else items.push('Warm coat','Layers / jumper','Umbrella','Gloves');
 if(purpose==='business')items.push('Laptop + charger','Smart outfit','Notebook');
 if(purpose==='beach')items.push('Beach towel','Sandals','Dry bag');
 if(days>7)items.push('Laundry bag','Extra chargers / cables');
 return {city,days,purpose,season:warm?'warm':'cool',items,demo:true,
  note:'DEMO packing list from days/purpose/season only — check the live weather and airline baggage rules before you travel.'};
}
function cancellationRefund(opts){
 opts=opts||{};
 const total=Math.max(0,Math.min(100000,Number(opts.totalGBP)||0));
 let daysBefore=Number(opts.daysBeforeCheckIn);
 if(!Number.isFinite(daysBefore)&&/^\d{4}-\d{2}-\d{2}$/.test(String(opts.checkIn||'')))
  daysBefore=Math.floor((Date.parse(opts.checkIn+'T12:00:00Z')-Date.now())/86400000);
 if(!Number.isFinite(daysBefore))daysBefore=7;
 daysBefore=Math.max(-30,Math.min(365,Math.floor(daysBefore)));
 const percent=daysBefore>=7?100:daysBefore>=3?50:daysBefore>=1?25:0;
 const refund=Math.round(total*percent)/100;
 return {totalGBP:Math.round(total*100)/100,daysBeforeCheckIn:daysBefore,
  refundPercent:percent,refundGBP:refund,feeGBP:Math.round((total-refund)*100)/100,demo:true,
  policy:'DEMO policy: 7+ days 100%, 3-6 days 50%, 1-2 days 25%, check-in day or later 0%.',
  note:'DEMO estimate only — no booking is cancelled and no money moves.'};
}
function amenityCoverage(hotels,opts){
 opts=opts||{};
 const wanted=String(opts.amenity||'').trim().toLowerCase();
 const byAmenity={};
 for(const h of (hotels||[])){
  for(const a of String(h.amenities||'').split(',').map(s=>s.trim().toLowerCase()).filter(Boolean)){
   if(!byAmenity[a])byAmenity[a]={amenity:a,hotels:0,cities:new Set(),cheapest:null};
   const row=byAmenity[a];row.hotels++;row.cities.add(h.city);
   const price=Number(h.base_price)||null;
   if(price&&(!row.cheapest||price<row.cheapest.basePriceGBP))
    row.cheapest={hotelId:h.id,hotel:h.name,city:h.city,basePriceGBP:price};
  }}
 let rows=Object.values(byAmenity).map(r=>({amenity:r.amenity,hotels:r.hotels,
  cities:[...r.cities].sort(),cheapest:r.cheapest}))
  .sort((a,b)=>b.hotels-a.hotels||a.amenity.localeCompare(b.amenity));
 if(wanted)rows=rows.filter(r=>r.amenity===wanted);
 return {amenities:rows,totalHotels:(hotels||[]).length,demo:true,
  note:'DEMO coverage from listed hotel amenities; base price before dynamic pricing/tax. Availability not checked.'};
}

module.exports={getPool,ensureDb,getSite,mergeSite,DEFAULT_SITE,HOTELS,ROOM_TYPES,IMG,ADDONS,priceBooking,nightsBetween,
 hashPassword,verifyPassword,sha256,isAdmin,timingSafeEq,logApi,redact,
 ATTRACTIONS,attractionsFor,fetchWeather,dynamicFactor,nightlyPrices,GROUP_MIN_ROOMS,GROUP_DISCOUNT_PERCENT,
 integrationsStatus,createStripeCheckout,verifyStripeSession,verifyStripeWebhook,readRawBody,
 sendEmail,sendBookingEmail,bookingEmailContent,retryEmailQueue,emailRetryLimit,safeOrigin,stripSecrets,
 LOYALTY_REDEEM,cleanArrivalTime,onlineCheckin,redeemLoyalty,cheapestDates,arrivalsBoard,
 seedHotelsWithRooms,stayQuoteCompare,itineraryFor,bookingsCsv,roomRecommendation,stayBudgetPlan,
 packingList,cancellationRefund,amenityCoverage};
