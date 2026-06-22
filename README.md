# Mafolex LLC — Artificial Turf Website

A premium, lead-generating multi-page website for **Mafolex LLC** (artificial turf installation), built with React, Vite, Tailwind CSS, React Router, and lucide-react.

- **Contact:** 770-560-1362 · 470-812-0497 · support@mafolex.com
- **Experts:** Nick & Magela
- **Palette:** Deep green `#1a4d2e`, white, gold/amber `#d4a017`

## Run it locally

> Node.js is installed at `C:\Program Files\nodejs` but may not be on your PATH.
> In PowerShell, prepend it for the session:
> `$env:Path = "C:\Program Files\nodejs;" + $env:Path`

```bash
npm install      # already done
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Pages

| Route            | Page                                            |
| ---------------- | ----------------------------------------------- |
| `/`              | Home (hero, before/after, ROI calc, FAQ, etc.)  |
| `/services`      | Services + 4-step process + trust badges        |
| `/gallery`       | Filterable masonry gallery, lightbox, before/after |
| `/products`      | 6 turf lines + comparison table                 |
| `/about`         | Story, team, stats, values, testimonials        |
| `/contact`       | Lead-capture form (validated) + contact info    |
| `/mafolex-leads` | **Hidden** Lead Tracker dashboard — **PIN 4108** |

## Lead tracking

- The contact form and the ROI calculator both write leads to **localStorage**
  (`mafolex_leads`). Submitted reviews are stored under `mafolex_reviews`.
- The dashboard at **`/mafolex-leads`** (PIN `4108`) shows all leads with summary
  stats, status dropdowns, status/property/service filters, search, CSV export,
  a "Mark New as Contacted" bulk action, and per-row Call / Email buttons.
- Three sample leads are pre-loaded on first visit so the dashboard isn't empty.

## Customizing content

Almost all copy and content lives in **`src/data/siteData.js`** — phone numbers,
email, services, FAQs, products, testimonials, gallery items, stats, and values.
Edit there to update the site without touching components.

### Add your real project photos (important)

The site is already wired to use **5 branded Mafolex photos**. It shows graceful
placeholders until you add the files, then switches to the real photos
automatically — no code changes needed. Just save your 5 images into
**`public/images/`** with these exact names:

| File                      | Used for                                  | Suggested photo (from the set you shared) |
| ------------------------- | ----------------------------------------- | ----------------------------------------- |
| `public/images/mafolex-1.jpg` | Home hero "after" + Residential service + gallery | Modern white mansion, daytime install     |
| `public/images/mafolex-2.jpg` | About story + gallery                      | Pool with blue lights at dusk             |
| `public/images/mafolex-3.jpg` | Athletic Courts service + gallery          | French/Mediterranean mansion driveway     |
| `public/images/mafolex-4.jpg` | Putting Greens service + gallery           | Evening pool, fire feature, outdoor kitchen |
| `public/images/mafolex-5.jpg` | Commercial service + gallery               | Aerial estate with pool & gazebo          |

Tip: keep them roughly landscape (e.g. ~1600×1066) and under ~500 KB each for
fast loading. Any standard `.jpg` works.

To use other photos elsewhere, point the relevant `image`/`img`/`before`/`after`
fields in `src/data/siteData.js` (and team photos in `src/pages/About.jsx`) to
your own `/images/your-file.jpg`.

To use a real logo, replace the `M` monogram tile in `src/components/Logo.jsx`
with an `<img>` and update `public/favicon.svg` as needed.

## Tech notes

- **Tailwind v4** via the `@tailwindcss/vite` plugin. Brand colors and the marquee
  animation are defined in `src/index.css` under `@theme`.
- Routing is client-side (`BrowserRouter`). For static hosting (Netlify/Vercel),
  add an SPA fallback so deep links like `/contact` resolve to `index.html`.
- Scroll fade-up animations use an `IntersectionObserver` (`src/components/Reveal.jsx`).
