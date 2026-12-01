# Saurabh Bisht — Portfolio

Next.js 16 (App Router) · Tailwind CSS v4 · three.js · Lenis.

A "paper studio" design: warm cream stock, pastel paper, torn edges, washi tape,
and a lightweight three.js hero of floating paper scraps and paper planes.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live

| What | File |
| --- | --- |
| Projects (featured, UI Vault, case-study text) | `constants/projects.ts` |
| Services, skills, impact tiles, photos | `constants/content.ts` |
| Career timeline | `constants/experience.ts` |
| Name, email, socials, SEO defaults | `lib/site.ts` |
| Colours, paper textures, tape/notebook/stamp styles | `app/globals.css` |
| 3D paper scene | `components/hero/paperScene.ts` |

## Before deploying

- **Site URL** — set `NEXT_PUBLIC_SITE_URL` (e.g. `https://yourdomain.com`) in your host's
  environment so canonical URLs, the sitemap and social cards use your real domain.
  On Vercel it falls back to the production domain automatically.
- **Social cards** — Open Graph images are pre-rendered PNGs in `public/og/`.
  After adding or renaming a project, run `npm run og` (needs a local Chrome/Chromium;
  set `CHROME_PATH` if it isn't on your PATH). Projects without a card fall back to the default one.

## Performance notes

- Every route is statically generated; sections are server components, so content is
  in the HTML for search engines and paints before any JavaScript runs.
- three.js is loaded only after the page is idle, renders in 3 draw calls with procedural
  textures (no image downloads), pauses when off-screen or the tab is hidden, lowers its
  resolution on slow devices, and is skipped entirely with Data Saver on.
- `prefers-reduced-motion` turns off scroll reveals and renders the 3D scene as a still frame.
