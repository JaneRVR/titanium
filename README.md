<div align="center">
  <br/>
  <img src="https://media.base44.com/images/public/user_6a561c4fe266373671425d58/0561c2512_image.png" alt="Titanium Agency Logo" width="120" height="120" style="border-radius: 24px;"/>
  <br/>
  <h1 align="center" style="margin-top: 0;">⚔️ Titanium Agency</h1>
  <p align="center"><strong>Multiplatform Streaming Academy &amp; Talent Catalog</strong></p>
  <p align="center">
    An interactive web application for training new streamers, browsing represented talent,
    and simulating agency-service bookings — built as a 100% standalone frontend.
  </p>
  <br/>
  <p align="center">
    <a href="#"><img src="https://img.shields.io/badge/Vite-^6.1-646CFF?logo=vite&logoColor=white" alt="Vite"/></a>
    <a href="#"><img src="https://img.shields.io/badge/React-^18.3-61DAFB?logo=react&logoColor=white" alt="React 18"/></a>
    <a href="#"><img src="https://img.shields.io/badge/Tailwind_CSS-^3.4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS"/></a>
    <a href="#"><img src="https://img.shields.io/badge/license-MIT-blue" alt="License MIT"/></a>
    <a href="#"><img src="https://img.shields.io/badge/build-passing-brightgreen" alt="Build Status"/></a>
  </p>
  <p align="center">
    <a href="https://your-demo-link.vercel.app"><kbd> 🚀 Live Demo </kbd></a>
    &ensp;
    <a href="https://github.com/your-username/TTAgency/issues"><kbd> 🐛 Report Bug </kbd></a>
  </p>
  <br/>
</div>

---

## Overview

Titanium Agency is a brand-oriented web platform that simulates the operations of a digital talent agency focused on the live-streaming ecosystem. It bridges three core value streams:

- **Academy** — An interactive calculator that evaluates an aspiring streamer's experience level, target platforms (Twitch, YouTube, Kick, TikTok), and hardware budget to recommend a personalized training plan and gear checklist.
- **Talent Catalog** — A searchable, filterable gallery of represented streamers with live/offline status, platform tags, and key performance metrics.
- **Agency Services** — A simulated shopping cart and multi-gateway payment flow that lets visitors "purchase" training plans and sponsorships, with order persistence backed by `localStorage`.

Originally generated from a proprietary backend platform, this repository was systematically refactored into a **zero-cost, fully standalone frontend** that runs on standard open-source tooling.

---

## Key Features

### 🔬 Interactive Onboarding Calculator

| Control | Behavior |
|---|---|
| **Experience Level** | Select "Start from scratch" or "Have experience but not growing" |
| **Target Platforms** | Multi-select checkboxes for Twitch, YouTube, Kick, TikTok |
| **Hardware Budget** | Slider from $0–$1,500 USD |
| **Live Diagnosis** | Plan name, platform-specific OBS guidance, and curated gear list update in real time |
| **Call to Action** | "Reserve free consultation" (stores lead in `localStorage`) or "Add plan to cart" |

### 🎮 Streamer Catalog

- 10 pre-seeded mock streamer profiles with realistic stats
- Search by username or tags
- Platform filter buttons (All / Twitch / YouTube / Kick / TikTok)
- Each card displays: avatar monogram, platform badge, live/offline indicator, description, tags, and a "$29 Sponsor" quick-add button

### 🏆 Gamified Leaderboard

- **Weekly / Monthly** toggle with distinct accent colors
- Top 3 podium with gold (#FFD700), silver (#C0C0C0), and bronze (#CD7F32) styling
- Podium cards show: rank badge, avatar, platform, hours watched, peak viewers, growth %, and total score
- Ranks 4–10 in a sortable table with the same metrics

### 🛒 Simulated Cart & Multi-Gateway Checkout

- Slide-out cart drawer with quantity controls and USD / ARS currency toggle
- Checkout modal with three mock payment methods:
  - **Mercado Pago** — Card form simulation
  - **Bank Transfer** — CBU/CVU details + receipt file upload
  - **Binance Pay** — QR code + TRC-20 USDT address with copy button
- Order confirmation screen with simulated delay; all orders saved to `localStorage`

### 🌗 Dark / Light Theme

- Persistent theme toggle via `localStorage('titanium-theme')`
- Brand color system:
  - `#00F5D4` — Titanium Cyan (accents, CTAs)
  - `#7B2CBF` — Streamer Violet (secondary accents, tags)

---

## Architecture & Decoupling Story

> *This project began as a Base44-generated prototype with proprietary SDKs, database hooks, and platform-specific auth wrappers. Every proprietary dependency was stripped and replaced with standard browser APIs, resulting in a fully portable, open-source-ready frontend.*

**Before refactor:**
- Runtime depended on `@base44/sdk` for entity CRUD, authentication, and server-side data
- Required a running Base44 backend for local development
- Auth pages (Login, Register, Password Reset) were tied to Base44's identity provider

**After refactor:**
- All SDK calls replaced with `localStorage` reads/writes via a thin `localDb.js` abstraction
- 10 mock streamers seeded from `seed.js` with zero configuration
- Theme, cart state, leads, and orders all persisted in `localStorage`
- App boots instantly with `npm install && npm run dev` — no API keys, no backend, no `.env` file required

This decoupling demonstrates a clean separation of concerns: the presentation layer was already well-structured with local React state (`useState`, `useMemo`, context), and only the persistence layer needed replacement. The entire migration was accomplished with **zero visual changes** to the UI.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 18 |
| **Routing** | React Router DOM 6 |
| **Styling** | Tailwind CSS 3 + CSS Custom Properties |
| **Icons** | Lucide React |
| **Build** | Vite 6 + PostCSS + Autoprefixer |
| **Persistence** | Browser `localStorage` |
| **Package Manager** | pnpm / npm |

---

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/TTAgency.git
cd TTAgency

# Install dependencies
pnpm install
# or: npm install

# Start the development server
pnpm dev
# or: npm run dev
```

Open the URL printed by Vite (typically `http://localhost:5173`).

> **Note for pnpm users:** If you see a build-script approval prompt during install, run `pnpm approve-builds` and allow `esbuild`, or simply use `npm` instead.

### Build for Production

```bash
pnpm build
pnpm preview
```

The `dist/` folder is ready for deployment.

---

## Project Structure

```
src/
├── App.jsx                          # Root component (Router + ScrollToTop)
├── main.jsx                         # Entry point · seeds localStorage on first visit
├── index.css                        # Global styles · Tailwind directives · CSS variables
│
├── components/
│   └── titanium/
│       ├── Header.jsx               # Fixed nav bar · cart badge · theme toggle
│       ├── Hero.jsx                 # Hero section with CTA
│       ├── Calculator.jsx           # Onboarding calculator · live plan diagnosis
│       ├── LeadModal.jsx            # Lead capture form · persists to localStorage
│       ├── About.jsx                # Agency manifesto · stats counters
│       ├── Catalog.jsx              # Streamer gallery · search · platform filters
│       ├── StreamerCard.jsx         # Individual streamer card · sponsor quick-add
│       ├── Rankings.jsx             # Leaderboard · weekly/monthly · podium + table
│       ├── CartContext.jsx          # Cart state (context + useReducer-like state)
│       ├── CartDrawer.jsx           # Slide-out cart · qty controls · currency picker
│       ├── PaymentModal.jsx         # Payment gateway · 3 methods · order persistence
│       └── Footer.jsx               # Agency footer · contact email
│
├── data/
│   ├── seed.js                      # 10 mock streamers · seed initialization
│   └── localDb.js                   # localStorage CRUD helpers
│
├── lib/
│   ├── utils.js                     # cn() helper (clsx + tailwind-merge)
│   └── PageNotFound.jsx             # Static 404 page
│
├── components/ScrollToTop.jsx       # Scroll restoration on route change
├── hooks/
│   ├── use-mobile.jsx               # Responsive breakpoint hook
│   └── use-sixe.jsx                 # Element size observer hook
│
└── pages/
    └── Home.jsx                     # Main page · stitches all sections together
```

---

## Deployment

The app is a fully static SPA. Deploy `dist/` to any static host:

### Vercel (recommended)

```bash
npm i -g vercel
vercel --prod
```

Vercel auto-detects Vite; no configuration needed.

### GitHub Pages

Add `base: '/TTAgency/'` to `vite.config.js`, then:

```bash
npm run build
npx gh-pages -d dist
```

### Any Static Server

```bash
npm run build
# Serve ./dist with your preferred server (nginx, Apache, Netlify, Cloudflare Pages, etc.)
```

---

## License

Distributed under the **MIT License**. See [`LICENSE`](./LICENSE) for more information.

---

<div align="center">
  <sub>Built with React, Vite, and Tailwind CSS.</sub>
  <br/>
  <sub>Titanium Agency &copy; 2026</sub>
</div>
