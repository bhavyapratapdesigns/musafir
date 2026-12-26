/* Shared parts: photos, pins, the endless wall, shell, search, saving and dialogs. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const main=$("#main"),rail=$("#rail"),topEl=$("#top"),dlg=$("#dlg");
const FIRST=!S.profile;S.profile=Object.assign({},DEFAULT_PROFILE,{interests:[...DEFAULT_PROFILE.interests]},S.profile||{});
const pad2=n=>String(n).padStart(2,"0"),plural=(n,w)=>`${n} ${w}${n===1?"":"s"}`;
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h},choose=(s,a)=>a[hash(s)%a.length];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const hasPh=k=>!!PH[k]&&PHOTOS.has(PH[k]);
const getTheme=()=>{try{return localStorage.getItem(THEME_KEY)||"system"}catch(e){return"system"}};
function applyTheme(t){const r=document.documentElement;if(t==="light"||t==="dark")r.dataset.theme=t;else delete r.dataset.theme;try{localStorage.setItem(THEME_KEY,t)}catch(e){}}
if(getTheme()!=="system")applyTheme(getTheme());

/* ---------- Photos: a coloured tile that fills in when its own photo arrives. Nothing else on the page moves. ---------- */
const toneOf=k=>{const m=/^p-([a-z]+)-(.+)$/.exec(k);if(m){const p=findPlace(m[1],m[2]);return p?p.cat:"heritage"}return k.startsWith("d-")||k.startsWith("f-")?"food":"heritage"};
const im=(k,ratio)=>{const t=toneOf(k);return `<span class="im t-${t}" data-k="${k}"${ratio?` style="aspect-ratio:1/${ratio}"`:""}>${ic(t==="food"?"utensils":CAT_ICON[t],34)}</span>`};
function putPhoto(el,url,fresh){if(el.firstElementChild&&el.firstElementChild.tagName==="IMG")return;const i=new Image();i.alt="";i.decoding="async";i.draggable=false;if(fresh)i.className="new";i.src=url;el.replaceChildren(i)}
const near=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;near.unobserve(e.target);PHOTOS.want(PH[e.target.dataset.k],u=>putPhoto(e.target,u,true))}),{rootMargin:"900px"});
function hydrate(root){$$(".im[data-k]",root).forEach(el=>{const f=PH[el.dataset.k];if(!f||!PHOTOS.has(f))return;const u=PHOTOS.get(f);u?putPhoto(el,u):near.observe(el)})}

/* ---------- Pins ---------- */
const saveB=v=>{const[c,k,id]=v.split(":"),on=isSaved(c,k,id);return `<button class="sv" data-a="save" data-v="${v}" aria-pressed="${on}">${on?"Saved":"Save"}</button>`};
const planB=v=>{const[c,id]=v.split(":"),on=isPicked(c,id);return `<button class="pl" data-a="pick" data-v="${v}" aria-pressed="${on}">${on?"In plan":"+ Plan"}</button>`};
const cityB=c=>`<button class="sv" data-a="city" data-v="${c}" aria-pressed="${inList(c)}">${inList(c)?"In Plans":"Add to Plans"}</button>`;
const gmap=(n,c)=>`<a class="gm o g" href="${mapsLink(n,DATA[c].name)}" target="_blank" rel="noopener" aria-label="Open ${esc(n)} in Google Maps">${ic("pin",18)}</a>`;
const CARDS=document.documentElement.dataset.cards==="in"?"in":"";
function pinHTML(o){const cap=`<b>${esc(o.title)}</b><span>${esc(o.sub)}</span>`;return `<article class="pin${CARDS?" in":""}"><div class="mw"><a class="m" href="#${o.to}" aria-label="${esc(o.title)}">${o.media||im(o.k,o.r)}${CARDS?`<span class="ci">${cap}</span>`:""}</a>${o.rank?`<span class="n rk">${o.rank}</span>`:""}${o.note?`<span class="n">${esc(o.note)}</span>`:""}${o.left?`<span class="o l">${o.left}</span>`:""}${o.right?`<span class="o s">${o.right}</span>`:""}${o.map||""}</div>${CARDS?"":`<a class="c" href="#${o.to}" tabindex="-1">${cap}</a>`}</article>`}
const RT={place:[1.32,1,1.5,1.18,1.42,.86],dish:[1,1.25,.86],food:[.86,1.05],city:[1.45,1.3],guide:[1.3,1.5]};
const item=(r,html)=>({r,html});
const placePin=(c,p,o={})=>{const r=o.r||choose(p.id,RT.place);return item(r,()=>pinHTML({to:`place-${c}-${p.id}`,k:pKey(c,p.id),r,title:p.name,sub:`${CATS[p.cat].short} · ${o.area?p.area:DATA[c].name}`,left:planB(`${c}:${p.id}`),right:saveB(`${c}:p:${p.id}`),map:gmap(p.name,c),rank:o.rank}))};
const dishPin=(c,i,o={})=>{const d=DATA[c].dishes[i],r=o.r||choose(c+i,RT.dish);return item(r,()=>pinHTML({to:`dish-${c}-${i}`,k:dKey(c,i),r,title:d.name,sub:`${d.veg?"Veg":"Non-veg"} dish · ${DATA[c].name}`,right:saveB(`${c}:d:${i}`),rank:o.rank}))};
const foodPin=(c,f,o={})=>{const r=o.r||choose(f.id,RT.food);return item(r,()=>pinHTML({to:`food-${c}-${f.id}`,k:fKey(c,f.id),r,title:f.name,sub:`${f.type} · ${o.area?f.area:DATA[c].name} · ${priceLabel(f.price)}`,right:saveB(`${c}:f:${f.id}`),map:gmap(f.name,c),rank:o.rank}))};
const cityPin=c=>{const r=choose(c,RT.city);return item(r,()=>pinHTML({to:`city-${c}`,k:cKey(c),r,title:DATA[c].name,sub:`City guide · ${DATA[c].places.length} places`,note:"City guide",right:cityB(c)}))};
const sitePin=(x,sub)=>{const r=choose(x.id,[1.3,1,1.15,.9]);return item(r,()=>pinHTML({to:"site-"+x.id,k:"u-"+x.id,r,title:x.name,sub:sub||`${x.state} · near ${DATA[nearCity(x)[0][1]].name}`,note:"UNESCO, "+x.year,map:gmapAt(x)}))};
const gmapAt=x=>`<a class="gm o g" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.name+", "+x.state)}" target="_blank" rel="noopener" aria-label="Open ${esc(x.name)} in Google Maps">${ic("pin",18)}</a>`;
const whPin=(c,p,sub)=>{const u=UNESCO[c+":"+p.id],r=choose(p.id,RT.place);return item(r,()=>pinHTML({to:`place-${c}-${p.id}`,k:pKey(c,p.id),r,title:p.name,sub:sub||DATA[c].name,left:planB(`${c}:${p.id}`),right:saveB(`${c}:p:${p.id}`),map:gmap(p.name,c),note:"UNESCO"+(u&&u[1]?", "+u[1]:"")}))};
/* Guides: hand-written articles and the automatic Top 10, food, quiet-corner and itinerary guides */
const GUIDE={};EXC.forEach(x=>GUIDE[x.id]={id:x.id,x,kicker:x.kicker,title:x.title,desc:x.intro||"",tag:x.tag,city:/^x-(do|dish)-/.test(x.id)?x.id.split("-").pop():null});
FEATURED.forEach(f=>GUIDE[f.id]={id:f.id,f,kicker:f.kicker,title:f.title,desc:f.desc,tag:{plan:"itineraries",gems:"gems",food:"food",top:"top"}[f.type],city:f.city});
function guideList(g){if(g.x){const x=g.x;return x.dishes?DATA[x.dishes].dishes.map((d,i)=>["d",x.dishes,i]):x.dishRefs?x.dishRefs().map(([c,i])=>["d",c,i]):x.food?x.food().map(([c,f])=>["f",c,f]):x.items().map(([c,p])=>["p",c,p])}
  const f=g.f,c=f.city;if(f.legs)return f.legs.flatMap(([x])=>topPlaces(x).slice(0,6).map(p=>["p",x,p]));return f.type==="food"?[...DATA[c].dishes.map((d,i)=>["d",c,i]),...DATA[c].food.map(x=>["f",c,x])]:(f.type==="gems"?gemPlaces(c):topPlaces(c)).map(p=>["p",c,p])}
const listKey=([t,c,x])=>t==="d"?dKey(c,x):t==="f"?fKey(c,x.id):pKey(c,x.id);
const listPin=([t,c,x],o)=>t==="d"?dishPin(c,x,o):t==="f"?foodPin(c,x,o):placePin(c,x,o);
function guidePics(g){if(g.pics)return g.pics;if(g.f&&g.f.legs)return g.pics=[...g.f.legs.map(l=>cKey(l[0])),...topPlaces(g.city).map(p=>pKey(g.city,p.id)).slice(1)].filter(hasPh).slice(0,3);const seen=new Set(),ks=guideList(g).map(listKey).filter(k=>hasPh(k)&&!seen.has(PH[k])&&seen.add(PH[k]));const own=g.x?g.x.photo:g.f.photo;const s=ks.length>5?hash(g.id)%4:0;const a=[...ks.slice(s),...ks.slice(0,s)];if(own&&hasPh(own)&&!a.length)a.push(own);return g.pics=a.slice(0,3)}
const guideCount=g=>{if(g.f&&g.f.type==="plan")return plural(g.f.days,"day");const n=guideList(g).length;return `${n} ${g.tag==="food"?"picks":"places"}`};
const guidePin=g=>{const r=choose(g.id,RT.guide),ps=guidePics(g);return item(r,()=>pinHTML({to:`guide-${g.id}`,r,media:ps.length>2?`<span class="collage" style="aspect-ratio:1/${r}">${ps.map(k=>im(k)).join("")}</span>`:im(ps[0]||"city-jaipur",r),title:g.title,sub:`${g.kicker} · ${guideCount(g)}`,note:g.kicker}))};

/* ---------- Wall: columns of pins. New pins are only ever added below, so nothing on screen jumps ---------- */
class Wall{
  constructor(gen,finite,lead){this.gen=gen;this.finite=finite;this.lead=lead;this.items=[];this.n=0;this.el=document.createElement("div");this.el.className="wall";this.ro=new ResizeObserver(()=>this.fit());this.ro.observe(this.el)}
  fit(){const w=this.el.clientWidth;if(!w)return;const g=w<700?12:16,min=w<700?164:w<1100?198:226,n=Math.max(2,Math.floor((w+g)/(min+g)));this.cw=(w-g*(n-1))/n;
    if(n!==this.n||(this.lead&&Math.abs(w-this.ow)>2)){this.ow=w;this.n=n;this.h=Array(n).fill(0);this.cols=this.h.map(()=>{const d=document.createElement("div");d.className="col";return d});this.el.replaceChildren(...this.cols);
      if(this.lead){const l=this.lead,two=n>2,lw=two?this.cw*2+g:w,lh=Math.min(660,Math.round(lw*1.1));l.style.width=lw+"px";l.style.height=lh+"px";this.lw=two;this.el.style.paddingTop=two?"":lh+18+"px";this.el.append(l);if(two)[n-2,n-1].forEach(i=>{const d=document.createElement("div");d.style.height=lh+"px";this.cols[i].append(d);this.h[i]=lh+18})}const old=this.items;this.items=[];this.add(old)}
    this.fill()}
  add(list){const put=this.cols.map(()=>document.createDocumentFragment());
    list.forEach(it=>{const i=this.h.indexOf(Math.min(...this.h));const t=document.createElement("template");t.innerHTML=it.html();put[i].append(t.content);this.h[i]+=this.cw*it.r+(CARDS?18:86);this.items.push(it)});
    put.forEach((f,i)=>{const kids=[...f.children];this.cols[i].append(f);kids.forEach(hydrate)});if(this.el.isConnected)this.h=this.cols.map(c=>c.offsetHeight+18)}
  fill(){if(!this.n||!this.el.isConnected)return;if(this.finite){if(!this.done){this.done=1;this.add(this.gen())}return}
    const need=innerHeight+1600-this.el.getBoundingClientRect().top;let k=0;while(Math.min(...this.h)<need&&k++<12){const b=this.gen();if(!b.length)break;this.add(b)}}
}
let scrolling=0;addEventListener("scroll",()=>{if(!scrolling)scrolling=requestAnimationFrame(()=>{scrolling=0;const w=route.wall;if(w)w.fill()})},{passive:true});
/* A list that starts over when it runs out: this is what makes a wall endless */
const loop=a=>{let i=0;return n=>{const o=[];while(n-->0&&a.length)o.push(a[i++%a.length]);return o}};
const vegOnly=()=>S.profile.diet!=="nonveg";
function deck(c){const d=DATA[c],ps=d.places.filter(p=>hasPh(pKey(c,p.id))).sort((a,b)=>rankVal(b)-rankVal(a)+(S.profile.interests.includes(b.cat)-S.profile.interests.includes(a.cat))*.6),ds=d.dishes.map((x,i)=>i).filter(i=>hasPh(dKey(c,i))&&(d.dishes[i].veg||!vegOnly())),fs=d.food.filter(f=>hasPh(fKey(c,f.id))&&(f.diet==="veg"||!vegOnly()));
  return{p:loop(ps.map(p=>placePin(c,p))),d:loop(shuffle(ds).map(i=>dishPin(c,i))),f:loop(shuffle(fs).map(f=>foodPin(c,f))),g:loop(shuffle(Object.values(GUIDE).filter(g=>g.city===c&&guidePics(g).length)).map(guidePin)),c:loop([cityPin(c)])}}
function mixGen(pool,cities){const order=shuffle([...pool]),decks={},per=Math.min(3,order.length);let at=0,round=0;
  return()=>{const b=[];for(let k=0;k<per;k++){const c=order[at++%order.length],d=decks[c]=decks[c]||deck(c),m=per<2?3:1;b.push(...d.p(4*m),...d.d(2*m),...d.g(m),...(round%2?d.f(m):[]),...(cities&&(at<=order.length||at%5===0)?d.c(1):[]))}round++;return shuffle(b)}}
/* Home with a category or filters: every match once, a few cities at a time, then around again if there is plenty */
const isFree=p=>!(p.fee>0)&&!p.feeTBC&&!(p.price>0);
function listGen(cat,F){const mine=myCities(),pool=F.cities.length?[...F.cities]:[...mine,...shuffle(Object.keys(DATA).filter(c=>!mine.includes(c)))],veg=F.veg||vegOnly();const L=[];
  const only=F.cats.length||F.free;
  for(let i=0;i<pool.length;i+=3){const b=[];pool.slice(i,i+3).forEach(c=>{const d=DATA[c],gs=Object.values(GUIDE).filter(g=>g.city===c&&guidePics(g).length);
      if(["all","places","gems"].includes(cat))d.places.filter(p=>hasPh(pKey(c,p.id))&&(cat!=="gems"||p.gem)&&(!F.cats.length||F.cats.includes(p.cat))&&(!F.free||isFree(p))).forEach(p=>b.push(placePin(c,p)));
      if((cat==="all"&&!only)||cat==="food"){d.dishes.forEach((x,k)=>{if(hasPh(dKey(c,k))&&(x.veg||!veg))b.push(dishPin(c,k))});d.food.forEach(f=>{if(hasPh(fKey(c,f.id))&&(f.diet==="veg"||!veg))b.push(foodPin(c,f))});if(cat==="food")gs.filter(g=>g.tag==="food").forEach(g=>b.push(guidePin(g)))}
      if(cat==="plans")gs.filter(g=>g.tag==="itineraries").forEach(g=>b.push(guidePin(g)));
      if(cat==="guides"){if(hasPh(cKey(c)))b.push(cityPin(c));gs.filter(g=>g.tag!=="itineraries").forEach(g=>b.push(guidePin(g)))}
    });L.push(...shuffle(b))}
  if(L.length>60){const nx=loop(L);return{n:L.length,gen:()=>nx(18)}}let done=false;return{n:L.length,gen:()=>done?[]:(done=true,L)}}
function moreGen(c,cat,me){const d=DATA[c],P=(x,p)=>({id:`place-${x}-${p.id}`,i:placePin(x,p)});
  const ps=d.places.filter(p=>hasPh(pKey(c,p.id))).sort((a,b)=>(b.cat===cat)-(a.cat===cat)||rankVal(b)-rankVal(a)).map(p=>P(c,p));
  const eat=[...d.dishes.map((_,i)=>i).filter(i=>hasPh(dKey(c,i))).map(i=>({id:`dish-${c}-${i}`,i:dishPin(c,i)})),...d.food.filter(f=>hasPh(fKey(c,f.id))).map(f=>({id:`food-${c}-${f.id}`,i:foodPin(c,f)}))];
  const gs=Object.values(GUIDE).filter(g=>g.city===c&&guidePics(g).length).map(g=>({id:"guide-"+g.id,i:guidePin(g)}));const A=cat?ps:eat,B=cat?eat:ps,L=[];while(A.length||B.length||gs.length)L.push(...A.splice(0,4),...B.splice(0,2),...gs.splice(0,1));
  if(cat)shuffle(Object.keys(DATA).filter(x=>x!==c)).slice(0,8).forEach(x=>DATA[x].places.filter(p=>p.cat===cat&&hasPh(pKey(x,p.id))).sort((a,b)=>rankVal(b)-rankVal(a)).slice(0,3).forEach(p=>L.push(P(x,p))));
  const nx=loop(L.filter(x=>x.id!==me).map(x=>x.i));return()=>nx(18)}

/* ---------- Saving: only the buttons change, the page stays where it is ---------- */
let toastT;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("on"),2200)}
function sync(){const roots=[document,...Object.values(VIEWS).map(v=>v.el)];
  roots.forEach(r=>{$$('[data-a="save"]',r).forEach(b=>{const[c,k,id]=b.dataset.v.split(":"),on=isSaved(c,k,id);b.setAttribute("aria-pressed",on);if(!b.classList.contains("rnd"))b.textContent=on?"Saved":"Save"});
    $$('[data-a="pick"]',r).forEach(b=>{const[c,id]=b.dataset.v.split(":"),on=isPicked(c,id);b.setAttribute("aria-pressed",on);if(b.classList.contains("rnd")){b.innerHTML=ic(on?"check":"plus",18);return}b.textContent=b.classList.contains("btn")?(on?`In your ${DATA[c].name} plan`:`Add to ${DATA[c].name} plan`):on?"In plan":"+ Plan"});
    $$('[data-a="city"]',r).forEach(b=>{const on=inList(b.dataset.v);b.setAttribute("aria-pressed",on);b.textContent=on?"In Plans":"Add to Plans"})})}
const addCity=c=>{if(!inList(c))S.saved.push({city:c,kind:"c",id:c})};
const DO={
  save(v){const[c,k,id]=v.split(":"),i=S.saved.findIndex(s=>s.city===c&&s.kind===k&&s.id===id);if(i<0){S.saved.push({city:c,kind:k,id});toast("Saved")}else{S.saved.splice(i,1);toast("Removed from Saved")}save();sync()},
  pick(v){const[c,id]=v.split(":"),l=S.picks[c]=S.picks[c]||[],i=l.indexOf(id);if(i<0){l.push(id);addCity(c);toast(`Added to your ${DATA[c].name} plan`)}else{l.splice(i,1);toast("Removed from your plan")}save();sync();if(route.name==="plans")repaint()},
  city(c){if(inList(c)){S.saved=S.saved.filter(s=>!(s.kind==="c"&&s.city===c));toast(`${DATA[c].name} removed from Plans`)}else{addCity(c);toast(`${DATA[c].name} added to Plans`)}save();sync();if(dlg.open)cityDialog()},
  back(){back()},top(){scrollTo({top:0,behavior:"smooth"})},
  copy(v){const ok=()=>toast("Copied"),no=()=>toast("Copying is blocked here. Select the text instead.");try{navigator.clipboard.writeText(v).then(ok,no)}catch(e){no()}},
  scr(v,el){const s=el.closest(".hs,.bar").querySelector(".scr");s.scrollBy({left:Number(v)*s.clientWidth*.7})},
  shut(){if(dlg.dataset.hold)save();dlg.close()},addCity(){cityDialog()},
  clearQ(){Q.value="";suggest();Q.focus()},
  recent(v){Q.value=v;doSearch(v)}
};
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(b&&DO[b.dataset.a]){e.preventDefault();DO[b.dataset.a](b.dataset.v,b);return}
  const a=e.target.closest('a[href^="#"]');if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&e.button===0){e.preventDefault();closeSug();if(dlg.open)dlg.close();go(a.getAttribute("href").slice(1),a.closest("#rail"))}});

/* ---------- Dialogs ---------- */
function dialog(title,html){dlg.innerHTML=`<div><div class="dt"><h2>${title}</h2><button class="ib" data-a="shut" aria-label="Close">${ic("x",20)}</button></div>${html}</div>`;hydrate(dlg);if(!dlg.open)dlg.showModal()}
dlg.addEventListener("click",e=>{if(e.target===dlg&&!dlg.dataset.hold)dlg.close()});dlg.addEventListener("close",()=>{delete dlg.dataset.hold;if(route.name==="home"?VIEWS[route.h]&&VIEWS[route.h].key!==homeKey():route.name==="plans")refreshNow()});
function cityDialog(){const y=dlg.scrollTop;dialog("Add cities to Plans",`<div class="tiles">${Object.values(DATA).map(c=>`<button class="tile" data-a="city2" data-v="${c.id}" aria-pressed="${inList(c.id)}">${im(cKey(c.id))}<span>${esc(c.name)}<span class="mute sm" style="display:block;font-weight:400">${inList(c.id)?"In Plans":esc(c.state)}</span></span></button>`).join("")}</div><div class="acts"><button class="btn p" data-a="shut">Done</button></div>`);dlg.scrollTop=y}
DO.city2=c=>DO.city(c);

/* ---------- Shell ---------- */
function drawRail(){const cur=route.nav,due=dueSoon(),b=(k,l,i)=>`<a class="it" href="#${k}"${cur===k?' aria-current="page"':""}>${ic(i,23)}<span>${l}</span>${k==="alerts"&&due?`<span class="dot"></span>`:""}</a>`;
  const H=`${b("home","Home","home")}${b("explore","Explore","compass")}${b("plans","Plans","list")}${b("trips","Trips","map")}${b("saved","Saved","bookmark")}<span class="sp"></span>${b("alerts","Alerts","bell")}${b("new-trip","Create","plus")}`,K=document.documentElement.lang+H;if(rail._k!==K){const o=$("[aria-current]",rail),r=o&&o.getBoundingClientRect(),h=o&&o.getAttribute("href");rail._k=K;rail.innerHTML=H;const n=$("[aria-current]",rail);if(r&&n&&n.getAttribute("href")!==h&&window.glide)glide(n,r)}
  let av=null;try{av=localStorage.getItem("musafir-avatar")}catch(e){}const n=(S.profile.name||"").trim(),a=$("#ava");a.innerHTML=av?`<img src="${esc(av)}" alt="">`:n?esc(n[0].toUpperCase()):ic("user",20);a.toggleAttribute("aria-current",cur==="profile");$$(".tico",topEl).forEach(x=>{const h=x.getAttribute("href").slice(1);x.toggleAttribute("aria-current",cur===h);if(h==="alerts")$(".dot",x).hidden=!due})}
topEl.innerHTML=`<a class="word" href="#home">MUSAFIR</a><div class="sbox"><label for="q">${ic("search",20)}<input id="q" type="search" placeholder="Search places, dishes, restaurants and cities" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="sug"><button class="clr" data-a="clearQ" aria-label="Clear search" hidden>${ic("x",18)}</button></label><div id="sug" hidden></div></div><a class="tico" href="#saved" aria-label="Saved">${ic("bookmark",22)}</a><a class="tico" href="#alerts" aria-label="Alerts">${ic("bell",22)}<span class="dot" hidden></span></a><a class="ava" id="ava" href="#profile" aria-label="Your profile"></a>`;
const Q=$("#q"),SUG=$("#sug");let RQ=[];try{RQ=JSON.parse(localStorage.getItem("musafir.searches"))||[]}catch(e){}
const closeSug=()=>{SUG.hidden=true;Q.setAttribute("aria-expanded","false")};
const hit=it=>it.k==="city"?["city-"+it.c.id,cKey(it.c.id),it.c.name,"City guide · "+it.c.state]:it.k==="place"?[`place-${it.c.id}-${it.p.id}`,pKey(it.c.id,it.p.id),it.p.name,`${CATS[it.p.cat].short} · ${it.c.name}`]:it.k==="dish"?[`dish-${it.c.id}-${it.i}`,dKey(it.c.id,it.i),it.d.name,`Dish · ${it.c.name}`]:[`food-${it.c.id}-${it.f.id}`,fKey(it.c.id,it.f.id),it.f.name,`${it.f.type} · ${it.c.name}`];
const nameOf=it=>it.k==="city"?it.c.name:it.k==="place"?it.p.name:it.k==="dish"?it.d.name:it.f?it.f.name:"";
function found(q,scope="all"){const s=q.trim().toLowerCase();return searchItems(q,scope).filter(x=>x.k!=="soon").map((x,i)=>{const n=nameOf(x).toLowerCase();return[x,(x.k==="city"&&n.startsWith(s)?0:n.startsWith(s)?1:n.includes(s)?2:3)*1e4+i]}).sort((a,b)=>a[1]-b[1]).map(x=>x[0])}
function suggest(){const s=Q.value.trim();$(".clr",topEl).hidden=!Q.value;SUG.hidden=false;Q.setAttribute("aria-expanded","true");
  if(s){const L=found(s).slice(0,7);SUG.innerHTML=`<div><button class="sl" data-a="recent" data-v="${esc(s)}"><span class="ib f">${ic("search",18)}</span><b>Search “${esc(s)}”</b></button>${L.map(x=>{const h=hit(x);return `<a class="sl" href="#${h[0]}">${im(h[1])}<span><b>${esc(h[2])}</b><span class="sm mute">${esc(h[3])}</span></span></a>`}).join("")||`<p class="mute" style="padding:8px 10px">Nothing matches yet. Try a dish like kachori, a place like stepwell, or a city.</p>`}</div>`}
  else{const mine=myCities(),pop=["jaipur","mumbai","varanasi","kochi","udaipur","amritsar","delhi","darjeeling"].filter(c=>DATA[c]&&!mine.includes(c)).slice(0,8);const t=c=>`<a class="tile" href="#city-${c}">${im(cKey(c))}<span>${esc(DATA[c].name)}</span></a>`;
    SUG.innerHTML=`${RQ.length?`<h3>Recent searches</h3><div class="tag2">${RQ.map(r=>`<button class="chip" data-a="recent" data-v="${esc(r)}">${ic("clock",15)} ${esc(r)}</button>`).join("")}</div>`:""}${mine.length?`<h3>Cities in your Plans</h3><div class="tiles">${mine.slice(0,8).map(t).join("")}</div>`:""}<h3>Popular cities</h3><div class="tiles">${pop.map(t).join("")}</div>`}
  hydrate(SUG)}
function doSearch(s){s=s.trim();if(!s)return;RQ=[s,...RQ.filter(x=>x.toLowerCase()!==s.toLowerCase())].slice(0,6);try{localStorage.setItem("musafir.searches",JSON.stringify(RQ))}catch(e){}closeSug();Q.blur();ST.q=s;ST.scope="all";delete VIEWS.search;route.name==="search"?refreshNow(true):go("search")}
Q.addEventListener("focus",suggest);Q.addEventListener("input",suggest);
Q.addEventListener("keydown",e=>{const L=$$(".sl",SUG);let i=L.findIndex(x=>x.classList.contains("on"));
  if(e.key==="Enter"){e.preventDefault();i>=0?L[i].click():doSearch(Q.value)}else if(e.key==="Escape"){closeSug();Q.blur()}
  else if((e.key==="ArrowDown"||e.key==="ArrowUp")&&L.length){e.preventDefault();if(i>=0)L[i].classList.remove("on");i=(i+(e.key==="ArrowDown"?1:-1)+L.length)%L.length;L[i].classList.add("on");L[i].scrollIntoView({block:"nearest"})}});
document.addEventListener("pointerdown",e=>{if(!e.target.closest(".sbox"))closeSug()});
document.addEventListener("focusin",e=>{if(!e.target.closest(".sbox"))closeSug()});
document.addEventListener("keydown",e=>{if(e.key==="/"&&!dlg.open&&!e.target.closest("input,select,textarea")){e.preventDefault();Q.focus()}});
