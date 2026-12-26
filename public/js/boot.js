/* Musafir boot: fetch the city list and city data online, then start the app.
   Content lives in /data (index.json + cities/<id>.json) and is updated without an app release.
   Cities marked "draft" are only shown when the app is opened with ?preview (for checking new cities). */
(function () {
  const BASE = "/data";
  const APP_SCRIPTS = ["/js/data.js", "/js/app.js", "/js/01-native-names.js", "/js/02-cards-and-splash.js",
    "/js/03-trip-and-city.js", "/js/04-profile.js", "/js/05-onboarding-and-nav.js", "/js/06-language.js", "/js/07-share.js", "/js/08-feedback.js"];
  let preview = false;
  try {
    if (/[?&]preview\b/.test(location.search)) localStorage.setItem("musafir.preview", "1");
    if (/[?&]nopreview\b/.test(location.search)) localStorage.removeItem("musafir.preview");
    preview = localStorage.getItem("musafir.preview") === "1";
  } catch (e) {}

  window.MZ_VERSION = "1.0.0";
  window.photoURL = v => !v ? "" : /^https?:\/\//.test(v) ? v : "/photos/" + v;

  const getJSON = url => fetch(url, { cache: "no-cache" }).then(r => { if (!r.ok) throw new Error(url + " " + r.status); return r.json(); });

  function showError() {
    const s = document.getElementById("boot");
    if (!s) return;
    s.querySelector(".boot-msg").innerHTML = "Musafir needs the internet the first time it opens.<br>Check your connection and try again.";
    const b = document.createElement("button");
    b.className = "boot-retry"; b.type = "button"; b.textContent = "Try again";
    b.onclick = () => location.reload();
    s.appendChild(b);
  }

  function loadScripts(list) {
    return list.reduce((p, src) => p.then(() => new Promise((res, rej) => {
      const el = document.createElement("script");
      el.src = src; el.async = false; el.onload = res; el.onerror = () => rej(new Error(src));
      document.body.appendChild(el);
    })), Promise.resolve());
  }

  getJSON(BASE + "/index.json").then(index => {
    const show = c => c.status === "live" || (preview && c.status === "draft");
    const ids = index.cities.filter(show).map(c => c.id);
    return Promise.all(ids.map(id => getJSON(`${BASE}/cities/${id}.json`).catch(() => null))).then(files => {
      const failed = ids.filter((id, i) => !files[i]);
      files = files.filter(Boolean);
      const byId = Object.fromEntries(files.map(f => [f.id, f]));
      const M = {
        index, preview, failed,
        files: byId,
        data: Object.fromEntries(files.map(f => [f.id, f.city])),
        pick: key => Object.fromEntries(files.filter(f => f[key]).map(f => [f.id, f[key]])),
        unesco: Object.fromEntries(files.flatMap(f => Object.entries(f.unesco || {}).map(([pid, v]) => [f.id + ":" + pid, v]))),
        native: Object.fromEntries(files.filter(f => f.native).map(f => [f.id, f.native])),
        photos: Object.assign({}, ...files.map(f => f.photos || {})),
        soon: index.cities.filter(c => !byId[c.id]).map(c => c.name),
      };
      // Draft cities that are not shown still appear on the India map as "coming soon".
      index.cities.forEach(c => { if (!byId[c.id] && c.status === "live") c.status = "soon"; });
      window.MUSAFIR = M;
    });
  }).then(() => loadScripts(APP_SCRIPTS)).then(() => {
    const s = document.getElementById("boot");
    if (s) { s.classList.add("gone"); setTimeout(() => s.remove(), 400); }
  }).catch(err => { console.error(err); showError(); });
})();
