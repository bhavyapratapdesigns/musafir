# Adding content to Musafir

## The easy way: the content robot
Musafir builds cities automatically from free, open sources (Wikivoyage, Wikipedia, Wikidata, Wikimedia Commons, OpenStreetMap and Open-Meteo). No AI, no cost.

**Add a city**
1. Open `content/cities.json` on GitHub and copy one of the draft entries, for example Udaipur. Change the id, name, state, the city centre (`lat`, `lng`), the Wikivoyage page name (`wv`), the Wikipedia page (`wp`), the regional cuisine article (`cuisine`), the language (`lang`) and a few `regionWords`. Keep `"status":"draft"`.
2. Put the new id on its own line in `content/requests.txt` and commit.
3. GitHub's robot runs (Actions tab), usually for 20–60 minutes. It saves the city file and a map image.
4. Open your site with `?preview` at the end of the address to see draft cities. If it looks good, change the city's status to `"live"`.

**Fix something the robot got wrong:** create `content/overrides/<city>.json`, for example:
```json
{"places": {"assemblyhouse": null, "howrahbridge": {"tip": "Walk across at sunrise, when the flower market below is busiest."}},
 "city": {"tag": "Trams, Durga Puja and the best sweets in India"}}
```
`null` hides an entry. Anything else replaces just those fields. The robot applies overrides every time it rebuilds.

**Pick a city's dishes and sights yourself:** in `content/cities.json`, give the city `"dishes": [...]` (exact Wikipedia titles, in order; the robot fills any gap with dishes the city's own pages mention) and `"extraPlaces": [...]` (Wikipedia titles of sights; placed by the article's coordinates). New titles need a robot run on GitHub to fetch their text and photos.

**Add a restaurant with a photo:** in an override's `add_food` entry, set `"photoDish": "<dish name>"` to reuse that dish's photo. The restaurant is also listed under that dish's "where to try it".

**Fill missing photos in the hand-written cities:** put their ids in `content/requests.txt` and commit. The robot only adds photos and never changes your text.

## By hand (the first 8 cities)
The hand-written cities live in `public/data/cities/<city>.json` and are never overwritten by the robot.

## A place
Inside the city's `places` list in its JSON file, add one entry shaped like the others (JSON needs quotes around every name):
```js
{"id":"kanota","name":"Kanota Fort","cat":"heritage","area":"Kanota","lat":26.8156,"lng":75.9531,"open":"09:00","close":"18:00","dur":90,"best":"afternoon","price":2,"gem":1,"fee":0,"fit":["solo","couple","family","friends","business"],"desc":"Quiet 18th-century fort east of the city, often used as a film location.","tip":"Combine it with a drive along Agra Road."}
```
- `cat` is one of: heritage, markets, nature, art, spiritual, experiences, nightlife.
- `dur` is the visit length in minutes. `best` is morning, afternoon, sunset or evening. `price` is 1 to 3 (₹ to ₹₹₹).
- Add `must:1` for a famous must-see, or `gem:1` for a hidden gem.
- The planner, maps, Top 10, search and Explore pick the place up automatically.

## A restaurant or stall
Add it to the city's `food:[ ... ]` list in the same way, copying a neighbouring entry so the fields match.

## A dish
Add it to the city's `dishes:[ ... ]` list. The photo key is `d-<city>-<position in the list, starting at 0>`.

## A photo
1. Use a bright, sharp photo with the subject in the centre, about 1400px wide, saved as .jpg. Wikimedia Commons or your own photos are fine.
2. Name the file after its key and put it in `public/photos/`, for example `p-jaipur-kanota.jpg`.
3. Add it to the `photos` section of the city's JSON file (a full https link to a photo also works as `"url"`):
```json
"p-jaipur-kanota":{"file":"p-jaipur-kanota.jpg","credit":"Your Name","src":""}
```
Keys follow these patterns:
- `city-<city>` for a city cover;
- `p-<city>-<placeId>` for a place;
- `f-<city>-<foodId>` for a restaurant or stall;
- `d-<city>-<n>` for a dish;
- `map-<city>` for a city map.

## A new city
Use the robot (above). To write one entirely by hand, copy an existing city file and add the city to `public/data/index.json`. Aim for:
- 20 famous places;
- 10 hidden gems;
- 20 restaurants;
- 10 dishes, each with 3–4 places to try it.



## An Explore article
Articles are the `ART` list in `public/js/app.js`. Each one has a title, kicker (Top 10, Food guide, …), cover photo key, intro and its list of places or dishes. Copy an existing article and edit it.

## After any change
Push to GitHub and Netlify publishes it within a minute. City data updates reach phones the next time they open the app. If you changed app files (HTML, CSS, JS), bump `VERSION` in `public/sw.js` so installed copies refresh.
