# Saurabh Bisht — Portfolio

Next.js 16 (App Router) · Tailwind CSS v4 · three.js · Lenis.

A "paper studio" design: warm cream stock, pastel paper, torn edges, washi tape,
and a lightweight three.js hero of floating paper scraps and paper planes.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Add a new project

Every project is one file in `content/projects/`. The home grid, UI Vault, project page,
sitemap and social card are all built from it — no layout code to touch.

1. **Copy** `content/projects/_template.ts` → `content/projects/my-project.ts`
   (use the same name for the file and the `slug`). The template is only a reference —
   it isn't shown on the site — and every option in it is commented.
2. **Edit** the example values and delete the optional parts you don't need.
   Anything you leave out simply isn't shown.
3. **Register it** in `content/projects/index.ts` — import it and put it in the list.
   The list order is the order on the site.
4. **Images** go in `public/projects/my-project/` → use `"/projects/my-project/cover.webp"`.
5. Optional: `npm run og` to make its social-share card.

**Where it shows up** — `listing: "home"` (Selected Works), `"vault"` (UI Vault) or
`"hidden"` (page exists at its URL but isn't listed or indexed). Home cards alternate
wide/narrow automatically. Add `draft: true` to keep a project off the live site while
you work on it (it still shows in `npm run dev`).

**Adding more to an existing project** — open its file and add `facts`, `results` or
`sections`, copying the shape from `_template.ts`.

**Building blocks** for the `sections` list:

| type | what it is |
| --- | --- |
| `text` | heading + paragraphs |
| `image` | one big image, uncropped — good for long screenshots (`size: "full" \| "wide" \| "medium"`) |
| `split` | image beside text (`imageSide: "left" \| "right"`) |
| `gallery` | 2–3 images in a row, cropped to 4:3 |
| `quote` | testimonial on a sticky note |
| `video` | `.mp4` from `/public` (`autoplay: true` for silent looping prototype recordings) |
| `embed` | Figma prototype / YouTube embed URL |

Images from hosts other than your own site and Unsplash still work — they're just served
unoptimised. To optimise a new host, add it to `next.config.ts` **and** `lib/content.ts`.

## Other things you'll edit

| What | File |
| --- | --- |
| Availability (hero, footer, menu) + career start date | `lib/site.ts` → `availability`, `careerStart` |
| Name, email, socials, SEO description | `lib/site.ts` |
| Services, skills, impact tiles, photos | `constants/content.ts` |
| Career timeline | `constants/experience.ts` |
| Colours, paper textures, tape/notebook/stamp styles | `app/globals.css` |
| 3D paper scene | `components/hero/paperScene.ts` |

"Years of professional UI design" is calculated from `careerStart` on every deploy.

## Before deploying

- **Site URL** — set `NEXT_PUBLIC_SITE_URL` (e.g. `https://yourdomain.com`) in your host's
  environment so canonical URLs, the sitemap and social cards use your real domain.
  On Vercel it falls back to the production domain automatically.
- **Social cards** — pre-rendered PNGs in `public/og/`, made by `npm run og`
  (needs Node 22.18+ and a local Chrome/Chromium; set `CHROME_PATH` if it isn't on your PATH).
  Projects without a card fall back to the default one.
- **Icons** — `app/icon.png` (favicon), `app/apple-icon.png` and `public/icons/` (manifest).

## Performance notes

- Every route is statically generated; sections are server components, so content is
  in the HTML for search engines and paints before any JavaScript runs.
- three.js is loaded only after the page is idle, renders in 3 draw calls with procedural
  textures (no image downloads), pauses when off-screen or the tab is hidden, lowers its
  resolution on slow devices, and is skipped entirely with Data Saver on.
- `prefers-reduced-motion` turns off scroll reveals and renders the 3D scene as a still frame.
