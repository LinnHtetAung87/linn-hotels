'use strict';
const H=require('./_hotel');
const TOOLS=[
 {name:'search_hotels',description:'Search hotels by city, stars, max price, amenities',inputSchema:{type:'object',properties:{city:{type:'string'},stars:{type:'number'},maxPrice:{type:'number'},amenities:{type:'string'}}}},
 {name:'get_hotel',description:'Get one hotel with rooms and reviews',inputSchema:{type:'object',properties:{id:{type:'number'}},required:['id']}},
 {name:'list_bookings',description:'(admin) List recent bookings',inputSchema:{type:'object',properties:{limit:{type:'number'}}}},
 {name:'get_analytics',description:'(admin) Booking/revenue analytics',inputSchema:{type:'object',properties:{}}},
 {name:'get_reviews',description:'Reviews for a hotel',inputSchema:{type:'object',properties:{hotelId:{type:'number'}},required:['hotelId']}},
 {name:'check_availability',description:'Check room availability and price for dates',inputSchema:{type:'object',properties:{roomId:{type:'number'},checkIn:{type:'string'},checkOut:{type:'string'},rooms:{type:'number'},addons:{type:'array',items:{type:'string'}},promoCode:{type:'string'}},required:['roomId','checkIn','checkOut']}},
 {name:'get_site_content',description:'Get customer-site content/config',inputSchema:{type:'object',properties:{}}},
 {name:'update_site_content',description:'(admin) Update customer-site content (merged over defaults)',inputSchema:{type:'object',properties:{site:{type:'object'}},required:['site']}},
 {name:'cancel_booking',description:'(admin) Cancel a booking by id or code',inputSchema:{type:'object',properties:{id:{type:'number'},code:{type:'string'}}}},
 {name:'get_loyalty',description:'(admin) Loyalty points for a user email, or top members',inputSchema:{type:'object',properties:{email:{type:'string'}}}},
 {name:'get_weather',description:'Live weather at a hotel (Open-Meteo) by hotelId or city',inputSchema:{type:'object',properties:{hotelId:{type:'number'},city:{type:'string'}}}},
 {name:'get_attractions',description:'Nearby attractions for a hotel city by hotelId or city',inputSchema:{type:'object',properties:{hotelId:{type:'number'},city:{type:'string'}}}},
 {name:'find_cheapest_dates',description:'Cheapest start dates for an N-night stay in the next 60 days (demo dynamic pricing incl. tax) by roomId or hotelId',inputSchema:{type:'object',properties:{roomId:{type:'number'},hotelId:{type:'number'},nights:{type:'number'},from:{type:'string'}}}},
 {name:'get_arrivals',description:'(admin) Arrivals/departures board for a date (default today) plus in-house count',inputSchema:{type:'object',properties:{date:{type:'string'}}}},
 {name:'get_stay_quote_compare',description:'DEMO cheapest-room quote per hotel for checkIn/checkOut/guests (optional city, maxTotalGBP), dynamic pricing incl. tax; availability not checked',inputSchema:{type:'object',properties:{checkIn:{type:'string'},checkOut:{type:'string'},guests:{type:'number'},city:{type:'string'},maxTotalGBP:{type:'number'}}}},
 {name:'get_itinerary',description:'DEMO day-by-day itinerary (1-7 days) for a city or hotelId from bundled attractions; no provider call',inputSchema:{type:'object',properties:{city:{type:'string'},hotelId:{type:'number'},days:{type:'number'}}}},
 {name:'export_bookings_csv',description:'(admin) Export recent bookings as CSV; guest name/email excluded',inputSchema:{type:'object',properties:{}}},
 {name:'online_checkin',description:'(admin) Online check-in a confirmed booking by code (opens day before check-in)',inputSchema:{type:'object',properties:{code:{type:'string'}},required:['code']}},
 {name:'get_room_recommendation',description:'DEMO room recommendation by guests, optional city, maxNightlyGBP and amenities (comma list); availability not checked',inputSchema:{type:'object',properties:{guests:{type:'number'},city:{type:'string'},maxNightlyGBP:{type:'number'},amenities:{type:'string'}}}},
 {name:'get_stay_budget_plan',description:'DEMO stay budget plan: hotels whose cheapest fitting room x nights + 10% tax fits totalBudgetGBP (guests, optional city); availability not checked',inputSchema:{type:'object',properties:{totalBudgetGBP:{type:'number'},nights:{type:'number'},guests:{type:'number'},city:{type:'string'}}}},
 {name:'set_hotel_active',description:'(admin) Show/hide a hotel on the customer site by id + active boolean',inputSchema:{type:'object',properties:{id:{type:'number'},active:{type:'boolean'}},required:['id','active']}},
 {name:'get_packing_list',description:'DEMO packing list by city, days, purpose (leisure/business/beach) and check-in season',inputSchema:{type:'object',properties:{city:{type:'string'},days:{type:'number'},purpose:{type:'string'},checkIn:{type:'string'}}}},
 {name:'get_cancellation_refund_estimate',description:'DEMO cancellation refund estimate from totalGBP and daysBeforeCheckIn (or checkIn date); cancels nothing',inputSchema:{type:'object',properties:{totalGBP:{type:'number'},daysBeforeCheckIn:{type:'number'},checkIn:{type:'string'}}}},
 {name:'get_amenity_coverage',description:'DEMO amenity coverage: hotels/cities per amenity and cheapest hotel with it (optional amenity filter)',inputSchema:{type:'object',properties:{amenity:{type:'string'}}}}];
function send(res,obj){ res.statusCode=200; res.setHeader('Content-Type','application/json'); res.end(JSON.stringify(obj)); }
function rpcError(id,code,message){ return {jsonrpc:'2.0',id:id??null,error:{code,message}}; }
module.exports=async(req,res)=>{
 let body=req.body&&typeof req.body==='object'?req.body:null;
 if(!body){ let data=''; for await(const c of req) data+=c; try{body=JSON.parse(data||'{}');}catch(e){ return send(res,rpcError(null,-32700,'Parse error')); } }
 const id=body.id??null, method=body.method, params=body.params||{};
 try{
  if(method==='initialize') return send(res,{jsonrpc:'2.0',id,result:{protocolVersion:'2024-11-05',serverInfo:{name:'linn-hotels',version:'1.1.0'},capabilities:{tools:{}}}});
  if(method==='notifications/initialized') return send(res,{jsonrpc:'2.0',id,result:{}});
  if(method==='tools/list') return send(res,{jsonrpc:'2.0',id,result:{tools:TOOLS}});
  if(method!=='tools/call') return send(res,rpcError(id,-32601,'Method not found: '+method));
  const name=params.name, args=params.arguments||{};
  if(!TOOLS.some(t=>t.name===name)) return send(res,rpcError(id,-32601,'Unknown tool: '+name));
  const adminTools=['list_bookings','get_analytics','update_site_content','cancel_booking','get_loyalty','get_arrivals','online_checkin','export_bookings_csv','set_hotel_active'];
  if(adminTools.includes(name)&&!H.isAdmin(req,args)) return send(res,rpcError(id,-32001,'Admin password required (x-admin-password header)'));
  const db=H.getPool();
  if(!db){ if(name==='get_stay_quote_compare') return ok(res,id,{demo:true,compare:H.stayQuoteCompare(H.seedHotelsWithRooms(),{...args,site:H.mergeSite(null)})});
    if(name==='get_itinerary'){ const h=seedHotel(args);
      return ok(res,id,{demo:true,itinerary:H.itineraryFor(args.city||h.city,args.days)}); }
    if(name==='get_site_content') return ok(res,id,{demo:true,site:H.mergeSite(null)});
    if(name==='get_room_recommendation') return ok(res,id,{demo:true,recommendation:H.roomRecommendation(H.seedHotelsWithRooms(),args)});
    if(name==='get_stay_budget_plan') return ok(res,id,{demo:true,plan:H.stayBudgetPlan(H.seedHotelsWithRooms(),args)});
    if(name==='get_packing_list') return ok(res,id,{demo:true,packing:H.packingList(args)});
    if(name==='get_cancellation_refund_estimate') return ok(res,id,{demo:true,refund:H.cancellationRefund(args)});
    if(name==='get_amenity_coverage') return ok(res,id,{demo:true,coverage:H.amenityCoverage(H.seedHotelsWithRooms(),args)});
    if(name==='get_weather'||name==='get_attractions'){ const h=seedHotel(args);
      return ok(res,id,name==='get_attractions'?{demo:true,city:h.city,attractions:H.attractionsFor(h.city)}
        :{demo:true,hotel:h.name,city:h.city,weather:await H.fetchWeather(h.lat,h.lng)}); }
    return send(res,rpcError(id,-32001,'Database not configured (demo mode)')); }
  await H.ensureDb(db); const site=await H.getSite(db); let result;
  const reqArg=(k)=>{ if(args[k]==null||args[k]==='') throw Object.assign(new Error('Missing required argument: '+k),{rpc:-32602}); return args[k]; };
  switch(name){
   case 'search_hotels': { let rows=(await db.query('SELECT * FROM hotels WHERE active ORDER BY stars DESC,base_price')).rows;
     rows=rows.filter(h=>(!args.city||(h.city+' '+h.country+' '+h.name).toLowerCase().includes(String(args.city).toLowerCase()))
       &&(!args.stars||h.stars>=args.stars)&&(!args.maxPrice||Number(h.base_price)<=args.maxPrice)
       &&(!args.amenities||String(args.amenities).split(',').every(a=>(h.amenities||'').split(',').includes(a.trim()))));
     result={hotels:rows}; break; }
   case 'get_hotel': { const hid=reqArg('id');
     const h=(await db.query('SELECT * FROM hotels WHERE id=$1',[hid])).rows[0];
     if(!h) throw Object.assign(new Error('Hotel not found'),{rpc:-32602});
     result={hotel:h,rooms:(await db.query('SELECT * FROM rooms WHERE hotel_id=$1 ORDER BY price',[hid])).rows,
       reviews:(await db.query('SELECT * FROM reviews WHERE hotel_id=$1 AND approved ORDER BY created_at DESC LIMIT 20',[hid])).rows}; break; }
   case 'list_bookings': result={bookings:(await db.query(`SELECT b.*,h.name AS hotel_name FROM bookings b JOIN hotels h ON h.id=b.hotel_id ORDER BY b.created_at DESC LIMIT $1`,[Math.min(200,parseInt(args.limit,10)||50)])).rows}; break;
   case 'get_analytics': { const hotelApi=require('./hotel'); result=await hotelApi.analytics(db); break; }
   case 'get_reviews': result={reviews:(await db.query('SELECT * FROM reviews WHERE hotel_id=$1 AND approved ORDER BY created_at DESC LIMIT 50',[reqArg('hotelId')])).rows}; break;
   case 'check_availability': { const room=(await db.query('SELECT * FROM rooms WHERE id=$1',[reqArg('roomId')])).rows[0];
     if(!room) throw Object.assign(new Error('Room not found'),{rpc:-32602});
     const booked=(await db.query(`SELECT COALESCE(SUM(rooms_count),0)::int AS n FROM bookings WHERE room_id=$1 AND status IN('confirmed','checked_in') AND check_in<$3 AND check_out>$2`,[room.id,reqArg('checkIn'),reqArg('checkOut')])).rows[0].n;
     const occupancy=room.total_units?booked/room.total_units:0;
     result={available:Math.max(0,room.total_units-booked),occupancyRate:+occupancy.toFixed(2),
       price:H.priceBooking({roomPrice:Number(room.price),checkIn:args.checkIn,checkOut:args.checkOut,rooms:args.rooms,addons:args.addons,promoCode:args.promoCode,site,occupancy})}; break; }
   case 'get_site_content': result={site}; break;
   case 'update_site_content': { const merged=H.mergeSite(reqArg('site'));
     await db.query('INSERT INTO site_content(id,content,updated_at) VALUES(1,$1,now()) ON CONFLICT(id) DO UPDATE SET content=$1,updated_at=now()',[JSON.stringify(merged)]);
     result={site:merged}; break; }
   case 'cancel_booking': { if(!args.id&&!args.code) throw Object.assign(new Error('id or code required'),{rpc:-32602});
     const b=(await db.query('SELECT * FROM bookings WHERE id=$1 OR code=$2',[parseInt(args.id,10)||0,args.code||''])).rows[0];
     if(!b) throw Object.assign(new Error('Booking not found'),{rpc:-32602});
     await db.query("UPDATE bookings SET status='cancelled' WHERE id=$1",[b.id]); result={cancelled:b.code}; break; }
   case 'get_weather': { const h=await hotelFor(db,args);
     result={hotel:h.name,city:h.city,weather:await H.fetchWeather(h.lat,h.lng)}; break; }
   case 'get_attractions': { const h=await hotelFor(db,args);
     result={hotel:h.name,city:h.city,attractions:H.attractionsFor(h.city)}; break; }
   case 'find_cheapest_dates': { let room=null;
     if(args.roomId) room=(await db.query('SELECT * FROM rooms WHERE id=$1',[args.roomId])).rows[0];
     else if(args.hotelId) room=(await db.query('SELECT * FROM rooms WHERE hotel_id=$1 AND active ORDER BY price LIMIT 1',[args.hotelId])).rows[0];
     if(!room) throw Object.assign(new Error('Room not found (give roomId or hotelId)'),{rpc:-32602});
     const from=/^\d{4}-\d{2}-\d{2}$/.test(args.from||'')?args.from:new Date().toISOString().slice(0,10);
     const occRows=(await db.query(`SELECT check_in,check_out,rooms_count FROM bookings
       WHERE room_id=$1 AND status IN('confirmed','checked_in','pending_payment') AND check_out>$2`,[room.id,from])).rows;
     const occupancyByDate={};
     for(const b of occRows){ let d=String(b.check_in).slice(0,10); const end=String(b.check_out).slice(0,10); let guard=0;
       while(d<end&&guard++<365){ occupancyByDate[d]=(occupancyByDate[d]||0)+(room.total_units?b.rooms_count/room.total_units:0);
         d=new Date(Date.parse(d+'T12:00:00Z')+864e5).toISOString().slice(0,10); } }
     result={demo:true,roomId:room.id,roomName:room.name,
       dates:H.cheapestDates({roomPrice:Number(room.price),nights:args.nights,from,site,occupancyByDate})}; break; }
   case 'get_arrivals': result=await H.arrivalsBoard(db,args.date); break;
   case 'online_checkin': { const r=await H.onlineCheckin(db,{code:reqArg('code'),admin:true});
     result={booking:r.booking,alreadyCheckedIn:r.alreadyCheckedIn}; break; }
   case 'get_stay_quote_compare': { const hotels=(await db.query('SELECT * FROM hotels WHERE active ORDER BY stars DESC,base_price')).rows;
     const rooms=(await db.query('SELECT * FROM rooms WHERE active ORDER BY price')).rows;
     hotels.forEach(h=>{h.rooms=rooms.filter(r=>r.hotel_id===h.id);});
     result={compare:H.stayQuoteCompare(hotels,{...args,site})}; break; }
   case 'get_itinerary': { const h=args.city?null:await hotelFor(db,args);
     result={itinerary:H.itineraryFor(args.city||h.city,args.days)}; break; }
   case 'export_bookings_csv': { const rows=(await db.query(
     `SELECT b.*,h.name AS hotel_name,h.city,r.name AS room_name FROM bookings b
      JOIN hotels h ON h.id=b.hotel_id JOIN rooms r ON r.id=b.room_id
      ORDER BY b.created_at DESC LIMIT 500`)).rows;
     result={filename:'linn-hotels-bookings.csv',rows:rows.length,csv:H.bookingsCsv(rows),
      note:'Guest name/email excluded.'}; break; }
   case 'get_room_recommendation': { const hotels=(await db.query('SELECT * FROM hotels WHERE active ORDER BY stars DESC,base_price')).rows;
     const rooms=(await db.query('SELECT * FROM rooms WHERE active ORDER BY price')).rows;
     hotels.forEach(h=>{h.rooms=rooms.filter(r=>r.hotel_id===h.id);});
     result={recommendation:H.roomRecommendation(hotels,args)}; break; }
   case 'get_stay_budget_plan': { const hotels=(await db.query('SELECT * FROM hotels WHERE active ORDER BY stars DESC,base_price')).rows;
     const rooms=(await db.query('SELECT * FROM rooms WHERE active ORDER BY price')).rows;
     hotels.forEach(h=>{h.rooms=rooms.filter(r=>r.hotel_id===h.id);});
     result={plan:H.stayBudgetPlan(hotels,args)}; break; }
   case 'set_hotel_active': { const hid=parseInt(reqArg('id'),10);
     if(!hid||typeof args.active!=='boolean') throw Object.assign(new Error('id and active (boolean) required'),{rpc:-32602});
     const rows=(await db.query('UPDATE hotels SET active=$1 WHERE id=$2 RETURNING id,name,city,active',[args.active,hid])).rows;
     if(!rows.length) throw Object.assign(new Error('Hotel not found'),{rpc:-32602});
     result={hotel:rows[0]}; break; }
   case 'get_packing_list': result={packing:H.packingList(args)}; break;
   case 'get_cancellation_refund_estimate': result={refund:H.cancellationRefund(args)}; break;
   case 'get_amenity_coverage': { const hotels=(await db.query('SELECT * FROM hotels WHERE active ORDER BY stars DESC,base_price')).rows;
     result={coverage:H.amenityCoverage(hotels,args)}; break; }
   case 'get_loyalty': result=args.email
     ? {user:(await db.query('SELECT id,name,email,loyalty_points FROM users WHERE lower(email)=lower($1)',[args.email])).rows[0]||null}
     : {members:(await db.query('SELECT id,name,email,loyalty_points FROM users ORDER BY loyalty_points DESC LIMIT 50')).rows}; break;
  }
  await H.logApi(db,'POST','/api/mcp',name,200,'');
  return ok(res,id,result);
 }catch(e){ return send(res,rpcError(id,e.rpc||-32603,e.message)); }
};
function ok(res,id,result){ return send(res,{jsonrpc:'2.0',id,result:{content:[{type:'text',text:JSON.stringify(result,null,2)}],structuredContent:result}}); }
function seedHotel(args){ const h=H.HOTELS.find((x,i)=>i+1===parseInt(args.hotelId,10))
 ||H.HOTELS.find(x=>x[1].toLowerCase()===String(args.city||'').toLowerCase())||H.HOTELS[0];
 return {name:h[0],city:h[1],lat:h[4],lng:h[5]}; }
async function hotelFor(db,args){ let h=null;
 if(args.hotelId) h=(await db.query('SELECT * FROM hotels WHERE id=$1',[args.hotelId])).rows[0];
 else if(args.city) h=(await db.query('SELECT * FROM hotels WHERE lower(city)=lower($1) ORDER BY stars DESC LIMIT 1',[args.city])).rows[0];
 else h=(await db.query('SELECT * FROM hotels ORDER BY id LIMIT 1')).rows[0];
 if(!h) throw Object.assign(new Error('Hotel not found'),{rpc:-32602}); return h; }
module.exports.TOOLS=TOOLS;
