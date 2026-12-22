/* T4 layer: trip-and-city (runs after app.js) */
(function(){
  /* Stronger city covers, taken from each city's own place photos */
  const PREF={mumbai:["gateway","csmt","marine"],bengaluru:["lalbagh","palace","cubbon"],surat:[/Dutch/,"dumas"]};
  Object.entries(PREF).forEach(([c,ids])=>{if(!DATA[c])return;let k=null;
    for(const id of ids){const p=id instanceof RegExp?DATA[c].places.find(x=>id.test(x.name)):findPlace(c,id);if(p&&PH[pKey(c,p.id)]){k=pKey(c,p.id);break}}
    if(!k){const p=topPlaces(c).find(p=>PH[pKey(c,p.id)]);if(p)k=pKey(c,p.id)}
    if(k){PH[cKey(c)]=PH[k];try{if(CR[k])CR[cKey(c)]=CR[k]}catch(_){}}});
  const LOCAL=(typeof BZ_LOCAL!=="undefined")?BZ_LOCAL:{};
  const _r=render;render=function(){_r.apply(this,arguments);if(!isRg())return;
    if(UI.view==="trip"){const t=cur();if(t){
      const th=app.querySelector(".trip-head");
      if(th&&!app.querySelector(".trip-explore")){th.classList.add("has-ph");const s=phStyle(cKey(t.city));if(s)th.setAttribute("style",(th.getAttribute("style")||"")+";"+s);
        th.insertAdjacentHTML("afterend",`<button class="trip-explore" data-act="openCity" data-arg="${t.city}"><span class="te-ic">${ic("pin",15)}</span><span class="te-tx"><b>Explore ${esc(DATA[t.city].name)}</b><small>Places, food and history in the city guide</small></span>${ic("arrow",16)}</button>`)}
      const est=app.querySelector(".est");if(est){let n=est;while(n.parentElement&&n.parentElement!==app)n=n.parentElement;if(n.parentElement===app)app.appendChild(n)}}}
    const cn=app.querySelector(".cityhero .ch-name"),cs=app.querySelector(".cityhero .ch-sub");
    if(cn&&cs){const c=Object.values(DATA).find(x=>x.name===cn.textContent.trim());const L=c&&LOCAL[c.id];if(L){cs.textContent=L[0];cs.className="ch-sub native "+L[1]}}
  };
  render();
})();
