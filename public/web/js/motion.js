/* Smooth selections. Pages redraw when you choose something, so this notes where things were before the click
   and moves the yellow, the panels and the switches from there to their new place. */
(()=>{
const calm=matchMedia("(prefers-reduced-motion: reduce)"),EASE="cubic-bezier(.3,1.18,.4,1)",PICK=".chip[aria-pressed],.seg button[aria-pressed],.ptabs button[aria-selected]",FOLD='[data-a="pf"],[data-a="acc"]';
const on=b=>(b.getAttribute("aria-pressed")||b.getAttribute("aria-selected"))==="true",key=b=>(b.closest("#ob")?"o ":b.closest("dialog")?"d ":"m ")+b.dataset.a+" "+b.dataset.v;
const group=b=>{const v=b.dataset.v||"",i=v.indexOf(":");return key(b).split(" ").slice(0,2).join(" ")+(b.closest(".seg")&&i>0?v.slice(0,i):"")};
const all=s=>[...document.querySelectorAll(s)];
window.glide=(el,r)=>{if(calm.matches)return;const n=el.getBoundingClientRect();if(!n.width||!r.width)return;
  el.animate([{left:r.left-n.left+"px",top:r.top-n.top+"px",width:r.width+"px",height:r.height+"px"},{left:"0px",top:"0px",width:n.width+"px",height:n.height+"px"}],{duration:460,easing:EASE,pseudoElement:"::before"});
  const ink=getComputedStyle(document.body).color;el.animate([{color:ink},{}],{duration:260})};
window.soft=(el,y=0)=>{if(el&&!calm.matches)el.animate([{opacity:0,transform:y?`translateY(${y}px)`:"none"},{opacity:1,transform:"none"}],{duration:340,easing:"ease-out"})};
let was=null;
addEventListener("click",e=>{was=null;if(calm.matches||!e.target.closest)return;const b=e.target.closest(PICK),f=e.target.closest(FOLD);
  if(b){const g=group(b);was={g,m:new Map(all(PICK).filter(x=>group(x)===g).map(x=>[key(x),{on:on(x),r:x.getBoundingClientRect()}]))}}
  else if(f)was={h:new Map(all(FOLD).map(x=>[key(x),x.parentElement.offsetHeight]))}},true);
addEventListener("click",()=>{const w=was;was=null;if(!w)return;
  if(w.h){all(FOLD).forEach(x=>{const p=x.parentElement,a=w.h.get(key(x)),b=p.offsetHeight;if(!a||a===b)return;p.animate([{height:a+"px",overflow:"hidden"},{height:b+"px",overflow:"hidden"}],{duration:340,easing:"cubic-bezier(.3,.8,.3,1)"});if(b>a)[...p.children].slice(1).forEach(c=>soft(c))});return}
  const now=all(PICK).filter(x=>group(x)===w.g),A=[...w.m.values()].filter(x=>x.on),B=now.filter(on);
  if(A.length===1&&B.length===1){const o=w.m.get(key(B[0]));if(o&&o.on)return;glide(B[0],A[0].r);
    /* Tabs that swap what is below them bring it in softly */
    if(!B[0].closest(".seg")){const pg=B[0].closest(".page");let c=B[0];while(pg&&c.parentElement!==pg&&c.parentElement)c=c.parentElement;if(pg)while((c=c.nextElementSibling))soft(c,14)}return}
  now.forEach(x=>{const o=w.m.get(key(x)),n=on(x);if(!o||o.on===n)return;x.animate(n?[{opacity:0,transform:"scale(.6)"},{opacity:1,transform:"none"}]:[{opacity:1,transform:"none"},{opacity:0,transform:"scale(.8)"}],{duration:n?320:220,easing:n?EASE:"ease-out",pseudoElement:"::before"})})});
addEventListener("change",e=>{const t=e.target;if(calm.matches||!t.id||t.getAttribute("role")!=="switch"||t.isConnected)return;const n=document.getElementById(t.id);if(!n)return;const c=n.checked;
  n.animate([{transform:`translateX(${c?0:22}px)`},{transform:`translateX(${c?22:0}px)`}],{duration:260,easing:EASE,pseudoElement:"::after"});const bg=getComputedStyle(n).backgroundColor,off=getComputedStyle(document.documentElement).getPropertyValue("--hover");n.animate([{backgroundColor:c?off:"#FFB72B"},{backgroundColor:bg}],{duration:220})});
})();
