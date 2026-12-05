# PixLocal

<p align="center">
  <a href="https://pixlocal.app/privacy/">
    <img src="https://img.shields.io/badge/Privacy-First-brightgreen?style=for-the-badge&logo=shield" alt="Privacy First">
  </a>
  <a href="https://github.com/OSA-yp/pixlocal">
    <img src="https://img.shields.io/badge/Architecture-100%25_Client--Side-blue?style=for-the-badge&logo=webassembly" alt="100% Client-Side">
  </a>
  <a href="https://pixlocal.app/">
    <img src="https://img.shields.io/badge/PWA-Offline_Ready-orange?style=for-the-badge&logo=pwa" alt="PWA Offline Ready">
  </a>
  <a href="https://github.com/OSA-yp/pixlocal/blob/main/web/LICENSES.md">
    <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" alt="License">
  </a>
  <br>
  <img src="https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js" alt="Next.js 15">
  <img src="https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/No-Backend-red?style=flat-square&logo=serverless" alt="No Backend">
</p>

Private, on-device tools for images and PDFs. Processing runs in your browser — file contents are not uploaded to a server.

Live sites: [pixlocal.app](https://pixlocal.app) · [pixlocal.ru](https://pixlocal.ru)

## Features

- **Images** — compress and convert JPG, PNG, WebP, and HEIC; resize; target file size; strip EXIF/metadata; blur/redact regions
- **PDF** — compress, merge, split, rotate, organize, crop, watermark, page numbers, protect/unlock, JPG ↔ PDF
- **Privacy** — no ads, no accounts, no cloud processing of your files
- **Offline (PWA)** — header button **Offline** packs **only the current language** on demand (tool pages + HEIC/PDF engines), with a visible progress checklist; refresh or **remove** the pack anytime; installable with brand icons (any + maskable)
- **i18n** — ten locales with locale-aware routing and SEO metadata

## Tech stack

- Next.js 15 (App Router) with static `output: "export"`
- React 19, TypeScript, Tailwind CSS 4, next-intl
- Images: browser Canvas API, [heic-to](https://github.com/hoppergee/heic-to) (libheif)
- PDF: pdf-lib, pdf.js, @pdfsmaller encrypt/decrypt helpers
- ZIP downloads: jszip
- PWA: Serwist service worker (`web/src/sw.ts`), manifest + icons under `web/public/`
- Analytics: Google Analytics 4 (optional; Measurement ID chosen by hostname)

## Develop

```bash
cd web
cp .env.example .env.local
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Offline pack / service worker run in **production builds** only (`npm run build` + static host). In `next dev` the Offline control shows as unsupported.

## Build

```bash
cd web
npm ci
npm run build
```

`prebuild` copies the PDF.js worker and regenerates PWA icons. After Next export, `scripts/build-sw.mjs` writes `out/sw.js`.

Static output is `web/out/`. One build deploys to both hosts (GitHub Pages for `.app`, Yandex Object Storage for `.ru`) via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

Optional public env vars (also as GitHub Actions Variables):

- `NEXT_PUBLIC_GA4_ID` — GA4 for pixlocal.app
- `NEXT_PUBLIC_GA4_ID_RU` — GA4 for pixlocal.ru
- `NEXT_PUBLIC_YM_ID` — Yandex Metrika counter (loaded only on pixlocal.ru)
- `NEXT_PUBLIC_SITE_URL` / `NEXT_PUBLIC_SITE_URL_RU` — canonical hosts
- verification tokens for Search Console / Webmaster (if not set via DNS)

Serve the export locally with `npx serve out` (not `next start`).

## License notices

Third-party notices for Canvas, heic-to/libheif (LGPL-3.0), jszip, and related libraries: [web/LICENSES.md](web/LICENSES.md).
