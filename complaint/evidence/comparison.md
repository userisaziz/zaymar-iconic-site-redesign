# Automated comparison: zaymariconic.com vs. my original source

Captured: 2026-12-28 06:17 IST via HTTPS GET of https://zaymariconic.com/
Snapshot file: `evidence/2026-12-28-zaymariconic-com-snapshot.html`
Snapshot SHA-256 (first 32): ced2ee0c8f99a8b5753bec27474c7bd2
Snapshot size: 1920093 bytes, 5845 lines
Server response header: `last-modified: Fri, 25 Dec 2026 14:50:21 GMT`, `server: nginx`

## 1. Stylesheet

| Measure | Result |
|---|---|
| My non-blank lines in `assets/styles.css` | 1594 |
| Those same lines present verbatim in their inline `<style>` | 1592 |
| Verbatim line overlap | 99.9% |
| Longest uninterrupted verbatim run | 3854 consecutive lines |
| My hand-written design comments reproduced verbatim | 57 (see EVIDENCE.md) |

## 2. Embedded images (byte-identical)

Their page embeds 10 base64 images. Matching my asset files by SHA-256:

| # | Matches my file |
|---|---|
| 1 | `assets/brand/favicon.png` |
| 2 | `assets/brand/logo-compact.png` |
| 3 | `assets/brand/logo-compact.png` |
| 4 | `assets/brand/logo-compact-reverse.png` |
| 5 | `assets/stock/hero-dusk.jpg` |
| 6 | `assets/brand/about.jpg` |
| 7 | `assets/stock/svc-manpower.jpg` |
| 8 | `assets/stock/sectors.jpg` |
| 9 | `assets/stock/hero-refinery.jpg` |
| 10 | `assets/brand/logo-compact-reverse.png` |

Identical: 10/10

## 3. Document-level

- `<title>` identical to my `index.html`, including the `&amp;` entity.
- `<meta name="description">` identical to my `index.html`.
- Their host serves only `/`; `/about`, `/services`, `/projects`, `/careers`, `/contact` all return 404,
  i.e. my single-file demo was published as the entire site rather than rebuilt as separate pages.

## 4. Not copied

- `assets/main.js` is not reproduced verbatim (0.3% line overlap). Their inline scripts total 3465 bytes
  against my 621 non-blank lines. I do not claim their JavaScript.
