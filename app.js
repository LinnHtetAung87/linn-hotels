'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I18N={
en:{navHotels:'Hotels',navBookings:'My bookings',navWishlist:'Wishlist',navCompare:'Compare',navAccount:'Account',navAdmin:'Admin',
 city:'City / hotel',checkIn:'Check-in',checkOut:'Check-out',guests:'Guests',search:'Search',featured:'Featured hotels',
 filters:'Filters',minStars:'Minimum stars',maxPrice:'Max price / night (GBP)',sortBy:'Sort by',clear:'Clear',
 hotels:'Hotels',noHotels:'No hotels match.',loyalty:'Loyalty',guestReviews:'Guest reviews',back:'← Back',rooms:'Rooms',
 priceCalendar:'Price calendar (first room, weekend uplift)',map:'Map',chatHotel:'Chat with hotel',send:'Send',reviews:'Reviews',
 writeReview:'Write a review',yourName:'Your name',rating:'Rating',comment:'Comment',submitReview:'Submit review',
 find:'Find',login:'Log in',register:'Register',password:'Password',logout:'Log out',apiLog:'API JSON log (this browser)',
 refresh:'Refresh',adminPanel:'Admin panel',unlock:'Unlock',bookNow:'Book now',roomsCount:'Rooms',addons:'Add-ons',
 promoCode:'Promo code',demoPayment:'Demo payment (no real money)',cardNumber:'Card number',expiry:'Expiry MM/YY',
 cardName:'Name on card',cardNote:'Card is validated in your browser only and never sent or stored.',
 confirmBooking:'Confirm booking',perNight:'/ night',view:'View & book',wishlistAdd:'♡ Wishlist',compareAdd:'Compare',
 demoMode:'⚠️ Demo mode — database not connected. Data is kept in this browser only.',nights:'nights',total:'Total',
 cancel:'Cancel booking',points:'points',booked:'Booking confirmed',invalidCard:'Invalid demo card details.',
 signedInAs:'Signed in as',notSignedIn:'Not signed in.',capacity:'sleeps',size:'m²',available:'available',
 breakfast:'Breakfast (£15/night/room)',spa:'Spa session (£40)',roomService:'Room service credit (£25)',
 airportTransfer:'Airport transfer (£35)',subtotal:'Subtotal',discount:'Discount',tax:'Tax (10%)',earn:'You earn',
 status:'Status',noBookings:'No bookings yet.',remove:'Remove', chatSent:'Message sent',reviewThanks:'Thanks for your review!',
 navGiftCards:'Gift cards',virtualTour:'Virtual tour (drag to look around)',dragHint:'↔ Drag to look around',
 weatherAtHotel:'Weather at hotel',nearbyAttractions:'Nearby attractions',dynamicNote:'Prices move with weekend, season and occupancy — multiplier shown per day.',
 buyGiftCard:'Buy a gift card (demo)',amount:'Amount (£10–£1000)',recipient:'Recipient',checkBalance:'Check balance',
 giftCardCode:'Gift card code',apply:'Apply',groupBooking:'Group / corporate booking',
 groupNote:'5+ rooms: 10% group discount applied automatically.',company:'Company',
 groupDiscount:'Group discount (10%)',giftCardApplied:'Gift card',dynamicPricing:'Dynamic pricing',
 lobby:'Lobby',poolScene:'Pool & spa',roomScene:'Room',balance:'Balance',giftBought:'Gift card created',
 occupancy:'Occupancy',clean:'Clean',dirty:'Dirty',occupied:'Occupied',maintenance:'Maintenance',
 paymentMethod:'Payment method',stripeTest:'Stripe test checkout (free test mode, no real money)',
 stripeReady:'Stripe test mode is connected — you will be redirected to Stripe to pay with a test card (4242 4242 4242 4242).',
 stripeNotReady:'Stripe is not connected yet (STRIPE_SECRET_KEY unset) — demo payment will be used.',
 redirectingStripe:'Redirecting to Stripe test checkout…',paymentSuccess:'Stripe test payment successful — booking confirmed!',
 paymentCancelled:'Stripe checkout cancelled — booking cancelled, no payment taken.',
 paymentPending:'Payment not completed yet.',emailSent:'Confirmation email sent.',emailQueued:'Confirmation email queued (mail provider not configured yet).',
 integrations:'Integrations',configured:'Configured',notConfigured:'Not configured',testMode:'test mode',
 specialRequests:'Special requests (optional)',specialRequestsPh:'High floor, quiet room, cot…',
 arrivalTime:'Arrival time',onlineCheckin:'Online check-in',checkedIn:'Checked in ✓',
 redeemPoints:'Redeem 1000 points → £10 gift card (demo)',redeemHint:'Loyalty: 1000 points = £10 demo gift card.',
 cheapestDates:'Cheapest dates',cheapestHint:'Cheapest start dates for your stay length (dynamic pricing, incl. tax).',
 arrivalsToday:'Arrivals / departures today',arrivals:'Arrivals',departures:'Departures',inHouse:'In house',
 stayCompare:'Stay quote compare (demo)',stayCompareHint:'Cheapest room per hotel for your dates, dynamic pricing incl. tax. Availability is checked when you open the hotel.',
 compareQuotes:'Compare quotes',itinerary:'Itinerary planner (demo)',days:'Days',planItinerary:'Plan itinerary',
 exportCsv:'Export bookings CSV (admin, no guest details)',noQuotes:'No quotes match — try other dates/city.',day:'Day',
 roomRecommend:'Room recommendation (demo)',recommendRooms:'Recommend rooms',stayBudget:'Stay budget planner (demo)',
 totalBudget:'Total budget £',planBudget:'Plan budget',leftOver:'left over',estTotal:'est. total incl. tax',
 hotelActiveAdmin:'Show / hide hotel (admin)',hotelId:'Hotel id',hotelVisible:'Visible on customer site',
 saveVisibility:'Save visibility',packing:'Packing list (demo)',purpose:'Purpose',packBtn:'Make list',
 cancelRefund:'Cancellation refund estimate (demo)',daysBefore:'Days before check-in',estimateRefund:'Estimate refund',
 amenityCoverage:'Amenity coverage (demo)',amenity:'Amenity',checkCoverage:'Check coverage'},
my:{navHotels:'ဟိုတယ်များ',navBookings:'ကျွန်ုပ်၏ ဘွတ်ကင်များ',navWishlist:'စိတ်ကြိုက်စာရင်း',navCompare:'နှိုင်းယှဉ်',navAccount:'အကောင့်',navAdmin:'အက်ဒမင်',
 city:'မြို့ / ဟိုတယ်',checkIn:'ဝင်ရောက်ရက်',checkOut:'ထွက်ခွာရက်',guests:'ဧည့်သည်',search:'ရှာဖွေ',featured:'အထူးဟိုတယ်များ',
 filters:'စစ်ထုတ်ရန်',minStars:'အနည်းဆုံး ကြယ်',maxPrice:'အများဆုံးဈေး/ည (GBP)',sortBy:'အစီအစဉ်',clear:'ရှင်းလင်း',
 hotels:'ဟိုတယ်များ',noHotels:'ကိုက်ညီသော ဟိုတယ်မရှိပါ။',loyalty:'သစ္စာရှိမှုအမှတ်',guestReviews:'ဧည့်သည်သုံးသပ်ချက်များ',back:'← နောက်သို့',rooms:'အခန်းများ',
 priceCalendar:'ဈေးနှုန်းပြက္ခဒိန် (ပထမအခန်း၊ ရက်သတ္တပတ်ကုန် ဈေးပို)',map:'မြေပုံ',chatHotel:'ဟိုတယ်နှင့် စကားပြော',send:'ပို့',reviews:'သုံးသပ်ချက်များ',
 writeReview:'သုံးသပ်ချက်ရေးရန်',yourName:'သင့်အမည်',rating:'အဆင့်သတ်မှတ်',comment:'မှတ်ချက်',submitReview:'သုံးသပ်ချက် တင်သွင်း',
 find:'ရှာ',login:'ဝင်ရောက်',register:'မှတ်ပုံတင်',password:'စကားဝှက်',logout:'ထွက်ရန်',apiLog:'API JSON မှတ်တမ်း (ဤ browser)',
 refresh:'ပြန်ဖွင့်',adminPanel:'အက်ဒမင် panel',unlock:'ဖွင့်ရန်',bookNow:'ယခု ဘွတ်ကင်',roomsCount:'အခန်းအရေအတွက်',addons:'အပိုဝန်ဆောင်မှုများ',
 promoCode:'ပရိုမိုကုဒ်',demoPayment:'ဒီမိုငွေပေးချေ (ငွေအစစ်မဟုတ်)',cardNumber:'ကတ်နံပါတ်',expiry:'သက်တမ်း MM/YY',
 cardName:'ကတ်ပေါ်အမည်',cardNote:'ကတ်ကို browser တွင်သာ စစ်ဆေးပြီး မပို့၊ မသိမ်းပါ။',
 confirmBooking:'ဘွတ်ကင် အတည်ပြု',perNight:'/ ည',view:'ကြည့်၍ ဘွတ်ကင်',wishlistAdd:'♡ စိတ်ကြိုက်',compareAdd:'နှိုင်းယှဉ်',
 demoMode:'⚠️ ဒီမိုမုဒ် — database မချိတ်ရသေးပါ။ ဒေတာကို ဤ browser တွင်သာ သိမ်းပါသည်။',nights:'ည',total:'စုစုပေါင်း',
 cancel:'ဘွတ်ကင် ပယ်ဖျက်',points:'အမှတ်',booked:'ဘွတ်ကင် အတည်ပြုပြီး',invalidCard:'ဒီမိုကတ် အချက်အလက် မှားနေပါသည်။',
 signedInAs:'ဝင်ရောက်ထားသူ',notSignedIn:'မဝင်ရောက်ရသေးပါ။',capacity:'အိပ်နိုင်သူ',size:'m²',available:'ရနိုင်',
 breakfast:'မနက်စာ (£15/ည/အခန်း)',spa:'Spa (£40)',roomService:'အခန်းဝန်ဆောင်မှု (£25)',
 airportTransfer:'လေဆိပ်ကြိုပို့ (£35)',subtotal:'စုစုပေါင်းခွဲ',discount:'လျှော့ဈေး',tax:'အခွန် (10%)',earn:'ရရှိမည်',
 status:'အခြေအနေ',noBookings:'ဘွတ်ကင် မရှိသေးပါ။',remove:'ဖယ်ရှား', chatSent:'စာပို့ပြီး',reviewThanks:'သုံးသပ်ချက်အတွက် ကျေးဇူးတင်ပါသည်!',
 navGiftCards:'လက်ဆောင်ကတ်များ',virtualTour:'Virtual tour (ဆွဲ၍ ကြည့်ပါ)',dragHint:'↔ ဆွဲ၍ ပတ်ဝန်းကျင်ကြည့်ပါ',
 weatherAtHotel:'ဟိုတယ်ရှိ ရာသီဥတု',nearbyAttractions:'အနီးအနား လည်ပတ်စရာများ',dynamicNote:'ဈေးနှုန်းသည် ရက်သတ္တပတ်ကုန်၊ ရာသီနှင့် အခန်းပြည့်မှုအလိုက် ပြောင်းလဲပါသည်။',
 buyGiftCard:'လက်ဆောင်ကတ် ဝယ်ရန် (ဒီမို)',amount:'ပမာဏ (£10–£1000)',recipient:'လက်ခံသူ',checkBalance:'လက်ကျန် စစ်ရန်',
 giftCardCode:'လက်ဆောင်ကတ် ကုဒ်',apply:'အသုံးပြု',groupBooking:'အဖွဲ့ / ကုမ္ပဏီ ဘွတ်ကင်',
 groupNote:'အခန်း ၅ ခန်းနှင့်အထက်: ၁၀% အဖွဲ့လျှော့ဈေး အလိုအလျောက် ရပါသည်။',company:'ကုမ္ပဏီ',
 groupDiscount:'အဖွဲ့လျှော့ဈေး (10%)',giftCardApplied:'လက်ဆောင်ကတ်',dynamicPricing:'Dynamic ဈေးနှုန်း',
 lobby:'ဧည့်ခန်း',poolScene:'ရေကူးကန်',roomScene:'အခန်း',balance:'လက်ကျန်',giftBought:'လက်ဆောင်ကတ် ဖန်တီးပြီး',
 occupancy:'အခန်းပြည့်မှု',clean:'သန့်ရှင်း',dirty:'သန့်ရှင်းရန်လို',occupied:'ဧည့်သည်ရှိ',maintenance:'ပြုပြင်ဆဲ',
 paymentMethod:'ငွေပေးချေနည်း',stripeTest:'Stripe test checkout (free test mode, ငွေအစစ်မဟုတ်)',
 stripeReady:'Stripe test mode ချိတ်ပြီးပြီ — test card (4242 4242 4242 4242) ဖြင့် ပေးချေရန် Stripe သို့ သွားပါမည်။',
 stripeNotReady:'Stripe မချိတ်ရသေးပါ (STRIPE_SECRET_KEY မထည့်ရသေး) — demo payment သုံးပါမည်။',
 redirectingStripe:'Stripe test checkout သို့ သွားနေသည်…',paymentSuccess:'Stripe test payment အောင်မြင်ပြီး — ဘွတ်ကင် အတည်ပြုပြီး!',
 paymentCancelled:'Stripe checkout ပယ်ဖျက်ပြီး — ဘွတ်ကင် ပယ်ဖျက်ပြီး၊ ငွေမယူပါ။',
 paymentPending:'ငွေပေးချေမှု မပြီးသေးပါ။',emailSent:'အတည်ပြု email ပို့ပြီးပြီ။',emailQueued:'အတည်ပြု email queue ထဲမှာပါ (mail provider မချိတ်ရသေး)။',
 integrations:'Integrations',configured:'ချိတ်ပြီး',notConfigured:'မချိတ်ရသေး',testMode:'test mode',
 specialRequests:'အထူးတောင်းဆိုချက်များ (မထည့်လည်းရသည်)',specialRequestsPh:'အထပ်မြင့်၊ တိတ်ဆိတ်သောအခန်း…',
 arrivalTime:'ရောက်ရှိချိန်',onlineCheckin:'Online check-in လုပ်ရန်',checkedIn:'Check-in ပြီးပြီ ✓',
 redeemPoints:'အမှတ် 1000 → £10 လက်ဆောင်ကတ် (ဒီမို)',redeemHint:'အမှတ် 1000 = £10 ဒီမို လက်ဆောင်ကတ်။',
 cheapestDates:'အသက်သာဆုံး ရက်များ',cheapestHint:'အသက်သာဆုံး စတင်ရက်များ (အခွန်အပါ)။',
 arrivalsToday:'ဒီနေ့ ရောက်သူ / ထွက်သူ',arrivals:'ရောက်သူများ',departures:'ထွက်သူများ',inHouse:'တည်းခိုနေသူ',
 stayCompare:'တည်းခိုခ နှိုင်းယှဉ် (demo)',stayCompareHint:'သင့်ရက်များအတွက် ဟိုတယ်တစ်ခုစီ၏ အသက်သာဆုံးအခန်း၊ အခွန်အပါ dynamic ဈေး။ ရနိုင်မှုကို ဟိုတယ်ဖွင့်မှ စစ်ပါသည်။',
 compareQuotes:'ဈေးနှုန်း နှိုင်းယှဉ်',itinerary:'ခရီးစဉ် စီစဉ်မှု (demo)',days:'ရက်',planItinerary:'ခရီးစဉ် စီစဉ်',
 exportCsv:'Bookings CSV ထုတ်ရန် (admin, ဧည့်သည်အချက်အလက် မပါ)',noQuotes:'ကိုက်ညီသော ဈေးနှုန်း မရှိပါ — အခြားရက်/မြို့ စမ်းကြည့်ပါ။',day:'နေ့',
 roomRecommend:'အခန်း အကြံပြုချက် (demo)',recommendRooms:'အခန်း အကြံပြုရန်',stayBudget:'တည်းခိုခ ဘတ်ဂျက် စီစဉ်မှု (demo)',
 totalBudget:'စုစုပေါင်း ဘတ်ဂျက် £',planBudget:'ဘတ်ဂျက် စီစဉ်ရန်',leftOver:'ကျန်ငွေ',estTotal:'အခွန်အပါ ခန့်မှန်း စုစုပေါင်း',
 hotelActiveAdmin:'ဟိုတယ် ပြ / ဖျောက် (admin)',hotelId:'ဟိုတယ် id',hotelVisible:'ဝယ်သူ site တွင် မြင်ရသည်',
 saveVisibility:'မြင်ရမှု သိမ်းရန်',packing:'ပစ္စည်းစာရင်း (demo)',purpose:'ရည်ရွယ်ချက်',packBtn:'စာရင်း လုပ်ရန်',
 cancelRefund:'ပယ်ဖျက်လျှင် ပြန်ရငွေ ခန့်မှန်း (demo)',daysBefore:'ဝင်ရောက်ရက်မတိုင်မီ ရက်',estimateRefund:'ခန့်မှန်းရန်',
 amenityCoverage:'ဝန်ဆောင်မှု ရရှိနိုင်မှု (demo)',amenity:'ဝန်ဆောင်မှု',checkCoverage:'စစ်ရန်'}};
let lang=localStorage.getItem('lh_lang')||'en';
const t=k=>(I18N[lang]&&I18N[lang][k])||I18N.en[k]||k;
const AMENITIES=['pool','spa','wifi','gym','restaurant','bar','parking','beach'];
const ADDON_KEYS=['breakfast','spa','roomService','airportTransfer'];
const DEFAULT_SITE={siteName:'Linn Hotels',logoText:'🏨 Linn Hotels',heroTitle:'Find your perfect stay',
 heroSubtitle:'Hand-picked hotels in 12 cities — book in minutes, demo payment only.',
 heroImage:'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80',
 announcement:'🎉 WELCOME10 — 10% off your first booking (demo)',
 promoBanners:[{id:'p1',title:'Stay 3+ nights, save more',text:'Use LONGSTAY15 for 15% off (demo).',image:'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',active:true}],
 colors:{bg:'#f6f7fb',accent:'#0b6e4f',header:'#0f2a3d',footer:'#0f2a3d',button:'#0b6e4f'},font:'system-ui',
 footerText:'© Linn Hotels — demo reservation software. No real payment is taken.',
 sections:{hero:true,search:true,featured:true,hotels:true,promos:true,reviews:true,loyalty:true,footer:true},
 featuredHotelIds:[1,3,7,11],
 currencies:{GBP:{rate:1,symbol:'£'},USD:{rate:1.27,symbol:'$'},EUR:{rate:1.17,symbol:'€'},MMK:{rate:4200,symbol:'K '},SGD:{rate:1.7,symbol:'S$'},JPY:{rate:190,symbol:'¥'}},
 promoCodes:[{code:'WELCOME10',percent:10,active:true},{code:'LONGSTAY15',percent:15,active:true,minNights:3},{code:'LINN20',percent:20,active:true}],
 loyaltyRate:1};
function mergeSite(stored){ const out=JSON.parse(JSON.stringify(DEFAULT_SITE)); if(!stored) return out;
 (function m(d,s){for(const k of Object.keys(s||{})){const v=s[k];
  if(v&&typeof v==='object'&&!Array.isArray(v)&&d[k]&&typeof d[k]==='object'&&!Array.isArray(d[k]))m(d[k],v);
  else if(v!==undefined)d[k]=v;}})(out,stored); return out; }
// Demo seed (mirrors api/_hotel.js) for offline mode
const DEMO_RAW=[['The Linn Grand London','London','United Kingdom',5,51.5074,-0.1278,189,'pool,spa,wifi,gym,restaurant,bar,parking','1513635269975-59663e0ac1ad'],
['Marina Bay Linn Suites','Singapore','Singapore',5,1.2834,103.8607,240,'pool,spa,wifi,gym,restaurant,bar','1525625293386-3f8f99389edd'],
['Shwedagon View Hotel','Yangon','Myanmar',4,16.7983,96.1496,85,'pool,wifi,gym,restaurant,parking','1558431382-27e303142255'],
['Chao Phraya Riverside','Bangkok','Thailand',5,13.7235,100.5149,130,'pool,spa,wifi,gym,restaurant,bar','1508009603885-50cf7c579365'],
['Shibuya Sky Hotel','Tokyo','Japan',4,35.6595,139.7005,165,'wifi,gym,restaurant,bar','1540959733332-eab4deabeeaf'],
['Seine Lumière Paris','Paris','France',5,48.8566,2.3522,280,'spa,wifi,gym,restaurant,bar','1502602898657-3e91760cbb34'],
['Palm Jumeirah Linn Resort','Dubai','UAE',5,25.1124,55.139,320,'pool,spa,wifi,gym,restaurant,bar,beach,parking','1512453979798-5ea266f8880c'],
['Harbour Lights Sydney','Sydney','Australia',4,-33.8568,151.2153,175,'pool,wifi,gym,restaurant,bar','1506973035872-a4ec16b8e8d9'],
['Manhattan Linn Tower','New York','USA',4,40.758,-73.9855,260,'wifi,gym,restaurant,bar','1496442226666-8d4d0e62e6e9'],
['KLCC Linn Residence','Kuala Lumpur','Malaysia',4,3.1579,101.7116,95,'pool,wifi,gym,restaurant,parking','1596422846543-75c6fc197f07'],
['Ubud Jungle Retreat','Bali','Indonesia',5,-8.5069,115.2625,140,'pool,spa,wifi,restaurant,bar','1537996194471-e657df975ab4'],
['Mandalay Palace Hotel','Mandalay','Myanmar',4,21.9588,96.0891,70,'pool,wifi,restaurant,parking,gym','1625505826533-5c80aca7d157']];
const ROOM_IMGS=['1611892440504-42a792e24d32','1590490360182-c33d57733427','1582719478250-c89cae4dc85b']
 .map(x=>`https://images.unsplash.com/photo-${x}?auto=format&fit=crop&w=900&q=80`);
function demoHotels(){ return DEMO_RAW.map((h,i)=>({id:i+1,name:h[0],city:h[1],country:h[2],stars:h[3],lat:h[4],lng:h[5],
 base_price:h[6],amenities:h[7],image:`https://images.unsplash.com/photo-${h[8]}?auto=format&fit=crop&w=1200&q=80`,
 description:`${h[0]} — ${h[3]}★ hotel in ${h[1]}, ${h[2]}.`,rating:4.5,review_count:3,active:true})); }
function demoRooms(hotel){ return [['Deluxe King',1,2,32],['Executive Twin',1.35,3,42],['Grand Suite',2.2,4,75]]
 .map((r,i)=>({id:hotel.id*10+i+1,hotel_id:hotel.id,name:r[0],price:Math.round(hotel.base_price*r[1]),capacity:r[2],size_m2:r[3],image:ROOM_IMGS[i],total_units:10})); }
const state={site:mergeSite(JSON.parse(localStorage.getItem('lh_site')||'null')),hotels:[],demo:false,
 user:JSON.parse(localStorage.getItem('lh_user')||'null'),token:localStorage.getItem('lh_token')||'',
 currency:localStorage.getItem('lh_currency')||'GBP',detail:null,rooms:[],bookRoom:null,adminPw:'',adminData:null,map:null,giftBalance:0,
 integrations:{stripeConfigured:false,stripeTestMode:false,resendConfigured:false,emailFromConfigured:false,emailConfigured:false}};
let wishlist=JSON.parse(localStorage.getItem('lh_wishlist')||'[]');
let compare=JSON.parse(localStorage.getItem('lh_compare')||'[]');
function toast(msg){ const el=$('toast'); el.textContent=msg; el.classList.remove('hidden');
 setTimeout(()=>el.classList.add('hidden'),3200); }
function redact(o){ const c=JSON.parse(JSON.stringify(o||{}));
 (function w(x){for(const k of Object.keys(x||{})){ if(/pass|token|card|cvv|secret|api_?key|authorization|stripe|resend/i.test(k))x[k]='[redacted]';
  else if(x[k]&&typeof x[k]==='object')w(x[k]);}})(c); return c; }
function logApi(entry){ const logs=JSON.parse(localStorage.getItem('lh_api_log')||'[]');
 logs.unshift({at:new Date().toISOString(),...redact(entry)}); localStorage.setItem('lh_api_log',JSON.stringify(logs.slice(0,100))); }
async function api(action,body,method){
 const isGet=!body; const url='/api/hotel?action='+encodeURIComponent(action);
 try{ const r=await fetch(url,{method:isGet?'GET':(method||'POST'),
   headers:{'Content-Type':'application/json',...(state.token?{'x-session-token':state.token}:{}),
     ...(state.adminPw?{'x-admin-password':state.adminPw}:{})},
   body:isGet?undefined:JSON.stringify(body||{})});
  const data=await r.json().catch(()=>({ok:false,error:'Bad JSON'}));
  logApi({method:isGet?'GET':'POST',url,request:body||null,status:r.status,response:data});
  if(data.demo) state.demo=true;
  if(!r.ok||data.ok===false) throw new Error(data.error||('HTTP '+r.status));
  return data;
 }catch(e){ logApi({method:isGet?'GET':'POST',url,request:body||null,error:e.message}); throw e; } }
function money(gbp){ const c=(state.site.currencies||{})[state.currency]||{rate:1,symbol:'£'};
 const v=Number(gbp||0)*Number(c.rate||1);
 return c.symbol+(state.currency==='MMK'||state.currency==='JPY'?Math.round(v).toLocaleString():v.toFixed(2)); }
function stars(n){ return '★'.repeat(n)+'☆'.repeat(Math.max(0,5-n)); }

// ---------- site content applied live ----------
function applySite(){ const s=state.site; document.title=s.siteName||'Linn Hotels';
 $('logoText').textContent=s.logoText||s.siteName; $('heroTitle').textContent=s.heroTitle||'';
 $('heroSubtitle').textContent=s.heroSubtitle||'';
 $('hero').style.backgroundImage=`url("${s.heroImage||''}")`;
 $('announcement').textContent=s.announcement||''; $('announcement').classList.toggle('hidden',!s.announcement);
 $('footerText').textContent=s.footerText||'';
 document.body.style.fontFamily=s.font||'system-ui';
 const c=s.colors||{}; const root=document.documentElement.style;
 if(c.bg)root.setProperty('--bg',c.bg); if(c.accent)root.setProperty('--accent',c.accent);
 if(c.header)root.setProperty('--header',c.header); if(c.footer)root.setProperty('--footer',c.footer);
 if(c.button)root.setProperty('--button',c.button);
 const sec=s.sections||{};
 $('hero').classList.toggle('hidden',sec.hero===false);
 $('searchForm').classList.toggle('hidden',sec.search===false);
 $('featuredSection').classList.toggle('hidden',sec.featured===false);
 $('hotelsSection').classList.toggle('hidden',sec.hotels===false);
 $('promoSection').classList.toggle('hidden',sec.promos===false);
 $('reviewsSection').classList.toggle('hidden',sec.reviews===false);
 $('loyaltySection').classList.toggle('hidden',sec.loyalty===false);
 $('siteFooterEl').classList.toggle('hidden',sec.footer===false);
 $('promoBanners').innerHTML=(s.promoBanners||[]).filter(b=>b.active!==false).map(b=>
  `<div class="promo" style="background-image:url('${esc(b.image||'')}')"><div><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></div></div>`).join('');
 const sel=$('currencySel'); const cur=state.currency;
 sel.innerHTML=Object.keys(s.currencies||{GBP:{}}).map(k=>`<option ${k===cur?'selected':''}>${k}</option>`).join('');
 $('loyaltyText').textContent=`Earn ${s.loyaltyRate} ${t('points')} per £1 spent.`+
  (state.user?` ${t('signedInAs')} ${state.user.name} — ${state.user.loyalty_points||0} ${t('points')}.`:'');
 $('demoBanner').textContent=t('demoMode'); $('demoBanner').classList.toggle('hidden',!state.demo);
 renderHotels(); }
function applyI18n(){ document.querySelectorAll('[data-i18n]').forEach(el=>{ el.textContent=t(el.dataset.i18n); });
 $('langBtn').textContent=lang==='en'?'မြန်မာ':'EN'; document.documentElement.lang=lang==='my'?'my':'en';
 $('demoBanner').textContent=t('demoMode'); renderHotels(); renderAccount(); }
// ---------- hotels ----------
function hotelCard(h){ const inWish=wishlist.includes(h.id);
 return `<article class="hotelCard"><img src="${esc(h.image)}" alt="${esc(h.name)}" loading="lazy"><div class="body">
  <div class="stars">${stars(h.stars)}</div><h3>${esc(h.name)}</h3>
  <p class="muted">📍 ${esc(h.city)}, ${esc(h.country)} · ⭐ ${Number(h.rating||0).toFixed(1)} (${h.review_count||0})</p>
  <p>${esc(h.description||'')}</p>
  <div>${String(h.amenities||'').split(',').filter(Boolean).map(a=>`<span class="chip">${esc(a)}</span>`).join('')}</div>
  <p class="price">${money(h.base_price)} <small>${t('perNight')}</small></p>
  <div class="row wrapRow"><button class="primary" onclick="openHotel(${h.id})">${t('view')}</button>
  <button onclick="toggleWishlist(${h.id})">${inWish?'♥':'♡'} ${t('navWishlist')}</button>
  <button onclick="toggleCompare(${h.id})">${t('compareAdd')}</button></div></div></article>`; }
function filteredHotels(){ const city=$('searchCity').value.trim().toLowerCase();
 const minStars=parseInt($('filterStars').value,10)||0; const maxP=parseFloat($('filterPrice').value)||0;
 const amens=[...document.querySelectorAll('.amenFilter:checked')].map(x=>x.value);
 let rows=state.hotels.filter(h=>(!city||(h.name+' '+h.city+' '+h.country).toLowerCase().includes(city))
  &&h.stars>=minStars&&(!maxP||Number(h.base_price)<=maxP)
  &&amens.every(a=>String(h.amenities||'').split(',').includes(a)));
 const sort=$('sortSel').value;
 rows.sort((a,b)=>sort==='priceAsc'?a.base_price-b.base_price:sort==='priceDesc'?b.base_price-a.base_price
  :sort==='rating'?(b.rating||0)-(a.rating||0):b.stars-a.stars||a.base_price-b.base_price);
 return rows; }
function renderHotels(){ if(!$('hotelGrid'))return; const rows=filteredHotels();
 $('hotelGrid').innerHTML=rows.map(hotelCard).join('');
 $('hotelCount').textContent=`(${rows.length})`; $('noHotels').classList.toggle('hidden',rows.length>0);
 const feat=(state.site.featuredHotelIds||[]).map(id=>state.hotels.find(h=>h.id===Number(id))).filter(Boolean);
 $('featuredGrid').innerHTML=(feat.length?feat:state.hotels.slice(0,4)).map(hotelCard).join('');
 $('wishlistGrid').innerHTML=state.hotels.filter(h=>wishlist.includes(h.id)).map(hotelCard).join('')||`<p class="muted">—</p>`;
 $('cityList').innerHTML=[...new Set(state.hotels.map(h=>h.city))].map(c=>`<option value="${esc(c)}">`).join('');
 renderCompare(); }
function renderCompare(){ const rows=state.hotels.filter(h=>compare.includes(h.id));
 $('compareBody').innerHTML=rows.length?`<table><tr><th></th>${rows.map(h=>`<th>${esc(h.name)}</th>`).join('')}</tr>
  <tr><td>City</td>${rows.map(h=>`<td>${esc(h.city)}, ${esc(h.country)}</td>`).join('')}</tr>
  <tr><td>Stars</td>${rows.map(h=>`<td>${stars(h.stars)}</td>`).join('')}</tr>
  <tr><td>Price</td>${rows.map(h=>`<td>${money(h.base_price)} ${t('perNight')}</td>`).join('')}</tr>
  <tr><td>Rating</td>${rows.map(h=>`<td>⭐ ${Number(h.rating||0).toFixed(1)}</td>`).join('')}</tr>
  <tr><td>Amenities</td>${rows.map(h=>`<td>${esc(h.amenities)}</td>`).join('')}</tr>
  <tr><td></td>${rows.map(h=>`<td><button onclick="toggleCompare(${h.id})">${t('remove')}</button></td>`).join('')}</tr></table>`
  :`<p class="muted">—</p>`; }
window.toggleWishlist=id=>{ wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];
 localStorage.setItem('lh_wishlist',JSON.stringify(wishlist)); renderHotels(); };
window.toggleCompare=id=>{ compare=compare.includes(id)?compare.filter(x=>x!==id):[...compare.slice(-2),id];
 localStorage.setItem('lh_compare',JSON.stringify(compare)); renderCompare(); toast(t('navCompare')+': '+compare.length); };
async function loadHotels(){ try{ const d=await api('hotels'); state.hotels=d.hotels; state.demo=!!d.demo; }
 catch(e){ state.demo=true; state.hotels=demoHotels(); }
 if(state.demo&&!state.hotels.length) state.hotels=demoHotels();
 applySite(); loadHomeReviews(); }
async function loadHomeReviews(){ let reviews=[];
 if(!state.demo){ try{ const d=await api('hotel&id=3'); reviews=d.reviews||[]; }catch(e){} }
 if(!reviews.length) reviews=[{author:'May',rating:5,comment:'Pagoda view at sunset is unforgettable.'},
  {author:'Aung',rating:5,comment:'Beautiful Thames view, spotless room.'},{author:'Sara',rating:4,comment:'Great beach, spa was excellent.'}];
 $('homeReviews').innerHTML=reviews.slice(0,6).map(r=>`<div class="card"><div class="stars">${stars(r.rating)}</div>
  <p>${esc(r.comment)}</p><p class="muted">— ${esc(r.author)}</p></div>`).join(''); }
// ---------- detail ----------
function show(view){ ['home','detail','bookings','wishlist','compare','giftcards','account','admin'].forEach(v=>
 $('view-'+v).classList.toggle('hidden',v!==view)); window.scrollTo(0,0);
 if(view==='bookings') loadMyBookings(); if(view==='account'){renderAccount();renderApiLog();} }
window.openHotel=async id=>{ let hotel=state.hotels.find(h=>h.id===id),rooms=[],reviews=[];
 if(!state.demo){ try{ const d=await api('hotel&id='+id); hotel=d.hotel; rooms=d.rooms; reviews=d.reviews; }catch(e){ toast(e.message); } }
 if(!rooms.length&&hotel) rooms=demoRooms(hotel);
 state.detail=hotel; state.rooms=rooms; show('detail');
 $('detailBody').innerHTML=`<img class="detailImg" src="${esc(hotel.image)}" alt="">
  <h2>${esc(hotel.name)} <span class="stars">${stars(hotel.stars)}</span></h2>
  <p class="muted">📍 ${esc(hotel.city)}, ${esc(hotel.country)} (${hotel.lat}, ${hotel.lng})</p><p>${esc(hotel.description||'')}</p>
  <div>${String(hotel.amenities||'').split(',').filter(Boolean).map(a=>`<span class="chip">${esc(a)}</span>`).join('')}</div>`;
 $('roomGrid').innerHTML=rooms.map(r=>`<article class="hotelCard"><img src="${esc(r.image)}" alt=""><div class="body">
  <h3>${esc(r.name)}</h3><p class="muted">${t('capacity')} ${r.capacity} · ${r.size_m2} ${t('size')}</p>
  <p class="price">${money(r.price)} <small>${t('perNight')}</small></p>
  <button class="primary" onclick="startBooking(${r.id})">${t('bookNow')}</button></div></article>`).join('');
 $('detailReviews').innerHTML=reviews.length?reviews.map(r=>`<div class="card"><span class="stars">${stars(r.rating)}</span>
  <p>${esc(r.comment)}</p><p class="muted">— ${esc(r.author)}</p></div>`).join(''):`<p class="muted">—</p>`;
 renderCalendar(rooms[0]); loadCheapestDates(); renderMap(hotel); loadChat(hotel.id);
 renderTour(hotel,rooms); loadWeather(hotel); loadAttractions(hotel); };
function dynamicFactorLocal(dateStr,occupancy){ const d=new Date(dateStr+'T12:00:00Z');
 const dow=d.getUTCDay(),month=d.getUTCMonth()+1;
 const weekend=(dow===5||dow===6)?1.25:(dow===0?1.10:1);
 const season=[12,1,7,8].includes(month)?1.20:([4,5,9,10].includes(month)?1.10:0.95);
 const occ=Number(occupancy)||0;
 const occF=occ>=0.9?1.35:(occ>=0.75?1.20:(occ>=0.5?1.10:(occ>=0.25?1:0.92)));
 return +(weekend*season*occF).toFixed(3); }
async function renderCalendar(room){ if(!room){$('priceCalendar').innerHTML='';return;}
 let days=null;
 if(!state.demo){ try{ days=(await api('priceCalendar&roomId='+room.id)).days; }catch(e){} }
 if(!days){ const start=new Date(); start.setUTCDate(1); days=[];
  for(let i=0;i<42;i++){ const d=new Date(start); d.setUTCDate(start.getUTCDate()+i);
   const ds=d.toISOString().slice(0,10); const f=dynamicFactorLocal(ds,0.3);
   days.push({date:ds,price:Math.round(room.price*f),factor:f}); } }
 $('priceCalendar').innerHTML=days.map(d=>`<div>${d.date.slice(5)}<br><b>${money(d.price)}</b>`+
  `<br><span class="dynFactor">×${Number(d.factor).toFixed(2)}</span>`+
  (d.occupancyRate!=null?`<br><small>${t('occupancy')} ${Math.round(d.occupancyRate*100)}%</small>`:'')+'</div>').join(''); }
// ---------- virtual tour / weather / attractions ----------
function renderTour(hotel,rooms){ const scenes=[
  {key:'lobby',img:hotel.image},{key:'roomScene',img:(rooms[0]&&rooms[0].image)||hotel.image},
  {key:'poolScene',img:'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=80'}];
 $('tourScenes').className='row wrapRow tourScenes';
 $('tourScenes').innerHTML=scenes.map((sc,i)=>`<button data-scene="${i}" class="${i===0?'active':''}">${t(sc.key)}</button>`).join('');
 const viewer=$('tourViewer'); let posX=50,posY=50,dragging=false,lastX=0,lastY=0;
 const setScene=i=>{ viewer.style.backgroundImage=`url("${scenes[i].img}")`;
  viewer.style.backgroundSize='220% auto'; posX=50;posY=50; apply();
  document.querySelectorAll('#tourScenes button').forEach((b,j)=>b.classList.toggle('active',j===i)); };
 const apply=()=>{ viewer.style.backgroundPosition=posX+'% '+posY+'%'; };
 document.querySelectorAll('#tourScenes button').forEach(b=>b.onclick=()=>setScene(+b.dataset.scene));
 viewer.onpointerdown=e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;viewer.setPointerCapture(e.pointerId);};
 viewer.onpointermove=e=>{ if(!dragging)return;
  posX=Math.min(100,Math.max(0,posX-(e.clientX-lastX)/4));
  posY=Math.min(100,Math.max(0,posY-(e.clientY-lastY)/6));
  lastX=e.clientX;lastY=e.clientY;apply(); };
 viewer.onpointerup=viewer.onpointercancel=()=>{dragging=false;};
 setScene(0); }
async function loadWeather(hotel){ const el=$('hotelWeather'); el.textContent='…';
 try{ let w;
  if(!state.demo){ w=(await api('weather&hotelId='+hotel.id)).weather; }
  else{ const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${hotel.lat}&longitude=${hotel.lng}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=5`);
   const j=await r.json(); w={source:'Open-Meteo (live)',current:{tempC:j.current.temperature_2m,humidity:j.current.relative_humidity_2m,windKmh:j.current.wind_speed_10m,condition:'code '+j.current.weather_code},
    daily:j.daily.time.map((d,i)=>({date:d,maxC:j.daily.temperature_2m_max[i],minC:j.daily.temperature_2m_min[i],rainChance:j.daily.precipitation_probability_max[i],condition:''}))}; }
  el.innerHTML=`<div class="weatherNow">${w.current.tempC}°C</div><p>${esc(w.current.condition)} · 💧 ${w.current.humidity}% · 💨 ${w.current.windKmh} km/h</p>`+
   `<div class="weatherDays">${(w.daily||[]).map(d=>`<div><b>${d.date.slice(5)}</b><br>${esc(d.condition)}<br>${d.minC}–${d.maxC}°C<br>🌧 ${d.rainChance??'—'}%</div>`).join('')}</div>`+
   `<p class="muted">${esc(w.source||'')}</p>`;
 }catch(e){ el.textContent='⚠️ '+e.message; } }
const ATTRACTIONS_LOCAL={London:[['Tower of London','Landmark','3.2 km',4.8],['British Museum','Museum','2.1 km',4.9],['London Eye','Viewpoint','1.4 km',4.6]],
 Singapore:[['Gardens by the Bay','Garden','0.8 km',4.8],['Merlion Park','Landmark','1.1 km',4.5]],
 Yangon:[['Shwedagon Pagoda','Temple','1.2 km',4.9],['Kandawgyi Lake','Park','1.6 km',4.6]],
 Mandalay:[['Mandalay Hill','Viewpoint','3.0 km',4.7],['U Bein Bridge','Landmark','11 km',4.8]]};
async function loadAttractions(hotel){ let rows=null;
 if(!state.demo){ try{ rows=(await api('attractions&hotelId='+hotel.id)).attractions; }catch(e){} }
 if(!rows) rows=(ATTRACTIONS_LOCAL[hotel.city]||[]).map(a=>({name:a[0],type:a[1],distance:a[2],rating:a[3]}));
 $('hotelAttractions').innerHTML=rows.length?rows.map(a=>`<div class="card"><h3>${esc(a.name)}</h3>
  <p class="muted">${esc(a.type)} · 📍 ${esc(a.distance)} · ⭐ ${a.rating}</p></div>`).join(''):'<p class="muted">—</p>'; }
function renderMap(hotel){ $('mapFallback').textContent='';
 if(window.L&&hotel.lat){ try{ if(state.map){state.map.remove();state.map=null;}
   state.map=L.map('hotelMap').setView([hotel.lat,hotel.lng],13);
   L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap'}).addTo(state.map);
   L.marker([hotel.lat,hotel.lng]).addTo(state.map).bindPopup(esc(hotel.name)).openPopup(); return; }catch(e){} }
 $('hotelMap').innerHTML=''; $('mapFallback').innerHTML=
  `📍 ${esc(hotel.name)}, ${esc(hotel.city)} (${hotel.lat}, ${hotel.lng}) — <a target="_blank" rel="noopener" href="https://www.openstreetmap.org/?mlat=${hotel.lat}&mlon=${hotel.lng}#map=13/${hotel.lat}/${hotel.lng}">OpenStreetMap</a>`; }
async function loadChat(hotelId){ let msgs=JSON.parse(localStorage.getItem('lh_chat_'+hotelId)||'[]');
 if(!state.demo){ try{ msgs=(await api('chat&hotelId='+hotelId)).messages||[]; }catch(e){} }
 $('chatBox').innerHTML=msgs.map(m=>`<div class="msg ${m.sender==='hotel'?'hotel':''}"><b>${esc(m.sender)}:</b> ${esc(m.body)}</div>`).join('')
  ||`<p class="muted">—</p>`; }
// ---------- booking ----------
function priceLocal(room,ci,co,roomsCount,addons,promoCode){ const nights=Math.round((Date.parse(co)-Date.parse(ci))/864e5);
 if(!(nights>=1)) return null;
 let nightlyTotal=0; const start=new Date(ci+'T12:00:00Z');
 for(let i=0;i<nights;i++){ const ds=new Date(start.getTime()+i*864e5).toISOString().slice(0,10);
  nightlyTotal+=Math.round(room.price*dynamicFactorLocal(ds,0.3)); }
 const avgMultiplier=+(nightlyTotal/(room.price*nights)).toFixed(3);
 const base=nightlyTotal*roomsCount;
 const prices={breakfast:[15,true],spa:[40,false],roomService:[25,false],airportTransfer:[35,false]};
 let add=0; const lines=addons.map(k=>{const a=prices[k];const amt=a[0]*(a[1]?nights:1)*roomsCount;add+=amt;return{key:k,amount:amt};});
 const sub=base+add; let disc=0,promo=null;
 const found=(state.site.promoCodes||[]).find(c=>c.active!==false&&String(c.code).toUpperCase()===String(promoCode||'').trim().toUpperCase());
 if(found&&(!found.minNights||nights>=found.minNights)){promo=found.code;disc=+(sub*found.percent/100).toFixed(2);}
 const isGroup=roomsCount>=5;
 const groupDiscount=isGroup?+((sub-disc)*0.10).toFixed(2):0;
 const tax=+((sub-disc-groupDiscount)*0.1).toFixed(2);
 const totalBeforeGift=+(sub-disc-groupDiscount+tax).toFixed(2);
 const giftCardApplied=+Math.min(state.giftBalance||0,totalBeforeGift).toFixed(2);
 const total=+(totalBeforeGift-giftCardApplied).toFixed(2);
 return {nights,base,addons:lines,addonsTotal:add,subtotal:sub,promo,discount:disc,tax,total,
  isGroup,groupDiscount,giftCardApplied,totalBeforeGift,avgMultiplier,
  points:Math.floor(total*(state.site.loyaltyRate||1))}; }
window.startBooking=roomId=>{ state.bookRoom=state.rooms.find(r=>r.id===roomId);
 $('bookIn').value=$('searchIn').value; $('bookOut').value=$('searchOut').value;
 $('bookGuests').value=$('searchGuests').value;
 if(state.user){$('bookName').value=state.user.name;$('bookEmail').value=state.user.email;}
 $('bookingSummary').innerHTML=`<b>${esc(state.detail.name)}</b> — ${esc(state.bookRoom.name)} · ${money(state.bookRoom.price)} ${t('perNight')}`;
 $('addonList').innerHTML=ADDON_KEYS.map(k=>`<label class="check"><input type="checkbox" class="addonCheck" value="${k}"> ${t(k)}</label>`).join('');
 document.querySelectorAll('.addonCheck').forEach(x=>x.onchange=updatePrice);
 $('bookingResult').textContent=''; state.giftBalance=0; $('bookGiftCard').value=''; $('giftCardStatus').textContent='';
 $('bookingModal').classList.remove('hidden'); applyPaymentUI(); updatePrice(); };

function payMethod(){ const el=document.querySelector('input[name="payMethod"]:checked'); return el?el.value:'demo'; }
function applyPaymentUI(){ const stripe=!!state.integrations.stripeConfigured;
 const radio=$('payStripe'); if(radio){ radio.disabled=!stripe;
  if(stripe&&!document.querySelector('input[name="payMethod"]:checked')) radio.checked=true; }
 $('stripeNote').textContent=stripe?t('stripeReady'):t('stripeNotReady');
 const useStripe=payMethod()==='stripe'&&stripe;
 $('demoCardBox').classList.toggle('hidden',useStripe);
 ['cardNumber','cardExpiry','cardCvc','cardName'].forEach(id=>{ $(id).required=!useStripe; }); }
function emailNote(email){ if(!email) return '';
 return '<br>📧 '+(email.sent?t('emailSent'):t('emailQueued')); }
function currentPrice(){ if(!state.bookRoom) return null;
 return priceLocal(state.bookRoom,$('bookIn').value,$('bookOut').value,parseInt($('bookRooms').value,10)||1,
  [...document.querySelectorAll('.addonCheck:checked')].map(x=>x.value),$('bookPromo').value); }
function updatePrice(){ const p=currentPrice();
 $('groupBox').classList.toggle('hidden',!(p&&p.isGroup));
 $('priceBreakdown').innerHTML=p?`${p.nights} ${t('nights')} · ${t('dynamicPricing')} ×${p.avgMultiplier} · ${t('subtotal')}: ${money(p.subtotal)}`+
  (p.discount?`<br>${t('discount')} (${esc(p.promo)}): −${money(p.discount)}`:'')+
  (p.groupDiscount?`<br>${t('groupDiscount')}: −${money(p.groupDiscount)}`:'')+
  `<br>${t('tax')}: ${money(p.tax)}`+
  (p.giftCardApplied?`<br>${t('giftCardApplied')}: −${money(p.giftCardApplied)}`:'')+
  `<br><b>${t('total')}: ${money(p.total)}</b> · ${t('earn')} ${p.points} ${t('points')}`:'—'; }
function luhn(num){ let sum=0,alt=false; for(let i=num.length-1;i>=0;i--){ let d=+num[i];
  if(alt){d*=2; if(d>9)d-=9;} sum+=d; alt=!alt; } return num.length>=13&&sum%10===0; }
function validCard(){ const num=$('cardNumber').value.replace(/[\s-]/g,'');
 const exp=$('cardExpiry').value.trim(); const m=exp.match(/^(\d{2})\/(\d{2})$/);
 if(!luhn(num)||!m||+m[1]<1||+m[1]>12) return false;
 const expDate=new Date(2000+ +m[2],+m[1],0); if(expDate<new Date()) return false;
 return /^\d{3,4}$/.test($('cardCvc').value.trim())&&$('cardName').value.trim().length>1; }

// ---------- bookings / account ----------
function bookingCard(b){ const cancellable=['confirmed','checked_in'].includes(b.status);
 return `<div class="card"><b>${esc(b.code)}</b> · ${esc(b.hotel_name||'')} (${esc(b.city||'')}) — ${esc(b.room_name||'')}
  <br>${String(b.check_in).slice(0,10)} → ${String(b.check_out).slice(0,10)} · ${b.guests} ${t('guests')} · ${b.rooms_count} ${t('roomsCount')}
  ${b.arrival_time?`<br>🕒 ${t('arrivalTime')}: ${esc(b.arrival_time)}`:''}
  ${b.special_requests?`<br>📝 ${t('specialRequests')}: ${esc(b.special_requests)}`:''}
  <br>${t('total')}: <b>${money(b.total)}</b> · +${b.points_earned||0} ${t('points')} · ${t('status')}: <b>${esc(b.status)}</b>${b.payment_status?` · 💳 ${esc(b.payment_provider||'demo')}/${esc(b.payment_status)}`:''}
  ${b.status==='confirmed'?`<br><button class="primary" onclick="onlineCheckin('${esc(b.code)}')">🛎️ ${t('onlineCheckin')}</button>`:''}
  ${b.status==='checked_in'?`<br><span class="chip">${t('checkedIn')}</span>`:''}
  ${cancellable?`<br><button onclick="cancelBooking('${esc(b.code)}')">${t('cancel')}</button>`:''}</div>`; }
window.onlineCheckin=async code=>{
 if(state.demo){ const rows=JSON.parse(localStorage.getItem('lh_bookings')||'[]');
  rows.forEach(b=>{if(b.code===code&&b.status==='confirmed')b.status='checked_in';});
  localStorage.setItem('lh_bookings',JSON.stringify(rows)); }
 else{ try{ await api('onlineCheckin',{code,email:$('findEmail').value||(state.user&&state.user.email)||''}); }
  catch(e){ toast(e.message); return; } }
 toast('🛎️ '+t('checkedIn')+' '+code); loadMyBookings(); };
async function loadCheapestDates(){ const room=state.rooms&&state.rooms[0]; const box=$('cheapestList');
 if(!room||!box)return; const nights=parseInt($('cheapNights').value,10)||2;
 let dates=null;
 if(!state.demo){ try{ dates=(await api('cheapestDates',{roomId:room.id,nights})).dates; }catch(e){} }
 if(!dates){ // demo: same dynamic factors, occupancy estimate, incl. 10% tax
  dates=[]; const today=new Date().toISOString().slice(0,10);
  for(let i=0;i+nights<=60;i++){ const ci=new Date(Date.parse(today+'T12:00:00Z')+i*864e5).toISOString().slice(0,10);
   const co=new Date(Date.parse(ci+'T12:00:00Z')+nights*864e5).toISOString().slice(0,10);
   let base=0; for(let n=0;n<nights;n++){ const ds=new Date(Date.parse(ci+'T12:00:00Z')+n*864e5).toISOString().slice(0,10);
    base+=Math.round(room.price*dynamicFactorLocal(ds,0.3)); }
   const total=+(base*1.1).toFixed(2);
   dates.push({checkIn:ci,checkOut:co,nights,total,perNight:+(total/nights).toFixed(2)}); }
  dates.sort((a,b)=>a.total-b.total||a.checkIn.localeCompare(b.checkIn)); dates=dates.slice(0,5); }
 box.innerHTML=dates.map((d,i)=>`<div class="card">${i===0?'🏆 ':''}<b>${d.checkIn} → ${d.checkOut}</b>
  <br>${d.nights} ${t('nights')} · <b>${money(d.total)}</b> · ${money(d.perNight)} ${t('perNight')}
  <br><button onclick="useCheapDates('${d.checkIn}','${d.checkOut}')">${t('bookNow')}</button></div>`).join('')
  ||'<p class="muted">—</p>'; }
window.useCheapDates=(ci,co)=>{ $('searchIn').value=ci; $('searchOut').value=co;
 if(state.rooms&&state.rooms[0]) startBooking(state.rooms[0].id); };
async function loadMyBookings(){ let rows=[];
 if(state.demo){ rows=JSON.parse(localStorage.getItem('lh_bookings')||'[]'); }
 else{ try{ rows=(await api('myBookings',{email:$('findEmail').value||(state.user&&state.user.email)||''})).bookings||[]; }
  catch(e){ rows=[]; } }
 $('bookingList').innerHTML=rows.length?rows.map(bookingCard).join(''):`<p class="muted">${t('noBookings')}</p>`; }
window.cancelBooking=async code=>{ if(!confirm(t('cancel')+' '+code+'?'))return;
 if(state.demo){ const rows=JSON.parse(localStorage.getItem('lh_bookings')||'[]');
  rows.forEach(b=>{if(b.code===code)b.status='cancelled';});
  localStorage.setItem('lh_bookings',JSON.stringify(rows)); }
 else{ try{ await api('cancelBooking',{code,email:$('findEmail').value||(state.user&&state.user.email)||''}); }
  catch(e){ toast(e.message); return; } }
 toast('✓ '+code); loadMyBookings(); };
function renderAccount(){ $('accountInfo').innerHTML=state.user
  ?`${t('signedInAs')} <b>${esc(state.user.name)}</b> (${esc(state.user.email)}) · ⭐ ${state.user.loyalty_points||0} ${t('points')}`
  :t('notSignedIn'); $('logoutBtn').classList.toggle('hidden',!state.user); applySiteLoyaltyOnly(); }
function applySiteLoyaltyOnly(){ const s=state.site;
 $('loyaltyText').textContent=`Earn ${s.loyaltyRate} ${t('points')} per £1 spent.`+
  (state.user?` ${t('signedInAs')} ${state.user.name} — ${state.user.loyalty_points||0} ${t('points')}.`:''); }
function setSession(user,token){ state.user=user; state.token=token||'';
 localStorage.setItem('lh_user',JSON.stringify(user)); localStorage.setItem('lh_token',state.token); renderAccount(); }
function renderApiLog(){ $('apiLogView').textContent=
 JSON.stringify(JSON.parse(localStorage.getItem('lh_api_log')||'[]'),null,2); }
// ---------- admin ----------
function drawBars(canvasId,rows,labelKey,valueKey){ const cv=$(canvasId); if(!cv)return; const ctx=cv.getContext('2d');
 ctx.clearRect(0,0,cv.width,cv.height); if(!rows.length){ctx.fillText('No data yet',20,30);return;}
 const max=Math.max(...rows.map(r=>Number(r[valueKey])||0),1); const bw=cv.width/Math.min(rows.length,14);
 ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--accent')||'#0b6e4f';
 rows.slice(0,14).forEach((r,i)=>{ const h=(Number(r[valueKey])||0)/max*(cv.height-60);
  ctx.fillRect(i*bw+8,cv.height-40-h,bw-16,h); ctx.fillStyle='#888';
  ctx.fillText(String(r[labelKey]).slice(0,10),i*bw+8,cv.height-22);
  ctx.fillText(String(Math.round(Number(r[valueKey])||0)),i*bw+8,cv.height-46-h);
  ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--accent')||'#0b6e4f'; }); }
function fillSiteForm(){ const s=state.site;
 $('siteName').value=s.siteName||'';$('siteLogo').value=s.logoText||'';$('siteHeroTitle').value=s.heroTitle||'';
 $('siteHeroSubtitle').value=s.heroSubtitle||'';$('siteHeroImage').value=s.heroImage||'';
 $('siteAnnouncement').value=s.announcement||'';$('siteFooter').value=s.footerText||'';
 $('siteFont').value=s.font||'system-ui';$('siteLoyaltyRate').value=s.loyaltyRate;
 $('siteFeatured').value=(s.featuredHotelIds||[]).join(',');
 $('colorFields').innerHTML=Object.keys(DEFAULT_SITE.colors).map(k=>
  `<label>${k}<input type="color" id="color-${k}" value="${esc((s.colors||{})[k]||'#000000')}"></label>`).join('');
 $('sectionToggles').innerHTML=Object.keys(DEFAULT_SITE.sections).map(k=>
  `<label class="check"><input type="checkbox" id="section-${k}" ${(s.sections||{})[k]!==false?'checked':''}> ${k}</label>`).join('');
 $('siteCurrencies').value=JSON.stringify(s.currencies,null,1);
 $('sitePromos').value=JSON.stringify(s.promoCodes,null,1);
 $('siteBanners').value=JSON.stringify(s.promoBanners,null,1); }
function readSiteForm(){ const colors={},sections={};
 Object.keys(DEFAULT_SITE.colors).forEach(k=>colors[k]=$('color-'+k).value);
 Object.keys(DEFAULT_SITE.sections).forEach(k=>sections[k]=$('section-'+k).checked);
 return {siteName:$('siteName').value,logoText:$('siteLogo').value,heroTitle:$('siteHeroTitle').value,
  heroSubtitle:$('siteHeroSubtitle').value,heroImage:$('siteHeroImage').value,announcement:$('siteAnnouncement').value,
  footerText:$('siteFooter').value,font:$('siteFont').value,loyaltyRate:parseFloat($('siteLoyaltyRate').value)||0,
  featuredHotelIds:$('siteFeatured').value.split(',').map(x=>parseInt(x,10)).filter(Boolean),colors,sections,
  currencies:JSON.parse($('siteCurrencies').value),promoCodes:JSON.parse($('sitePromos').value),
  promoBanners:JSON.parse($('siteBanners').value)}; }
function renderAdmin(){ const d=state.adminData; if(!d)return; const a=d.analytics||{totals:{},byCity:[],byDay:[],byStatus:[]};
 const integ=d.integrations||state.integrations||{};
 const yn=v=>v?'✅ '+t('configured'):'⚠️ '+t('notConfigured');
 $('integrationsCards').innerHTML=[['Stripe'+(integ.stripeTestMode?' ('+t('testMode')+')':''),yn(integ.stripeConfigured)],
  ['Resend email',yn(integ.resendConfigured)],['EMAIL_FROM',yn(integ.emailFromConfigured)],
  ['Email queue',(d.emailQueue||[]).filter(e=>e.status==='queued').length+' queued / '+(d.emailQueue||[]).length+' recent']]
  .map(x=>`<div class="card"><h3>${x[1]}</h3><p class="muted">${x[0]}</p></div>`).join('');
 $('analyticsCards').innerHTML=[['Bookings',a.totals.bookings||0],['Revenue',money(a.totals.revenue||0)],
  ['Cancelled',a.totals.cancelled||0],['Hotels',d.hotels.length],['Users',d.users.length]]
  .map(x=>`<div class="card"><h3>${x[1]}</h3><p class="muted">${x[0]}</p></div>`).join('');
 drawBars('chartCity',a.byCity,'city','revenue'); drawBars('chartDay',a.byDay,'day','bookings');
 $('analyticsTables').innerHTML=`<h3>By status</h3>`+a.byStatus.map(s=>`<span class="chip">${esc(s.status)}: ${s.n}</span>`).join('');
 $('adminHotels').innerHTML=`<table><tr><th>ID</th><th>Name</th><th>City</th><th>★</th><th>£</th><th></th></tr>`+
  d.hotels.map(h=>`<tr><td>${h.id}</td><td>${esc(h.name)}</td><td>${esc(h.city)}</td><td>${h.stars}</td><td>${h.base_price}</td>
   <td><button onclick="editHotel(${h.id})">Edit</button> <button onclick="deleteHotel(${h.id})">Delete</button></td></tr>`).join('')+'</table>';
 const hotelOpts=d.hotels.map(h=>`<option value="${h.id}">${esc(h.name)}</option>`).join('');
 $('roomHotel').innerHTML=hotelOpts; $('replyHotel').innerHTML=hotelOpts;
 $('adminRooms').innerHTML=`<table><tr><th>ID</th><th>Hotel</th><th>Room</th><th>£</th><th>Units</th><th></th></tr>`+
  d.rooms.map(r=>`<tr><td>${r.id}</td><td>${esc(r.hotel_name)}</td><td>${esc(r.name)}</td><td>${r.price}</td><td>${r.total_units}</td>
   <td><button onclick="editRoom(${r.id})">Edit</button> <button onclick="deleteRoom(${r.id})">Delete</button></td></tr>`).join('')+'</table>';
 const arr=d.arrivals||{arrivals:[],departures:[],inHouse:{n:0,rooms:0}};
 const arrRow=b=>`<div class="card"><b>${esc(b.code)}</b> ${esc(b.hotel_name)} — ${esc(b.room_name)}
  <br>${esc(b.guest_name)} · ${b.guests} ${t('guests')}${b.arrival_time?' · 🕒 '+esc(b.arrival_time):''} · ${esc(b.status)}
  ${b.special_requests?`<br>📝 ${esc(b.special_requests)}`:''}</div>`;
 $('adminArrivals').innerHTML=`<p><span class="chip">${t('inHouse')}: ${arr.inHouse.n||0} (${arr.inHouse.rooms||0} ${t('roomsCount')})</span></p>
  <h4>🛬 ${t('arrivals')} (${arr.arrivals.length})</h4>${arr.arrivals.map(arrRow).join('')||'<p class="muted">—</p>'}
  <h4>🛫 ${t('departures')} (${arr.departures.length})</h4>${arr.departures.map(arrRow).join('')||'<p class="muted">—</p>'}`;
 $('adminBookings').innerHTML=d.bookings.length?d.bookings.map(b=>`<div class="card"><b>${esc(b.code)}</b> ${esc(b.hotel_name)} — ${esc(b.room_name)}
  <br>${esc(b.guest_name)} (${esc(b.guest_email)}) · ${String(b.check_in).slice(0,10)}→${String(b.check_out).slice(0,10)} · ${money(b.total)}${b.payment_status?` · 💳 ${esc(b.payment_provider||'demo')}/${esc(b.payment_status)}`:''}${b.email_status?` · 📧 ${esc(b.email_status)}`:''}
  ${b.arrival_time?`<br>🕒 ${t('arrivalTime')}: ${esc(b.arrival_time)}`:''}${b.special_requests?`<br>📝 ${esc(b.special_requests)}`:''}
  <br><select onchange="setBookingStatus(${b.id},this.value)">${['pending_payment','confirmed','checked_in','checked_out','cancelled','no_show']
   .map(s=>`<option ${s===b.status?'selected':''}>${s}</option>`).join('')}</select></div>`).join(''):'<p class="muted">No bookings</p>';
 $('adminMessages').innerHTML=d.messages.map(m=>`<div class="card"><b>${esc(m.sender)}</b> · ${esc(m.hotel_name||'')} · ${String(m.created_at).slice(0,16).replace('T',' ')}<br>${esc(m.body)}</div>`).join('')||'<p class="muted">No messages</p>';
 $('adminReviews').innerHTML=d.reviews.map(r=>`<div class="card"><span class="stars">${stars(r.rating)}</span> ${esc(r.hotel_name)} — ${esc(r.author)}
  <p>${esc(r.comment)}</p><span class="chip">${r.approved?'approved':'hidden'}</span>
  <button onclick="moderateReview(${r.id},${!r.approved})">${r.approved?'Hide':'Approve'}</button>
  <button onclick="moderateReview(${r.id},false,true)">Delete</button></div>`).join('')||'<p class="muted">No reviews</p>';
 $('serverLogView').textContent=JSON.stringify(d.logs||[],null,2);
 renderRevenue(d); renderHousekeeping(d); fillSiteForm(); }
function renderRevenue(d){ const a=d.analytics||{}; const occ=a.occupancy||{};
 $('revenueCards').innerHTML=[['Revenue',money((a.totals||{}).revenue||0)],
  [t('occupancy')+' (30d)',Math.round((occ.occupancyRate||0)*100)+'%'],
  ['ADR',money(occ.adr||0)],['RevPAR',money(occ.revpar||0)],
  ['Room-nights booked (30d)',occ.booked_room_nights||0],
  ['Gift cards sold',money((a.giftCards||{}).sold||0)+' ('+((a.giftCards||{}).cards||0)+')'],
  ['Gift balance outstanding',money((a.giftCards||{}).outstanding||0)]]
  .map(x=>`<div class="card"><h3>${x[1]}</h3><p class="muted">${x[0]}</p></div>`).join('');
 drawBars('chartHotel',a.byHotel||[],'hotel','revenue');
 drawBars('chartRevenueDay',a.byDay||[],'day','revenue');
 drawBars('chartOccupancy',a.byHotel||[],'hotel','room_nights');
 $('revenueTables').innerHTML=(a.byHotel&&a.byHotel.length)?'<table><tr><th>Hotel</th><th>City</th><th>Bookings</th><th>Revenue</th><th>Room-nights</th></tr>'+
  a.byHotel.map(h=>`<tr><td>${esc(h.hotel)}</td><td>${esc(h.city)}</td><td>${h.bookings}</td><td>${money(h.revenue)}</td><td>${h.room_nights}</td></tr>`).join('')+'</table>':'';
 $('adminGiftCards').innerHTML=(d.giftCards&&d.giftCards.length)?'<table><tr><th>Code</th><th>Amount</th><th>Balance</th><th>Status</th><th>Buyer</th></tr>'+
  d.giftCards.map(c=>`<tr><td>${esc(c.code)}</td><td>${money(c.amount)}</td><td>${money(c.balance)}</td><td>${esc(c.status)}</td><td>${esc(c.buyer_email||'')}</td></tr>`).join('')+'</table>':'<p class="muted">No gift cards</p>'; }
function renderHousekeeping(d){ const hk=d.housekeeping||{units:[],summary:{}};
 $('housekeepingSummary').innerHTML=['clean','dirty','occupied','maintenance'].map(k=>
  `<div class="card hk-${k}"><h3>${hk.summary[k]||0}</h3><p class="muted">${t(k)}</p></div>`).join('');
 const sel=$('hkHotelFilter'); const cur=sel.value;
 sel.innerHTML='<option value="">All hotels</option>'+d.hotels.map(h=>`<option value="${h.id}">${esc(h.name)}</option>`).join('');
 sel.value=cur;
 const units=hk.units.filter(u=>!cur||String(u.hotel_id)===cur);
 const groups={}; units.forEach(u=>{ const k=u.hotel_name+' — '+u.room_name; (groups[k]=groups[k]||[]).push(u); });
 $('housekeepingList').innerHTML=Object.keys(groups).map(k=>`<h3>${esc(k)}</h3><div>`+
  groups[k].map(u=>`<span class="hkUnit hk-${esc(u.status)}"><b>#${u.unit_no}</b>
   <select onchange="setRoomStatus(${u.room_id},${u.unit_no},this.value)">${['clean','dirty','occupied','maintenance']
    .map(st=>`<option value="${st}" ${st===u.status?'selected':''}>${t(st)}</option>`).join('')}</select></span>`).join('')+'</div>').join('')
  ||'<p class="muted">—</p>'; }
window.setRoomStatus=async(roomId,unitNo,status)=>{
 if(state.demo){ const hk=state.adminData.housekeeping; const u=hk.units.find(x=>x.room_id===roomId&&x.unit_no===unitNo);
  if(u){hk.summary[u.status]--;u.status=status;hk.summary[status]++;}
  localStorage.setItem('lh_housekeeping',JSON.stringify(hk)); renderHousekeeping(state.adminData); toast('✓ '+t(status)); return; }
 try{ await api('setRoomStatus',{roomId,unitNo,status}); toast('✓ '+t(status)); loadAdmin(); }
 catch(e){ toast(e.message); } };
async function loadAdmin(){ const d=await api('adminData',{}); state.adminData=d; state.site=mergeSite(d.site);
 $('adminBody').classList.remove('hidden'); renderAdmin(); applySite(); }
window.editHotel=id=>{ const h=state.adminData.hotels.find(x=>x.id===id); if(!h)return;
 $('hotelId').value=h.id;$('hotelName').value=h.name;$('hotelCity').value=h.city;$('hotelCountry').value=h.country||'';
 $('hotelStars').value=h.stars;$('hotelPrice').value=h.base_price;$('hotelAmenities').value=h.amenities||'';
 $('hotelLat').value=h.lat;$('hotelLng').value=h.lng;$('hotelImage').value=h.image||'';
 $('hotelDesc').value=h.description||'';$('hotelActive').checked=h.active!==false; window.scrollTo(0,0); };
window.deleteHotel=async id=>{ if(confirm('Delete hotel '+id+'?')){ await api('deleteHotel',{id}); loadAdmin(); loadHotels(); } };
window.editRoom=id=>{ const r=state.adminData.rooms.find(x=>x.id===id); if(!r)return;
 $('roomId').value=r.id;$('roomHotel').value=r.hotel_id;$('roomName').value=r.name;$('roomPrice').value=r.price;
 $('roomCapacity').value=r.capacity;$('roomSize').value=r.size_m2;$('roomUnits').value=r.total_units;
 $('roomImage').value=r.image||'';$('roomActive').checked=r.active!==false; window.scrollTo(0,0); };
window.deleteRoom=async id=>{ if(confirm('Delete room '+id+'?')){ await api('deleteRoom',{id}); loadAdmin(); } };
window.setBookingStatus=async(id,status)=>{ await api('setBookingStatus',{id,status}); toast('✓ '+status); loadAdmin(); };
window.moderateReview=async(id,approved,del)=>{ await api('moderateReview',{id,approved,delete:!!del}); loadAdmin(); };
function demoHousekeeping(){ const units=[]; const summary={clean:0,dirty:0,occupied:0,maintenance:0};
 state.hotels.forEach(h=>demoRooms(h).forEach(r=>{ for(let i=1;i<=Math.min(r.total_units,10);i++){
  const status=i%7===0?'dirty':(i%5===0?'occupied':'clean'); summary[status]++;
  units.push({room_id:r.id,unit_no:i,status,hotel_id:h.id,hotel_name:h.name,room_name:r.name}); } }));
 return {units,summary}; }
function fileToDataUrl(input,target){ const f=input.files[0]; if(!f)return;
 if(f.size>1500000){toast('Image too large (max ~1.5MB for data URL)');return;}
 const reader=new FileReader(); reader.onload=()=>{ $(target).value=reader.result; toast('Image loaded ✓'); };
 reader.readAsDataURL(f); }

// ---------- wiring ----------
function initDates(){ const today=new Date(),plus=n=>{const d=new Date(today);d.setDate(d.getDate()+n);return d.toISOString().slice(0,10);};
 $('searchIn').value=plus(7); $('searchOut').value=plus(9);
 $('searchIn').min=plus(0); $('searchOut').min=plus(1); }
document.addEventListener('DOMContentLoaded',async()=>{
 if(localStorage.getItem('lh_dark')==='1') document.body.classList.add('dark');
 $('amenityFilters').innerHTML=AMENITIES.map(a=>`<label class="check"><input type="checkbox" class="amenFilter" value="${a}"> ${a}</label>`).join('');
 initDates();
 document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>show(b.dataset.nav));
 $('backBtn').onclick=()=>show('home');
 $('langBtn').onclick=()=>{ lang=lang==='en'?'my':'en'; localStorage.setItem('lh_lang',lang); applyI18n(); };
 $('darkBtn').onclick=()=>{ document.body.classList.toggle('dark');
  localStorage.setItem('lh_dark',document.body.classList.contains('dark')?'1':'0'); };
 $('currencySel').onchange=e=>{ state.currency=e.target.value; localStorage.setItem('lh_currency',state.currency); renderHotels(); };
 ['searchCity','filterStars','filterPrice','sortSel'].forEach(id=>$(id).addEventListener('input',renderHotels));
 document.querySelectorAll('.amenFilter').forEach(x=>x.onchange=renderHotels);
 $('clearFilters').onclick=()=>{ $('searchCity').value='';$('filterStars').value='0';$('filterPrice').value='';
  document.querySelectorAll('.amenFilter').forEach(x=>x.checked=false); renderHotels(); };
 $('searchForm').onsubmit=e=>{ e.preventDefault(); renderHotels();
  $('hotelsSection').scrollIntoView({behavior:'smooth'}); };
 $('chatSend').onclick=async()=>{ const body=$('chatInput').value.trim(); if(!body||!state.detail)return;
  if(state.demo){ const k='lh_chat_'+state.detail.id; const rows=JSON.parse(localStorage.getItem(k)||'[]');
   rows.push({sender:'guest',body}); localStorage.setItem(k,JSON.stringify(rows)); }
  else{ try{ await api('chat',{hotelId:state.detail.id,body}); }catch(e){ toast(e.message); return; } }
  $('chatInput').value=''; toast(t('chatSent')); loadChat(state.detail.id); };
 $('reviewForm').onsubmit=async e=>{ e.preventDefault();
  const payload={hotelId:state.detail.id,author:$('reviewAuthor').value||'Guest',
   rating:parseInt($('reviewRating').value,10),comment:$('reviewComment').value};
  if(!state.demo){ try{ await api('review',payload); }catch(err){ toast(err.message); return; } }
  toast(t('reviewThanks')); $('reviewComment').value=''; openHotel(state.detail.id); };
 $('closeBooking').onclick=()=>$('bookingModal').classList.add('hidden');
 ['bookIn','bookOut','bookRooms','bookPromo'].forEach(id=>$(id).addEventListener('input',updatePrice));
 document.querySelectorAll('input[name="payMethod"]').forEach(r=>r.onchange=applyPaymentUI);
 $('bookingForm').onsubmit=async e=>{ e.preventDefault();
  const method=payMethod();
  if(method!=='stripe'&&!validCard()){ $('bookingResult').textContent='❌ '+t('invalidCard'); return; }
  const payload={roomId:state.bookRoom.id,checkIn:$('bookIn').value,checkOut:$('bookOut').value,
   guests:parseInt($('bookGuests').value,10)||1,rooms:parseInt($('bookRooms').value,10)||1,
   guestName:$('bookName').value,guestEmail:$('bookEmail').value,
   addons:[...document.querySelectorAll('.addonCheck:checked')].map(x=>x.value),promoCode:$('bookPromo').value,
   company:$('bookCompany').value,giftCardCode:$('bookGiftCard').value.trim(),paymentMethod:method,origin:location.origin,
   specialRequests:$('bookSpecial').value.trim(),arrivalTime:$('bookArrival').value};
  // NOTE: card fields are intentionally never included in payload.
  try{ let booking,price;
   if(state.demo){ price=currentPrice(); if(!price) throw new Error('Invalid dates');
    booking={code:'LH-'+Math.random().toString(36).slice(2,8).toUpperCase(),hotel_name:state.detail.name,
     city:state.detail.city,room_name:state.bookRoom.name,check_in:payload.checkIn,check_out:payload.checkOut,
     guests:payload.guests,rooms_count:payload.rooms,total:price.total,points_earned:price.points,status:'confirmed',
     special_requests:payload.specialRequests||null,arrival_time:payload.arrivalTime||null};
    if(payload.giftCardCode&&price.giftCardApplied>0){ const cards=JSON.parse(localStorage.getItem('lh_gift_cards')||'[]');
     cards.forEach(c=>{if(c.code===payload.giftCardCode)c.balance=+(c.balance-price.giftCardApplied).toFixed(2);});
     localStorage.setItem('lh_gift_cards',JSON.stringify(cards)); state.giftBalance=0; }
    const rows=JSON.parse(localStorage.getItem('lh_bookings')||'[]'); rows.unshift(booking);
    localStorage.setItem('lh_bookings',JSON.stringify(rows)); }
   else{ const d=await api('book',payload); booking=d.booking; price=d.price;
    booking.hotel_name=state.detail.name; booking.city=state.detail.city; booking.room_name=state.bookRoom.name;
    if(d.stripe&&d.stripe.checkoutUrl){ $('bookingResult').textContent='💳 '+t('redirectingStripe');
     location.href=d.stripe.checkoutUrl; return; }
    $('bookingResult').innerHTML=`✅ ${t('booked')}: <b>${esc(booking.code)}</b> · ${t('total')} ${money(price.total)} · +${price.points} ${t('points')}`+emailNote(d.email);
    toast('✅ '+booking.code); return; }
   $('bookingResult').innerHTML=`✅ ${t('booked')}: <b>${esc(booking.code)}</b> · ${t('total')} ${money(price.total)} · +${price.points} ${t('points')}`+emailNote(null);
   toast('✅ '+booking.code);
  }catch(err){ $('bookingResult').textContent='❌ '+err.message; } };
 $('findBookingsForm').onsubmit=e=>{ e.preventDefault(); loadMyBookings(); };
 $('cheapBtn').onclick=()=>loadCheapestDates();
 $('redeemBtn').onclick=async()=>{
  if(!state.user){ $('redeemResult').textContent='⚠️ '+t('notSignedIn'); return; }
  if(state.demo){ $('redeemResult').textContent='⚠️ '+t('demoMode'); return; }
  try{ const d=await api('redeemLoyalty',{points:1000});
   state.user.loyalty_points=d.loyaltyPoints; localStorage.setItem('lh_user',JSON.stringify(state.user));
   $('redeemResult').innerHTML=`🎁 <b>${esc(d.giftCard.code)}</b> · ${money(d.giftCard.balance)} · -${d.pointsRedeemed} ${t('points')}`;
   renderAccount(); toast('🎁 '+d.giftCard.code);
  }catch(e){ $('redeemResult').textContent='❌ '+e.message; } };
 $('loginForm').onsubmit=async e=>{ e.preventDefault();
  if(state.demo){ toast(t('demoMode')); return; }
  try{ const d=await api('login',{email:$('loginEmail').value,password:$('loginPassword').value});
   setSession(d.user,d.token); toast('✓ '+d.user.name); }catch(err){ toast(err.message); } };
 $('registerForm').onsubmit=async e=>{ e.preventDefault();
  if(state.demo){ toast(t('demoMode')); return; }
  try{ const d=await api('register',{name:$('regName').value,email:$('regEmail').value,password:$('regPassword').value});
   setSession(d.user,d.token); toast('✓ '+d.user.name); }catch(err){ toast(err.message); } };
 $('logoutBtn').onclick=()=>{ state.user=null; state.token='';
  localStorage.removeItem('lh_user'); localStorage.removeItem('lh_token'); renderAccount(); };
 $('refreshLog').onclick=renderApiLog;
 $('clearLog').onclick=()=>{ localStorage.removeItem('lh_api_log'); renderApiLog(); };
 $('giftBuyForm').onsubmit=async e=>{ e.preventDefault();
  const payload={amount:parseFloat($('giftAmount').value),buyerName:$('giftBuyerName').value,
   buyerEmail:$('giftBuyerEmail').value,recipient:$('giftRecipient').value};
  try{ let card;
   if(state.demo){ card={code:'GC-'+Math.random().toString(36).slice(2,12).toUpperCase(),
     amount:payload.amount,balance:payload.amount,status:'active'};
    const cards=JSON.parse(localStorage.getItem('lh_gift_cards')||'[]'); cards.unshift(card);
    localStorage.setItem('lh_gift_cards',JSON.stringify(cards)); }
   else card=(await api('giftCardBuy',payload)).giftCard;
   $('giftBuyResult').innerHTML=`✅ ${t('giftBought')}: <b>${esc(card.code)}</b> · ${money(card.balance)}`;
   $('giftCheckCode').value=card.code; toast('🎁 '+card.code);
  }catch(err){ $('giftBuyResult').textContent='❌ '+err.message; } };
 $('giftBalanceForm').onsubmit=async e=>{ e.preventDefault(); const code=$('giftCheckCode').value.trim();
  try{ let card;
   if(state.demo){ card=JSON.parse(localStorage.getItem('lh_gift_cards')||'[]').find(c=>c.code===code);
    if(!card) throw new Error('Gift card not found'); }
   else card=(await api('giftCardBalance',{code})).giftCard;
   $('giftBalanceResult').innerHTML=`🎁 <b>${esc(card.code)}</b> · ${t('balance')}: <b>${money(card.balance)}</b> / ${money(card.amount)} · ${esc(card.status)}`;
  }catch(err){ $('giftBalanceResult').textContent='❌ '+err.message; } };
 $('applyGiftCard').onclick=async()=>{ const code=$('bookGiftCard').value.trim(); state.giftBalance=0;
  if(!code){ $('giftCardStatus').textContent=''; updatePrice(); return; }
  try{ let card;
   if(state.demo){ card=JSON.parse(localStorage.getItem('lh_gift_cards')||'[]').find(c=>c.code===code);
    if(!card) throw new Error('Gift card not found'); }
   else card=(await api('giftCardBalance',{code})).giftCard;
   state.giftBalance=Number(card.balance)||0;
   $('giftCardStatus').textContent='🎁 '+t('balance')+': '+money(state.giftBalance);
  }catch(err){ $('giftCardStatus').textContent='❌ '+err.message; }
  updatePrice(); };
 $('hkHotelFilter').onchange=()=>{ if(state.adminData) renderHousekeeping(state.adminData); };
 // admin
 $('adminLoginForm').onsubmit=async e=>{ e.preventDefault(); state.adminPw=$('adminPassword').value;
  try{ await api('adminCheck',{}); $('adminStatus').textContent='✓ Admin unlocked'; await loadAdmin(); }
  catch(err){ $('adminStatus').textContent='❌ '+err.message+(state.demo?' (demo: set ADMIN_PASSWORD + DATABASE_URL on server)':'');
   if(state.demo){ // offline preview of site control only
     state.adminData={hotels:state.hotels,rooms:state.hotels.flatMap(demoRooms),bookings:JSON.parse(localStorage.getItem('lh_bookings')||'[]'),
      reviews:[],messages:[],users:[],logs:[],giftCards:JSON.parse(localStorage.getItem('lh_gift_cards')||'[]'),
      housekeeping:JSON.parse(localStorage.getItem('lh_housekeeping')||'null')||demoHousekeeping(),integrations:state.integrations,emailQueue:[],
      arrivals:{date:new Date().toISOString().slice(0,10),
       arrivals:JSON.parse(localStorage.getItem('lh_bookings')||'[]').filter(b=>String(b.check_in).slice(0,10)===new Date().toISOString().slice(0,10)&&['confirmed','checked_in'].includes(b.status)),
       departures:JSON.parse(localStorage.getItem('lh_bookings')||'[]').filter(b=>String(b.check_out).slice(0,10)===new Date().toISOString().slice(0,10)&&['confirmed','checked_in'].includes(b.status)),
       inHouse:{n:0,rooms:0}},
      analytics:{totals:{bookings:0,revenue:0,cancelled:0},byCity:[],byDay:[],byStatus:[],byHotel:[],occupancy:{},giftCards:{}}};
     $('adminBody').classList.remove('hidden'); renderAdmin(); } } };
 document.querySelectorAll('#adminTabs button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('#adminTabs button').forEach(x=>x.classList.toggle('active',x===b));
  document.querySelectorAll('.tabPane').forEach(p=>p.classList.toggle('hidden',p.id!=='tab-'+b.dataset.tab)); });
 $('siteForm').onsubmit=async e=>{ e.preventDefault();
  try{ const site=readSiteForm();
   if(state.demo){ state.site=mergeSite(site); localStorage.setItem('lh_site',JSON.stringify(state.site));
    $('siteSaveStatus').textContent='✓ Saved locally (demo)'; }
   else{ const d=await api('updateSite',{site}); state.site=mergeSite(d.site);
    $('siteSaveStatus').textContent='✓ Saved to DB — live on customer site'; }
   applySite(); toast('✓ Site content saved'); }
  catch(err){ $('siteSaveStatus').textContent='❌ '+err.message; } };
 $('siteHeroUpload').onchange=e=>fileToDataUrl(e.target,'siteHeroImage');
 $('hotelUpload').onchange=e=>fileToDataUrl(e.target,'hotelImage');
 $('roomUpload').onchange=e=>fileToDataUrl(e.target,'roomImage');
 $('hotelForm').onsubmit=async e=>{ e.preventDefault();
  const hotel={id:$('hotelId').value||undefined,name:$('hotelName').value,city:$('hotelCity').value,
   country:$('hotelCountry').value,stars:$('hotelStars').value,base_price:$('hotelPrice').value,
   amenities:$('hotelAmenities').value,lat:$('hotelLat').value,lng:$('hotelLng').value,
   image:$('hotelImage').value,description:$('hotelDesc').value,active:$('hotelActive').checked};
  try{ await api('saveHotel',{hotel}); toast('✓ Hotel saved'); loadAdmin(); loadHotels(); }catch(err){ toast(err.message); } };
 $('hotelReset').onclick=()=>{ $('hotelForm').reset(); $('hotelId').value=''; };
 $('roomForm').onsubmit=async e=>{ e.preventDefault();
  const room={id:$('roomId').value||undefined,hotel_id:$('roomHotel').value,name:$('roomName').value,
   price:$('roomPrice').value,capacity:$('roomCapacity').value,size_m2:$('roomSize').value,
   total_units:$('roomUnits').value,image:$('roomImage').value,active:$('roomActive').checked};
  try{ await api('saveRoom',{room}); toast('✓ Room saved'); loadAdmin(); }catch(err){ toast(err.message); } };
 $('roomReset').onclick=()=>{ $('roomForm').reset(); $('roomId').value=''; };
 $('adminReplyForm').onsubmit=async e=>{ e.preventDefault();
  try{ await api('adminReply',{hotelId:$('replyHotel').value,body:$('replyBody').value});
   $('replyBody').value=''; toast('✓ Reply sent'); loadAdmin(); }catch(err){ toast(err.message); } };
 $('refreshServerLog').onclick=async()=>{ try{ const d=await api('apiLogs',{});
   $('serverLogView').textContent=JSON.stringify(d.logs,null,2); }catch(err){ toast(err.message); } };
 
async function handlePaymentReturn(){ const params=new URLSearchParams(location.search);
 const payment=params.get('payment'); if(!payment) return;
 const bookingCode=params.get('booking')||''; const sessionId=params.get('session_id')||'';
 history.replaceState(null,'',location.pathname);
 try{ const d=await api('stripeReturn',{result:payment,bookingCode,sessionId});
  if(payment==='cancel') toast('⚠️ '+t('paymentCancelled'));
  else if(d.paid) toast('✅ '+t('paymentSuccess')+(d.email&&d.email.sent?' 📧':''));
  else toast('⚠️ '+t('paymentPending'));
 }catch(e){ toast('❌ '+e.message); }
 show('bookings'); }
 // Round-2: stay quote compare + itinerary + admin CSV export (demo, free)
 const _iso=d=>d.toISOString().slice(0,10);
 if($('cmpIn')&&!$('cmpIn').value){ $('cmpIn').value=_iso(new Date(Date.now()+7*864e5));
  $('cmpOut').value=_iso(new Date(Date.now()+9*864e5)); }
 if($('cmpBtn')) $('cmpBtn').onclick=async()=>{
  try{ const d=await api('stayCompare',{checkIn:$('cmpIn').value,checkOut:$('cmpOut').value,
    guests:Number($('cmpGuests').value)||2,city:$('cmpCity').value.trim()});
   const quotes=(d.compare&&d.compare.quotes)||[];
   $('cmpResult').innerHTML=quotes.length?quotes.map(q=>
    `<div class="card"><h3>${esc(q.hotel)}</h3><p class="muted">📍 ${esc(q.city)}, ${esc(q.country)} · ${'★'.repeat(q.stars)} · ${esc(q.room)}</p>
     <p class="price">${money(q.totalGBP)} <small>${q.nights} ${t('nights')} · ${money(q.perNightGBP)}${t('perNight')} · +${q.pointsEarned} ${t('points')}</small></p></div>`).join('')
    :`<p class="muted">${t('noQuotes')}</p>`;
  }catch(err){ toast(err.message); } };
 if($('itinBtn')) $('itinBtn').onclick=async()=>{
  try{ const d=await api('itinerary',{city:$('itinCity').value.trim()||'Yangon',
    days:Number($('itinDays').value)||2});
   const it=d.itinerary||{plan:[]};
   $('itinResult').innerHTML=it.plan.map(day=>
    `<div class="card"><h4>${t('day')} ${day.day} — ${esc(it.city)}</h4>${
     day.items.map(i=>`<p><b>${esc(i.slot)}</b> · ${esc(i.name)} <span class="muted">${esc(i.type)} · ${esc(i.distance)}${i.rating?' · ⭐ '+i.rating:''}</span></p>`).join('')}</div>`).join('')
    +`<p class="muted">${esc(it.note||'')}</p>`;
  }catch(err){ toast(err.message); } };
 if($('exportBookingsCsvBtn')) $('exportBookingsCsvBtn').onclick=async()=>{
  try{ const d=await api('exportBookingsCsv',{});
   const a=document.createElement('a');
   a.href=URL.createObjectURL(new Blob([d.csv],{type:'text/csv'}));
   a.download=d.filename||'linn-hotels-bookings.csv'; a.click();
   URL.revokeObjectURL(a.href); toast('⬇️ CSV '+(d.rows||0));
  }catch(err){ toast('❌ '+err.message); } };
 // Round-3: room recommendation + stay budget + admin show/hide hotel (demo/free)
 if($('rrBtn')) $('rrBtn').onclick=async()=>{
  try{ const d=await api('roomRecommend',{guests:Number($('rrGuests').value)||2,
    maxNightlyGBP:Number($('rrMax').value)||0,city:$('rrCity').value.trim()});
   const rows=(d.recommendation&&d.recommendation.recommendations)||[];
   $('rrResult').innerHTML=rows.length?rows.map(r=>
    `<div class="card"><h3>${esc(r.hotel)}</h3><p class="muted">📍 ${esc(r.city)} · ${'★'.repeat(r.stars)} · ${esc(r.room)} · ${t('capacity')} ${r.capacity}</p>
     <p class="price">${money(r.nightlyGBP)} <small>${t('perNight')} · demo</small></p></div>`).join('')
    :`<p class="muted">${t('noQuotes')}</p>`;
  }catch(err){ toast(err.message); } };
 if($('sbBtn')) $('sbBtn').onclick=async()=>{
  try{ const d=await api('stayBudget',{totalBudgetGBP:Number($('sbBudget').value)||300,
    nights:Number($('sbNights').value)||2,guests:Number($('sbGuests').value)||2});
   const rows=(d.plan&&d.plan.options)||[];
   $('sbResult').innerHTML=rows.length?rows.map(o=>
    `<div class="card"><h3>${esc(o.hotel)}</h3><p class="muted">📍 ${esc(o.city)} · ${esc(o.room)}</p>
     <p class="price">${money(o.estimatedTotalGBP)} <small>${t('estTotal')} · ${money(o.leftGBP)} ${t('leftOver')} · demo</small></p></div>`).join('')
    :`<p class="muted">${t('noQuotes')}</p>`;
  }catch(err){ toast(err.message); } };
 if($('haBtn')) $('haBtn').onclick=async()=>{
  try{ const d=await api('setHotelActive',{id:Number($('haId').value)||0,active:$('haActive').checked});
   $('haResult').textContent='✅ '+d.hotel.name+' · '+(d.hotel.active?'visible':'hidden');
   await loadHotels();
  }catch(err){ $('haResult').textContent='⛔ '+err.message; } };

 // Round-4: packing list + cancellation estimate + amenity coverage (demo/free)
 if($('pkBtn')) $('pkBtn').onclick=async()=>{
  try{ const d=await api('packingList',{city:$('pkCity').value.trim()||'Yangon',
    days:Number($('pkDays').value)||3,purpose:$('pkPurpose').value});
   const p=d.packing||{items:[]};
   $('pkResult').innerHTML=`<div class="card"><h3>🧳 ${esc(p.city)} · ${p.days} ${t('days')} · ${esc(p.season||'')}</h3>${
    p.items.map(i=>`<p>☐ ${esc(i)}</p>`).join('')}<p class="muted">${esc(p.note||'')}</p></div>`;
  }catch(err){ toast(err.message); } };
 if($('crBtn')) $('crBtn').onclick=async()=>{
  try{ const d=await api('cancellationRefund',{totalGBP:Number($('crTotal').value)||0,
    daysBeforeCheckIn:Number($('crDays').value)||0});
   const r=d.refund||{};
   $('crResult').textContent='↩️ '+money(r.refundGBP)+' ('+r.refundPercent+'%) · '
    +r.policy+' · demo';
  }catch(err){ toast(err.message); } };
 if($('acBtn')) $('acBtn').onclick=async()=>{
  try{ const d=await api('amenityCoverage',{amenity:$('acAmenity').value.trim()});
   const rows=(d.coverage&&d.coverage.amenities)||[];
   $('acResult').innerHTML=rows.length?rows.map(a=>
    `<div class="card"><h3>${esc(a.amenity)}</h3><p class="muted">${a.hotels} ${t('hotels')} · ${esc(a.cities.join(', '))}${
     a.cheapest?' · '+esc(a.cheapest.hotel)+' '+money(a.cheapest.basePriceGBP)+t('perNight'):''} · demo</p></div>`).join('')
    :`<p class="muted">${t('noQuotes')}</p>`;
  }catch(err){ toast(err.message); } };
 // boot: site content first (live admin control), then hotels
 try{ const d=await api('site'); state.site=mergeSite(d.site); state.demo=!!d.demo;
  if(d.integrations) state.integrations=d.integrations; }
 catch(e){ state.demo=true; }
 applyI18n(); await loadHotels(); renderAccount(); handlePaymentReturn();
});
