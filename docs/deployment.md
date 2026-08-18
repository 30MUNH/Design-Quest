# Deployment Guide

DesignQuest is built as a zero-backend, client-side Single Page Application (SPA) optimized for static hosting on platforms like Vercel, Netlify, or GitHub Pages.

## Static Deployment Configuration

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Node.js Version:** 18+ (LTS recommended)

---

## SPA Routing Configuration

Client-side routing is handled via React Router. To support direct URL access, deep-linking, and browser page refreshes across all nested paths, the [`vercel.json`](file:///home/manhndt/Documents/Day_26/vercel.json) file includes an explicit rewrite rule routing all incoming requests to the index entrypoint:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

---

## Vercel Deployment Steps

### Method 1: Vercel Web Dashboard

1. Push your repository branch to GitHub, GitLab, or Bitbucket.
2. Navigate to [vercel.com](https://vercel.com) and click **"New Project"**.
3. Select and import the DesignQuest repository.
4. Vercel will automatically detect the **Vite** framework preset.
5. Build settings and output directory are pre-configured in `vercel.json`.
6. Click **"Deploy"**.

### Method 2: Vercel CLI

Deploy directly from your local terminal:

```bash
# Production deployment
npx vercel --prod
```

---

## Local Production Preview

To test and verify the optimized production build locally before deploying:

```bash
# Build production bundle
npm run build

# Start local preview server
npm run preview

# Open in browser at:
# http://localhost:4173
```

---

## Verified Application Routes

All 9 primary application routes have been verified for clean direct access and refresh handling:

- `/` — Landing page & product overview
- `/challenge` — Campus study-space scenario brief & persona cards
- `/workspace/empathize` — Empathize stage (interview simulation & evidence capture)
- `/workspace/define` — Define stage (synthesis clustering & POV/HMW builder)
- `/workspace/ideate` — Ideate stage (idea generation, combination & scoring)
- `/workspace/prototype` — Prototype stage (3-screen editor & defect checks)
- `/workspace/test` — Test stage (usability simulation & iteration apply)
- `/report` — Final Learning Report (5-category scoring & test comparisons)
- `/docs` — Reviewer documentation & architectural overview

---

## Deployment Requirements & Constraints

- **Zero Environment Variables:** No API keys, secret tokens, or third-party service credentials required.
- **Zero Backend Server:** Operates without server-side compute or databases.
- **Zero Authentication:** Instant user onboarding with private session isolation.
- **Client Persistence:** Session state persists locally via `localStorage` with automated debouncing and corruption recovery.
