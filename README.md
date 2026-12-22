# Musafir

India, city by city. A mobile city guide and trip planner covering places, food and day-by-day plans for Jaipur, Ahmedabad, Mumbai, Delhi, Bengaluru, Chennai, Surat and Vadodara.

It is a plain static web app (HTML, CSS and JavaScript) that installs on a phone like an app and works offline after the first visit.

## Run it on your laptop
Any static server works. From this folder, run:
```
npx serve public
```
Then open the address it prints. To see it as a phone would, use Chrome DevTools with the device toolbar at 390×844.

## Put it live on Netlify
1. On netlify.com, choose **Add new site → Import an existing project → GitHub**, then pick **musafir**.
2. Leave the build command empty. `netlify.toml` already sets the publish directory to `public`.
3. Deploy. Every push to `main` then goes live automatically, about a minute later.
4. Optional custom domain: **Domain management → Add a domain**, for example `musafir.draftroom.co`. Then add the CNAME record that Netlify shows at your domain provider.

## Install it on a phone
- **iPhone (Safari):** Share → Add to Home Screen.
- **Android (Chrome):** ⋮ → Install app (or Add to Home screen).

## Adding content
See [docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md).

## Working on it with Claude Code
Open this folder in Claude Code. It reads `CLAUDE.md`, which holds the design rules and decisions, so describe the change you want in plain words.

Photos: credits for every photo are in `public/js/photos.js`. Most come from Wikimedia Commons under the licences listed there.
