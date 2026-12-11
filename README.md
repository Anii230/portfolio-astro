# Aniket Gaikwad — Engineering Portfolio

An editorial, Swiss-inspired personal engineering portfolio built with **Astro**, **TypeScript**, **React**, **Tailwind CSS**, **MDX**, **GSAP**, and **Lucide**, designed with independent Light and Dark colour palettes and static-first rendering.

## Architecture

- **Framework:** Astro v5 (`output: 'static'`) with reusable layouts, components, and file-based routing.
- **Centralized Configuration:** All personal metadata, navigation, education, skills, achievements, and project URLs live in [`src/data/site.ts`](src/data/site.ts).
- **Content Collections:**
  - `src/content/projects/*.mdx` — In-depth technical case studies rendered via `/projects/[slug]`.
- **Interactive Islands (`React`):**
  - `src/components/ProjectFilter.tsx` — Multi-domain filtering, keyword search, and featured toggle on `/projects` while preserving priority order.
  - `src/components/ContactPanel.tsx` — Clipboard email copy, client-side validation, and optional Formspree delivery (falling back cleanly to a pre-filled `mailto:` composer).
- **Typography & Theme System:** Self-hosted `Manrope` and `IBM Plex Mono` (`@fontsource`), synchronous no-flash theme initialization in `src/layouts/BaseLayout.astro`, and persistent `localStorage` + `prefers-color-scheme` theme switching.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Overview: hero dossier, featured projects (priority 1–4 + secondary 5–7), technical domains, achievements, education, active work, and contact callout |
| `/projects` | Interactive project index ordered strictly by priority |
| `/projects/[slug]` | Full MDX case studies (`phishprint`, `inkryptor`, `malware-detection`, `nexus`, `adobe-hackathon`, `waf-homelab`, `llm-hallucination-detection`) |
| `/about` | Academic track, research interests, engineering philosophy, and technical inventory |
| `/experience` | Peer-reviewed publication, conference acceptance, hackathons, education, and ongoing security labs |
| `/contact` | Direct email, verified social links, and validated inquiry composer |

## Local Development

Prerequisites: **Node.js 20+** and **npm 10+**.

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Run Astro & TypeScript diagnostics
npm run check

# Build static production output to ./dist
npm run build

# Preview built production site locally
npm run preview
```

## Configuration Guide

1. **Personal & Project Links (`src/data/site.ts`):**
   - Update `siteConfig.social`, `siteConfig.email`, or `siteConfig.projects` entries centrally.
   - To enable resume downloads, place the PDF in `public/` (e.g. `public/Aniket_Gaikwad_Resume.pdf`) and set `resume: '/Aniket_Gaikwad_Resume.pdf'` in `src/data/site.ts`.
2. **Environment Variables (`.env`):**
   - `SITE_URL` — Production URL used by canonical links, Open Graph tags, and `@astrojs/sitemap`.
   - `PUBLIC_FORMSPREE_ENDPOINT` — Optional Formspree URL (`https://formspree.io/f/...`) for live form submission on `/contact`.

## Deployment (Vercel)

Astro's static output deploys directly to Vercel with zero server configuration:

- **Framework Preset:** Astro
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:** Set `SITE_URL` (and optionally `PUBLIC_FORMSPREE_ENDPOINT`) in Vercel Project Settings.
