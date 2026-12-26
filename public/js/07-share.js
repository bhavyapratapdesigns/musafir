/* Share a trip (runs after 06-…): a pink Share button on the day-pills row opens a sheet with
   WhatsApp (text), PDF (every place links to Google Maps), PNG picture and Copy text.
   All four come from one description of the trip (tripDoc), so they always say the same thing.
   Adapted from the website's share.js. */
(function(){
  const NOTE="Travel times are estimates from distance. Check opening hours and closing days before you go.";
  const COST="Costs are approximate, not final prices.";
  let SAVER=null;if(window.claude&&claude.use)claude.use("downloads").then(d=>{SAVER=d},()=>{});
  const curTrip=()=>S.trips.find(x=>x.id===UI.tripId);
  const dayRoute=(t,D)=>{const p=retime(t,D).filter(r=>r.target).map(r=>`${r.target.lat},${r.target.lng}`),mid=p.slice(1,-1).slice(0,8);
    return p.length>1?`https://www.google.com/maps/dir/?api=1&origin=${p[0]}&destination=${p[p.length-1]}${mid.length?"&waypoints="+encodeURIComponent(mid.join("|")):""}&travelmode=driving`:""};

  function tripDoc(t){
    const C=DATA[t.city],g=GROUPS.find(x=>x[0]===t.opts.group),e=estimate(t),n=t.days.length;
    return{file:`musafir-${t.city}-${n}-day${n>1?"s":""}`,title:`${C.name}, ${n} day${n>1?"s":""}`,sub:[dayLabel(t,0),g&&g[1]].filter(Boolean),est:e,k:"city-"+t.city,
      days:t.days.map((d,i)=>({label:`Day ${i+1}`+(dayLabel(t,i)?", "+dayLabel(t,i):""),title:dayTitle(t,d),route:dayRoute(t,d),
        rows:retime(t,d).map(r=>{const m=r.it.k==="meal",x=r.target,l=m?(MEALDEF[r.it.meal]||MEALDEF.lunch).label:"";
          return{t:fmt(r.start),n:x?x.name:l,s:m?(x?`${l} · ${x.area}`:"Pick a place near your last stop"):x.area,meal:m,k:x?(m?fKey(t.city,x.id):pKey(t.city,x.id)):"",u:x?mapsLink(x.name,C.name):""}})}))};
  }
  const spend=d=>`Estimated spend per person: ${inr(d.est.low)}–${inr(d.est.high)}`;
  function tripText(d){
    return[`*${d.title}*`,...(d.sub.length?[d.sub.join(" · ")]:[]),
      ...d.days.map(D=>["",`*${D.label}: ${D.title}*`,...D.rows.map(r=>`${r.t}  ${r.meal&&r.s?r.s.split(" · ")[0]+": ":""}${r.n}${r.u?"\n      "+r.u:""}`),...(D.route?[`Day route: ${D.route}`]:[])].join("\n")),
      "",spend(d),`_${COST}_`,"","Planned with Musafir"].join("\n");
  }

  /* ---------- drawing ---------- */
  const loadPic=k=>new Promise(ok=>{const u=photoURL(PH[k]);if(!u)return ok(null);const i=new Image();if(/^https?:/.test(u)&&!u.startsWith(location.origin))i.crossOrigin="anonymous";
    const tm=setTimeout(()=>ok(null),7000);i.onload=()=>{clearTimeout(tm);ok(i)};i.onerror=()=>{clearTimeout(tm);ok(null)};i.src=u});
  async function fonts(){const cs=getComputedStyle(document.documentElement),B=cs.getPropertyValue("--sans").trim()||"sans-serif",H=`"Baloo 2",${B}`;
    try{await Promise.race([Promise.all([`700 60px ${H}`,`600 30px ${B}`,`400 30px ${B}`,`40px "Bowlby One"`].map(f=>document.fonts.load(f,"Aaअ"))),new Promise(r=>setTimeout(r,2500))])}catch(_){}return[H,B]}
  function wrap(g,s,f,w,max=2){g.font=f;const L=[];let l="";String(s).split(" ").forEach(x=>{const n=l?l+" "+x:x;if(g.measureText(n).width>w&&l){L.push(l);l=x}else l=n});L.push(l);if(L.length>max){L.length=max;L[max-1]+="…"}return L}
  function cover(g,p,x,y,w,h,r=0){g.save();g.beginPath();g.roundRect(x,y,w,h,r);g.clip();const s=Math.max(w/p.width,h/p.height),W=p.width*s,H=p.height*s;g.drawImage(p,x+(w-W)/2,y+(h-H)*.4,W,H);g.restore()}
  function heading(g,d,photo,W,top,P,H,B){g.fillStyle="#22183A";g.fillRect(0,0,W,top);if(photo)cover(g,photo,0,0,W,top);
    const gr=g.createLinearGradient(0,top,0,0);gr.addColorStop(0,"rgba(20,10,30,.92)");gr.addColorStop(.6,"rgba(20,10,30,.4)");gr.addColorStop(1,"rgba(20,10,30,.3)");g.fillStyle=gr;g.fillRect(0,0,W,top);
    g.textBaseline="alphabetic";g.fillStyle="#fff";g.font=`400 38px "Bowlby One",sans-serif`;g.fillText("MUSAFIR",P,82);
    const f=`700 76px ${H}`,L=wrap(g,d.title,f,W-2*P);g.font=f;L.forEach((l,i)=>g.fillText(l,P,top-92-(L.length-1-i)*80));
    g.font=`500 31px ${B}`;g.fillText([...d.sub,spend(d)].join("  ·  "),P,top-38,W-2*P)}
  const safeBlob=(cv,type,q)=>new Promise((ok,no)=>{try{cv.toBlob(b=>b?ok(b):no(new Error("blob")),type,q)}catch(e){no(e)}});

  async function makePNG(d){const[H,B]=await fonts(),photo=await loadPic(d.k),W=1080,P=64,cv=document.createElement("canvas"),g=cv.getContext("2d");
    const nf=`600 31px ${B}`,sf=`400 25px ${B}`,tf=`700 40px ${H}`,lx=P+252;
    const days=d.days.map(D=>{const R=D.rows.map(r=>{const n=wrap(g,r.n,nf,W-P-lx-40);return{r,n,h:n.length*39+52}}),t=wrap(g,D.title,tf,W-2*P-80);return{D,R,t,h:64+t.length*48+14+(R.reduce((a,r)=>a+r.h,0)||50)+22}});
    const top=430;cv.width=W;cv.height=top+30+days.reduce((a,x)=>a+x.h+26,0)+180;g.fillStyle="#FFF7EE";g.fillRect(0,0,W,cv.height);heading(g,d,photo,W,top,P,H,B);
    let y=top+30;days.forEach(({D,R,t,h})=>{g.fillStyle="#fff";g.beginPath();g.roundRect(P-24,y,W-2*P+48,h,30);g.fill();
      let q=y+50;g.fillStyle="#C01060";g.font=`600 27px ${B}`;g.fillText(D.label,P+16,q);q+=48;g.fillStyle="#22183A";g.font=tf;t.forEach(l=>{g.fillText(l,P+16,q);q+=48});q+=4;
      R.forEach((x,j)=>{const a=q+22;if(j<R.length-1){g.fillStyle="#EFE2D6";g.fillRect(P+216,a,3,x.h)}g.fillStyle=x.r.meal?"#FFB72B":"#D6156C";g.beginPath();g.arc(P+217,a-6,10,0,7);g.fill();
        g.fillStyle="#22183A";g.font=`600 28px ${B}`;g.fillText(x.r.t,P+16,a+4);g.font=nf;x.n.forEach((l,z)=>g.fillText(l,lx,a+4+z*39));g.fillStyle="#6A6078";g.font=sf;g.fillText(x.r.s,lx,a+x.n.length*39,W-P-lx-20);q+=x.h});
      y+=h+26});
    g.fillStyle="#6A6078";g.font=`400 25px ${B}`;g.fillText(NOTE,P,y+44,W-2*P);g.fillText(COST,P,y+80,W-2*P);g.fillStyle="#D6156C";g.font=`400 30px "Bowlby One",sans-serif`;g.fillText("MUSAFIR",P,y+126);
    return safeBlob(cv,"image/png")}

  /* A4 pages drawn as pictures (so every script looks right), with real clickable links laid on top */
  async function makePDF(d){const[H,B]=await fonts(),W=1240,HT=1754,P=80,Z=1.5,pages=[];let g,y,links;
    const keys=[...new Set([d.k,...d.days.flatMap(D=>D.rows.map(r=>r.k))])].filter(Boolean),pic=Object.fromEntries(await Promise.all(keys.map(async k=>[k,await loadPic(k)])));
    const page=()=>{const cv=document.createElement("canvas");cv.width=W*Z;cv.height=HT*Z;g=cv.getContext("2d");g.scale(Z,Z);g.fillStyle="#FFF7EE";g.fillRect(0,0,W,HT);links=[];pages.push({cv,links});
      g.textBaseline="alphabetic";g.fillStyle="#D6156C";g.font=`400 24px "Bowlby One",sans-serif`;g.fillText("MUSAFIR",P,HT-44);g.fillStyle="#6A6078";g.font=`400 20px ${B}`;g.fillText(NOTE,P+190,HT-46,W-2*P-260);
      g.textAlign="right";g.fillText(String(pages.length),W-P,HT-46);g.textAlign="left";y=80};
    const need=h=>{if(y+h>HT-100)page()},link=(s,x,yy,u,right)=>{g.font=`600 24px ${B}`;const w=g.measureText(s).width,X=right?x-w:x;g.fillStyle="#C01060";g.fillText(s,X,yy);g.fillRect(X,yy+5,w,2);links.push([X-6,yy-30,w+12,46,u])};
    page();heading(g,d,pic[d.k],W,430,P,H,B);g.fillStyle="#6A6078";g.font=`400 23px ${B}`;g.fillText(COST,P,468,W-2*P);y=505;
    d.days.forEach(D=>{const all=112+D.rows.length*118;if(all<HT-200)need(all);need(250);
      g.fillStyle="#C01060";g.font=`600 26px ${B}`;g.fillText(D.label,P,y+24);if(D.route)link("Day route in Google Maps",W-P,y+24,D.route,true);
      const f=`700 44px ${H}`,L=wrap(g,D.title,f,W-2*P);g.fillStyle="#22183A";g.font=f;L.forEach((l,i)=>g.fillText(l,P,y+76+i*50));y+=76+(L.length-1)*50+34;
      D.rows.forEach(r=>{need(106);g.fillStyle="#fff";g.beginPath();g.roundRect(P,y,W-2*P,106,22);g.fill();const c=y+53;
        g.fillStyle="#22183A";g.font=`600 27px ${B}`;g.fillText(r.t,P+26,c+9);const p=pic[r.k];g.fillStyle=r.meal?"#FDE3BC":"#F8DCC8";g.beginPath();g.roundRect(P+180,y+10,122,86,16);g.fill();if(p)cover(g,p,P+180,y+10,122,86,16);
        g.fillStyle="#22183A";const nf=`600 29px ${B}`,n=wrap(g,r.n,nf,r.u?430:680),up=n.length>1?17:0;g.font=nf;n.forEach((l,i)=>g.fillText(l,P+328,c-6-up+i*32));
        g.fillStyle="#6A6078";const sf=`400 23px ${B}`;g.font=sf;g.fillText(wrap(g,r.s,sf,r.u?430:680,1)[0],P+328,c+26+(up?13:0));
        if(r.u){link("Open in Google Maps",W-P-26,c+9,r.u,true);links.push([P+170,y,560,106,r.u])}y+=118});y+=30});
    const P2=await Promise.all(pages.map(async p=>({links:p.links,jpg:new Uint8Array(await(await safeBlob(p.cv,"image/jpeg",.86)).arrayBuffer()),w:p.cv.width,h:p.cv.height})));
    return pdfFile(P2,595/W,842)}
  function pdfFile(P,k,H){const enc=new TextEncoder(),out=[],at=[];let n=0;const w=x=>{const b=typeof x==="string"?enc.encode(x):x;out.push(b);n+=b.length},obj=(i,...x)=>{at[i]=n;w(`${i} 0 obj\n`);x.forEach(w);w("\nendobj\n")};
    w("%PDF-1.4\n%\u00e2\u00e3\n");obj(1,"<</Type/Catalog/Pages 2 0 R>>");let id=3;const kids=P.map(()=>{const a=id;id+=3;return a});obj(2,`<</Type/Pages/Count ${P.length}/Kids[${kids.map(a=>a+" 0 R").join(" ")}]>>`);
    P.forEach((p,i)=>{const a=kids[i],s=`q 595 0 0 ${H} 0 0 cm /I Do Q`,f=v=>v.toFixed(1),an=p.links.map(([x,y,W,h,u])=>`<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[${f(x*k)} ${f(H-(y+h)*k)} ${f((x+W)*k)} ${f(H-y*k)}]/A<</S/URI/URI(${u.replace(/[\\()]/g,"\\$&")})>>>>`).join("");
      obj(a,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 ${H}]/Resources<</XObject<</I ${a+2} 0 R>>>>/Contents ${a+1} 0 R/Annots[${an}]>>`);obj(a+1,`<</Length ${s.length}>>stream\n${s}\nendstream`);
      obj(a+2,`<</Type/XObject/Subtype/Image/Width ${p.w}/Height ${p.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${p.jpg.length}>>stream\n`,p.jpg,"\nendstream")});
    const x=n;w(`xref\n0 ${id}\n0000000000 65535 f \n${Array.from({length:id-1},(_,i)=>String(at[i+1]).padStart(10,"0")+" 00000 n \n").join("")}trailer<</Size ${id}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
    return new Blob(out,{type:"application/pdf"})}

  /* ---------- saving: phone share sheet first, then a download ---------- */
  async function deliver(name,blob,title){
    const file=new File([blob],name,{type:blob.type});
    if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title});return}catch(e){if(e&&e.name==="AbortError")return}}
    if(SAVER){try{await SAVER.save({filename:name,data:blob});toast(/pdf$/.test(name)?"PDF saved":"Picture saved")}catch(e){if(e&&e.code!=="declined")toast("This file couldn't be saved. Try again in a moment.")}return}
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    toast(/pdf$/.test(name)?"PDF saved":"Picture saved");
  }
  let busy=false;
  async function making(kind){const t=curTrip();if(!t||busy)return;busy=true;document.querySelectorAll(".sh-opt[data-act^='share']").forEach(b=>b.disabled=true);toast("Making your file…");
    try{const d=tripDoc(t);const blob=kind==="pdf"?await makePDF(d):await makePNG(d);await deliver(`${d.file}.${kind}`,blob,d.title)}
    catch(e){console.error(e);toast("This file couldn't be made. Try again.")}
    busy=false;document.querySelectorAll(".sh-opt[data-act^='share']").forEach(b=>b.disabled=false)}

  /* ---------- UI ---------- */
  const ICS={share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',
    wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg>',
    pdf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 14h6M9 17h4"/></svg>',
    png:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/></svg>'};
  function sheetShare(){const t=curTrip();if(!t)return"";const d=tripDoc(t),txt=tripText(d);
    return`<p class="h2" style="margin:0 0 2px">Share this trip</p><p class="small muted" style="margin:0 0 6px">${esc(d.title)}</p><div class="sh-list">
      <a class="sh-opt wa" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener"><span class="sh-ic">${ICS.wa}</span><span><b>Send on WhatsApp</b><small>As a message with every stop</small></span></a>
      <button class="sh-opt" data-act="sharePdf"><span class="sh-ic">${ICS.pdf}</span><span><b>Download PDF</b><small>With Google Maps links for every place</small></span></button>
      <button class="sh-opt" data-act="sharePng"><span class="sh-ic">${ICS.png}</span><span><b>Download picture (PNG)</b><small>One long picture of the whole plan</small></span></button>
      <button class="sh-opt" data-act="shareTxt"><span class="sh-ic">${ic("copy",20)}</span><span><b>Copy text</b><small>Paste it anywhere</small></span></button></div>`}
  const _rs=renderSheet;renderSheet=function(){const s=UI.sheet;
    if(s&&s.type==="share"){sheetRoot.innerHTML=`<div class="backdrop" data-act="closeSheet"><div class="sheet" role="dialog" aria-modal="true" aria-label="Share this trip" data-act="noop">${sheetShare()}<button class="btn soft block" data-act="closeSheet">Close</button></div></div>`;document.body.style.overflow="hidden";return}
    return _rs.apply(this,arguments)};
  const _r=render;render=function(){_r.apply(this,arguments);
    if(UI.view!=="trip")return;const dp=document.querySelector("#app .daypills");if(!dp||dp.parentElement.classList.contains("share-row"))return;
    const row=document.createElement("div");row.className="share-row";dp.replaceWith(row);row.appendChild(dp);
    const b=document.createElement("button");b.className="share-btn";b.dataset.act="shareTrip";b.setAttribute("aria-label","Share this trip");b.innerHTML=ICS.share+"<span>Share</span>";row.appendChild(b)};
  A.shareTrip=()=>{UI.sheet={type:"share"};renderSheet()};
  A.sharePdf=()=>making("pdf");A.sharePng=()=>making("png");
  A.shareTxt=async()=>{const t=curTrip();if(!t)return;const txt=tripText(tripDoc(t));
    try{await navigator.clipboard.writeText(txt);toast("Copied")}catch(_){const ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");toast("Copied")}catch(e){toast("Copying is blocked here.")}ta.remove()}};
  window.MZ_SHARE={tripDoc,tripText,makePNG,makePDF};
})();
