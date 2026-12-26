/* Feedback: nobody gets stuck, and every click is felt.
   A failed button shows a bar with "Try again" (repeats the same click); a page that fails to draw shows
   "Try again" and "Go to Home"; offline and cities that didn't load get a bar too; everything clickable dips when pressed.
   Text is English here; i18n.js translates it on screen. */
(function(){
  const bar=document.createElement("div");bar.className="mz-bar";bar.setAttribute("role","alert");bar.hidden=true;document.body.appendChild(bar);
  let barT,again=null;
  function showBar(msg,retry,stay){
    again=retry||(()=>location.reload());
    bar.innerHTML='<span class="mz-bar-t"></span><button type="button" class="mz-bar-b">Try again</button><button type="button" class="mz-bar-x" aria-label="Close">×</button>';
    bar.querySelector(".mz-bar-t").textContent=msg;
    bar.hidden=false;requestAnimationFrame(()=>bar.classList.add("on"));
    clearTimeout(barT);if(!stay)barT=setTimeout(hideBar,9000);
  }
  function hideBar(){bar.classList.remove("on");clearTimeout(barT);setTimeout(()=>{if(!bar.classList.contains("on"))bar.hidden=true},250)}
  bar.addEventListener("click",e=>{
    if(e.target.closest(".mz-bar-x")){hideBar();return}
    if(e.target.closest(".mz-bar-b")){const f=again;hideBar();try{f&&f()}catch(err){console.error(err);showBar("Something went wrong. Try again.",f)}}
  });
  window.MZ_FEEDBACK={showBar,hideBar};

  /* pages that fail to draw */
  const card=(el,retry)=>{el.innerHTML='<div class="mz-fail"><div class="mz-fail-ic" aria-hidden="true">!</div><h2>This screen didn\'t load.</h2><div class="mz-fail-row"><button type="button" class="mz-fail-retry">Try again</button><button type="button" class="mz-fail-home">Go to Home</button></div></div>';
    el.querySelector(".mz-fail-retry").onclick=retry;
    el.querySelector(".mz-fail-home").onclick=()=>{if(location.hash&&location.hash!=="#")location.hash="";else location.reload()}};
  if(typeof paint==="function"){const _paint=paint;paint=function(v){try{return _paint.apply(this,arguments)}catch(e){console.error(e);card(v.el,()=>{try{_paint(v)}catch(err){console.error(err);showBar("Something went wrong. Try again.",()=>location.reload())}})}}}
  if(typeof show==="function"){const _show=show;show=function(h){try{return _show.apply(this,arguments)}catch(e){console.error(e);const m=document.getElementById("main")||document.body;const box=document.createElement("div");m.appendChild(box);card(box,()=>{box.remove();show(h)})}}}

  /* buttons that fail */
  if(typeof DO==="object")Object.keys(DO).forEach(k=>{const f=DO[k];if(typeof f!=="function")return;
    DO[k]=function(v,el){const retry=()=>DO[k](v,el&&el.isConnected?el:undefined);
      try{const r=f.apply(this,arguments);if(r&&typeof r.catch==="function")r.catch(e=>{console.error(e);showBar("Something went wrong. Try again.",retry)});return r}
      catch(e){console.error(e);showBar("Something went wrong. Try again.",retry)}}});
  let last=0;
  const stray=e=>{const now=Date.now();if(now-last<1500)return;last=now;console.error(e);showBar("Something went wrong. Try again.",()=>{try{typeof repaint==="function"?repaint():location.reload()}catch(err){location.reload()}})};
  window.addEventListener("error",e=>{if(e.target&&e.target!==window)return;if(/ResizeObserver/.test(e.message||""))return;stray(e.error||e.message)});
  window.addEventListener("unhandledrejection",e=>{const r=e.reason;if(r&&r.name==="AbortError")return;stray(r)});

  /* connection */
  const off=()=>showBar("You're offline. Your saved trips still open.",()=>{if(navigator.onLine)location.reload();else off()},true);
  window.addEventListener("offline",off);
  window.addEventListener("online",()=>{hideBar();if(typeof toast==="function")toast("Back online")});
  const failed=(window.MUSAFIR&&MUSAFIR.failed)||[];
  if(failed.length)setTimeout(()=>showBar("Some cities didn't load.",()=>location.reload(),true),1200);
  else if(!navigator.onLine)setTimeout(off,1200);

  /* click feedback */
  const TAP='button,a,[data-a],[role="button"],label,summary,select';
  let pressed=null;
  document.addEventListener("pointerdown",e=>{const t=e.target.closest&&e.target.closest(TAP);if(!t||t.disabled)return;pressed=t;t.classList.add("mz-press")},{passive:true});
  const release=()=>{if(!pressed)return;const t=pressed;pressed=null;setTimeout(()=>t.classList.remove("mz-press"),90)};
  ["pointerup","pointercancel","pointerleave","dragstart"].forEach(n=>document.addEventListener(n,release,{passive:true}));
  document.addEventListener("scroll",release,{passive:true,capture:true});
  document.addEventListener("touchstart",()=>{},{passive:true});
  document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest(TAP);if(!t)return;
    try{if(navigator.vibrate&&!matchMedia("(prefers-reduced-motion: reduce)").matches)navigator.vibrate(8)}catch(_){}
    t.classList.remove("mz-tapped");void t.offsetWidth;t.classList.add("mz-tapped");setTimeout(()=>t.classList.remove("mz-tapped"),320)},true);
})();
