# Titanium Agency

Multi-platform streaming academy and talent catalog built with Vite + React + Tailwind CSS.

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
npm run preview
```

The `dist/` folder is ready to deploy.

## Features

- **Hero Section & Interactive Calculator** — Level selector, platform checkboxes, hardware budget slider with live plan recommendation
- **Streamer Catalog** — Searchable gallery with platform filters (Twitch, YouTube, Kick, TikTok)
- **Leaderboard** — Weekly/Monthly podium with gold/silver/bronze styling and ranks 4–10 table
- **Shopping Cart & Payment Simulation** — Cart drawer with USD/ARS toggle, Mercado Pago / Bank Transfer / Binance Pay mock gateway
- **Dark/Light Theme** — Persisted to localStorage

## Tech Stack

- React 18 + React Router 6
- Vite 6
- Tailwind CSS 3
- Lucide React (icons)
- localStorage for mock data persistence

## Deploy

The app is fully static. Deploy `dist/` to any static host:

### Vercel

```bash
npm i -g vercel
vercel --prod
```

### GitHub Pages

Update `vite.config.js` with `base: '/<repo-name>/'`, then:

```bash
npm run build
npx gh-pages -d dist
```
