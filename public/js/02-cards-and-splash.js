/* T4 layer: cards-and-splash (runs after app.js) */
/* T4: photo cards with a floating colour label, used only while T4 is on */
const RG_L={heritage:1,markets:4,nature:3,art:2,spiritual:1,experiences:3,nightlife:2};
const isRg=()=>document.documentElement.dataset.look==="rang";
function rgCard(c,p){const k=pKey(c,p.id);const cat=CATS[p.cat]||{short:"Place"};
  return `<div class="rg-card l${RG_L[p.cat]||1}" role="button" tabindex="0" data-act="openPlace" data-arg="${c}:${p.id}"><span class="rg-img ph art-${p.cat}" data-ph="${k}" style="${phStyle(k)}"></span><span class="rg-tag"><i></i>${esc(p.gem?"Hidden gem":cat.short)}</span><span class="rg-label"><b>${esc(p.name)}</b><span>${esc(p.area)} · ${dur(p.dur)}</span></span></div>`}
(function(){const _p=placeCard;placeCard=function(){return isRg()?rgCard(arguments[0],arguments[1]):_p.apply(this,arguments)};render()})();
/* The rolling wordmark: MUSAFIR, then the name in India's scripts, then back to MUSAFIR */
const RW=[["MUSAFIR","lat"],["मुसाफ़िर","deva"],["মুসাফির","bn"],["முசாஃபிர்","ta"],["ముసాఫిర్","te"],["મુસાફર","guj"],["ಮುಸಾಫಿರ್","kn"],["മുസാഫിർ","ml"],["ਮੁਸਾਫ਼ਿਰ","pa"],["مسافر","ur"],["ମୁସାଫିର","or"],["MUSAFIR","lat"]];
function mzRoll(host,fast,done){
  const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  host.setAttribute("aria-label","Musafir");
  host.innerHTML=`<span class="rg-roll" aria-hidden="true"><span class="rg-track">${RW.map(([w,c])=>`<span class="rg-w ${c}">${w}</span>`).join("")}</span></span>`;
  const tr=host.querySelector(".rg-track");let i=0;
  if(rm){if(done)setTimeout(done,300);return}
  const step=()=>{i++;tr.style.transform=`translateY(${-i*1.6}em)`;if(i<RW.length-1)setTimeout(step,i>=RW.length-3?(fast?260:380):(fast?140:230));else setTimeout(()=>{host.textContent="MUSAFIR";if(done)setTimeout(done,fast?200:350)},260)};
  setTimeout(step,fast?60:450);
}
/* Tap the logo on Home: the name rolls through the scripts, then Home refreshes */
document.addEventListener("click",e=>{const m=e.target.closest(".hello-top .mark");if(!m||!isRg()||m.dataset.rolling)return;m.dataset.rolling="1";
  try{window.scrollTo({top:0,behavior:"smooth"})}catch(_){window.scrollTo(0,0)}
  mzRoll(m,true,()=>render(true))});
/* Splash, only in T4 */
(function(){if(!isRg())return;
  const d=document.createElement("div");d.className="rg-splash";d.setAttribute("role","button");d.setAttribute("aria-label","Open Musafir");
  let bg="";try{bg=phStyle(pKey("jaipur","amber"))||""}catch(_){}
  const N=[["मुसाफ़िर","deva"],["মুসাফির","bn"],["முசாஃபிர்","ta"],["ముసాఫిర్","te"],["મુસાફર","guj"],["ಮುಸಾಫಿರ್","kn"],["മുസാഫിർ","ml"],["ਮੁਸਾਫ਼ਿਰ","pa"],["مسافر","ur"],["ମୁସାଫିର","or"],["मुसाफ़िर","deva"]];
  d.className="rg-splash v2";if(bg)d.setAttribute("style",bg);
  d.innerHTML=`<div class="rg-lock"><b class="rg-big"></b><small>India, city by city</small></div>`;
  document.body.appendChild(d);
  let done=false;const go=()=>{if(done)return;done=true;d.classList.add("out");setTimeout(()=>d.remove(),500)};d.onclick=go;
  mzRoll(d.querySelector(".rg-big"),false,()=>setTimeout(go,700));setTimeout(go,6500)})();
