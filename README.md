# Coast & Beyond — A Local Guide to Busan, Jeju & Regional Korea

An independent English-language editorial magazine about Korea beyond Seoul: three-day coastal itineraries, transit guides, fares and place notes. Static HTML, CSS and vanilla JS — no build step, no framework, no backend. Ready for GitHub Pages, Cloudflare Pages or any static host.

**Status: local preview only (pre-launch).** The site is deliberately **not indexed**: every HTML page carries `<meta name="robots" content="noindex, nofollow">` and `robots.txt` is `Disallow: /`. Nothing has been pushed to GitHub and no domain is attached.

---

## Structure

```
korea-beyond-seoul-edit/
├── index.html                     Homepage — coastal hero, route strip, filter tabs, article cards, Editor's pick, 3-day route band, Topic Explorer
├── about.html                     About + editorial policy summary + disclaimers
├── editorial-policy.html          Full editorial policy (sourcing, dates, independence, corrections, photo licensing)
├── contact.html                   Contact form (composes an email via mailto) + work-with-us
├── privacy.html                   Privacy policy incl. Google AdSense / cookies disclosure (#cookies)
├── terms.html                     Terms of use
├── 404.html                       Not-found page
├── articles/
│   ├── busan-3-day-first-timer-itinerary.html        (Itineraries, ~4,450 words)
│   └── jeju-island-without-car-vs-rental-car.html    (Getting Around, ~4,500 words)
├── assets/
│   ├── style.css                  Design system (sand white / slate-blue tide / deep-sea ink; Newsreader + DM Sans)
│   ├── main.js                    SITE_ARTICLES data → search, topic counts, latest list, auto related articles; filters, menu, TOC, share, contact form, Busan clock
│   └── favicon.svg
├── images/                        25 real, licensed photos (WebP, 1400–1800 px long edge) + SOURCES.md
├── ASSET_CREDITS.md               Full photo credit record (photographer, licence, source page, placement)
├── robots.txt                     Disallow: / (pre-launch)
├── ads.txt                        Placeholder — see "Launch checklist"
├── sitemap.xml                    Dormant until launch
└── README.md
```

## Run locally

```bash
cd sites/korea-beyond-seoul-edit
python3 -m http.server 8000
# open http://localhost:8000
```

No build step. Editing HTML/CSS/JS is enough.

---

## Pre-launch noindex setup (KEEP UNTIL DOMAIN IS ATTACHED)

1. **Every HTML page** (index, about, editorial-policy, contact, privacy, terms, 404 and both articles) has this tag right after the viewport meta:
   ```html
   <meta name="robots" content="noindex, nofollow">
   ```
2. **robots.txt** contains `User-agent: *` / `Disallow: /`.
3. **ads.txt** is a commented placeholder (no live ad serving).
4. **sitemap.xml** exists but is dormant; do not submit it to Search Console yet.
5. **Canonical / Open Graph / JSON-LD URLs** all point at the placeholder host `https://coastandbeyondedit.com` (marked with SITE_URL comments in each file's head). They are harmless while noindexed and make the launch switch a find-and-replace.
6. There is no `CNAME` file in this folder.

### Launch checklist — when the `.com` domain is connected

- [ ] Buy/attach the domain and configure HTTPS (GitHub Pages / Cloudflare Pages custom domain).
- [ ] **Remove `noindex`**: delete `<meta name="robots" content="noindex, nofollow">` from every HTML file (9 files: root × 7 + articles × 2). Quick check: `grep -rl 'noindex' --include='*.html' .` must return nothing.
- [ ] **Open robots.txt**: replace the `User-agent: * / Disallow: /` block with `User-agent: *` / `Allow: /`.
- [ ] **Set SITE_URL**: replace every `https://coastandbeyondedit.com` with the live domain in `canonical`, `og:url`, `og:image`, `twitter:image`, `<meta property="article:...">` and all JSON-LD blocks. `grep -rl 'coastandbeyondedit.com' .` lists every file.
- [ ] **AdSense**: paste the AdSense loader into `<head>` of each page; add `<meta name="google-adsense-account" content="ca-pub-…">`. Replace each `.ad-slot` placeholder span (home band + article rail) with the real `<ins class="adsbygoogle">` unit — or delete the placeholder. Add the publisher line to `ads.txt`.
- [ ] **Consent banner** (EEA/UK readers): add a CMP before enabling personalised ads — `privacy.html#cookies` already promises this.
- [ ] **Search Console**: verify the domain, submit `sitemap.xml`, request indexing for the homepage and both guides.
- [ ] **Analytics (optional)**: add GA4 `gtag.js` to `<head>` if wanted; update the "Analytics" section of `privacy.html`.
- [ ] **Contact email**: `hello@coastandbeyondedit.com` appears in `contact.html`, `about.html`, `editorial-policy.html`, `privacy.html`, `terms.html`, `main.js` (mailto compose) and JSON-LD. Create the mailbox or change the address everywhere.
- [ ] **OG image**: OG tags use the hero/cover WebP; for best link previews add a 1200×630 JPG and point `og:image` at it.
- [ ] **Verify before publishing**: re-check fares and hours (the guides are marked "checked December 2026").

---

## Publishing a new guide (how the automatic linking works)

1. Add `articles/<slug>.html` (copy head/header/footer from an existing article; keep `data-root="../"`, the noindex tag and the SITE_URL comment).
2. Add one entry to **`SITE_ARTICLES`** at the top of `assets/main.js`:
   ```js
   {
     slug: 'new-guide.html',
     category: 'itineraries',         // itineraries | transport | coast | culture
     categoryLabel: 'Itineraries',
     kicker: 'Short kicker',
     title: 'Full article title',
     shortTitle: 'Short title for lists',
     excerpt: 'One or two sentences for search and cards.',
     image: 'images/your-image.webp',
     imageAlt: 'Describe the photo',
     date: '2026-12-30T09:00:00+09:00',
     displayDate: '30 December 2026',
     readTime: '10 min read'
   }
   ```
3. Add a card to the homepage `#notesGrid` in `index.html` (with `data-category="…"`), and update hero/feature blocks if you want it there.
4. Add a row to `ASSET_CREDITS.md` for any new photo.

What updates **automatically** without touching older articles:
- The **"Keep reading" related grid** at the foot of every article (`data-related-auto`) — same-category first, then newest, excluding the current page, up to 3.
- **Search** results, topic counts (`data-topic-count`), Latest guides lists (`data-latest-list`) and guide count (`data-guide-count`).
- The homepage filter tabs work off `data-category` on `#notesGrid` cards; header/mobile menu links use `index.html?cat=<category>#notes`.

There is **no newsletter form** and **no comment section**.

---

## Design notes

- **Palette:** sand white `#F6F2E9`, paper `#FFFFFF`, dune `#EBE4D4`, deep-sea ink `#17242C`, tide blue `#2F5A70`, tide dark `#1F4254`, sea-glass `#6F8F8A`, dune gold `#B98A55` — a light coastal-editorial tone distinct from the warm porcelain/terracotta of site 2 and the dark travel site 1.
- **Type:** Newsreader (display serif + italics, optical sizing) with DM Sans (UI/body), Google Fonts with `display=swap` and system fallbacks.
- **Layout:** two-column hero with a landscape coastal frame and a ticket-style "In this issue" strip, a dashed 3-stop route strip, filterable 2-up article grid with inner-framed photos and index numerals, reversed Editor's pick, four-card route band, ad band, Topic Explorer; sticky article rail with TOC highlight, reserved ad slot and reading cards; dark-slate footer; mobile 390 px with slide-in menu and in-page TOC.
- **Performance:** WebP images 82–360 KB (25 files, ~4.7 MB), lazy loading below the fold, no JS libraries, inline SVG icons, CSS-only animations.
- **Accessibility:** skip link, focus-visible outlines, aria labels, `prefers-reduced-motion`, semantic landmarks, alt text on every image.
- **SEO / AdSense readiness:** unique titles/descriptions, canonical, Open Graph/Twitter cards, Article + BreadcrumbList + FAQPage + WebSite/Organization JSON-LD, clean ad-slot whitespace, privacy/cookies, terms, about, editorial policy, contact, 404, ads.txt, sitemap, robots.
- **Content guardrails:** every guide states that fares/hours were checked in December 2026 and must be reconfirmed; estimates are labelled; no sponsored claims.

## Photos

All 25 images are real photographs from Wikimedia Commons under CC0, CC BY, CC BY-SA or KOGL Type 1 (one Jeju provincial government bus photo). Each was downloaded at full resolution, resized to a 1400–1800 px long edge and converted to WebP. No AI-generated imagery, no watermarks, no unrelated stock photos, no close-up faces. Photographer, licence, source page and placement are recorded in [`ASSET_CREDITS.md`](ASSET_CREDITS.md) and [`images/SOURCES.md`](images/SOURCES.md); captions on every page carry the short credit.

## Tested

Automated verification (`scripts/site3_test.py`, Playwright/Chromium at 1280×900, 1024, 768, 390×844 and 320): **93/93 checks passed** — 9 HTML pages all carry `noindex`, unique titles, og:title/description/canonical on every indexable page, all internal links and anchors resolve, every `<img>` has alt + width + height, no site-2 leftovers, both articles ≥2,000 prose words with ≥5 inline photos, 4 and 5 tables, 6 and 7 FAQ items with FAQPage JSON-LD, sources blocks with official links; homepage category tabs, `?cat=` deep links and nav filter-in-place, Topic Explorer counts, latest list, search ("IDP"), related-articles auto-fill and images, TOC scroll, contact form validation, mobile menu, zero console/page errors, zero broken images, zero horizontal overflow at 320–1280 px, no CNAME. Preview captures: `downloads/site3-home-preview.png` (1280 full page) and `downloads/site3-article-preview.png` (1280×900).
