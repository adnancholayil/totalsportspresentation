# TOTAL SPORTS — Presentation Website (Next.js SEO Edition)

Standalone Next.js App Router presentation & marketing website for the **Total Sports Live Auction & Broadcast Platform**.

## Built-in SEO Architecture

- **Server-Side / Static HTML Pre-rendering** via Next.js App Router (`src/app/page.jsx`)
- **Next.js Metadata API** (`src/app/layout.jsx`) with canonical URLs, OpenGraph, Twitter/X Cards, keywords, and `metadataBase`
- **Auto-generated OpenGraph Social Card** (`src/app/opengraph-image.jsx` — 1200×630)
- **Crawl & Index Endpoints**: `src/app/robots.js` (`/robots.txt`), `src/app/sitemap.js` (`/sitemap.xml`), `src/app/manifest.js` (`/manifest.webmanifest`)
- **Schema.org JSON-LD** (`SoftwareApplication`, `Organization`, `WebSite`, `FAQPage`)
- **Zero-CLS Typography** via `next/font/google` (`Poppins`)

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Locally it targets `http://localhost:5173` when launching the main Auction / Projector app (or set `NEXT_PUBLIC_APP_URL` in `.env.local`).

## Production Build

```bash
npm run build
npm run start
```

## Environment Variables

- `NEXT_PUBLIC_SITE_URL` — Public canonical URL of this Next.js presentation site (e.g. `https://totalsportspresentation.vercel.app`)
- `NEXT_PUBLIC_APP_URL` — URL of the deployed Total Sports Auction web app (defaults to `https://spl-eight-sable.vercel.app` in production)
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — Optional Google Search Console verification code
