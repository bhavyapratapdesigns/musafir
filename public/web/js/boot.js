/* Musafir boot: loads the city data, then starts the desktop app.
   Photos travel in one pack per city. A pack is only fetched when one of its photos is needed,
   and each photo is shown as soon as its own bytes arrive, without waiting for the rest. */
(function(){
  /* Opening screen: the name rolls through five scripts in about a second (the shapes are in words.js), then the site opens */
  const face=w=>`<span class="rw"><svg viewBox="0 0 ${w[1]} 1600" aria-hidden="true"><path d="${w[2]}"/></svg></span>`;
  window.rollWord=(host,done)=>{host.setAttribute("aria-label","Musafir");const end=face(RW[0]);if(matchMedia("(prefers-reduced-motion: reduce)").matches){host.innerHTML=`<span class="roll">${end}</span>`;setTimeout(done,500);return}
    host.innerHTML=`<span class="roll" aria-hidden="true"><span class="track">${RW.slice(1).map(face).join("")+end}</span></span>`;const tr=host.querySelector(".track"),n=RW.length-1;let i=0;
    const step=()=>{i++;tr.style.transform=`translateY(${-i*1.6}em)`;setTimeout(i<n?step:done,i<n?135:330)};setTimeout(step,150)};
  let ready=false,failed=false;const boot=document.getElementById("boot"),big=boot.querySelector("b");
  const leave=()=>{if(!ready||boot.classList.contains("out"))return;boot.classList.add("out");setTimeout(()=>boot.remove(),260)};boot.addEventListener("click",leave);
  /* On a slow connection MUSAFIR stays up and rolls again now and then until the city data is in */
  let rolled=false;const round=()=>{if(failed||boot.classList.contains("out"))return;rolled=false;rollWord(big,()=>{rolled=true;if(ready)leave();else setTimeout(()=>{if(!ready)round()},1400)})};round();
  const pause=ms=>new Promise(r=>setTimeout(r,ms));
  // One dropped request must not leave the app half empty, so every load is tried up to four times.
  const again=async(f,n=4)=>{for(let i=1;;i++)try{return await f()}catch(e){if(i>=n)throw e;await pause(300*i*i)}};
  const json=u=>again(()=>fetch(u,{cache:"no-cache"}).then(r=>{if(!r.ok)throw new Error(u+" "+r.status);return r.json()}));
  const script=src=>new Promise((ok,no)=>{const e=document.createElement("script");e.src=src;e.onload=ok;e.onerror=()=>no(new Error(src));document.body.appendChild(e)});
  function photos(packs){
    const where={},blob={},started=new Set(),queue=[],wait=new Map();let active=0;
    for(const p of Object.values(packs))for(const n of Object.keys(p.items))where[n]=p;
    // A few photos list only a web address, which can't load here. Use a packed copy only if it is the very same picture.
    const same={},ph=MUSAFIR.photos;
    for(const v of Object.values(ph))if(!v.url&&v.src&&where[v.file])same[v.src]=v.file;
    for(const [k,v] of Object.entries(ph))if(v.url&&same[v.src])ph[k]={...v,url:"",file:same[v.src]};
    const arrived=(n,bytes)=>{if(blob[n])return;blob[n]=URL.createObjectURL(new Blob([bytes],{type:"image/jpeg"}));const w=wait.get(n);if(w){wait.delete(n);w.forEach(f=>f(blob[n]))}};
    async function load(p){
      const list=Object.entries(p.items).sort((a,b)=>a[1][0]-b[1][0]);const total=Math.max(...list.map(([,[o,n]])=>o+n));
      const r=await fetch(p.file);if(!r.ok)throw new Error(p.file);
      if(!r.body||!r.body.getReader){const b=await r.arrayBuffer();list.forEach(([k,[o,n]])=>arrived(k,b.slice(o,o+n)));return}
      let buf=new Uint8Array(total+65536),at=0,i=0;const rd=r.body.getReader();
      for(;;){const {done,value}=await rd.read();if(done)break;
        if(at+value.length>buf.length){const b=new Uint8Array((at+value.length)*1.3|0);b.set(buf);buf=b}
        buf.set(value,at);at+=value.length;
        while(i<list.length&&list[i][1][0]+list[i][1][1]<=at){const [k,[o,n]]=list[i++];arrived(k,buf.slice(o,o+n))}}
    }
    const pump=()=>{while(active<4&&queue.length){const p=queue.pop();active++;again(()=>load(p)).catch(()=>started.delete(p)).then(()=>{active--;pump()})}};
    const own=n=>/^img\//.test(n);window.PHOTOS={has:n=>own(n)||!!where[n],get:n=>own(n)?n:blob[n]||"",
      want(n,cb){if(own(n))return cb(n);if(blob[n])return cb(blob[n]);const p=where[n];if(!p)return;if(!wait.has(n))wait.set(n,[]);wait.get(n).push(cb);if(!started.has(p)){started.add(p);queue.push(p);pump()}}};
  }
  // Photos straight from the shared folder (or their Wikimedia address); used on the live site
  function direct(){const P=window.MZ_PHOTOS||"../photos/";const url=n=>!n?"":/^(img\/|https?:|data:|blob:)/.test(n)?n:P+n;
    window.PHOTOS={direct:true,has:n=>!!n,get:url,want(n,cb){if(n)cb(url(n))}};}
  async function start(){
    // The website shares the phone app's data: ../data (city files) and ../photos. Draft cities show only with ?preview.
    const D=window.MZ_DATA||"../data/",preview=/[?&]preview\b/.test(location.search);
    const [index,packs]=await Promise.all([json(D+"index.json"),window.MZ_PACKS?json(D+"photopacks.json").catch(()=>null):null]);
    const show=index.cities.filter(c=>c.status==="live"||(preview&&c.status==="draft"));
    const files=(await Promise.all(show.map(c=>json(`${D}cities/${c.id}.json`).catch(()=>null)))).filter(Boolean);
    if(!files.length)throw new Error("no cities");
    const by=Object.fromEntries(files.map(f=>[f.id,f]));
    window.MUSAFIR={index,failed:show.map(c=>c.id).filter(id=>!by[id]),files:by,data:Object.fromEntries(files.map(f=>[f.id,f.city])),
      pick:k=>Object.fromEntries(files.filter(f=>f[k]).map(f=>[f.id,f[k]])),
      unesco:Object.fromEntries(files.flatMap(f=>Object.entries(f.unesco||{}).map(([p,v])=>[f.id+":"+p,v]))),
      native:Object.fromEntries(files.filter(f=>f.native).map(f=>[f.id,f.native])),
      photos:Object.assign({},...files.map(f=>f.photos||{})),soon:index.cities.filter(c=>!by[c.id]).map(c=>c.name)};
    if(packs)photos(packs);else direct();
    for(const s of["js/data.js","js/engine.js","js/more.js","js/heritage.js","js/ui.js","js/i18n.js","js/share.js","js/pages.js","js/onboard.js","js/motion.js","js/feedback.js"])await script(s);
    if(FIRST){ST.ob=0;welcome()}ready=true;if(rolled)leave();
  }
  start().catch(e=>{console.error(e);const b=boot;failed=true;b.innerHTML='<b>MUSAFIR</b><span>The city guides didn\'t load. Check your connection and try again.</span><button type="button">Try again</button>';b.querySelector("button").onclick=()=>location.reload()});
})();
