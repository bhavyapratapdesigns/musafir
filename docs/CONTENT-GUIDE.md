# Adding content to Musafir

All content lives in two files plus the photos folder:
- `public/js/data.js`: cities, places, restaurants and dishes.
- `public/js/photos.js`: which photo goes with what, plus its credit.
- `public/photos/`: the image files.

The easiest way to make a change is to open the project in Claude Code and ask, for example: "Add Kanota Fort to Jaipur as a hidden gem, open 9am–6pm, takes 90 minutes, with this photo." The steps below explain what it does, in case you want to edit by hand.

## A place
Inside the city's `places:[ ... ]` list in `data.js`, add one line shaped like the others:
```js
{id:"kanota",name:"Kanota Fort",cat:"heritage",area:"Kanota",lat:26.8156,lng:75.9531,open:"09:00",close:"18:00",dur:90,best:"afternoon",price:2,gem:1,fit:ALL,desc:"Quiet 18th-century fort east of the city, often used as a film location.",tip:"Combine it with a drive along Agra Road."},
```
- `cat` is one of: heritage, markets, nature, art, spiritual, experiences, nightlife.
- `dur` is the visit length in minutes. `best` is morning, afternoon, sunset or evening. `price` is 1 to 3 (₹ to ₹₹₹).
- Add `must:1` for a famous must-see, or `gem:1` for a hidden gem.
- Some cities list extra places in a shorter form, `_P("id","Name","cat","Area",lat,lng,"open","close",…)` inside `XDATA`. Either form works; copy whichever the neighbouring lines use.
- The planner, maps, Top 10, search and Explore pick the place up automatically.

## A restaurant or stall
Add it to the city's `food:[ ... ]` list in the same way, copying a neighbouring entry so the fields match.

## A dish
Add it to the city's `dishes:[ ... ]` list. The photo key is `d-<city>-<position in the list, starting at 0>`.

## A photo
1. Use a bright, sharp photo with the subject in the centre, about 1400px wide, saved as .jpg. Wikimedia Commons or your own photos are fine.
2. Name the file after its key and put it in `public/photos/`, for example `p-jaipur-kanota.jpg`.
3. Add a line to `photos.js`:
```js
 "p-jaipur-kanota":{"file":"p-jaipur-kanota.jpg","credit":"Your Name","src":""},
```
Keys follow these patterns:
- `city-<city>` for a city cover;
- `p-<city>-<placeId>` for a place;
- `f-<city>-<foodId>` for a restaurant or stall;
- `d-<city>-<n>` for a dish;
- `map-<city>` for a city map.

## A new city
Copy an existing city block in `data.js` (Surat is a good template), and give it a new `id`, name, state, intro, places, food and dishes. Aim for:
- 20 famous places;
- 10 hidden gems;
- 20 restaurants;
- 10 dishes, each with 3–4 places to try it.

Add a cover photo `city-<id>.jpg` and its line in `photos.js`. The city's dot on the India map turns "ready" automatically.

## An Explore article
Articles are the `ART` list in `public/js/app.js`. Each one has a title, kicker (Top 10, Food guide, …), cover photo key, intro and its list of places or dishes. Copy an existing article and edit it.

## Coming next: the Google Sheet
The plan is to manage all of this from one Google Sheet, with tabs for Cities, Places, Food, Dishes and Articles and a draft or live switch per city. A script will turn the sheet into these data files, so adding content becomes filling in rows. Ask Claude Code to "set up the Google Sheet content pipeline" when you're ready.

## After any change
Push to GitHub and Netlify publishes it within a minute. If you changed app files, bump `VERSION` in `public/sw.js` so installed copies refresh.
