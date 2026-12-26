/* Feedback layer: nobody gets stuck, and every tap is felt.
   - A button that fails shows a bar with "Try again" (repeats the same tap) and the screen stays usable.
   - A screen that fails to draw is replaced by a card with "Try again" and "Go to Home".
   - Offline / back online, and cities that didn't load, show a bar with "Try again".
   - Every tappable thing shrinks a little when pressed, and Android phones give a tiny buzz. */
(function(){
  const tr=s=>window.trUI?trUI(s):s;
  /* ---------- the bar ---------- */
  const bar=document.createElement("div");bar.className="mz-bar";bar.setAttribute("role","alert");bar.hidden=true;
  document.body.appendChild(bar);
  let barT,again=null;
  function showBar(msg,retry,stay,label){
    again=retry||(()=>location.reload());
    bar.innerHTML=`<span class="mz-bar-t"></span><button type="button" class="mz-bar-b"></button><button type="button" class="mz-bar-x" aria-label="Close">×</button>`;
    bar.querySelector(".mz-bar-t").textContent=tr(msg);
    bar.querySelector(".mz-bar-b").textContent=tr(label||"Try again");
    bar.hidden=false;requestAnimationFrame(()=>bar.classList.add("on"));
    clearTimeout(barT);if(!stay)barT=setTimeout(hideBar,9000);
  }
  function hideBar(){bar.classList.remove("on");clearTimeout(barT);setTimeout(()=>{if(!bar.classList.contains("on"))bar.hidden=true},250)}
  bar.addEventListener("click",e=>{
    if(e.target.closest(".mz-bar-x")){hideBar();return}
    if(e.target.closest(".mz-bar-b")){const f=again;hideBar();try{f&&f()}catch(err){console.error(err);showBar("Something went wrong. Try again.",f)}}
  });
  window.MZ_FEEDBACK={showBar,hideBar};

  /* ---------- screens that fail to draw ---------- */
  const _render=render;
  function fallback(err){
    console.error(err);
    const app=document.getElementById("app");if(!app)return;
    app.innerHTML=`<div class="mz-fail"><div class="mz-fail-ic" aria-hidden="true">!</div><h2 class="h2">${tr("This screen didn't load.")}</h2>
      <div class="mz-fail-row"><button type="button" class="btn mz-fail-retry">${tr("Try again")}</button><button type="button" class="btn soft mz-fail-home">${tr("Go to Home")}</button></div></div>`;
    app.querySelector(".mz-fail-retry").onclick=()=>{try{_render(true)}catch(e){fallback(e)}};
    app.querySelector(".mz-fail-home").onclick=()=>{try{UI.sheet=null;UI.view="home";_render(true)}catch(e){location.reload()}};
    const nav=document.getElementById("nav")||document.querySelector(".nav");if(nav)nav.hidden=false;
  }
  render=function(){try{return _render.apply(this,arguments)}catch(e){fallback(e)}};

  /* ---------- buttons that fail ---------- */
  Object.keys(A).forEach(k=>{
    const f=A[k];if(typeof f!=="function")return;
    A[k]=function(arg,el){
      const retry=()=>A[k](arg,el&&el.isConnected?el:undefined);
      try{const r=f.apply(this,arguments);if(r&&typeof r.catch==="function")r.catch(e=>{console.error(e);showBar("Something went wrong. Try again.",retry)});return r}
      catch(e){console.error(e);showBar("Something went wrong. Try again.",retry);try{if(!document.querySelector("#app > *"))fallback(e)}catch(_){}}
    };
  });
  let last=0;
  const stray=e=>{const now=Date.now();if(now-last<1500)return;last=now;console.error(e);showBar("Something went wrong. Try again.",()=>{try{_render()}catch(err){location.reload()}})};
  window.addEventListener("error",e=>{if(e.target&&e.target!==window)return;if(/ResizeObserver/.test(e.message||""))return;stray(e.error||e.message)});
  window.addEventListener("unhandledrejection",e=>{const r=e.reason;if(r&&r.name==="AbortError")return;stray(r)});

  /* ---------- connection ---------- */
  window.addEventListener("offline",()=>showBar("You're offline. Your saved trips still open.",()=>{if(navigator.onLine)location.reload();else showBar("You're offline. Your saved trips still open.",null,true)},true));
  window.addEventListener("online",()=>{hideBar();toast(tr("Back online"))});
  const failed=(window.MUSAFIR&&MUSAFIR.failed)||[];
  if(failed.length)setTimeout(()=>showBar("Some cities didn't load.",()=>location.reload(),true),1200);
  else if(!navigator.onLine)setTimeout(()=>showBar("You're offline. Your saved trips still open.",()=>location.reload(),true),1200);

  /* ---------- new version ---------- */
  /* The offline worker updates itself in the background; when a new version takes over, offer a refresh instead of reloading mid-use. */
  if("serviceWorker" in navigator){let had=!!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!had){had=true;return}showBar("A new version of Musafir is ready.",()=>location.reload(),true,"Refresh")})}

  /* ---------- tap feedback ---------- */
  const TAP='button,a,[data-act],[role="button"],label,summary,.chip,.lang-card,.sh-opt';
  let pressed=null;
  const press=e=>{const t=e.target.closest&&e.target.closest(TAP);if(!t||t.disabled)return;pressed=t;t.classList.add("mz-press")};
  const release=()=>{if(!pressed)return;const t=pressed;pressed=null;setTimeout(()=>t.classList.remove("mz-press"),90)};
  document.addEventListener("pointerdown",press,{passive:true});
  ["pointerup","pointercancel","pointerleave","dragstart"].forEach(n=>document.addEventListener(n,release,{passive:true}));
  document.addEventListener("scroll",release,{passive:true,capture:true});
  document.addEventListener("touchstart",()=>{},{passive:true}); /* lets iOS show :active */
  document.addEventListener("click",e=>{
    const t=e.target.closest&&e.target.closest(TAP);if(!t)return;
    try{if(navigator.vibrate&&!matchMedia("(prefers-reduced-motion: reduce)").matches)navigator.vibrate(8)}catch(_){}
    t.classList.remove("mz-tapped");void t.offsetWidth;t.classList.add("mz-tapped");setTimeout(()=>t.classList.remove("mz-tapped"),320);
  },true);
})();
