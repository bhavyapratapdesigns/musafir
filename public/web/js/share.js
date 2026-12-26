/* Sharing a trip or a guide: PDF with Google Maps links, PNG picture, plain text and WhatsApp.
   Everything starts from one description of the plan (docOf), so all four always say the same thing. */
let SAVER=null;if(window.claude&&claude.use)claude.use("downloads").then(d=>{SAVER=d},()=>{});
const PDFNOTE="Travel times are estimates from distance. Check opening hours and closing days before you go.";
const dayRoute=(t,D)=>{const p=retime(t,D).filter(r=>r.target).map(r=>`${r.target.lat},${r.target.lng}`),mid=p.slice(1,-1).slice(0,8);return p.length>1?`https://www.google.com/maps/dir/?api=1&origin=${p[0]}&destination=${p[p.length-1]}${mid.length?"&waypoints="+encodeURIComponent(mid.join("|")):""}&travelmode=driving`:""};
function docDays(t,from=0,city=""){const C=DATA[t.city];return t.days.map((d,i)=>({label:tx(`Day ${from+i+1}`)+(dayLabel(t,i)?", "+dayLabel(t,i):""),title:(city?tx(city)+": ":"")+dayTitle(t,d),route:dayRoute(t,d),
  rows:retime(t,d).map(r=>{const m=r.it.k==="meal",x=r.target,l=m?tx(MEALDEF[r.it.meal].label):"";return{t:fmt(r.start),n:x?x.name:l,s:m?(x?`${l} · ${x.area}`:"Pick a place near your last stop"):tx(x.area),meal:m,k:x?(m?fKey(t.city,x.id):pKey(t.city,x.id)):"",u:x?mapsLink(x.name,C.name):""}})}))}
function docOf(v){const id=v.slice(2);
  if(v[0]==="t"){const t=S.trips.find(x=>x.id===id),c=DATA[t.city],g=GROUPS.find(x=>x[0]===t.opts.group),e=estimate(t);return{file:`musafir-${t.city}-${t.days.length}-days`,title:tx(`${c.name}, ${plural(t.days.length,"day")}`),sub:[dayLabel(t,0),g&&tx(g[1])],est:e,k:cKey(t.city),days:docDays(t)}}
  const g=GUIDE[id];
  if(g.f&&g.f.type==="plan"){const T=planTrips(g.f),days=[];let n=0;T.forEach((t,i)=>{const D=docDays(t,n,T.length>1?DATA[t.city].name:"");if(i)D[0].hop=hopText(T[i-1].city,t.city);days.push(...D);n+=t.days.length});return{file:"musafir-"+g.id,title:g.title,sub:[/day/.test(g.title)?"":tx(plural(n,"day"))],est:sumEst(T),k:cKey(g.city),days}}
  const L=guideList(g).slice(0,30);return{file:"musafir-"+g.id,title:g.title,sub:[tx(guideCount(g))],k:guidePics(g)[0]||"city-jaipur",list:true,days:[{label:"",title:"",rows:L.map(([t,c,x],i)=>{const C=DATA[c],o=t==="d"?C.dishes[x]:x;return{t:String(i+1),n:o.name,s:t==="d"?tx("Taste of "+C.name):[g.city?o.area:tx(C.name),t==="p"?dur(o.dur):priceLabel(o.price)].join(" · "),meal:t!=="p",k:listKey([t,c,x]),u:t==="d"?"":mapsLink(o.name,C.name)}})}]}}
const COSTNOTE="Costs are approximate, not final prices.";
const spend=d=>d.est?`${tx("Estimated spend per person")}: ${inr(d.est.low)}–${inr(d.est.high)}`:"";
function docText(v){const d=docOf(v);return[`*${d.title}*`,...d.days.map(D=>[...(D.hop?["",`_${D.hop}_`]:[]),"",...(D.title?[`*${D.label}: ${D.title}*`]:[]),...D.rows.map(r=>d.list?`${r.t}. ${r.n} (${r.s})`:`${r.t}  ${r.meal&&r.s?r.s.split(" · ")[0]+": ":""}${r.n}`)].join("\n")),"",...(d.est?[spend(d),`_${tx(COSTNOTE)}_`]:[]),"Musafir"].join("\n")}

/* ---------- Drawing ---------- */
const loadPic=k=>new Promise(ok=>{const f=PH[k];if(!f||!PHOTOS.has(f))return ok(null);setTimeout(()=>ok(null),7000);PHOTOS.want(f,u=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=u})});
async function docFonts(){const cs=getComputedStyle(document.documentElement),H=cs.getPropertyValue("--head"),B=cs.getPropertyValue("--sans");try{await Promise.race([Promise.all([`700 60px ${H}`,`600 30px ${B}`,`400 30px ${B}`,`40px "Bowlby One"`].map(f=>document.fonts.load(f,"Aaअઅ"))),new Promise(r=>setTimeout(r,2500))])}catch(_){}return[H,B]}
function wrapText(g,s,f,w,max=2){g.font=f;const L=[];let l="";s.split(" ").forEach(x=>{const n=l?l+" "+x:x;if(g.measureText(n).width>w&&l){L.push(l);l=x}else l=n});L.push(l);if(L.length>max){L.length=max;L[max-1]+="…"}return L}
function cover(g,p,x,y,w,h,r=0){g.save();g.beginPath();g.roundRect(x,y,w,h,r);g.clip();const s=Math.max(w/p.width,h/p.height),W=p.width*s,H=p.height*s;g.drawImage(p,x+(w-W)/2,y+(h-H)*.4,W,H);g.restore()}
function heading(g,d,photo,W,top,P,H,B){g.fillStyle="#22183A";g.fillRect(0,0,W,top);if(photo)cover(g,photo,0,0,W,top);const gr=g.createLinearGradient(0,top,0,0);gr.addColorStop(0,"rgba(20,10,30,.92)");gr.addColorStop(.6,"rgba(20,10,30,.4)");gr.addColorStop(1,"rgba(20,10,30,.3)");g.fillStyle=gr;g.fillRect(0,0,W,top);
  g.textBaseline="alphabetic";g.fillStyle="#fff";g.font=`400 38px "Bowlby One",sans-serif`;g.fillText("MUSAFIR",P,82);const f=`700 76px ${H}`,L=wrapText(g,d.title,f,W-2*P);g.font=f;L.forEach((l,i)=>g.fillText(l,P,top-92-(L.length-1-i)*80));
  g.font=`500 31px ${B}`;g.fillText([...d.sub,spend(d)].filter(Boolean).join("  ·  "),P,top-38,W-2*P)}
async function docPNG(v){const d=docOf(v),[H,B]=await docFonts(),photo=await loadPic(d.k),W=1080,P=64,cv=document.createElement("canvas"),g=cv.getContext("2d");
  const nf=`600 31px ${B}`,sf=`400 25px ${B}`,tf=`700 40px ${H}`,lx=d.list?P+110:P+252;
  const days=d.days.map(D=>{const R=D.rows.map(r=>{const n=wrapText(g,r.n,nf,W-P-lx-40);return{r,n,h:n.length*39+52}}),t=D.title?wrapText(g,D.title,tf,W-2*P-80):[];return{D,R,t,h:(t.length?64+t.length*48+14:30)+(R.reduce((a,r)=>a+r.h,0)||50)+22,hop:D.hop?64:0}});
  const top=430;cv.width=W;cv.height=top+30+days.reduce((a,x)=>a+x.h+x.hop+26,0)+180;g.fillStyle="#FFF7EE";g.fillRect(0,0,W,cv.height);heading(g,d,photo,W,top,P,H,B);
  let y=top+30;days.forEach(({D,R,t,h,hop})=>{if(hop){g.fillStyle="#C01060";g.font=`600 27px ${B}`;g.fillText("→  "+D.hop,P,y+30,W-2*P);y+=hop}
    g.fillStyle="#fff";g.beginPath();g.roundRect(P-24,y,W-2*P+48,h,30);g.fill();let q=y+30;if(t.length){q=y+50;g.fillStyle="#C01060";g.font=`600 27px ${B}`;g.fillText(D.label,P+16,q);q+=48;g.fillStyle="#22183A";g.font=tf;t.forEach(l=>{g.fillText(l,P+16,q);q+=48});q+=4}
    R.forEach((x,j)=>{const a=q+22;if(!d.list){if(j<R.length-1){g.fillStyle="#EFE2D6";g.fillRect(P+216,a,3,x.h)}g.fillStyle=x.r.meal?"#FFB72B":"#D6156C";g.beginPath();g.arc(P+217,a-6,10,0,7);g.fill()}
      g.fillStyle=d.list?"#D6156C":"#22183A";g.font=d.list?`700 46px ${H}`:`600 28px ${B}`;g.fillText(x.r.t,P+16,a+(d.list?14:4));g.fillStyle="#22183A";g.font=nf;x.n.forEach((l,z)=>g.fillText(l,lx,a+4+z*39));g.fillStyle="#6A6078";g.font=sf;g.fillText(x.r.s,lx,a+x.n.length*39,W-P-lx-20);q+=x.h});y+=h+26});
  g.fillStyle="#6A6078";g.font=`400 25px ${B}`;g.fillText(tx(PDFNOTE),P,y+44,W-2*P);if(d.est)g.fillText(tx(COSTNOTE),P,y+80,W-2*P);g.fillStyle="#D6156C";g.font=`400 30px "Bowlby One",sans-serif`;g.fillText("MUSAFIR",P,y+126);
  return new Promise(ok=>cv.toBlob(ok,"image/png"))}

/* A4 pages, drawn as pictures so every Indian script looks right, with real clickable links laid on top */
async function docPDF(v){const d=docOf(v),[H,B]=await docFonts(),W=1240,HT=1754,P=80,Z=1.5,pages=[];let g,y,links;
  const keys=[...new Set([d.k,...d.days.flatMap(D=>D.rows.map(r=>r.k))])].filter(Boolean),pic=Object.fromEntries(await Promise.all(keys.map(async k=>[k,await loadPic(k)])));
  const page=()=>{const cv=document.createElement("canvas");cv.width=W*Z;cv.height=HT*Z;g=cv.getContext("2d");g.scale(Z,Z);g.fillStyle="#FFF7EE";g.fillRect(0,0,W,HT);links=[];pages.push({cv,links});g.textBaseline="alphabetic";g.fillStyle="#D6156C";g.font=`400 24px "Bowlby One",sans-serif`;g.fillText("MUSAFIR",P,HT-44);g.fillStyle="#6A6078";g.font=`400 20px ${B}`;g.fillText(tx(PDFNOTE),P+190,HT-46,W-2*P-260);g.textAlign="right";g.fillText(String(pages.length),W-P,HT-46);g.textAlign="left";y=80};
  const need=h=>{if(y+h>HT-100)page()},link=(s,x,yy,u,right)=>{g.font=`600 24px ${B}`;const w=g.measureText(s).width,X=right?x-w:x;g.fillStyle="#C01060";g.fillText(s,X,yy);g.fillRect(X,yy+5,w,2);links.push([X-6,yy-30,w+12,46,u])};
  page();heading(g,d,pic[d.k],W,430,P,H,B);y=480;if(d.est){g.fillStyle="#6A6078";g.font=`400 23px ${B}`;g.fillText(tx(COSTNOTE),P,468,W-2*P);y=505}
  d.days.forEach(D=>{const all=(D.hop?100:0)+(D.title?112:0)+D.rows.length*118;if(D.title&&all<HT-200)need(all);if(D.hop){need(330);g.strokeStyle="#FFB72B";g.lineWidth=3;g.beginPath();g.roundRect(P,y,W-2*P,64,20);g.stroke();g.fillStyle="#22183A";g.font=`600 25px ${B}`;g.fillText("→  "+D.hop,P+24,y+41,W-2*P-48);y+=100}
    if(D.title){need(250);g.fillStyle="#C01060";g.font=`600 26px ${B}`;g.fillText(D.label,P,y+24);if(D.route)link(tx("Day route in Google Maps"),W-P,y+24,D.route,true);const f=`700 44px ${H}`,L=wrapText(g,D.title,f,W-2*P);g.fillStyle="#22183A";g.font=f;L.forEach((l,i)=>g.fillText(l,P,y+76+i*50));y+=76+(L.length-1)*50+34}
    D.rows.forEach(r=>{need(106);g.fillStyle="#fff";g.beginPath();g.roundRect(P,y,W-2*P,106,22);g.fill();const c=y+53;
      g.fillStyle=d.list?"#D6156C":"#22183A";g.font=d.list?`700 46px ${H}`:`600 27px ${B}`;g.fillText(r.t,P+26,c+(d.list?16:9));const p=pic[r.k];g.fillStyle=r.meal?"#FDE3BC":"#F8DCC8";g.beginPath();g.roundRect(P+180,y+10,122,86,16);g.fill();if(p)cover(g,p,P+180,y+10,122,86,16);
      g.fillStyle="#22183A";g.font=`600 29px ${B}`;const n=wrapText(g,r.n,`600 29px ${B}`,r.u?430:680),up=n.length>1?17:0;n.forEach((l,i)=>g.fillText(l,P+328,c-6-up+i*32));g.fillStyle="#6A6078";g.font=`400 23px ${B}`;g.fillText(wrapText(g,r.s,`400 23px ${B}`,r.u?430:680,1)[0],P+328,c+26+(up?13:0));
      if(r.u){link(tx("Open in Google Maps"),W-P-26,c+9,r.u,true);links.push([P+170,y,560,106,r.u])}y+=118});y+=30});
  return pdfFile(await Promise.all(pages.map(async p=>({links:p.links,jpg:new Uint8Array(await(await new Promise(ok=>p.cv.toBlob(ok,"image/jpeg",.86))).arrayBuffer()),w:p.cv.width,h:p.cv.height}))),595/W,842)}
function pdfFile(P,k,H){const enc=new TextEncoder(),out=[],at=[];let n=0;const w=x=>{const b=typeof x==="string"?enc.encode(x):x;out.push(b);n+=b.length},obj=(i,...x)=>{at[i]=n;w(`${i} 0 obj\n`);x.forEach(w);w("\nendobj\n")};
  w("%PDF-1.4\n%\u00e2\u00e3\n");obj(1,"<</Type/Catalog/Pages 2 0 R>>");let id=3;const kids=P.map(()=>{const a=id;id+=3;return a});obj(2,`<</Type/Pages/Count ${P.length}/Kids[${kids.map(a=>a+" 0 R").join(" ")}]>>`);
  P.forEach((p,i)=>{const a=kids[i],s=`q 595 0 0 ${H} 0 0 cm /I Do Q`,f=v=>v.toFixed(1),an=p.links.map(([x,y,W,h,u])=>`<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[${f(x*k)} ${f(H-(y+h)*k)} ${f((x+W)*k)} ${f(H-y*k)}]/A<</S/URI/URI(${u.replace(/[\\()]/g,"\\$&")})>>>>`).join("");
    obj(a,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 ${H}]/Resources<</XObject<</I ${a+2} 0 R>>>>/Contents ${a+1} 0 R/Annots[${an}]>>`);obj(a+1,`<</Length ${s.length}>>stream\n${s}\nendstream`);obj(a+2,`<</Type/XObject/Subtype/Image/Width ${p.w}/Height ${p.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${p.jpg.length}>>stream\n`,p.jpg,"\nendstream")});
  const x=n;w(`xref\n0 ${id}\n0000000000 65535 f \n${Array.from({length:id-1},(_,i)=>String(at[i+1]).padStart(10,"0")+" 00000 n \n").join("")}trailer<</Size ${id}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);return new Blob(out,{type:"application/pdf"})}

/* ---------- The small Share menu and what its buttons do ---------- */
const shareMenu=v=>`<details class="shm"><summary class="btn">${ic("share",18)} <span>Share</span></summary><div class="shd"><a href="https://wa.me/?text=${encodeURIComponent(docText(v))}" target="_blank" rel="noopener">${ic("share",18)} WhatsApp</a><button data-a="sPdf" data-v="${v}">${ic("download",18)} PDF</button><button data-a="sPng" data-v="${v}">${ic("download",18)} PNG</button><button data-a="sTxt" data-v="${v}">${ic("copy",18)} Copy text</button><button data-a="share" data-v="${v}">${ic("search",18)} Preview</button></div></details>`;
document.addEventListener("click",e=>{const d=$(".shm[open]");if(d&&(!d.contains(e.target)||e.target.closest(".shd")))d.open=false});document.addEventListener("keydown",e=>{const d=$(".shm[open]");if(d&&e.key==="Escape"){d.open=false;$("summary",d).focus()}});
let SHOT=null,busy=false;
async function saveFile(name,b){if(SAVER){try{await SAVER.save({filename:name,data:b});toast(/pdf$/.test(name)?"PDF saved":"Picture saved");return true}catch(e){if(e&&e.code!=="declined")toast("This file couldn't be saved. Try again in a moment.");return false}}
  if(window.claude){toast("Saving files isn't available in this view.");return false}const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;a.click();return true}
async function making(b,f){if(busy)return;busy=true;if(b)b.disabled=true;toast("Making your file…");try{await f()}catch(e){console.error(e);toast("This file couldn't be made. Try again.")}busy=false;if(b)b.disabled=false}
Object.assign(DO,{
  sPdf(v,b){making(b,async()=>saveFile(docOf(v).file+".pdf",await docPDF(v)))},
  sPng(v,b){if(!SAVER&&window.claude)return DO.share(v);making(b,async()=>saveFile(docOf(v).file+".png",await docPNG(v)))},
  sTxt(v){DO.copy(docText(v))},
  async share(v){const txt=docText(v);SHOT=null;
    dialog("Share this trip",`<div class="shr"><div class="pv"><p class="mute">Drawing your picture…</p></div><div class="shb"><a class="btn p" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${ic("share",18)} Send on WhatsApp</a><button class="btn" data-a="sPdf" data-v="${v}">${ic("download",18)} Download PDF</button><button class="btn" data-a="png" disabled>${ic("download",18)} Download PNG</button><button class="btn" data-a="pngCopy" disabled>${ic("copy",18)} Copy image</button><button class="btn" data-a="sTxt" data-v="${v}">${ic("copy",18)} Copy text</button><pre class="ptx" data-nt></pre></div></div>`);
    $(".ptx",dlg).textContent=txt;
    try{const b=await docPNG(v);if(!$(".shr",dlg)||!dlg.open)return;const url=URL.createObjectURL(b);SHOT={b,name:docOf(v).file+".png"};const i=new Image();i.src=url;i.alt="Picture of the plan";$(".pv",dlg).replaceChildren(i);$$("[data-a=png],[data-a=pngCopy]",dlg).forEach(x=>x.disabled=false)}
    catch(e){console.error(e);const p=$(".pv",dlg);if(p)p.innerHTML=`<p>The picture couldn't be made. You can still copy the text.</p>`}},
  png(){if(!SHOT)return;if(!SAVER&&window.claude)return toast("Right-click the picture and choose Save image");saveFile(SHOT.name,SHOT.b)},
  async pngCopy(){try{await navigator.clipboard.write([new ClipboardItem({"image/png":SHOT.b})]);toast("Copied")}catch(e){toast("Copying pictures is blocked here. Download it instead.")}}
});
