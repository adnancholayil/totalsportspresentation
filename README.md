# TOTAL SPORTS — Presentation Website

Standalone marketing & software presentation site for the **Total Sports Live Auction & Broadcast Platform**.

## Development

```bash
npm install
npm run dev
```

Runs locally at `http://localhost:5174` (and automatically targets `http://localhost:5173` when launching the main Auction / Projector app locally, or set `VITE_APP_URL` in `.env`).

## Production Build

```bash
npm run build
```

## Push to a New GitHub Repository

```bash
git remote add origin <YOUR_NEW_REPO_URL>
git branch -M main
git push -u origin main
```

## Environment Variables

- `VITE_APP_URL` — Base URL of the main Total Sports Auction app (defaults to `https://spl-eight-sable.vercel.app` in production builds).
