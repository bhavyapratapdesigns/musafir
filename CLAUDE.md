# Musafir: brief for Claude Code

Musafir is Bhavya's India-first city guide and trip planner. Read this before changing anything.

## What it is
- A personal, "made for you" city guide and day planner for Indian cities. It is not social, has no login, does no bookings and uses no AI inside the app (no running cost).
- **Mobile only** (iPhone and Android). It ships first as an installable web app (PWA) on Netlify, and later gets wrapped with Capacitor for the Play Store and App Store.
- Everything is static: plain HTML, CSS and JavaScript, with no framework and no build step. The site is the `public/` folder.
- The user's own data (profile, saved items, trips) stays in the phone's `localStorage` (keys `musafir.v1`, `musafir.theme`, `musafir-avatar`).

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

## Files
```
public/
  index.html                 app shell, fonts, PWA tags, script order
  css/app.css                all styles (see the cascade above)
  js/data.js                 city data: CATS, INTERESTS, DATA (+ XDATA extras, Surat/Vadodara), planner settings
  js/photos.js               PHOTOS: key -> {file, credit, src}; files live in public/photos/
  js/app.js                  state (S, UI), render(), every view*, planner (generate/scheduleDay), actions (A)
  js/01-native-names.js      native-script city names (BZ_LOCAL)
  js/02-cards-and-splash.js  T4 photo cards (rgCard), rolling logo (mzRoll), splash
  js/03-trip-and-city.js     trip header photo, explore-city bar, city cover choices
  js/04-profile.js           profile screen: photo, name, collapsible sections
  js/05-onboarding-and-nav.js cinematic onboarding, gliding nav pill
  photos/                    one .jpg per photo key (max 1400px wide; maps 1800px)
  sw.js, manifest.webmanifest, icons/
docs/CONTENT-GUIDE.md        how to add cities, places, food, dishes, articles and photos
```
How it works:
- `render()` rebuilds `#app` from the view map (`home, explore, list (Plans), trips, trip, city, plan, saved, me, alerts, collection, onboard`). Clicks are delegated through `data-act` / `data-arg` to `A[act]`.
- The numbered layer files wrap earlier functions, for example `const _r=render; render=function(){...}`. So script order matters. Load new layers after `05-…` and give them the next number.
- Photo keys: `city-<city>`, `p-<city>-<placeId>`, `f-<city>-<foodId>`, `d-<city>-<dishIndex>`, `map-<city>`, `old-<city>-<n>`. `phStyle(key)` sets the `--photo` CSS variable. Photo URLs must stay absolute (`/photos/...`), because a relative `url()` inside a CSS variable resolves against `css/`.

## Rules
- Test at 390×844 (and 360 wide) in light and dark mode before you finish. Every tap target must be at least 44px, and inputs must use a font size of at least 16px so iOS doesn't zoom.
- Every place, restaurant and dish should have a real photo with a credit. Use freely licensed photos (Wikimedia Commons) or Bhavya's own, never random Google Images.
- After changing app files, bump `VERSION` in `public/sw.js` so phones pick up the new version.
- Keep copy plain and friendly, in Indian English, with ₹ for prices.

## Roadmap (decided)
- **Phase 1.5:** start it only when Bhavya says "go ahead with phase 1.5". It adds 5 more places and 5 more restaurants per city, plus a route map in the trip view.
- Content target per city: 20 famous sites, 10 hidden gems, 20 restaurants, and 10 local dishes (each with 3–4 places to try them).
- Next cities: Varanasi, Amritsar, Indore, Pune, Hyderabad, Panjim, Kolkata, Udaipur, Jaisalmer, Jodhpur. Live now: Jaipur, Ahmedabad, Mumbai, Delhi, Bengaluru, Chennai, Surat, Vadodara.
- Content pipeline (planned): a Google Sheet (tabs: Cities, Places, Food, Dishes, Articles; each city marked draft or live), plus a script that turns it into the data files. City data currently lives in `js/data.js`. Moving it to per-city JSON generated from the sheet is the next technical step.
- Known open issues: some places and dishes still lack photos; the Plans page cards use the older style; the trip-card "Delete" link placement needs fixing; the sepia Surat photo in Featured needs replacing; the menu highlights Home while the profile screen is open.
- The app icon (a mango M on rani pink) is a placeholder until the logo symbol is final.
