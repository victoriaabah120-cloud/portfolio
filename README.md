# Victoria Abah — Portfolio

A personal portfolio for **Victoria Abah**, AI Engineer and Python Developer, built with
React, Vite, TypeScript and Tailwind CSS.

Live sections: Hero, About, Technical Skills, Featured Projects, Engineering Experience,
Professional Development, Education, Contact, Footer.

---

## 1. Quick start

```bash
npm install
npm run dev        # http://localhost:5173
```

Production build:

```bash
npm run build      # type-checks, then builds to dist/
npm run preview    # serve the production build locally on :4173
```

Requires Node 18 or newer (`.nvmrc` pins 20). No API keys, environment variables or paid
services are needed — the site is fully static.

---

## 2. Project structure

```
.
├── index.html                  # shell, fonts, meta/OG tags, JSON-LD Person schema
├── render.yaml                 # Render static-site blueprint (build + SPA rewrite)
├── public/
│   ├── _redirects              # same rewrite for Netlify/Cloudflare-style hosts
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── assets/
│       ├── profile.jpg|webp    # hero portrait  (replace me)
│       └── projects/           # real screenshots of the deployed apps
│           ├── pathsync.jpg|webp
│           └── vicora.jpg|webp
└── src/
    ├── main.tsx                # React entry
    ├── App.tsx                 # page composition
    ├── index.css               # design tokens, base styles, reveal + background utilities
    ├── data/content.ts         # ALL site copy, projects, skills, experience
    ├── hooks/
    │   ├── useReveal.ts        # one IntersectionObserver for scroll reveals
    │   ├── useActiveSection.ts # nav highlighting
    │   └── useScrolled.ts      # sticky header state
    └── components/
        ├── Nav.tsx             # sticky nav + accessible mobile panel
        ├── Hero.tsx            # headline, CTAs, portrait frame
        ├── About.tsx           # intro + "at a glance" card
        ├── Skills.tsx          # five skill categories
        ├── Projects.tsx        # featured project + two cards
        ├── ProjectVisual.tsx   # screenshot frame and terminal mock
        ├── Experience.tsx      # engineering experience + fellowship
        ├── Education.tsx       # secondary education and examinations
        ├── Contact.tsx         # LinkedIn, GitHub, email placeholder
        ├── Footer.tsx
        ├── Background.tsx      # fixed aurora + grid + grain layer
        ├── Reveal.tsx / SectionHeading.tsx / Icons.tsx
```

**All copy lives in `src/data/content.ts`.** Edit that file to change any text, project,
technology, link or status label without touching component code.

---

## 3. What to update before publishing

1. **Portrait** — `public/assets/profile.jpg` and `profile.webp`. These are square (1:1)
   with the circular framing, charcoal background and cyan glow already baked into the
   image, so the hero simply displays them. Replace both files with another 1:1 image and
   update the `portrait` object in `src/data/content.ts` if the alt text or dimensions
   change; no component edits are needed.
2. **Contact email** — `src/data/content.ts` → `site.email` is set to
   `victoriaabah120@gmail.com`. The Contact section and the footer both link to it with
   `mailto:`, so changing that one value updates every place the address appears.

Also worth checking:

- `index.html` → `link rel="canonical"`, the Open Graph URL and image, the JSON-LD `url`,
  `public/sitemap.xml` and `public/robots.txt` all use the live address
  `https://portfolio-bixw.onrender.com/`. Update them together if the domain changes.

---

## 4. Deploying to Render

### Option A — Blueprint (recommended)

1. Push this repository to GitHub.
2. In Render: **New → Blueprint**, select the repo. `render.yaml` is detected.
3. Render runs `npm ci && npm run build`, publishes `./dist`, and applies the rewrite.

### Option B — Manual static site

1. **New → Static Site**, connect the repo.
2. Build command: `npm ci && npm run build`
3. Publish directory: `dist`
4. **Redirects/Rewrites** → add: Source `/*`, Destination `/index.html`, Action `Rewrite`.

That rewrite is what keeps direct links working on a static host. Without it, any path
other than `/` returns a 404. `public/_redirects` provides the same rule for Netlify-style
hosts, and `render.yaml` already includes it.

The site needs no server, database or environment variables, so it stays on Render's free
static tier.

---

## 5. Accuracy of the content

Everything on the site was taken from the public repositories at
`github.com/victoriaabah120-cloud` and from the deployed applications. No project,
technology, achievement, statistic, certificate or employment position was invented.

| Project | Source repository | Live URL (verified reachable) |
| --- | --- | --- |
| PathSync | `PathSync` | https://pathsync-frontend-ddee.onrender.com |
| VICORA AI | `vic-chatbot` | https://vic-chatbot-frontend.onrender.com |
| CampusFlow Zenith | `campusflow-Zenith` | — (command-line app, no hosted demo) |

Notes on how claims were kept honest:

- **PathSync** — FastAPI + React/Vite/Tailwind + Supabase, AI coach, lesson generation,
  quizzes, course certification and the School Result Compiler are all present in the
  repository (`backend/app/routers/*`, `frontend/src/pages/*`).
- **VICORA AI** — its frontend is vanilla JavaScript (not React), and the site says so by
  listing JavaScript, not React. GitHub and Telegram plugins are implemented; Google
  Calendar and WhatsApp are labelled as planned rather than built.
- **CampusFlow Zenith** — a standard-library Python CLI with JSON persistence. It is
  labelled **Completed** with no live button, and the terminal panel shows real output
  from `python3 main.py`.
- **Engineering Experience** explicitly states it is project experience, not employment.
- **Professional Development** mentions the Learn2Earn NG fellowship and makes no
  certificate claims.
- **Education** records The Livingstone Academy, secondary school education completed in
  2026, with WAEC and NECO listed as examinations taken. No grades, awards or
  distinctions are claimed.
- Project screenshots are fresh captures of the two deployed applications, not mockups.

If any repository changes, update `src/data/content.ts` to match.

---

## 6. Design and engineering notes

- **Palette** — near-black navy (`#05080F`), white typography, cyan accent (`#22D3EE`)
  with a secondary blue. Defined in `tailwind.config.js` and `src/index.css`.
- **Typography** — Sora for display, Inter for body, JetBrains Mono for technical labels,
  loaded from Google Fonts with `preconnect` and `display=swap`.
- **Motion** — a single `IntersectionObserver` drives the one-off scroll reveals, and a
  scroll-driven zoom runs on top of it: every section eases from 94% up to full size as
  it enters, holds while it is on screen, then eases back to 94% as it leaves, with
  project cards doing the same at a much smaller amplitude (97.5%). The zoom is a CSS
  `animation-timeline: view()` animation, so the browser runs it off the main thread and
  it follows scroll speed and direction; `src/hooks/useScrollZoom.ts` is a JavaScript
  fallback that only runs where view timelines are unsupported. Everything is disabled
  under `prefers-reduced-motion: reduce`.
- **Accessibility** — semantic landmarks, one `h1`, skip link, visible focus rings,
  `aria-current` on the active nav item, labelled icon buttons, decorative SVGs marked
  `aria-hidden`, and a mobile menu that is removed from the tab order when closed.
  Audited with axe-core: **0 violations** at 1440px and 390px.
- **Responsiveness** — verified with no horizontal overflow at 320, 390, 834 and 1440px.
- **Performance** — no UI framework or icon library; only React. Icons are inline SVG.
  CSS is ~34 kB (7 kB gzipped), JS ~193 kB (59 kB gzipped). Images are WebP with JPEG
  fallbacks and below-the-fold screenshots are lazy-loaded.

---

## 7. What was verified before delivery

- `npm run build` completes with no TypeScript errors and no build warnings.
- Production build served with `vite preview` and driven in a headless browser at
  320, 390, 834 and 1440px.
- Every navigation link, hero button, project button and footer link resolves; no empty
  `href`s; all external links carry `rel="noreferrer noopener"`.
- Section anchors scroll to the correct section with the sticky header accounted for.
- The mobile menu opens, closes, locks scroll and returns focus flow correctly.
- No console errors, no failed network requests.
- Scroll zoom verified from hero to footer at 1440px and 390px: each section reads
  0.95 while entering, 1.00 when centred and 0.94 when leaving, with no step larger
  than 0.005 between frames, no horizontal overflow at 320, 360, 390, 834 or 1440px, and
  no transform at all when `prefers-reduced-motion: reduce` is set.
- Every section in the navigation and in the page order exists: Home, About, Skills,
  Projects, Experience, Professional Development, Education, Contact.
- axe-core accessibility audit: 0 violations (desktop and mobile).

---

## 8. License

Personal project. Content and portrait belong to Victoria Abah.
