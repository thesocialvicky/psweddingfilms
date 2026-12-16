# PS Wedding Films website

A complete website in plain HTML, CSS and JavaScript. Nothing to install or build.
Open `index.html` in any browser to see it.

## The pages

| Page | File | What's on it |
|---|---|---|
| Home | `index.html` | Full-screen photos with captions, who we are with numbers, films, a photo grid, what we do, reviews, booking steps, date form |
| Films | `films.html` | Every film with Weddings / Pre-wedding / Reels filters, what films you get, how we film |
| Photos | `photos.html` | All 58 photos with filters (Rituals, Couples, Brides, Baraat & night, Pre-wedding) and a full-screen viewer |
| Services | `services.html` | Films, photography, pre-wedding, albums; 3 packages, a comparison table, add-ons, delivery times, booking steps |
| About | `about.html` | The studio's story, how you work, numbers, where you shoot |
| Reviews | `reviews.html` | Rating, a featured review, every review, and a request for Google reviews |
| Contact | `contact.html` | Date form, WhatsApp / Instagram / YouTube, reply hours, questions in three groups |
| Not found | `404.html` | Shown for a wrong link (Cloudflare Pages and GitHub Pages use it by themselves) |

Every page shares the same top bar, menu, footer and floating WhatsApp button.

- **Phone:** the menu opens full screen with a WhatsApp button. Films, services and reviews become
  rows you swipe. The home page shows the photo full screen with dots you can swipe through.
- **Tablet and desktop:** layouts adjust at 1100, 960 and 760 px wide, with extra care for small
  phones, phones held sideways and very large screens.
- **Motion:** crossfading home photos, scroll-in effects, count-up numbers. Visitors whose phone asks
  for less motion get a still version.

```
ps-wedding-films/
├── index.html … contact.html, 404.html   the pages and their words
├── css/style.css   colours, fonts, layout and animations (shared by every page)
├── js/main.js      SETTINGS: WhatsApp number, prices, messages, films, reviews
├── images/         the photos
├── README.md       this file
├── PHOTO-GUIDE.md  what's still needed from the studio
└── CREDITS.md      which photo is where
```

## 1. Before you go live: change these in `js/main.js`

Open `js/main.js`. Everything at the top, inside `const SITE = { ... }`, is yours to change, and
every page picks it up. Anything marked `SAMPLE` is a placeholder and must be replaced.

| What | Where in `SITE` | Example |
|---|---|---|
| WhatsApp number | `whatsapp` | `"917974141914"` (91 + number, no + or spaces) |
| Founder's name | `text.founder` | `"Pradeep Sinha"` |
| Reply time and hours | `text.replyTime`, `text.hours` | `"2 hours"` |
| Numbers | `text.weddings`, `text.years`, `text.cities` | `"200+"` |
| Google rating and count | `text.rating`, `text.reviewCount` | `"4.9"`, `"50+"` |
| Package prices | `text.priceClassic`, `text.priceSignature`, `text.priceRoyal` | `"₹ 1,50,000"` |
| Advance to book | `text.advance` | `"30%"` |
| Delivery times | `text.dTeaser`, `text.dPhotos`, `text.dFilm`, `text.dAlbum` | `"7 days"` |
| Film lengths (Films page) | `text.lenTeaser`, `text.lenReel`, `text.lenHighlight`, `text.lenFull` | `"5 to 8 min"` |
| Google reviews link | `links.googleReviews` | your Google Maps reviews link |
| WhatsApp messages | `messages` | one line per kind of button |
| Colours | top of `css/style.css` (`--brand`, `--accent`, `--ivory`) | `#0e4d45` |

What each package includes, the questions and answers, and the About story are written in the
pages themselves (`services.html`, `contact.html`, `about.html`). Search for the words and edit them.

## 2. Reviews

The reviews on the site are **samples** until you replace them. While any review is a sample, a note
saying so shows above the reviews, so nobody mistakes them for real ones.

In `js/main.js`, edit `reviews`. Each review is one entry:

```js
{ names: "Riya & Aman", place: "Raipur", when: "Feb 2026", stars: 5, photo: "images/h17-sm.webp",
  text: "Their review, copied word for word from Google." },
```

- Copy real reviews from your Google profile, word for word, and ask the couple first.
- Delete `sample: true` from each real one. When none is left, the sample note disappears.
- The **first** review is shown big on the home page and the Reviews page, with its photo (`photo`
  is optional; leave it out for the others). The rest sit in a row you can swipe on the home page
  and in a grid on the Reviews page.
- Put your Google reviews link in `links.googleReviews`; the "See them on Google" buttons appear then.
- Update `text.rating` and `text.reviewCount` to match Google.

## 3. Films

The films play straight from the studio's Google Drive. In `js/main.js`, edit `films`. Each film is one line:

```js
{ id: "nikhil-neha", drive: "1442yuYJexj_xomvNGLJ_c-GQL84babLR", couple: "Nikhil & Neha", place: "Bhilai", kind: "Wedding teaser", type: "wedding", len: "1:33", poster: "images/film-nikhil-neha.webp" },
```

- `id` is a short name of your own. `homeFilms` and `showreel` use it.
- `drive` is the long part of the Drive link: `drive.google.com/file/d/`**THIS PART**`/view`.
  Each file must stay shared as **Anyone with the link can view**, or it won't play.
- `type` is `wedding`, `prewedding` or `reel`; it decides which filter on the Films page shows it.
  Add `vertical: true` for a 9:16 reel so it plays tall.
- `len` is the running time shown on the card. `poster` is the thumbnail shown before it plays.
  Every film card is 16:9, the same shape as a YouTube thumbnail, so you can use your YouTube
  thumbnails: save each at **1280 x 720** as WebP or JPG (under 200 KB), put it in `images/`,
  and write its name here, for example `poster: "images/thumb-nikhil-neha.jpg"`.
- `pos` (optional) says which part of the poster to keep when a card is cropped, like `"35% 40%"`.
- `homeFilms` (just below `films`) lists up to six films for the home page. On computers the first is
  shown big with the others in a list beside it; on phones they are a swipe row.
  The Films page shows every film in the order of `films`.
- `showreel` (just above `films`) is the film the "Watch showreel" button plays.

Nothing loads from Drive until someone presses play, so pages stay fast. In the player, the arrows
move to the next and previous film, and the phone's back button or a swipe down closes it.

**Two things to know about Drive:** a visitor taps play once more inside Drive's own player, and
Drive can pause very popular files for a while. For instant playback, add small web copies:

1. Make an MP4 of each film at 1080p or 720p, about 5 to 15 MB a minute (HandBrake, free, preset
   "Fast 1080p30" or "Fast 720p30").
2. Put it in a `videos/` folder, for example `videos/nikhil-neha.mp4`.
3. Add `mp4: "videos/nikhil-neha.mp4"` to that film's line. It then plays at once, on the site itself.
   GitHub allows files up to 100 MB, so keep each one under that.

## 4. Photos

All photos in `images/` are PS Wedding Films' own work (see `CREDITS.md`). Each comes in two sizes,
so phones load the small one:

- `name.webp`: up to about **1600 px wide**, under **300 KB**
- `name-sm.webp`: about **768 px wide** (600 for tall photos), under **120 KB**

1. Make both sizes in WebP (squoosh.app does this for free: resize, choose WebP, quality about 80).
2. To replace a photo, use the **same file names** and drop them into `images/`.
3. To add a photo to the Photos page, copy one `<figure>` line in `photos.html`, change the file
   names, `width`/`height` (the small file's size), `alt` (what's in the photo) and `data-cat`
   (`wedding`, `couple`, `bride`, `celebration` or `prewedding`). The counts on the filters update by themselves.

The four home photos are near the start of `index.html` (`hero__slides`). Each has a wide photo for
computers (`<img>`) and a tall photo for phones (`<source media="(max-width: 760px)">`), so faces are
never cut off on a phone. `data-caption` is the line shown beside them on computers.
`images/share.jpg` is the picture shown when the link is shared on WhatsApp (1200 x 630).

## 5. Put it on GitHub

1. Sign in at github.com, press **New repository**, name it `ps-wedding-films`, choose **Private**, press **Create**.
2. On the new repo page press **uploading an existing file**.
3. Unzip this folder on your computer, then drag **everything inside it** (all the .html files, css,
   js, images and the .md files) into the page.
4. Press **Commit changes**.

## 6. Make it live with Cloudflare Pages (free)

1. Sign up at dash.cloudflare.com. Go to **Workers & Pages → Create → Pages → Connect to Git**.
2. Connect your GitHub account and pick the `ps-wedding-films` repo.
3. Build settings: **Framework preset: None**, leave **Build command empty**, **Build output directory: `/`**.
4. Press **Save and Deploy**. In about a minute the site is live at `ps-wedding-films.pages.dev`.
5. To use your own domain: in the project open **Custom domains → Set up a domain** and follow the steps.

From then on, every change you commit on GitHub goes live by itself within a minute or two.

## 7. Check after going live

- Open every page on a phone and a computer, and use the menu.
- Press every WhatsApp button and check the message opens in the right chat.
- Try the filters on the Films and Photos pages, and play each film.
- Share the link in a WhatsApp chat to see the preview card.


## Photo colour tone
Every photo on the site gets the same very light warm tone so the pictures feel like one set.
It is one line near the end of `css/style.css`: `--photo-tone: sepia(.05) saturate(1.03) brightness(1.005);`.
Raise `.05` for a stronger tone, lower it for a lighter one, or write `--photo-tone: none;` to switch it off.
