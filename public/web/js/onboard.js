/* First visit: a full-screen welcome. Your answers print onto a travel pass on the right as you give them. */
let OBE=null;
const obDrift=()=>`<div class="drift" aria-hidden="true">${[0,1,2,3].map(c=>{const h=[0,1,2,3].map(r=>`<img src="img/w${c*4+r}.jpg" alt="" width="720" height="${[922,756,936,792][(r+c)%4]}">`).join("");return `<div class="dc${c%2?" up":""}">${h.repeat(4)}</div>`}).join("")}</div>`;
const PRIV=`<ul class="priv"><li>${ic("check",18)}<span>No email</span></li><li>${ic("check",18)}<span>No phone number</span></li><li>${ic("check",18)}<span>No account</span></li></ul><p class="mute pn">${ic("shield",20)}<span>Everything you save stays inside this website, in this browser. If you delete it, it is deleted forever.</span></p>`;
function obSteps(){const p=S.profile,n=Object.keys(DATA).length;return[
  ()=>`<h1 class="obig">India, planned your way</h1><p class="ole">Forts, food and hidden corners in ${n} cities, turned into day-by-day trips.</p>${PRIV}<div class="ofl"><b>Choose your language</b><div class="olang">${LANGS.map(([k,w])=>`<button class="chip" data-a="lang" data-v="${k}" aria-pressed="${LANG===k}" lang="${k}" data-nt>${w}</button>`).join("")}</div></div>`,
  ()=>`<h1>What should we call you?</h1><input class="oname" type="text" id="obname" value="${esc(p.name)}" placeholder="Your first name" maxlength="30" aria-label="Your first name" autocomplete="given-name"><div class="ofl"><b>How do you eat?</b>${segOf("ob","diet",DIETS.map(d=>[d[0],d[1]]),p.diet)}</div><div class="ofl"><b>Spice</b>${segOf("ob","spice",[["mild","Mild"],["medium","Medium"],["hot","Bring it on"]],p.spice)}</div>`,
  ()=>`<h1>What do you like on a trip?</h1>${chipsOf("obInt",INTERESTS,k=>p.interests.includes(k))}<div class="ofl"><b>Pace</b>${segOf("ob","pace",Object.entries(PACES).map(([k,x])=>[k,x.label]),p.pace)}</div><div class="ofl"><b>Budget</b>${segOf("ob","budget",[1,2,3].map(b=>[b,`${BUDGETS[b].label} ${BUDGETS[b].name}`]),p.budget)}</div>`,
  ()=>`<h1>Where are you headed?</h1><p class="ole">Pick as many cities as you like. They go into your Plans.</p><div class="ocity">${Object.values(DATA).map(c=>`<button class="chip" data-a="obCity" data-v="${c.id}" aria-pressed="${inList(c.id)}">${esc(c.name)}</button>`).join("")}</div>`,
  ()=>`<h1 class="obig">${p.name.trim()?`You're all set, ${esc(p.name.trim())}`:"You're all set"}</h1><p class="ole">Your travel pass is ready. You can change any of it later in Profile.</p>${PRIV}`]}
function obPass(){const p=S.profile,c=myCities().map(x=>tx(DATA[x].name)),f=(l,v)=>`<div><small>${l}</small><b>${v}</b></div>`,s=ST.ob;
  return `<div class="ph0"><span class="w">MUSAFIR</span><span>Your travel pass</span></div><div class="pg">${f("Traveller",esc(p.name.trim()||"…"))}${f("Food",s<1?"…":(DIETS.find(d=>d[0]===p.diet)||["",""])[1])}${f("Pace",s<2?"…":PACES[p.pace].label)}${f("Budget",s<2?"…":BUDGETS[p.budget].name)}</div><div class="pc"><small>Going to</small><b>${s<3?"…":c.length?esc(c.slice(0,4).join(", "))+(c.length>4?` +${c.length-4}`:""):"All of India"}</b></div><i class="bars"></i>${s===4?`<span class="stamp">Ready to go</span>`:""}`}
function welcome(keep){const steps=obSteps(),s=ST.ob=Math.max(0,Math.min(4,ST.ob||0));
  if(!OBE){OBE=document.createElement("div");OBE.id="ob";OBE.setAttribute("role","dialog");OBE.setAttribute("aria-modal","true");OBE.setAttribute("aria-label","Welcome to Musafir");OBE.innerHTML=`<div class="ol"><div class="ot"><span class="word">MUSAFIR</span><button class="lk" data-a="obDone">Skip</button></div><div class="ob1"></div><div class="of"></div></div><div class="or">${obDrift()}<div class="pass"></div></div>`;document.body.append(OBE);[main,rail,topEl].forEach(x=>x.inert=true);document.documentElement.classList.add("lock");hydrate(OBE)}
  const b=$(".ob1",OBE),y=keep?b.scrollTop:0;b.innerHTML=`<div class="${keep?"":"oin"}">${steps[s]()}</div>`;b.scrollTop=y;
  $(".of",OBE).innerHTML=`<div class="road" style="--p:${s/4}" role="img" aria-label="Step ${s+1} of 5"><i></i>${[0,1,2,3,4].map(i=>`<span class="${i<=s?"on":""}"></span>`).join("")}<em>${ic("pin",22)}</em></div><div class="acts">${s?`<button class="btn" data-a="obBack">Back</button>`:""}<button class="btn p big" data-a="${s<4?"obNext":"obDone"}">${s===0?"Let's go":s<4?"Next":"Open Musafir"} ${ic("arrow",18)}</button></div>`;
  const P=$(".pass",OBE);P.className="pass"+(s?" on":"")+(s===4?" done":"");P.innerHTML=obPass();
  if(!keep){const f=s===1?$("#obname"):$(".btn.p",OBE);if(f)f.focus({preventScroll:true})}}
Object.assign(DO,{
  ob(v){const[k,x]=kv(v);S.profile[k]=num(x);welcome(true)},obInt(k){flip(S.profile.interests,k);welcome(true)},
  obCity(c){inList(c)?S.saved=S.saved.filter(s=>!(s.kind==="c"&&s.city===c)):addCity(c);welcome(true)},
  obNext(){ST.ob++;save();welcome()},obBack(){ST.ob--;welcome()},
  /* The finished travel pass grows until it is the Home page. Browsers without view transitions get a plain fade. */
  obDone(){save();const e=OBE,R=document.documentElement;if(!e)return;const full=ST.ob===4&&document.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches;
    const open=()=>{OBE=null;[main,rail,topEl].forEach(x=>x.inert=false);R.classList.remove("lock");delete VIEWS.home;route.h="";drawRail();show("home");if(location.hash)history.replaceState(null,"",location.pathname+location.search)};
    if(!full){open();e.classList.add("out");setTimeout(()=>e.remove(),450);return}
    R.classList.add("vt0");const t=document.startViewTransition(()=>{e.remove();open();R.classList.replace("vt0","vt1")});t.finished.finally(()=>R.classList.remove("vt0","vt1"))},
  replay(){ST.ob=0;welcome()}
});
document.addEventListener("keydown",e=>{if(OBE&&e.key==="Enter"&&e.target.id==="obname"){e.preventDefault();DO.obNext()}});
document.addEventListener("input",e=>{if(e.target.id==="obname"){S.profile.name=e.target.value;$(".pass",OBE).innerHTML=obPass()}});
