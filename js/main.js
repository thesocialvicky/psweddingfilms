/* =====================================================================
   PS Wedding Films: site settings (used by every page)
   Change things here. You don't need to touch the HTML for these.
   Values marked SAMPLE are placeholders: replace them before going live.
   ===================================================================== */
const SITE = {
  // WhatsApp number: country code + number, no "+", spaces or dashes.
  // TO CONFIRM: 7974141914 is the number we were given. Check it's the studio's WhatsApp.
  whatsapp: "917974141914",

  // Words that appear on the pages (each fills every matching data-text="..." spot)
  text: {
    founder: "Pradeep Sinha",        // TO CONFIRM
    replyTime: "2 hours",            // SAMPLE
    weddings: "200+",                // SAMPLE
    years: "8",                      // SAMPLE
    cities: "15+",                   // SAMPLE
    rating: "4.9",                   // SAMPLE (Google rating)
    reviewCount: "50+",              // SAMPLE (number of Google reviews)
    priceClassic: "₹ 1,50,000",      // SAMPLE
    priceSignature: "₹ 2,75,000",    // SAMPLE
    priceRoyal: "₹ 4,50,000",        // SAMPLE
    advance: "30%",                  // SAMPLE
    dTeaser: "7 days",               // SAMPLE
    dPhotos: "3 to 4 weeks",         // SAMPLE
    dFilm: "6 to 8 weeks",           // SAMPLE
    dAlbum: "8 to 10 weeks",         // SAMPLE
    lenTeaser: "1 to 2 min",         // SAMPLE: film lengths
    lenReel: "30 to 60 sec",         // SAMPLE
    lenHighlight: "5 to 8 min",      // SAMPLE
    lenFull: "1 to 2 hours",         // SAMPLE
    hours: "Every day, 10 AM to 9 PM" // SAMPLE (when you answer WhatsApp)
  },

  links: {
    youtube: "https://www.youtube.com/@pradeepfilms282",
    instagram: "https://www.instagram.com/psweddingfilms/",
    googleReviews: ""                // paste your Google reviews link here; its buttons stay hidden until you do
  },

  // Prefilled WhatsApp messages. [date] and [city] are left for the couple to fill in.
  messages: {
    topbar:    "Hi PS Wedding Films! I found you on your website and want to know more.",
    checkDate: "Hi PS Wedding Films! We're getting married on [date] in [city]. Is this date free?",
    package:   "Hi! Please share your package details for our wedding on [date] in [city]. We have [number] events.",
    classic:   "Hi! We'd like details of the Classic package for our wedding on [date] in [city].",
    signature: "Hi! We'd like details of the Signature package for our wedding on [date] in [city].",
    royal:     "Hi! We'd like details of the Royal package for our wedding on [date] in [city].",
    preWedding:"Hi! We'd like to plan a pre-wedding shoot. Our wedding is on [date].",
    film:      "Hi! We loved your films. Our wedding is on [date] in [city]. Is this date free?",
    question:  "Hi! I have a question about your wedding coverage."
  },

  // The "Watch showreel" button plays this film (an id from the list below).
  showreel: "deniela-ankit",

  // Films. They play from Google Drive, so each file must stay shared as
  // "Anyone with the link can view".
  //   id     = a short name of your own (used for the home page list below)
  //   drive  = the long id in the Drive link: drive.google.com/file/d/THIS_PART/view
  //   mp4    = optional. Put a small web copy in the videos folder (see README)
  //            and write "videos/name.mp4" here: it then starts instantly, without Drive.
  //   type   = "wedding", "prewedding" or "reel" (used by the buttons on the Films page)
  //   vertical: true for 9:16 reels
  //   len    = running time shown on the card
  //   poster = a still from the film, in the images folder
  //   pos    = which part of the poster to keep when a card is cropped
  // The Films page shows them all, in this order.
  films: [
    { id: "deniela-ankit", drive: "1vDMN_v_clfO6lgv7WmcTgTIRRnutyoqT", couple: "Deniela & Ankit", place: "", kind: "Wedding teaser", type: "wedding", len: "1:57", poster: "images/film-deniela-ankit.webp", pos: "50% 40%" },
    { id: "diljeet-gurpreet", drive: "1-re8SJ89cNm_TEokVrZvgYUVcvFyasTO", couple: "Diljeet & Gurpreet", place: "", kind: "Pre-wedding film", type: "prewedding", len: "3:18", poster: "images/film-diljeet-gurpreet.webp", pos: "50% 35%" },
    { id: "pw02", drive: "1anbZOGnHVEWtLpcjb7wiozz6wRs8wVIA", couple: "Under the old arches", place: "", kind: "Pre-wedding film", type: "prewedding", len: "2:00", poster: "images/film-pw02.webp", pos: "40% 60%" },
    { id: "nikhil-neha", drive: "1442yuYJexj_xomvNGLJ_c-GQL84babLR", couple: "Nikhil & Neha", place: "Bhilai", kind: "Wedding teaser", type: "wedding", len: "1:33", poster: "images/film-nikhil-neha.webp", pos: "45% 50%" },
    { id: "pw01", drive: "1lfIAnzTkF4iU1bBEdVVMtqg_JPgusz6F", couple: "A picnic for two", place: "", kind: "Pre-wedding film", type: "prewedding", len: "1:58", poster: "images/film-pw01.webp", pos: "50% 55%" },
    { id: "rounak-roma", drive: "1GgaRJeLcNrkq0AGLQCc9NEEL2eRcs8gw", couple: "Rounak & Roma", place: "", kind: "Wedding teaser", type: "wedding", len: "5:31", poster: "images/film-rounak-roma.webp", pos: "70% 50%" },
    { id: "reel-04", drive: "1psR1XJGq9vqNjmUwBuxFKoSQDU5ovcaZ", couple: "Hand in hand", place: "", kind: "Reel", type: "reel", vertical: true, len: "0:53", poster: "images/film-reel-04.webp" },
    { id: "sabki-baaratein", drive: "1F15QSXiyENd-F0oy3Sz3XXuj1OSL0QMM", couple: "Sabki Baaratein Aayi", place: "", kind: "Reel", type: "reel", len: "0:19", poster: "images/film-sabki-baaratein.webp", pos: "50% 60%" },
    { id: "manpreet-harpreet", drive: "14xXUsXkY9EUeBRaRVtv0n9PZFFfm5u7g", couple: "Manpreet & Harpreet", place: "Punjabi wedding", kind: "Reel", type: "reel", len: "0:23", poster: "images/film-manpreet-harpreet.webp", pos: "50% 40%" },
    { id: "reel-02", drive: "147ESGpqM6oZHeOkusRmQMRYLk7qWKxcr", couple: "The bride's entry", place: "", kind: "Reel", type: "reel", vertical: true, len: "0:35", poster: "images/film-reel-02.webp" },
    { id: "gaurav-swati", drive: "1-_VmJvt1x5edGP3nNi48Ww9EekNIUKIx", couple: "Gaurav & Swati", place: "", kind: "Pre-wedding film", type: "prewedding", len: "", poster: "images/pw-gaurav-swati.webp", pos: "50% 50%" },
    { id: "vishal-palak", drive: "19g7sG9UzF-m4_7VR9nVUyKaRuno2hlt7", couple: "Vishal & Palak", place: "", kind: "Pre-wedding film", type: "prewedding", len: "", poster: "images/pw-vishal-palak.webp", pos: "50% 50%" },
    { id: "reel-03", drive: "1KGTE_-17S-LjuU7wuzth38pHeFnb8YQg", couple: "The varmala", place: "", kind: "Reel", type: "reel", vertical: true, len: "1:00", poster: "images/film-reel-03.webp" },
    { id: "yuvnika-dishant", drive: "1apI4fcgDbx7iFSnPQaAs0RLOqkxDAKn2", couple: "Yuvnika & Dishant", place: "", kind: "Pre-wedding teaser", type: "prewedding", len: "", poster: "images/pw-yuvnika-dishant.webp", pos: "50% 50%" },
    { id: "payal", drive: "1JHCJeLa-L4soOaD6fdEP-VyctAAAuyPg", couple: "Payal's wedding", place: "", kind: "Highlight film", type: "wedding", len: "2:42", poster: "images/film-payal.webp", pos: "50% 50%" },
    { id: "lipdub", drive: "1mJgRaq4ELVRBsNHNHCpN4NozjcE6G_Tq", couple: "The family lip dub", place: "", kind: "Lip dub", type: "wedding", len: "2:21", poster: "images/film-lipdub.webp", pos: "50% 45%" }
  ],

  // The films on the home page (up to six), by id. The first one is shown first.
  // Leave it empty [] to show the first six films above.
  homeFilms: ["deniela-ankit", "diljeet-gurpreet", "pw02", "nikhil-neha", "pw01", "manpreet-harpreet"],


  // Reviews. Each one shows on the site only when its couple has said yes:
  // after the couple OKs their words, change ok: false to ok: true.
  // photo = a picture of that same couple from the images folder.
  // Until at least one review has ok: true, the reviews section shows
  // "Couples who trusted us": real photos of the couples, linking to their films.
  showRating: false,                 // turn on once the rating above is your real Google rating
  reviews: [
    { names: "Deniela & Ankit", stars: 5, photo: "images/film-deniela-ankit-sm.webp", ok: false,
      text: "We are so happy with the work of PS Wedding Films. They captured our wedding moments so beautifully. Every picture has a different emotion, and looking at them takes us back to our special day. Really thankful to the entire team!" },
    { names: "Diljeet & Gurpreet", stars: 5, photo: "images/film-diljeet-gurpreet-sm.webp", ok: false,
      text: "The best part was how naturally they captured everything. We didn't even realise when some of the best moments were being photographed. The candid pictures are our favourites. Thank you for making our memories so special!" },
    { names: "Nikhil & Neha", place: "Bhilai", stars: 5, photo: "images/film-nikhil-neha-sm.webp", ok: false,
      text: "Very professional team with a creative approach. From coordination to photography, everything was handled smoothly. They paid attention to details and delivered beautiful pictures. Happy with the overall experience." },
    { names: "Manpreet & Harpreet", stars: 5, photo: "images/film-manpreet-harpreet-sm.webp", ok: false,
      text: "Our entire family loved the photographs! They captured not just the bride and groom but also beautiful moments with our relatives and friends. These pictures will always be special to us. Great work by PS Wedding Films." },
    { names: "Gaurav & Swati", stars: 5, photo: "images/pw-gaurav-swati-sm.webp", ok: false,
      text: "Beautiful photography and a very supportive team. They made the entire experience comfortable and enjoyable. Loved the final pictures. Highly recommended!" },
    { names: "Vishal & Palak", stars: 5, photo: "images/pw-vishal-palak-sm.webp", ok: false,
      text: "As a bride, I was initially nervous about posing, but the photographers made me feel so comfortable. They guided me patiently and captured some really beautiful portraits. I absolutely love how everything turned out!" },
    { names: "Yuvnika & Dishant", stars: 5, photo: "images/pw-yuvnika-dishant-sm.webp", ok: false,
      text: "Our wedding was a busy day, but the photography team managed everything really well. They were cooperative and knew how to capture the important moments without disturbing the celebrations. Very happy with their work." },
    { names: "Payal", stars: 5, photo: "images/film-payal-sm.webp", ok: false,
      text: "Loved their photography style! The compositions, colours, candid moments, and overall presentation were impressive. You can see the effort and creativity behind every photograph. Would happily recommend them." }
  ]
};

/* ===================================================================== */

document.documentElement.classList.add("js");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = (msg) => "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(msg);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
const starIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg>';
const stars = (n = 5) => `<span class="stars" role="img" aria-label="${n} out of 5 stars">${starIcon.repeat(Math.max(0, Math.min(5, n)))}</span>`;

function fillText() {
  $$("[data-text]").forEach((el) => { const v = SITE.text[el.dataset.text]; if (v) el.textContent = v; });
  $$("[data-link]").forEach((el) => {
    const v = SITE.links[el.dataset.link];
    if (v) el.href = v;
    else if (el.getAttribute("href") === "#") (el.closest("[data-link-wrap]") || el).remove();
  });
  $$("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
}

function wireWhatsApp() {
  $$("[data-wa]").forEach((el) => {
    el.href = waLink(SITE.messages[el.dataset.wa] || SITE.messages.topbar);
    el.target = "_blank";
    el.rel = "noopener";
  });
}

/* ---------- Films ---------- */
function filmCard(f, big, n) {
  const poster = f.poster || "";
  const small = big ? poster : poster.replace(/\.webp$/, "-sm.webp");
  const delay = big ? "" : ' style="--d:' + (n * 0.08).toFixed(2) + 's"';
  const img = f.vertical
    ? `<img class="film__bg" src="${esc(poster)}" alt="" loading="lazy"><img class="film__img film__img--tall" src="${esc(poster)}" alt="" loading="lazy">`
    : `<img class="film__img" src="${esc(f.vertical ? poster : (SMALL_OK.has(small) ? small : poster))}" alt="" loading="lazy"${f.pos ? ` style="object-position:${esc(f.pos)}"` : ""}>`;
  return `
  <article id="film-${esc(f.id)}" class="film${f.vertical ? " film--reel" : ""}${big ? " film--feature reveal-img" : " reveal"}" data-type="${esc(f.type || "")}"${delay}>
    <button class="film__btn" type="button" data-video="${esc(f.id)}" aria-label="Play ${esc(f.couple)}">
      ${img}
      <span class="film__play">${playIcon}</span>
      ${f.len ? `<span class="film__len">${esc(f.len)}</span>` : ""}
      <span class="film__info">
        <span class="film__kind">${esc(f.kind)}</span>
        <span class="film__title">${esc(f.couple)}</span>
        ${f.place ? `<span class="film__place">${esc(f.place)}</span>` : ""}
      </span>
    </button>
  </article>`;
}
// Posters that also come in a small "-sm" size (lighter for the grid).
const SMALL_OK = new Set((SITE.films || []).filter((f) => !f.vertical && /^images\/(film|pw)-/.test(f.poster || "")).map((f) => f.poster.replace(/\.webp$/, "-sm.webp")));

/* Home films: a stage with a playlist on computers and tablets, a smooth swipe row on phones. */
function buildFilmsHome(home) {
  const pick = (SITE.homeFilms || []).map((id) => SITE.films.find((f) => f.id === id)).filter(Boolean);
  const list = (pick.length ? pick : SITE.films).slice(0, 6);
  if (!list.length) return;
  const total = SITE.films.length;
  const meta = (f) => [f.kind, f.len].filter(Boolean).join(" · ");
  const thumb = (f) => f.vertical ? f.poster : (SMALL_OK.has(f.poster.replace(/\.webp$/, "-sm.webp")) ? f.poster.replace(/\.webp$/, "-sm.webp") : f.poster);
  const pos = (f) => f.pos ? ` style="object-position:${esc(f.pos)}"` : "";
  const first = list[0];

  // Computers and tablets: one big film and a list to pick from
  const stage = `
    <div class="fstage">
      <button class="fstage__btn" type="button" data-video="${esc(first.id)}" aria-label="Play ${esc(first.couple)}">
        ${list.map((f, i) => `<img class="fstage__img${i === 0 ? " is-on" : ""}" data-i="${i}" src="${esc(f.poster)}" alt="" ${i ? 'loading="lazy"' : ""}${pos(f)}>`).join("")}
        <span class="fstage__shade"></span>
        <span class="fstage__play">${playIcon}</span>
        <span class="fstage__info">
          <span class="film__kind" data-k>${esc(meta(first))}</span>
          <span class="fstage__title" data-t>${esc(first.couple)}</span>
        </span>
      </button>
    </div>
    <ol class="flist" aria-label="Films">
      ${list.map((f, i) => `
      <li><button class="flist__item${i === 0 ? " is-on" : ""}" type="button" data-video="${esc(f.id)}" data-i="${i}">
        <span class="flist__thumb"><img src="${esc(thumb(f))}" alt="" loading="lazy"${pos(f)}>${f.len ? `<span class="flist__len">${esc(f.len)}</span>` : ""}</span>
        <span class="flist__text"><span class="flist__kind">${esc(f.kind)}</span><span class="flist__title">${esc(f.couple)}</span></span>
        <span class="flist__go" aria-hidden="true">${playIcon}</span>
      </button></li>`).join("")}
      <li><a class="flist__all" href="films.html">See all ${total} films <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#arrow"/></svg></a></li>
    </ol>`;

  // Phones: swipe row, one film per swipe, with a progress line
  const row = `
    <div class="frow" tabindex="0" aria-label="Films, swipe to see more">
      ${list.map((f, i) => `
      <article class="fcard${i === 0 ? " is-active" : ""}${f.vertical ? " film--reel" : ""}">
        <button class="fcard__btn" type="button" data-video="${esc(f.id)}" aria-label="Play ${esc(f.couple)}">
          <span class="fcard__media">
            ${f.vertical ? `<img class="film__bg" src="${esc(f.poster)}" alt="" loading="lazy">` : ""}
            <img class="fcard__img${f.vertical ? " film__img--tall" : ""}" src="${esc(f.vertical ? f.poster : thumb(f))}" alt="" ${i > 1 ? 'loading="lazy"' : ""}${f.vertical ? "" : pos(f)}>
            <span class="fcard__play">${playIcon}</span>
            ${f.len ? `<span class="film__len">${esc(f.len)}</span>` : ""}
          </span>
          <span class="fcard__info">
            <span class="film__kind">${esc(f.kind)}</span>
            <span class="fcard__title">${esc(f.couple)}</span>
          </span>
        </button>
      </article>`).join("")}
      <a class="fcard fcard--all" href="films.html">
        <span class="fcard__media">
          <span class="fcard__stack">${list.slice(1, 4).map((f) => `<img src="${esc(thumb(f))}" alt="" loading="lazy">`).join("")}</span>
          <span class="fcard__arrow"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#arrow"/></svg></span>
        </span>
        <span class="fcard__info"><span class="film__kind">Films page</span><span class="fcard__title">See all ${total} films</span></span>
      </a>
    </div>
    <div class="fbar" aria-hidden="true"><span class="fbar__count"><b>01</b> / ${String(list.length).padStart(2, "0")}</span><span class="fbar__track"><span class="fbar__fill"></span></span></div>`;

  home.innerHTML = `<div class="fshow">${stage}</div>${row}`;

  // Stage: pointing at a film in the list shows it big; a click plays it
  const sBtn = $(".fstage__btn", home), sKind = $("[data-k]", home), sTitle = $("[data-t]", home);
  const setStage = (i) => {
    const f = list[i];
    $$(".fstage__img", home).forEach((im) => im.classList.toggle("is-on", +im.dataset.i === i));
    $$(".flist__item", home).forEach((b) => b.classList.toggle("is-on", +b.dataset.i === i));
    sBtn.dataset.video = f.id;
    sBtn.setAttribute("aria-label", "Play " + f.couple);
    sKind.textContent = meta(f);
    sTitle.textContent = f.couple;
  };
  $$(".flist__item", home).forEach((b) => {
    const go = () => setStage(+b.dataset.i);
    b.addEventListener("mouseenter", go);
    b.addEventListener("focus", go);
  });

  // Row: mark the film in view, move the progress line
  const rowEl = $(".frow", home), cards = $$(".fcard", rowEl), fill = $(".fbar__fill", home), count = $(".fbar__count b", home);
  const n = list.length;
  let ticking = false;
  const update = () => {
    ticking = false;
    const step = cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : rowEl.clientWidth;
    const at = Math.max(0, Math.min(cards.length - 1, Math.round(rowEl.scrollLeft / step)));
    cards.forEach((c, i) => c.classList.toggle("is-active", i === at));
    const shown = Math.min(at + 1, n);
    count.textContent = String(shown).padStart(2, "0");
    const max = rowEl.scrollWidth - rowEl.clientWidth;
    fill.style.transform = `scaleX(${max > 0 ? Math.max(1 / (n + 1), rowEl.scrollLeft / max) : 1})`;
  };
  rowEl.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  rowEl.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const step = cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : rowEl.clientWidth;
    rowEl.scrollBy({ left: e.key === "ArrowRight" ? step : -step, behavior: reduceMotion ? "auto" : "smooth" });
  });
  update();
}

function buildFilms() {
  const home = $("#films-home");
  if (home) buildFilmsHome(home);
  const all = $("#films-all");
  if (all) {
    all.innerHTML = SITE.films.map((f, n) => filmCard(f, n === 0, n)).join("");
    if (/^#film-/.test(location.hash)) {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) { target.classList.add("is-in"); requestAnimationFrame(() => target.scrollIntoView({ block: "start" })); }
    }
    const chips = $("#film-chips");
    if (chips) {
      $$("[data-count]", chips).forEach((s) => {
        const t = s.dataset.count;
        s.textContent = t === "all" ? SITE.films.length : SITE.films.filter((f) => f.type === t).length;
      });
      chips.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-filter]");
        if (!b) return;
        $$("button", chips).forEach((x) => x.setAttribute("aria-pressed", x === b));
        const t = b.dataset.filter;
        $$(".film", all).forEach((card) => {
          card.hidden = !(t === "all" || card.dataset.type === t);
          card.classList.toggle("film--feature", false);
          card.classList.add("is-in");
        });
        const firstShown = $$(".film", all).find((c) => !c.hidden);
        if (firstShown) firstShown.classList.add("film--feature");
      });
    }
  }
}

/* ---------- Reviews ---------- */
function avatar(r) {
  if (r.photo) return `<span class="who__av"><img src="${esc(r.photo)}" alt="" loading="lazy"></span>`;
  const initials = String(r.names).split(/\s*&\s*|\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("");
  return `<span class="who__av" aria-hidden="true">${esc(initials.toUpperCase())}</span>`;
}
function who(r) {
  const meta = [r.place, r.when].filter(Boolean).join(" · ");
  return `<figcaption class="who">${avatar(r)}<span><b>${esc(r.names)}</b>${meta ? `<span>${esc(meta)}</span>` : ""}</span></figcaption>`;
}
function reviewCard(r) {
  return `<figure class="rv-card">${stars(r.stars)}<blockquote>${esc(r.text)}</blockquote>${who(r)}</figure>`;
}
function coupleCard(f) {
  const img = f.poster.replace(/\.webp$/, "-sm.webp");
  const meta = [f.kind, f.place].filter(Boolean).join(" · ");
  const alt = `${f.couple}, ${f.kind.toLowerCase()} by PS Wedding Films${f.place ? ", " + f.place : ""}`;
  return `<a class="cp-card" href="films.html#film-${esc(f.id)}" aria-label="${esc(f.couple)}, watch the ${esc(f.kind.toLowerCase())}"><span class="cp-card__img"><img src="${esc(img)}" alt="${esc(alt)}" loading="lazy"></span><span class="cp-card__txt"><b>${esc(f.couple)}</b><span>${esc(meta)}</span></span></a>`;
}
function buildReviews() {
  $$("[data-sample-note]").forEach((n) => { n.hidden = true; });
  const shown = SITE.reviews.filter((r) => r.ok);
  if (!SITE.showRating || !shown.length) {
    $$(".rv-score").forEach((n) => { n.hidden = true; });
    $$(".rv").forEach((n) => n.classList.add("rv--solo"));
  }
  const feature = $("#rv-feature");
  const rail = $("#rv-rail");
  const grid = $("#rv-grid");

  if (!shown.length) {
    // No approved reviews yet: show the real couples instead, never made-up words.
    const couples = SITE.films.filter((f) => f.poster && f.id !== "lipdub" && /&|'s wedding/.test(f.couple));
    if (feature) {
      const box = feature.closest(".rv"), sec = feature.closest("section");
      if (box) box.hidden = true;
      if (sec && !sec.querySelector("#rv-rail")) sec.hidden = true;
    }
    $$(".rv-nav .text-link").forEach((a) => { if (/reviews/i.test(a.textContent)) a.firstChild.textContent = "See all couples "; });
    if (rail) { rail.innerHTML = couples.map(coupleCard).join(""); rail.classList.add("rv-rail--couples"); }
    if (grid) {
      grid.innerHTML = couples.map(coupleCard).join("");
      grid.classList.add("rv-grid--couples");
      const t = $("#rv-grid-title"); if (t) t.textContent = "Couples who trusted us.";
    }
  } else {
    const [first, ...rest] = shown;
    if (feature && first) {
      feature.innerHTML = `
        ${first.photo ? `<div class="rv-feature__media"><img src="${esc(first.photo)}" alt="${esc(first.names)}" loading="lazy"></div>` : ""}
        <figure class="rv-feature__body">${stars(first.stars)}<blockquote>${esc(first.text)}</blockquote>${who({ ...first, photo: "" })}</figure>`;
      if (!first.photo) feature.style.gridTemplateColumns = "1fr";
    }
    if (rail) rail.innerHTML = rest.map(reviewCard).join("");
    if (grid) grid.innerHTML = shown.map(reviewCard).join("");
  }

  if (rail) {
    const prev = $("#rv-prev"), next = $("#rv-next");
    const step = () => (rail.firstElementChild ? rail.firstElementChild.getBoundingClientRect().width + 20 : 300);
    const sync = () => {
      if (!prev) return;
      prev.disabled = rail.scrollLeft < 8;
      next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8;
    };
    prev?.addEventListener("click", () => rail.scrollBy({ left: -step(), behavior: reduceMotion ? "auto" : "smooth" }));
    next?.addEventListener("click", () => rail.scrollBy({ left: step(), behavior: reduceMotion ? "auto" : "smooth" }));
    rail.addEventListener("scroll", () => requestAnimationFrame(sync), { passive: true });
    window.addEventListener("resize", sync);
    sync();
  }
}

/* ---------- Home hero: crossfading stills ---------- */
function setupHero() {
  const imgs = $$(".hero__slides img");
  const dots = $("#heroDots"), mdots = $("#heroMdots"), cap = $("#heroCaption"), num = $("#heroNum");
  if (imgs.length < 2) return;
  let i = 0, timer;
  if (dots) imgs.forEach((_, n) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Show picture " + (n + 1));
    b.addEventListener("click", () => { show(n); restart(); });
    dots.appendChild(b);
  });
  if (mdots) imgs.forEach(() => mdots.appendChild(document.createElement("span")));
  const show = (n) => {
    imgs[i].classList.remove("is-on");
    dots?.children[i].classList.remove("is-on");
    mdots?.children[i].classList.remove("is-on");
    i = n;
    imgs[i].classList.add("is-on");
    if (dots) { void dots.children[i].offsetWidth; dots.children[i].classList.add("is-on"); }
    mdots?.children[i].classList.add("is-on");
    if (cap) cap.textContent = imgs[i].dataset.caption || "";
    if (num) num.textContent = String(i + 1).padStart(2, "0");
  };
  const restart = () => { clearInterval(timer); if (!reduceMotion) timer = setInterval(() => show((i + 1) % imgs.length), 6000); };
  show(0);
  restart();
  document.addEventListener("visibilitychange", () => (document.hidden ? clearInterval(timer) : restart()));

  // swipe on phones
  let x0 = null;
  const hero = $(".hero");
  hero.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 60) { show((i + (dx < 0 ? 1 : -1) + imgs.length) % imgs.length); restart(); }
    x0 = null;
  });
}

/* ---------- Top bar and menu ---------- */
function setupTopbar() {
  const bar = $("#topbar"), float = $("#waFloat"), hero = $(".hero, .page-hero"), footer = $(".footer");
  let lastY = window.scrollY, ticking = false;
  const update = () => {
    const y = window.scrollY;
    bar.classList.toggle("is-solid", y > 40 || !hero);
    if (!bar.classList.contains("menu-open")) bar.classList.toggle("is-hidden", y > lastY && y > 480);
    if (float) {
      float.classList.toggle("is-on", y > (hero ? hero.offsetHeight * 0.6 : 200));
      // step aside near the footer and the forms, which have their own button
      const nearEnd = footer && footer.getBoundingClientRect().top < window.innerHeight - 40;
      const form = $(".form");
      const formVisible = form && (() => { const r = form.getBoundingClientRect(); return r.top < window.innerHeight && r.bottom > 0; })();
      float.classList.toggle("is-off", Boolean(nearEnd || formVisible));
    }
    lastY = y;
    ticking = false;
  };
  update();
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });

  const burger = $("#burger"), menu = $("#menu");
  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    bar.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("lock", open);
  };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); burger.focus(); } });
  window.addEventListener("resize", () => { if (window.innerWidth > 960) setMenu(false); });
}

/* ---------- Scroll reveals and number count-up ---------- */
function setupReveal() {
  const items = $$(".reveal, .reveal-img");
  if (!("IntersectionObserver" in window) || reduceMotion) { items.forEach((el) => el.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("is-in");
    io.unobserve(en.target);
  }), { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
  items.forEach((el) => io.observe(el));

  const counters = $$(".count");
  const cio = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    cio.unobserve(en.target);
    const el = en.target, m = el.textContent.match(/^(\D*)(\d+)(.*)$/);
    if (!m) return;
    const end = +m[2], t0 = performance.now(), dur = 1600;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = m[1] + Math.round(end * e) + m[3];
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  counters.forEach((c) => cio.observe(c));
}

/* ---------- Film player: nothing loads until someone presses play ----------
   Plays a local MP4 (instant) when a film has one, otherwise the Google Drive player. */
function setupVideos() {
  const modal = $("#videoModal"), frame = $("#videoFrame");
  if (!modal) return;
  const box = $(".modal__box", modal), title = $("#videoTitle"), kind = $("#videoKind");
  const list = SITE.films || [];
  let at = -1, lastFocus, pushed = false, startY = null;

  const show = (i) => {
    at = (i + list.length) % list.length;
    const f = list[at];
    title.textContent = f.couple;
    kind.textContent = [f.kind, f.len].filter(Boolean).join(" · ");
    box.classList.toggle("is-tall", !!f.vertical);
    frame.classList.add("is-loading");
    if (f.mp4) {
      frame.innerHTML = `<video src="${esc(f.mp4)}" poster="${esc(f.poster || "")}" controls autoplay playsinline preload="auto"></video><span class="spin" aria-hidden="true"></span>`;
      const v = $("video", frame);
      v.addEventListener("loadeddata", () => frame.classList.remove("is-loading"), { once: true });
      v.play?.().catch(() => {});
    } else {
      frame.innerHTML = `<img class="modal__poster" src="${esc(f.poster || "")}" alt=""><span class="spin" aria-hidden="true"></span>` +
        `<iframe src="https://drive.google.com/file/d/${encodeURIComponent(f.drive)}/preview" title="${esc(f.couple)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="eager"></iframe>`;
      const fr = $("iframe", frame);
      fr.addEventListener("load", () => setTimeout(() => frame.classList.remove("is-loading"), 350), { once: true });
    }
  };

  const open = (id) => {
    if (id === "showreel") id = SITE.showreel;
    let i = list.findIndex((f) => f.id === id);
    if (i < 0) i = 0;
    if (!list.length) return;
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("lock");
    show(i);
    if (!pushed) { history.pushState({ film: true }, ""); pushed = true; }
    $(".modal__close", modal).focus();
  };
  const shut = () => {
    frame.innerHTML = "";
    modal.hidden = true;
    document.body.classList.remove("lock");
    box.style.transform = "";
    lastFocus?.focus();
  };
  // Closing goes through history so the phone's back button closes the film, not the page.
  const close = () => { if (pushed) history.back(); else shut(); };
  window.addEventListener("popstate", () => { if (pushed) { pushed = false; shut(); } });

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-video]");
    if (b) { e.preventDefault(); open(b.dataset.video); }
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest(".modal__close")) close();
    else if (e.target.closest(".modal__prev")) show(at - 1);
    else if (e.target.closest(".modal__next")) show(at + 1);
  });
  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight" && !e.target.closest("video")) show(at + 1);
    else if (e.key === "ArrowLeft" && !e.target.closest("video")) show(at - 1);
    else if (e.key === "Tab") {
      const f = $$("button, a[href], video", modal).filter((x) => x.offsetParent);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  // Swipe down on the title bar or the dark area to close (phones).
  modal.addEventListener("touchstart", (e) => {
    startY = e.target.closest(".modal__frame") ? null : e.touches[0].clientY;
  }, { passive: true });
  modal.addEventListener("touchmove", (e) => {
    if (startY === null) return;
    const dy = Math.max(0, e.touches[0].clientY - startY);
    box.style.transform = `translateY(${dy}px)`;
  }, { passive: true });
  modal.addEventListener("touchend", (e) => {
    if (startY === null) return;
    const dy = e.changedTouches[0].clientY - startY;
    startY = null;
    box.style.transform = "";
    if (dy > 90) close();
  });
}

/* ---------- Photo viewer (works on every [data-gallery] block) and photo filters ---------- */
function setupGallery() {
  const box = $("#lightbox");
  if (!box) return;
  const img = $("img", box), cap = $("figcaption", box), count = $(".lightbox__count", box);
  let list = [], at = 0, lastFocus;
  const show = (n) => {
    at = (n + list.length) % list.length;
    const src = $("img", list[at]);
    img.src = src.dataset.full || src.currentSrc || src.src;
    img.alt = src.alt;
    cap.textContent = src.alt;
    count.textContent = (at + 1) + " / " + list.length;
  };
  const close = () => { box.hidden = true; document.body.classList.remove("lock"); (list[at] || lastFocus)?.focus(); };
  const openFrom = (fig) => {
    const gallery = fig.closest("[data-gallery]");
    list = $$("figure", gallery).filter((f) => !f.hidden);
    lastFocus = fig;
    show(list.indexOf(fig));
    box.hidden = false;
    document.body.classList.add("lock");
    $(".lightbox__close", box).focus();
  };
  $$("[data-gallery] figure").forEach((fig) => {
    fig.tabIndex = 0;
    fig.setAttribute("role", "button");
    fig.setAttribute("aria-label", "Open photo: " + ($("img", fig)?.alt || ""));
    fig.addEventListener("click", () => openFrom(fig));
    fig.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openFrom(fig); } });
  });
  $(".lightbox__prev", box).addEventListener("click", (e) => { e.stopPropagation(); show(at - 1); });
  $(".lightbox__next", box).addEventListener("click", (e) => { e.stopPropagation(); show(at + 1); });
  box.addEventListener("click", (e) => { if (e.target === box || e.target.closest(".lightbox__close")) close(); });
  document.addEventListener("keydown", (e) => {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });
  let x0 = null;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  // Photo filters (Photos page)
  const chips = $("#photo-chips"), wall = $("#photo-wall");
  if (chips && wall) {
    const figs = $$("figure", wall);
    $$("[data-count]", chips).forEach((s) => {
      const c = s.dataset.count;
      s.textContent = c === "all" ? figs.length : figs.filter((f) => f.dataset.cat === c).length;
    });
    const apply = (c) => {
      $$("button", chips).forEach((x) => x.setAttribute("aria-pressed", x.dataset.filter === c));
      figs.forEach((f) => { f.hidden = !(c === "all" || f.dataset.cat === c); });
    };
    chips.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-filter]");
      if (!b) return;
      apply(b.dataset.filter);
      if (history.replaceState) history.replaceState(null, "", b.dataset.filter === "all" ? location.pathname : "#" + b.dataset.filter);
    });
    const start = location.hash.slice(1);
    if (start && $(`button[data-filter="${CSS.escape(start)}"]`, chips)) apply(start);
  }
}

/* ---------- Forms: build a WhatsApp message from what the couple typed ---------- */
function setupForms() {
  $$("form[data-wa-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const v = (k) => (d.get(k) || "").toString().trim();
      let when = "[date]";
      if (v("date")) {
        const dt = new Date(v("date") + "T00:00:00");
        when = isNaN(dt) ? v("date") : dt.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
      }
      const lines = [
        "Hi PS Wedding Films!" + (v("name") ? " I'm " + v("name") + "." : ""),
        "We're getting married on " + when + " in " + (v("city") || "[city]") + "."
      ];
      if (v("events")) lines.push("We have " + v("events") + " event" + (v("events") === "1" ? "" : "s") + ".");
      if (v("want")) lines.push("We'd love " + v("want") + ".");
      if (v("note")) lines.push(v("note"));
      lines.push("Is our date free?");
      window.open(waLink(lines.join(" ")), "_blank", "noopener");
    });
  });
}

fillText();
wireWhatsApp();
buildFilms();
buildReviews();
setupHero();
setupTopbar();
setupVideos();
setupGallery();
setupForms();
setupReveal();
