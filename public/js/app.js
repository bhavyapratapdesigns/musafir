/* Musafir app: state, screens, planner and actions. */
/* ================= Icons (Lucide-style strokes) ================= */
const IC={
 home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
 map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
 bookmark:'<path d="M6 3.5h12V21l-6-4.2L6 21z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
 sliders:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
 moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',ticket:'<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',minus:'<path d="M5 12h14"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 up:'<path d="M12 19V5M6 11l6-6 6 6"/>',
 down:'<path d="M12 5v14M6 13l6 6 6-6"/>',
 swap:'<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
 pin:'<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
 copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h9"/>',
 check:'<path d="m5 12 5 5 9-10"/>',
 warn:'<path d="M12 4 21 20H3z"/><path d="M12 10v4M12 17h.01"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
 camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
 sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z"/>',
 utensils:'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 1-3 3.5-3 6.5V13h3v8"/>',
 landmark:'<path d="M3 21h18M4 10h16M12 3l8 5H4z"/><path d="M6 10v8M10 10v8M14 10v8M18 10v8"/>',
 bag:'<path d="M5 8h14l-1 13H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
 leaf:'<path d="M5 20c0-9 5-15 15-15 0 10-6 15-14 15"/><path d="m5 20 8-8"/>',
 palette:'<path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.7 1.5-1.5S13 18 13 17s.7-1.5 1.5-1.5H17a4 4 0 0 0 4-4C21 6.8 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="11" cy="7" r="1"/><circle cx="16" cy="9" r="1"/>',
 diya:'<path d="M12 3c2 3 4 4.5 4 8a4 4 0 0 1-8 0c0-3.5 2-5 4-8z"/><path d="M4 17h16l-2 4H6z"/>',
 ticket:'<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10" stroke-dasharray="2 2.5"/>',
 bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7c0-1 1-1.5 1-2.5M12 7c0-1 1-1.5 1-2.5M16 7c0-1 1-1.5 1-2.5"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M6 17V9a3 3 0 0 1 3-3h3M18 7v8a3 3 0 0 1-3 3h-3"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 walk:'<circle cx="13" cy="4.5" r="1.5"/><path d="m9 21 2-6 3 3v3M10 12l1-4 3 2 3 1M11 8l-3 2-1 3"/>',
 car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18M7 19v-3M17 19v-3"/><circle cx="7.5" cy="13" r=".5"/><circle cx="16.5" cy="13" r=".5"/>',
 bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/>',
 laurel:'<path d="M7 20c-3.5-3-4.5-8.5-1.5-14M17 20c3.5-3 4.5-8.5 1.5-14"/><path d="M4.6 15.5c1.6-.2 3 .5 3.4 2M3.8 11c1.6.1 2.9 1 3 2.6M19.4 15.5c-1.6-.2-3 .5-3.4 2M20.2 11c-1.6.1-2.9 1-3 2.6"/><path d="m12 7 1.2 2.4 2.6.4-1.9 1.8.5 2.6L12 13l-2.4 1.2.5-2.6-1.9-1.8 2.6-.4z"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/>',
 chev:'<path d="m6 9 6 6 6-6"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2"/><circle cx="4.5" cy="12" r="1.2"/><circle cx="4.5" cy="18" r="1.2"/>',
 move:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M10 15h6M13 12l3 3-3 3"/>'
};
const ic=(n,s=20)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;

/* ---------------- Helpers ---------------- */
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const T=s=>{const[h,m]=s.split(":").map(Number);return h*60+m};
const fmt=m=>{m=((Math.round(m)%1440)+1440)%1440;let h=Math.floor(m/60);const mm=m%60,ap=h>=12?"PM":"AM";h=h%12||12;return `${h}:${String(mm).padStart(2,"0")} ${ap}`};
const dur=m=>m<60?`${m} min`:(m%60?`${Math.floor(m/60)} h ${m%60} min`:`${m/60} h`);
const hav=(a,b)=>{const r=x=>x*Math.PI/180,dLa=r(b.lat-a.lat),dLo=r(b.lng-a.lng);const h=Math.sin(dLa/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dLo/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const leg=(a,b,o)=>{if(!a||!b)return{min:0,mode:null,km:0};const km=hav(a,b)*1.35;const mv=(o&&o.move)||"auto";if(km<(mv==="walk"?1.6:0.9))return{min:Math.max(5,Math.round(km/4.5*60/5)*5),mode:"walk",km};const sp=mv==="car"?22:18,ov=mv==="car"?5:8;return{min:Math.round((km/sp*60+ov)/5)*5,mode:mv==="car"?"car":"ride",km}};
const mapsLink=(name,city)=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name+", "+city)}`;
const priceLabel=p=>p===0?"Free":"₹".repeat(p);
const uid=()=>"t"+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const findPlace=(c,id)=>DATA[c].places.find(p=>p.id===id);
const findFood=(c,id)=>DATA[c].food.find(f=>f.id===id);



/* ================= Illustrated covers (shown until a real photo is added) ================= */
const PAL={
 light:{lav:["#DDD3F4","#5B4A99"],peach:["#F3D5C8","#924D2F"],sage:["#C9DDCE","#3D6B4C"],butter:["#F0E3B5","#76601A"],blue:["#D5E3F0","#3A5F84"],coral:["#F5DAD6","#A94C45"]},
 dark:{lav:["#36304A","#D2C6F6"],peach:["#45332C","#F2C3AE"],sage:["#2B3A30","#AED6B9"],butter:["#3B3523","#EBD893"],blue:["#283542","#B8D0E8"],coral:["#47302E","#F2ADA6"]}
};
const svgUrl=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`;
function tileArt(bg,ink,icon){
  let dots="";for(let y=10;y<200;y+=20)for(let x=10;x<200;x+=20)dots+=`<circle cx="${x}" cy="${y}" r="1.5"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice"><rect width="200" height="200" fill="${bg}"/><g fill="${ink}" opacity=".13">${dots}</g><circle cx="158" cy="38" r="54" fill="${ink}" opacity=".07"/><circle cx="30" cy="176" r="40" fill="${ink}" opacity=".05"/><g transform="translate(64 64) scale(3)" fill="none" stroke="${ink}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity=".7">${IC[icon]}</g></svg>`;
}
function jaipurArt(){
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F9DFCF"/><stop offset=".55" stop-color="#F1AA9C"/><stop offset="1" stop-color="#E58D85"/></linearGradient></defs><rect width="400" height="500" fill="url(#g)"/><circle cx="300" cy="118" r="50" fill="#FCEBC4"/>`;
  s+=`<path d="M246 74q6-5 12 0M266 64q5-4 10 0" stroke="#B4605A" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M0 286C50 248 96 260 140 236S230 220 270 240 352 222 400 236V500H0Z" fill="#D47C73" opacity=".45"/>`;
  s+=`<path d="M24 268h40v-8h8v8h30v-10h8v10h26" stroke="#C26B63" stroke-width="3" fill="none" opacity=".55"/>`;
  const tiers=[[344,300],[292,262],[234,226],[172,194],[110,166],[50,144]];
  tiers.forEach(([w,y],i)=>{s+=`<rect x="${200-w/2}" y="${y}" width="${w}" height="${500-y}" fill="${i%2?"#C1645D":"#CB716A"}"/>`;});
  tiers.forEach(([w,y],i)=>{const x=200-w/2;s+=`<path d="M${x-4} ${y}a11 11 0 0 1 22 0zM${x+w-18} ${y}a11 11 0 0 1 22 0z" fill="#B0574F"/><path d="M${x+7} ${y-11}v-5M${x+w-7} ${y-11}v-5" stroke="#B0574F" stroke-width="2"/>`;});
  s+=`<path d="M184 144a16 16 0 0 1 32 0z" fill="#B0574F"/><path d="M200 128v-8" stroke="#B0574F" stroke-width="2"/>`;
  for(let y=152;y<466;y+=22){
    const t=tiers.find(([w,ty])=>ty<=y-6);if(!t)continue;
    const w=t[0]-24,n=Math.floor(w/17),x0=200-(n*17)/2+4;
    for(let k=0;k<n;k++){const x=x0+k*17;s+=`<path d="M${x} ${y+13}v-6a4.5 4.5 0 0 1 9 0v6z" fill="#F7D3C4" opacity=".82"/>`;}
    s+=`<rect x="${200-t[0]/2+6}" y="${y+15}" width="${t[0]-12}" height="2" fill="#A9524B" opacity=".5"/>`;
  }
  s+=`<rect y="478" width="400" height="22" fill="#9E4E49"/></svg>`;return s;
}
function ahmedabadArt(){
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DDE9F3"/><stop offset=".6" stop-color="#D3E4D8"/><stop offset="1" stop-color="#B9D4C2"/></linearGradient></defs><rect width="400" height="500" fill="url(#g)"/><circle cx="86" cy="118" r="42" fill="#F5E4B2"/>`;
  [[290,80,-12,"#E58D85"],[340,150,10,"#B9A6E8"],[220,140,-6,"#F0C96B"],[150,60,14,"#8FB9DB"],[360,62,-18,"#E58D85"]].forEach(([x,y,r,c])=>{
    s+=`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0-15 11 0 0 15-11 0z" fill="${c}"/><path d="M-11 0h22M0-15v30" stroke="#fff" stroke-width=".8" opacity=".6"/><path d="M0 15q5 10-2 20t1 20" stroke="#6E8A80" stroke-width="1" fill="none"/></g>`;});
  s+=`<path d="M0 330h30v-40h28v24h22v-36h30v52h170v-30h34v-22h26v34h28v18h32V500H0z" fill="#A9C7B6"/>`;
  s+=`<rect x="110" y="320" width="180" height="180" fill="#5F857A"/><path d="M148 320a52 48 0 0 1 104 0z" fill="#577C71"/><path d="M200 272v-14" stroke="#577C71" stroke-width="3"/><circle cx="200" cy="255" r="3" fill="#577C71"/>`;
  [116,268].forEach(x=>{s+=`<rect x="${x}" y="196" width="16" height="130" fill="#557A6F"/>`;[226,262,298].forEach(y=>{s+=`<rect x="${x-5}" y="${y}" width="26" height="6" rx="2" fill="#4D7066"/>`});s+=`<path d="M${x-2} 196a10 12 0 0 1 20 0z" fill="#4D7066"/><path d="M${x+8} 184v-6" stroke="#4D7066" stroke-width="2"/>`;});
  for(let x=128;x<280;x+=26)s+=`<path d="M${x} 372v-16a8 8 0 0 1 16 0v16z" fill="#83A89A"/>`;
  s+=`<rect x="0" y="404" width="400" height="10" fill="#3E5A52"/><rect x="0" y="414" width="400" height="86" fill="#47665D"/>`;
  for(let x=6;x<400;x+=48)s+=`<path d="M${x} 500v-50a18 18 0 0 1 36 0v50z" fill="#6F9387"/>`;
  return s+`</svg>`;
}
(function buildArtCSS(){
  const tones={heritage:["peach","landmark"],markets:["coral","bag"],nature:["sage","leaf"],art:["lav","palette"],spiritual:["butter","diya"],experiences:["blue","ticket"],nightlife:["lav","moon"],food:["butter","utensils"],dish:["peach","bowl"],"dish-1":["butter","bowl"],"dish-2":["sage","bowl"]};
  const block=pal=>Object.entries(tones).map(([k,[t,i]])=>`.art-${k}{--art:${svgUrl(tileArt(pal[t][0],pal[t][1],i))}}`).join("");
  const light=block(PAL.light),dark=block(PAL.dark);
  const city=`.art-city-jaipur{--art:${svgUrl(jaipurArt())}}.art-city-ahmedabad{--art:${svgUrl(ahmedabadArt())}}`;
  const st=document.createElement("style");
  st.textContent=`${light}${city}@media (prefers-color-scheme: dark){${dark.replace(/\.art-/g,':root:not([data-theme="light"]) .art-')}}${dark.replace(/\.art-/g,':root[data-theme="dark"] .art-')}`;
  document.head.appendChild(st);
})();

/* ================= Storage (stays on this device) ================= */
const KEY="musafir.v1",THEME_KEY="musafir.theme";
function load(){try{const v=JSON.parse(localStorage.getItem(KEY));if(v&&typeof v==="object")return v}catch(e){}return null}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const DEFAULT_PROFILE={name:"",diet:"veg",spice:"medium",budget:2,pace:"balanced",interests:["heritage","food","markets"]};
let S=load()||{profile:null,trips:[],saved:[]};
S.trips=S.trips||[];S.saved=S.saved||[];S.recent=S.recent||[];S.settings=Object.assign({remind:true,lead:30},S.settings||{});S.picks=S.picks||{};
let UI={view:S.profile?"home":"onboard",city:null,gtab:"overview",cat:"foryou",tripId:null,day:0,sheet:null,
  ob:{step:0,d:{...DEFAULT_PROFILE,interests:[...DEFAULT_PROFILE.interests]}},plan:null,q:"",scope:"all",showFilter:false,
  confirm:null,foodAll:false,prev:"home",exCat:null,region:"North",foodCity:"all",savedTab:"places",edit:false,exQ:""};

/* Theme: system / light / dark */
function getTheme(){try{return localStorage.getItem(THEME_KEY)||"system"}catch(e){return"system"}}
function applyTheme(t){const r=document.documentElement;if(t==="light"||t==="dark")r.setAttribute("data-theme",t);else r.removeAttribute("data-theme");try{localStorage.setItem(THEME_KEY,t)}catch(e){}}
function isDark(){const t=getTheme();if(t==="dark")return true;if(t==="light")return false;return matchMedia("(prefers-color-scheme: dark)").matches}
applyTheme(getTheme());

/* ================= Photos: real images uploaded in-app, shared via the artifact store ================= */
let PH={},DB=null,ASSETS=null;
const phStyle=k=>PH[k]?`--photo:url(/photos/${PH[k]})`:"";
function ph(key,art,cls="",inner="",label=""){return `<div class="ph art-${art} ${cls}" data-ph="${key}" style="${phStyle(key)}" ${label?`role="img" aria-label="${esc(label)}"`:""}>${inner}</div>`}
function refreshPhotos(){document.querySelectorAll("[data-ph]").forEach(el=>{const id=PH[el.dataset.ph];el.style.setProperty("--photo",id?`url(/photos/${id})`:"none")});document.querySelectorAll("[data-photolabel]").forEach(el=>{el.textContent=PH[el.dataset.photolabel]?"Change photo":"Add photo"})}
/* Photos: freely licensed images from Wikimedia Commons, stored with this app */
/* Photo table comes from photos.js */
PH=Object.fromEntries(Object.entries(PHOTOS).map(([k,v])=>[k,v.file]));
const CR=Object.fromEntries(Object.entries(PHOTOS).map(([k,v])=>[k,v.credit]));
function photoBtn(){return""}
function credit(key){return CR[key]?`<p class="credit">Photo: ${esc(CR[key])}</p>`:""}

/* ---------------- Personalisation engine (rules, no AI) ---------------- */
function score(p,o){
  let s=p.must?6:2; if(p.gem)s+=1.5;
  if(o.interests.includes(p.cat))s+=4;
  if(o.interests.includes("nightlife")&&p.best==="evening")s+=1;
  if(o.group){const g=o.group==="seniors"?"family":o.group;s+=p.fit.includes(g)?2:-3}
  if(p.price>o.budget)s-=2*(p.price-o.budget);
  return s;
}
function dietOk(f,o){const d=(o&&o.diet)||S.profile.diet;return d==="nonveg"||f.diet==="veg"||(f.diet==="both"&&d!=="jain")}
function foodStart(f,t){for(const[o,c]of f.hours){const O=T(o),C=T(c);if(t>=O&&t+45<=C)return t;if(t<O&&O-t<=45)return O}return null}
function pickFood(city,meal,loc,t,o,exclude){
  const prefJain=((o&&o.diet)||S.profile.diet)==="jain";const styles=o.foodStyle||[];const TY={street:["Street food"],thali:["Thali"],cafe:["Cafe","Snacks & sweets"],fine:[]};
  const list=DATA[city].food.filter(f=>mealTag(meal).some(x=>f.meals.includes(x))&&dietOk(f,o)&&!exclude.has(f.id)).map(f=>{
    const d=loc?hav(loc,f):0;let k=d;
    if(o.interests.includes("food")&&f.type==="Street food")k-=1.5;
    if(prefJain&&f.jain)k-=2;
    if(((o&&o.diet)||S.profile.diet)!=="nonveg"&&f.diet==="both")k+=1.5;
    if((o.nv||[]).some(x=>(f.nv||[]).includes(x)))k-=1.5;
    if(styles.some(x=>TY[x].includes(f.type)||(x==="fine"&&f.price>=3)))k-=1.6;
    if(f.price>o.budget)k+=2;
    return{f,st:foodStart(f,t+leg(loc,f,o).min),k};
  }).filter(x=>x.st!=null).sort((a,b)=>a.k-b.k);
  return list.length?list[0].f:null;
}
function earliestFor(p){let e=T(p.open);if(p.best==="evening")e=Math.max(e,17*60);if(p.best==="sunset")e=Math.max(e,16*60+15);return e}
function startTime(o){return o.evenings?17*60+30:(o.startAt??PACES[o.pace].start)}
function centroid(arr){return{lat:arr.reduce((a,p)=>a+p.lat,0)/arr.length,lng:arr.reduce((a,p)=>a+p.lng,0)/arr.length}}

function cluster(arr,k){
  if(k<=1)return[arr];
  if(arr.length<=k){const g=arr.map(x=>[x]);while(g.length<k)g.push([]);return g}
  const cents=[{lat:arr[0].lat,lng:arr[0].lng}];
  while(cents.length<k){let best=null,bd=-1;for(const p of arr){const d=Math.min(...cents.map(c=>hav(c,p)));if(d>bd){bd=d;best=p}}cents.push({lat:best.lat,lng:best.lng})}
  let groups=[];
  for(let it=0;it<10;it++){
    groups=cents.map(()=>[]);
    for(const p of arr){let bi=0,bd=1e9;cents.forEach((c,i)=>{const d=hav(c,p);if(d<bd){bd=d;bi=i}});groups[bi].push(p)}
    groups.forEach((g,i)=>{if(g.length)cents[i]=centroid(g)});
  }
  const cap=Math.ceil(arr.length/k);let guard=0;
  while(guard++<60){
    const over=groups.findIndex(g=>g.length>cap);if(over<0)break;
    const g=groups[over];let fi=0,fd=-1;g.forEach((p,i)=>{const d=hav(cents[over],p);if(d>fd){fd=d;fi=i}});
    const p=g.splice(fi,1)[0];let ti=-1,td=1e9;
    groups.forEach((h,i)=>{if(i!==over&&h.length<cap){const d=hav(cents[i],p);if(d<td){td=d;ti=i}}});
    if(ti<0){g.push(p);break}groups[ti].push(p);
  }
  return groups;
}

const MEALDEF={breakfast:{dur:45,label:"Breakfast",cost:.5},brunch:{at:600,dur:60,label:"Brunch",cost:.9},lunch:{at:735,dur:60,label:"Lunch",cost:1},snack:{at:990,dur:30,label:"Snack",cost:.35},dinner:{at:1155,dur:75,label:"Dinner",cost:1}};
const mealAt=(m,o)=>m==="breakfast"?startTime(o):(MEALDEF[m]||MEALDEF.lunch).at;
const mealTag=m=>m==="brunch"?["breakfast","lunch"]:m==="snack"?["snacks"]:[m];
function scheduleDay(city,list,o,used){
  const cap=o.evenings?22*60+30:Math.min(22*60+30,o.endBy||22*60+30);
  const want=m=>{if(o.evenings)return m==="dinner"?o.dinner!==false:m==="snack"?!!o.snack:false;
    if(m==="breakfast")return !!o.breakfast&&!o.brunch;if(m==="brunch")return !!o.brunch;if(m==="lunch")return o.lunch!==false&&!o.brunch;
    if(m==="snack")return !!o.snack;return o.dinner!==false&&cap>=20*60+30};
  const done={};Object.keys(MEALDEF).forEach(m=>done[m]=!want(m));
  let t=startTime(o),loc=null;const items=[],rem=[...list],ctr=list.length?centroid(list):null,dayUsed=new Set();
  const addMeal=meal=>{const def=MEALDEF[meal],earliest=mealAt(meal,o),t0=Math.max(t,earliest);
    const f=pickFood(city,meal,loc||ctr,t0,o,used)||pickFood(city,meal,loc||ctr,t0,o,dayUsed);
    items.push({k:"meal",meal,id:f?f.id:null});
    if(f){used.add(f.id);dayUsed.add(f.id);const l=leg(loc,f,o);const st=foodStart(f,Math.max(t+l.min,earliest))??Math.max(t+l.min,earliest);t=st+def.dur;loc=f}else t=t0+def.dur;
    done[meal]=true;if(meal==="lunch"||meal==="brunch")t+=o.rest||0};
  if(!done.breakfast)addMeal("breakfast");
  let guard=0;
  while(rem.length&&guard++<30){
    const mid=!done.brunch?"brunch":!done.lunch?"lunch":null;
    if(mid&&t>=MEALDEF[mid].at){addMeal(mid);continue}
    if(!mid&&!done.snack&&t>=MEALDEF.snack.at){addMeal("snack");continue}
    const c=rem.map(p=>{
      const l=leg(loc,p,o),arr=t+l.min;let st=Math.max(arr,earliestFor(p));
      if(p.fixed&&arr>T(p.open)+10)return null;
      const end=st+p.dur;if(end>T(p.close)||end>cap)return null;
      let pen=l.min+(st-arr);if(p.best==="morning"&&st>12*60)pen+=60;if(p.fixed)pen-=100;
      return{p,st,end,pen};
    }).filter(Boolean).sort((a,b)=>a.pen-b.pen)[0];
    if(!c)break;
    if(mid&&(c.st>=MEALDEF[mid].at+45||c.end>MEALDEF[mid].at+(mid==="brunch"?90:120))){addMeal(mid);continue}
    if(!mid&&!done.snack&&c.st>=MEALDEF.snack.at+60){addMeal("snack");continue}
    items.push({k:"place",id:c.p.id});t=c.end;loc=c.p;rem.splice(rem.indexOf(c.p),1);
    if(c.p.dinner)done.dinner=true;
  }
  ["brunch","lunch","snack","dinner"].forEach(m=>{if(!done[m])addMeal(m)});
  return{items,left:rem.map(p=>p.id),rejected:[],rejectedFood:[]};
}

function generate(o){
  const c=DATA[o.city];const per=o.evenings?Math.min(o.per||2,3):(o.per||PACES[o.pace].per);const n=o.days*per;
  const must=(o.mustIds||[]).map(id=>findPlace(o.city,id)).filter(Boolean);
  const pool=c.places.filter(p=>!must.includes(p)&&!(o.evenings&&T(p.close)<19*60)&&!(o.skip||[]).includes(p.cat)&&!(o.easy&&p.steps)&&!/\d+ km\)/.test(p.area));
  const ranked=(o.only&&must.length?[]:pool).map(p=>({p,s:score(p,o)})).sort((a,b)=>b.s-a.s);
  const room=Math.max(0,n-must.length);
  const chosen=[...must,...ranked.filter((x,i)=>i<room&&(x.s>0||i<room/2)).map(x=>x.p)];
  const groups=cluster(chosen,o.days);
  const used=new Set();
  const days=groups.map(g=>scheduleDay(o.city,g,o,used));
  return{id:uid(),city:o.city,opts:o,days,created:Date.now()};
}

function retime(trip,day){
  const o=trip.opts;let t=startTime(o),prev=null;const rows=[];
  day.items.forEach((it,i)=>{
    if(it.k==="place"){
      const p=findPlace(trip.city,it.id);const l=leg(prev,p,o);const arr=t+l.min;let st=Math.max(arr,earliestFor(p));
      const end=st+p.dur;let warn=null;
      if(st>=T(p.close))warn=`Closed by the time you arrive (closes ${fmt(T(p.close))})`;
      else if(end>T(p.close))warn=`Closes at ${fmt(T(p.close))}, so you'll have less time`;
      else if(p.fixed&&arr>T(p.open)+10)warn=`Starts at ${fmt(T(p.open))}. Move it to the start of the day`;
      rows.push({it,target:p,leg:l,start:st,end,wait:st-arr,warn});t=end;prev=p;
    }else{
      const f=it.id?findFood(trip.city,it.id):null;const l=leg(prev,f,o);const def=MEALDEF[it.meal]||MEALDEF.lunch;const earliest=mealAt(it.meal,o);
      const arr=t+l.min;let st=Math.max(arr,earliest),warn=null;
      if(f){const s2=foodStart(f,st);if(s2==null)warn="May be closed at this time. Swap for another place";else st=s2}
      const end=st+def.dur;
      const rest=(it.meal==="lunch"||it.meal==="brunch")?(o.rest||0):0;rows.push({it,target:f,leg:l,start:st,end,wait:st-arr,warn,rest});t=end+rest;if(f)prev=f;
    }
  });
  return rows;
}
function dayTitle(trip,day){
  const areas=[];day.items.forEach(it=>{if(it.k==="place"){const a=findPlace(trip.city,it.id).area;if(!areas.includes(a))areas.push(a)}});
  return areas.length?areas.slice(0,2).join(" & "):"Free day";
}
function dayLabel(trip,i){
  if(!trip.opts.date)return"";const d=new Date(trip.opts.date+"T00:00:00");if(isNaN(d))return"";d.setDate(d.getDate()+i);
  return d.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"});
}
function usedIds(trip){return new Set(trip.days.flatMap(d=>d.items.filter(x=>x.k==="place").map(x=>x.id)))}



/* ================= Small builders ================= */
const isSaved=(c,k,id)=>S.saved.some(s=>s.city===c&&s.kind===k&&s.id===id);
const tone=cat=>CAT_TONE[cat]||"blue";
const catTag=p=>`<span class="tag t-${tone(p.cat)}">${CATS[p.cat].short}</span>`;
const pKey=(c,id)=>`p-${c}-${id}`,fKey=(c,id)=>`f-${c}-${id}`,dKey=(c,i)=>`d-${c}-${i}`,cKey=c=>`city-${c}`;
function saveBtn(c,k,id){const on=isSaved(c,k,id);return `<button class="save" aria-label="${on?"Remove from saved":"Save"}" aria-pressed="${on}" data-act="toggleSave" data-arg="${c}:${k}:${id}">${ic("bookmark",20)}</button>`}
function vegLabel(f){return f.diet==="veg"?"Pure veg":f.diet==="both"?"Veg & non-veg":"Non-veg focus"}
function foodGroup(f){return f.type==="Street food"?"street":(f.type==="Thali"||f.type==="Restaurant")?"rest":"cafe"}
const dishArt=i=>["dish","dish-1","dish-2"][Number(i)%3];
function dishMark(d){return `<span class="vm ${d.veg?"":"nv"}" aria-label="${d.veg?"Vegetarian":"Non-vegetarian"}"></span>`}

function placeRow(cid,p,why,showCity){
  return `<div class="row" role="button" tabindex="0" data-act="openPlace" data-arg="${cid}:${p.id}">
    ${ph(pKey(cid,p.id),p.cat,"thumb")}
    <div class="row-main"><div>${catTag(p)}${p.gem?` <span class="tag t-butter">${ic("sparkle",12)} Hidden gem</span>`:""}</div><div class="row-title">${esc(p.name)}</div>
    <div class="row-meta">${showCity?esc(DATA[cid].name)+" · ":""}${esc(p.area)} · ${dur(p.dur)}</div>${why?`<div class="why">${esc(why)}</div>`:""}</div>
    ${saveBtn(cid,"p",p.id)}</div>`;
}
function foodRow(cid,f,showCity){
  return `<div class="row" role="button" tabindex="0" data-act="openFood" data-arg="${cid}:${f.id}">
    ${ph(fKey(cid,f.id),"food","thumb")}
    <div class="row-main"><div class="row-title">${esc(f.name)}</div><div class="row-meta"><span class="vm ${f.diet==="veg"?"":"nv"}"></span> ${vegLabel(f)} · ${esc(f.type)} · ${priceLabel(f.price)}</div><div class="row-meta">${showCity?esc(DATA[cid].name)+" · ":""}${esc(f.dish)}</div></div>
    ${saveBtn(cid,"f",f.id)}</div>`;
}
function placeCard(cid,p,cls="",rank){
  return `<button class="pcard ${cls}" data-act="openPlace" data-arg="${cid}:${p.id}">${ph(pKey(cid,p.id),p.cat,"img",(p.gem?`<span class="tag t-butter">${ic("sparkle",12)} Hidden gem</span>`:catTag(p))+(rank?`<span class="rank">${rank}</span>`:""))}<b>${esc(p.name)}</b><span class="meta">${esc(p.area)} · ${dur(p.dur)}</span></button>`;
}
function dishCard(cid,d,i,cls="",showCity=true){
  return `<button class="pcard ${cls}" data-act="openDish" data-arg="${cid}:${i}">${ph(dKey(cid,i),dishArt(i),"img",`<span class="tag t-${d.veg?"sage":"peach"}">${d.veg?"Veg":"Non-veg"}</span>`)}<b>${esc(d.name)}</b><span class="meta">${showCity?esc(DATA[cid].name)+" · ":""}${esc(d.where.split(",")[0])}</span></button>`;
}
function destCard(c,cls=""){
  const cats=[...new Set(c.places.filter(p=>p.must).map(p=>p.cat))].slice(0,2);
  return `<button class="dest ph art-city-${c.id} ${cls}" data-act="openCity" data-arg="${c.id}" data-ph="${cKey(c.id)}" style="${phStyle(cKey(c.id))}">
    <span class="go">${ic("arrow",18)}</span>
    <span class="in"><span class="loc">${ic("pin",14)} ${esc(c.state)}, India</span><span class="name">${esc(c.name)}</span><span class="desc">${esc(c.tag)}</span>
    <span class="tags">${cats.map(k=>`<span class="tag t-${tone(k)}">${CATS[k].short}</span>`).join("")}<span class="tag t-coral">Food</span></span></span></button>`;
}
function pageTop(title,backTo,extra=""){return `<div class="sec-head" style="align-items:center"><button class="round" aria-label="Back" data-act="${backTo?"nav":"back"}" data-arg="${backTo||""}">${ic("back")}</button><span class="eyebrow" style="flex:1">${esc(title)}</span>${extra}</div>`}
function greeting(){const h=new Date().getHours();return h<12?"Good morning":h<17?"Good afternoon":"Good evening"}
const ROUTE_ART=`<svg viewBox="0 0 108 140" aria-hidden="true"><path d="M20 126c8-30 60-18 64-48S30 58 40 30" fill="none" stroke="currentColor" stroke-width="2.4" stroke-dasharray="5 6" stroke-linecap="round" opacity=".55"/><g fill="#E58D85"><path d="M40 30c0-9-14-9-14 0 0 7 7 13 7 13s7-6 7-13z" transform="translate(7 -16)"/></g><circle cx="47" cy="23" r="2.6" fill="#fff"/><circle cx="20" cy="126" r="6" fill="currentColor" opacity=".55"/><circle cx="84" cy="78" r="5" fill="#fff" stroke="currentColor" stroke-width="2.4" opacity=".8"/><path d="M90 20l2 5.5 5.5 2-5.5 2L90 35l-2-5.5-5.5-2 5.5-2z" fill="#E58D85"/><path d="M14 66l1.3 3.5 3.5 1.3-3.5 1.3L14 75.6l-1.3-3.5-3.5-1.3 3.5-1.3z" fill="currentColor" opacity=".5"/></svg>`;
const EMPTY_ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><ellipse cx="60" cy="80" rx="44" ry="6" fill="var(--surface-2)"/><path d="M30 70V30l20-8 20 8 20-8v40l-20 8-20-8z" fill="var(--sage)" stroke="var(--sage-ink)" stroke-width="2" stroke-linejoin="round"/><path d="M50 22v40M70 30v40" stroke="var(--sage-ink)" stroke-width="2"/><path d="M60 14c0-6-9-6-9 0 0 5 4.5 9 4.5 9s4.5-4 4.5-9z" transform="translate(4 18)" fill="var(--coral)"/></svg>`;

/* ================= Plan options, costs ================= */
const STEPS=["amber","jaigarh","nahargarh","panna","galta","adalaj","dadaharir"];
const FEES={amber:100,jaigarh:150,hawa:50,citypalace:300,jantar:50,albert:40,nahargarh:50,chokhi:1100,sisodia:50,palladio:1500,walk:100,riverfront:30,kankaria:10,science:500};
Object.values(DATA).forEach(c=>c.places.forEach(p=>{if((c.id==="jaipur"||c.id==="ahmedabad")&&STEPS.includes(p.id))p.steps=1;p.fee=p.fee??FEES[p.id]??0}));
const MEAL_COST=[0,150,400,1000];
const NVS=[["chicken","Chicken"],["mutton","Mutton"],["seafood","Seafood"]];
const EXTRA_MEALS={rawat:["breakfast","snacks"],chandravilas:["breakfast","snacks"],lmb:["breakfast","snacks"],tapri:["breakfast","snacks"],masala:["snacks"],swati:["snacks"]};
const NVTAG={handi:["chicken","mutton"],spice:["chicken","mutton"],bhatiyar:["chicken","mutton"]};
Object.values(DATA).forEach(c=>c.food.forEach(f=>{(EXTRA_MEALS[f.id]||[]).forEach(m=>{if(!f.meals.includes(m))f.meals.push(m)});f.nv=f.nv||NVTAG[f.id]||[]}));
const SKIPS=[["spiritual","Temples"],["art","Museums & art"],["markets","Markets"],["nature","Parks & views"],["experiences","Big experiences"],["nightlife","Evenings out"]];
const FOOD_STYLES=[["street","Street food"],["thali","Thalis"],["cafe","Cafes & sweet shops"],["fine","Fine dining"]];
const MOVES=[["walk","Mostly walking"],["auto","Auto & cabs"],["car","Own car"]];
const STARTS=[[420,"7 AM"],[480,"8 AM"],[540,"9 AM"],[600,"10 AM"]];
const ENDS=[[1080,"6 PM"],[1200,"8 PM"],[1350,"Late"]];
const inr=n=>"₹"+Math.round(n).toLocaleString("en-IN");
const r50=n=>Math.max(0,Math.round(n/50)*50);
function estimate(t){
  const o=t.opts,adults=o.adults||1,kids=o.kids||0,people=adults+kids;let tickets=0,food=0,ride=0;
  t.days.forEach(day=>{retime(t,day).forEach(r=>{
    if(r.it.k==="place")tickets+=r.target.fee||0;else food+=(r.target?(MEAL_COST[r.target.price]||300):300)*((MEALDEF[r.it.meal]||MEALDEF.lunch).cost);
    if(r.leg.km&&r.leg.mode!=="walk")ride+=r.leg.mode==="car"?r.leg.km*9:30+r.leg.km*16});
    food+=o.evenings?100:(o.breakfast||o.brunch?60:200)});
  const vehicles=Math.ceil(people/(o.move==="car"?5:3));const group=(tickets+food)*(adults+.6*kids)+ride*vehicles;const pp=group/people;
  return{low:r50(pp*.85),high:r50(pp*1.15),glow:r50(group*.85),ghigh:r50(group*1.15),people,tickets:r50(tickets),food:r50(food),travel:r50(ride*vehicles/people),perDay:r50(pp/t.days.length)};
}
function planCityRows(){
  const P=UI.plan,q=(P.q||"").trim().toLowerCase();
  if(!q){const c=DATA[P.city];return `<div class="pick-row" aria-pressed="true" style="cursor:default"><span class="stack-s" style="flex:1;min-width:0;gap:2px"><b>${esc(c.name)}</b><span class="small muted">${esc(c.state)} · ${c.places.length} places</span></span><span class="ck">${ic("check",14)}</span></div>`}
  const ready=Object.values(DATA).filter(c=>c.name.toLowerCase().includes(q)||c.state.toLowerCase().startsWith(q));
  const soon=SOON.filter(s=>s.toLowerCase().includes(q));
  return `<div class="suggest">${ready.map(c=>`<button class="sg" data-act="planCity" data-arg="${c.id}">${ic("pin",16)}<span><b>${esc(c.name)}</b><span class="small muted"> · ${esc(c.state)}</span></span></button>`).join("")}${soon.map(s=>`<div class="sg off">${ic("pin",16)}<span><b>${esc(s)}</b><span class="small muted"> · coming soon</span></span></div>`).join("")}${!ready.length&&!soon.length?`<div class="sg off">No city matches “${esc(P.q)}”</div>`:""}</div>`;
}
function mustRows(){
  const P=UI.plan,q=(P.mq||"").trim().toLowerCase();if(!q)return"";
  const m=DATA[P.city].places.filter(p=>!P.mustIds.includes(p.id)&&(p.name.toLowerCase().includes(q)||p.area.toLowerCase().includes(q)||CATS[p.cat].label.toLowerCase().includes(q))).slice(0,6);
  return `<div class="suggest">${m.map(p=>`<button class="sg" data-act="addMust" data-arg="${p.id}">${ph(pKey(P.city,p.id),p.cat,"sgthumb")}<span><b>${esc(p.name)}</b><span class="small muted"> · ${esc(p.area)}</span></span></button>`).join("")||`<div class="sg off">No place in ${esc(DATA[P.city].name)} matches “${esc(P.mq)}”</div>`}</div>`;
}
function planOpts(){const p=UI.plan;const o={...p};delete o.q;delete o.mq;o.interests=p.interests.length?[...p.interests]:[...S.profile.interests];return o}
function viewPlan(){
  const p=UI.plan;const c=DATA[p.city];const chip=(act,arg,on,l)=>`<button class="chip" aria-pressed="${on}" data-act="${act}" data-arg="${arg}">${l}</button>`;
  const step=(k,label,sub,min,max)=>`<div class="stepline"><span class="stack-s" style="gap:0"><b>${label}</b>${sub?`<span class="small muted">${sub}</span>`:""}</span><div class="stepper"><button class="round sm" aria-label="Fewer ${label.toLowerCase()}" data-act="planStep" data-arg="${k}:-1" ${p[k]<=min?"disabled":""}>−</button><output>${p[k]}</output><button class="round sm" aria-label="More ${label.toLowerCase()}" data-act="planStep" data-arg="${k}:1" ${p[k]>=max?"disabled":""}>${ic("plus",16)}</button></div></div>`;
  const open=UI.planOpen;
  const acc=(key,title,summary,body)=>`<section class="pf acc ${open===key?"open":""}"><button class="acc-h" aria-expanded="${open===key}" data-act="planOpen" data-arg="${key}"><span class="stack-s" style="gap:2px;flex:1;min-width:0"><span class="eyebrow">${title}</span>${open===key?"":`<span class="acc-s">${esc(summary)}</span>`}</span>${ic("chev",18)}</button>${open===key?`<div class="acc-b">${body}</div>`:""}</section>`;
  const meals=Object.keys(MEALDEF).filter(m=>p[m]).map(m=>MEALDEF[m].label);
  const dietL=(DIETS.find(d=>d[0]===p.diet)||[,""])[1];
  const plan=generate(planOpts());const est=estimate(plan);
  const tiers=[1,2,3].map(b=>b===p.budget?est:estimate(generate({...planOpts(),budget:b})));
  const g=GROUPS.find(x=>x[0]===p.group);
  return `${pageTop("New trip","trips")}
  <div class="stack-s"><h1 class="h-display">Create a trip</h1><p class="muted">Tap a section to change it. Every choice changes the plan.</p></div>
  <section class="pf"><span class="eyebrow">Where to</span>
    <label class="search" for="plan-q">${ic("search")}<input id="plan-q" data-field="plan.q" value="${esc(p.q||"")}" placeholder="Type a city name" autocomplete="off"></label>
    <div id="plan-cities">${planCityRows()}</div></section>
  ${acc("when","When",`${p.date?dayLabel({opts:{date:p.date}},0)+" · ":""}${p.days} day${p.days>1?"s":""} · ${p.evenings?"evenings only":`${fmt(p.startAt)} to ${p.endBy>=1350?"late":fmt(p.endBy)}`}`,`
    <label class="field plan-date" for="plan-date"><span class="sub-l">First day</span><input id="plan-date" type="date" data-field="plan.date" value="${esc(p.date)}"></label>
    <div class="plan-days"><span class="stack-s" style="gap:2px"><span class="sub-l">How many days</span><span class="small muted">Up to 5</span></span><div class="stepper"><button class="round sm" aria-label="Fewer days" data-act="planStep" data-arg="days:-1" ${p.days<=1?"disabled":""}>−</button><output aria-live="polite">${p.days}</output><button class="round sm" aria-label="More days" data-act="planStep" data-arg="days:1" ${p.days>=5?"disabled":""}>${ic("plus",16)}</button></div></div>
    <label class="toggle" for="plan-eve"><input type="checkbox" id="plan-eve" data-field="plan.evenings" ${p.evenings?"checked":""}><span><b>I'm only free in the evenings</b><span class="small muted" style="display:block">Days start at 5:30 PM.</span></span></label>
    ${p.evenings?"":`<div class="stack-s"><span class="sub-l">Start the day at</span><div class="chips">${STARTS.map(([m,l])=>chip("planSet",`startAt:${m}`,p.startAt===m,l)).join("")}</div></div>
    <div class="stack-s"><span class="sub-l">Be back by</span><div class="chips">${ENDS.map(([m,l])=>chip("planSet",`endBy:${m}`,p.endBy===m,l)).join("")}</div>${p.endBy<1230?`<span class="small muted">Dinner isn't planned when you're back this early.</span>`:""}</div>`}`)}
  ${acc("who","Who's going",`${g?g[1]:""} · ${p.adults} adult${p.adults>1?"s":""}${p.kids?`, ${p.kids} child${p.kids>1?"ren":""}`:""}`,`
    <div class="chips">${GROUPS.map(([k,l])=>chip("planGroup",k,p.group===k,l)).join("")}</div>${step("adults","Adults","",1,12)}${step("kids","Children","Under 12",0,8)}`)}
  ${acc("see","What you want to see",`${p.interests.length} interests${p.mustIds.length?` · ${p.mustIds.length} must-see${p.mustIds.length>1?"s":""}`:""}${p.skip.length?` · skipping ${p.skip.length}`:""}`,`
    <div class="stack-s"><span class="sub-l">This trip is about</span><div class="chips">${INTERESTS.map(([k,l])=>chip("planToggle",k,p.interests.includes(k),l)).join("")}</div></div>
    <div class="stack-s"><span class="sub-l">Must include</span>
      <label class="search sm" for="plan-mq">${ic("search",18)}<input id="plan-mq" data-field="plan.mq" value="${esc(p.mq||"")}" placeholder="Search a place in ${esc(c.name)}" autocomplete="off"></label>
      <div id="plan-must">${mustRows()}</div>
      ${p.mustIds.length?`<label class="toggle" for="plan-only"><input type="checkbox" id="plan-only" data-field="plan.only" ${p.only?"checked":""}><span><b>Only use these places</b><span class="small muted" style="display:block">Off: we add more places around them to fill your days.</span></span></label><div class="chips">${p.mustIds.map(id=>{const pl=findPlace(p.city,id);return pl?`<button class="chip" aria-pressed="true" data-act="planArr" data-arg="mustIds:${id}" aria-label="Remove ${esc(pl.name)}">${esc(pl.name)} ${ic("x",14)}</button>`:""}).join("")}</div>`:""}</div>
    <div class="stack-s"><span class="sub-l">Skip these</span><div class="chips">${SKIPS.map(([k,l])=>chip("planArr",`skip:${k}`,p.skip.includes(k),l)).join("")}</div></div>`)}
  ${acc("comfort","Pace and comfort",`${PACES[p.pace].label} · ${p.per} stops a day · ${(MOVES.find(m=>m[0]===p.move)||[,""])[1]}${p.easy?" · easy routes":""}${p.rest?` · ${dur(p.rest)} rest`:""}`,`
    <div class="seg">${Object.entries(PACES).map(([k,v])=>`<button aria-pressed="${p.pace===k}" data-act="planPace" data-arg="${k}">${v.label}</button>`).join("")}</div>
    ${step("per","Stops a day","Meals not counted",p.evenings?1:2,6)}
    <div class="stack-s"><span class="sub-l">Getting around</span><div class="seg">${MOVES.map(([k,l])=>`<button aria-pressed="${p.move===k}" data-act="planSet" data-arg="move:${k}">${l}</button>`).join("")}</div></div>
    <div class="stack-s"><span class="sub-l">Rest break after lunch</span><div class="seg">${[[0,"None"],[60,"1 hour"],[120,"2 hours"]].map(([m,l])=>`<button aria-pressed="${p.rest===m}" data-act="planSet" data-arg="rest:${m}">${l}</button>`).join("")}</div></div>
    <label class="toggle" for="plan-easy"><input type="checkbox" id="plan-easy" data-field="plan.easy" ${p.easy?"checked":""}><span><b>Avoid steep climbs and long stairs</b><span class="small muted" style="display:block">Leaves out hill forts and stepwells, unless they're must-sees.</span></span></label>`)}
  ${acc("food","Food",`${dietL}${p.diet==="nonveg"&&p.nv.length?` (${p.nv.join(", ")})`:""} · ${meals.join(", ")||"no meals"}`,`
    <div class="stack-s"><span class="sub-l">Food for this trip</span><div class="chips">${DIETS.map(([k,l])=>chip("planSet",`diet:${k}`,p.diet===k,l)).join("")}</div></div>
    ${p.diet==="nonveg"?`<div class="stack-s"><span class="sub-l">Non-veg you enjoy</span><div class="chips">${NVS.map(([k,l])=>chip("planArr",`nv:${k}`,p.nv.includes(k),l)).join("")}</div>${p.nv.includes("seafood")&&!DATA[p.city].food.some(f=>f.nv.includes("seafood"))?`<span class="small muted">${esc(c.name)} is inland, so the guide has no seafood spots yet. We'll favour your other picks.</span>`:""}</div>`:""}
    <div class="stack-s"><span class="sub-l">Plan these meals</span><div class="chips">${Object.keys(MEALDEF).map(m=>chip("planMeal",m,!!p[m],MEALDEF[m].label)).join("")}</div>${p.evenings?`<span class="small muted">Evenings-only plans include snacks and dinner.</span>`:""}</div>
    <div class="stack-s"><span class="sub-l">Food style</span><div class="chips">${FOOD_STYLES.map(([k,l])=>chip("planArr",`foodStyle:${k}`,p.foodStyle.includes(k),l)).join("")}</div></div>`)}
  ${acc("budget","Budget",`${BUDGETS[p.budget].name} · about ${inr(est.perDay)} a day`,`
    <p class="small muted">Costed from ${esc(c.name)}'s entry fees, restaurant prices and travel distances for this plan, per person.</p>
    <div class="stack" style="gap:8px">${[1,2,3].map(b=>choice("planSet",`budget:${b}`,p.budget===b,`${BUDGETS[b].label}  ${BUDGETS[b].name}`,`About ${inr(r50(tiers[b-1].low/p.days))}–${inr(r50(tiers[b-1].high/p.days))} a day in ${c.name}. ${BUDGETS[b].note}`)).join("")}</div>`)}
  <div class="est"><span class="eyebrow" style="color:var(--sage-ink)">Estimate for this plan</span><b class="h1" style="font-size:1.9rem">${inr(est.low)}–${inr(est.high)}</b><span class="small">per person for ${p.days} day${p.days>1?"s":""}${est.people>1?` · about ${inr(est.glow)}–${inr(est.ghigh)} for all ${est.people}`:""}</span>
    <div class="chips"><span class="tag t-coral">Tickets ${inr(est.tickets)}</span><span class="tag t-butter">Food ${inr(est.food)}</span><span class="tag t-blue">Local travel ${inr(est.travel)}</span></div>
    <span class="small muted">Not counting your stay or shopping.</span></div>
  <button class="btn block" data-act="makePlan">${ic("sparkle",18)} Create my trip</button>`;
}

/* ================= Featured feed: the same editorial picks for everyone ================= */
const FEATURED=[
 {id:"top-jaipur",type:"top",city:"jaipur",kicker:"Top 10",title:"The 10 places to see in Jaipur",desc:"Forts, palaces and bazaars, in the order most first-timers love them.",photo:"p-jaipur-amber"},
 {id:"plan-jaipur",type:"plan",city:"jaipur",days:2,kicker:"Ready-made itinerary",title:"Jaipur in 2 days",desc:"Amer's forts on day one, the old city and its bazaars on day two.",photo:"p-jaipur-jalmahal"},
 {id:"gems-ahmedabad",type:"gems",city:"ahmedabad",kicker:"Beyond the must-sees",title:"Ahmedabad's quieter corners",desc:"Stepwells without the crowds, a kite museum and Jain marble.",photo:"p-ahmedabad-dadaharir"},
 {id:"food-ahmedabad",type:"food",city:"ahmedabad",kicker:"Food guide",title:"Eat your way through Ahmedabad",desc:"Fafda-jalebi at breakfast, thalis at lunch, Manek Chowk after dark.",photo:"f-ahmedabad-manek"},
 {id:"top-ahmedabad",type:"top",city:"ahmedabad",kicker:"Top 10",title:"The 10 places to see in Ahmedabad",desc:"India's first World Heritage City, from Gandhi's ashram to Adalaj.",photo:"p-ahmedabad-adalaj"},
 {id:"food-jaipur",type:"food",city:"jaipur",kicker:"Food guide",title:"What to eat in Jaipur",desc:"Dal baati, pyaaz kachori and lassi in a clay cup.",photo:"d-jaipur-0"},
 {id:"plan-ahmedabad",type:"plan",city:"ahmedabad",days:3,kicker:"Ready-made itinerary",title:"3 days in Ahmedabad",desc:"A heritage walk, two stepwells and the riverfront at night.",photo:"p-ahmedabad-riverfront"},
 {id:"top-delhi",type:"top",city:"delhi",kicker:"Top 10",title:"The 10 places to see in Delhi",desc:"Mughal tombs, Old Delhi's bazaars and Lutyens' avenues.",photo:"p-delhi-humayun"},
 {id:"plan-mumbai",type:"plan",city:"mumbai",days:2,kicker:"Ready-made itinerary",title:"Mumbai in 2 days",desc:"South Mumbai's Gothic heart, Elephanta and sunset on Marine Drive.",photo:"p-mumbai-marine"},
 {id:"food-bengaluru",type:"food",city:"bengaluru",kicker:"Food guide",title:"Breakfast like Bengaluru",desc:"Benne dosa, rava idli and filter coffee at the old tiffin rooms.",photo:"d-bengaluru-0"},
 {id:"gems-chennai",type:"gems",city:"chennai",kicker:"Beyond the must-sees",title:"Chennai off the beaten path",desc:"A dance academy, a living museum and a quieter beach.",photo:"p-chennai-kalakshetra"},
 {id:"food-surat",type:"food",city:"surat",kicker:"Food guide",title:"Eat like a Surti",desc:"Locho for breakfast, ghari for dessert and tomato bhajia on Dumas beach.",photo:"d-surat-0"},
 {id:"top-vadodara",type:"top",city:"vadodara",kicker:"Top 10",title:"The 10 places to see in Vadodara",desc:"A maharaja's palace, Ravi Varma paintings and a UNESCO city nearby.",photo:"p-vadodara-laxmivilas"},
 {id:"gems-vadodara",type:"gems",city:"vadodara",kicker:"Beyond the must-sees",title:"Baroda's quieter corners",desc:"Stepwells, painted havelis and a furniture-making village.",photo:"p-vadodara-tambekar"},
 {id:"plan-surat",type:"plan",city:"surat",days:2,kicker:"Ready-made itinerary",title:"Surat in 2 days",desc:"The castle and old city on day one, Dumas beach and Rander on day two.",photo:"p-surat-castle"},
 {id:"gems-jaipur",type:"gems",city:"jaipur",kicker:"Beyond the must-sees",title:"Jaipur beyond the forts",desc:"A stepwell, a painted gate and a Correa arts centre.",photo:"p-jaipur-panna"}
];
const FEED_ORDER=(()=>{const a=FEATURED.map((_,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a})();
const FEAT_TONE={top:"coral",plan:"sage",gems:"butter",food:"peach"};
function artFor(k){const s=k.split("-");if(s[0]==="p"){const p=findPlace(s[1],s.slice(2).join("-"));return p?p.cat:"heritage"}if(s[0]==="d")return dishArt(s[2]);if(s[0]==="city")return "city-"+s[1];return "food"}
const rankVal=p=>p.must?2:p.gem?1:0;
function topPlaces(c){return DATA[c].places.slice().sort((a,b)=>rankVal(b)-rankVal(a)).slice(0,10)}
function gemPlaces(c){return DATA[c].places.filter(p=>!p.must).sort((a,b)=>(b.gem?1:0)-(a.gem?1:0)).slice(0,10)}
const TPL={};
function templateTrip(f){if(!TPL[f.id])TPL[f.id]=generate({city:f.city,days:f.days,date:"",group:"friends",interests:["heritage","food","markets","nature","art"],pace:"balanced",budget:2,evenings:false});return TPL[f.id]}
function featCard(f,big,h){return `<button class="feat ${big?"big":""} ph art-${artFor(f.photo)}" data-ph="${f.photo}" style="${phStyle(f.photo)}${h?`;height:${h}px`:""}" data-act="openColl" data-arg="${f.id}"><span class="in"><span class="tag t-${FEAT_TONE[f.type]}">${esc(f.kicker)}</span><span class="ft">${esc(f.title)}</span>${big?`<span class="fd">${esc(f.desc)}</span>`:""}<span class="fm">${ic("pin",13)} ${esc(DATA[f.city].name)}</span></span></button>`}
function homeFeatured(){
  const mine=myCities();const pool=mine.length?mine:Object.keys(DATA);
  const feats=FEATURED.filter(f=>pool.includes(f.city));
  const arts=pool.flatMap(c=>["x-do-"+c,"x-dish-"+c].map(id=>EXC.find(x=>x.id===id)).filter(Boolean).map(x=>({id:x.id,type:x.tag==="food"?"food":"top",city:x.id.split("-").pop(),kicker:x.kicker,title:x.title,desc:x.intro,photo:excPhoto(x)})));
  const all=[...feats,...arts];const order=mine.length?all:FEED_ORDER.map(i=>FEATURED[i]).filter(Boolean);
  return {list:mine.length?seeded(order,3):order,mine};
}
function feedHTML(){
  const {list}=homeFeatured();if(!list.length)return"";const first=list[0],rest=list.slice(1);const L=[],R=[];
  rest.forEach((f,i)=>{(i%2?R:L).push(featCard(f,false,[250,200,230,190,240,210][i%6]))});
  return `${featCard(first,true)}<div class="masonry"><div class="col">${L.join("")}</div><div class="col">${R.join("")}</div></div>`;
}

/* ================= My List, trips and reminders helpers ================= */
const myCities=()=>S.saved.filter(s=>s.kind==="c"&&DATA[s.city]).map(s=>s.city);
const inList=c=>myCities().includes(c);
function exCity(){if(UI.exCity&&DATA[UI.exCity])return[UI.exCity,"You picked this city"];
  const t=spotTrip();if(t)return[t.city,"Because you have a trip planned here"];
  if(S.recent[0]&&DATA[S.recent[0]])return[S.recent[0],"Based on your recent searches"];
  const m=myCities()[0];if(m)return[m,"From your list"];return["jaipur","A great first city"]}
const dayStart=t=>{if(!t.opts.date)return null;const d=new Date(t.opts.date+"T00:00:00");return isNaN(d)?null:d};
const today0=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
function spotTrip(){if(!S.trips.length)return null;const t0=today0();
  const dated=S.trips.filter(t=>{const d=dayStart(t);if(!d)return false;const end=new Date(d);end.setDate(d.getDate()+t.days.length-1);return end>=t0}).sort((a,b)=>dayStart(a)-dayStart(b));
  return dated[0]||S.trips[0]}
const clock=d=>fmt(d.getHours()*60+d.getMinutes());
function tripStatus(t){const d=dayStart(t);const stops=t.days.reduce((a,x)=>a+x.items.filter(i=>i.k==="place").length,0);
  if(!d)return `${stops} stops planned · add a start date to get reminders`;
  const diff=Math.round((d-today0())/864e5);
  if(diff>0)return `Starts ${dayLabel(t,0)} · in ${diff} day${diff>1?"s":""}`;
  const k=-diff;if(k<t.days.length){const now=new Date();const m=now.getHours()*60+now.getMinutes();const nx=retime(t,t.days[k]).find(r=>r.start>=m&&r.target);
    return `Day ${pad2(k+1)} is today${nx?` · next: ${nx.target.name} at ${fmt(nx.start)}`:" · that's everything for today"}`}
  return "This trip is over"}
function allReminders(){if(!S.settings.remind)return[];const lead=S.settings.lead,out=[];
  S.trips.forEach(t=>{const d0=dayStart(t);if(!d0)return;t.days.forEach((day,i)=>{retime(t,day).forEach(r=>{if(!r.target)return;
    const start=new Date(d0);start.setDate(d0.getDate()+i);start.setHours(0,r.start,0,0);const at=new Date(start.getTime()-lead*60000);
    out.push({at,start,t,i,title:r.it.k==="meal"?`${MEALDEF[r.it.meal].label} at ${r.target.name}`:r.target.name,
      note:r.leg.mode?`${r.leg.mode==="walk"?"Walk":r.leg.mode==="car"?"Drive":"Auto or cab"}, about ${r.leg.min} min from your last stop`:"First stop of the day"})})})});
  return out.sort((a,b)=>a.at-b.at)}
function dueSoon(){const now=Date.now();return allReminders().filter(r=>r.start.getTime()>=now&&r.at.getTime()<=now+864e5).length}


/* ================= Search across cities, places, dishes and restaurants ================= */
function searchItems(q,scope){
  q=q.trim().toLowerCase();if(!q)return[];const out=[];const m=(...xs)=>xs.some(x=>String(x||"").toLowerCase().includes(q));
  Object.values(DATA).forEach(c=>{
    if((scope==="all"||scope==="cities")&&m(c.name,c.state,c.tag))out.push({k:"city",c});
    if(scope==="all"||scope==="places")c.places.forEach(p=>{if(m(p.name,p.area,p.desc,CATS[p.cat].label))out.push({k:"place",c,p})});
    if(scope==="all"||scope==="food"){c.dishes.forEach((d,i)=>{if(m(d.name,d.desc,d.where))out.push({k:"dish",c,d,i})});c.food.forEach(f=>{if(m(f.name,f.dish,f.area,f.type))out.push({k:"food",c,f})})}
  });
  SOON.forEach(n=>{if((scope==="all"||scope==="cities")&&m(n))out.push({k:"soon",n})});
  return out;
}
function searchHTML(){
  const items=searchItems(UI.q,UI.scope);
  if(!items.length)return `<div class="empty">${EMPTY_ART}<p class="h2">Nothing for “${esc(UI.q)}” yet</p><p class="muted small">Try a dish like kachori, a place like stepwell, or a city name.</p></div>`;
  const label={city:"Cities",soon:"Coming soon",place:"Places",dish:"Dishes",food:"Places to eat"};const groups={};
  items.forEach(it=>{(groups[it.k]=groups[it.k]||[]).push(it)});
  return ["city","place","dish","food","soon"].filter(k=>groups[k]).map(k=>`<section class="stack-s"><span class="eyebrow">${label[k]} · ${groups[k].length}</span><div class="rows">${groups[k].slice(0,8).map(it=>{
    if(it.k==="city")return `<div class="row" role="button" tabindex="0" data-act="openCity" data-arg="${it.c.id}">${ph(cKey(it.c.id),"city-"+it.c.id,"thumb")}<div class="row-main"><div class="row-title" style="font:400 1.3rem var(--serif)">${esc(it.c.name)}</div><div class="row-meta">${esc(it.c.state)} · ${esc(it.c.tag)}</div></div>${ic("arrow",18)}</div>`;
    if(it.k==="soon")return `<div class="row" style="cursor:default"><div class="thumb" style="background:var(--surface-2);display:grid;place-items:center;color:var(--muted)">${ic("pin",22)}</div><div class="row-main"><div class="row-title">${esc(it.n)}</div><div class="row-meta">Guide coming soon</div></div></div>`;
    if(it.k==="place")return placeRow(it.c.id,it.p,"",true);
    if(it.k==="food")return foodRow(it.c.id,it.f,true);
    return `<div class="row" role="button" tabindex="0" data-act="openDish" data-arg="${it.c.id}:${it.i}">${ph(dKey(it.c.id,it.i),dishArt(it.i),"thumb")}<div class="row-main"><div class="row-title">${dishMark(it.d)} ${esc(it.d.name)}</div><div class="row-meta">${esc(it.c.name)} · ${esc(it.d.desc)}</div></div>${saveBtn(it.c.id,"d",String(it.i))}</div>`;
  }).join("")}</div></section>`).join("");
}

/* ================= Views ================= */
function viewOnboard(){
  const st=UI.ob.step,d=UI.ob.d;
  const dots=`<div class="dots" aria-label="Step ${st} of 3">${[1,2,3].map(i=>`<span class="dot ${i<=st?"on":""}"></span>`).join("")}</div>`;
  const nav=(next="Next")=>`<div class="btn-row"><button class="btn soft" data-act="obBack">Back</button><button class="btn" data-act="obNext">${next}</button></div><button class="link" data-act="obSkip" style="align-self:center">Skip the rest, use defaults</button>`;
  if(st===0)return `
    <div class="ob-hero ph art-city-jaipur" data-ph="${cKey("jaipur")}" style="${phStyle(cKey("jaipur"))}"><span class="eyebrow" style="color:rgba(255,255,255,.85)">Your city companion</span><div class="wordmark">Musa<i>fir</i></div><p style="max-width:30ch;opacity:.95">Day plans, food and local phrases for Indian cities, shaped around how you travel.</p></div>
    <label class="field" for="ob-name"><span class="eyebrow">What should we call you?</span><input id="ob-name" data-field="ob.name" value="${esc(d.name)}" placeholder="Your first name" autocomplete="given-name"></label>
    <p class="small muted">Three quick questions. You can skip any of them and change them later. Everything stays on this phone, and you never need an account.</p>
    <button class="btn block" data-act="obNext">Let's go ${ic("arrow",18)}</button>
    <button class="link" data-act="obSkip" style="align-self:center">Skip setup, use defaults</button>`;
  if(st===1)return `${dots}<div class="stack-s"><span class="eyebrow">Food</span><h1 class="h1">How do you eat?</h1></div>
    <div class="stack">${DIETS.map(([k,l,s])=>choice("obSet",`diet:${k}`,d.diet===k,l,s)).join("")}</div>
    <div class="stack-s"><span class="eyebrow">Spice</span><div class="seg">${[["mild","Mild"],["medium","Medium"],["hot","Bring it on"]].map(([k,l])=>`<button aria-pressed="${d.spice===k}" data-act="obSet" data-arg="spice:${k}">${l}</button>`).join("")}</div></div>${nav()}`;
  if(st===2)return `${dots}<div class="stack-s"><span class="eyebrow">Trip style</span><h1 class="h1">How do you like to travel?</h1></div>
    <div class="stack-s"><span class="eyebrow">Budget</span><div class="stack">${[1,2,3].map(b=>choice("obSet",`budget:${b}`,d.budget===b,BUDGETS[b].label,BUDGETS[b].sub)).join("")}</div></div>
    <div class="stack-s"><span class="eyebrow">Pace</span><div class="stack">${Object.entries(PACES).map(([k,v])=>choice("obSet",`pace:${k}`,d.pace===k,v.label,v.sub)).join("")}</div></div>${nav()}`;
  return `${dots}<div class="stack-s"><span class="eyebrow">Interests</span><h1 class="h1">What pulls you to a city?</h1><p class="muted small">Pick as many as you like.</p></div>
    <div class="chips">${INTERESTS.map(([k,l])=>`<button class="chip" aria-pressed="${d.interests.includes(k)}" data-act="obToggle" data-arg="${k}">${l}</button>`).join("")}</div>${nav("Start exploring")}`;
}
function choice(act,arg,on,title,sub){return `<button class="choice" aria-pressed="${on}" data-act="${act}" data-arg="${arg}"><span><b>${esc(title)}</b>${sub?`<span class="sub">${esc(sub)}</span>`:""}</span><span class="ck">${on?ic("check",14):""}</span></button>`}

const SHORTCUTS=[["all","Places","pin","blue"],["food","Food","utensils","butter"],["art","Culture","palette","lav"],["nature","Nature","leaf","sage"],["markets","Shopping","bag","coral"],["experiences","Experiences","ticket","blue"],["heritage","Historic","landmark","peach"],["gems","Hidden gems","sparkle","butter"]];

/* India overview map (Home). Outline: @svg-maps/india (CC BY 4.0), Mercator; x=(lng-68.18)*20.93 */
const INDIA_D="M537 685l1 1l0 3l1 2l0 1l-1 1l0 1l0 1l-1 -1l0 2l-1 -1l1 -1l-1 0l0 -1l-1 -1l0 -1l-1 -1l-1 0l0 -2l1 0l-1 0l1 -1l1 0l0 -1l1 0l1 -1zM534 681l1 2l-2 2l-1 -1l1 -1l1 -1l0 -1zM527 669l1 0l0 1l1 1l0 1l-1 -1l-1 1l0 -1l-1 0l0 -2l1 0zM531 669l1 1l0 1l-2 -1l1 -1zM532 667l0 2l-1 -2zM530 664l1 1l-1 1l1 2l0 1l0 -1l-1 1l0 -1l1 0l-1 0l0 -1l-1 0l0 -1l1 -2zM524 664l0 1l0 -1zM522 662l0 2l2 1l-2 0l-1 -1l0 -2l1 0zM520 659l1 1l-1 0l0 -1zM532 657l1 2l-1 1l0 -3zM515 643l1 1l0 1l-1 1l-1 0l0 -2l1 0l0 -1zM509 608l1 1l0 1l1 0l0 3l-1 1l0 1l-1 1l-1 -1l-1 1l0 -2l-1 -1l0 -3l1 1l1 -2l1 -1zM512 595l1 1l-1 1l1 0l-2 1l0 -1l1 0l-1 -1l1 -1zM511 594l0 -1l0 1zM503 593l1 0l0 1l-1 0l0 -1zM510 593l0 1l0 -1zM520 588l1 0l-1 0zM519 584l1 0l1 2l-1 1l-1 -2l-1 -1l1 -1zM519 582l0 1l0 -1zM520 581l0 2l0 -1l-1 -1l1 1l0 -1zM521 580l0 1l0 1l-1 -1l1 -1zM513 579l0 2l1 0l0 2l1 0l-1 1l0 -1l1 1l-1 1l0 2l0 -1l1 0l-1 5l-1 0l-1 1l1 0l1 0l0 -1l-1 4l-1 -1l0 -1l-1 1l0 -2l1 0l-1 0l0 -2l-1 1l0 -3l-1 0l1 -3l1 2l1 -5l1 -3zM514 580zM517 579l1 0l-1 0zM521 579l1 0l0 1l-1 -1zM518 578l0 1l-1 -1l1 0zM515 578l1 0l1 0l0 1l-1 0l1 1l-1 0l0 1l-1 0l1 1l-1 1l-1 -1l1 -3l-1 0l0 -1l1 0zM537 577l1 1l0 1l-1 0l-1 -1l1 -1zM519 575l-1 2l0 -2zM513 566l1 3l-1 -2l0 -1zM517 565l1 2l0 1l1 1l0 1l0 4l-1 0l1 0l-1 1l0 1l-2 -1l1 2l-1 1l-1 -1l-1 1l-1 -1l0 -6l1 -1l0 -1l0 -2l1 -2l1 0l1 0zM513 563l1 0l0 2l-1 1l0 1l-1 0l0 -1l1 -2l0 -1zM520 563l-1 1l-1 0l1 -1l1 0zM520 550l0 1l0 2l0 1l1 0l0 1l0 1l-1 -1l-1 1l0 -1l-1 0l2 1l0 1l1 0l-1 2l0 2l0 1l-1 0l0 1l-1 -2l-1 1l1 1l0 1l-1 -1l-1 1l1 1l-1 0l-1 0l0 -2l1 0l-1 -1l0 -1l1 0l-1 -1l1 0l-1 0l1 -2l0 -1l0 -1l0 -1l1 -1l-1 0l1 0l0 -1l1 -1l0 -1l1 0l0 -1l1 1l0 -1zM520 548l0 1l-1 0l1 -1zM533 522l-1 1l0 -1l1 0zM296 482l0 3l-1 -1l1 -2zM295 482l-1 0l1 1l0 1l1 1l-8 4l-5 2l-3 -1l-4 0l-2 2l-3 5l-3 5l0 1l0 1l-3 0l-1 -1l0 -1l-2 -2l-3 1l-3 1l-2 1l-1 2l-1 4l-3 4l-1 5l2 7l1 4l-1 10l2 6l0 4l2 4l-3 -5l-1 2l0 -1l-2 1l3 2l1 0l2 2l-1 0l-1 -1l-2 -1l-1 -1l-2 0l1 1l-1 1l0 1l-1 2l-2 0l-1 1l-2 0l2 1l-1 1l-1 -1l-1 -1l-1 1l-1 -2l-3 0l-1 0l1 1l0 1l-1 1l-1 2l-1 -1l-1 1l-1 2l-2 -1l-2 -1l-1 0l0 1l-1 -1l-3 1l-1 1l-2 0l1 2l-1 3l-1 0l0 2l-1 -1l-1 1l-2 1l-1 -1l-1 -1l-2 1l1 -1l0 -3l2 0l1 -2l0 1l2 0l-1 -2l1 -1l1 0l0 -1l1 -2l1 -2l-1 -1l-1 1l-1 -1l-1 0l-1 0l1 -6l-4 0l-1 1l0 -1l0 -1l-2 0l0 -1l1 -1l0 -1l0 -1l-2 -1l-1 0l0 1l-1 -1l1 -2l-1 1l-1 0l-1 0l0 1l-1 1l-2 1l0 1l-1 0l-2 0l-1 0l0 1l-1 0l0 -2l-1 -1l-1 0l-1 0l-1 0l-1 -1l-1 0l0 -1l0 1l0 3l-2 -1l0 1l-1 -1l-1 1l0 -2l1 -1l-2 -3l1 -1l-1 -2l-1 0l1 -1l2 1l0 1l0 1l2 0l1 1l3 0l1 1l0 1l1 1l0 -1l1 -1l-1 -1l-2 0l2 -2l-1 0l0 -1l3 0l0 -3l-1 0l-1 -1l0 3l-1 -1l-2 -1l0 -1l-1 1l-1 -1l-1 1l0 2l-1 -1l-3 0l0 -1l-1 -1l1 -2l1 -1l-2 0l-1 -1l-2 -2l1 -3l0 -1l1 0l1 -4l-2 0l0 -1l0 -1l2 1l2 0l1 0l1 1l2 -3l0 -2l-1 0l1 -1l-1 -1l-1 0l-1 -3l-1 -1l1 0l0 -3l1 -1l1 1l-2 -2l1 -2l0 -2l2 -1l2 0l5 1l2 0l1 1l1 -1l2 1l2 -1l2 1l1 -1l1 1l1 1l1 -1l0 -1l1 -1l1 -2l1 0l2 -1l3 1l1 -1l2 1l2 0l1 -1l0 -2l1 1l0 -1l3 -2l3 1l1 0l0 -6l1 -1l3 -1l2 -1l3 -1l3 -1l0 1l1 0l1 1l1 0l2 -2l1 -2l-1 -1l0 -1l0 -1l2 -1l1 -1l2 1l1 1l0 2l1 1l1 -1l1 1l2 1l1 0l-1 -1l1 -1l0 -1l-2 -1l-3 0l0 -1l0 -1l1 0l1 0l1 -1l1 -1l2 1l1 1l3 0l1 -2l0 -1l2 0l1 -1l3 0l0 -2l2 0l1 -2l1 1l3 -2l0 -2l1 -3l5 -3l-1 -2l1 -1l3 -1l2 -1l3 0l1 1l1 -1l1 0l0 -2l0 -1l0 -2l1 -1l-1 0l1 -1l0 -1l2 -3l1 1l0 1l2 2l-1 1l1 2l1 -1l2 -1l1 -2l1 0l1 1l2 0l1 -1l-1 -1l2 -2l-1 0l0 -1l-1 -1l3 -3l1 1l2 -1l2 -1l-1 -2l-1 -2l1 0l2 0l1 1l-1 -1l1 -2l1 1l1 -1l0 1l1 -1l0 -2l2 4l1 2l0 -2l1 0l1 4l2 0l2 0l1 2l1 -1l4 0l0 -2l1 0l1 -1l0 -1l0 -1l1 0l0 -1l2 -1l0 2l1 -1l1 -1l-2 -1l2 0l1 0l0 1l1 0l-4 5l0 1l-2 2l-3 4l-4 4l-9 5l-3 3l-1 1l-2 2l-2 3l-2 3l-13 6l-5 4l-2 2l0 2l0 1l1 1l0 3l-1 0zM586 193l0 1l1 2l3 -1l0 1l-1 2l-1 0l-2 2l-1 0l0 1l1 1l-1 1l1 1l1 -1l2 -2l2 0l2 -1l-1 2l1 1l0 2l2 2l0 2l-3 0l1 2l-2 1l-1 0l-1 1l1 1l-2 2l1 1l1 -1l1 2l1 -2l2 -1l2 0l2 1l0 1l2 0l1 0l1 1l1 0l2 -1l2 2l2 0l3 2l-2 1l0 1l0 1l1 0l1 1l-1 1l0 2l-1 0l0 -1l-1 1l-4 3l-1 1l-1 2l-2 1l1 2l-1 2l6 7l-1 1l-1 0l-2 -1l-2 -1l0 -1l-1 -1l-1 -2l-2 -1l-2 1l-2 2l-1 -1l-5 1l-4 2l-2 3l-1 1l-2 0l-1 3l-2 0l-1 2l-2 -1l-2 3l-2 2l-2 -1l0 -1l0 -2l0 -1l0 -1l-1 -4l1 1l3 -2l2 -1l0 -2l1 -1l2 1l4 -1l2 0l3 -2l-1 -2l-2 0l0 1l-1 -1l1 -2l0 -1l-1 -1l-1 0l0 -1l-1 -2l2 -2l2 -2l1 -1l-3 -1l-5 1l-2 2l-3 1l-1 -1l-6 2l-4 1l0 1l-2 1l-1 0l-5 2l-1 -1l-1 1l-1 -1l-1 -1l-1 1l1 1l-2 2l-2 3l-3 1l-3 4l1 2l-1 0l-2 2l-4 1l-3 -1l-7 1l-2 -1l-1 -1l-5 0l0 1l-1 0l-3 0l-1 1l-3 1l-3 0l0 -3l-2 -1l0 -2l1 -2l-1 -1l2 0l-1 -1l0 -2l-1 -2l-2 1l-1 -1l-3 0l-1 0l-1 0l-2 -2l0 -2l2 -1l0 -2l-1 -1l-1 -1l2 0l1 1l3 0l1 2l1 1l1 -2l2 1l3 -3l2 2l1 0l1 -1l1 0l1 0l1 0l1 -1l2 -1l1 -2l-2 -2l1 -1l2 -2l1 1l1 -1l2 -1l1 0l4 -2l0 -2l-1 -1l2 -1l1 -2l0 -1l3 -1l2 0l1 0l3 -1l1 1l1 -1l2 1l1 -3l0 -1l4 -3l1 -3l1 -2l2 0l0 -1l1 -1l3 0l2 -2l1 1l2 1l0 2l2 -1l3 2l-1 -1l2 0l4 1l0 2l3 0l1 -1l1 -1l1 0l0 -2l1 -1l4 -3l2 0l1 0l3 -2l2 2zM454 283l0 2l0 -2zM501 252l3 0l2 -1l2 -1l3 0l1 0l0 -1l5 0l1 1l2 1l7 -1l3 1l4 -1l2 -2l1 0l0 -1l2 -5l3 -1l2 -3l2 -1l-1 -2l1 -1l0 1l2 1l1 -1l1 1l5 -2l1 0l1 -1l1 -1l4 -1l6 -2l1 1l3 -1l2 -2l5 -1l3 1l-1 1l-2 2l-1 2l0 1l0 2l1 0l1 1l0 1l-1 2l1 1l0 -1l2 0l1 2l-3 2l-2 0l-4 1l-2 -1l-1 1l0 2l-2 1l-3 2l-1 -1l-1 2l-2 1l-2 0l-1 0l-2 3l-2 2l-1 0l-2 1l-2 0l-1 2l0 1l-1 1l-1 1l-1 -2l-2 2l0 3l-1 0l-3 4l0 2l-1 2l1 2l-1 1l-1 0l-1 0l-1 1l0 -2l0 -1l-2 1l0 1l-3 2l-1 3l-2 0l-2 2l2 2l1 1l0 1l0 1l0 1l-1 1l-2 4l0 1l-1 1l0 1l-1 2l0 1l-1 1l-1 -1l0 2l-1 1l1 1l-1 1l-1 3l0 2l-2 0l-1 0l-1 0l-1 -3l-2 4l-1 1l-1 1l-1 1l0 1l-1 0l-1 1l-1 -3l-2 0l-2 0l1 -3l-1 -1l1 -5l1 -2l-1 -4l1 0l2 2l1 -1l1 -1l0 -1l-2 0l0 -2l2 -1l1 0l-1 -1l3 0l0 -1l3 -1l0 -1l0 -2l-1 -1l-1 -1l-2 0l0 -1l1 -1l0 -2l-1 1l-1 -1l-1 0l-1 -2l0 -1l-1 0l-2 0l-2 0l-1 2l0 -4l0 -1l1 -1l-1 0l3 -4l-1 0l-2 0l-1 1l-1 0l-2 0l-1 1l-1 -1l-1 -2l-2 2l0 2l-1 1l-2 -1l1 -2l-1 0l-2 3l0 1l1 -1l-2 2l-2 0l-2 2l-1 0l-1 -1l1 -2l-3 1l-1 0l0 -2l-1 1l-1 -2l0 1l-1 -1l-1 0l-1 1l-1 -1l-1 0l-1 1l-1 -1l-2 1l1 -1l-1 -1l-1 0l-1 0l-2 0l-3 1l-1 0l-2 2l-2 1l1 1l-2 1l3 3l-3 1l0 -1l-1 -3l0 -1l0 -1l1 -3l-1 0l0 -2l-1 -1l0 -1l-1 -1l-1 -1l1 0l-1 -1l2 -1l0 -1l2 -1l0 -2l0 -3l0 -1l0 -2l2 0l4 -1l1 0l0 -2l2 0l1 -1l1 0l3 2l4 1l7 0l1 -1l3 0l2 1l1 -2l2 1l3 0l1 0l2 -1l2 -2l2 2l1 0l1 0zM334 237l0 1l1 0l1 1l1 1l7 1l2 3l-1 3l0 1l2 1l1 0l2 1l1 0l2 2l-1 1l4 0l0 1l0 1l3 1l2 -2l4 -2l2 2l0 4l2 1l1 1l2 -1l2 -2l2 1l1 0l1 0l2 0l4 2l1 1l3 2l1 -1l1 1l2 -1l0 -1l2 -1l1 -1l1 3l1 1l2 0l1 1l2 -1l2 0l3 1l1 0l0 -1l1 0l1 -1l2 1l0 -2l1 2l2 1l2 -1l0 -3l1 1l2 -1l-1 1l1 1l0 1l0 1l1 1l-2 1l-1 1l-2 2l-1 1l-1 -1l0 2l-1 0l-2 1l0 2l0 2l2 0l0 2l1 1l2 1l0 1l-1 1l1 2l-1 1l-1 -1l-1 0l-1 1l-1 1l-1 1l2 3l-1 1l-2 -1l-1 -1l-1 0l-1 -1l-1 2l-1 -1l0 2l-2 0l-1 0l-1 3l-1 0l-2 2l0 3l-1 0l-1 1l0 5l-3 -1l0 2l0 1l-1 -1l-1 0l-1 -1l-1 1l-1 0l-1 -1l-2 2l-1 0l0 2l-1 2l-2 -2l-1 0l0 -2l0 -1l-1 0l-1 -1l-1 0l0 -2l-1 -1l-1 -1l-2 1l-2 -1l-2 0l-1 -1l0 3l-1 0l0 3l-2 -1l-1 1l0 1l-1 -1l-4 1l-3 2l-1 1l0 -1l-2 1l-1 1l-1 0l-1 -2l-1 -2l-3 2l0 1l-2 0l-1 1l-1 2l0 -2l-2 -1l-1 -1l-1 -1l0 -2l-1 1l-1 -1l0 1l-1 0l-1 1l-1 -3l-1 -1l-1 3l-2 0l-3 1l-4 -1l0 -2l0 -1l-1 -1l0 -1l-2 -1l0 -1l0 -1l-1 -3l1 -3l-1 -1l1 -1l1 -1l2 -1l2 -1l1 0l1 -1l1 0l1 0l1 -1l-1 -1l2 -2l4 -2l-1 -1l2 -1l1 1l2 1l1 -2l1 1l1 0l1 0l1 -1l1 1l0 -1l1 0l0 -1l-1 -1l-1 -1l-2 -1l0 -1l-2 0l-1 0l-2 -1l0 -1l-2 -1l-2 -2l0 -2l2 1l0 -1l1 0l1 -2l0 -1l-2 0l-2 -2l-2 0l0 -1l1 0l2 -1l1 -1l4 0l3 -1l-1 -1l-1 0l-1 -2l-1 1l0 -2l0 -1l-1 0l-1 0l-1 -1l-1 0l0 -1l0 -3l-1 0l0 -1l-1 0l1 -2l-1 -1l-1 -1l0 -1l-1 0l1 -2l-1 -1l2 0l2 0l1 -1zM181 161l-2 0l-1 -2l1 -1l1 1l1 2zM317 317l2 0l0 1l2 1l0 3l4 1l0 2l0 1l1 2l4 1l0 -1l1 0l1 2l-2 2l0 1l1 1l1 0l1 1l-1 4l2 1l0 3l1 -2l1 2l1 -1l2 1l0 2l-2 2l-1 1l0 2l-2 0l-1 0l-2 2l0 1l1 1l-1 2l-3 1l-2 2l-1 0l-1 1l-2 2l1 1l-2 0l0 3l2 1l-1 1l-1 1l-1 0l0 1l0 1l-1 1l1 1l-1 0l-1 0l-1 3l0 1l1 1l1 1l-3 0l-1 1l0 1l-1 3l-1 1l-2 0l-2 -2l-1 1l-2 0l-1 0l-3 0l1 1l-1 1l-1 3l-2 0l0 2l-1 -1l-2 0l0 3l1 3l-1 1l1 1l0 2l1 0l-1 2l1 1l0 2l-1 1l0 2l5 2l2 0l0 2l0 1l-1 1l-2 1l0 -1l1 -1l-4 -1l-1 0l-1 1l-2 -3l-1 0l-3 -1l-2 -2l-2 2l0 2l2 2l1 1l1 0l0 2l0 4l0 1l1 0l1 1l1 1l0 1l0 1l-1 1l1 2l0 1l0 2l1 1l0 2l-1 0l0 3l-1 0l-1 1l-3 1l0 1l-1 0l1 1l-1 1l-1 1l-2 2l0 1l-2 1l-1 0l-2 1l0 2l0 2l-1 1l0 2l-1 2l-1 1l-2 0l-2 -1l-2 2l-3 -7l1 -2l-3 1l0 -1l-1 0l-1 0l1 -2l-1 -1l-1 -1l0 -1l-1 -1l0 -1l-4 -3l-3 1l-1 -3l-1 -1l3 -1l-2 -3l0 -1l1 -2l0 -1l1 -1l1 -2l1 -2l2 -1l1 2l1 0l1 1l1 0l2 -2l-1 -2l2 0l0 -2l-1 -1l-2 0l-1 -1l-1 0l0 -1l-2 -2l-2 -1l0 1l-1 -1l2 -1l-2 -1l1 -1l2 -1l0 -2l-1 -1l-2 -1l0 -1l-1 -1l3 0l1 -1l1 -1l0 -1l0 -5l-1 0l-1 1l-1 -1l1 -1l1 -1l0 -1l0 -4l-2 0l-1 -2l0 -2l1 -2l4 -1l0 -1l2 -4l-1 -3l0 -3l1 -1l1 0l1 -1l0 -3l1 -4l1 1l1 0l1 -3l1 -1l1 -1l0 -3l1 -1l1 1l1 -2l1 0l1 0l1 2l0 -1l1 0l1 -2l2 1l1 -1l0 -2l1 0l1 0l0 -2l1 -1l-1 -1l2 -1l2 -2l-1 -2l1 -1l2 0l1 -1l1 1l0 -1l0 -2l1 -1l-1 -2l-1 -1l-1 0l0 -1l-3 -2l-1 0l-1 0l-1 -1l-1 1l-2 1l0 -2l-1 0l1 -2l2 -1l-1 -2l-1 -1l0 -2l1 0l1 1l2 1l1 0l1 -1l2 0l1 1l3 0l1 1l2 0l3 -1l1 1l1 -1l2 -1l0 -1l2 0l1 -1l3 2l3 0l2 -1l1 -2l1 0l0 -2l1 0zM105 407l0 1l-1 0l-2 -1l-1 0l-1 0l0 -2l-1 -2l1 1l1 -1l2 -1l1 1l-1 1l-1 2l2 0l1 -1l0 2zM52 393l0 -2l1 -4l1 1l2 0l1 0l0 2l-2 1l2 0l-1 1l1 2l-2 0l-3 -1zM188 205l1 1l0 1l1 2l1 1l1 1l-1 1l1 2l-2 0l0 2l-2 0l-1 -1l0 -1l-1 -1l-1 0l-3 1l-1 -1l0 -1l1 -1l1 -1l1 -1l-1 -3l2 0l1 -1l1 0l1 0zM115 504l3 0l1 -2l0 1l2 0l0 3l1 0l2 -1l2 0l1 0l0 1l0 1l1 1l-1 1l1 1l1 2l0 1l-2 1l1 1l0 1l0 2l0 1l-1 1l-1 1l-1 0l-1 1l-1 -1l-2 -3l-1 0l1 -2l-1 -4l-1 0l-2 -1l2 0l0 -1l-2 0l0 -1l-1 -3l-1 -2zM30 354l1 1l-2 0l1 -1zM20 354l-1 1l1 -1zM38 351l-1 1l1 -1zM8 335l1 0l-1 1l0 -1zM8 333l1 2l-1 -1zM6 331l0 2l0 -1l-1 0l1 -1zM6 328l-1 2l0 -1l1 -1zM6 328l-1 1l1 -1zM4 324l0 3l-1 2l-1 -1l-1 1l-1 -1l2 -1l1 -1l1 -2zM3 324l0 1l-1 1l0 -2zM6 323l1 2l-2 0l0 -1l1 -1zM4 322l1 2l-1 -1l0 -1zM5 321l0 1l-1 0l-1 1l2 -2zM7 321l1 0l-1 1l-1 0l1 -1zM6 319l1 2l-2 2l1 -2l-1 -1zM5 319l0 2l-2 0l0 2l-1 1l0 2l-2 -1l1 -1l0 -1l1 -2l1 0l1 -1l1 -1zM61 303l4 2l1 -1l1 1l2 -1l3 0l1 1l3 -1l0 1l1 0l0 -1l2 1l2 -2l1 1l1 1l2 0l1 0l-1 1l1 1l1 -1l1 2l1 0l1 2l0 -1l1 -1l1 0l2 1l1 2l3 0l1 1l2 -1l0 -3l2 0l0 1l0 1l1 1l1 0l0 1l-3 3l1 1l2 1l0 1l1 1l1 0l1 -2l1 -1l0 2l0 1l1 2l-2 1l0 2l2 0l1 2l1 2l1 -1l2 1l-1 2l1 1l-1 1l2 0l0 1l1 -1l1 0l1 2l2 0l1 0l1 1l1 0l1 1l-1 2l2 1l0 -1l2 1l0 2l1 1l0 2l1 0l1 0l1 1l-2 3l0 2l-3 0l-2 3l-2 -1l-1 1l1 1l1 1l1 -1l1 0l0 1l2 1l-2 1l-1 0l-1 -1l-1 2l1 1l0 1l0 3l1 0l-1 1l1 1l-7 4l2 3l-1 1l-2 0l1 1l1 2l4 -1l3 0l1 0l1 0l1 1l-2 1l-3 0l-1 -1l0 2l-2 0l0 3l-2 0l-1 0l0 2l-2 1l-1 0l-1 0l0 -1l1 2l2 0l-1 1l1 1l3 1l-1 1l2 2l0 2l-2 0l0 1l-1 2l-2 1l-1 0l-1 0l-1 -2l-1 0l-1 0l0 -1l-1 1l-1 0l1 1l1 2l-1 2l-1 1l1 1l0 3l-1 0l-2 0l0 1l-2 1l1 -1l-2 -1l-1 1l-1 -1l2 -2l-1 0l0 -1l-1 0l-1 1l-1 0l0 2l-2 0l-1 1l-2 1l1 -4l1 -2l1 -3l1 -1l-3 -7l0 -1l-1 -3l1 0l-1 0l0 -2l-1 0l0 1l-1 -3l-1 -1l1 -2l1 -2l-1 1l1 -2l-1 0l-1 -1l1 -2l2 0l1 0l1 -1l-1 0l-1 0l-4 0l-1 -1l1 0l1 -2l-1 -1l-1 -2l1 -5l1 -1l1 0l3 1l1 -2l1 1l1 -2l-1 1l-1 -1l-1 2l-2 -1l-1 -1l-2 1l-1 1l0 -1l-1 -1l-1 0l0 -1l0 -1l0 2l1 2l-2 -1l0 1l1 1l-1 1l-1 4l-1 -2l1 -1l-1 0l-1 3l1 1l0 4l1 2l-1 4l-3 3l0 1l0 1l0 1l-2 1l-1 1l-3 1l-2 1l-3 1l-1 1l-2 1l-1 0l-4 2l-1 0l-1 1l-3 0l-1 1l-1 -1l1 -1l-2 -1l2 -1l0 -1l-1 -1l-2 0l-1 -1l-1 4l0 2l-1 -1l-4 -1l-7 -6l-8 -10l1 -1l-1 -1l-1 0l1 1l0 1l-10 -9l-6 -7l0 -1l1 -3l1 -1l0 1l0 1l3 -1l-1 3l2 1l2 -1l2 0l1 -1l1 -1l-1 -1l2 1l0 1l2 0l1 -1l-1 -1l1 -1l1 1l1 1l1 -2l2 -1l2 -1l2 0l2 -2l0 -2l1 0l1 -3l2 -1l1 -4l-1 1l-1 0l0 2l-1 1l-2 -2l-2 1l-7 2l-1 1l-1 2l-1 -1l-2 0l-2 0l-3 -1l-3 0l-8 -6l-1 0l-4 -3l2 -1l-1 -2l0 -1l-1 -1l-1 -1l-1 -3l1 -2l2 -1l1 -1l2 -1l-3 0l-2 2l0 -2l1 -1l2 -1l-1 0l-2 -1l5 0l0 -8l1 0l1 2l2 -1l1 1l2 -1l2 1l3 -1l4 0l2 0l2 2l6 0l1 0l1 -3l10 -2l1 0l-1 1l0 2l2 1l3 0l2 -1l1 -2l2 0l2 -1l-3 -1l0 -2l0 -2l2 -2zM180 156l1 -1l0 2l1 -1l2 2l0 1l1 1l1 0l2 1l0 2l-1 1l1 1l1 1l2 1l2 1l1 -1l-1 1l2 0l0 -1l1 1l1 1l-1 1l0 1l-2 2l-1 1l0 1l-3 2l0 1l-2 2l0 3l-1 0l1 2l-2 2l1 2l0 2l1 2l-1 1l0 1l0 2l0 1l0 1l2 3l-1 1l1 1l-1 1l-1 1l-1 -1l-1 1l-2 0l1 3l-1 1l-1 1l-1 1l0 1l1 1l2 -1l2 1l1 0l0 1l1 1l2 0l0 -2l2 0l2 2l1 1l0 1l-1 1l2 1l-1 1l0 1l0 1l0 2l1 1l-1 1l-1 2l-1 -1l-1 1l-2 1l-1 1l0 -1l-1 1l-3 -1l0 1l1 0l-2 1l0 2l-2 0l0 -1l0 -3l1 -2l0 -2l1 -4l-3 -2l-1 1l0 1l-3 1l0 2l-1 1l-1 0l0 -1l-2 0l1 -1l-1 0l1 -1l-1 -1l-2 1l0 -1l-2 0l2 1l-1 0l1 1l-1 1l-1 -1l-2 0l1 1l-1 1l0 2l1 1l-1 1l-2 -1l-2 0l0 -1l-1 -1l1 -1l0 -1l1 -1l-2 0l2 -2l1 0l0 -1l-1 -1l-1 -2l-1 -1l-1 -1l-2 0l0 -1l-3 -2l0 -2l-2 0l0 -3l-1 -1l0 -1l-1 -2l1 -1l-1 -1l0 -2l-1 -1l0 -2l0 -1l-1 0l-1 -1l-2 1l-1 -1l-1 1l-2 -1l-1 0l-1 -2l-2 -1l-1 1l-3 0l-1 1l-1 -2l0 -1l1 0l1 -2l-1 -1l0 -4l-1 0l-2 -1l2 -2l0 -1l0 -1l2 1l1 -1l2 -1l1 1l1 0l2 2l2 0l0 -1l1 1l0 1l1 1l0 -1l1 2l-1 2l1 1l0 2l2 -1l0 -1l0 -1l2 -1l1 -3l1 2l2 0l1 -1l1 1l0 -2l2 0l1 0l1 2l2 0l1 0l1 -1l4 -2l-2 0l0 -1l1 -3l1 -2l-1 0l1 0l1 0l2 0l0 -2l1 2l1 1l1 -1l1 1l1 -3l-1 -1l-1 0l0 -1l1 0l2 -1l1 -1l-1 -1l1 -1l1 1l2 0l0 -1l1 -2l-1 0l1 -2l-1 -1l-1 -1l0 -2l0 -1l-1 -2zM161 115l1 -2l-1 -1l1 -2l-1 -1l-2 -2l1 -1l1 0l1 1l3 -2l4 -2l0 -2l3 -2l1 0l2 0l2 1l2 -1l0 -1l1 0l0 2l1 1l2 2l1 1l2 1l1 -1l1 2l1 1l2 1l2 -1l1 0l1 0l2 -2l1 0l1 0l2 1l-1 1l2 1l1 2l0 2l2 2l1 0l1 -1l0 -1l2 0l1 0l2 -1l1 -1l0 2l1 1l-2 1l0 2l0 1l1 -1l2 0l1 2l-1 2l0 2l0 1l2 0l1 0l-1 2l1 1l1 0l2 3l-1 5l1 1l0 1l2 2l-3 3l1 0l1 1l0 2l1 0l0 1l1 2l2 2l0 2l-2 0l-1 -1l-1 -2l-3 1l-1 -1l-1 0l-2 0l0 -1l-2 -1l-1 0l-2 2l-1 0l-2 1l-1 0l-2 0l-1 1l-1 1l-1 1l1 1l-1 1l-1 0l1 1l0 2l-1 -1l0 2l-1 1l1 2l1 1l-1 1l0 1l1 1l-2 2l-2 0l0 1l-2 -1l0 1l-2 0l1 -1l-1 1l-1 -1l-2 -1l-2 -1l-1 0l1 -2l0 -2l-2 -1l-1 0l-1 -1l0 -1l-2 -2l-1 1l0 -1l-1 0l-2 -2l-2 -1l0 -1l1 -1l-1 -2l1 -1l-1 0l0 -1l-1 0l-1 0l-1 -1l0 1l-1 -3l-1 -1l-1 1l1 1l-1 1l-3 0l-1 -1l1 -2l-3 -5l-2 -5l-1 -3l-2 -1l-2 -2l-1 0l-1 0l1 -2l0 -1l0 -1l2 -1l2 -3l2 -1l-2 -2l1 -1zM140 1l1 2l2 0l2 -1l2 -1l1 0l2 0l1 3l2 3l3 3l1 2l4 2l3 2l3 2l3 2l2 2l2 2l3 0l2 3l0 1l0 2l0 2l2 2l2 0l4 0l3 1l2 2l1 3l1 2l4 0l4 -2l3 0l3 0l2 -4l2 -2l3 0l2 -1l2 -2l4 0l3 1l1 1l2 -1l0 -2l1 -2l1 0l3 2l1 1l2 1l3 0l2 1l2 -1l2 0l1 2l1 2l2 1l2 1l1 2l-1 2l0 1l0 2l-1 1l0 2l-1 1l0 1l0 3l-1 2l0 2l-1 1l0 3l-2 0l-2 1l-2 1l0 2l0 1l-2 0l-2 0l-1 1l0 1l1 2l0 2l-1 4l-2 2l-1 1l-2 -1l-2 -1l-2 1l-2 0l-1 1l0 1l0 2l1 1l1 2l1 2l0 1l-1 1l-2 1l0 1l0 2l3 4l0 1l2 1l5 0l-1 4l0 1l2 3l0 2l2 1l0 2l0 2l-2 0l-3 3l-1 -1l-1 0l-2 1l0 3l-2 -1l-1 1l-1 0l-3 -3l-1 -2l0 -3l-2 1l0 1l-2 0l-1 1l-2 0l-1 1l-1 1l-1 -1l1 -2l2 -1l-1 -1l0 -2l-2 0l-1 2l-1 0l-1 1l-1 0l-1 1l-1 0l-2 -2l1 -2l-2 -2l-2 -1l1 -1l-2 -1l-1 -1l-1 1l-2 2l-1 0l-1 0l-1 1l-1 0l-1 -1l-2 -1l-1 -2l-1 1l-1 -1l-2 -1l-1 -2l-2 -1l1 -2l-1 0l-1 1l-2 1l-1 -1l-3 0l-1 0l-3 2l0 2l-3 1l-4 3l-1 -1l-1 0l-1 1l2 2l1 1l-1 2l1 1l-1 2l-2 2l-1 0l0 1l-4 2l-1 2l-1 -1l-1 0l-2 -1l-2 -1l-1 0l-2 -2l-1 0l-1 1l-3 -1l-3 0l-1 -3l1 -2l-1 -1l1 -3l-1 0l0 2l-2 0l-1 1l-3 0l-2 -1l-2 -1l-1 -2l-3 -1l-2 -1l-3 0l-1 -2l-1 -1l-1 -1l0 -2l-1 -2l0 -3l1 -1l-1 -4l1 -1l0 -1l-1 -2l0 -1l1 -2l-1 -3l-2 -1l0 -3l0 -2l-1 -3l1 -2l0 -2l1 -1l2 -1l2 -1l0 -2l1 -2l2 0l3 0l1 -1l1 -3l1 -2l0 -2l-2 -2l-2 -1l-2 -1l-2 -1l0 -1l0 -2l1 -1l1 -1l-1 -2l-2 0l-2 0l-2 -1l-4 0l-2 -2l-1 -2l0 -2l-3 -2l-3 0l-2 1l-2 0l-1 -1l0 -2l0 -1l0 -2l0 -2l1 -2l3 -2l2 -2l2 -2l2 -3l1 -3l2 -1l3 0l4 1l5 0l2 -1l-2 -2l-2 -1l1 -1l2 0l2 1l2 1l2 -2l2 0l1 -1l2 0l2 -2l1 -1l3 0l1 0l3 1zM321 307l4 1l3 -1l2 0l1 -3l1 1l1 3l1 -1l1 0l0 -1l1 1l1 -1l1 2l-1 1l1 0l1 1l1 1l1 2l1 -2l1 -1l2 0l0 -1l3 -2l1 2l1 2l1 0l1 -1l1 0l1 0l2 -1l2 -1l4 -2l1 1l0 -1l1 -1l2 1l0 -3l1 0l0 -3l1 1l2 0l2 1l2 -1l1 1l1 1l0 2l1 1l1 0l2 0l-1 1l0 2l1 0l2 1l1 -1l0 -2l1 0l2 -2l1 1l1 0l1 -1l1 0l0 1l2 1l0 -1l0 -2l3 1l1 -4l0 -2l1 0l0 -3l1 -2l2 0l1 -3l1 0l2 1l0 -2l1 0l0 -2l2 1l1 0l1 1l1 0l0 4l2 1l2 3l-2 2l0 1l-1 1l2 1l-1 1l1 1l-1 1l-2 0l1 1l-1 1l0 2l0 2l-1 0l-1 2l-1 0l1 1l-2 1l1 0l-1 1l-2 0l0 1l-1 1l-2 0l-2 -1l0 2l1 1l-1 2l-1 0l-1 -1l0 1l-1 1l-3 -2l-1 0l-1 1l-1 0l-1 3l-1 1l-1 -1l-2 1l-1 1l-2 0l-1 1l-1 1l1 1l-2 1l-1 0l0 -1l-2 0l0 -2l-2 0l-1 0l1 2l-2 1l-2 -1l0 2l1 1l-1 1l-1 1l0 2l2 1l3 0l2 1l0 1l1 1l2 0l2 1l2 -1l1 1l-2 1l1 0l-1 1l0 2l2 2l2 0l1 3l2 0l1 1l-1 1l0 1l2 1l-1 1l1 1l-1 1l-1 1l-2 -1l-2 0l-1 -1l-1 -1l-1 0l-2 0l-1 -2l-4 -1l-1 -2l-1 1l-1 0l0 1l1 1l0 1l0 1l1 1l-2 1l1 2l0 1l-1 2l-1 1l-3 0l0 -2l-2 1l-1 -1l-1 0l-1 0l-3 -2l-1 1l-1 0l-1 3l-1 -1l0 -1l-2 -1l-1 0l-1 1l1 -4l1 -1l0 -1l-1 -3l-2 1l-1 0l-2 0l-1 0l-5 0l-1 1l-1 0l-3 1l-1 -1l-2 0l0 -2l-3 -1l2 -3l1 0l2 0l0 -2l0 -1l2 -2l1 -2l-2 0l-1 0l-1 -2l-1 2l0 -3l-2 -1l1 -4l-1 -1l-1 0l-1 -1l0 -1l2 -2l-1 -2l-1 0l0 1l-4 -1l-1 -2l0 -1l0 -2l-3 -1l-1 -3l-2 -1l0 -1l-2 0l2 -4l-1 -1l2 -1l-1 -1l-1 -1l0 -1l3 -1zM124 505l0 -1l2 -1l1 0l2 0l1 -2l0 -1l0 1l2 -4l-2 0l1 -2l1 1l0 -1l0 -1l-1 -2l-2 -1l-1 0l1 -1l0 -1l0 -1l-1 -1l-1 0l0 -1l1 1l1 -1l1 0l0 -1l2 0l0 -2l1 1l1 2l1 -1l1 0l0 -1l0 -1l4 -2l1 0l0 -2l1 0l-1 -1l2 -1l2 0l1 2l3 0l0 -2l1 0l1 -1l1 0l1 1l2 0l0 -1l1 1l1 -2l0 -1l-1 -2l0 -1l0 -1l-1 -1l0 -1l1 -1l0 -2l1 1l0 1l2 1l1 -1l1 1l0 -1l0 1l1 1l3 -1l1 0l1 1l0 -1l2 0l0 1l2 -1l1 1l0 -1l-1 -2l-1 0l1 -1l0 -1l0 -1l1 0l2 -2l0 -1l1 -1l1 2l0 -2l1 2l1 -1l1 -1l1 -1l-1 -1l1 0l3 -1l0 -3l0 -1l0 -1l1 -1l1 0l2 1l-1 -1l2 -1l0 -1l1 -1l1 -1l1 -2l1 0l1 1l-1 2l2 0l0 1l1 0l2 0l-1 2l1 1l0 1l-1 1l1 1l1 0l0 1l-1 1l-1 1l0 1l-1 1l1 0l-2 2l0 2l1 1l1 0l1 0l2 1l-1 0l-1 1l-2 1l1 1l-2 0l0 2l-2 1l0 1l2 2l1 2l-1 2l0 3l-1 1l1 1l-1 0l1 1l0 1l-1 1l0 1l-1 0l-1 0l-2 1l1 1l2 1l1 0l2 0l2 0l-1 1l0 1l-1 0l0 2l0 2l0 1l0 3l-5 -1l-2 0l-2 1l-1 2l0 2l2 1l-2 1l0 3l-1 0l1 1l1 3l1 0l1 1l-1 1l1 0l-1 1l-1 4l-1 -1l-1 0l-2 0l-2 -1l0 1l0 1l1 1l0 3l-1 0l0 1l-1 3l1 2l2 1l2 0l-1 1l-1 2l1 1l0 1l3 0l1 1l0 -2l1 -1l1 1l1 -1l0 1l2 0l1 2l-1 -2l2 0l1 0l0 3l-2 0l-1 1l1 0l-2 2l2 0l1 1l-1 1l0 1l-1 -1l0 -1l-1 -1l-3 0l-1 -1l-2 0l0 -1l0 -1l-2 -1l-1 1l1 0l1 2l-1 1l2 2l-1 2l0 2l1 -1l1 1l0 -1l2 1l0 -2l-1 -1l1 -1l0 1l1 0l1 1l1 -1l1 1l1 0l1 1l0 2l1 0l0 -1l1 0l1 0l1 -1l1 0l2 -1l1 -1l-1 -1l2 0l1 0l1 -1l0 2l-1 1l1 -1l1 0l2 1l0 1l-1 1l1 1l-1 0l2 1l0 1l0 1l1 -1l4 0l-1 5l1 1l1 0l1 1l1 -1l1 1l-1 1l-1 2l0 2l-1 0l0 2l0 1l-2 0l0 -1l-1 2l-2 0l0 2l-2 0l-2 -2l-1 1l-1 -1l0 1l0 -2l-3 1l0 1l-1 3l-1 0l-2 0l-1 2l1 1l1 1l-1 2l0 1l-1 1l-2 1l0 1l6 1l1 1l-2 2l-1 2l-3 0l-1 1l0 1l-1 2l-1 -1l-2 0l-1 0l-2 0l0 1l-1 -1l-1 -1l-1 1l-2 0l-1 3l0 1l-2 0l-4 0l0 -2l-1 0l-1 1l-1 -1l0 -1l-1 0l-2 -2l-2 -1l-1 0l0 -2l-3 1l-2 0l-1 -1l-1 -2l-1 0l-2 -1l0 -1l-1 0l-2 -3l-2 0l0 -2l-1 0l1 -2l-1 0l-1 -1l0 -1l-1 -1l-1 1l0 -1l-1 0l-2 -2l0 1l0 -1l-2 0l0 -2l-2 1l-1 -2l-3 -11l0 -6l-2 -5l0 -2l-1 0l-1 -1l0 -4l-1 -1l-2 -6l1 0l-2 0l0 -2l-1 -2l0 -1l-1 1l-2 -2l0 -1l0 -1l1 -1l1 0l1 -1l1 -1l0 -1l0 -2l-1 -2l2 -1l0 -1l-1 -1l-1 -2l1 -1l-1 -1l0 -1l0 -1l-1 0l-2 0zM140 568l2 -1l0 2l2 0l0 1l0 -1l2 1l0 1l1 1l1 -1l1 1l-1 0l2 2l1 0l-1 1l1 1l0 2l2 0l2 3l1 0l1 1l1 1l1 0l1 2l1 1l2 0l3 -1l0 2l1 0l1 2l3 1l1 0l0 1l0 1l-1 1l-1 1l-2 0l1 2l1 0l2 0l1 1l1 1l1 1l-2 2l0 1l1 -1l3 1l1 -1l0 2l1 0l0 2l1 0l-2 0l-1 2l4 2l0 1l1 1l-1 2l1 1l-2 0l1 0l-1 4l1 1l0 2l1 0l1 1l1 1l1 -1l3 -2l1 0l1 2l0 1l0 1l-2 1l2 2l0 1l-1 2l0 1l0 2l-1 2l2 1l1 0l1 1l1 1l-1 1l-1 0l0 2l-1 1l0 2l-1 0l0 2l-1 1l-1 1l1 1l2 2l-1 2l-1 1l2 4l-2 1l1 1l-2 1l1 2l-1 0l-3 -2l-7 -9l-2 -2l-1 -2l-3 -9l-2 -11l1 1l1 2l0 2l0 4l3 0l-2 -1l1 -1l-1 -1l0 -1l-1 -3l0 -1l-2 -3l0 -1l-1 -1l1 3l-3 -8l-4 -9l-1 -5l-3 -7l-1 -2l-1 -1l-2 -4l-3 -3l-1 -1l-2 -3l-1 0l-1 -2l-4 -8l-2 -6zM102 663l0 1l-1 0l1 -1zM114 625l0 1l0 -1zM93 615zM115 609l1 1l-1 0zM84 610l0 -1l0 -1l0 2zM95 603zM96 600l0 1l0 1l0 -1l0 -1zM101 595l0 1l0 -1zM95 591zM210 253l1 1l0 -1l2 -1l1 2l1 0l2 1l2 0l1 -1l1 1l3 1l1 1l1 0l0 2l1 1l1 1l-1 1l2 0l-1 1l0 1l1 1l-1 1l-1 1l1 0l-1 1l-1 1l-1 1l1 1l-1 1l0 2l-1 1l-1 1l0 2l-1 -1l-1 2l1 1l0 2l-2 0l-1 1l-1 -1l-2 1l-1 0l-1 1l0 1l-1 1l-1 1l0 1l1 2l1 1l1 1l-1 1l-2 1l0 2l-3 3l1 1l0 2l1 2l0 2l-1 1l1 1l2 2l-1 2l1 1l2 -1l1 -2l2 1l1 3l2 -1l1 2l2 -1l0 -2l2 -1l0 -2l-2 -1l2 0l-2 -4l-2 2l-1 -2l1 -1l-1 -2l0 -2l-2 -1l0 -1l0 -2l-1 -1l-1 -4l-1 -1l-1 1l1 -1l0 -1l1 0l0 -1l1 -1l1 0l1 0l-1 1l1 0l1 1l0 -1l1 -1l-1 0l0 -1l2 0l1 -1l0 -1l1 1l0 1l-1 1l2 0l0 1l-1 1l-1 -1l1 0l-1 0l-1 1l-1 1l0 1l1 1l1 -3l1 0l1 2l-2 0l0 2l1 -1l1 1l0 -2l2 1l-1 1l0 1l1 -1l1 0l0 2l1 -1l1 0l1 0l1 0l-1 -1l0 -2l1 1l0 -1l-1 -1l1 -1l1 0l-1 1l2 1l1 0l-1 1l-1 1l1 1l1 0l1 1l1 -2l1 1l3 0l2 1l1 -1l-1 -2l1 -1l2 0l1 -2l1 0l1 0l1 -1l1 0l2 0l0 2l1 2l1 1l-1 1l-2 2l1 1l1 0l2 -2l0 1l1 -1l1 1l1 -1l0 -1l1 0l0 1l2 0l1 1l-2 -1l0 -1l2 0l1 1l0 -2l1 0l-1 1l1 1l-1 1l0 1l-1 1l1 1l1 -1l1 0l0 1l2 0l1 -1l1 2l1 -2l0 1l0 -2l2 -1l0 -3l1 1l0 -1l1 1l1 1l1 0l1 0l-1 -1l1 0l0 -1l1 0l1 0l0 2l1 0l1 1l2 1l2 0l0 2l0 1l1 1l1 0l3 1l1 -1l1 1l-1 1l1 0l0 2l1 0l0 1l3 0l0 -2l2 1l3 -1l1 1l1 0l1 1l-1 2l-1 0l0 3l1 1l0 1l0 2l-1 2l-1 0l1 1l1 0l0 2l1 0l-1 2l-2 0l0 1l-2 1l-1 0l-1 0l-3 1l-1 -1l-2 0l-3 0l-1 -1l-1 1l-2 0l-1 0l-2 0l-1 -2l-1 0l0 2l1 1l1 2l-1 1l-1 1l-1 1l1 1l1 0l2 -1l1 1l1 0l1 0l2 3l2 0l0 1l2 1l-1 2l0 2l0 1l-1 -1l-1 1l-2 0l-1 1l1 2l-2 1l-2 1l1 2l-1 1l0 2l-1 0l-1 0l0 2l-1 1l-2 -1l-1 2l-1 1l-1 -2l-1 0l0 1l-2 1l-1 -1l-1 1l0 3l-1 1l-1 1l0 2l-1 0l0 1l-1 -1l-2 4l0 3l-1 1l-1 0l-1 1l0 3l1 3l-2 3l-1 0l-3 -2l0 1l-2 -1l0 -2l-2 -3l-2 0l-1 1l-1 1l-2 0l-1 0l-2 0l-2 -1l-2 1l-2 0l-1 -3l-2 0l-1 0l-3 -1l0 2l-2 -1l-1 2l-1 0l-2 0l0 2l-1 0l-2 0l-1 1l-3 -1l-2 -1l-2 1l0 -2l-1 -1l0 1l-1 0l-1 0l-2 1l0 1l-5 3l-1 0l-2 -1l-1 1l-1 0l-1 -1l-1 1l-2 0l-1 -2l-1 -2l1 0l2 0l0 -2l0 -2l-2 -1l-4 0l-1 1l-1 0l-2 0l-4 3l-1 -1l-1 1l0 1l0 1l-3 4l0 1l0 2l-3 0l-1 2l-2 1l-2 0l-2 -1l-1 -1l1 -1l0 -1l-1 -3l-1 0l-2 -1l-2 0l-4 1l-2 -1l-1 1l-2 -1l-1 1l-1 -1l-1 1l-2 -1l-2 -1l-1 -2l-3 -2l-3 1l-5 -2l-1 -1l0 -2l1 -2l-1 -1l-1 -1l0 -1l-1 0l-1 1l-1 0l-2 1l-1 0l-1 -2l1 -1l-1 0l0 -3l0 -1l-1 -1l0 -1l2 0l1 0l0 -1l1 0l-1 -1l0 -1l-1 1l-1 -1l-1 -1l0 1l0 -2l2 1l2 -3l3 0l0 -2l2 -3l-1 -1l-1 0l-1 0l0 -2l-1 -1l2 -2l2 1l1 -1l1 0l2 -2l1 0l-1 0l0 -1l-1 0l-1 -1l-1 0l1 -2l1 -1l1 -1l2 -1l1 -1l2 -1l0 -2l0 -1l0 -3l0 -1l1 -3l-2 -4l0 -1l-3 0l1 -1l0 -1l2 -3l-1 0l-2 -1l1 -1l0 -1l1 -1l-1 -1l0 -2l2 3l2 -1l0 -1l1 -1l-2 0l-1 -1l-1 -2l0 -1l1 1l1 1l3 0l1 0l0 -2l1 -1l0 -1l4 0l-1 1l1 1l-1 1l-1 -1l1 1l-1 1l1 0l3 0l-3 1l-1 0l-1 -1l1 0l-1 -1l1 2l-1 1l0 2l1 -1l4 1l3 0l4 -1l1 0l0 2l0 1l2 1l-1 1l1 2l-2 1l-1 -2l-1 1l0 2l1 1l1 2l-1 0l-1 2l1 1l1 0l-1 1l0 1l-2 1l0 -2l-1 1l-1 0l-2 -1l-1 2l0 1l2 1l1 2l1 0l1 1l0 -2l1 -1l-1 -1l1 1l1 1l2 -1l2 -1l0 -2l2 -2l1 0l0 -2l1 -1l0 -2l1 1l0 1l1 0l1 -1l2 1l1 0l2 1l1 0l0 -1l2 -1l0 2l1 0l1 1l1 0l2 -1l-1 -2l-1 -2l0 -3l0 -1l1 0l1 1l1 1l1 -2l1 -1l0 -2l-1 -1l-1 -1l-1 0l-2 0l-1 -2l3 0l0 -2l-2 -2l3 -2l2 1l2 -2l2 0l1 1l2 -1l0 -1l0 -1l-1 -1l0 -1l0 -2l-1 -1l-2 1l0 2l-3 -1l-1 1l-1 0l-2 0l-1 -1l-1 1l-2 -1l-2 -1l0 -1l-2 -2l0 -3l0 -1l1 -1l0 -1l1 -2l1 -1l2 0l0 -1l1 0l1 -1l1 -2l2 -1l1 -1l1 -1l1 -1l2 0l2 -1l1 -1l2 -1l1 -1l3 -2l2 -1l2 0l0 -1l1 -1l0 -1l2 -1l2 1l0 -1l1 -2l1 0l1 -1zM125 366l1 0l2 0l1 -1l1 -1l1 0l0 1l1 1l1 1l-1 2l0 2l1 1l5 2l3 -1l3 2l1 2l2 1l2 0l1 0l1 1l1 -1l2 1l1 -1l2 1l4 -1l2 0l2 1l1 0l1 2l0 2l-1 1l1 1l2 0l2 1l2 -1l1 -2l3 0l0 -2l0 -1l3 -3l0 -1l0 -2l1 -1l1 1l4 -3l2 0l1 1l1 -1l4 -1l2 1l0 2l0 2l1 0l-3 0l-1 0l1 2l1 2l2 0l1 -1l1 1l1 0l1 -1l2 1l1 0l5 -3l0 -1l2 -1l1 0l1 -1l1 1l0 2l2 -1l1 1l3 1l1 -1l3 0l1 0l-1 -1l2 -2l2 1l1 -2l2 1l0 -2l3 1l1 0l2 0l1 3l2 0l2 -1l2 1l2 0l1 0l2 0l1 -1l1 -1l2 0l2 3l1 1l0 2l1 -1l3 2l1 0l0 2l-4 1l-1 2l1 1l0 3l2 0l0 4l0 1l-1 1l-1 1l1 1l1 -1l1 0l0 5l0 1l-1 1l-1 1l-3 0l1 1l0 1l2 1l1 0l0 3l-1 1l-1 0l-1 0l1 1l-1 2l1 1l0 -1l2 0l2 3l0 1l1 0l1 1l2 0l1 1l0 2l-2 0l1 2l-2 2l-1 0l-1 -1l-1 0l-1 -2l-2 1l-1 2l-1 1l-1 2l0 1l-1 2l0 1l2 3l-2 1l0 1l-1 1l-2 0l-2 -2l-2 0l-1 -1l1 -1l0 -4l-2 0l0 -1l2 -2l0 -1l0 -2l1 -2l-1 -1l-2 -2l-1 -1l-3 0l-1 2l-1 -1l-2 1l-2 -2l-1 0l-2 -1l0 2l0 1l-1 1l-1 -2l-2 0l-2 0l1 -1l0 -2l-1 0l-2 0l0 -2l-1 0l-2 0l-2 -1l-2 0l-2 -1l-1 -1l-1 0l0 1l1 2l0 1l-2 1l1 1l-1 1l1 3l-3 1l1 2l-1 2l-2 -1l-3 -2l-1 1l0 1l-1 2l0 1l0 1l-1 0l0 1l-1 0l1 1l1 1l0 1l2 2l-2 0l-1 3l-1 0l0 3l-2 0l-1 0l0 2l-1 0l1 0l-1 1l-1 1l1 1l-1 0l-1 1l0 -1l-2 0l1 -2l-1 -1l-1 0l-1 1l-1 2l-1 1l0 1l-2 1l1 1l-2 -1l-1 0l-1 1l1 1l0 1l-1 3l-3 1l-1 -1l1 2l0 1l-1 1l-1 1l-2 -2l0 2l0 -2l-1 1l-1 1l-1 1l-2 1l0 1l0 1l-1 1l1 0l0 2l1 1l-1 -1l-2 1l0 -1l-2 0l0 1l-1 -1l-1 1l-3 0l-1 -1l0 -1l0 1l-1 -1l-1 1l-1 -1l-1 -1l-1 -1l0 2l-1 1l0 1l1 1l0 1l0 1l1 2l-1 1l1 2l-2 0l0 -1l-2 1l-1 -1l0 1l-2 0l-1 0l0 2l-2 0l-2 -2l-2 1l-2 -1l1 1l-1 1l0 2l-1 0l-4 1l0 2l0 1l-1 0l-1 1l-1 -2l-1 0l-2 1l0 1l-1 0l-1 1l-1 -1l0 1l1 1l1 1l-1 2l1 0l2 1l1 1l0 2l0 1l-1 -1l-2 2l2 0l-1 3l0 1l0 -1l-1 1l0 2l-1 1l-2 -1l-2 1l0 1l-2 1l-1 0l0 -3l-2 0l0 -1l-1 2l-3 0l-2 -4l-2 -1l0 -2l-1 -4l-1 -3l0 -1l-1 -1l-1 -1l1 -2l-1 0l1 -1l-1 -4l0 -2l0 -2l-1 -1l1 -1l-1 0l-1 -4l0 -1l1 0l-1 -1l-1 -1l1 -1l0 -1l-1 -1l0 -1l-1 -1l0 -1l0 -3l-1 -2l-1 -1l0 -2l-1 -2l1 -1l-2 -1l0 -1l1 1l2 0l1 2l-1 -2l0 -1l-1 0l-1 -1l-1 -2l0 -1l0 -2l-1 -3l0 -3l1 0l1 0l0 1l1 -2l-2 0l0 -1l0 -1l2 -1l0 -1l-1 0l-1 1l-1 0l0 2l-1 0l0 -1l0 -2l0 -1l-1 -2l0 -2l1 -1l-1 -1l-1 -2l1 -1l-1 -1l0 -1l-1 -5l-1 -1l1 0l0 -2l1 -1l0 -2l0 -1l2 0l0 -1l1 -1l2 0l0 1l1 1l1 1l2 0l1 0l0 -1l2 -1l0 -1l1 0l2 0l0 -3l-1 -1l1 -1l1 -2l0 -1l-2 -2l1 0l0 -1l1 1l1 0l1 0l1 2l1 0l1 0l2 -1l0 -1l1 -2l2 0l0 -2l-1 -2l0 -1l-2 -1l-2 -1l1 -1l-2 0l-2 -2l1 1l1 0l1 0l2 -1l0 -2l1 0l2 0l0 -3l2 0l0 -2l1 1l2 0l3 -1l-1 -1l-1 0l-1 0l-3 0l-4 1l-1 -2l-1 -1l2 0l1 -2l-2 -1l0 -1l7 -3zM529 289l1 1l1 0l1 1l2 -3l2 -3l-1 0l3 -2l2 0l1 0l1 0l1 1l1 -1l1 2l1 -1l3 0l0 -2l1 0l2 -2l0 1l0 2l0 1l2 1l0 1l0 1l-1 4l3 2l0 3l-1 1l-1 3l-1 3l-1 0l-1 2l-1 1l-1 2l0 1l-1 1l-1 1l-1 4l0 3l-2 3l0 2l-2 -1l-3 -2l-2 1l-2 -2l-3 0l0 1l-1 -1l-1 1l-1 0l-1 -3l-1 0l-1 1l-1 1l0 -2l-1 1l-1 -1l-1 1l-1 -1l-2 0l1 -3l0 -1l0 -2l0 -1l0 -2l1 -2l1 0l0 -2l-1 -1l1 -1l0 -1l1 0l1 -1l0 -1l1 -1l0 -2l1 -1l0 -1l2 -4l1 -1zM454 283l3 -1l-3 -3l2 -1l-1 -1l2 -1l2 -2l1 0l3 -1l1 0l2 0l1 0l1 1l-1 1l2 -1l1 0l1 0l1 0l1 1l1 -1l1 0l1 1l0 -1l1 2l1 -1l0 2l1 -1l3 0l-1 2l1 1l1 0l2 -2l1 -1l3 0l0 -1l1 -3l1 0l0 2l1 1l1 -1l0 -3l2 -1l1 1l1 2l1 -1l2 0l1 0l1 -1l2 0l1 0l-3 3l1 1l-1 1l0 1l0 4l1 -2l2 0l2 0l1 0l0 1l1 2l1 0l0 1l2 -1l0 2l-2 1l1 1l1 0l2 1l0 1l1 2l0 1l-3 1l0 1l-3 0l1 1l-1 0l-1 1l-2 0l-3 -1l-3 -2l-6 0l-2 0l-1 1l-1 0l-3 0l-1 -1l-1 0l-2 -1l-4 1l-4 1l-2 -1l-1 1l-1 -1l-4 0l-1 1l-2 -1l-5 -1l-3 -2l-3 0l0 -2l1 -2l0 -2zM505 313l2 0l1 3l1 -1l1 0l0 -1l1 -1l1 -1l1 -1l2 -4l1 3l1 0l1 0l1 0l1 1l0 2l0 1l-1 3l2 0l1 1l1 -1l0 1l1 -1l1 1l1 0l0 1l2 2l0 4l1 1l-1 6l0 1l-1 1l1 3l-1 2l-1 3l-2 -1l-2 0l1 3l-1 2l0 2l-1 1l1 2l0 2l0 1l1 1l1 4l-1 0l0 1l-2 0l0 2l-1 3l-1 -1l-1 2l-1 -3l-3 -2l-1 3l-2 1l0 -2l-1 -1l1 -1l-1 -9l0 -2l-1 -2l-1 -2l0 -2l-2 0l1 -3l-1 -1l0 -3l0 -2l-1 -4l0 -3l0 -2l-1 -1l0 -2l1 -1l0 -1l0 -1l0 -2l1 -2l-1 -3zM565 248l1 4l-1 1l1 1l0 2l0 1l-1 1l-2 4l1 1l0 1l0 3l0 2l0 1l1 1l-1 3l-2 0l0 2l0 2l-2 3l0 1l-1 1l-1 0l-1 2l-2 0l-3 -1l0 -1l1 -2l-1 -1l-1 2l-2 0l0 2l-2 1l-2 0l-1 -2l-1 1l-1 -1l-1 -1l-1 1l-2 0l-2 1l0 1l-2 3l-2 3l-1 -1l-1 0l-1 -1l0 -1l0 -1l0 -1l-1 -1l-2 -2l2 -2l2 0l1 -3l3 -2l0 -1l1 -1l1 1l0 1l1 0l1 0l1 -1l1 0l-1 -2l1 -2l0 -2l3 -4l1 0l0 -3l2 -2l1 2l1 -1l1 -1l0 -1l1 -1l2 -2l1 0l2 0l2 -2l2 -3l1 0l1 0l3 -1l1 -2zM391 392l3 0l0 2l-2 0l-1 1l-1 0l0 -2l1 -1zM331 353l3 1l0 2l1 0l2 1l3 0l1 -1l1 -1l5 0l1 0l1 0l2 0l2 -1l1 3l0 1l-1 1l-1 3l0 1l1 -1l1 0l0 1l2 1l1 1l1 -3l1 0l1 -1l3 2l1 0l1 0l1 1l3 -2l0 1l-1 2l3 0l1 -1l1 -2l0 -1l-1 -2l2 -1l-1 -1l0 -1l0 -1l-1 -1l0 -1l1 0l1 -1l1 2l4 1l1 2l2 1l1 -1l1 1l1 1l1 0l2 1l0 1l1 0l1 2l3 0l1 1l1 1l-1 2l0 1l2 0l1 -2l2 0l0 3l2 1l2 0l1 1l-1 2l1 1l-2 1l-4 0l-2 1l-3 2l-1 2l-2 3l0 1l3 7l-2 1l-1 0l-1 3l1 0l2 -1l2 0l1 0l-6 4l-1 3l1 0l-2 3l-3 1l-2 4l-1 1l-2 -2l-1 1l1 0l2 2l-15 4l-6 3l-5 4l-2 2l-3 2l-2 2l-1 2l-1 0l0 -1l-1 0l-2 0l1 1l1 1l-2 1l0 -2l-2 1l0 1l-1 0l0 1l0 1l-1 0l0 1l-1 2l-4 0l-2 -1l-2 0l-2 0l-1 -4l-1 0l0 2l-1 -2l-2 -4l0 1l-1 2l0 -1l-1 2l-1 -1l0 -1l0 1l0 2l-1 -1l-2 0l-1 0l1 2l0 -1l1 1l1 1l-1 1l-2 1l-1 0l-1 1l-1 -1l-2 3l-1 1l1 1l1 0l-2 2l1 1l0 1l-2 0l-1 -1l-2 -1l-1 3l-2 1l-1 1l-1 -1l1 -2l-2 -1l1 -1l-1 -1l-1 -1l-2 3l0 1l-1 1l1 0l-1 1l0 2l1 1l-1 2l-1 0l0 1l-2 0l-3 -1l-2 1l-3 1l-1 1l-1 1l-2 1l-3 0l-2 0l0 -1l2 -2l0 -2l1 -1l0 -1l0 -3l2 -1l1 0l2 -1l0 -1l2 -2l1 -1l1 -1l-1 -1l1 0l0 -1l2 -1l1 -1l2 0l0 -3l1 0l0 -2l-1 -1l0 -2l0 -1l-1 -2l1 -1l-1 -1l1 -1l-1 -1l-1 -1l-1 0l0 -1l0 -4l0 -2l-1 0l-1 -1l-2 -1l0 -3l2 -2l2 2l3 1l1 0l2 3l1 -1l1 0l4 1l-1 1l0 1l2 -1l1 -1l0 -1l0 -2l-2 0l-5 -2l0 -2l1 -1l0 -1l-1 -2l1 -2l0 -1l-1 -1l-1 -1l1 -1l-1 -3l0 -3l2 0l1 1l0 -2l2 0l1 -3l1 -1l-1 -1l3 0l1 0l2 0l1 -1l2 2l2 0l1 -1l1 -3l1 0l0 -2l2 1l0 -2l-1 -1l0 -1l1 -3l1 0l1 1l-1 -2l1 -1l0 -1l0 -1l1 0l1 -1l1 -1l-1 -1l-1 -3l2 0l-1 -1l2 -2l1 -1l1 0l2 -2l3 -1l1 -2l-1 -1zM244 610l-1 -2l-1 0l-1 -1l1 -1l1 0l1 0l0 4zM243 588l-1 0l-1 0l-1 -1l1 -1l0 1l0 -1l-1 -1l1 -1l0 1l1 1l1 -1l1 1l-1 2zM295 483l-2 -1l1 -1l1 1zM161 115l-1 1l2 2l-2 1l-2 3l-2 1l0 1l0 1l-1 2l1 0l1 0l2 2l2 1l2 3l1 5l3 5l-1 2l1 1l3 0l1 -1l-1 -1l1 -1l2 3l1 1l1 -1l1 1l0 1l1 0l-1 1l0 1l0 2l0 1l2 1l2 2l1 2l0 1l-1 0l-1 -1l-1 1l1 2l1 1l2 -1l1 2l-1 2l1 0l-1 1l1 2l-1 1l-1 -2l-2 0l-1 1l1 1l-1 1l-2 1l-1 0l0 1l1 0l1 3l-1 1l-2 0l-1 -1l-1 -2l0 1l-2 0l-1 1l-1 -1l1 1l-1 2l0 2l-1 2l2 0l-3 2l-2 1l-1 0l-2 0l-1 -2l-1 0l-2 0l0 2l-1 -1l-1 1l-2 0l-1 -2l-1 3l-1 0l-1 2l0 1l-2 1l0 -2l-1 0l1 -2l0 -1l-1 -2l0 1l-1 -1l-1 -1l0 -1l0 1l-2 0l-1 -2l-2 0l-1 -1l-1 1l-2 1l-2 -1l-14 0l0 -2l2 -2l0 -2l0 -2l-2 -2l1 -1l0 -1l1 -1l1 -1l2 -1l0 -2l3 -2l1 0l-1 -1l1 -1l0 -1l1 -1l1 0l2 -2l1 0l0 -2l2 0l1 0l0 -1l0 -1l-1 0l-1 1l-1 -1l-1 0l0 -3l1 -1l2 -4l-1 -1l0 -1l-1 -4l0 -1l0 -2l1 -1l2 -1l1 -1l2 0l0 -1l1 -1l1 -1l2 1l2 -1l1 0l1 -1l1 1l2 -4l-1 -3l2 1l2 -1l0 2l1 -2l4 -2l0 -1l1 0l2 -2zM121 173l0 2l-2 2l0 2l14 0l0 1l0 1l-2 2l2 1l1 -1l0 5l1 1l-1 2l-1 0l0 1l1 1l1 1l3 -1l1 -1l2 1l1 2l1 0l1 1l2 -1l1 1l2 -1l0 1l1 0l1 1l-1 1l1 2l1 2l1 0l-1 2l1 2l0 1l1 1l0 3l2 0l0 2l3 2l0 1l2 0l1 1l1 1l1 1l1 1l1 2l-2 0l-2 2l1 0l1 0l0 1l-1 1l0 1l0 2l2 0l2 1l1 0l0 -2l-1 -2l1 -1l-1 -1l2 0l1 1l1 -1l-1 -1l1 0l-2 -1l2 0l0 1l2 -1l1 1l-1 1l1 0l-1 1l2 0l0 1l1 0l1 -1l0 -2l3 -1l0 -1l1 -1l3 2l-1 4l0 2l0 2l-1 2l1 1l-1 1l2 0l0 -2l2 0l-1 -1l0 -1l2 1l1 -1l1 1l1 -1l1 1l0 1l1 1l-1 2l1 0l0 2l1 0l0 1l0 1l2 1l2 2l0 -1l0 1l1 2l1 1l-2 0l0 2l-2 0l1 1l2 1l1 -1l0 1l1 0l0 1l-2 0l-5 3l1 1l-1 1l2 0l0 -2l2 0l2 -1l1 -1l3 1l1 0l2 0l0 1l0 -2l2 1l0 -1l2 0l1 0l-1 1l0 1l-1 1l-1 0l0 1l-1 2l-2 -1l-1 1l-1 1l-1 1l0 1l-2 0l-1 1l-4 2l-2 0l-1 2l-1 1l-2 1l-2 0l-1 1l-1 1l-1 1l-2 1l-1 1l-1 2l-1 0l0 1l-2 0l0 1l-2 2l0 1l-1 0l0 2l0 3l1 2l1 1l2 1l2 0l1 0l1 1l1 1l2 -1l1 -1l3 1l0 -2l1 -1l2 1l0 2l0 1l1 1l0 1l0 1l-2 1l-1 -1l-2 0l-1 2l-3 -1l-3 2l1 2l1 1l-2 1l0 2l2 0l1 0l1 1l1 1l0 2l0 1l-1 1l-2 0l0 -1l-2 0l0 1l0 3l1 2l1 1l-1 2l-2 0l-1 -1l-1 0l0 -2l-2 0l-1 2l-2 -1l-1 0l-2 -1l-1 1l-1 0l0 -1l-1 -1l0 1l-1 2l0 2l-1 0l-2 2l0 2l-2 1l-2 0l-1 0l-1 -1l1 1l-1 1l0 2l-1 -1l-1 0l-1 -2l-2 -1l0 -1l1 -2l2 1l1 0l1 -1l0 2l2 -1l0 -1l1 -1l-1 0l-1 -1l1 -2l1 0l0 -2l-2 -1l0 -1l1 -2l1 2l2 -1l-1 -2l1 0l-1 -2l-1 -1l0 -2l-1 0l-4 1l-3 0l-4 -1l-1 1l0 -2l1 -1l-1 -1l1 0l-1 0l1 1l1 0l2 -1l-2 0l-1 0l1 -1l-1 -1l1 1l1 -1l-1 -1l1 -1l-4 0l0 1l-1 1l0 2l-1 0l-3 0l-1 -2l-1 0l0 1l1 2l-1 1l2 0l2 0l0 1l0 1l-2 1l-3 -3l0 2l1 1l-1 1l-1 0l0 2l1 1l1 1l-1 2l0 1l-1 1l3 0l1 1l1 4l-1 3l0 1l0 3l0 1l0 2l-2 1l0 1l-2 1l-2 0l-1 1l-1 3l0 1l2 0l1 0l0 1l1 0l0 1l-3 1l-1 0l-1 1l-2 -1l-2 2l0 -1l-1 -2l-1 1l-2 -1l1 -2l-1 -1l-1 0l-1 -1l-1 -1l-1 1l-2 -2l-1 0l-1 1l0 -1l-2 0l1 -1l-1 -1l1 -2l-2 -1l-1 1l-1 -2l-1 -2l-1 1l-1 -3l2 -1l-1 -2l0 -1l0 -1l-1 0l-1 2l-1 0l-1 -1l0 -1l-2 -1l-1 -1l2 -3l1 -1l1 0l-2 0l-1 -1l0 -1l0 -1l-1 0l-2 2l-1 2l-1 -1l-3 0l-1 -1l-2 -2l-1 0l-1 1l0 1l-1 -1l-1 -1l-1 -2l-1 1l-1 -1l2 0l0 -1l-2 0l-2 0l-1 -1l-1 -1l-2 2l-1 -1l-1 1l-1 0l0 -1l-3 1l-1 -1l-3 0l-2 1l-1 -1l-1 1l-4 -2l-3 -5l-1 -5l-3 -3l0 -1l-2 -2l0 -3l0 -4l-1 0l-2 0l-3 1l-2 -1l-4 -6l0 -3l2 -4l0 -6l-1 -1l-2 -1l-4 0l-1 0l-2 -1l-4 -3l-1 -1l1 -5l1 -3l6 -6l2 -2l1 -2l2 -5l1 -1l5 -4l2 -1l2 0l2 3l0 2l2 2l2 1l9 -3l2 -1l6 0l5 -2l0 -4l2 -2l4 -4l2 -7l2 -2l7 -5l5 -2l1 -3l2 -2l3 -7l3 -10l5 -2l3 -1l4 -3zM428 223l2 1l2 2l0 1l1 2l0 1l-1 4l-1 2l1 4l2 2l0 1l-2 1l-1 1l0 1l-2 -1l-1 0l-2 0l0 1l-2 2l-2 -1l-2 0l-2 0l-1 -1l-1 -1l-1 -1l1 -2l0 -1l0 -2l0 -1l3 -7l-1 -1l1 -1l-2 0l0 -2l2 0l1 0l2 -1l1 0l2 -1l1 0l0 -1l2 -1zM233 641l0 2l3 2l-3 -2l-2 0l1 -1l1 -1zM210 568l-1 2l2 -1l1 1l1 1l2 0l1 -1l0 -1l1 -1l1 0l1 -3l-1 -2l1 -1l1 0l4 -1l0 1l1 -1l1 0l2 1l2 1l0 -2l1 -1l2 1l1 -1l1 -1l0 -2l-1 -1l1 0l3 0l0 1l2 0l0 1l1 0l2 0l-2 -1l1 -1l2 0l2 0l0 -1l1 -2l0 -1l2 -1l1 1l2 1l1 1l1 0l1 3l-1 3l-1 7l-2 7l-6 9l-1 3l-1 -1l-1 1l-1 -1l0 -1l-1 1l1 0l1 2l-2 0l1 1l1 -1l1 1l-1 6l2 4l0 8l-1 0l-1 0l0 1l0 1l1 0l0 2l2 11l-1 0l-2 0l-8 -1l-1 1l-2 3l1 2l-2 2l-1 2l-3 3l-1 2l-1 3l1 2l3 2l2 0l-2 1l-3 -1l-1 1l-3 1l-2 0l-1 1l-4 1l-4 3l-1 2l0 2l1 1l-1 0l-1 2l-1 1l1 2l-1 1l-6 4l-1 2l-3 1l-1 1l-5 -1l-4 -4l1 0l-1 -2l2 -1l-1 -1l2 0l-2 -5l1 -1l1 -2l-1 -1l-2 -2l1 -1l1 -1l1 -1l0 -1l0 -2l1 -1l0 -2l1 0l1 -1l-1 -1l0 -1l-2 0l-1 -1l-1 -2l1 -1l0 -2l0 -2l1 -1l-2 -2l2 -1l0 -1l0 -1l-1 -2l-1 0l-2 1l-2 2l-1 -1l-1 -1l-1 0l0 -2l-1 -1l1 -4l-1 0l2 0l-1 -1l1 -2l-1 -1l0 -1l-4 -2l1 -2l2 0l-1 0l0 -2l-1 0l1 -2l-2 1l-3 -1l-1 1l0 -1l2 -2l0 -1l-2 -1l-1 -1l-1 0l-2 0l-1 -2l1 -1l2 0l1 -1l2 -1l1 0l0 2l4 0l2 0l0 -1l1 -3l2 0l1 -1l1 1l0 1l1 -1l2 0l1 0l1 0l2 1l1 -2l0 -1l1 -1l3 0l1 -2l2 -2l-1 -1l-6 -1l0 -1l2 -1l1 -1l0 -1l1 -2l-1 0l-1 -2l1 -1l1 -1l2 0l1 -3l0 -1l3 -1l0 2l0 -1l1 1l1 -1l2 2l2 0zM196 448l-1 -2l1 -1l1 -1l-1 0l1 0l0 -2l1 0l2 0l0 -3l0 -1l2 -2l2 0l-1 -2l-1 -1l0 -1l-2 -1l1 0l0 -1l1 0l0 -1l0 -1l1 -2l1 -2l2 2l3 1l1 -2l-1 -2l3 -1l-1 -3l1 -1l-1 -1l2 -1l0 -1l0 -2l-1 -1l1 0l1 1l1 1l3 0l2 1l2 0l1 0l0 2l2 0l1 0l0 2l-1 1l2 0l2 0l1 2l1 -1l0 -1l0 -2l2 1l1 0l2 2l2 -1l1 1l1 -2l2 -1l2 2l2 2l1 1l0 2l-1 2l0 1l-2 2l0 1l2 0l0 4l-1 1l1 1l2 0l2 2l1 0l2 -1l1 3l3 -1l4 3l0 1l1 0l0 2l1 1l1 1l-1 1l1 1l1 -1l0 2l3 -1l-1 2l2 7l3 -2l2 1l2 0l2 0l2 0l2 -1l2 -1l1 1l-5 3l-1 3l0 3l-2 2l-2 -1l-1 2l-2 0l0 2l-3 0l-1 1l-2 0l0 1l-1 2l-3 0l-1 0l-2 -2l-1 1l-1 1l0 1l-1 -2l-1 2l0 1l3 1l2 0l0 1l-1 1l1 1l-1 0l-2 0l-1 -2l-1 1l0 -1l-1 -2l-1 -1l-1 0l-2 0l-2 1l0 1l-1 1l2 1l-1 2l-2 2l-1 0l-1 -1l-1 0l0 -1l-3 1l-3 1l-2 1l-3 1l-1 1l0 6l-1 0l-3 -1l-2 1l-1 3l-1 -1l0 1l-1 1l-2 0l-2 -1l-1 1l-3 -1l-2 1l-1 0l-1 2l-1 1l0 1l-1 1l-1 -1l-1 -1l-1 1l-2 -1l-2 1l-2 -1l-1 1l-1 -1l-2 0l0 -2l0 -2l0 -2l0 -1l1 -1l0 -1l1 -1l-2 0l-2 0l-1 0l-2 -1l-1 -1l2 0l1 -1l1 0l0 -2l1 0l0 -1l-1 -1l1 0l-1 -1l1 -1l0 -3l1 -2l-1 -2l-2 -2l1 -1l1 -1l0 -2l1 0l1 -1l1 -1l1 -1l1 1l-2 -2l-1 0l-1 0l-1 -1l0 -2l2 -1l-1 -1l1 -1l0 -1l1 -1l1 -1l0 -1l-1 0l-1 -1l1 -1l0 -1l-1 -1l1 -2l-1 0zM502 307l1 1l1 2l-1 3l2 0l1 3l-1 2l0 1l0 2l0 1l-1 1l0 2l-1 2l-1 -1l-2 1l-1 0l-1 -2l-1 1l1 5l-1 1l-2 1l-1 3l1 4l-1 1l-1 1l-2 0l-1 1l-2 -4l-1 -1l0 -2l-1 2l0 3l-2 -3l1 -2l-1 -1l0 -1l-1 -3l-1 -1l-1 -2l0 -1l1 0l-1 -1l1 -1l1 -2l-1 -1l1 -1l1 -1l1 0l1 -2l-1 -1l4 0l2 0l0 -2l2 1l0 -3l2 1l1 2l1 -3l0 -2l1 0l0 1l0 -2l3 0l0 -1l1 -1l0 -1zM196 168l2 0l1 2l5 2l-2 3l-1 0l-1 2l0 1l0 1l-1 2l2 2l-1 2l1 0l2 0l1 0l1 2l0 2l1 -1l2 -2l1 -1l3 -2l2 0l2 1l0 3l2 1l4 2l3 1l-1 1l-1 1l-1 1l-2 0l2 2l2 1l0 1l2 0l1 1l0 -1l2 1l0 1l1 1l3 2l1 0l1 1l0 1l2 0l1 -1l0 2l1 -1l1 1l1 -1l2 0l0 2l1 -1l1 0l1 2l1 1l1 -1l0 -1l1 -1l3 2l1 0l1 1l1 2l2 0l1 2l0 -3l1 -1l1 2l1 -1l1 2l1 0l1 1l1 1l1 1l2 0l1 0l0 1l1 1l3 0l0 2l2 2l0 1l1 0l2 0l0 1l3 3l2 0l4 3l2 -2l2 1l1 1l2 1l5 3l5 -1l0 2l1 2l0 2l4 0l2 1l3 0l3 3l1 -1l1 -1l0 -1l4 -1l5 3l-1 1l2 0l0 1l1 1l1 1l-1 2l1 0l0 1l1 0l0 2l0 2l1 0l1 1l1 0l0 -1l1 2l0 1l1 0l1 2l1 0l1 1l-3 1l-4 -1l-1 2l-2 0l-1 1l0 1l2 1l2 1l2 0l0 1l-1 2l-1 0l0 1l-2 -1l0 2l1 2l3 1l0 1l2 1l1 0l2 0l0 1l2 1l1 1l1 1l0 1l-1 0l0 1l-1 -1l0 1l-2 0l-1 0l0 -1l-1 2l-3 0l-1 -2l-1 0l0 2l-4 2l-1 2l-1 1l-1 1l-1 0l-1 1l-1 0l-1 1l-2 1l-2 1l-1 1l1 1l-1 3l1 3l0 1l0 1l2 1l0 1l1 0l0 2l0 2l-3 1l0 1l0 1l2 1l-2 1l1 1l-2 4l-1 0l0 2l-1 0l-1 2l-2 1l-3 0l-3 -2l-1 -1l0 -2l-1 0l-1 -1l1 0l0 -2l1 -2l0 -1l-1 -1l1 -2l-1 -2l2 0l-1 -1l-1 -1l-1 -1l-3 1l-1 0l-1 1l-2 0l-1 -1l-1 0l0 -3l-1 1l0 -1l-1 0l-3 -1l-1 0l-1 -1l0 -1l0 -2l-1 0l-2 -1l-2 -1l-1 1l0 -1l0 -1l-1 -1l-1 0l0 1l-1 0l1 1l-1 0l-1 0l0 -1l-2 -1l0 1l0 -1l-2 2l-1 2l1 2l-1 -1l-1 2l-1 -2l-2 0l-1 1l0 -1l-1 1l-1 0l-1 -1l1 -1l0 -1l1 -1l-1 -1l1 -1l-1 2l-1 -1l-2 0l0 1l2 0l-1 0l-2 1l-1 -1l0 -1l0 1l-1 0l-1 0l0 1l-1 -1l-2 1l0 1l-1 0l-1 -1l2 -2l1 -1l0 -2l-2 -1l0 -2l-1 -1l-2 0l-1 2l-1 0l-1 0l-1 2l-1 0l-1 1l-1 0l1 2l-1 1l-2 -1l-3 0l-1 -1l-1 2l-1 -1l-1 1l-1 -2l1 -1l1 -1l-2 -1l0 -1l-1 0l-1 1l1 1l1 1l-2 -1l0 2l1 1l-1 0l-1 -1l0 1l-1 0l-1 1l0 -1l-1 -1l-1 1l0 -1l1 -1l-1 -1l-1 2l-1 -1l-1 1l0 -2l1 0l0 -2l-1 0l-1 3l-1 -1l0 -1l1 -1l1 -1l1 0l-1 0l1 1l1 -1l0 -1l-2 0l1 -1l0 -1l0 -1l-1 0l-1 1l0 1l0 1l-2 -1l1 1l-1 1l0 1l-1 -1l-1 0l1 -1l-1 0l0 1l-2 0l0 1l-1 0l0 1l-1 0l2 1l1 4l1 1l-1 2l1 1l2 1l1 1l0 3l-1 1l0 1l3 -1l2 4l-2 0l2 1l0 2l-2 1l0 2l-2 0l-1 -1l-1 1l-2 -3l-2 -1l-1 2l-2 1l-1 -1l1 -2l-2 -1l-1 -2l1 -1l0 -2l-1 -2l0 -2l-1 -1l3 -3l0 -2l2 -1l1 -1l-1 0l-1 -2l0 -1l-1 -2l1 -1l1 -1l0 -1l1 -1l1 0l2 0l1 0l1 -1l2 0l0 -2l-1 -1l2 -1l0 -2l1 -1l1 -1l0 -2l1 -1l-1 -1l1 -1l0 -1l1 -1l1 -1l1 -1l-1 -1l0 -1l1 -1l-2 0l1 -1l-1 -1l-1 -1l0 -2l-1 0l-1 -1l-2 -1l-1 -1l-2 1l-2 0l-2 -1l-1 -1l-1 -1l-2 1l0 1l-1 -1l-1 -1l2 -1l-1 0l-2 0l0 1l-2 -1l0 2l0 -1l-2 0l-1 -1l-3 0l-3 2l-2 1l-1 1l0 -1l-1 -1l5 -3l2 0l0 -1l-1 -1l-1 1l-2 0l-1 -1l2 -1l0 -2l1 0l0 -1l-1 -2l0 -1l0 1l-2 -2l-1 0l-1 -1l0 -2l-1 0l0 -2l-1 0l1 -1l-1 -2l0 -1l1 -2l1 0l1 0l0 -2l2 0l-1 -2l-1 -1l1 -2l1 -1l-1 0l1 -1l-2 -1l1 -1l-1 0l0 -2l-2 -2l-1 -2l1 -1l-1 -1l0 -1l-2 -2l0 -1l-1 -1l1 -1l-1 -1l1 -1l-2 -3l0 -1l0 -1l0 -2l1 -1l-1 -1l0 -2l-1 -2l0 -2l2 -2l-1 -2l1 0l0 -3l2 -2l0 -1l3 -2l0 -1l1 -1l2 -2l0 -1l1 -1l-1 -1zM230 145l2 1l-1 1l1 1l0 1l1 1l1 1l1 2l2 -1l0 2l2 1l1 -1l2 -1l1 1l3 2l2 1l1 2l2 -1l0 1l1 1l0 1l-1 1l1 0l0 2l2 0l1 1l3 2l2 -1l3 2l1 2l5 2l-3 0l-1 2l1 1l-3 2l0 1l-2 1l-1 0l-1 2l-1 2l-2 0l-1 1l0 2l1 1l0 1l-1 0l0 1l-2 1l-1 1l1 1l1 2l0 3l-1 0l0 2l-1 0l-1 0l-1 0l0 3l-1 0l0 2l0 2l-1 1l0 1l-1 1l-1 -1l-1 -1l-1 -1l-1 1l0 -2l-2 0l-1 1l-1 -1l-1 1l0 -2l-1 1l-2 0l0 -1l-1 -1l-1 0l-2 -2l-1 0l-1 -2l-2 -1l0 1l-1 -1l-2 0l0 -1l-1 -1l-3 -2l1 0l1 -1l2 -1l1 -1l-3 -1l-4 -2l-2 -1l0 -3l-2 -1l-2 0l-2 2l-2 1l-1 1l-1 2l-1 -1l-1 -1l0 -2l-1 0l-1 1l-1 -1l0 -2l-2 -2l1 -1l0 -1l1 -2l0 -2l1 0l2 -3l-5 -2l-1 -2l-2 0l3 -1l2 -2l0 -1l-1 -1l1 0l-1 -2l-1 -2l1 -1l0 -2l1 1l0 -2l-1 -1l2 1l0 -2l-1 -1l1 -1l1 -1l1 -1l2 1l1 -1l2 -1l1 0l1 -1l2 -1l1 1l1 1l2 0l1 0l1 1l3 -1l1 2l1 1l2 0l0 -2l-1 -1l0 -3l1 0l1 -3l2 1l1 2zM425 374l1 1l-1 0l0 -1zM432 374l2 1l-2 0l0 -1zM430 373l0 1l0 -1zM426 373l1 1l-1 1l-1 -1l1 -1zM431 373l0 1l-1 -1zM427 372l0 1l-1 0l1 -1zM435 371l1 2l0 1l-1 -1l0 -2zM432 372l-1 0l1 0zM421 371l1 2l-1 1l0 -3zM424 371l0 2l0 -1zM419 371l0 1l0 2l0 -2l0 -1zM437 371l1 2l-1 0l-1 -1l1 -1zM426 371l1 1l-1 1l0 -2zM433 370l1 2l0 1l-1 -1l0 -2zM423 371l0 1l0 2l0 -2l0 -1zM419 370l1 1l1 1l0 2l-1 0l-1 -4zM434 370l1 1l-1 -1zM423 370l0 1l-1 -1zM436 370l1 1l-1 -1zM432 370l0 1l1 2l-1 -2l0 -1zM427 370l1 1l-1 -1zM435 370l1 1l-1 -1zM425 370l-1 1l0 -1zM430 369l1 1l0 2l-2 0l0 -1l1 -2zM426 369l1 2l-1 0l-1 -1l1 -1zM424 369l0 2l-1 -1zM436 369l0 1l-1 -1zM432 369l-1 1l1 -1zM434 368l1 1l-1 1l0 -2zM427 368l0 1l0 -1zM422 368l0 1l0 2l-1 -2l1 -1zM433 368l1 3l-2 -1l1 -2zM418 368l0 1l0 2l0 1l-1 1l-1 0l0 -3l2 -2zM431 368l1 -1l-1 2zM435 367l1 1l0 1l-1 -1l0 -1zM428 367l0 1l0 2l-1 -2l1 -1zM427 367l-1 2l1 -2zM424 367l1 1l-1 1l0 -2zM430 367l1 1l0 2l-2 -2l1 -1zM432 367l2 -1l1 1l-1 1l-2 -1zM430 366l2 1l-1 1l0 -1l-1 0zM430 365l1 1l-1 -1zM429 364l1 1l-1 1l-1 0l1 -2zM418 364l-1 2l-1 1l0 -2l2 -1zM432 364l2 0l0 2l-3 -1l0 -1zM437 364l0 1l0 1l-2 -2l2 0zM433 363l0 1l-2 0l2 -1zM432 362l-1 1l1 -1zM433 360l1 3l-2 -1l1 0l-1 -2zM435 361l0 2l-1 0l1 2l-1 -2l1 2l1 2l-2 -1l0 -1l0 -2l-1 -2l2 0zM436 360l1 2l-1 1l-1 0l1 -1l-1 -2zM429 360l2 1l-2 2l1 1l-1 0l-1 -2l1 -2zM433 361l-2 1l-1 1l-1 0l3 -2l1 0zM435 360l-1 1l1 -1zM432 358l0 1l0 2l-2 -1l2 -2zM432 357l2 1l1 1l-1 1l0 1l-2 -1l0 -3zM435 356l0 1l1 1l1 2l1 1l-1 1l-1 -2l-1 -1l0 -3zM433 353l0 1l1 2l-1 0l0 -3zM434 352l2 3l-1 0l-1 3l0 -1l0 -1l0 -2l0 -2zM415 244l1 1l1 1l1 1l1 -1l2 0l3 2l2 -2l0 -1l2 0l1 1l1 0l3 1l0 4l1 -1l1 0l0 1l1 0l1 1l1 1l0 1l3 0l3 -1l1 0l2 1l2 1l0 1l1 0l1 0l1 1l2 -1l0 2l0 1l0 2l-1 3l-1 1l-1 0l0 2l-1 1l1 1l-1 -1l-1 0l1 1l-1 0l0 1l0 1l-1 1l0 2l-1 -1l-2 0l-2 0l-1 -1l-1 -1l0 -1l-2 0l0 -1l0 -2l-1 -1l1 -1l-1 0l0 -1l-3 -2l-1 1l0 1l1 1l1 0l0 1l1 1l-2 0l-1 -1l-1 0l0 1l-1 0l-1 -1l-1 -1l-1 -1l-1 -1l-1 -1l-1 0l-1 -2l-2 -2l0 1l-1 3l3 0l1 2l-2 0l0 1l-2 1l0 2l-2 0l-1 1l-1 2l0 1l-1 3l0 3l1 0l1 0l1 -1l3 3l0 1l1 0l0 1l1 1l2 1l1 1l2 0l1 0l1 -1l0 1l0 2l0 1l1 1l1 0l2 0l-1 1l-1 1l0 1l-2 -1l0 1l-1 0l-1 -1l-2 0l-1 1l-2 -1l-1 1l0 1l0 1l-1 3l-1 1l0 1l-1 0l-1 -2l-2 1l0 1l0 2l-1 0l-1 2l-1 1l3 4l1 1l2 0l1 1l2 1l2 0l0 1l1 0l1 0l1 0l1 1l0 2l-1 0l1 1l0 3l0 2l-1 1l-2 0l0 1l-1 1l1 3l0 1l1 0l1 1l1 2l1 0l0 1l0 2l-1 1l-1 0l1 1l1 1l1 -1l1 1l1 0l2 0l-1 1l-1 1l-1 1l0 2l0 1l1 1l1 1l0 1l0 1l-1 0l1 2l-1 2l0 1l-1 0l-1 1l0 3l1 1l-1 0l0 1l-2 1l-1 1l-1 2l0 2l-1 1l0 2l-1 0l0 1l-1 -1l1 -1l-2 1l-1 2l-1 -1l-2 1l0 1l-1 0l-1 -3l0 -1l1 -2l0 -1l0 -2l-1 -1l-2 0l1 -2l-1 2l-2 -1l0 -1l0 -2l-2 -1l2 1l0 3l1 1l3 1l1 1l-3 2l-2 4l-1 1l-3 3l-2 0l-4 2l-1 -1l1 -2l-1 -1l-1 0l-3 -1l0 -3l-2 -1l-1 2l-2 1l0 -1l1 -2l-1 -1l-1 -1l-3 0l-1 -2l-1 0l0 -1l2 0l0 -1l1 0l-1 -2l1 -1l-2 -1l0 -1l1 -1l-1 -1l-2 0l-1 -3l-2 -1l-2 -1l0 -2l1 -1l-1 0l1 -1l1 -1l-2 0l-3 0l-2 0l-1 -1l0 -1l-2 0l-3 -1l-1 -1l-1 -2l1 -1l1 -1l-1 -1l0 -2l2 1l2 -1l-1 -2l1 0l2 0l0 2l2 1l1 0l2 -1l-1 -1l1 -1l1 -1l2 0l1 -1l2 -1l1 1l1 -1l1 -1l0 -2l1 0l1 -1l1 1l3 1l1 -1l0 -1l1 1l1 0l0 -2l0 1l1 -2l-1 -2l2 0l2 2l1 -1l0 -2l2 0l1 -1l-1 0l2 0l-1 -2l1 0l1 -2l1 0l1 -2l0 -2l0 -1l-1 -1l2 0l1 0l-1 -1l1 -1l0 -1l-2 -1l1 -1l0 -1l2 -1l-2 -4l-2 -1l0 -3l1 1l1 -2l-2 -2l0 -1l0 -1l1 -1l1 -1l1 0l1 0l1 1l1 -1l-1 -1l1 -2l0 -1l-2 -1l-1 -1l0 -1l-2 -1l0 -1l0 -3l2 -1l1 0l0 -2l1 1l1 -1l2 -2l1 -1l2 -1l-1 -1l0 -1l0 -1l-1 0l1 -2l-2 0l-1 0l1 -2l1 -3l-1 -2l0 -1l-1 -1l0 -2l-1 0l-1 -2l0 -2l0 -1z";

/* Zoom and pan for city maps */
const MZ={};
function mzApply(box){const id=box.dataset.mz,s=MZ[id]||(MZ[id]={z:1,x:0,y:0});const w=box.clientWidth,hh=box.clientHeight;
  s.z=Math.min(6,Math.max(1,s.z));s.x=Math.min(0,Math.max(w-w*s.z,s.x));s.y=Math.min(0,Math.max(hh-hh*s.z,s.y));
  const inn=box.querySelector(".mz-in");inn.style.transform=`translate(${s.x}px,${s.y}px) scale(${s.z})`;inn.style.setProperty("--z",s.z);
  box.classList.toggle("zoomed",s.z>1.01);const r=box.querySelector(".mz-reset");if(r)r.hidden=s.z<=1.01}
function mzZoomAt(box,f,px,py){const id=box.dataset.mz,s=MZ[id]||(MZ[id]={z:1,x:0,y:0});const nz=Math.min(6,Math.max(1,s.z*f));
  if(px==null){px=box.clientWidth/2;py=box.clientHeight/2}
  s.x=px-(px-s.x)*(nz/s.z);s.y=py-(py-s.y)*(nz/s.z);s.z=nz;mzApply(box)}
(function(){const pts=new Map();let st=null,moved=false,box=null;
  document.addEventListener("pointerdown",e=>{const b=e.target.closest(".zoomable");if(!b||e.target.closest(".im-zoom"))return;box=b;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=false;
    const s=MZ[b.dataset.mz]||(MZ[b.dataset.mz]={z:1,x:0,y:0});st={s:{...s},p:new Map([...pts].map(([k,v])=>[k,{...v}])),r:b.getBoundingClientRect()}});
  document.addEventListener("pointermove",e=>{if(!box||!pts.has(e.pointerId)||!st)return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});const s=MZ[box.dataset.mz];
    if(pts.size===1&&st.s.z>1.01){const p0=st.p.get(e.pointerId);if(!p0)return;const dx=e.clientX-p0.x,dy=e.clientY-p0.y;if(Math.abs(dx)+Math.abs(dy)>4)moved=true;s.x=st.s.x+dx;s.y=st.s.y+dy;mzApply(box)}
    else if(pts.size===2){moved=true;const [a,b]=[...pts.values()],[a0,b0]=[...st.p.values()];if(!a0||!b0)return;
      const f=Math.hypot(a.x-b.x,a.y-b.y)/(Math.hypot(a0.x-b0.x,a0.y-b0.y)||1);const mx=(a0.x+b0.x)/2-st.r.left,my=(a0.y+b0.y)/2-st.r.top;
      Object.assign(s,st.s);mzZoomAt(box,f,mx,my)}});
  const end=e=>{if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);if(pts.size&&box){st={s:{...MZ[box.dataset.mz]},p:new Map([...pts].map(([k,v])=>[k,{...v}])),r:box.getBoundingClientRect()}}else{st=null}};
  document.addEventListener("pointerup",end);document.addEventListener("pointercancel",end);
  document.addEventListener("click",e=>{if(moved&&e.target.closest(".zoomable")&&!e.target.closest(".im-zoom")){e.stopPropagation();e.preventDefault();moved=false}},true);
  document.addEventListener("wheel",e=>{const b=e.target.closest(".zoomable");if(!b||!e.ctrlKey)return;e.preventDefault();const r=b.getBoundingClientRect();mzZoomAt(b,Math.exp(-e.deltaY*.01),e.clientX-r.left,e.clientY-r.top)},{passive:false});
})();
const IM_CITIES=[["jaipur",159,252],["ahmedabad",92,341],["mumbai",98,430],["delhi",189,211],["bengaluru",197,563],["chennai",253,560],
 ["Varanasi",310,289,"Uttar Pradesh"],["Amritsar",140,138,"Punjab"],["surat",97,383],["Indore",161,348,"Madhya Pradesh"],["Pune",119,442,"Maharashtra"],["Hyderabad",216,467,"Telangana"],["Panjim",118,508,"Goa"],["Kolkata",422,352,"West Bengal"],
 ["Udaipur",116,306,"Rajasthan"],["Jaisalmer",57,251,"Rajasthan"],["Jodhpur",101,267,"Rajasthan"],["vadodara",105,358]];
const IMB=[-66,-14,700,724];let IMV=null,IMSEL=null;
function indiaMapHTML(){
  const ready=IM_CITIES.filter(c=>DATA[c[0]]),soon=IM_CITIES.filter(c=>!DATA[c[0]]);
  const pin=(c,on)=>`<g class="im-city${on?" ready":""}" role="button" tabindex="0" aria-label="${esc(on?DATA[c[0]].name:c[0])}${on?"":", coming soon"}" data-act="imPin" data-arg="${c[0]}">${on?`<circle class="im-halo" cx="${c[1]}" cy="${c[2]}" data-r="15" r="15"/>`:""}<circle class="im-hit" cx="${c[1]}" cy="${c[2]}" data-r="20" r="20"/><circle class="im-pin${on?" on":""}" cx="${c[1]}" cy="${c[2]}" data-r="${on?9:6.5}" r="${on?9:6.5}"/></g>`;
  return `<section class="stack"><div class="sec-head"><div class="stack-s"><h2 class="h1">Musafir across India</h2><span class="small muted">${ready.length} cities ready to explore · ${soon.length} on the way</span></div></div>
  <div class="indiamap" id="indiamap"><svg viewBox="${(IMV||IMB).join(" ")}" role="img" aria-label="Map of India with ${ready.length} ready cities and ${soon.length} upcoming cities"><path class="im-land" d="${INDIA_D}"/>${soon.map(c=>pin(c,0)).join("")}${ready.map(c=>pin(c,1)).join("")}</svg>
    <div class="im-zoom"><button class="round sm" aria-label="Zoom in" data-act="imZoom" data-arg="in">${ic("plus",16)}</button><button class="round sm" aria-label="Zoom out" data-act="imZoom" data-arg="out">${ic("minus",16)}</button><button class="round sm im-reset" aria-label="Reset map" data-act="imZoom" data-arg="reset" hidden>${ic("x",15)}</button></div>
    <div class="im-pop" hidden></div>
    <span class="im-hint small">Tap a dot · pinch or use + to zoom</span></div>
  <div class="im-legend"><span><i class="on"></i>Ready to explore</span><span><i></i>Coming soon</span></div>
  <p class="credit" style="margin-top:0">Map outline: svg-maps by Victor Cazanave, CC BY 4.0</p></section>`;
}
function imSvg(){return document.querySelector("#indiamap svg")}
function imApply(){const svg=imSvg();if(!svg)return;const v=IMV||IMB;svg.setAttribute("viewBox",v.join(" "));const k=v[2]/IMB[2];
  svg.querySelectorAll("[data-r]").forEach(c=>c.setAttribute("r",(+c.dataset.r*k).toFixed(2)));svg.querySelector(".im-land").style.strokeWidth=(1.4*k).toFixed(2);
  const box=svg.closest(".indiamap");box.classList.toggle("zoomed",k<.99);box.querySelector(".im-reset").hidden=k>=.99;imPos()}
function imZoomAt(f,cx,cy){const v=(IMV||IMB).slice();const w=Math.min(IMB[2],Math.max(IMB[2]/6,v[2]/f)),r=w/v[2],hh=v[3]*r;
  if(cx==null){cx=v[0]+v[2]/2;cy=v[1]+v[3]/2}
  let x=cx-(cx-v[0])*r,y=cy-(cy-v[1])*r;IMV=imClamp([x,y,w,hh]);if(IMV[2]>=IMB[2]-.5)IMV=null;imApply()}
function imClamp(v){v[0]=Math.min(IMB[0]+IMB[2]-v[2],Math.max(IMB[0],v[0]));v[1]=Math.min(IMB[1]+IMB[3]-v[3],Math.max(IMB[1],v[1]));return v}
function imToSvg(svg,px,py){const p=svg.createSVGPoint();p.x=px;p.y=py;return p.matrixTransform(svg.getScreenCTM().inverse())}
function imPos(){const box=document.getElementById("indiamap");if(!box)return;const pop=box.querySelector(".im-pop");
  if(!IMSEL){pop.hidden=true;box.querySelectorAll(".im-city.sel").forEach(g=>g.classList.remove("sel"));return}
  const g=box.querySelector(`.im-city[data-arg="${IMSEL}"]`);if(!g){pop.hidden=true;return}
  box.querySelectorAll(".im-city").forEach(x=>x.classList.toggle("sel",x===g));
  const c=g.querySelector(".im-pin").getBoundingClientRect(),b=box.getBoundingClientRect();
  const cx=c.left+c.width/2-b.left,cy=c.top+c.height/2-b.top;
  if(cx<0||cy<0||cx>b.width||cy>b.height){pop.hidden=true;return}
  const ready=!!DATA[IMSEL];const d=ready?DATA[IMSEL]:null;const ent=IM_CITIES.find(x=>x[0]===IMSEL);
  pop.innerHTML=ready?`<button class="im-card" data-act="openCity" data-arg="${IMSEL}">${ph(cKey(IMSEL),"city-"+IMSEL,"im-ph")}<span class="im-tx"><b>${esc(d.name)}</b><small>${esc(d.state===d.name?"National Capital Territory":d.state)}</small><span class="im-go">Open guide ${ic("arrow",13)}</span></span></button>`
    :`<div class="im-card soon"><span class="im-ph im-soonph">${ic("compass",22)}</span><span class="im-tx"><b>${esc(IMSEL)}</b><small>${esc(ent[3]||"")}</small><span class="im-go muted">Coming soon</span></span></div>`;
  pop.hidden=false;const pw=pop.offsetWidth,phh=pop.offsetHeight;
  let left=Math.min(b.width-pw-8,Math.max(8,cx-pw/2));let top=cy-phh-16;let below=false;if(top<8){top=cy+16;below=true}
  pop.style.left=left+"px";pop.style.top=top+"px";pop.style.setProperty("--ax",(cx-left)+"px");pop.classList.toggle("below",below)}
(function(){const pts=new Map();let start=null,moved=false;
  const box=()=>document.getElementById("indiamap");
  document.addEventListener("pointerdown",e=>{const b=box();if(!b||!b.contains(e.target)||e.target.closest(".im-zoom,.im-pop"))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=false;
    const svg=imSvg();start={v:(IMV||IMB).slice(),pts:new Map([...pts].map(([k,p])=>[k,{...p}])),ctm:svg.getScreenCTM()}});
  document.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId)||!start)return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});const svg=imSvg();if(!svg)return;
    const sc=start.v[2]/svg.getBoundingClientRect().width;
    if(pts.size===1&&IMV){const s=start.pts.get(e.pointerId);if(!s)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;if(Math.abs(dx)+Math.abs(dy)>4)moved=true;
      IMV=imClamp([start.v[0]-dx*sc,start.v[1]-dy*sc,start.v[2],start.v[3]]);imApply()}
    else if(pts.size===2){moved=true;const [a,b]=[...pts.values()],[a0,b0]=[...start.pts.values()];if(!a0||!b0)return;
      const d=Math.hypot(a.x-b.x,a.y-b.y),d0=Math.hypot(a0.x-b0.x,a0.y-b0.y)||1;const mid=imToSvg(svg,(a0.x+b0.x)/2,(a0.y+b0.y)/2);
      const keep=IMV;IMV=start.v[2]>=IMB[2]-.5?null:start.v.slice();imZoomAt(d/d0,mid.x,mid.y);if(!IMV&&keep&&d/d0<1)IMV=null}});
  const end=e=>{if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);if(pts.size)start={v:(IMV||IMB).slice(),pts:new Map([...pts].map(([k,p])=>[k,{...p}]))};else start=null};
  document.addEventListener("pointerup",end);document.addEventListener("pointercancel",end);
  document.addEventListener("click",e=>{const b=box();if(!b||!b.contains(e.target))return;if(moved){e.stopPropagation();e.preventDefault();moved=false;return}
    if(!e.target.closest(".im-city,.im-pop,.im-zoom")&&IMSEL){IMSEL=null;imPos()}},true);
  document.addEventListener("wheel",e=>{const b=box();if(!b||!b.contains(e.target)||!e.ctrlKey)return;e.preventDefault();const p=imToSvg(imSvg(),e.clientX,e.clientY);imZoomAt(Math.exp(-e.deltaY*.01),p.x,p.y)},{passive:false});
  addEventListener("resize",()=>imPos());
})();
function viewHome(){
  const p=S.profile;const q=UI.q.trim();const due=dueSoon();const [ec,why]=exCity();const t=spotTrip();
  return `<header class="hello">
    <div class="hello-top"><span class="mark">${ic("compass",22)} Musafir</span><span class="sp"></span>
      <button class="round" aria-label="Search" data-act="goSearch">${ic("search",20)}</button><button class="round" aria-label="Filter and search" data-act="goFilter">${ic("sliders",20)}</button>
      <button class="avatar" aria-label="Profile" data-act="nav" data-arg="me">${p.name?esc(p.name.trim()[0].toUpperCase()):ic("user",20)}</button><button class="round bell" aria-label="Notifications${due?`, ${due} coming up`:""}" data-act="nav" data-arg="alerts">${ic("bell",20)}${due?`<span class="badge"></span>`:""}</button></div>
    <span class="eyebrow">${greeting()}</span>
    <h1 class="h-display">Hey, ${p.name?esc(p.name.trim()):"explorer"}!</h1>
    <p class="lede">Where shall we wander today?</p>
  </header>
  <div id="home-sections" class="stack-l" style="gap:36px">
    ${t?`<button class="spot" data-act="openTrip" data-arg="${t.id}">${ph(cKey(t.city),"city-"+t.city,"thumb")}<span class="stack-s" style="flex:1;min-width:0"><span class="eyebrow" style="color:var(--sage-ink)">Your trip</span><span class="h2">${esc(DATA[t.city].name)}, ${t.days.length} day${t.days.length>1?"s":""}</span><span class="small">${esc(tripStatus(t))}</span></span>${ic("arrow",20)}</button>`:""}
    <section class="stack"><div class="sec-head"><div class="stack-s"><h2 class="h1">Featured</h2><span class="small muted">${(()=>{const m=myCities();return m.length?`From the cities in your Plans: ${m.map(c=>esc(DATA[c].name)).join(", ")}`:"Add cities to Plans and this shows guides for them. Until then, a few picks."})()}</span></div></div>${feedHTML()}</section>
    ${indiaMapHTML()}
    <section class="stack"><div class="stack-s"><h2 class="h1">Explore ${esc(DATA[ec].name)}</h2><span class="small muted">${esc(why)}</span></div>
      <div class="scroller chip-row">${Object.values(DATA).map(c=>`<button class="chip" aria-pressed="${ec===c.id}" data-act="exCity" data-arg="${c.id}">${esc(c.name)}</button>`).join("")}<span class="chip" style="color:var(--muted);box-shadow:inset 0 0 0 1px var(--line);cursor:default">More cities soon</span></div>
      <div class="sec-head"><h3 class="h2" style="font-size:1.25rem">Top 10 places</h3><button class="link" data-act="openColl" data-arg="top-${ec}">See the list ${ic("arrow",16)}</button></div>
      <div class="scroller">${topPlaces(ec).map((pl,i)=>placeCard(ec,pl,"",i+1)).join("")}</div>
      <div class="sec-head"><h3 class="h2" style="font-size:1.25rem">Hidden gems</h3><button class="link" data-act="openColl" data-arg="gems-${ec}">See all ${ic("arrow",16)}</button></div>
      <div class="scroller">${gemPlaces(ec).map(pl=>placeCard(ec,pl)).join("")}</div>
      <button class="btn soft block" data-act="openCity" data-arg="${ec}">Open the full ${esc(DATA[ec].name)} guide ${ic("arrow",18)}</button></section>
  </div>`;
}

function viewExc(x){
  const k=excPhoto(x);let body;
  const placeRowN=([c,p],i)=>`<div class="row" role="button" tabindex="0" data-act="openPlace" data-arg="${c}:${p.id}"><span class="rank-n">${i+1}</span>${ph(pKey(c,p.id),p.cat,"thumb")}<div class="row-main"><div>${catTag(p)}${isUnesco(c,p.id)?` <span class="tag t-butter">${ic("laurel",11)} UNESCO ${UNESCO[c+":"+p.id][1]}</span>`:""}</div><div class="row-title">${esc(p.name)}</div><div class="row-meta">${esc(DATA[c].name)} · ${esc(p.area)}</div><div class="small muted art-desc">${esc(p.desc)}</div></div>${saveBtn(c,"p",p.id)}</div>`;
  const dishRow=([c,i],n)=>{const d=DATA[c].dishes[i];return `<div class="row" role="button" tabindex="0" data-act="openDish" data-arg="${c}:${i}"><span class="rank-n">${n+1}</span>${ph(dKey(c,i),dishArt(i),"thumb")}<div class="row-main"><div><span class="tag t-${d.veg?"sage":"peach"}">${d.veg?"Veg":"Non-veg"}</span></div><div class="row-title">${esc(d.name)}</div><div class="row-meta">${esc(DATA[c].name)}${d.at&&d.at.length?` · ${d.at.length} place${d.at.length>1?"s":""} to try it`:""}</div><div class="small muted art-desc">${esc(d.desc)}</div></div></div>`};
  if(x.unesco)body=unescoHTML();
  else if(x.dishes){const c=x.dishes;body=`<div class="rows">${DATA[c].dishes.map((d,i)=>dishRow([c,i],i)).join("")}</div>`}
  else if(x.dishRefs){body=`<div class="rows">${x.dishRefs().map(dishRow).join("")}</div>`}
  else if(x.food){body=`<div class="rows">${x.food().map(([c,f])=>foodRow(c,f,true)).join("")}</div>`}
  else body=`<div class="rows">${x.items().map(placeRowN).join("")}</div>`;
  const links=[x.wiki?[x.unesco?"UNESCO World Heritage on Wikipedia":"Read more on Wikipedia",x.wiki]:null,x.wiki2||null].filter(Boolean);
  return `<section class="hero ph art-${artFor(k)}" data-ph="${k}" style="${phStyle(k)};height:340px">
    <div class="top"><button class="round glass" aria-label="Back" data-act="back">${ic("back")}</button></div>
    <div class="in"><span class="tag t-${EX_TONE[x.tag]}" style="align-self:flex-start">${x.tag==="unesco"?ic("laurel",12)+" ":""}${esc(x.kicker)}</span><span class="name" style="font-size:2.3rem;line-height:1.02">${esc(x.title)}</span><span class="loc">${excCount(x)} · ${readMin(x)} min read</span></div></section>
  <article class="art-body stack">${x.intro?`<div class="art-lede">${moreBox(x.intro,x.more)}</div>`:""}
    ${links.length?`<div class="art-links">${links.map(([l,u])=>`<a class="wiki" href="${u}" target="_blank" rel="noopener">${ic("globe",15)} ${esc(l)} ${ic("arrow",14)}</a>`).join("")}</div>`:""}</article>
  <section class="stack-s"><h2 class="h2">${x.unesco?"The sites in Musafir":x.dishes||x.dishRefs?"The dishes":x.food?"The places to eat":"The list"}</h2>${body}</section>`;
}
function viewCollection(){
  const xc=EXC.find(x=>x.id===UI.coll);if(xc)return viewExc(xc);
  const f=FEATURED.find(x=>x.id===UI.coll);if(!f){UI.view="home";return viewHome()}const c=DATA[f.city];let body="";
  if(f.type==="top"||f.type==="gems"){const list=f.type==="top"?topPlaces(c.id):gemPlaces(c.id);
    body=`<div class="rows">${list.map((p,i)=>`<div class="row" role="button" tabindex="0" data-act="openPlace" data-arg="${c.id}:${p.id}"><span class="rank-n">${i+1}</span>${ph(pKey(c.id,p.id),p.cat,"thumb")}<div class="row-main"><div>${catTag(p)}</div><div class="row-title">${esc(p.name)}</div><div class="row-meta">${esc(p.area)} · ${dur(p.dur)}</div></div>${saveBtn(c.id,"p",p.id)}</div>`).join("")}</div>`}
  else if(f.type==="food"){body=`<section class="stack"><h2 class="h2">Dishes to try</h2><div class="grid2">${c.dishes.map((d,i)=>dishCard(c.id,d,i,"sq",false)).join("")}</div></section><section class="stack-s"><h2 class="h2">Where to eat</h2><div class="rows">${c.food.map(x=>foodRow(c.id,x)).join("")}</div></section>`}
  else{const tp=templateTrip(f);
    body=`<div class="stack">${tp.days.map((d,i)=>{const rows=retime(tp,d);return `<div class="overview-day"><span class="daylabel">DAY ${pad2(i+1)}</span><h2 class="h2">${esc(dayTitle(tp,d))}</h2>${rows.map(r=>`<div class="ov-row"><span>${fmt(r.start)}</span><span>${r.it.k==="meal"?`<span class="muted">${MEALDEF[r.it.meal].label} ·</span> ${esc(r.target?r.target.name:"to choose")}`:esc(r.target.name)}</span></div>`).join("")}</div>`}).join("")}</div>
    <button class="btn block" data-act="saveTpl" data-arg="${f.id}">${ic("plus",18)} Save to My Trips</button><p class="small muted">Once saved, you can set dates, rearrange stops and get reminders.</p>`}
  return `<section class="hero ph art-${artFor(f.photo)}" data-ph="${f.photo}" style="${phStyle(f.photo)};height:360px">
    <div class="top"><button class="round glass" aria-label="Back" data-act="back">${ic("back")}</button></div>
    <div class="in"><span class="tag t-${FEAT_TONE[f.type]}" style="align-self:flex-start">${esc(f.kicker)}</span><span class="name" style="font-size:2.4rem;line-height:1.02">${esc(f.title)}</span><span class="loc">${ic("pin",15)} ${esc(c.name)}, ${esc(c.state)}</span></div></section>
  <p style="font-size:1.02rem">${esc(f.desc)}</p>
  ${body}
  <div class="btn-row"><button class="btn soft" data-act="openCity" data-arg="${c.id}">Open ${esc(c.name)} guide</button><button class="btn soft" data-act="addCity" data-arg="${c.id}">${ic(inList(c.id)?"check":"plus",18)} ${inList(c.id)?"In Plans":"Add to Plans"}</button></div>`;
}

function listSug(){
  const q=(UI.listQ||"").trim().toLowerCase();if(!q)return"";const mine=myCities();
  const ready=Object.values(DATA).filter(c=>c.name.toLowerCase().includes(q)||c.state.toLowerCase().startsWith(q));const soon=SOON.filter(x=>x.toLowerCase().includes(q));
  return `<div class="suggest">${ready.map(c=>mine.includes(c.id)?`<div class="sg off">${ic("check",16)}<span><b>${esc(c.name)}</b><span class="small muted"> · already in your list</span></span></div>`:`<button class="sg" data-act="listPick" data-arg="${c.id}">${ic("plus",16)}<span><b>${esc(c.name)}</b><span class="small muted"> · ${esc(c.state)}</span></span></button>`).join("")}${soon.map(x=>`<div class="sg off">${ic("pin",16)}<span><b>${esc(x)}</b><span class="small muted"> · coming soon</span></span></div>`).join("")}${!ready.length&&!soon.length?`<div class="sg off">No city matches “${esc(UI.listQ)}”</div>`:""}</div>`;
}
const picksOf=c=>(S.picks[c]||[]).filter(id=>findPlace(c,id));
const isPicked=(c,id)=>(S.picks[c]||[]).includes(id);
function pickBtn(c,id){const on=isPicked(c,id);return `<button class="pickbtn" aria-pressed="${on}" aria-label="${on?"Remove from plan":"Add to plan"}" data-act="togglePick" data-arg="${c}:${id}">${ic(on?"check":"plus",18)}</button>`}
function pickRow(cid,p){return `<div class="row" role="button" tabindex="0" data-act="openPlace" data-arg="${cid}:${p.id}">${ph(pKey(cid,p.id),p.cat,"thumb")}<div class="row-main"><div>${catTag(p)}${p.gem?` <span class="tag t-butter">${ic("sparkle",12)} Hidden gem</span>`:""}</div><div class="row-title">${esc(p.name)}</div><div class="row-meta">${esc(p.area)} · ${dur(p.dur)}</div></div>${pickBtn(cid,p.id)}</div>`}
/* ================= City facts, climate and map for Plans ================= */
const CITYINFO={
 jaipur:{alias:"The Pink City",lang:"Hindi",season:"Oct–Mar",air:"JAI",
  clim:[[22,8],[26,11],[32,16],[37,22],[40,26],[39,27],[34,26],[32,25],[33,24],[33,19],[28,13],[23,9]],
  facts:[["1727","Founded","Planned by Sawai Jai Singh II on a grid of nine blocks.","peach"],["1876","Turned pink","The old city was painted pink to welcome the Prince of Wales.","coral"],["UNESCO","World Heritage","The walled city since 2019, Jantar Mantar since 2010.","lav"],["3","Hill forts","Amer, Jaigarh and Nahargarh guard the Aravalli ridge.","sage"]],
  zones:[{t:"rect",lat:[26.915,26.932],lng:[75.812,75.835],label:"Walled city"},{t:"lake",lat:26.9535,lng:75.8462,rx:16,ry:9,label:"Man Sagar"}]},
 ahmedabad:{alias:"Amdavad",lang:"Gujarati",season:"Nov–Feb",air:"AMD",
  clim:[[28,12],[31,14],[36,19],[40,23],[41,26],[38,27],[33,26],[32,25],[33,24],[36,21],[33,16],[29,13]],
  facts:[["1411","Founded","By Sultan Ahmed Shah on the east bank of the Sabarmati.","peach"],["2017","Heritage city","India's first city with UNESCO World Heritage status.","lav"],["1917","Gandhi arrives","Sabarmati Ashram was his home until the Dandi March in 1930.","sage"],["14 Jan","Uttarayan","The kite festival, when every rooftop takes to the sky.","butter"]],
  zones:[{t:"river",pts:[[23.12,72.598],[23.09,72.588],[23.065,72.583],[23.045,72.579],[23.025,72.575],[23.0,72.572],[22.975,72.57]],label:"Sabarmati"},{t:"rect",lat:[23.018,23.04],lng:[72.582,72.6],label:"Old city"}]}
};
const MONTHS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function cityMap(cid,picks){
  const c=DATA[cid],info=CITYINFO[cid]||{zones:[]};const P=c.places;
  const med=a=>{const s=[...a].sort((x,y)=>x-y);return s[Math.floor(s.length/2)]};
  const ctr={lat:med(P.map(p=>p.lat)),lng:med(P.map(p=>p.lng))};
  const core=P.filter(p=>hav(ctr,p)<=11);
  let la0=Math.min(...core.map(p=>p.lat)),la1=Math.max(...core.map(p=>p.lat)),ln0=Math.min(...core.map(p=>p.lng)),ln1=Math.max(...core.map(p=>p.lng));
  const pl=(la1-la0)*.14+.004,pn=(ln1-ln0)*.12+.004;la0-=pl;la1+=pl;ln0-=pn;ln1+=pn;
  const k=Math.cos(ctr.lat*Math.PI/180);const W=400;const H=Math.max(320,Math.min(520,W*(la1-la0)/((ln1-ln0)*k)));
  const X=ln=>(ln-ln0)/(ln1-ln0)*W,Y=la=>(la1-la)/(la1-la0)*H;const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
  let g=`<rect width="${W}" height="${H}" class="m-bg"/>`;
  for(let x=40;x<W;x+=40)g+=`<path d="M${x} 0V${H}" class="m-grid"/>`;for(let y=40;y<H;y+=40)g+=`<path d="M0 ${y}H${W}" class="m-grid"/>`;
  g+=`<circle cx="${X(ctr.lng)}" cy="${Y(ctr.lat)}" r="${W*.42}" class="m-blob"/><circle cx="${X(ctr.lng)+60}" cy="${Y(ctr.lat)-70}" r="${W*.22}" class="m-blob2"/>`;
  info.zones.forEach(z=>{
    if(z.t==="river"){const d=z.pts.map((q,i)=>`${i?"L":"M"}${X(q[1]).toFixed(1)} ${Y(q[0]).toFixed(1)}`).join("");g+=`<path d="${d}" class="m-river"/><text x="${X(z.pts[1][1])+12}" y="${Y(z.pts[1][0])}" class="m-zl" style="fill:var(--blue-ink)">${z.label}</text>`}
    if(z.t==="rect"){const x=X(z.lng[0]),y=Y(z.lat[1]),w=X(z.lng[1])-x,h=Y(z.lat[0])-y;g+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" class="m-zone"/><text x="${x+8}" y="${y-6}" class="m-zl">${z.label}</text>`}
    if(z.t==="lake"){g+=`<ellipse cx="${X(z.lng)}" cy="${Y(z.lat)}" rx="${z.rx}" ry="${z.ry}" class="m-lake"/><text x="${X(z.lng)+z.rx+4}" y="${Y(z.lat)+4}" class="m-zl" style="fill:var(--blue-ink)">${z.label}</text>`}
  });
  const pos=p=>{const out=hav(ctr,p)>11;return{x:cl(X(p.lng),18,W-18),y:cl(Y(p.lat),18,H-18),out,km:Math.round(hav(ctr,p))}};
  const pk=picks.map(id=>findPlace(cid,id)).filter(Boolean);
  if(pk.length>1)g+=`<path d="${pk.map((p,i)=>{const q=pos(p);return `${i?"L":"M"}${q.x.toFixed(1)} ${q.y.toFixed(1)}`}).join("")}" class="m-route"/>`;
  const order=[...P].sort((a,b)=>(picks.includes(a.id)?1:0)-(picks.includes(b.id)?1:0));
  const boxes=[];const fits=(x,y,w,right)=>{const bx=right?x:x-w;const hit=boxes.some(r=>bx<r[0]+r[2]&&bx+w>r[0]&&y-10<r[1]+14&&y+4>r[1]);if(!hit)boxes.push([bx,y-10,w]);return !hit};
  const labelOrder=[...P].sort((a,b)=>(picks.includes(b.id)?2:b.must?1:0)-(picks.includes(a.id)?2:a.must?1:0));const showLab={};
  labelOrder.forEach(p=>{const q=pos(p);const name=p.name.replace(/ \(.*/,"").split(",")[0]+(q.out?` · ${q.km} km`:"");const w=name.length*6.4;const right=q.x+16+w<W-4;const x=right?q.x+16:q.x-16;
    if((picks.includes(p.id)||p.must||q.out)&&fits(x,q.y+4,w,right))showLab[p.id]={x,right,name}});
  let labels="";  order.forEach(p=>{const q=pos(p),on=picks.includes(p.id),L=showLab[p.id];
    g+=`<g class="pin ${on?"on":""}" data-act="openPlace" data-arg="${cid}:${p.id}" role="button" tabindex="0" aria-label="${esc(p.name)}">
      <circle cx="${q.x}" cy="${q.y}" r="${on?13:9}" class="${on?"m-pin-on":"m-pin t-"+tone(p.cat)}"/>
      ${on?`<path d="M${q.x-5} ${q.y}l3.5 3.5 6.5-7" class="m-check"/>`:`<circle cx="${q.x}" cy="${q.y}" r="3" class="m-dot-${tone(p.cat)}"/>`}
      </g>`;if(L)labels+=`<text x="${L.x}" y="${q.y+4}" text-anchor="${L.right?"start":"end"}" class="m-lbl">${esc(L.name)}</text>`});g+=labels;
  return `<svg viewBox="0 0 ${W} ${H}" class="citymap" role="img" aria-label="Map of ${esc(c.name)} places">${g}</svg>`;
}
const HISTORY={
 jaipur:{wiki:"https://en.wikipedia.org/wiki/Jaipur",
  history:["Maharaja Sawai Jai Singh II founded Jaipur in 1727, moving his capital down from the hill fort at Amer to the plains below.",
   "The city was planned on a grid of wide bazaars and blocks, drawn up with the architect Vidyadhar Bhattacharya. It was one of the first planned cities in India.",
   "In 1876 Maharaja Ram Singh had the old city painted pink, the colour of hospitality, for the visit of the Prince of Wales. It has stayed pink ever since.",
   "The walled city was listed as a UNESCO World Heritage Site in 2019."],
  today:"Today Jaipur is Rajasthan's capital and largest city, and one corner of the Golden Triangle with Delhi and Agra.",
  old:[["old-jaipur-2","Hawa Mahal and the main street, about 1875"],["old-jaipur-0","The chowk below Hawa Mahal, about 1905"],["old-jaipur-1","Hawa Mahal, 1921"]]},
 ahmedabad:{wiki:"https://en.wikipedia.org/wiki/Ahmedabad",
  history:["Sultan Ahmed Shah founded Ahmedabad in 1411 on the east bank of the Sabarmati and made it the capital of the Gujarat Sultanate.",
   "The walled city grew into a web of pols, gated neighbourhoods of carved wooden houses, around mosques that mix Hindu, Jain and Islamic craft.",
   "Textile mills later earned it the name Manchester of the East. Gandhi set up his ashram here in 1917 and set off on the Salt March from it in 1930.",
   "In 2017 the old city became India's first UNESCO World Heritage City."],
  today:"Today it is Gujarat's largest city, known for its food streets, design schools and the Uttarayan kite festival.",
  old:[["old-ahmedabad-0","Teen Darwaza, 1880s"],["old-ahmedabad-1","Miya Khan Chishti's Mosque, 1866"],["old-ahmedabad-2","Adalaj stepwell, 1874"]]}
};
Object.assign(CITYINFO,{
 mumbai:{alias:"Bombay",lang:"Marathi",season:"Nov–Feb",air:"BOM",zones:[],
  clim:[[31,19],[32,20],[33,23],[33,25],[34,27],[32,26],[30,25],[30,25],[31,25],[33,24],[34,23],[33,21]],
  facts:[["7","Islands","Mumbai began as seven islands, joined by land reclamation over two centuries.","blue"],["1888","CSMT completed","The Gothic station took ten years to build and is now a World Heritage Site.","peach"],["1924","Gateway of India","The harbour arch was finished to mark a royal visit from 1911.","butter"],["2018","Art Deco listed","Its Victorian Gothic and Art Deco ensembles joined the UNESCO list.","lav"]]},
 delhi:{alias:"Dilli",lang:"Hindi",season:"Oct–Mar",air:"DEL",zones:[],
  clim:[[20,8],[24,10],[30,15],[37,21],[40,26],[39,28],[35,27],[34,27],[34,25],[33,19],[28,13],[22,8]],
  facts:[["c.1199","Qutub Minar begun","The Delhi Sultanate's victory tower rose over two centuries.","peach"],["1648","Red Fort finished","The heart of Shah Jahan's new city, Shahjahanabad.","coral"],["1931","New Delhi opens","Lutyens' capital was inaugurated after the British left Calcutta.","lav"],["3","UNESCO sites","Qutub Minar, Humayun's Tomb and the Red Fort.","butter"]]},
 bengaluru:{alias:"Garden City",lang:"Kannada",season:"Oct–Feb",air:"BLR",zones:[],
  clim:[[28,16],[31,17],[33,20],[34,21],[33,21],[29,20],[28,19],[28,19],[29,19],[28,19],[27,18],[26,16]],
  facts:[["1537","Founded","Kempe Gowda I built a mud fort and laid out the first market streets.","peach"],["920 m","Above sea level","The altitude keeps the city mild all year.","sage"],["1760","Lalbagh begun","Hyder Ali started the garden; Tipu Sultan expanded it.","butter"],["2014","Renamed","Bangalore officially became Bengaluru.","lav"]]},
 chennai:{alias:"Madras",lang:"Tamil",season:"Nov–Feb",air:"MAA",zones:[],
  clim:[[29,21],[31,22],[33,24],[35,27],[37,28],[37,28],[35,27],[34,26],[34,26],[32,25],[29,23],[29,22]],
  facts:[["1639","Fort St George","The East India Company acquired this coast and built its first major fort.","peach"],["1996","Renamed","Madras officially became Chennai.","lav"],["Dec","Music season","The Margazhi season fills halls with Carnatic music and dance.","butter"],["1984","UNESCO","Mahabalipuram's Pallava monuments were listed, an hour south.","sage"]]}
});
Object.assign(HISTORY,{
 mumbai:{wiki:"https://en.wikipedia.org/wiki/Mumbai",
  history:["Mumbai began as seven islands home to Koli fishing communities, later ruled by Gujarat sultans and then the Portuguese.",
   "In 1661 the islands passed to England as part of Catherine of Braganza's dowry, and the East India Company took them over in 1668.",
   "Land reclamation joined the islands, and cotton and the harbour made Bombay India's richest city, with Gothic and later Art Deco buildings to match.",
   "The city was officially renamed Mumbai in 1995."],
  today:"Today it is India's financial capital and home to the Hindi film industry.",
  old:[["old-mumbai-0","Victoria Terminus, 1880s"],["old-mumbai-1","Bombay street scene, early 1900s"],["old-mumbai-2","Apollo Bunder, 1880s"]]},
 delhi:{wiki:"https://en.wikipedia.org/wiki/Delhi",
  history:["Delhi has been rebuilt as a capital again and again. Historians count at least seven cities along this stretch of the Yamuna.",
   "The Delhi Sultanate began the Qutub Minar around 1199, and later dynasties left tombs and forts across the south of the city.",
   "In 1639 Shah Jahan began Shahjahanabad, today's Old Delhi, with the Red Fort and Jama Masjid at its heart.",
   "The British moved their capital here from Calcutta in 1911, and New Delhi was inaugurated in 1931."],
  today:"Today it is India's capital and one of the largest metropolitan areas in the world.",
  old:[["old-delhi-0","Chandni Chowk, 1860s"],["old-delhi-1","The Red Fort, 1850s"],["old-delhi-2","Qutub Minar, 19th century"]]},
 bengaluru:{wiki:"https://en.wikipedia.org/wiki/Bengaluru",
  history:["Kempe Gowda I, a chieftain under the Vijayanagara Empire, built a mud fort here in 1537.",
   "Hyder Ali and Tipu Sultan held the city in the 18th century and began Lalbagh, which the British later expanded.",
   "After 1799 the British built a large cantonment, which gave the city its leafy avenues, parks and pubs.",
   "From the 1980s software companies made it India's Silicon Valley. Its name was officially changed to Bengaluru in 2014."],
  today:"Today it is Karnataka's capital and India's tech hub, with a famous coffee and craft-beer culture.",
  old:[["old-bengaluru-0","Bangalore, 1890s"],["old-bengaluru-1","Lalbagh, 19th century"],["old-bengaluru-2","A square in Bangalore, 19th century"]]},
 chennai:{wiki:"https://en.wikipedia.org/wiki/Chennai",
  history:["Long before the British, Mylapore and Triplicane were temple towns, and the Pallavas carved Mahabalipuram to the south in the 7th–8th centuries.",
   "In 1639 the East India Company acquired a strip of coast here and built Fort St George.",
   "Madras grew around the fort and the busy George Town market into the capital of the Madras Presidency.",
   "The city was officially renamed Chennai in 1996."],
  today:"Today it is Tamil Nadu's capital, a major car-making hub and the heart of Carnatic music.",
  old:[["old-chennai-0","Street scene in Madras, 1890s"],["old-chennai-1","Fort St George, 19th century"],["old-chennai-2","Temple tank at Mylapore, about 1900"]]}
});
window.__U12={"mumbai:elephanta":["Elephanta Caves",1987],"mumbai:csmt":["Chhatrapati Shivaji Terminus",2004],"mumbai:marine":["Victorian Gothic and Art Deco Ensembles of Mumbai",2018],
 "delhi:redfort":["Red Fort Complex",2007],"delhi:humayun":["Humayun's Tomb, Delhi",1993],"delhi:qutub":["Qutb Minar and its Monuments, Delhi",1993],
 "chennai:mahabalipuram":["Group of Monuments at Mahabalipuram",1984]};

Object.assign(CITYINFO,{
 surat:{alias:"Sun City",lang:"Gujarati",season:"Nov–Feb",air:"STV",zones:[],
  clim:[[31,16],[33,17],[36,21],[37,24],[36,27],[34,27],[31,26],[31,26],[32,25],[35,23],[34,20],[32,17]],
  facts:[["1612","English factory","The East India Company opened its first Indian trading post here.","blue"],["90%","Of the world's diamonds","Most of the world's diamonds are cut and polished in Surat.","lav"],["1540","Castle built","The fort on the Tapi was built to keep out Portuguese raiders.","peach"],["2023","Diamond Bourse","One of the largest office buildings in the world opened here.","butter"]]},
 vadodara:{alias:"Baroda",lang:"Gujarati",season:"Nov–Feb",air:"BDQ",zones:[],
  clim:[[29,12],[32,14],[37,19],[40,23],[41,26],[37,27],[32,26],[31,25],[33,24],[35,21],[33,16],[30,13]],
  facts:[["1890","Laxmi Vilas finished","The palace is four times the size of Buckingham Palace.","peach"],["1949","MS University","Founded by the Gaekwads, it's known for its fine-arts faculty.","lav"],["2004","UNESCO","Champaner-Pavagadh, nearby, became a World Heritage Site.","butter"],["9","Nights of Garba","Vadodara's Navratri Garba is one of the biggest in the world.","coral"]]}
});
Object.assign(HISTORY,{
 surat:{wiki:"https://en.wikipedia.org/wiki/Surat",
  history:["Surat rose in the 1500s as a port on the Tapi, where ships left for Mecca and traders from Arabia, Persia and Europe met.",
   "The Mughals made it their main port, and in 1612 the English East India Company opened its first trading factory in India here; the Dutch, French and Portuguese followed.",
   "Shivaji raided the rich city twice, in 1664 and 1670, and its trade later moved to Bombay.",
   "In the 20th century Surat became the world's diamond-cutting capital and a giant of textile weaving."],
  today:"Today it's one of India's fastest-growing cities, famous across Gujarat for its food.",old:[]},
 vadodara:{wiki:"https://en.wikipedia.org/wiki/Vadodara",
  history:["Vadodara grew on the banks of the Vishwamitri river and was ruled by Gujarat's sultans and then the Mughals.",
   "In the 1700s the Maratha Gaekwad family took control and made Baroda the capital of a large princely state.",
   "Maharaja Sayajirao Gaekwad III, who ruled from 1875 to 1939, introduced free schooling, built libraries, museums and the university, and invited thinkers like Sri Aurobindo and B. R. Ambedkar.",
   "Baroda joined India in 1949, and the city was renamed Vadodara in 1974."],
  today:"Today it's Gujarat's cultural capital, known for its art school, Garba and royal heritage.",old:[]}
});

const MAPMETA={"jaipur": {"z": 11, "x0": 744812, "y0": 442402, "W": 720, "H": 880}, "ahmedabad": {"z": 12, "x0": 1470843, "y0": 910159, "W": 720, "H": 880}, "bengaluru": {"z": 12, "x0": 1500245, "y0": 971912, "W": 720, "H": 880}, "mumbai": {"z": 11, "x0": 736155, "y0": 467523, "W": 720, "H": 880}, "delhi": {"z": 11, "x0": 748863, "y0": 436884, "W": 720, "H": 880}, "chennai": {"z": 12, "x0": 1515767, "y0": 971542, "W": 720, "H": 880}, "vadodara": {"z": 12, "x0": 1474462, "y0": 914895, "W": 720, "H": 880}, "surat": {"z": 11, "x0": 736057, "y0": 460714, "W": 720, "H": 880}};
const wxp=(lng,z)=>(lng+180)/360*256*2**z, wyp=(lat,z)=>{const s=Math.sin(lat*Math.PI/180);return (0.5-Math.log((1+s)/(1-s))/(4*Math.PI))*256*2**z};
const MAPSHORT={csmt:"CSMT",csmvs:"CSMVS Museum",vidhana:"Vidhana Soudha",govtmuseum:"Govt Museum",vitm:"Visvesvaraya Museum",ngma:"NGMA",mahabalipuram:"Mahabalipuram"};
function mapHTML(cid,picks){
  const m=MAPMETA[cid],id=PH["map-"+cid];if(!m||!id){const zs=MZ[cid]||{z:1,x:0,y:0};return `<div class="mapcard zoomable${zs.z>1.01?" zoomed":""}" data-mz="${cid}" style="position:relative"><div class="mz-in mz-flow" style="--z:${zs.z};transform:translate(${zs.x}px,${zs.y}px) scale(${zs.z})">${cityMap(cid,picks)}</div><div class="im-zoom"><button class="round sm" aria-label="Zoom in" data-act="mzZoom" data-arg="in">${ic("plus",16)}</button><button class="round sm" aria-label="Zoom out" data-act="mzZoom" data-arg="out">${ic("minus",16)}</button><button class="round sm mz-reset" aria-label="Reset map" data-act="mzZoom" data-arg="reset" ${zs.z>1.01?"":"hidden"}>${ic("x",15)}</button></div></div>`}
  const c=DATA[cid];const pos=p=>{const x=(wxp(p.lng,m.z)*2-m.x0)/m.W*100,y=(wyp(p.lat,m.z)*2-m.y0)/m.H*100;const out=x<3||x>97||y<3||y>97;return{x:Math.max(4,Math.min(96,x)),y:Math.max(4,Math.min(96,y)),out}};
  const ctr={lat:c.places.reduce((a,p)=>a+p.lat,0)/c.places.length,lng:c.places.reduce((a,p)=>a+p.lng,0)/c.places.length};
  const boxes=[];const fits=(x,y,w,r)=>{const bx=r?x:x-w;const hit=boxes.some(b=>bx<b[0]+b[2]&&bx+w>b[0]&&Math.abs(y-b[1])<3.4);if(!hit)boxes.push([bx,y,w]);return !hit};
  const order=[...c.places].sort((a,b)=>(picks.includes(b.id)?2:b.must?1:0)-(picks.includes(a.id)?2:a.must?1:0));
  let pins="",labels="";const lab={};
  order.forEach(p=>{const q=pos(p),on=picks.includes(p.id);const name=(MAPSHORT[p.id]||p.name.replace(/ \(.*/,"").split(",")[0])+(q.out?` · ${Math.round(hav(ctr,p))} km`:"");const w=name.length*2.05+5;const r=q.x+3+w<98;const l=q.x-3-w>2;
    if((on||p.must||q.out)&&(r||l)&&fits(r?q.x+3:q.x-3,q.y,w,r))lab[p.id]={r,name}});
  [...c.places].sort((a,b)=>(picks.includes(a.id)?1:0)-(picks.includes(b.id)?1:0)).forEach(p=>{const q=pos(p),on=picks.includes(p.id);
    pins+=`<button class="mpin ${on?"on":"t-"+tone(p.cat)}" style="left:${q.x}%;top:${q.y}%" data-act="openPlace" data-arg="${cid}:${p.id}" aria-label="${esc(p.name)}">${on?ic("check",12):""}</button>`;
    const L=lab[p.id];if(L)labels+=`<span class="mlbl ${L.r?"r":"l"}" style="${L.r?"left":"right"}:${L.r?q.x+2.6:100-q.x+2.6}%;top:${q.y}%">${esc(L.name)}</span>`});
  const pk=picks.map(i=>findPlace(cid,i)).filter(Boolean).map(pos);
  const route=pk.length>1?`<svg class="mroute" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${pk.map(q=>`${q.x},${q.y}`).join(" ")}"/></svg>`:"";
  const zs=MZ[cid]||{z:1,x:0,y:0};return `<div class="mapimg zoomable${zs.z>1.01?" zoomed":""}" data-mz="${cid}" style="aspect-ratio:${m.W}/${m.H}"><div class="mz-in" style="--z:${zs.z};transform:translate(${zs.x}px,${zs.y}px) scale(${zs.z})"><img class="mapbase" src="/photos/${id}" alt="Map of ${esc(c.name)}" loading="lazy" draggable="false">${route}${pins}${labels}</div><div class="im-zoom"><button class="round sm" aria-label="Zoom in" data-act="mzZoom" data-arg="in">${ic("plus",16)}</button><button class="round sm" aria-label="Zoom out" data-act="mzZoom" data-arg="out">${ic("minus",16)}</button><button class="round sm mz-reset" aria-label="Reset map" data-act="mzZoom" data-arg="reset" ${zs.z>1.01?"":"hidden"}>${ic("x",15)}</button></div></div><p class="credit" style="margin-top:2px">Map data © OpenStreetMap contributors · Wikimedia Maps</p>`;
}
function weatherChart(cid){
  const cl=CITYINFO[cid].clim;const m=new Date().getMonth();const W=340,H=150,top=16,bot=24,sc=v=>top+(46-v)/46*(H-top-bot);const bw=18,gap=(W-12*bw)/11;
  return `<svg viewBox="0 0 ${W} ${H}" class="wchart" role="img" aria-label="Typical temperatures by month">${cl.map(([mx,mn],i)=>{const x=i*(bw+gap);const now=i===m;
    return `<rect x="${x}" y="${sc(mx)}" width="${bw}" height="${sc(mn)-sc(mx)}" rx="9" class="${now?"w-now":"w-bar"}"/>${now?`<text x="${x+bw/2}" y="${sc(mx)-5}" text-anchor="middle" class="w-v">${mx}°</text><text x="${x+bw/2}" y="${sc(mn)+12}" text-anchor="middle" class="w-v">${mn}°</text>`:""}<text x="${x+bw/2}" y="${H-6}" text-anchor="middle" class="w-m ${now?"now":""}">${MONTHS[i][0]}</text>`}).join("")}</svg>`;
}
function pickCard(cid,p){return `<div class="pcard" role="button" tabindex="0" data-act="openPlace" data-arg="${cid}:${p.id}">${ph(pKey(cid,p.id),p.cat,"img",(p.gem?`<span class="tag t-butter">${ic("sparkle",12)} Hidden gem</span>`:catTag(p))+`<button class="pickmini" aria-pressed="${isPicked(cid,p.id)}" aria-label="${isPicked(cid,p.id)?"Remove from plan":"Add to plan"}" data-act="togglePick" data-arg="${cid}:${p.id}">${ic(isPicked(cid,p.id)?"check":"plus",16)}</button>`)}<b>${esc(p.name)}</b><span class="meta">${esc(p.area)} · ${dur(p.dur)}</span></div>`}
const SHOWN=6;
function viewList(){
  const cities=myCities();
  if(!cities.length)return `<header class="stack-s"><span class="eyebrow">Build trips your way</span><h1 class="h-display">Plans</h1></header><div class="stack-s"><label class="search" for="list-q">${ic("search")}<input id="list-q" data-field="list.q" value="${esc(UI.listQ||"")}" placeholder="Type a city to add" autocomplete="off"></label><div id="list-sug">${listSug()}</div></div><div class="empty">${EMPTY_ART}<p class="h2">Start with a city</p><p class="muted small" style="max-width:32ch">Add the cities you're heading to. Then explore each one, pick the places you want, and turn them into a trip.</p></div>`;
  const cur=cities.includes(UI.listCity)?UI.listCity:cities[0];const c=DATA[cur];const info=CITYINFO[cur]||{};const hi=HISTORY[cur]||{history:[],old:[]};const picks=picksOf(cur);const k=UI.listCat||null;const o={interests:S.profile.interests,budget:S.profile.budget};
  const m=new Date().getMonth();const cl=info.clim?info.clim[m]:null;
  let explore="";
  if(!k){const must=c.places.filter(p=>p.must),gems=c.places.filter(p=>p.gem),extra=c.places.filter(p=>["markets","experiences","nightlife"].includes(p.cat));
    explore=`<div class="stack"><div class="sec-head"><h3 class="h-sans" style="font-size:1.3rem">Must-see</h3><button class="link" data-act="listCat" data-arg="all">All places ${ic("arrow",16)}</button></div><div class="scroller">${must.map(p=>pickCard(cur,p)).join("")}</div></div>
    <div class="stack"><div class="sec-head"><h3 class="h-sans" style="font-size:1.3rem">Hidden gems</h3><button class="link" data-act="listCat" data-arg="gems">See all ${ic("arrow",16)}</button></div><div class="scroller">${gems.map(p=>pickCard(cur,p)).join("")}</div></div>
    <div class="stack"><div class="sec-head"><h3 class="h-sans" style="font-size:1.3rem">Taste of ${esc(c.name)}</h3><button class="link" data-act="listCat" data-arg="food">All food ${ic("arrow",16)}</button></div><div class="scroller">${c.dishes.map((d,i)=>dishCard(cur,d,i,"sq",false)).join("")}</div></div>
    <div class="stack"><h3 class="h-sans" style="font-size:1.3rem">Shop, see and do</h3><div class="scroller">${extra.map(p=>pickCard(cur,p)).join("")}</div></div>`}
  else if(k==="food"){explore=`<div class="sec-head"><h3 class="h-sans" style="font-size:1.3rem">Food in ${esc(c.name)}</h3><button class="link" data-act="listCat" data-arg="">Highlights ${ic("arrow",16)}</button></div><div class="grid2">${c.dishes.map((d,i)=>dishCard(cur,d,i,"sq",false)).join("")}</div><div class="rows">${c.food.filter(f=>S.profile.diet==="nonveg"||f.diet==="veg").map(f=>foodRow(cur,f)).join("")}</div>`}
  else{const list=c.places.filter(p=>k==="all"||(k==="gems"?p.gem:p.cat===k)).sort((a,b)=>score(b,o)-score(a,o));const shown=UI.listMore?list:list.slice(0,SHOWN);const label=(SHORTCUTS.find(x=>x[0]===k)||SHORTCUTS[0])[1];
    explore=`<div class="sec-head"><h3 class="h-sans" style="font-size:1.3rem">${esc(label)} in ${esc(c.name)}</h3><button class="link" data-act="listCat" data-arg="">Highlights ${ic("arrow",16)}</button></div>${list.length?`<div class="rows">${shown.map(p=>pickRow(cur,p)).join("")}</div>${list.length>SHOWN?`<button class="btn soft block" data-act="listMore">${UI.listMore?"Show fewer":`Show all ${list.length} places`}</button>`:""}`:`<p class="note">Nothing in this category for ${esc(c.name)} yet.</p>`}`}
  const more=`<div class="ch-more"><div class="ch-more-in">
      ${hi.old&&hi.old.length?`<div class="stack-s"><span class="eyebrow">${esc(c.name)} then</span><div class="scroller">${hi.old.map(([key,cap])=>`<figure class="oldph">${ph(key,"heritage","oimg")}<figcaption><b>${esc(cap)}</b>${CR[key]?`<span>${esc(CR[key])}</span>`:""}</figcaption></figure>`).join("")}</div></div>`:""}
      <div class="stack-s"><span class="eyebrow">History</span>${hi.history.map(t=>`<p class="ch-p">${esc(t)}</p>`).join("")}<p class="ch-p"><b>${esc(hi.today||"")}</b></p></div>
      <div class="stack-s"><span class="eyebrow">Weather through the year</span>${weatherChart(cur)}<span class="small muted">Typical daytime highs and night lows in °C. Best time to visit: ${info.season}.</span></div>
      <div class="grid2" style="gap:8px">${(info.facts||[]).map(([v,l,d,t])=>`<div class="fact-tile t-${t}"><span class="fv">${esc(v)}</span><b>${esc(l)}</b><span>${esc(d)}</span></div>`).join("")}</div>
      <div class="ch-strip"><div><span><small>Also called</small><b>${esc(info.alias||"—")}</b></span></div><div><span><small>Airport</small><b>${esc(info.air||"—")}</b></span></div><div><span><small>State</small><b>${esc(c.state)}</b></span></div></div>
      <div class="btn-row"><a class="btn soft" href="${hi.wiki}" target="_blank" rel="noopener">Read more on Wikipedia ${ic("arrow",16)}</a><button class="btn soft" data-act="openCity" data-arg="${cur}">Full city guide</button></div>
    </div></div>`;
  return `<section class="cityhero ph art-city-${cur}" data-ph="${cKey(cur)}" style="${phStyle(cKey(cur))}">
    <div class="ch-top"><div class="ch-tabs">${cities.map(id=>`<button class="glass-chip" aria-pressed="${id===cur}" data-act="listCity" data-arg="${id}">${esc(DATA[id].name)}</button>`).join("")}</div>
      <button class="round glass" aria-label="Add a city" data-act="listAdd">${ic("plus",20)}</button></div>
    <div class="ch-bottom">
      <span class="glass-pill">${ic("leaf",15)} ${picks.length?`Your plan · ${picks.length} picked`:`A curated ${esc(c.state)} city guide`}</span>
      <h1 class="ch-name">${esc(c.name)}</h1><span class="ch-sub">${esc(info.alias||c.state)}</span></div>
  </section>
  <section class="ch-card ${UI.cardOpen?"open":""}" id="chcard">
    <div class="ch-row">${picks.length?`<div class="stackthumbs">${picks.slice(0,3).map(id=>ph(pKey(cur,id),findPlace(cur,id).cat,"st")).join("")}</div>`:`<span class="ch-ava">${ic("pin",20)}</span>`}
      <div class="stack-s" style="gap:0;flex:1;min-width:0"><b>${esc(c.tag)}</b><span class="small muted">${picks.length?`${picks.length} place${picks.length>1?"s":""} in your plan`:`${esc(c.state)} · ${c.places.length} places · ${c.dishes.length} dishes`}</span></div>
      <button class="round ink morebtn" aria-expanded="${!!UI.cardOpen}" aria-label="More about ${esc(c.name)}" data-act="cardMore">${ic("up",18)}</button></div>
    <p class="ch-intro">${esc(c.intro)}</p>
    <div class="ch-strip"><div><span><small>Best season</small><b>${info.season||"—"}</b></span></div><div><span><small>Usual in ${MONTHS[m]}</small><b>${cl?`${cl[1]}°–${cl[0]}°C`:"—"}</b></span></div><div><span><small>Language</small><b>${info.lang||"—"}</b></span></div></div>
    ${more}
    ${picks.length?`<button class="btn ink block" data-act="tripFromPicks" data-arg="${cur}">Create a trip from ${picks.length} place${picks.length>1?"s":""}</button>`:""}
  </section>
  ${picks.length?`<section class="stack-s"><h2 class="h-sans">Your picks</h2><div class="stack" style="gap:8px">${picks.map((id,i)=>{const p=findPlace(cur,id);return `<div class="pickline"><span class="pk-n">${i+1}</span>${ph(pKey(cur,id),p.cat,"sgthumb")}<button class="pl-name" data-act="openPlace" data-arg="${cur}:${id}"><b>${esc(p.name)}</b><span class="small muted">${esc(p.area)} · ${dur(p.dur)}</span></button><button class="round sm" aria-label="Remove ${esc(p.name)}" data-act="togglePick" data-arg="${cur}:${id}">${ic("x",15)}</button></div>`}).join("")}</div></section>`:""}
  <section class="stack-l" style="gap:22px"><h2 class="h-sans">Explore ${esc(c.name)} by interest</h2><div class="shortcuts">${SHORTCUTS.map(([key,l,i,t])=>`<button class="sc" aria-pressed="${k===key}" data-act="listCat" data-arg="${k===key?"":key}"><span class="ico t-${t}">${ic(i,24)}</span>${l}</button>`).join("")}</div>
    ${explore}</section>
  <section class="stack"><div class="sec-head"><h2 class="h-sans">Map of ${esc(c.name)}</h2><span class="small muted">Tap a pin</span></div>
    ${mapHTML(cur,picks)}
    <div class="chips">${[...new Set(c.places.map(p=>p.cat))].map(cat=>`<span class="tag t-${tone(cat)}">${CATS[cat].short}</span>`).join("")}<span class="tag t-coral">${ic("check",11)} Your picks</span></div></section>
  <button class="link" style="color:var(--warn);align-self:center" data-act="rmListCity" data-arg="${cur}">${UI.confirm==="city:"+cur?`Tap again to remove ${esc(c.name)} and its picks`:`Remove ${esc(c.name)} from Plans`}</button>`;
}

function viewSaved(){
  const all=S.saved.filter(s=>s.kind!=="c"&&DATA[s.city]);const tab=UI.savedTab||"all";
  const list=all.filter(s=>tab==="all"||(tab==="places"?s.kind==="p":s.kind!=="p"));
  const item=s=>{if(s.kind==="p"){const p=findPlace(s.city,s.id);return p?placeRow(s.city,p,"",true):""}if(s.kind==="f"){const f=findFood(s.city,s.id);return f?foodRow(s.city,f,true):""}
    const d=DATA[s.city].dishes[Number(s.id)];return d?`<div class="row" role="button" tabindex="0" data-act="openDish" data-arg="${s.city}:${s.id}">${ph(dKey(s.city,s.id),dishArt(s.id),"thumb")}<div class="row-main"><div class="row-title">${dishMark(d)} ${esc(d.name)}</div><div class="row-meta">${esc(DATA[s.city].name)} · ${esc(d.where)}</div></div>${saveBtn(s.city,"d",s.id)}</div>`:""};
  return `<header class="stack-s"><span class="eyebrow">Your collection</span><h1 class="h-display">Saved</h1></header>
  <div class="seg">${[["all","All"],["places","Places"],["food","Food"]].map(([k,l])=>`<button aria-pressed="${tab===k}" data-act="savedTab" data-arg="${k}">${l}</button>`).join("")}</div>
  ${list.length?`<div class="rows">${list.map(item).join("")}</div>`:`<div class="empty">${EMPTY_ART}<p class="h2">Nothing saved yet</p><p class="muted small" style="max-width:32ch">Tap the bookmark on any place, dish or restaurant to keep it here.</p></div>`}`;
}
/* ================= Explore: universal search, UNESCO and the discovery feed ================= */
const UNESCO={"jaipur:amber":["Hill Forts of Rajasthan",2013],"jaipur:jantar":["The Jantar Mantar, Jaipur",2010],"jaipur:hawa":["Jaipur City, Rajasthan",2019],"jaipur:citypalace":["Jaipur City, Rajasthan",2019],"jaipur:johari":["Jaipur City, Rajasthan",2019],
 "ahmedabad:sidi":["Historic City of Ahmedabad",2017],"ahmedabad:bhadra":["Historic City of Ahmedabad",2017],"ahmedabad:walk":["Historic City of Ahmedabad",2017]};
Object.assign(UNESCO,window.__U12||{});
Object.assign(UNESCO,{"vadodara:champaner":["Champaner-Pavagadh Archaeological Park",2004]});

Object.assign(UNESCO,{"mumbai:rajabai":["Victorian Gothic and Art Deco Ensembles of Mumbai",2018],
 "ahmedabad:jamamasjid":["Historic City of Ahmedabad",2017],"ahmedabad:teendarwaza":["Historic City of Ahmedabad",2017],"ahmedabad:ranirupmati":["Historic City of Ahmedabad",2017],"ahmedabad:ahmadshah":["Historic City of Ahmedabad",2017],"ahmedabad:ranisipri":["Historic City of Ahmedabad",2017],"ahmedabad:sidibashir":["Historic City of Ahmedabad",2017],
 "jaipur:govinddevji":["Jaipur City, Rajasthan",2019],"jaipur:isarlat":["Jaipur City, Rajasthan",2019],"jaipur:tripolia":["Jaipur City, Rajasthan",2019]});
const isUnesco=(c,id)=>!!UNESCO[c+":"+id];
const allPlaces=()=>Object.values(DATA).flatMap(c=>c.places.map(p=>[c.id,p]));
const byRank=(a,b)=>rankVal(b[1])-rankVal(a[1]);
const PL=(c,id)=>{const p=findPlace(c,id);return p?[c,p]:null};
const pls=list=>list.map(([c,id])=>PL(c,id)).filter(Boolean);
const DREF=(c,name)=>{const i=DATA[c].dishes.findIndex(d=>d.name.toLowerCase().startsWith(name.toLowerCase()));return i>=0?[c,i]:null};
const drefs=list=>list.map(([c,n])=>DREF(c,n)).filter(Boolean);
const thingsToDo=c=>{const d=DATA[c];const must=d.places.filter(p=>p.must),act=d.places.filter(p=>!p.must&&["experiences","markets","nightlife","nature"].includes(p.cat)),rest=d.places.filter(p=>!p.must&&!act.includes(p));return [...must,...act,...rest].slice(0,12).map(p=>[c,p])};
const CITY_INTRO={
 jaipur:["Jaipur was planned in 1727 by Maharaja Sawai Jai Singh II, one of India's first planned cities, laid out in a grid of bazaars and painted pink in 1876 to welcome the Prince of Wales.","The old city is a UNESCO World Heritage Site. Give yourself one day for the forts of Amer, Jaigarh and Nahargarh on the hills to the north, and another for the walled city's palaces, observatory and bazaars. Evenings are for rooftop dinners and Raj Mandir cinema. October to March is the best time to visit; summers are fierce."],
 ahmedabad:["Founded in 1411 by Sultan Ahmed Shah on the Sabarmati river, Ahmedabad became India's first UNESCO World Heritage City in 2017.","The old city is a maze of pols, gated neighbourhoods of carved wooden houses, and its mosques mix Hindu, Jain and Islamic design. Gandhi built his ashram here, and modern masters like Le Corbusier, Louis Kahn and B.V. Doshi left buildings that architects travel to see. It's mostly vegetarian, and the food is sweet, tangy and cheap."],
 mumbai:["Mumbai grew from seven fishing islands joined by land reclamation into India's richest city, home to Bollywood, the stock exchange and twenty million people.","South Mumbai holds the Victorian Gothic and Art Deco buildings that UNESCO recognises, plus the Gateway of India and the ferry to Elephanta's cave temples. Go north for Bandra's sea face and street art, Juhu's beach and the Vipassana Pagoda. The monsoon from June to September is dramatic but wet; winter is the most comfortable time."],
 delhi:["Delhi has been rebuilt at least seven times over a thousand years, so Sultanate ruins, Mughal tombs and Lutyens' avenues sit within a few kilometres of each other.","Spend a day in Old Delhi for the Red Fort, Jama Masjid and the food lanes of Chandni Chowk, and another in New Delhi for Humayun's Tomb, India Gate and the museums. Mehrauli and Hauz Khas hide medieval ruins among cafes. October to March is best; winter mornings can be smoggy."],
 bengaluru:["Bengaluru began as Kempe Gowda's mud fort in 1537 and became a British cantonment, a garden city and finally India's tech capital.","Its charm is in the old neighbourhoods of Basavanagudi and Malleshwaram, where century-old tiffin rooms serve dosa and filter coffee, and in the big green lungs of Lalbagh and Cubbon Park. The weather is mild all year, and the evenings are for its breweries and live music."],
 surat:["Surat was the Mughal Empire's great port, where the English East India Company opened its first Indian trading post in 1612.","Today it cuts most of the world's diamonds and weaves much of India's cloth, but Gujaratis know it for its food: locho for breakfast, ghari on Chandani Padvo, undhiyu all winter and ponk in December. Start at the restored castle and Chauta Bazaar, eat your way through the old city, and end with sunset at Dumas Beach. Dandi, where Gandhi's Salt March ended, is an easy half-day trip."],
 vadodara:["Vadodara, or Baroda, was the capital of the Gaekwads, and Maharaja Sayajirao III turned it into a model city of palaces, gardens, museums and schools.","Spend a morning at Laxmi Vilas Palace and the Fatehsingh Museum's Raja Ravi Varma paintings, an afternoon in Sayaji Baug, and the evening by Sursagar Lake and the old-city bazaars. Take a day trip to the UNESCO site of Champaner-Pavagadh, or further to the Statue of Unity. Come in Navratri for the biggest Garba in Gujarat."],
 chennai:["Chennai, once Madras, grew around Fort St. George, the British East India Company's first major fortress in India, built in 1644.","It is the keeper of Tamil culture: Carnatic music, Bharatanatyam and some of the oldest temples in the country. Mylapore's temple streets, the long Marina beach and the shore temples of Mahabalipuram an hour south make a perfect three days. December brings the music season and the best weather."]
};
const ART=[
 {id:"x-unesco",tag:"unesco",kicker:"UNESCO",title:"World Heritage India",photo:"p-jaipur-jantar",unesco:1,
  intro:"A UNESCO World Heritage Site is a place the world has agreed is so important to human history or nature that it must be protected for everyone. India has more than 40 of them, from the Taj Mahal to the Western Ghats.",
  more:"UNESCO, the United Nations Educational, Scientific and Cultural Organization, keeps the World Heritage List under a treaty signed in 1972. Countries nominate their sites, and experts judge each one against ten criteria: is it a masterpiece of human creativity, does it show an exchange of ideas between cultures, is it an outstanding example of a type of building or landscape, or a natural wonder?\n\nOnce a site is listed, the country promises to protect it, and UNESCO can help with money and expertise if it is in danger. Being listed also brings visitors, which is why the sites in Musafir carry a UNESCO badge.\n\nIndia's sites cover rock-cut caves, temple towns, Mughal tombs, colonial cities, mountain railways, forests and whole historic cities. Below are the ones in the cities Musafir covers today.",
  wiki:"https://en.wikipedia.org/wiki/World_Heritage_Site",wiki2:["List of World Heritage Sites in India","https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_India"],
  items:()=>allPlaces().filter(([c,p])=>isUnesco(c,p.id))},
 {id:"x-raj",tag:"top",kicker:"Top 10",title:"Top 10 places in Rajasthan",photo:"p-jaipur-amber",
  intro:"Rajasthan is the land of kings: India's largest state, made of desert, forts and painted towns. These ten start in Jaipur, its capital.",
  more:"For a thousand years, Rajput clans ruled kingdoms here and built hill forts to defend them, six of which are now UNESCO sites together. The Mughals brought gardens and marble, and the British era added grand palaces that are now hotels. Jaipur is the easiest place to start: the forts of Amer, Jaigarh and Nahargarh guard the hills, while the pink walled city below has palaces, an observatory and some of India's best bazaars. Udaipur, Jodhpur and Jaisalmer are coming to Musafir soon.",
  wiki:"https://en.wikipedia.org/wiki/Rajasthan",items:()=>allPlaces().filter(([c])=>DATA[c].state==="Rajasthan").sort(byRank).slice(0,10)},
 {id:"x-palaces-india",tag:"historic",kicker:"Palaces",title:"Top 10 palaces and royal forts in India",photo:"p-jaipur-citypalace",
  intro:"From Jaipur's City Palace to Tipu Sultan's teak summer house, these are the royal homes you can walk through in Musafir's cities.",
  more:"India's palaces tell the story of who held power. Rajput kings built fort-palaces on hilltops for defence, the Mughals built palace-forts like Delhi's Red Fort with marble halls and gardens, and later maharajas built European-style palaces with ballrooms and billiard rooms. After independence many became museums or hotels, and some royal families still live in part of them.",
  wiki:"https://en.wikipedia.org/wiki/List_of_palaces_in_India",items:()=>pls([["jaipur","citypalace"],["jaipur","amber"],["delhi","redfort"],["jaipur","hawa"],["bengaluru","palace"],["jaipur","jalmahal"],["delhi","rashtrapati"],["bengaluru","tipu"],["jaipur","jaigarh"],["jaipur","nahargarh"]])},
 {id:"x-palaces-raj",tag:"historic",kicker:"Palaces",title:"Palaces and forts of Rajasthan",photo:"p-jaipur-hawa",
  intro:"Jaipur alone has a water palace, a palace of winds, and three hill forts linked by walls. Here they are in the order to see them.",
  more:"Rajasthan's royal buildings were designed for the desert: thick walls, jaali screens that cool the breeze, stepwells and water tanks, and courtyards facing away from the sun. Jaipur's kings, the Kachwahas, moved from Amer to the plains in 1727 but kept the hill forts as their treasury and last line of defence. Visit the forts early in the morning before the heat.",
  wiki:"https://en.wikipedia.org/wiki/Hill_Forts_of_Rajasthan",items:()=>pls([["jaipur","amber"],["jaipur","citypalace"],["jaipur","hawa"],["jaipur","jaigarh"],["jaipur","nahargarh"],["jaipur","jalmahal"],["jaipur","sisodia"]])},
 {id:"x-veg15",tag:"food",kicker:"Vegetarian",title:"15 vegetarian dishes India loves",photo:"d-mumbai-1",
  intro:"India has more vegetarians than the rest of the world put together. Here are fifteen meat-free dishes to try, and where to eat each one.",
  more:"Vegetarian cooking in India isn't a substitute for meat; it's its own tradition, shaped by Jain, Hindu and Buddhist beliefs and by what grows locally. Gujarat and Rajasthan cook with gram flour, yoghurt and dried beans; the south uses rice, lentils, coconut and tamarind; Mumbai's street food was invented for mill workers on the go. Tap any dish to see the restaurants known for it.",
  dishRefs:()=>drefs([["jaipur","Dal baati"],["mumbai","Pav bhaji"],["bengaluru","Masala dosa"],["delhi","Chole bhature"],["ahmedabad","Gujarati thali"],["chennai","Idli"],["mumbai","Vada pav"],["jaipur","Pyaaz kachori"],["ahmedabad","Khaman"],["bengaluru","Bisi bele"],["delhi","Aloo chaat"],["mumbai","Misal"],["chennai","Ven pongal"],["ahmedabad","Undhiyu"],["jaipur","Ker sangri"]])},
 {id:"x-nonveg",tag:"food",kicker:"Non-veg",title:"Meat and seafood classics",photo:"d-delhi-5",
  intro:"Butter chicken, Chettinad pepper chicken, laal maas and Bombay duck: the dishes that meat-lovers cross cities for.",
  more:"India's meat dishes follow its history. Delhi's kebabs and nihari come from Mughal kitchens; Rajasthan's laal maas from Rajput hunts; Mumbai's seafood from the Koli fisherfolk and Mangalorean cooks; Chennai's Chettinad food from a merchant community famous for its spice trade. Tap a dish to see where locals eat it.",
  dishRefs:()=>drefs([["delhi","Butter chicken"],["chennai","Chettinad"],["jaipur","Laal maas"],["mumbai","Bombil"],["delhi","Nihari"],["chennai","Chicken 65"],["mumbai","Berry pulao"],["bengaluru","Donne"],["mumbai","Prawns"],["delhi","Seekh"],["chennai","Kothu"],["mumbai","Kheema"]])},
 {id:"x-sweets",tag:"food",kicker:"Sweets",title:"India's sweet tooth",photo:"d-jaipur-4",
  intro:"Ghewar, jalebi, Mysore pak and kulfi: one sweet from every city, and the shops that do it best.",
  more:"Indian sweets are made from milk, ghee, sugar, jaggery and flour, and every festival has its own. Many shops have been run by the same family for over a century and still make each batch by hand in the early morning.",
  dishRefs:()=>drefs([["jaipur","Ghewar"],["delhi","Jalebi"],["bengaluru","Mysore pak"],["jaipur","Kesar kulfi"],["delhi","Daulat"],["jaipur","Mawa"],["delhi","Kulfi"],["chennai","Rose milk"]])},
 {id:"x-unesco-colonial",tag:"historic",kicker:"Architecture",title:"Gothic, Deco and Indo-Saracenic",photo:"p-mumbai-csmt",
  intro:"The British left India a strange and beautiful architecture: Gothic railway stations, Art Deco seafronts and courts with Mughal domes.",
  more:"In the late 1800s, British architects in Bombay and Madras built in Victorian Gothic, then invented Indo-Saracenic, mixing European plans with Indian domes, arches and jaalis. In the 1930s Bombay's Marine Drive filled with Art Deco apartments. Mumbai's Victorian and Art Deco ensemble and CSMT station are now UNESCO sites.",
  items:()=>pls([["mumbai","csmt"],["mumbai","rajabai"],["mumbai","marine"],["mumbai","tajhotel"],["mumbai","csmvs"],["chennai","highcourt"],["chennai","govtmuseum"],["mumbai","bhaudaji"],["bengaluru","vidhana"],["delhi","rashtrapati"]])},
 {id:"x-historic",tag:"historic",kicker:"History",title:"10 historic places in India",photo:"p-delhi-qutub",
  intro:"A thousand years of Indian history in ten places, from a 12th-century minaret to a 20th-century presidential palace.",
  more:"These are the heritage sites Musafir's travellers rank highest. Each tells part of the story: Sultanate Delhi, Mughal power, Rajput forts and colonial cities.",
  items:()=>allPlaces().filter(([,p])=>p.cat==="heritage").sort(byRank).slice(0,10)},
 {id:"x-temples",tag:"temples",kicker:"Spiritual",title:"Temples, mosques and churches worth the trip",photo:"p-chennai-kapaleeshwarar",
  intro:"Places of worship that welcome visitors, from Chennai's Kapaleeshwarar to Delhi's Bangla Sahib langar.",
  more:"Dress modestly, remove shoes where asked and cover your head at gurudwaras and dargahs. Many temples close in the afternoon, so mornings and evenings are the best times to visit.",
  items:()=>allPlaces().filter(([,p])=>p.cat==="spiritual").sort(byRank)},
 {id:"x-stepwells",tag:"historic",kicker:"Architecture",title:"Stepwells of western India",photo:"p-ahmedabad-adalaj",
  intro:"Stepwells were built to reach water in the dry season, and became cool, carved underground palaces.",
  more:"Gujarat and Rajasthan have thousands of stepwells, called vav or baori. Women gathered here to fetch water and escape the heat, so many are decorated like temples. Adalaj near Ahmedabad and Panna Meena ka Kund in Jaipur are two of the most beautiful.",
  items:()=>allPlaces().filter(([,p])=>["panna","adalaj","dadaharir"].includes(p.id))},
 {id:"x-gems",tag:"gems",kicker:"Hidden gems",title:"Hidden gems across India",photo:"p-delhi-agrasen",
  intro:"Ten quieter places in every city: stepwells without crowds, artists' villages and old neighbourhoods most tours skip.",
  more:"Hidden gems are places locals love but tourists rarely find. They're less crowded, often free, and best visited early.",
  items:()=>allPlaces().filter(([,p])=>p.gem)},
 {id:"x-nature",tag:"nature",kicker:"Outdoors",title:"Lakes, gardens and sea views",photo:"p-bengaluru-lalbagh",
  intro:"Bengaluru's botanical gardens, Mumbai's sea face and Chennai's long beach: the green and blue side of India's cities.",
  more:"Indian cities are busy, but each has its escapes. Go early for birds and cool air, or at sunset for the views.",
  items:()=>allPlaces().filter(([,p])=>p.cat==="nature")},
 {id:"x-markets",tag:"markets",kicker:"Shopping",title:"Bazaars and night markets",photo:"p-jaipur-johari",
  intro:"Jewellers' lanes, silver streets and night markets: where to shop and how to bargain.",
  more:"In old bazaars, start at about half the asking price and settle in between. Many markets close on one weekday, and most come alive after 5 PM.",
  items:()=>allPlaces().filter(([,p])=>p.cat==="markets")},
 {id:"x-mughal",tag:"historic",kicker:"History",title:"Mughal Delhi",photo:"p-delhi-humayun",
  intro:"The Mughal emperors made Delhi their capital, and left a fort, a great mosque, a garden tomb and a bazaar that still run as they did.",
  more:"Shah Jahan built Shahjahanabad, now Old Delhi, in 1639, with the Red Fort, the Jama Masjid and Chandni Chowk as its spine. Humayun's Tomb, built by his widow in 1570, was the first great Mughal garden tomb and the model for the Taj Mahal.",
  wiki:"https://en.wikipedia.org/wiki/Mughal_architecture",items:()=>pls([["delhi","redfort"],["delhi","jamamasjid"],["delhi","humayun"],["delhi","chandnichowk"],["delhi","safdarjung"],["delhi","puranaqila"]])},
 {id:"x-sea",tag:"nature",kicker:"By the sea",title:"Sea-facing India",photo:"p-mumbai-marine",
  intro:"Sunsets on Marine Drive, fishing boats at Kasimedu and a shore temple at Mahabalipuram.",
  more:"India's coastal cities live by the sea. Swimming is rarely safe on city beaches, but walking them at dawn or dusk is a ritual.",
  items:()=>pls([["mumbai","marine"],["mumbai","bandra"],["mumbai","gateway"],["mumbai","juhu"],["mumbai","worlifort"],["chennai","marina"],["chennai","elliots"],["chennai","mahabalipuram"],["chennai","kasimedu"]])},
 {id:"x-breakfast",tag:"food",kicker:"Food",title:"Legendary breakfasts",photo:"f-bengaluru-ctr",
  intro:"Dosa in Bengaluru, kachori in Jaipur, fafda in Ahmedabad and bun maska in Mumbai: the places worth waking up early for.",
  more:"Indian breakfasts are regional and fiercely loyal. Many of these places open at dawn and sell out by late morning.",
  food:()=>Object.values(DATA).flatMap(cc=>cc.food.filter(f=>f.meals.includes("breakfast")&&f.price<=1).slice(0,5).map(f=>[cc.id,f]))},
 {id:"x-street",tag:"food",kicker:"Street food",title:"A street food trail",photo:"f-mumbai-ashok",
  intro:"Chaat carts, kebab lanes, beach stalls and night markets across six cities.",
  more:"Eat where the queue is longest, choose cooked and hot over cut and raw, and carry small change. Most stalls are cash or UPI only.",
  food:()=>Object.values(DATA).flatMap(cc=>cc.food.filter(f=>f.type==="Street food").map(f=>[cc.id,f]))}
];
["jaipur","ahmedabad","surat","vadodara","mumbai","delhi","bengaluru","chennai"].forEach(c=>{const d=DATA[c];const [i1,i2]=CITY_INTRO[c];
 ART.push({id:"x-do-"+c,tag:"top",kicker:"Things to do",title:`Things to do in ${d.name}`,photo:cKey(c),intro:i1,more:i2,wiki:`https://en.wikipedia.org/wiki/${d.name}`,items:()=>thingsToDo(c)});
 ART.push({id:"x-dish-"+c,tag:"food",kicker:"Food",title:`${d.dishes.length} dishes to eat in ${d.name}`,photo:dKey(c,0),intro:`The dishes ${d.name} is known for, from breakfast to late night, with ${d.food.length} places to eat them.`,more:`Each dish below links to the restaurants and stalls known for it. Many of the best are cash-only, open early or sell out by afternoon, so check the hours. Vegetarian dishes are marked with a green dot.`,dishes:c})});
const EXC=ART;
const EX_TONE={unesco:"butter",top:"coral",historic:"peach",temples:"butter",gems:"butter",nature:"sage",markets:"coral",food:"peach",itineraries:"sage"};
const OPTS=[["all","For you","sparkle"],["top","Top 10","star"],["historic","Historic","landmark"],["temples","Temples","diya"],["food","Food","utensils"],["gems","Hidden gems","sparkle"],["nature","Nature","leaf"],["markets","Markets","bag"],["itineraries","Itineraries","route"]];
function excPhoto(x){if(x.photo&&PH[x.photo])return x.photo;if(x.dishes)return dKey(x.dishes,0);if(x.dishRefs){const r=x.dishRefs()[0];return dKey(r[0],r[1])}if(x.food){const f=x.food()[0];return fKey(f[0],f[1].id)}const it=x.items()[0];return pKey(it[0],it[1].id)}
function excCount(x){return x.dishes?`${DATA[x.dishes].dishes.length} dishes`:x.dishRefs?`${x.dishRefs().length} dishes`:x.food?`${x.food().length} places to eat`:`${x.items().length} places`}
const readMin=x=>Math.max(1,Math.round(((x.intro||"")+" "+(x.more||"")).split(/\s+/).length/200)+1);
function placeTags(c,p){const t=[];if(isUnesco(c,p.id))t.push("unesco");if(p.cat==="heritage")t.push("historic");if(p.cat==="spiritual")t.push("temples");if(p.gem)t.push("gems");if(p.cat==="nature")t.push("nature");if(p.cat==="markets")t.push("markets");if(p.must)t.push("top");return t}
const FEED_SEED=Math.random();
function seeded(arr,salt){let x=Math.floor((FEED_SEED+salt)*1e6)||1;const r=()=>{x=(x*16807)%2147483647;return x/2147483647};const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function feedItems(tag){
  const H1=[200,150,230,170,190,160];let ci=0;
  const colls=[...EXC.map(x=>({x,tags:[x.tag]})),...FEATURED.map(f=>({f,tags:[f.type==="plan"?"itineraries":f.type==="gems"?"gems":f.type==="food"?"food":"top"]}))].filter(o=>tag==="all"||o.tags.includes(tag));
  return seeded(colls,1).map(o=>{const h=H1[ci++%6];
    if(o.x){const x=o.x,k=excPhoto(x);return{h:h+130,html:`<button class="art-card" data-act="openColl" data-arg="${x.id}"><span class="ph art-${artFor(k)} art-img" data-ph="${k}" style="${phStyle(k)};height:${h}px"><span class="tag t-${EX_TONE[x.tag]}">${x.tag==="unesco"?ic("laurel",12)+" ":""}${esc(x.kicker)}</span></span><span class="art-tx"><b>${esc(x.title)}</b><span class="art-ex">${esc(x.intro||"")}</span><span class="art-meta">${excCount(x)} · ${readMin(x)} min read</span></span></button>`}}
    const f=o.f;return{h:h+130,html:`<button class="art-card" data-act="openColl" data-arg="${f.id}"><span class="ph art-${artFor(f.photo)} art-img" data-ph="${f.photo}" style="${phStyle(f.photo)};height:${h}px"><span class="tag t-${FEAT_TONE[f.type]}">${esc(f.kicker)}</span></span><span class="art-tx"><b>${esc(f.title)}</b><span class="art-ex">${esc(f.desc)}</span><span class="art-meta">${ic("pin",12)} ${esc(DATA[f.city].name)}</span></span></button>`}});
}
function masonryHTML(items){const cols=[[],[]],h=[0,0];items.forEach(it=>{const c=h[0]<=h[1]?0:1;cols[c].push(it.html);h[c]+=it.h+12});return `<div class="masonry">${cols.map(c=>`<div class="col">${c.join("")}</div>`).join("")}</div>`}
function unescoHTML(){
  const sites={};allPlaces().forEach(([c,p])=>{const u=UNESCO[c+":"+p.id];if(u){(sites[u[0]]=sites[u[0]]||{year:u[1],city:c,pl:[]}).pl.push([c,p])}});
  return `<div class="stack">${Object.entries(sites).map(([name,s])=>`<div class="panel stack-s"><div class="sec-head" style="align-items:flex-start"><span class="stack-s" style="gap:2px"><b style="font-size:1.05rem">${esc(name)}</b><span class="small muted">${esc(DATA[s.city].name)} · inscribed ${s.year}</span></span><span class="tag t-butter">${s.pl.length} place${s.pl.length>1?"s":""}</span></div>
    <div class="rows">${s.pl.map(([c,p])=>`<div class="row" role="button" tabindex="0" data-act="openPlace" data-arg="${c}:${p.id}">${ph(pKey(c,p.id),p.cat,"thumb")}<div class="row-main"><div class="row-title">${esc(p.name)}</div><div class="row-meta">${esc(p.area)} · ${dur(p.dur)}</div></div>${saveBtn(c,"p",p.id)}</div>`).join("")}</div></div>`).join("")}</div>`;
}
function viewExplore(){
  const q=UI.q.trim();const tag=UI.exTag||"all";const uk="p-jaipur-jantar";
  const uniCount=Object.keys(UNESCO).length;
  return `<header class="stack-s"><span class="eyebrow">Discover India</span><h1 class="h-display">Explore</h1></header>
  <div class="stack">
    <div class="searchbar"><label class="search" for="ex-q">${ic("search")}<input id="ex-q" data-field="ui.q" value="${esc(UI.q)}" placeholder="Search cities, places, dishes, restaurants" autocomplete="off" enterkeyhint="search"></label>
      <button class="filterbtn" aria-label="Filter search" aria-pressed="${UI.showFilter}" data-act="toggleFilter">${ic("sliders",20)}</button></div>
    <div class="chips" id="scope" ${UI.showFilter?"":"hidden"}>${[["all","Everything"],["cities","Cities"],["places","Places"],["food","Food"]].map(([k,l])=>`<button class="chip" aria-pressed="${UI.scope===k}" data-act="scope" data-arg="${k}">${l}</button>`).join("")}</div>
  </div>
  <div id="search-results" class="stack-l" ${q?"":"hidden"}>${q?searchHTML():""}</div>
  <div id="ex-feed" class="stack-l" style="gap:20px" ${q?"hidden":""}>
    <button class="unesco-hero ph art-heritage" data-ph="${uk}" style="${phStyle(uk)}" aria-pressed="${tag==="unesco"}" data-act="openColl" data-arg="x-unesco">
      <span class="in"><span class="u-badge">${ic("laurel",18)} UNESCO</span><span class="u-title">World Heritage India</span><span class="u-sub">What UNESCO protects, and ${uniCount} sites to visit</span></span>${ic("arrow",20)}</button>
    <div class="scroller chip-row">${OPTS.map(([k,l,i])=>`<button class="chip opt" aria-pressed="${tag===k}" data-act="exTag" data-arg="${k}">${ic(i,15)} ${l}</button>`).join("")}</div>
    ${tag!=="all"&&tag!=="unesco"?`<h2 class="h-sans">${esc((OPTS.find(o=>o[0]===tag)||OPTS[0])[1])}</h2>`:""}
    ${masonryHTML(feedItems(tag))}
    <p class="small muted" style="text-align:center">More of India is on the way: ${SOON.slice(0,5).join(", ")} and more.</p>
  </div>`;
}

function viewAlerts(){
  const now=Date.now();const lead=S.settings.lead;const list=allReminders().filter(r=>r.start.getTime()>=now-30*60000).slice(0,40);const noDate=S.trips.filter(t=>!t.opts.date);
  const groups={};const t0=today0();
  list.forEach(r=>{const d=new Date(r.start);d.setHours(0,0,0,0);const diff=Math.round((d-t0)/864e5);const key=diff===0?"Today":diff===1?"Tomorrow":d.toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"short"});(groups[key]=groups[key]||[]).push(r)});
  return `${pageTop("Notifications","home")}
  <header class="stack-s"><h1 class="h-display">Notifications</h1><p class="muted">${S.settings.remind?`Reminders arrive ${lead} minutes before each stop. You can change this in Profile.`:"Trip reminders are off."}</p></header>
  ${!S.settings.remind?`<button class="btn soft" data-act="nav" data-arg="me">Turn on reminders in Profile</button>`:""}
  ${S.settings.remind&&list.length?Object.entries(groups).map(([g,rs])=>`<section class="stack-s"><span class="eyebrow">${esc(g)}</span><div class="stack">${rs.map(r=>`<button class="alert" data-act="openTripDay" data-arg="${r.t.id}:${r.i}"><span class="al-time">${clock(r.at)}</span><span class="stack-s" style="min-width:0;flex:1"><b>${esc(r.title)}</b><span class="small muted">Starts ${clock(r.start)} · ${esc(r.note)}</span></span></button>`).join("")}</div></section>`).join(""):""}
  ${S.settings.remind&&!list.length?`<div class="empty">${EMPTY_ART}<p class="h2">No reminders coming up</p><p class="muted small" style="max-width:32ch">Plans with a start date send a reminder before every stop.</p></div>`:""}
  ${noDate.length?`<section class="panel stack-s"><span class="eyebrow">Add dates to get reminders</span>${noDate.map(t=>`<button class="link" style="justify-content:space-between" data-act="openTrip" data-arg="${t.id}">${esc(DATA[t.city].name)}, ${t.days.length} day${t.days.length>1?"s":""} ${ic("arrow",16)}</button>`).join("")}</section>`:""}
  <p class="small muted">Reminders show here inside the app. Alerts on your phone's lock screen will need the installed app.</p>`;
}

function viewCity(){
  const c=DATA[UI.city];const tabs=[["overview","Overview"],["places","Places"],["food","Food"],["phrases","Phrases"],["know","Know"]];
  const sv=isSaved(c.id,"c",c.id);let body="";
  if(UI.gtab==="overview"){
    const must=c.places.filter(p=>p.must),gems=c.places.filter(p=>p.gem);
    const extra=c.places.filter(p=>["markets","experiences","nightlife"].includes(p.cat));
    body=`<section class="stack"><div class="sec-head"><h2 class="h2">Must-see</h2><button class="link" data-act="gtab" data-arg="places">All places ${ic("arrow",16)}</button></div><div class="scroller">${must.map(p=>placeCard(c.id,p)).join("")}</div></section>
    <section class="stack"><h2 class="h2">Hidden gems</h2><div class="scroller">${gems.map(p=>placeCard(c.id,p)).join("")}</div></section>
    <section class="stack"><div class="sec-head"><h2 class="h2">Taste of ${esc(c.name)}</h2><button class="link" data-act="gtab" data-arg="food">All food ${ic("arrow",16)}</button></div><div class="scroller">${c.dishes.map((d,i)=>(S.profile.diet==="nonveg"||d.veg)?dishCard(c.id,d,i,"sq",false):"").join("")}</div></section>
    <section class="stack"><h2 class="h2">Shop, see and do</h2><div class="rows">${extra.map(p=>placeRow(c.id,p,"")).join("")}</div></section>`;
  }else if(UI.gtab==="places"){
    const cats=[...new Set(c.places.map(p=>p.cat))];
    const filters=[["foryou","For you"],["all","All"],...cats.map(k=>[k,CATS[k].short]),["gems","Hidden gems"]];
    const o={interests:S.profile.interests,budget:S.profile.budget};let list=c.places;
    if(UI.cat==="foryou")list=[...list].sort((a,b)=>score(b,o)-score(a,o));else if(UI.cat==="gems")list=list.filter(p=>p.gem);else if(UI.cat!=="all")list=list.filter(p=>p.cat===UI.cat);
    body=`<div class="scroller chip-row" role="toolbar" aria-label="Filter places">${filters.map(([k,l])=>`<button class="chip" aria-pressed="${UI.cat===k}" data-act="cat" data-arg="${k}">${l}</button>`).join("")}</div>
      <div class="rows">${list.map(p=>placeRow(c.id,p,UI.cat==="foryou"&&S.profile.interests.includes(p.cat)?`Matches your interest in ${CATS[p.cat].label.toLowerCase()}`:"")).join("")}</div>`;
  }else if(UI.gtab==="food"){
    const vegOnly=S.profile.diet!=="nonveg";const foods=c.food.filter(f=>UI.foodAll||!vegOnly||f.diet==="veg");
    const street=foods.filter(f=>foodGroup(f)==="street"),rest=foods.filter(f=>foodGroup(f)!=="street");
    body=`<section class="stack"><h2 class="h2">Famous local dishes</h2><div class="grid2">${c.dishes.map((d,i)=>dishCard(c.id,d,i,"sq",false)).join("")}</div></section>
      ${vegOnly?`<p class="note">${UI.foodAll?"Showing every place, including ones that serve meat.":"Showing pure-veg places, based on your food preference."} <button class="link" data-act="foodAll">${UI.foodAll?"Pure-veg only":"Show all"}</button></p>`:""}
      ${street.length?`<section class="stack-s"><h2 class="h2">Street food & night markets</h2><div class="rows">${street.map(f=>foodRow(c.id,f)).join("")}</div></section>`:""}
      <section class="stack-s"><h2 class="h2">Restaurants, thalis & sweet shops</h2><div class="rows">${rest.map(f=>foodRow(c.id,f)).join("")}</div></section>`;
  }else if(UI.gtab==="phrases"){
    const groups=[...new Set(c.phrases.map(p=>p.g))];
    body=`<p class="muted small">Useful ${esc(c.langName)}. Copy a phrase into a message, or show the screen to someone.</p>`+groups.map(g=>`<section class="panel"><span class="eyebrow">${esc(g)}</span>${c.phrases.filter(p=>p.g===g).map(p=>`<div class="phrase"><div style="flex:1;min-width:0"><div class="en">${esc(p.en)}</div><div class="local ${c.lang}" lang="${c.lang}">${esc(p.local)}</div><div class="tr">${esc(p.tr)}</div></div><button class="round sm" aria-label="Copy phrase" data-act="copy" data-copy="${esc(p.local+" ("+p.tr+")")}">${ic("copy",16)}</button></div>`).join("")}</section>`).join("");
  }else{
    body=`<section class="stack"><h2 class="h2">Good to know</h2><div class="stack">${c.tips.map((t,i)=>`<div class="tip" style="background:var(--${["sage","butter","blue","lav","peach"][i%5]})">${ic("check",16)}<span>${esc(t)}</span></div>`).join("")}</div></section>
     ${photoCredits(c)}<section class="panel stack"><span class="eyebrow">Emergency numbers, all of India</span>${[["112","Emergency (police, fire, ambulance)"],["108","Ambulance"],["1363","Tourist helpline"]].map(([n,l])=>`<div style="display:flex;align-items:center;gap:12px"><b style="font:400 1.5rem var(--serif);min-width:3.2ch;user-select:all">${n}</b><span class="small" style="flex:1">${l}</span><button class="round sm" aria-label="Copy ${n}" data-act="copy" data-copy="${n}">${ic("copy",16)}</button></div>`).join("")}</section>`;
  }
  return `<section class="hero ph art-city-${c.id}" data-ph="${cKey(c.id)}" style="${phStyle(cKey(c.id))}">
    <div class="top"><button class="round glass" aria-label="Back" data-act="back">${ic("back")}</button><span class="sp"></span></div>
    <div class="in"><span class="loc">${ic("pin",15)} ${esc(c.state)}, India</span><span class="name">${esc(c.name)}</span><span style="opacity:.92">${esc(c.tag)}</span></div></section>
  <div class="stack"><p style="font-size:1.02rem">${esc(c.intro)}</p><div class="btn-row"><button class="btn" data-act="startPlan" data-arg="${c.id}">${ic("map",18)} Create a trip</button><button class="btn soft" data-act="addCity" data-arg="${c.id}">${ic(inList(c.id)?"check":"plus",18)} ${inList(c.id)?"In Plans":"Add to Plans"}</button></div></div>
  <div class="tabs" role="tablist">${tabs.map(([k,l])=>`<button role="tab" aria-selected="${UI.gtab===k}" data-act="gtab" data-arg="${k}">${l}</button>`).join("")}</div>
  <div class="stack-l" style="gap:28px">${body}</div>`;
}

function photoCredits(c){const keys=[cKey(c.id),...c.places.map(p=>pKey(c.id,p.id)),...c.dishes.map((d,i)=>dKey(c.id,i)),...c.food.map(f=>fKey(c.id,f.id))].filter(k=>CR[k]);
  if(!keys.length)return"";const name=k=>k===cKey(c.id)?"Cover":k.startsWith("p-")?findPlace(c.id,k.split("-").slice(2).join("-")).name:k.startsWith("d-")?c.dishes[Number(k.split("-").pop())].name:findFood(c.id,k.split("-").slice(2).join("-")).name;
  return `<details class="panel"><summary class="eyebrow" style="cursor:pointer">Photo credits</summary><p class="small muted" style="margin-top:8px">Photos from Wikimedia Commons, used under their free licences.</p><ul class="small muted" style="padding-left:18px;margin:8px 0 0;display:flex;flex-direction:column;gap:4px">${keys.map(k=>`<li>${esc(name(k))}: ${esc(CR[k])}</li>`).join("")}</ul></details>`}
function tripCard(t){
  const c=DATA[t.city];const n=t.days.length;const g=GROUPS.find(x=>x[0]===t.opts.group);
  const stops=t.days.reduce((a,d)=>a+d.items.filter(x=>x.k==="place").length,0);
  return `<button class="trip" data-act="openTrip" data-arg="${t.id}">${ph(cKey(c.id),"city-"+c.id,"thumb")}<span class="stack-s" style="flex:1;min-width:0"><span class="eyebrow">${t.opts.date?esc(dayLabel(t,0)):`${n} day${n>1?"s":""}`}</span><span class="h2">${esc(c.name)}</span><span class="small muted">${n} day${n>1?"s":""} · ${stops} stops · ${g?g[1]:""}</span></span>${ic("arrow",18)}</button>`;
}
function viewTrips(){
  return `<header class="stack-s"><span class="eyebrow">Only on this phone</span><h1 class="h-display">My Trips</h1></header>
  ${S.trips.length?`<button class="btn block" data-act="startPlan" data-arg="${S.recent[0]||""}">${ic("plus",18)} New trip</button>`:""}
  ${S.trips.length?`<div class="stack">${S.trips.map(t=>`<div class="stack-s">${tripCard(t)}<div style="display:flex;justify-content:flex-end"><button class="link" style="color:var(--warn)" data-act="delTrip" data-arg="${t.id}">${UI.confirm==="trip:"+t.id?"Tap again to delete":"Delete"}</button></div></div>`).join("")}</div>
`:
  `<div class="empty">${EMPTY_ART}<p class="h2">No trips yet</p><p class="muted small" style="max-width:30ch">Create a trip here, or pick places in Plans and turn them into one.</p><button class="btn" data-act="startPlan" data-arg="${S.recent[0]||"jaipur"}">Create a trip</button></div>`}`;
}
function dayCats(t,day){const s=[];day.items.forEach(it=>{if(it.k==="place"){const l=CATS[findPlace(t.city,it.id).cat].short;if(!s.includes(l))s.push(l)}});s.push("Food");return s.slice(0,4).join(", ")}
const pad2=n=>String(n).padStart(2,"0");
function viewTrip(){
  const t=S.trips.find(x=>x.id===UI.tripId);if(!t){UI.view="trips";return viewTrips()}
  const c=DATA[t.city];if(UI.day>=t.days.length)UI.day=0;const g=GROUPS.find(x=>x[0]===t.opts.group);
  const pills=`<div class="daypills" role="tablist"><button class="daypill" aria-pressed="${UI.day===-1}" data-act="day" data-arg="-1"><b>${ic("layers",16)}</b><small>All days</small></button>${t.days.map((d,i)=>`<button class="daypill" role="tab" aria-pressed="${UI.day===i}" data-act="day" data-arg="${i}"><b>Day ${pad2(i+1)}</b><small>${esc(dayLabel(t,i)||dayTitle(t,d))}</small></button>`).join("")}</div>`;
  const head=`<div class="trip-head"><svg class="deco" viewBox="0 0 108 140" aria-hidden="true" style="color:var(--sage-ink)">${ROUTE_ART.replace(/^<svg[^>]*>|<\/svg>$/g,"")}</svg><span class="eyebrow" style="color:var(--sage-ink)">Your trip</span><h1 class="h1">${esc(c.name)}, ${t.days.length} day${t.days.length>1?"s":""}</h1><div class="meta"><span>${g?g[1]:""}${(t.opts.adults||1)+(t.opts.kids||0)>1?` · ${(t.opts.adults||1)+(t.opts.kids||0)} people`:""}</span><span>${t.opts.evenings?"Evenings only":PACES[t.opts.pace].label+" pace"}</span><span>${BUDGETS[t.opts.budget].label}</span><label class="trip-date">${ic("calendar",14)}<input type="date" data-field="trip.date" value="${esc(t.opts.date||"")}" aria-label="Trip start date"></label></div></div>`;
  const top=`<div class="sec-head" style="align-items:center"><button class="round" aria-label="Back to plans" data-act="nav" data-arg="trips">${ic("back")}</button><span style="flex:1"></span>${UI.day>=0?`<button class="chip" aria-pressed="${UI.edit}" data-act="editMode">${ic(UI.edit?"check":"edit",16)} ${UI.edit?"Done":"Edit day"}</button>`:""}</div>`;
  const est=estimate(t);const estHTML=`<div class="est"><div class="sec-head" style="align-items:flex-start"><span class="stack-s" style="gap:2px"><span class="eyebrow" style="color:var(--sage-ink)">Estimated spend</span><b class="h2">${inr(est.low)}–${inr(est.high)}</b><span class="small">per person${est.people>1?` · ${inr(est.glow)}–${inr(est.ghigh)} for ${est.people}`:""}</span></span><span class="tag t-butter">≈ ${inr(est.perDay)} a day</span></div><div class="chips"><span class="tag t-coral">Tickets ${inr(est.tickets)}</span><span class="tag t-butter">Food ${inr(est.food)}</span><span class="tag t-blue">Local travel ${inr(est.travel)}</span></div><span class="small muted">Rough figures, not counting your stay or shopping. They update as you edit the plan.</span></div>`;
  if(UI.day===-1){
    return `${top}${head}${estHTML}${pills}<div class="stack">${t.days.map((d,i)=>{const rows=retime(t,d);return `<div class="overview-day"><span class="daylabel">DAY ${pad2(i+1)}${dayLabel(t,i)?" · "+esc(dayLabel(t,i)).toUpperCase():""}</span><h2 class="h2">${esc(dayTitle(t,d))}</h2>${rows.map(r=>`<div class="ov-row"><span>${fmt(r.start)}</span><span>${r.it.k==="meal"?`<span class="muted">${MEALDEF[r.it.meal].label} ·</span> ${esc(r.target?r.target.name:"to choose")}`:esc(r.target.name)}${r.warn?` <span style="color:var(--warn)">${ic("warn",13)}</span>`:""}</span></div>`).join("")||`<p class="muted small">Nothing planned yet.</p>`}<button class="link" style="align-self:flex-start" data-act="day" data-arg="${i}">Open day ${pad2(i+1)} ${ic("arrow",16)}</button></div>`}).join("")}</div>`;
  }
  const day=t.days[UI.day];const rows=retime(t,day);
  const pts=rows.filter(r=>r.target).map(r=>`${r.target.lat},${r.target.lng}`);
  let route="";if(pts.length>=2){const mid=pts.slice(1,-1).slice(0,8);route=`https://www.google.com/maps/dir/?api=1&origin=${pts[0]}&destination=${pts[pts.length-1]}${mid.length?"&waypoints="+encodeURIComponent(mid.join("|")):""}&travelmode=driving`}
  let tl=`<p class="small muted" style="display:flex;gap:6px;align-items:center">${ic("clock",15)} Start ${fmt(startTime(t.opts))} from your stay</p><div class="tl">`;
  rows.forEach((r,i)=>{
    const meal=r.it.k==="meal";const time=`<div class="tl-time">${fmt(r.start)}<small>${dur(r.end-r.start)}</small></div>`;
    const ctl=UI.edit?`<div class="tl-actions"><button class="round sm" aria-label="Move up" data-act="mv" data-arg="${i}:-1" ${i===0?"disabled":""}>${ic("up",16)}</button><button class="round sm" aria-label="Move down" data-act="mv" data-arg="${i}:1" ${i===rows.length-1?"disabled":""}>${ic("down",16)}</button>${t.days.length>1?`<button class="round sm" aria-label="Move to another day" data-act="mvDaySheet" data-arg="${i}">${ic("move",16)}</button>`:""}<button class="round sm" aria-label="Swap for something else" data-act="swap" data-arg="${i}">${ic("swap",16)}</button>${r.target?`<a class="round sm" aria-label="Open in Google Maps" href="${mapsLink(r.target.name,c.name)}" target="_blank" rel="noopener">${ic("pin",16)}</a>`:""}<button class="round sm" aria-label="Remove" data-act="rm" data-arg="${i}">${ic("trash",16)}</button></div>`:"";
    const warn=r.warn?`<span class="warn">${ic("warn",15)} ${esc(r.warn)}</span>`:"";
    let main;
    if(!meal){const p=r.target;main=`<div class="tl-main" role="button" tabindex="0" data-act="openPlace" data-arg="${t.city}:${p.id}">${ph(pKey(t.city,p.id),p.cat,"thumb")}<div style="min-width:0;display:flex;flex-direction:column;gap:3px"><div>${catTag(p)}</div><div class="t">${esc(p.name)}</div><div class="s">${esc(p.area)} · until ${fmt(r.end)}${p.dinner?" · dinner included":""}</div></div></div>`}
    else{const f=r.target;main=`<div class="tl-main" ${f?`role="button" tabindex="0" data-act="openFood" data-arg="${t.city}:${f.id}"`:""}>${ph(f?fKey(t.city,f.id):"none","food","thumb")}<div style="min-width:0;display:flex;flex-direction:column;gap:3px"><div><span class="tag" style="background:var(--surface);color:var(--butter-ink)">${MEALDEF[r.it.meal].label}</span></div><div class="t">${f?esc(f.name):`${MEALDEF[r.it.meal].label} near your last stop`}</div><div class="s">${f?`<span class="vm ${f.diet==="veg"?"":"nv"}"></span> ${esc(f.dish)}`:"Pick a spot near your last stop, or edit the day and tap swap."}</div></div></div>`}
    const gapParts=[];if(i<rows.length-1){const nx=rows[i+1];if(r.rest)gapParts.push(`${ic("clock",14)} Rest break, ${dur(r.rest)} ·`);if(nx.leg.mode)gapParts.push(`${ic(nx.leg.mode==="walk"?"walk":"car",14)} ${nx.leg.mode==="walk"?"Walk":nx.leg.mode==="car"?"Drive":"Auto or cab"}, about ${nx.leg.min} min`);if(nx.wait>=20)gapParts.push(nx.wait>=60?`· free time, ${dur(nx.wait)}`:`· wait ${dur(nx.wait)}`)}
    tl+=`<div class="tl-item">${time}<div class="tl-rail"><span class="tl-dot ${meal?"meal":""}"></span></div><div class="tl-body"><div class="tl-card ${meal?"meal":""}">${main}${warn}${ctl}</div>${gapParts.length?`<div class="tl-gap">${gapParts.join(" ")}</div>`:`<div style="height:10px"></div>`}</div></div>`;
  });
  tl+="</div>";
  const left=day.left.filter(id=>!usedIds(t).has(id));
  return `${top}${head}${estHTML}${pills}
  <div class="stack-s"><span class="daylabel">DAY ${pad2(UI.day+1)}${dayLabel(t,UI.day)?" · "+esc(dayLabel(t,UI.day)).toUpperCase():""}</span><h2 class="h1" style="font-size:1.8rem">${esc(dayTitle(t,day))}</h2><p class="muted small">${esc(dayCats(t,day))}</p></div>
  ${rows.length?tl:`<div class="empty">${EMPTY_ART}<p class="muted">This day is empty. Add a stop to get started.</p></div>`}
  ${left.length?`<section class="panel stack-s"><span class="eyebrow">Didn't fit this day</span>${left.map(id=>{const p=findPlace(t.city,id);return `<div style="display:flex;align-items:center;gap:10px"><span class="small" style="flex:1">${esc(p.name)} <span class="muted">· ${dur(p.dur)}</span></span><button class="link" data-act="addStop" data-arg="${id}">Add anyway</button></div>`}).join("")}</section>`:""}
  <div class="btn-row"><button class="btn soft" data-act="addSheet">${ic("plus",18)} Add a stop</button>${route?`<a class="btn" href="${route}" target="_blank" rel="noopener">${ic("route",18)} Day route</a>`:""}</div>
  <p class="small muted">Travel times are estimates from distance. Check opening hours and closing days before you go.</p>`;
}

function viewMe(){
  const p=S.profile;const th=getTheme();const st=S.settings;
  return `<header class="stack-s"><span class="eyebrow">Stored only on this phone</span><h1 class="h-display">${p.name?esc(p.name):"Profile"}</h1></header>
  <label class="field" for="me-name"><span class="eyebrow">Name</span><input id="me-name" data-field="profile.name" value="${esc(p.name)}" placeholder="Your first name"></label>
  <section class="stack-s"><span class="eyebrow">Appearance</span><div class="seg">${[["system","System"],["light","Light"],["dark","Dark"]].map(([k,l])=>`<button aria-pressed="${th===k}" data-act="setTheme" data-arg="${k}">${l}</button>`).join("")}</div></section>
  <section class="stack-s"><span class="eyebrow">Trip reminders</span><label class="toggle panel" for="rem-on"><input type="checkbox" id="rem-on" data-field="set.remind" ${st.remind?"checked":""}><span><b>Remind me before each stop</b><span class="small muted" style="display:block">Shows in Notifications on the home screen.</span></span></label>
    ${st.remind?`<div class="seg">${[15,30,60].map(m=>`<button aria-pressed="${st.lead===m}" data-act="setLead" data-arg="${m}">${m} min before</button>`).join("")}</div>`:""}</section>
  <section class="stack-s"><span class="eyebrow">Food</span><div class="chips">${DIETS.map(([k,l])=>`<button class="chip" aria-pressed="${p.diet===k}" data-act="meSet" data-arg="diet:${k}">${l}</button>`).join("")}</div></section>
  <section class="stack-s"><span class="eyebrow">Spice</span><div class="seg">${[["mild","Mild"],["medium","Medium"],["hot","Bring it on"]].map(([k,l])=>`<button aria-pressed="${p.spice===k}" data-act="meSet" data-arg="spice:${k}">${l}</button>`).join("")}</div></section>
  <section class="stack-s"><span class="eyebrow">Budget</span><div class="seg">${[1,2,3].map(b=>`<button aria-pressed="${p.budget===b}" data-act="meSet" data-arg="budget:${b}">${BUDGETS[b].label}</button>`).join("")}</div></section>
  <section class="stack-s"><span class="eyebrow">Pace</span><div class="seg">${Object.entries(PACES).map(([k,v])=>`<button aria-pressed="${p.pace===k}" data-act="meSet" data-arg="pace:${k}">${v.label}</button>`).join("")}</div></section>
  <section class="stack-s"><span class="eyebrow">Interests</span><div class="chips">${INTERESTS.map(([k,l])=>`<button class="chip" aria-pressed="${p.interests.includes(k)}" data-act="meToggle" data-arg="${k}">${l}</button>`).join("")}</div></section>
  <section class="note stack-s"><b style="color:var(--ink)">How plans are made</b><span>Plans come from a set of rules, not AI. Each place in the guide carries its area, opening hours, time needed and who it suits. Your answers rank the places, nearby ones are grouped into the same day, and meals are picked to match your diet. No accounts, feeds or followers.</span></section>
  <button class="btn danger" data-act="reset">${UI.confirm==="reset"?"Tap again to erase everything":"Erase my data"}</button>`;
}

/* ================= Sheets ================= */
function addToPlanBlock(cid,pid){
  const trips=S.trips.filter(t=>t.city===cid);
  if(!trips.length)return `<button class="btn soft block" data-act="startPlan" data-arg="${cid}">${ic("map",18)} Create a trip in ${esc(DATA[cid].name)}</button>`;
  return `<div class="stack-s"><span class="eyebrow">Add to a trip</span>${trips.slice(0,3).map(t=>`<div class="chips">${t.days.map((d,i)=>`<button class="chip" data-act="addTo" data-arg="${t.id}:${i}:${pid}">${t.opts.date?esc(dayLabel(t,i)):"Day "+pad2(i+1)}</button>`).join("")}</div>`).join("")}</div>`;
}
function removePhotoLink(key){return credit(key)}
const TIX_ASI=new Set(["delhi:redfort","delhi:qutub","delhi:humayun","delhi:safdarjung","delhi:puranaqila","delhi:tughlaqabad","delhi:ferozshah","mumbai:elephanta","chennai:mahabalipuram","chennai:fortstgeorge","bengaluru:tipu","vadodara:champaner"]);
const TIX_RAJ=new Set(["jaipur:amber","jaipur:jantar","jaipur:hawa","jaipur:albert","jaipur:nahargarh","jaipur:isarlat","jaipur:vidyadhar","jaipur:sisodia"]);
const TIX_URL={"vadodara:statueofunity":["Statue of Unity, official booking","https://soutickets.in"],"delhi:rashtrapati":["Rashtrapati Bhavan, official visit booking","https://visit.rashtrapatibhavan.gov.in"]};
function costText(p){return p.fee>0?`₹${p.fee}`:p.feeTBC?"Small fee":p.price>0?priceLabel(p.price):"Free"}
function ticketBlock(cid,p){const key=cid+":"+p.id,c=DATA[cid];
  const free=!(p.fee>0)&&!p.feeTBC&&!(p.price>0);
  if(free)return `<div class="tix"><span class="tix-ic">${ic("check",16)}</span><span class="stack-s" style="gap:1px"><b>Free entry</b><span class="small muted">No ticket needed. Just walk in during opening hours.</span></span></div>`;
  const on=TIX_URL[key]||(TIX_ASI.has(key)?["Archaeological Survey of India e-tickets","https://asi.payumoney.com/"]:TIX_RAJ.has(key)?["Rajasthan Tourism online booking","https://obms-tourist.rajasthan.gov.in/"]:null);
  const fee=p.fee>0?`₹${p.fee} for Indian adults; foreign visitors and cameras may cost more.`:p.feeTBC?"A small entry fee is charged at the gate.":"Costs depend on what you order or book.";
  return `<div class="tix"><span class="tix-ic">${ic("ticket",16)}</span><span class="stack-s" style="gap:6px;flex:1;min-width:0"><b>${on?"Book tickets online":"Tickets at the gate"}</b><span class="small muted">${fee}${on?" You can also pay at the counter.":""}</span>
    ${on?`<a class="btn block tix-btn" href="${on[1]}" target="_blank" rel="noopener">${ic("ticket",17)} ${esc(on[0])}</a>`:`<a class="link" href="https://www.google.com/search?q=${encodeURIComponent(p.name+" "+c.name+" official tickets")}" target="_blank" rel="noopener">Check for official online tickets ${ic("arrow",14)}</a>`}</span></div>`}
function miniMap(cid,p){const m=MAPMETA[cid],id=PH["map-"+cid];if(!m||!id)return"";
  const fx=(wxp(p.lng,m.z)*2-m.x0)/m.W,fy=(wyp(p.lat,m.z)*2-m.y0)/m.H;if(fx<0.03||fx>0.97||fy<0.03||fy>0.97)return"";
  const S=2.4;return `<div class="minimap" role="img" aria-label="${esc(p.name)} on the map of ${esc(DATA[cid].name)}"><img class="mapbase" src="/photos/${id}" alt="" style="inset:auto;width:${S*100}%;height:auto;left:calc(50% - ${(fx*S*100).toFixed(2)}%);top:50%;margin-top:-${(fy*S*100*m.H/m.W).toFixed(2)}%"><span class="mpin on mm-pin">${ic("pin",13)}</span></div>`}
function placeMore(cid,p){const c=DATA[cid];const mm=miniMap(cid,p);
  const wiki=`https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(p.name+" "+c.name)}`;
  return `<div class="morebox"><p>${esc(p.desc)}</p><div class="more-wrap"><div class="more-in">
    <p>${esc(p.name)} is in ${esc(p.area)}, ${esc(c.name)}, and is listed under ${esc(CATS[p.cat].label.toLowerCase())}${p.gem?". It's one of the city's hidden gems":""}${isUnesco(cid,p.id)?`. It's part of the UNESCO World Heritage Site “${esc(UNESCO[cid+":"+p.id][0])}”`:""}. Plan about ${dur(p.dur)} here.</p>
    ${mm||""}
    <div class="art-links"><a class="wiki" href="${wiki}" target="_blank" rel="noopener">${ic("globe",15)} Read about it on Wikipedia ${ic("arrow",14)}</a><a class="wiki" href="${mapsLink(p.name,c.name)}" target="_blank" rel="noopener">${ic("pin",15)} See it on Google Maps ${ic("arrow",14)}</a></div>
  </div></div><button class="link more-tg" aria-expanded="false" data-act="toggleMore"><span>Read more</span>${ic("down",16)}</button></div>`}
function sheetPlace(cid,id){
  const p=findPlace(cid,id),c=DATA[cid],cat=CATS[p.cat],sv=isSaved(cid,"p",id),k=pKey(cid,id);
  return `<div class="grab"></div>${ph(k,p.cat,"sheet-img",photoBtn(k))}
  <div class="stack-s"><div>${catTag(p)} ${p.gem?`<span class="tag t-butter">${ic("sparkle",12)} Hidden gem</span>`:""}${isUnesco(cid,id)?` <span class="tag t-butter">${ic("laurel",12)} UNESCO · ${esc(UNESCO[cid+":"+id][0])}, ${UNESCO[cid+":"+id][1]}</span>`:""}</div><h2 class="h1">${esc(p.name)}</h2><p class="muted small" style="display:flex;gap:4px;align-items:center">${ic("pin",14)} ${esc(p.area)}, ${esc(c.name)}</p></div>
  ${placeMore(cid,p)}
  <div class="facts"><div class="fact"><span class="eyebrow">Open</span><b>${fmt(T(p.open))}–${fmt(T(p.close))}</b></div><div class="fact"><span class="eyebrow">Time needed</span><b>${dur(p.dur)}</b></div><div class="fact"><span class="eyebrow">Cost</span><b>${costText(p)}</b></div><div class="fact"><span class="eyebrow">Best time</span><b>${{morning:"Morning",any:"Any time",evening:"Evening",sunset:"Late afternoon"}[p.best]}</b></div></div>
  <div class="tip">${ic("sparkle",16)}<span>${esc(p.tip)}</span></div>
  ${ticketBlock(cid,p)}
  <button class="btn ${isPicked(cid,id)?"soft":""} block" data-act="togglePick" data-arg="${cid}:${id}">${ic(isPicked(cid,id)?"check":"plus",18)} ${isPicked(cid,id)?`In your ${esc(c.name)} plan`:`Add to my ${esc(c.name)} plan`}</button>
  <div class="btn-row"><button class="btn soft" data-act="toggleSave" data-arg="${cid}:p:${id}">${ic("bookmark",18)} ${sv?"Saved":"Save"}</button><a class="btn soft" href="${mapsLink(p.name,c.name)}" target="_blank" rel="noopener">${ic("pin",18)} Google Maps</a></div>
  ${addToPlanBlock(cid,id)}${removePhotoLink(k)}`;
}
function sheetFood(cid,id){
  const f=findFood(cid,id),c=DATA[cid],sv=isSaved(cid,"f",id),k=fKey(cid,id);
  return `<div class="grab"></div>${ph(k,"food","sheet-img",photoBtn(k))}
  <div class="stack-s"><div><span class="tag t-butter">${esc(f.type)}</span></div><h2 class="h1">${esc(f.name)}</h2><p class="muted small" style="display:flex;gap:4px;align-items:center">${ic("pin",14)} ${esc(f.area)}, ${esc(c.name)}</p></div>
  <p><span class="vm ${f.diet==="veg"?"":"nv"}"></span> ${f.diet==="veg"?"Pure vegetarian":f.diet==="both"?"Serves veg and non-veg":"Mostly non-vegetarian"}${f.jain?" · Jain food on request":""}</p>
  <div class="facts"><div class="fact" style="grid-column:1/-1"><span class="eyebrow">Known for</span><b>${esc(f.dish)}</b></div><div class="fact"><span class="eyebrow">Hours</span><b>${f.hours.map(([o,cl])=>`${fmt(T(o))}–${fmt(T(cl))}`).join("<br>")}</b></div><div class="fact"><span class="eyebrow">Price</span><b>${priceLabel(f.price)}</b></div></div>
  <div class="tip">${ic("sparkle",16)}<span>Ratings, reviews and photos will come from Google Maps in the full app. Open it there for the latest.</span></div>
  <div class="btn-row"><button class="btn soft" data-act="toggleSave" data-arg="${cid}:f:${id}">${ic("bookmark",18)} ${sv?"Saved":"Save"}</button><a class="btn soft" href="${mapsLink(f.name,c.name)}" target="_blank" rel="noopener">${ic("pin",18)} Google Maps</a></div>${removePhotoLink(k)}`;
}
function moreBox(short,more,label){if(!more)return `<p>${esc(short)}</p>`;return `<div class="morebox"><p>${esc(short)}</p><div class="more-wrap"><div class="more-in">${String(more).split("\n\n").map(t=>`<p>${esc(t)}</p>`).join("")}</div></div><button class="link more-tg" aria-expanded="false" data-act="toggleMore"><span>${label||"Read more"}</span>${ic("down",16)}</button></div>`}
function sheetDish(cid,i){
  const d=DATA[cid].dishes[i],k=dKey(cid,i),sv=isSaved(cid,"d",String(i));
  const where=d.at&&d.at.length?d.at.map(id=>findFood(cid,id)).filter(Boolean):DATA[cid].food.filter(f=>d.where.toLowerCase().includes(f.name.split(" (")[0].split(",")[0].toLowerCase()));
  return `<div class="grab"></div>${ph(k,dishArt(i),"sheet-img",photoBtn(k))}
  <div class="stack-s"><div><span class="tag t-${d.veg?"sage":"peach"}">${d.veg?"Vegetarian":"Non-vegetarian"}</span></div><h2 class="h1">${esc(d.name)}</h2><p class="muted small">A ${esc(DATA[cid].name)} speciality</p></div>
  ${moreBox(d.desc,d.more)}
  ${where.length?`<section class="stack-s"><h3 class="h2" style="font-size:1.2rem">Where to try it</h3><span class="small muted">${where.length} place${where.length>1?"s":""} in ${esc(DATA[cid].name)} known for it</span><div class="rows">${where.map(f=>foodRow(cid,f)).join("")}</div></section>`:`<div class="tip">${ic("utensils",16)}<span>Try it at ${esc(d.where)}.</span></div>`}
  <button class="btn soft" data-act="toggleSave" data-arg="${cid}:d:${i}">${ic("bookmark",18)} ${sv?"Saved":"Save dish"}</button>${removePhotoLink(k)}`;
}
function sheetAdd(){
  const t=S.trips.find(x=>x.id===UI.tripId);const used=usedIds(t);
  const list=DATA[t.city].places.filter(p=>!used.has(p.id)).sort((a,b)=>score(b,t.opts)-score(a,t.opts));
  return `<div class="grab"></div><h2 class="h1">Add to day ${pad2(UI.day+1)}</h2>${list.length?`<div class="rows">${list.map(p=>`<div class="row" role="button" tabindex="0" data-act="addStop" data-arg="${p.id}">${ph(pKey(t.city,p.id),p.cat,"thumb")}<div class="row-main"><div>${catTag(p)}</div><div class="row-title">${esc(p.name)}</div><div class="row-meta">${esc(p.area)} · ${dur(p.dur)}</div></div><span class="round sm" style="background:var(--coral-l);color:var(--coral-d);box-shadow:none">${ic("plus",16)}</span></div>`).join("")}</div>`:`<p class="note">Every place in this guide is already in your plan.</p>`}`;
}
function sheetMove(i){
  const t=S.trips.find(x=>x.id===UI.tripId);const it=t.days[UI.day].items[i];
  const name=it.k==="place"?findPlace(t.city,it.id).name:(MEALDEF[it.meal].label);
  return `<div class="grab"></div><h2 class="h1">Move ${esc(name)}</h2><p class="muted small">It goes before dinner on the day you pick, and times update on their own.</p><div class="stack">${t.days.map((d,j)=>j===UI.day?"":`<button class="choice" data-act="moveTo" data-arg="${i}:${j}"><span><b>Day ${pad2(j+1)}${dayLabel(t,j)?" · "+esc(dayLabel(t,j)):""}</b><span class="sub">${esc(dayTitle(t,d))}</span></span><span class="ck">${ic("arrow",14)}</span></button>`).join("")}</div>`;
}

/* ================= Render ================= */
const app=document.getElementById("app"),navEl=document.getElementById("nav"),sheetRoot=document.getElementById("sheet-root");
function render(scroll){
  if(!S.profile)UI.view="onboard";
  const v=UI.view;
  app.innerHTML=({onboard:viewOnboard,home:viewHome,city:viewCity,plan:viewPlan,trips:viewTrips,trip:viewTrip,list:viewList,me:viewMe,saved:viewSaved,explore:viewExplore,collection:viewCollection,alerts:viewAlerts}[v]||viewHome)();
  app.classList.toggle("bare",v==="onboard");
  if(scroll){app.style.animation="none";void app.offsetWidth;app.style.animation=""}
  navEl.hidden=v==="onboard";
  const cur={home:"home",collection:UI.prev==="explore"?"explore":"home",alerts:"home",me:"home",city:{list:"list",explore:"explore",saved:"saved"}[UI.prev]||"home",plan:"trips",trips:"trips",trip:"trips",list:"list",explore:"explore",saved:"saved"}[v];
  navEl.innerHTML=`<div class="nav-in">${[["home","Home","home"],["explore","Explore","compass"],["list","Plans","list"],["trips","Trips","map"],["saved","Saved","bookmark"]].map(([k,l,i])=>`<button data-act="nav" data-arg="${k}" aria-label="${l}" ${cur===k?'aria-current="page"':""}><span class="ni">${ic(i,22)}</span><span class="lb">${l}</span></button>`).join("")}</div>`;
  renderSheet();
  if(scroll)window.scrollTo(0,0);
}
function renderSheet(){
  const s=UI.sheet;if(!s){sheetRoot.innerHTML="";document.body.style.overflow="";return}
  if(s.type==="addcity"){sheetRoot.innerHTML=`<div class="backdrop spot-bd" data-act="closeSheet"><div class="spot-search" role="dialog" aria-modal="true" aria-label="Add a city" data-act="noop"><div class="searchbar"><label class="search" for="list-q">${ic("search")}<input id="list-q" data-field="list.q" value="${esc(UI.listQ||"")}" placeholder="Type a city to add" autocomplete="off"></label><button class="round" aria-label="Close" data-act="closeSheet">${ic("x",18)}</button></div><div id="list-sug">${listSug()||`<p class="small muted" style="padding:4px 6px">Ready now: ${Object.values(DATA).map(c=>c.name).join(", ")}. More cities are on the way.</p>`}</div></div></div>`;document.body.style.overflow="hidden";return}
  const html=s.type==="place"?sheetPlace(s.city,s.id):s.type==="food"?sheetFood(s.city,s.id):s.type==="dish"?sheetDish(s.city,s.id):s.type==="move"?sheetMove(s.idx):sheetAdd();
  sheetRoot.innerHTML=`<div class="backdrop" data-act="closeSheet"><div class="sheet" role="dialog" aria-modal="true" data-act="noop">${html}<button class="btn soft block" data-act="closeSheet">Close</button></div></div>`;
  document.body.style.overflow="hidden";
}
let toastTimer;
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{el.hidden=true},2200)}
function go(view){if(view!==UI.view)UI.prev=UI.view;UI.view=view;UI.confirm=null;UI.sheet=null;UI.edit=false;render(true)}

/* ================= Actions ================= */
const A={
  noop(){},
  obNext(){if(UI.ob.step>=3)return A.obFinish();UI.ob.step++;render(true)},
  obBack(){UI.ob.step=Math.max(0,UI.ob.step-1);render(true)},
  obSkip(){A.obFinish()},
  obFinish(){S.profile={...DEFAULT_PROFILE,...UI.ob.d};if(!S.profile.interests.length)S.profile.interests=[...DEFAULT_PROFILE.interests];save();UI.view="home";render(true)},
  obSet(a){const[k,v]=a.split(":");UI.ob.d[k]=k==="budget"?Number(v):v;render()},
  obToggle(k){const l=UI.ob.d.interests;const i=l.indexOf(k);i<0?l.push(k):l.splice(i,1);render()},
  nav(v){go(v)},
  goSearch(){go("explore");setTimeout(()=>{const i=document.getElementById("ex-q");if(i)i.focus()},60)},
  goFilter(){UI.showFilter=true;go("explore");setTimeout(()=>{const i=document.getElementById("ex-q");if(i)i.focus()},60)},
  exTag(k){UI.exTag=k;render();if(k==="unesco")window.scrollTo({top:0})},
  openColl(id){UI.coll=id;go("collection")},
  exCity(k){UI.exCity=k;render()},
  listAdd(){UI.listQ="";UI.sheet={type:"addcity"};renderSheet();setTimeout(()=>{const i=document.getElementById("list-q");if(i)i.focus()},60)},
  listPick(c){if(!inList(c)){S.saved.push({city:c,kind:"c",id:c});save();toast(`${DATA[c].name} added to Plans`)}UI.listQ="";UI.listAdd=false;UI.listCity=c;UI.sheet=null;render(true)},
  togglePick(a){const[c,id]=a.split(":");const l=S.picks[c]=S.picks[c]||[];const i=l.indexOf(id);if(i<0){l.push(id);if(!inList(c))S.saved.push({city:c,kind:"c",id:c});toast(`Added to your ${DATA[c].name} plan`)}else{l.splice(i,1);toast("Removed from your plan")}save();render()},
  tripFromPicks(c){const picks=picksOf(c);A.startPlan(c);const P=UI.plan;P.mustIds=[...picks];P.only=true;P.days=Math.max(1,Math.min(5,Math.ceil(picks.length/P.per)));UI.planOpen="when";render(true)},
  rmListCity(c){if(UI.confirm==="city:"+c){S.saved=S.saved.filter(s=>!(s.kind==="c"&&s.city===c));delete S.picks[c];UI.confirm=null;save();toast(`${DATA[c].name} removed from Plans`)}else UI.confirm="city:"+c;render()},
  savedTab(k){UI.savedTab=k;render()},
  cardMore(_,el){UI.cardOpen=!UI.cardOpen;const c=document.getElementById("chcard");if(c){c.classList.toggle("open",UI.cardOpen);el.setAttribute("aria-expanded",UI.cardOpen)}},
  listMore(){UI.listMore=!UI.listMore;render()},
  listCity(k){UI.listCity=k||null;render()},
  listCat(k){UI.listCat=k||null;UI.listMore=false;render()},
  findCity(){UI.q="";go("home");setTimeout(()=>{const i=document.getElementById("home-q");if(i)i.focus()},50)},
  addCity(c){const i=S.saved.findIndex(s=>s.kind==="c"&&s.city===c);if(i<0){S.saved.push({city:c,kind:"c",id:c});toast(`${DATA[c].name} added to Plans`)}else{S.saved.splice(i,1);toast(`${DATA[c].name} removed from Plans`)}save();render()},
  saveTpl(id){const f=FEATURED.find(x=>x.id===id);const t=JSON.parse(JSON.stringify(templateTrip(f)));t.id=uid();t.created=Date.now();t.from=id;S.trips.unshift(t);save();UI.tripId=t.id;UI.day=0;UI.edit=false;UI.prev="trips";UI.view="trip";render(true);toast("Saved to My Trips. Add a start date for reminders.")},
  openTripDay(a){const[id,d]=a.split(":");UI.tripId=id;go("trip");UI.day=Number(d);render()},
  setLead(m){S.settings.lead=Number(m);save();render()},

  back(){go(UI.prev&&!["plan","city"].includes(UI.prev)||UI.view==="plan"&&UI.prev==="city"?UI.prev:"home")},
  setTheme(t){applyTheme(t);render()},
  toggleFilter(){UI.showFilter=!UI.showFilter;render()},
  scope(k){UI.scope=k;render()},
  mzZoom(a,el){const box=el.closest(".zoomable");if(!box)return;if(a==="reset"){MZ[box.dataset.mz]={z:1,x:0,y:0};mzApply(box);return}mzZoomAt(box,a==="in"?1.6:1/1.6)},
  imPin(id){if(IMSEL===id&&DATA[id]){IMSEL=null;A.openCity(id);return}IMSEL=IMSEL===id?null:id;imPos()},
  imZoom(a){if(a==="reset"){IMV=null;imApply();return}imZoomAt(a==="in"?1.6:1/1.6)},
  openCity(id){UI.city=id;UI.gtab="overview";UI.cat="foryou";S.recent=[id,...S.recent.filter(x=>x!==id)].slice(0,4);save();go("city")},
  gtab(k){UI.gtab=k;render()},
  cat(k){UI.cat=k;render()},
  foodAll(){UI.foodAll=!UI.foodAll;render()},
  openPlace(a){const[c,id]=a.split(":");UI.confirm=null;UI.sheet={type:"place",city:c,id};renderSheet()},
  openFood(a){const[c,id]=a.split(":");UI.confirm=null;UI.sheet={type:"food",city:c,id};renderSheet()},
  toggleMore(a,el){const b=el.closest(".morebox");const o=b.classList.toggle("open");el.setAttribute("aria-expanded",o);el.querySelector("span").textContent=o?"Show less":(el.dataset.label||"Read more")},
  openDish(a){const[c,id]=a.split(":");UI.confirm=null;UI.sheet={type:"dish",city:c,id:Number(id)};renderSheet()},
  closeSheet(){UI.sheet=null;renderSheet()},
  toggleSave(a){const[c,k,id]=a.split(":");const i=S.saved.findIndex(s=>s.city===c&&s.kind===k&&s.id===id);if(i<0){S.saved.push({city:c,kind:k,id});toast("Saved")}else{S.saved.splice(i,1);toast("Removed from saved")}save();render()},
  copy(_,el){const text=el.dataset.copy;try{navigator.clipboard.writeText(text).then(()=>toast("Copied"),()=>toast("Couldn't copy. Press and hold the text to select it."))}catch(e){toast("Couldn't copy. Press and hold the text to select it.")}},
  startPlan(cid){const p=S.profile;const city=DATA[cid]?cid:(S.recent.find(x=>DATA[x])||"jaipur");const pc=PACES[p.pace];
    UI.plan={city,q:"",only:false,days:2,date:"",group:"solo",adults:1,kids:0,interests:[...p.interests],mustIds:[],skip:[],pace:p.pace,per:pc.per,startAt:pc.start,endBy:1350,budget:p.budget,evenings:false,move:"auto",easy:false,rest:0,diet:p.diet,breakfast:false,brunch:false,lunch:true,snack:false,dinner:true,nv:[],foodStyle:[],mq:""};UI.planOpen="when";
    UI.prev=UI.view;UI.view="plan";UI.sheet=null;render(true)},
  planSet(a){const i=a.indexOf(":");const k=a.slice(0,i),v=a.slice(i+1);UI.plan[k]=["budget","startAt","endBy","rest"].includes(k)?Number(v):v;render()},
  planCity(id){UI.plan.city=id;UI.plan.mustIds=[];UI.plan.q="";render()},
  planOpen(k){UI.planOpen=UI.planOpen===k?null:k;render()},
  addMust(id){if(!UI.plan.mustIds.includes(id))UI.plan.mustIds.push(id);UI.plan.mq="";render();const i=document.getElementById("plan-mq");if(i)i.focus()},
  planMeal(m){const P=UI.plan;P[m]=!P[m];if(m==="brunch"&&P.brunch){P.breakfast=false;P.lunch=false}if((m==="breakfast"||m==="lunch")&&P[m])P.brunch=false;render()},
  planGroup(g){const P=UI.plan;P.group=g;const d={solo:[1,0],couple:[2,0],family:[2,1],seniors:[2,0],friends:[3,0],business:[1,0]}[g];P.adults=d[0];P.kids=d[1];if(g==="seniors"){P.easy=true;if(P.rest===0)P.rest=60}if(g==="business")P.evenings=true;render()},
  planPace(k){UI.plan.pace=k;UI.plan.per=UI.plan.evenings?Math.min(PACES[k].per,3):PACES[k].per;UI.plan.startAt=PACES[k].start;render()},
  planStep(a){const[k,d]=a.split(":");const lim={days:[1,5],adults:[1,12],kids:[0,8],per:[1,6]}[k];UI.plan[k]=Math.min(lim[1],Math.max(lim[0],UI.plan[k]+Number(d)));render()},
  planArr(a){const i=a.indexOf(":");const k=a.slice(0,i),v=a.slice(i+1);const l=UI.plan[k];const j=l.indexOf(v);j<0?l.push(v):l.splice(j,1);render()},
  planBool(k){UI.plan[k]=!UI.plan[k];render()},
  planToggle(k){const l=UI.plan.interests;const i=l.indexOf(k);i<0?l.push(k):l.splice(i,1);render()},
  makePlan(){const t=generate(planOpts());S.trips.unshift(t);save();UI.tripId=t.id;UI.day=0;UI.edit=false;UI.prev="trips";UI.view="trip";render(true);toast("Your trip is ready")},
  openTrip(id){UI.tripId=id;UI.day=0;go("trip")},
  day(i){UI.day=Number(i);if(UI.day<0)UI.edit=false;render()},
  editMode(){UI.edit=!UI.edit;render()},
  delTrip(id){if(UI.confirm==="trip:"+id){S.trips=S.trips.filter(t=>t.id!==id);UI.confirm=null;save();toast("Plan deleted")}else UI.confirm="trip:"+id;render()},
  mv(a){const[i,d]=a.split(":").map(Number);const t=cur(),items=t.days[UI.day].items;const j=i+d;if(j<0||j>=items.length)return;[items[i],items[j]]=[items[j],items[i]];save();render()},
  rm(i){const t=cur(),items=t.days[UI.day].items;const it=items.splice(Number(i),1)[0];save();render();toast(it.k==="place"?`Removed ${findPlace(t.city,it.id).name}`:"Meal removed")},
  mvDaySheet(i){UI.sheet={type:"move",idx:Number(i)};renderSheet()},
  moveTo(a){const[i,j]=a.split(":").map(Number);const t=cur();const it=t.days[UI.day].items.splice(i,1)[0];const items=t.days[j].items;
    let at=items.length;if(it.k==="place"){for(let k=items.length-1;k>=0;k--){if(items[k].k==="meal"&&items[k].meal==="dinner"){at=k;break}}}
    items.splice(at,0,it);save();UI.sheet=null;render();toast(`Moved to day ${pad2(j+1)}`)},
  swap(i){
    i=Number(i);const t=cur(),day=t.days[UI.day],it=day.items[i];const rows=retime(t,day);const prev=rows.slice(0,i).reverse().find(r=>r.target);const loc=prev?prev.target:null;
    if(it.k==="place"){
      day.rejected=day.rejected||[];day.rejected.push(it.id);const used=usedIds(t);
      const ok=p=>!used.has(p.id)&&!(t.opts.evenings&&T(p.close)<19*60);
      let c=DATA[t.city].places.filter(p=>ok(p)&&!day.rejected.includes(p.id));
      if(!c.length){day.rejected=[it.id];c=DATA[t.city].places.filter(ok)}
      if(!c.length)return toast("No other places left to swap in");
      c.sort((a,b)=>(score(b,t.opts)-(loc?hav(loc,b)*.6:0))-(score(a,t.opts)-(loc?hav(loc,a)*.6:0)));
      it.id=c[0].id;save();render();toast(`Swapped in ${c[0].name}`);
    }else{
      day.rejectedFood=day.rejectedFood||[];if(it.id)day.rejectedFood.push(it.id);
      const ex=new Set(day.rejectedFood);const st=rows[i].start;
      let f=pickFood(t.city,it.meal,loc,st,t.opts,ex);
      if(!f){day.rejectedFood=it.id?[it.id]:[];f=pickFood(t.city,it.meal,loc,st,t.opts,new Set(day.rejectedFood))}
      if(!f)return toast("No other place matches your diet at this time");
      it.id=f.id;save();render();toast(`Switched to ${f.name}`);
    }
  },
  addSheet(){UI.sheet={type:"add"};renderSheet()},
  addStop(pid){insertPlace(cur(),UI.day,pid);UI.sheet=null;render()},
  addTo(a){const[tid,d,pid]=a.split(":");const t=S.trips.find(x=>x.id===tid);if(usedIds(t).has(pid)){toast("Already in this plan");return}insertPlace(t,Number(d),pid);UI.sheet=null;renderSheet();toast(`Added to day ${pad2(Number(d)+1)}`)},
  meSet(a){const[k,v]=a.split(":");S.profile[k]=k==="budget"?Number(v):v;save();render()},
  meToggle(k){const l=S.profile.interests;const i=l.indexOf(k);i<0?l.push(k):l.splice(i,1);save();render()},
  reset(){if(UI.confirm==="reset"){try{localStorage.removeItem(KEY)}catch(e){}S={profile:null,trips:[],saved:[],recent:[],settings:{remind:true,lead:30},picks:{}};UI.confirm=null;UI.ob={step:0,d:{...DEFAULT_PROFILE,interests:[...DEFAULT_PROFILE.interests]}};UI.view="onboard";render(true)}else{UI.confirm="reset";render()}}
};
function cur(){return S.trips.find(x=>x.id===UI.tripId)}
function insertPlace(t,di,pid){
  const items=t.days[di].items;let at=items.length;
  for(let i=items.length-1;i>=0;i--){if(items[i].k==="meal"&&items[i].meal==="dinner"){at=i;break}}
  items.splice(at,0,{k:"place",id:pid});t.days[di].left=t.days[di].left.filter(x=>x!==pid);save();
  if(UI.view==="trip")toast(`Added ${findPlace(t.city,pid).name}`);
}

document.addEventListener("click",e=>{
  const el=e.target.closest("[data-act]");if(!el)return;
  if(e.target.closest("a"))return;
  const act=el.dataset.act;if(act==="noop")return;
  if(A[act]){e.preventDefault();e.stopPropagation();A[act](el.dataset.arg,el)}
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&UI.sheet){A.closeSheet();return}
  if((e.key==="Enter"||e.key===" ")&&e.target.matches('[role="button"][data-act]')){e.preventDefault();e.target.click()}
});
document.addEventListener("input",e=>{
  const f=e.target.dataset.field;if(!f)return;
  if(f==="ob.name")UI.ob.d.name=e.target.value;
  else if(f==="ui.q"){UI.q=e.target.value;const r=document.getElementById("search-results"),h=document.getElementById("home-sections");const on=!!UI.q.trim();if(r){r.hidden=!on;r.innerHTML=on?searchHTML():""}if(h)h.hidden=on;const fd=document.getElementById("ex-feed");if(fd)fd.hidden=on}
  else if(f==="ui.exQ"){UI.exQ=e.target.value;const pos=e.target.selectionStart;render();const n=document.getElementById("ex-q");if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(_){}}}
  else if(f==="profile.name"){S.profile.name=e.target.value;save()}
  else if(f==="plan.q"){UI.plan.q=e.target.value;const r=document.getElementById("plan-cities");if(r)r.innerHTML=planCityRows()}
  else if(f==="list.q"){UI.listQ=e.target.value;const r=document.getElementById("list-sug");if(r)r.innerHTML=listSug()||`<p class="small muted" style="padding:4px 6px">Ready now: ${Object.values(DATA).map(c=>c.name).join(", ")}. More cities are on the way.</p>`}
  else if(f==="plan.mq"){UI.plan.mq=e.target.value;const r=document.getElementById("plan-must");if(r)r.innerHTML=mustRows()}
  else if(f==="plan.date")UI.plan.date=e.target.value;
});
document.addEventListener("change",e=>{
  const f=e.target.dataset.field;
  if(f==="plan.evenings"){UI.plan.evenings=e.target.checked;if(UI.plan.evenings)UI.plan.per=Math.min(UI.plan.per,3);render()}
  else if(f==="plan.date")UI.plan.date=e.target.value;
  else if(f==="plan.easy"){UI.plan.easy=e.target.checked;render()}
  else if(f==="plan.only"){UI.plan.only=e.target.checked;render()}
  else if(f==="trip.date"){const t=cur();if(t){t.opts.date=e.target.value;save();render()}}
  else if(f==="set.remind"){S.settings.remind=e.target.checked;save();render()}
});
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",()=>{if(getTheme()==="system")render()});
render();
