/* Language layer (runs after 05-…): shows the app's own words (menus, buttons, labels, messages) in 10 Indian languages.
   Translations live in /i18n/<code>.json, built from content/i18n by content/build_i18n.py.
   Place names, descriptions and articles stay in English. The choice is kept on this phone (musafir.lang). */
(function(){
  const LANGS=[["en","English","English"],["hi","हिन्दी","Hindi"],["mr","मराठी","Marathi"],["gu","ગુજરાતી","Gujarati"],["pa","ਪੰਜਾਬੀ","Punjabi"],["bn","বাংলা","Bengali"],["ta","தமிழ்","Tamil"],["te","తెలుగు","Telugu"],["kn","ಕನ್ನಡ","Kannada"],["ml","മലയാളം","Malayalam"]];
  const FONT={hi:"Devanagari",mr:"Devanagari",gu:"Gujarati",pa:"Gurmukhi",bn:"Bengali",ta:"Tamil",te:"Telugu",kn:"Kannada",ml:"Malayalam"};
  /* shorter menu-bar words where the full ones don't fit */
  const NAV={ta:["முகப்பு","ஆராய்","திட்டம்","பயணம்","சேமிப்பு"],ml:["ഹോം","കണ്ടെത്തൂ","പ്ലാൻ","യാത്ര","സേവ്"],te:["హోమ్","అన్వేషణ","ప్లాన్‌లు","ట్రిప్‌లు","సేవ్"],kn:["ಮುಖಪುಟ","ಅನ್ವೇಷಣೆ","ಯೋಜನೆ","ಪ್ರವಾಸ","ಉಳಿಸಿದ"]};
  const KEY="musafir.lang";
  let lang="en",D=null,RX=[];
  try{const v=localStorage.getItem(KEY);if(LANGS.some(l=>l[0]===v))lang=v}catch(_){}

  /* ---------- translating text ---------- */
  const esc=s=>s.replace(/[.*+?^$()|[\]\\]/g,"\\$&");
  function compile(d){
    RX=d.patterns.map(([a,b])=>{const idx=[];
      const src="^"+esc(a).replace(/\{(#?)(\d)\}/g,(m,num,i)=>{idx.push(i);return num?"(\\d[\\d,.:]*(?:\\s?[AP]M)?)":"(.+?)"})+"$";
      return {re:new RegExp(src),idx,to:b}});
  }
  function one(t){
    const ex=D.exact[t]??D.exact[t.charAt(0).toUpperCase()+t.slice(1)];if(ex!=null)return ex;
    for(const p of RX){const m=t.match(p.re);if(m)return p.to.replace(/\{#?(\d)\}/g,(x,i)=>part(m[p.idx.indexOf(i)+1]))}
    if(t.includes(", ")){const ps=t.split(", "),out=ps.map(x=>D.exact[x]??D.exact[x.charAt(0).toUpperCase()+x.slice(1)]);if(out.every(x=>x!=null))return out.join(", ")}
    return null;
  }
  const part=p=>one(p)??p;
  function tr(s){
    const m=s.match(/^([\s·]*)([\s\S]*?)([\s·]*)$/),t=m[2].replace(/\s+/g," ");
    if(!t||!/[A-Za-z]/.test(t))return s;
    let r=one(t);
    if(r==null&&t.includes(" · ")){const ps=t.split(" · "),out=ps.map(part);if(out.some((x,i)=>x!==ps[i]))r=out.join(" · ")}
    return r==null?s:m[1]+r+m[3];
  }
  window.trUI=s=>D?tr(s):s;

  const ATTRS=["placeholder","aria-label","title","alt"];
  function walk(root){
    if(!D||!root)return;
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;return !p||p.closest("script,style,textarea,[data-no-tr]")?2:1}});
    const list=[];let n;while((n=w.nextNode()))list.push(n);
    for(const x of list){const v=x.nodeValue,r=tr(v);if(r!==v)x.nodeValue=r}
    if(NAV[lang])document.querySelectorAll(".nav button .lb").forEach((e,i)=>{if(NAV[lang][i]&&e.textContent!==NAV[lang][i])e.textContent=NAV[lang][i]});
    if(root.querySelectorAll)root.querySelectorAll("[placeholder],[aria-label],[title],img[alt]").forEach(e=>{if(e.closest("[data-no-tr]"))return;ATTRS.forEach(a=>{const v=e.getAttribute(a);if(v){const r=tr(v);if(r!==v)e.setAttribute(a,r)}})});
  }
  let queued=false;
  const mo=new MutationObserver(()=>{if(!D||queued)return;queued=true;queueMicrotask(()=>{queued=false;walk(document.body)})});
  mo.observe(document.body,{childList:true,subtree:true,characterData:true});

  /* ---------- fonts for Indian scripts ---------- */
  function applyLang(){
    const root=document.documentElement;root.lang=lang==="en"?"en-IN":lang+"-IN";root.dataset.uiLang=lang;
    let st=document.getElementById("lang-font");
    if(!FONT[lang]){if(st)st.textContent="";return}
    const fam="Noto Sans "+FONT[lang];
    if(!document.querySelector(`link[data-lang-font="${lang}"]`)){const l=document.createElement("link");l.rel="stylesheet";l.dataset.langFont=lang;l.href=`https://fonts.googleapis.com/css2?family=${fam.replace(/ /g,"+")}:wght@400;500;600;700;800&display=swap`;document.head.appendChild(l)}
    if(!st){st=document.createElement("style");st.id="lang-font";document.head.appendChild(st)}
    st.textContent=`:root[data-look="rang"][data-ui-lang="${lang}"]{--sans:"Instrument Sans","${fam}",system-ui,-apple-system,sans-serif;--serif:"Instrument Sans","${fam}",system-ui,sans-serif}`;
  }

  function load(code){
    if(code==="en"){D=null;RX=[];return Promise.resolve()}
    return fetch(new URL(`i18n/${code}.json`,document.baseURI)).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(d=>{D=d;compile(d)});
  }
  function setLang(code,quiet){
    const prev=lang;lang=code;try{localStorage.setItem(KEY,code)}catch(_){}
    applyLang();
    return load(code).then(()=>{render();if(!quiet)toast(code==="en"?"Language: English":trUI("App language")+": "+LANGS.find(l=>l[0]===code)[1])})
      .catch(()=>{lang=prev;try{localStorage.setItem(KEY,prev)}catch(_){}applyLang();toast("Couldn't load that language. Check your connection and try again.")});
  }

  /* ---------- the picker in Profile → App settings ---------- */
  function picker(){
    return `<div class="me-row lang-row"><b>App language</b><div class="lang-grid" role="radiogroup" aria-label="App language">${LANGS.map(([k,nat,en])=>`<button class="lang-card" role="radio" aria-checked="${lang===k}" lang="${k}" data-act="setLang" data-arg="${k}"><b>${nat}</b><small>${en}</small></button>`).join("")}</div><span class="sub" style="margin:0">Place names, descriptions and articles stay in English for now.</span></div>`;
  }
  const _vm=viewMe;
  viewMe=function(){
    let h=_vm.apply(this,arguments);
    h=h.replace("Appearance and trip reminders","Appearance, language and trip reminders");
    if(UI.meOpen==="app")h=h.replace('<div class="me-row"><b>Trip reminders</b>',picker()+'<div class="me-row"><b>Trip reminders</b>');
    return h;
  };
  A.setLang=function(code){if(code!==lang)setLang(code)};

  applyLang();
  if(lang!=="en")load(lang).then(()=>walk(document.body)).catch(()=>{lang="en";applyLang()});
  else render();
})();
