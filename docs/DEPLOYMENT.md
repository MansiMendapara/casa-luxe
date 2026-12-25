# CASA LUXE — Setup, GitHub & Vercel Deployment Guide

## 1. Local Development

```bash
git clone https://github.com/MansiMendapara/casa-luxe.git
cd casa-luxe
npm ci
npm run dev
```

Open `http://localhost:5173`. All catalog items, cart, wishlist, comparison, consultation form, and admin demo analytics work out of the box without any environment variables.

## 2. Quality & Build Scripts

```bash
npm run lint       # ESLint checks
npm run typecheck  # TypeScript strict compiler check
npm run test       # Vitest unit & component tests
npm run build      # Production build to dist/
npm run test:e2e   # Playwright end-to-end verification (requires Chromium browser)
```

## 3. Optional Supabase Configuration

To enable live PostgreSQL persistence and Supabase Authentication instead of Demonstration Mode:

1. Create a Supabase project and run [supabase/migrations/001_initial_schema.sql](../supabase/migrations/001_initial_schema.sql) in the SQL Editor.
2. Copy `.env.example` to `.env.local` and configure:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-public-anon-key
   ```
3. Never commit `.env` or `.env.local` files to GitHub.

## 4. GitHub Repository Setup

Initialize and push to `https://github.com/MansiMendapara/casa-luxe`:

```bash
git branch -M main
git remote add origin https://github.com/MansiMendapara/casa-luxe.git
git push -u origin main
```

Recommended GitHub topics:
`react`, `typescript`, `vite`, `tailwindcss`, `ecommerce`, `furniture`, `home-decor`, `responsive-design`, `frontend-development`, `vercel`, `portfolio-project`, `ui-ux`

## 5. Vercel Production Deployment

1. Sign in to Vercel and import the `MansiMendapara/casa-luxe` GitHub repository.
2. Confirm build settings (pre-configured in `vercel.json`):
   - **Framework Preset:** Vite
   - **Root Directory:** `./`
   - **Install Command:** `npm ci`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Production Branch:** `main`
3. Add optional `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_SITE_URL` environment variables in Vercel Project Settings if applicable.
4. Deploy. `vercel.json` includes SPA rewrites so direct route navigation (e.g., `/shop`, `/product/aurelia-linen-sofa`, `/shop-the-look`) and browser refresh work cleanly.
