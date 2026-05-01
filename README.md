# Cuts by Tony — Demo Site

Static modular site for **Tony Anchondo**, master barber currently working out of
Fade Central in Oklahoma City. Plain HTML + Tailwind (CDN) + a small custom CSS
file for things Tailwind can't do.

> **Branding note:** The site is Tony's personal brand ("Cuts by Tony"). Fade Central
> is treated as his current shop / location of operation, mentioned prominently
> wherever the location naturally appears (header tagline, footer, contact page).
> If Tony ever moves shops, only the location references need updating — the
> brand stays his.

## Structure

```
cuts-by-tony/
├── index.html       Home — hero, services preview, testimonial, about, gallery preview
├── services.html    Full menu w/ image-card layout (Cut $30, Cut+Beard $40, etc.)
├── gallery.html     Portfolio — 12 cuts with filter chips + lightbox viewer
├── about.html       Tony's story
├── book.html        Squire booking links + testimonial above CTA
├── contact.html     Address (Fade Central), hours, embedded map
├── css/
│   └── custom.css   Fonts, grain, marquee, buttons, gallery, lightbox, mobile overrides
├── js/
│   ├── main.js      Mobile nav toggle + active link highlighting
│   └── gallery.js   Filter chips + lightbox (touch swipe + keyboard nav)
└── partials/
    ├── header.html  Reference snippet (already inlined in each page)
    └── footer.html  Reference snippet (already inlined in each page)
```

## Running locally

No build step. Just serve the folder:

```bash
# Python
python3 -m http.server 8000

# Or Node
npx serve .
```

Then open `http://localhost:8000`.

> Tip: don't open `index.html` directly with `file://` — Tailwind CDN works,
> but the booking iframe (Squire) and map iframe behave better over http.

## Deploying

Drop the whole folder into:
- **Netlify** — drag-and-drop `cuts-by-tony/` into Netlify Drop
- **Vercel** — `vercel` from inside the folder
- **GitHub Pages** — push to `main` and enable Pages
- **Cloudflare Pages** — connect repo, no build command, output dir = `/`

Custom domain takes ~5 minutes to point afterward. Suggested domains:
`cutsbytony.com`, `tonycutsokc.com`, or whatever's clean and available.

## Booking integration

The booking page (`book.html`) embeds Tony's Squire booking page via iframe:
```
https://getsquire.com/booking/book/fade-central-albert/barber/tony-anchondo/services
```

If Squire ever blocks iframe embedding (some providers do via X-Frame-Options),
the page already has a "Open in new tab →" fallback link below the iframe.

## Going to production — the upgrade list

Things to swap in once Tony approves and we're moving from demo to real site:

1. **Real photos** — there are stock Unsplash photos in 3 places to swap with Tony's actual work:
   - **`services.html`** — 4 service-card backgrounds (search `images.unsplash.com`)
   - **`gallery.html`** — 12 portfolio photos (search `images.unsplash.com`, each tile has `data-full` for lightbox + `<img src>` for thumbnail)
   - **`index.html`** — 3 preview photos in the "Recent work" strip
   Replace each URL with Tony's own image URL, or use local paths like `img/cuts/fade-01.jpg` (just create an `img/` folder).
2. **Update testimonials with real reviews** — placeholder ones are on `index.html` (Marcus R.) and `book.html` (Devon J.). Swap with real client quotes when Tony has them — Squire/Google reviews are gold.
2. **Tony's Instagram handle** — currently a generic placeholder, swap in his real handle.
3. **Hours** — confirm the shop hours with Tony; current values are placeholders
   based on typical barbershop hours.
4. **Logo / wordmark** — currently a clean text wordmark. Could commission a
   monogram or shears/clippers icon lockup.
5. **Tailwind** — for production, swap CDN for a built `tailwind.css` file
   (one `npx tailwindcss` command, faster + no CDN dependency).
6. **Open Graph images** — add `og:image` for clean Instagram/text-message previews.
7. **Google Business Profile** — separate from the site, but the single biggest
   thing for "Tony" or "barber near me" Google searches. Tony can claim a
   profile under his name even if Fade Central has its own.

## Color palette

- `--ink` `#0a0a0a` — backgrounds, text on light
- `--paper` `#f4ede0` — primary text on dark
- `--cream` `#ebe2cf` — secondary text, card backgrounds
- `--blood` `#8b1e1e` — primary accent, buttons
- `--blood-glow` `#c0392b` — hover state, highlights, italic accents
- `--gold` `#b08a3e` — subtle warm accent (used in SVG)
- `--muted` `#6b665d` — meta text, timestamps

## Type

- **Display:** Bodoni Moda (serif, dramatic, italic for accents)
- **Body:** Inter (clean sans, weight 300/400)
- **Mono:** DM Mono (labels, eyebrows, all-caps text)
