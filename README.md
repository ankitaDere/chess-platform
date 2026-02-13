# MateInStyle Frontend (React + Vite + TypeScript + Tailwind)

## Config
- Set `VITE_API_URL` to your backend base (e.g. `https://api.mateinstyle.com`).
- Tailwind brand font Inter; brand gold `#f5c451`.

## Setup & Run
```bash
cd frontend
npm install
npm run dev
```
Dev proxies `/api` to `http://localhost:8080` (`vite.config.ts`).

## Build
```bash
npm run build
npm run preview
```
Static files output to `dist/`.

## Deploy (Hostinger Business)
- Upload `dist/` contents to hosting root (`public_html/`).
- Ensure `robots.txt`, `sitemap.xml`, and `manifest.webmanifest` are present.
- For SPA routing, add `.htaccess` with fallback to `index.html`:

```
RewriteEngine On
RewriteBase /
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

## Backend
Shared hosting cannot run Java Spring Boot.
- Host backend on Hostinger VPS, Render, Fly.io, or Railway.
- Set `cors.allowed-origin-patterns` in backend `application.yml` to your domain.
- GZIP compression is enabled.

## Verify
- Test on mobile/desktop for navbar, cards, playground.
- Check API calls use `VITE_API_URL` in production.
