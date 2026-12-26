/* T4 layer: profile (runs after app.js) */
(function(){
  const AVK="musafir-avatar";let AV=null;try{AV=localStorage.getItem(AVK)}catch(_){}
  function meView(){
    const p=S.profile,st=S.settings,th=getTheme();
    const init=(p.name||"").trim()?esc(p.name.trim()[0].toUpperCase()):ic("user",30);
    const grp=(k,icon,t,sub,inner)=>{const on=UI.meOpen===k;return `<section class="me-group"><div class="me-box"><button class="me-sec" aria-expanded="${on}" data-act="meOpen" data-arg="${k}"><span class="me-si">${ic(icon,18)}</span><span class="me-st"><b>${t}</b><small>${sub}</small></span><span class="me-chev">${ic("down",18)}</span></button>${on?inner:""}</div></section>`};
    const row=(t,body,sub)=>`<div class="me-row"><b>${t}</b>${sub?`<span class="sub">${sub}</span>`:""}${body}</div>`;
    return `<header class="me-top"><button class="round" aria-label="Back" data-act="back">${ic("back")}</button><h1 class="h1">Profile</h1></header>
    <section class="me-card"><label class="me-ava" for="me-photo" aria-label="Change profile photo">${AV?`<img src="${AV}" alt="Your profile photo">`:init}<span class="me-cam">${ic("plus",15)}</span><input type="file" id="me-photo" accept="image/*" hidden></label>
      <div class="me-id"><label class="me-name"><span class="small muted">Your name</span><input data-field="profile.name" value="${esc(p.name||"")}" placeholder="Add your name" autocomplete="given-name" maxlength="30"></label>${AV?`<button class="link" style="align-self:flex-start;padding:2px 0" data-act="meRmPhoto">Remove photo</button>`:`<span class="small muted">Tap the circle to add a photo</span>`}</div></section>
    ${grp("travel","compass","Travel preferences","Food, spice, budget, pace and interests",`
      ${row("Food",`<div class="chips">${DIETS.map(([k,l])=>`<button class="chip" aria-pressed="${p.diet===k}" data-act="meSet" data-arg="diet:${k}">${l}</button>`).join("")}</div>`)}
      ${row("Spice",`<div class="seg">${[["mild","Mild"],["medium","Medium"],["hot","Bring it on"]].map(([k,l])=>`<button aria-pressed="${p.spice===k}" data-act="meSet" data-arg="spice:${k}">${l}</button>`).join("")}</div>`)}
      ${row("Budget",`<div class="seg">${[1,2,3].map(b=>`<button aria-pressed="${p.budget===b}" data-act="meSet" data-arg="budget:${b}">${BUDGETS[b].label}</button>`).join("")}</div>`,"Used to cost your trips")}
      ${row("Pace",`<div class="seg">${Object.entries(PACES).map(([k,v])=>`<button aria-pressed="${p.pace===k}" data-act="meSet" data-arg="pace:${k}">${v.label}</button>`).join("")}</div>`)}
      ${row("Interests",`<div class="chips">${INTERESTS.map(([k,l])=>`<button class="chip" aria-pressed="${p.interests.includes(k)}" data-act="meToggle" data-arg="${k}">${l}</button>`).join("")}</div>`,"Pick as many as you like")}
    `)}
    ${grp("app","sliders","App settings","Appearance and trip reminders",`
      ${row("Appearance",`<div class="seg">${[["system","System"],["light","Light"],["dark","Dark"]].map(([k,l])=>`<button aria-pressed="${th===k}" data-act="setTheme" data-arg="${k}">${l}</button>`).join("")}</div>`)}
      ${row("Trip reminders",`<label class="toggle" for="rem-on"><input type="checkbox" id="rem-on" data-field="set.remind" ${st.remind?"checked":""}><span>Remind me before each stop</span></label>${st.remind?`<div class="seg">${[15,30,60].map(m=>`<button aria-pressed="${st.lead===m}" data-act="setLead" data-arg="${m}">${m} min before</button>`).join("")}</div>`:""}`,"Reminders show in Notifications on the home screen")}
    `)}
    ${grp("about","globe","About Musafir","How your plans are made",`<div class="me-row"><span class="small" style="line-height:1.6;color:var(--ink)">Plans come from a set of rules, not AI. Each place in the guide carries its area, opening hours, time needed and who it suits. Your answers rank the places, nearby ones are grouped into the same day, and meals are picked to match your diet. No accounts, feeds or followers.</span><button class="link" style="align-self:flex-start" data-act="replayIntro">See the welcome screens again</button></div>`)}
    ${grp("data","user","Your data","Stored only on this phone",`<div class="me-row"><span class="sub" style="margin:0">Your profile, photo, saved places and trips are stored only on this phone.</span><button class="btn danger block" data-act="reset">${UI.confirm==="reset"?"Tap again to erase everything":"Erase my data"}</button></div>`)}
    <a class="btn soft block me-legal" href="/privacy.html" target="_blank" rel="noopener">Privacy and terms</a>
    <p class="small muted me-ver" style="text-align:center;margin:10px 0 0">Musafir · version ${window.MZ_VERSION||"1.0"}</p>`;
  }
  viewMe=meView;
  A.meOpen=function(k){UI.meOpen=UI.meOpen===k?null:k;render()};
  A.meRmPhoto=function(){AV=null;try{localStorage.removeItem(AVK)}catch(_){}render();toast("Photo removed")};
  const _rs=A.reset;A.reset=function(){const was=UI.confirm==="reset";_rs.apply(this,arguments);if(was){AV=null;try{localStorage.removeItem(AVK)}catch(_){}render()}};
  document.addEventListener("change",e=>{if(e.target.id!=="me-photo")return;const f=e.target.files&&e.target.files[0];if(!f)return;
    const url=URL.createObjectURL(f),img=new Image();
    img.onload=()=>{const s=256,c=document.createElement("canvas");c.width=c.height=s;const k=Math.max(s/img.width,s/img.height),w=img.width*k,h=img.height*k;c.getContext("2d").drawImage(img,(s-w)/2,(s-h)/2,w,h);URL.revokeObjectURL(url);
      AV=c.toDataURL("image/jpeg",.85);try{localStorage.setItem(AVK,AV)}catch(_){toast("Photo shows now but won't be kept after you close the app")}render();toast("Photo updated")};
    img.onerror=()=>{URL.revokeObjectURL(url);toast("That file isn't a photo. Pick a JPG or PNG.")};img.src=url});
  const _hf=homeFeatured;homeFeatured=function(){const r=_hf.apply(this,arguments);if(r&&r.list)r.list=r.list.slice(0,7);return r};
  const _r=render;render=function(){_r.apply(this,arguments);if(AV)document.querySelectorAll(".hello-top .avatar").forEach(a=>{a.innerHTML=`<img src="${AV}" alt="">`})};
  render();
})();
