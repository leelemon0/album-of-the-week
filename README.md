# Album of the Week — v8 (installable web app)

## What's in the folder

| File | What it does | Edit it when… |
|---|---|---|
| `index.html` | Page structure only | You change layout or wording on static cards |
| `styles.css` | All styling | You change the look |
| `app.js` | All functionality | You change features |
| `catalogue.csv` | The ~4,760-album catalogue (Artist, Album, Genres, Year) | You add or fix albums (open in Excel, save as CSV UTF-8) |
| `quiz-artists.csv` | The taste-quiz artist list | You curate the quiz (see below) |
| `manifest.webmanifest` | App name, colours, icons; makes it installable | You rename or rebrand |
| `sw.js` | Service worker: offline use and caching | Every time you change html/css/js (bump `VERSION`) |
| `icons/` | App icons (192, 512, maskable, Apple touch) | You redesign the icon |

## Run it on your computer
The service worker and catalogue loading **won't work if you double-click `index.html`**. Serve the folder instead:

```
cd path/to/album-of-the-week
python -m http.server 8000
```
Then open http://localhost:8000

## Host it (free, about 10 minutes)
Any static host works. Two easy options:
- **Netlify:** sign in at app.netlify.com → Add new site → Deploy manually → drag this folder in. You get an https:// address straight away.
- **GitHub Pages:** create a repository, upload the folder's contents, then Settings → Pages → deploy from the main branch.

It must be served over **https://** to be installable.

## Install on a phone
- **Android (Chrome/Edge):** an "Install app" prompt appears, or use the button in Settings.
- **iPhone (Safari):** Share → Add to Home Screen. The app shows iPhone users a one-time tip.

## Updating
- **Code or design changes:** edit the file, then change `VERSION` in `sw.js` (e.g. `aotw-v6.0.1`). Without this, installed copies keep the old files.
- **Catalogue or quiz-list changes:** just replace the CSV. Installed copies fetch the new version in the background and use it from the next launch.

## Curating the quiz list (`quiz-artists.csv`)
- `Include`: `Y` = used in the quiz. Anything else (e.g. `Reserve`, `N`) = ignored. 200 are `Y`; 101 reserves are included for easy swaps.
- `Known for`: shown under the artist name to help recognition, and used to fetch a cover. Optional.
- `Group key`: the genre group used for quiz balancing and as a fallback when the artist has no albums in the catalogue. Must be one of: rock, indie, punk, metal, pop, electronic, ambient, hiphop, rnb, funk, jazz, blues, folk, country, celtic, classical, reggae, latin, world.
- `Albums in catalogue`: for your reference only. Artists with 0 still work (taste comes from `Group key`), but they don't add sub-genre detail.

## Data and privacy
Everything (ratings, reviews, taste, ladder) is stored on the device in the browser. Spotify files are read on the device and never uploaded. Encourage users to use **Settings → Download backup**. Phone browsers can clear website data, so a future version should move to IndexedDB storage and/or optional accounts with cloud sync.


## v7 notes
- **Catalogue columns (optional):** `Spotify URL`, `Apple Music URL` and `Runtime` (minutes). When present, the app shows "Play on Spotify/Apple Music" and the runtime; otherwise it shows a clearly labelled search link. Only `https://open.spotify.com/album/...` and `https://music.apple.com/...` links are accepted.
- **Service worker:** fetches fresh files whenever online, so edits show on a normal refresh. Bump `VERSION` in `sw.js` only to clear old caches.
- **Testing:** Settings → Testing lets you switch new users between Quick start and the Full quiz, and shows the time from opening setup to the first album.

## v8 notes
- **Quick start:** 2–4 enjoyed genres (plus optional genres to avoid), 2–3 artists picked from a balanced grid of well-known names (or searched), and a roaming preference.
- **Genre tagging:** each album's main genre comes from its first listed genre and the head word of compound genres ("Ambient Pop" is pop, "Alt-Country" is country, "Indie Folk" is indie).
- **Picks:** weekly picks come from genres in your taste profile. Some picks (about 8%, 15% or 28% for Stay close, A good mix and Surprise me) step into a neighbouring genre and are labelled "A step outside your usual".
- **Balance:** a rating, favourite or artist that drove a recent pick sits out for the next six; one high score can't dominate sub-genre weighting.
