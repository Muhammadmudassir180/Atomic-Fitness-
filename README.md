<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/media/brand/logo_on_dark.webp">
  <img src="public/media/brand/logo_on_light.webp" alt="Atomic Fitness" width="240">
</picture>

### The marketing website for the Atomic Fitness Android app

Workout plans built around your week, a 3D coach for every exercise, and food tracking with real photos. Free on Android. No account needed.

[![Get it on Google Play](https://img.shields.io/badge/Google_Play-Atomic_Fitness-414141?logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=com.atomicfitness.app)
![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![Vite 6](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)

</div>

---

## The app

<p align="center">
  <img src="public/media/shots/d_home2.webp" alt="Home: today's workout" width="18%">
  <img src="public/media/shots/d_ex.webp" alt="Exercise with the 3D coach" width="18%">
  <img src="public/media/shots/d_rec.webp" alt="Recovery map" width="18%">
  <img src="public/media/shots/d_prog1.webp" alt="Progress charts" width="18%">
  <img src="public/media/shots/d_food1.webp" alt="Food tracking" width="18%">
</p>

The site presents what the app does:

- **Training, food and progress in one place:** a plan built from a few questions about you and your week.
- **See the lift before you try it:** a 3D coach (man or woman) demonstrates every exercise.
- **Food you know, with photos:** calories and macros set from your body and goal.
- **Charts and personal bests for every lift**, and a recovery map that shows which muscles are fresh.
- **Your data stays on your phone:** works offline, no account.

## 3D coach demos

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
| `npm run build` | Type-check, then build the production site into `dist/` |
| `npm run preview` | Serve `dist/` locally to check the build |
| `npm run sync` | Refresh `public/` media from the Flutter app (see below) |

## Deployment

Run `npm run build` and upload the contents of `dist/` to any static host.

The site uses client-side routing, so the host must send unknown paths to `index.html`. Otherwise `/features`, `/plus` and `/support` return 404 when someone reloads them or opens them from a link:

| Host | Setting |
|---|---|
| Netlify | `public/_redirects` containing `/*  /index.html  200` |
| Vercel | `vercel.json` containing `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }` |
| Firebase Hosting | `"rewrites": [{ "source": "**", "destination": "/index.html" }]` in `firebase.json` |

`/privacy` and `/delete-account` are linked from the Google Play listing. Keep those URLs working.

## Project structure

```
src/
  main.tsx          entry point and router
  App.tsx           routes and page shell
  site.ts           Play Store links, support email, clip, food and goal data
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
