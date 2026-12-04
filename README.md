<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/media/brand/logo_on_dark.webp">
  <img src="public/media/brand/logo_on_light.webp" alt="Atomic Fitness" width="240">
</picture>

### The marketing website for the Atomic Fitness Android app

Workout plans built around your week, a video coach for every lift, and food tracking with real photos. Free on Android. No account needed.

[![Get it on Google Play](https://img.shields.io/badge/Google_Play-Atomic_Fitness-414141?logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=com.atomicfitness.app)
![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![Vite 6](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)

</div>

---

## The app

<p align="center">
  <img src="public/media/shots/d_home2.webp" alt="Home: today's workout" width="22%">
  <img src="public/media/shots/d_rec.webp" alt="Recovery map" width="22%">
  <img src="public/media/shots/d_prog1.webp" alt="Progress charts" width="22%">
  <img src="public/media/shots/d_food1.webp" alt="Food tracking" width="22%">
</p>

The site presents what the app does:

- **Training, food and progress in one place:** a plan built from a few questions about you and your week.
- **See the lift before you try it:** every exercise has a video of a coach doing it, with a male or a female coach.
- **Food you know, with photos:** calories and macros set from your body and goal.
- **Charts and personal bests for every lift**, and a recovery map that shows which muscles are fresh.
- **Your data stays on your phone:** works offline, no account.

## Coach demos

These looping previews come from the clips the site plays. The full-quality MP4s are in [`public/media/clips/`](public/media/clips/).

<table align="center">
  <tr>
    <td align="center"><img src="docs/readme/back-squat.webp" alt="Barbell back squat" width="200"><br><sub>Barbell back squat</sub></td>
    <td align="center"><img src="docs/readme/pull-up.webp" alt="Pull-up" width="200"><br><sub>Pull-up</sub></td>
    <td align="center"><img src="docs/readme/kettlebell-swing.webp" alt="Kettlebell swing" width="200"><br><sub>Kettlebell swing</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/readme/bench-press.webp" alt="Barbell bench press" width="200"><br><sub>Barbell bench press</sub></td>
    <td align="center"><img src="docs/readme/barbell-hip-thrust.webp" alt="Barbell hip thrust" width="200"><br><sub>Barbell hip thrust</sub></td>
    <td align="center"><img src="docs/readme/barbell-rdl.webp" alt="Barbell Romanian deadlift" width="200"><br><sub>Barbell Romanian deadlift</sub></td>
  </tr>
</table>

## Food with real photos

<p align="center">
  <img src="public/media/food/chicken-biryani.webp" alt="Chicken biryani" width="15%">
  <img src="public/media/food/poke-bowl-salmon.webp" alt="Salmon poke bowl" width="15%">
  <img src="public/media/food/daal-tarka.webp" alt="Daal tarka" width="15%">
  <img src="public/media/food/sushi-roll-crab-avocado.webp" alt="Crab and avocado roll" width="15%">
  <img src="public/media/food/chicken-karahi.webp" alt="Chicken karahi" width="15%">
  <img src="public/media/food/ramen-pork.webp" alt="Pork ramen" width="15%">
</p>

---

## Pages

| Route | Page |
|---|---|
| `/` | Home: the app at a glance, coach demos, food, goals |
| `/features` | Everything the app does |
| `/plus` | Free vs Plus subscription |
| `/support` | Help, contact and subscription management |
| `/privacy` | Privacy policy (static HTML, linked from the Play listing) |
| `/delete-account` | Account and data deletion (static HTML, linked from the Play listing) |

## Getting started

Requires Node.js 18 or later.

```bash
npm install
npm run dev       # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Type-check, build, and pre-render every page into `dist/` |
| `npm run preview` | Serve `dist/` locally to check the build |
| `npm run sync` | Refresh `public/` media from the Flutter app (see below) |

## Deployment

The site is live at **[atomicfitness.kerasflow.com](https://atomicfitness.kerasflow.com)**, hosted on Vercel behind Cloudflare.

`npm run build` creates a static site in `dist/`. Upload it to any static host. No rewrite rules are needed.

## SEO

Every page is pre-rendered to real HTML at build time, so search engines and link previews see the full content without running JavaScript:

1. `vite build` builds the browser app.
2. `vite build --ssr src/entry-server.tsx` builds a Node version of the same app.
3. `scripts/prerender.mjs` renders each route in `PAGES` into `dist/<route>/index.html`, along with `404.html` and `sitemap.xml`.

| What | Where |
|---|---|
| Title and meta description per page | `PAGES` in [`src/site.ts`](src/site.ts) |
| Canonical URL, Open Graph and Twitter tags | added by `scripts/prerender.mjs` |
| `MobileApplication` structured data (JSON-LD) | home page, from `scripts/prerender.mjs` |
| Share image (1200×630) and icons | `public/og-image.png`, `public/favicon.png`, `public/apple-touch-icon.png` |
| `robots.txt` | `public/robots.txt` (Cloudflare adds its content-signal block on top) |
| Not-found page | `dist/404.html`, served with a real 404 status and `noindex` |

To add a page, add its route in `src/App.tsx` and its title and description to `PAGES`. The pre-render and the sitemap pick it up automatically.

`/privacy` and `/delete-account` are linked from the Google Play listing. Keep those URLs working.

## Project structure

```
src/
  main.tsx          browser entry point and router
  entry-server.tsx  build-time entry used for pre-rendering
  App.tsx           routes and page shell
  site.ts           site URL, per-page SEO text, Play Store links, clip, food and goal data
  styles.css        global styles
  components/       Header, Footer, motion helpers (spring, reveal)
  pages/            Home, Features, Plus, Support
public/
  media/            coach clips, food and goal photos, brand images, store screenshots
  fonts/            self-hosted fonts (OFL)
  privacy/          privacy policy
  delete-account/   account deletion page
scripts/
  sync-assets.sh    refreshes public/ from the Flutter app
  prerender.mjs     writes per-page HTML, 404.html and sitemap.xml
docs/readme/        animated previews used in this README
```

## Updating media

Everything in `public/` is committed, so the site builds on its own. The originals live in the Flutter app (`../app/assets`, `../app/hosting`), and the store screenshots live in `../Store listing`. When those change, refresh the copies and commit:

```bash
npm run sync
```

`ffmpeg` is needed only when a store screenshot is missing from `public/media/shots/`.

To add or remove a coach clip or food photo, update both `CLIPS` / `FOODS` in [`src/site.ts`](src/site.ts) and the lists in [`scripts/sync-assets.sh`](scripts/sync-assets.sh).

## Tech stack

- [React 19](https://react.dev) and [React Router 6](https://reactrouter.com)
- [Vite 6](https://vite.dev) and [TypeScript](https://www.typescriptlang.org)
- [Motion](https://motion.dev) for spring-based animation

---

<p align="center"><sub>© Atomic Fitness. All rights reserved.</sub></p>
