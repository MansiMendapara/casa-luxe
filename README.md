<div align="center">
  <img src="public/images/social-preview.png" alt="CASA LUXE — Beautiful Spaces. Timeless Living." width="100%" />

  <h1>CASA LUXE — Home &amp; Living</h1>
  <p><strong>Elevate Everyday Living</strong></p>

  <p>
    A luxury Scandinavian &amp; Japandi furniture and home décor e-commerce portfolio application built with React, TypeScript, Tailwind CSS, Zustand, Framer Motion, and Recharts.
  </p>

  <p>
    <a href="https://github.com/MansiMendapara/casa-luxe"><img src="https://img.shields.io/badge/GitHub-casa--luxe-252525?style=flat-square&logo=github" alt="GitHub Repository" /></a>
    <img src="https://img.shields.io/badge/React-18.3-626B50?style=flat-square&logo=react" alt="React 18" />
    <img src="https://img.shields.io/badge/TypeScript-5.7-795548?style=flat-square&logo=typescript" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-252525?style=flat-square&logo=tailwindcss" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Vite-6.0-626B50?style=flat-square&logo=vite" alt="Vite" />
    <img src="https://img.shields.io/badge/License-MIT-D8C8B6?style=flat-square" alt="MIT License" />
  </p>

  <p>
    <a href="https://github.com/MansiMendapara/casa-luxe">Repository</a> ·
    <a href="docs/DEPLOYMENT.md">Setup &amp; Deployment</a> ·
    <a href="docs/LINKEDIN_SHOWCASE.md">LinkedIn Showcase</a>
  </p>
</div>

---

## Project Overview

**CASA LUXE — Home & Living** is a full-featured, responsive B2C luxury furniture and home décor storefront designed around warm ivory, sand beige, olive green, smoked walnut, and charcoal aesthetics. Built as a comprehensive frontend architecture and UI/UX portfolio showcase by **Mansi Mendapara**, the application runs completely out-of-the-box in **Demonstration Mode** (with optional Supabase PostgreSQL + Auth + RLS support).

> **Expected Live URL (upon Vercel connection):** `https://casa-luxe.vercel.app`  
> **GitHub Repository:** `https://github.com/MansiMendapara/casa-luxe`

---

## Key Features

### Core Storefront & Shopping Workflows
- **Luxury Editorial Homepage:** Sticky navigation with mega menus, configurable announcement bar, full-width lifestyle hero, category tiles, room guides, featured products, new arrivals, popularity-ranked best sellers, interactive lookbook preview, brand story, editorial journal, and validated newsletter form.
- **46-Piece Structured Catalog:** Spanning **Furniture** (sofas, sectionals, armchairs, accent chairs, coffee/side/dining/console tables, beds, nightstands, wardrobes, bookshelves, TV units, desks), **Home Décor**, **Lighting**, and **Textiles** with realistic INR (`₹`) pricing and multi-variant configurations.
- **Dynamic Product Listing & Search:** URL-synced filters (category, room, style, material, color, price ceiling, stock, seasonal offers), live autocomplete search overlay, multiple sort modes, quick-view modal, pagination, and mobile filter drawer.
- **Rich Product Details:** Image gallery with zoom, dynamic variant matrix (disabling unavailable combinations while updating SKU, pricing, and imagery), PIN code delivery estimate checker, and related/complete-the-look/recently-viewed sections.
- **Wishlist, Cart & Demonstration Checkout:** Persistent wishlist & shopping bag (`localStorage`), free-shipping progress bar, promotional coupon validation (`CASALUXE10`, `WELCOME2500`, `ROOM15`), illustrative GST calculation, 5-step demonstration checkout, order confirmation, and order tracking timeline.

### Advanced Interactive Experiences
- **Shop by Room:** Dedicated room portals (`Living Room`, `Bedroom`, `Dining Room`, `Home Office`, `Outdoor Spaces`, `Entryway`) with budget filtering and stylist notes.
- **Shop the Look:** Interactive interior scenes with numbered product hotspots, single-item add-to-bag, and discounted complete-room additions.
- **Furniture Customizer Studio:** Live configuration of supported upholstery fabrics, colors, timber finishes, and dimensions.
- **Interior Style Finder:** 6-step deterministic rule-based quiz recommending color palettes, furniture, décor, and collections.
- **Product Comparison & Room Bundles:** Side-by-side comparison of up to 4 pieces (highlighting differing specifications) and 5 coordinated room suites.
- **Interior Consultation:** Validated consultation request form (writes to Supabase when configured, or displays non-persisted demonstration confirmation).
- **Customer & Admin Dashboards:** Client account portal (`orders`, `addresses`, `wishlist`, `recently viewed`) and a dedicated Admin Demonstration Dashboard featuring Recharts analytics, live catalog CRUD, order status management, coupon/banner controls, and CSV report export.

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, TypeScript, Vite 6, Tailwind CSS, Radix UI primitives, Framer Motion, Lucide React |
| **State & Routing** | Zustand (`persist` middleware), React Router DOM (`BrowserRouter` + lazy route splitting) |
| **Forms & Validation** | React Hook Form, Zod |
| **Analytics & Charts** | Recharts |
| **Optional Backend** | Supabase (PostgreSQL schema, Row-Level Security, Auth) |
| **Testing & Quality** | Vitest, React Testing Library, Playwright, ESLint, Prettier, GitHub Actions CI |
| **Hosting** | Vercel (SPA routing & cache headers via `vercel.json`) |

---

## Folder Structure

```text
casa-luxe/
  .github/workflows/ci.yml      # Automated lint, typecheck, test, build CI
  docs/                         # Deployment, QA, and LinkedIn showcase docs
  public/
    favicon/favicon.svg         # Brand monogram favicon
    images/                     # Local optimized WebP interior & studio assets
    robots.txt & sitemap.xml
  screenshots/                  # Desktop & mobile verification captures
  src/
    components/                 # common/, layout/, products/, cart/
    data/                       # 46-product catalog, bundles, lookbooks, blog, policies
    hooks/                      # Catalog merge hook
    layouts/                    # StorefrontLayout
    lib/                        # Utilities & optional Supabase client
    pages/                      # Storefront, tools, account, editorial & admin pages
    store/                      # Zustand store with LocalStorage persistence
    styles/                     # Tailwind CSS & custom luxury tokens
    types/                      # Strict TypeScript domain models
    utils/                      # Formatting, SEO metadata & JSON-LD helpers
  supabase/migrations/          # Optional PostgreSQL + RLS schema
  tests/
    unit/                       # Vitest store & component tests
    e2e/                        # Playwright storefront E2E flow
```

---

## Installation & Local Development

```bash
git clone https://github.com/MansiMendapara/casa-luxe.git
cd casa-luxe
npm ci
npm run dev
```

### Verification Commands

```bash
npm run lint       # ESLint
npm run typecheck  # TypeScript compiler check
npm run test       # Vitest unit & component tests
npm run build      # Production build (dist/)
npm run test:e2e   # Playwright E2E suite
```

---

## Demonstration Limitations

- **Non-Commercial Portfolio Storefront:** Products, SKUs, stock levels, PIN code estimates, GST breakdowns, and analytics charts are demonstration content.
- **Simulated Payments:** Checkout intentionally does not collect or store real card numbers, CVVs, or UPI PINs.
- **Optional Backend:** Without Supabase environment variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`), non-sensitive demo state lives in `localStorage`, and frontend admin routes are labeled as demonstration previews rather than production authorization.

---

## Screenshots

Desktop (`1440×900`) and mobile (`390×844`) screenshots captured from the production preview build:

| Desktop Homepage | Shop the Look |
| --- | --- |
| ![Homepage Desktop](screenshots/01-homepage-desktop.png) | ![Shop the Look](screenshots/05-shop-the-look.png) |

| Product Details | Admin Dashboard (Demo) |
| --- | --- |
| ![Product Details](screenshots/03-product-details.png) | ![Admin Dashboard](screenshots/09-admin-dashboard.png) |

| Mobile Responsive Homepage |
| --- |
| ![Mobile Homepage](screenshots/10-homepage-mobile.png) |

Full gallery available in [`screenshots/`](screenshots/).

---

## Developer

**Mansi Mendapara**  
- GitHub: https://github.com/MansiMendapara  
- LinkedIn: https://www.linkedin.com/in/mansi-mendapara-38b207335/  

## License

Licensed under the [MIT License](LICENSE).
