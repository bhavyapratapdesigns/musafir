/* T4 layer: onboarding-and-nav (runs after app.js) */
(function(){
  /* Intro slides, then Create your profile */
  const OBS=[
    {k:pKey("jaipur","amber"),t:"India, city by city",d:`Forts, bazaars, temples and hidden gems across ${Object.keys(DATA).length} Indian cities, and more on the way.`},
    {k:pKey("jaipur","jalmahal"),t:"Plans that fit your day",d:"Pick your days, food and budget. Musafir lays out each day, hour by hour, with travel times."},
    {k:(()=>{const i=DATA.jaipur.dishes.findIndex(d=>/baati/i.test(d.name));return i>=0&&PH[dKey("jaipur",i)]?dKey("jaipur",i):"f-ahmedabad-manek"})(),t:"Eat like a local",d:"Every city's signature dishes, and the places that make them best."}];
  const _vo=viewOnboard;
  function obIntro(){const i=Math.min(UI.obSlide||0,OBS.length-1),s=OBS[i],last=i===OBS.length-1;
    return `<div class="obi obs ph" data-ph="${s.k}" style="${phStyle(s.k)}">
      <div class="obs-top"><div class="obs-bars" aria-hidden="true">${OBS.map((_,j)=>`<span class="${j<=i?"on":""}"></span>`).join("")}</div><button class="obs-skip" data-act="obIntroDone">Skip</button></div>
      <div class="obs-body"><span class="obs-step">${i+1} of ${OBS.length}</span><h1 class="obs-t">${s.t}</h1><p class="obs-d">${s.d}</p>
      <div class="obs-foot">${i>0?`<button class="obs-back" aria-label="Previous" data-act="obSlide" data-arg="${i-1}">${ic("back",20)}</button>`:`<span></span>`}
      ${last?`<button class="btn obs-cta" data-act="obIntroDone">Create my profile ${ic("arrow",18)}</button>`:`<button class="obs-next" data-act="obSlide" data-arg="${i+1}">Next ${ic("arrow",18)}</button>`}</div></div></div>`}
  function obName(){const d=UI.ob.d||{};
    return `<div class="obn"><div class="obn-top"><button class="round" aria-label="Back" data-act="obIntroBack">${ic("back")}</button><div class="obn-bar" aria-hidden="true"><span style="width:25%"></span></div></div>
      <span class="eyebrow">Create your profile</span><h1 class="obn-t">What should we call you?</h1><p class="muted">Just a first name. It stays on this phone.</p>
      <label for="ob-name" class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Your first name</label><input class="obn-in" id="ob-name" data-field="ob.name" value="${esc(d.name||"")}" placeholder="Your first name" autocomplete="given-name" maxlength="30">
      <div class="obn-foot"><button class="btn block" data-act="obNext">Continue ${ic("arrow",18)}</button><button class="link" data-act="obSkip" style="align-self:center">Skip and use defaults</button></div></div>`}
  viewOnboard=function(){if(!isRg()||!UI.ob)return _vo();if(UI.ob.step===0&&!UI.ob.intro)return obIntro();if(UI.ob.step===0)return obName();return _vo()};
  A.obSlide=function(n){UI.obSlide=Math.max(0,Math.min(OBS.length-1,Number(n)||0));render()};
  A.obIntroDone=function(){UI.ob.intro=true;render(true)};
  A.obIntroBack=function(){UI.ob.intro=false;UI.obSlide=OBS.length-1;render(true)};
  A.replayIntro=function(){const p=S.profile||{};UI.ob={step:0,intro:false,d:{...p,interests:[...(p.interests||[])]}};UI.obSlide=0;UI.prev=UI.view;UI.view="onboard";render(true)};
  let sx=null,sy=null;
  document.addEventListener("pointerdown",e=>{if(e.target.closest(".obi")){sx=e.clientX;sy=e.clientY}});
  document.addEventListener("pointerup",e=>{if(sx===null)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;if(!document.querySelector(".obi")||Math.abs(dx)<50||Math.abs(dy)>Math.abs(dx))return;const i=UI.obSlide||0;if(dx<0&&i<OBS.length-1)A.obSlide(i+1);else if(dx>0&&i>0)A.obSlide(i-1)});
  /* Menu bar: the mango pill glides from the old tab to the new one */
  let gx=null;
  const _r=render;render=function(){_r.apply(this,arguments);const ni=navEl.querySelector(".nav-in");if(!ni||!isRg())return;
    const cur=ni.querySelector('[aria-current="page"]');const g=document.createElement("span");g.className="nav-glide";g.setAttribute("aria-hidden","true");ni.prepend(g);
    if(!cur){g.style.opacity="0";return}const vert=ni.offsetHeight>ni.offsetWidth,x=vert?`0px,${cur.offsetTop}px`:`${cur.offsetLeft}px,0px`;
    if(gx===null||gx===x){g.style.transform=`translate(${x})`}else{g.style.transition="none";g.style.transform=`translate(${gx})`;void g.offsetWidth;g.style.transition="";g.style.transform=`translate(${x})`}
    gx=x};
  render();
})();
