# Third-party licenses (PixLocal)

Image and PDF processing runs in the user’s browser. File contents are not uploaded to the server for processing.

## JPG / PNG / WebP compression and conversion

- **Technology:** browser [Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob) (`canvas.toBlob`)
- No separate npm compression library

## HEIC / HEIF

- **Package:** [`heic-to`](https://github.com/hoppergee/heic-to)
- **Underlying library:** [libheif](https://github.com/strukturag/libheif) 1.22+ (HEIF decode, including iOS 18 / HDR gain map)
- **libheif license:** LGPL-3.0
- When distributing binaries/WASM, keep license notices and provide access to the corresponding library source (upstream project)

## ZIP

- **Package:** [`jszip`](https://github.com/Stuk/jszip)
- **License:** MIT

## PDF (structure, merge/split, metadata, JPG↔PDF)

- **Package:** [`pdf-lib`](https://pdf-lib.js.org/)
- **License:** MIT

## PDF (page render, raster compression, preview)

- **Package:** [`pdfjs-dist`](https://github.com/mozilla/pdf.js) (Mozilla PDF.js)
- **License:** Apache-2.0
- **Worker:** `public/pdf.worker.min.mjs` is copied from the package at build time

## PDF (password: protect / unlock)

- **Packages:** [`@pdfsmaller/pdf-encrypt`](https://www.npmjs.com/package/@pdfsmaller/pdf-encrypt), [`@pdfsmaller/pdf-decrypt`](https://www.npmjs.com/package/@pdfsmaller/pdf-decrypt)
- **License:** MIT
- **Algorithms:** AES-256 / RC4 per the PDF specification

## UI / framework

- Next.js, React — MIT
