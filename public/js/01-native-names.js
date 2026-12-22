/* T4 layer: native-names (runs after app.js) */
/* Trial 5 "Bazaar": new Home and framed place cards, used only while that look is on */
const BZ_LOCAL={jaipur:["जयपुर","deva"],ahmedabad:["અમદાવાદ","guj"],mumbai:["मुंबई","deva"],delhi:["दिल्ली","deva"],bengaluru:["ಬೆಂಗಳೂರು","kn"],chennai:["சென்னை","ta"],surat:["સુરત","guj"],vadodara:["વડોદરા","guj"]};
const BZ_ICON={heritage:"landmark",markets:"bag",nature:"leaf",art:"palette",spiritual:"sparkle",experiences:"ticket",nightlife:"sparkle"};
const BZ_FRAME={heritage:"mari",markets:"rani",nature:"leaf",art:"violet",spiritual:"saff",experiences:"sea",nightlife:"violet"};
const isBz=()=>document.documentElement.dataset.look==="bazaar";
function bzCard(c,p,rank){
  const k=pKey(c,p.id);const cat=CATS[p.cat]||{short:"Place"};
  return `<div class="bz-card f-${BZ_FRAME[p.cat]||"mari"}" role="button" tabindex="0" data-act="openPlace" data-arg="${c}:${p.id}"><div class="bz-in"><div class="bz-img ph art-${p.cat}" data-ph="${k}" style="${phStyle(k)}"><span class="bz-cat"><i>${ic(BZ_ICON[p.cat]||"pin",13)}</i>${esc(cat.short)}</span>${p.gem?`<span class="bz-seal">Hidden<br>gem</span>`:rank?`<span class="bz-seal n">#${rank}</span>`:""}</div><b class="bz-name">${esc(p.name)}</b><span class="bz-loc">${ic("pin",13)} ${esc(p.area)}</span></div><div class="bz-foot">${ic("sparkle",13)} ${p.must?"Must-see":p.gem?"Local favourite":"Worth a stop"} · ${dur(p.dur)}</div></div>`;
}
function bzHome(){
  const p=S.profile||{};const due=dueSoon();const [ec]=exCity();const t=spotTrip();const c=DATA[ec];const ids=Object.keys(DATA);
  const rot=[-4,3,-2,4,-3,2,-4,3];
  const sq=`<svg class="bz-sq" viewBox="0 0 30 26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 20l7-6M15 23l9-5M9 9l4-7"/></svg>`;
  const pols=ids.map((id,i)=>{const L=BZ_LOCAL[id]||["",""];return `<button class="bz-pol${id===ec?" on":""}" style="--r:${rot[i%8]}deg" data-act="exCity" data-arg="${id}" aria-pressed="${id===ec}"><span class="bz-tape"></span><span class="bz-pimg ph art-city-${id}" data-ph="${cKey(id)}" style="${phStyle(cKey(id))}"></span><span class="bz-pname">${esc(DATA[id].name)}</span><span class="bz-plocal ${L[1]}">${L[0]}</span></button>`}).join("");
  const dishes=c.dishes.map((d,i)=>`<button class="bz-dish" data-act="openDish" data-arg="${ec}:${i}"><span class="bz-dimg ph art-${dishArt(i)}" data-ph="${dKey(ec,i)}" style="${phStyle(dKey(ec,i))}"></span><span class="bz-dname"><span class="vm${d.veg?"":" nv"}"></span>${esc(d.name)}</span></button>`).join("");
  let journal;
  if(t){journal=`<div class="bz-journal"><span class="bz-jtab">${ic("map",16)} ${esc(DATA[t.city].name)} trip</span><span class="bz-jdays">${t.days.length} Day${t.days.length>1?"s":""}</span>${t.days.slice(0,4).map((d,i)=>{const f=d.items.find(x=>x.k==="place");const pl=f&&findPlace(t.city,f.id);return `<button class="bz-jday" data-act="openTrip" data-arg="${t.id}"><span class="bz-jdot"></span><span><b>Day ${pad2(i+1)}</b><small>${esc(dayTitle(t,d))}</small></span>${pl?ph(pKey(t.city,pl.id),pl.cat,"bz-jthumb"):""}</button>`}).join("")}</div>`}
  else{const can=typeof A.startPlan==="function";journal=`<div class="bz-plan"><span class="eyebrow">Your trip journal</span><h3>Plan your <em>${esc(c.name)}</em> days</h3><p class="small muted">Pick your days, food and budget. Musafir lays out each day, hour by hour.</p><button class="btn" data-act="${can?"startPlan":"nav"}" data-arg="${can?ec:"trips"}">Start planning ${ic("arrow",18)}</button></div>`}
  const mine=myCities();
  return `<header class="bz-top">
    <div class="bz-bar"><span class="bz-logo">musafir<i>.</i></span><span class="sp"></span>
      <button class="round bell" aria-label="Notifications${due?`, ${due} coming up`:""}" data-act="nav" data-arg="alerts">${ic("bell",20)}${due?`<span class="badge"></span>`:""}</button>
      <button class="avatar" aria-label="Profile" data-act="nav" data-arg="me">${p.name?esc(p.name.trim()[0].toUpperCase()):ic("user",20)}</button></div>
    <div class="bz-hi"><span class="bz-hello">Namaste${p.name?", "+esc(p.name.trim()):""}!</span><h1 class="bz-h">Where to <em>next?</em>${sq}</h1><p class="bz-sub">Places, food and day-by-day plans for ${ids.length} Indian cities.</p></div>
    <div class="bz-search"><button class="bz-sbox" data-act="goSearch">${ic("search",20)}<span>Search a place, dish or city</span></button><button class="bz-fbtn" aria-label="Filter and search" data-act="goFilter">${ic("sliders",20)}</button></div>
  </header>
  <section class="bz-sec"><div class="bz-head"><h2>Pick a city</h2><span class="bz-note">${ids.length} ready, more soon</span></div><div class="scroller bz-pols">${pols}</div></section>
  <section class="bz-sec"><div class="bz-head"><h2>Must-see in <em>${esc(c.name)}</em></h2><button class="link" data-act="openColl" data-arg="top-${ec}">See all</button></div><div class="scroller bz-cards">${topPlaces(ec).map((pl,i)=>bzCard(ec,pl,i+1)).join("")}</div></section>
  <section class="bz-sec"><div class="bz-head"><h2>Taste of <em>${esc(c.name)}</em></h2></div><div class="scroller bz-dishes">${dishes}</div></section>
  <section class="bz-sec">${journal}</section>
  <section class="bz-sec"><div class="bz-head"><h2>Hidden <em>gems</em></h2><button class="link" data-act="openColl" data-arg="gems-${ec}">See all</button></div><div class="scroller bz-cards sm">${gemPlaces(ec).map(pl=>bzCard(ec,pl)).join("")}</div></section>
  <section class="bz-sec"><div class="bz-head"><h2>Featured <em>reads</em></h2></div><span class="small muted" style="margin-top:-8px">${mine.length?`From your Plans: ${mine.map(x=>esc(DATA[x].name)).join(", ")}`:"Add cities to Plans to see guides for them here."}</span>${feedHTML()}</section>
  ${indiaMapHTML()}
  <button class="btn block" data-act="openCity" data-arg="${ec}">Open the full ${esc(c.name)} guide ${ic("arrow",18)}</button>`;
}
(function(){
  const _pc=placeCard;placeCard=function(){return isBz()?bzCard(arguments[0],arguments[1],arguments[3]):_pc.apply(this,arguments)};
  render();
})();
