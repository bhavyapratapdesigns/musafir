# Musafir: brief for Claude Code

Musafir is Bhavya's India-first city guide and trip planner. Read this before changing anything.

## Bhavya's working rules (Dec 28) — follow in every chat, app or website
1. **Preview first, publish only on approval.** Make changes, show them in the Claude preview artifact ("Musafir preview", slug `491dfc66-b884-4c12-86b1-4b1cc759ea1d`, built by `/home/claude/tools/build_preview.py`), and wait for Bhavya's OK. Only then send it to Netlify. Netlify auto-publishing is OFF (build credits ran out), so pushing to GitHub does not change the live site; never publish to Netlify on your own.
2. **The content robot runs only on Bhavya's command** (it has no schedule and no push trigger). For new cities, Bhavya names them or asks you to suggest names; run the robot only after he says so.
3. **Content goal for every live city: up to 30 places, 20 restaurants and 10 dishes.** Done for all 30 cities on Dec 30 (hand-written additions live in `content/overrides/<id>.json`; helper `/home/claude/tools/fill.py`). Data is kept as is: don't refresh it unless Bhavya asks (e.g. for 40 places).

## What it is
- A personal, "made for you" city guide and day planner for Indian cities. It is not social, has no login, does no bookings and uses no AI inside the app (no running cost).
- **Mobile only** (iPhone and Android). It ships first as an installable web app (PWA) on Netlify, and later gets wrapped with Capacitor for the Play Store and App Store.
- **It is an online app.** City data is not built into the app: `public/js/boot.js` fetches `public/data/index.json` and every live city's `public/data/cities/<id>.json` when the app opens, then starts the app. The offline worker keeps the last copy, so trips and visited cities still open offline.
- Plain HTML, CSS and JavaScript, with no framework and no build step. The site is the `public/` folder.
- The user's own data (profile, saved items, trips) stays in the phone's `localStorage` (keys `musafir.v1`, `musafir.theme`, `musafir-avatar`, `musafir.lang`).

## The look is final: "T4 / rang"
Bhavya chose T4 as the final design. Keep every new screen consistent with it.
- `<html data-skin="atelier" data-tone="marigold" data-look="rang">` is fixed. The CSS cascades: base rules, then `[data-skin="atelier"]`, then `[data-tone="marigold"]`, then `[data-look="rang"]`. The last layer is the T4 look, so new styles go there.
- Palette (light): bg `#FFF7EE`, ink `#22183A`, rani pink `#D6156C`, mango `#FFB72B`, mint `#8FE3CF`, sky `#A9DDF3`, blush `#FF9CC6`. Dark mode: bg `#1A1326`, pink `#FF4F96`.
- Type: **Bowlby One** for the MUSAFIR logo, city names and splash; **Baloo 2** for headings; **Instrument Sans** for body text; Noto fonts for Indian scripts (native city names, the rolling logo).
- Photo cards show the whole photo, with a dark gradient at the foot for the text. Selected choices fill mango. There is no glow, no checkbox ticks and no toran or pattern graphics.
- Menu bar: ink bar with a mango pill that glides between equal tabs (Home, Explore, Plans, Trips, Saved).
- Splash: the MUSAFIR wordmark rolls through 12 Indian scripts over the Amber Fort photo. Tapping the home logo rolls it again and refreshes.
- Onboarding: three cinematic full-screen photo slides with story bars, back and Next, then a name screen, then three preference steps.
- The old trials (Classic, T2, T3, T5, Old) were removed on purpose. Don't bring them back.
- **Glass look (Dec 26, on trial):** `<html … data-glass>` turns on Bhavya's frosted-glass spec (glass menu bar, yellow gradient for selected, pink main buttons, softer page gradient, always-dark onboarding, left menu rail on wide screens). Its styles are the last block in `app.css`, all under `[data-glass]`. To go back to the plain T4 look, remove `data-glass` from `index.html` (git tag `look-before-glass` marks the code before it).

## Files
```
public/
  index.html                 app shell, fonts, PWA tags, script order
  css/app.css                all styles (see the cascade above)
  js/boot.js                 fetches /data (index + live cities; drafts too with ?preview), builds window.MUSAFIR, loads the app scripts
  js/data.js                 shared settings: CATS, INTERESTS, GROUPS, PACES, BUDGETS…; DATA comes from MUSAFIR.data
  data/index.json            every city: id, name, state, status (live | draft | soon), India-map pin, native name
  data/cities/<id>.json      one city: city (places, food, dishes, phrases, tips), info, history, intro, map, unesco, native, photos
  js/app.js                  state (S, UI), render(), every view*, planner (generate/scheduleDay), actions (A)
  js/01-native-names.js      native-script city names (BZ_LOCAL)
  js/02-cards-and-splash.js  T4 photo cards (rgCard), rolling logo (mzRoll), splash
  js/03-trip-and-city.js     trip header photo, explore-city bar, city cover choices
  js/04-profile.js           profile screen: photo, name, collapsible sections
  js/05-onboarding-and-nav.js cinematic onboarding, gliding nav pill
  js/06-language.js          app language (10 Indian languages): picker in Profile → App settings, translates UI text on screen
  js/07-share.js             trip sharing: pink Share button beside the day pills → WhatsApp text, PDF (Google Maps links), PNG, copy text
  js/08-feedback.js          nobody gets stuck: "Try again" bar when a button fails, a "Try again / Go to Home" card when a screen fails, offline and failed-city bars; every tap dips (scale) and buzzes on Android
  i18n/<code>.json           built UI translations (do not edit; see content/i18n)
  photos/                    local photos for the first 8 cities and the city maps; newer photos are Wikimedia URLs
  sw.js, manifest.webmanifest, icons/
  web/                       the WEBSITE (desktop + phone browsers), a separate app from the phone app; see "Website" below
content/                     the content robot (see below)
.github/workflows/content.yml runs the robot on GitHub
docs/CONTENT-GUIDE.md        how to add cities, places, food, dishes, articles and photos
```
How it works:
- `render()` rebuilds `#app` from the view map (`home, explore, list (Plans), trips, trip, city, plan, saved, me, alerts, collection, onboard`). Clicks are delegated through `data-act` / `data-arg` to `A[act]`.
- The numbered layer files wrap earlier functions, for example `const _r=render; render=function(){...}`. So script order matters. Load new layers after `08-…` and give them the next number.
- Photos: `PH[key]` is a file name in /photos or a full URL; always go through `photoURL()`. Photo keys: `city-<city>`, `p-<city>-<placeId>`, `f-<city>-<foodId>`, `d-<city>-<dishIndex>`, `map-<city>`, `old-<city>-<n>`. `phStyle(key)` sets the `--photo` CSS variable. Photo URLs must stay absolute (`/photos/...`), because a relative `url()` inside a CSS variable resolves against `css/`.

## Website (public/web/)
- Bhavya's web version of Musafir (from the artifact "Musafir, titles on photos"): left menu rail on desktop, bottom bar on phones, Pinterest-style wall, Plans, trips with PDF/PNG sharing, Top 10s, 10 languages (its own `js/i18n.js`). `js/feedback.js` gives it the same retry bars, failed-page card and click feedback as the app.
- It has its own code (`index.html`, `css/desktop.css`, `css/phone.css`, `js/*.js`, `img/`) but **shares the app's data**: `js/boot.js` reads `../data/index.json`, `../data/cities/<id>.json` and photos from `../photos/` (or their Wikimedia address). Draft cities show only with `?preview`. So every city the robot adds appears in both.
- It keeps its own saved data (`musafir.web.v1`, `musafir.web.theme`), so the app and the website never overwrite each other on the same address. The app's offline worker ignores `/web/`.
- Live on Netlify (project `musafir-india`, deploys from `main`): the **main address opens the website** (`/` redirects to `/web/`), and the **phone app is at `/app`** (`netlify.toml`). The app's manifest starts at `/app/`.

## App language
- 10 UI languages: English, Hindi, Marathi, Gujarati, Punjabi, Bengali, Tamil, Telugu, Kannada, Malayalam. Chosen in Profile → App settings; stored as `musafir.lang`.
- Only the app's own words are translated (menus, buttons, labels, messages). Place names, descriptions and articles stay in English.
- `content/i18n/en.txt` lists every UI string, one per line; each `<code>.txt` has the translation on the same line. `{0}` is any text (a city name), `{#0}` a number or time. Run `python3 content/build_i18n.py` to rebuild `public/i18n/*.json`.
- New UI text: add the English line at the end of `en.txt` and the same line in every language file, then rebuild. `06-language.js` swaps text on screen after each render, so app code stays in English.
- Long words: Tamil, Telugu, Kannada and Malayalam use shorter menu-bar words (`NAV` in `06-language.js`).

## Content robot (content/)
- `content/cities.json` is the list of cities. `auto:false` = hand-written city (Jaipur, Ahmedabad, Mumbai, Delhi, Bengaluru, Chennai, Surat, Vadodara): never rewrite its text; the robot only adds missing photos.
- `content/fetch.py` (needs internet, runs on GitHub) pulls Wikivoyage listings, Wikidata, Wikipedia summaries and page views, Commons photo credits, OpenStreetMap hours/locations, Open-Meteo climate and an OSM map image into `content/raw/<id>.json` (kept on the `raw-data` branch).
- `content/build.py` (offline) turns raw into the app format: 30 places (6 must-see, up to 10 gems), 20 food spots, 10 dishes, phrases from `content/phrasebooks.json`, tips, facts, history, climate, map. Restaurant photos use the dish they are known for.
- `content/overrides/<id>.json` corrects any automatic city (fix a field, hide an entry with null, add entries). Prefer overrides over editing the built JSON, which the robot regenerates. `add_food` entries can borrow a dish photo with `photoDish`.
- `cities.json` can hand-pick a city's `dishes` and `extraPlaces` (exact Wikipedia titles); see docs/CONTENT-GUIDE.md.
- **The robot runs only when Bhavya says so.** No schedule and no automatic runs on push. Start it by hand: `gh workflow run content.yml -R bhavyapratapdesigns/musafir -f cities="<ids>"` (empty = every auto city). To add cities: add them to `cities.json` (status draft), push, then run the robot for those ids once Bhavya agrees; check with `?preview`, then set status live.
- Home features (Top 10, food guide, gems, 2-day plan) and Explore articles (Things to do, dishes) are generated for every city in `app.js`; hand-written ones win.

## Rules
- Test at 390×844 (and 360 wide) in light and dark mode before you finish. Every tap target must be at least 44px, and inputs must use a font size of at least 16px so iOS doesn't zoom.
- Every place, restaurant and dish should have a real photo with a credit. Use freely licensed photos (Wikimedia Commons) or Bhavya's own, never random Google Images.
- After changing app files, bump `VERSION` in `public/sw.js` so phones pick up the new version.
- Keep copy plain and friendly, in Indian English, with ₹ for prices.

## Roadmap (decided)
- **Phase 1.5:** start it only when Bhavya says "go ahead with phase 1.5". It adds 5 more places and 5 more restaurants per city, plus a route map in the trip view.
- Content target per city: 20 famous sites, 10 hidden gems, 20 restaurants, and 10 local dishes (each with 3–4 places to try them).
- Next cities: Varanasi, Amritsar, Indore, Pune, Hyderabad, Panjim, Kolkata, Udaipur, Jaisalmer, Jodhpur. Live now: all 30 cities (Dec 27): the 8 hand-written ones plus Kolkata, Hyderabad, Pune, Kochi, Varanasi, Amritsar, Agra, Lucknow, Darjeeling, Bhubaneswar, Goa (Panjim), Mysuru, Chandigarh, Bhopal, Udaipur, Jodhpur, Jaisalmer, Indore, Rishikesh, Shimla, Madurai, Puducherry. Smaller cities use hand-written sights in `content/overrides/<id>.json` (`add_places`).
- Coverage plan: all tier-1 cities plus the big tourist cities. Wave 1 (drafts): Kolkata, Hyderabad, Pune, Varanasi, Amritsar, Udaipur, Jodhpur, Jaisalmer, Indore, Goa (Panjim). Wave 2: Agra, Rishikesh, Lucknow, Mysuru, Kochi, Shimla, Darjeeling, Madurai, Puducherry, Bhubaneswar and more.
- Known open issues: some places (including hand-written `add_places`) still lack photos and show the art tile.
- Production setup (Dec 27): `netlify.toml` sets security headers (CSP: own files, Google Fonts, https images) and cache rules; `public/404.html`, `public/privacy.html` (Play Store privacy policy URL: /privacy), `robots.txt`, `sitemap.xml`, `og.jpg` link preview. The offline worker keeps photos in a separate `musafir-photos` cache (capped at 600) that survives version bumps, and the app offers "Refresh" when a new version takes over. App version shown in Profile comes from `MZ_VERSION` in `boot.js`.
- The app icon (a mango M on rani pink) is a placeholder until the logo symbol is final.
