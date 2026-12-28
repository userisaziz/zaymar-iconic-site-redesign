# Infringement evidence file — zaymariconic.com

Complainant: **Abdul Aziz** — azizadnan370@gmail.com — GitHub: [userisaziz](https://github.com/userisaziz)
Prepared: 2026-12-28, IST
Subject: https://zaymariconic.com/ reproduces my original front-end source and design system without licence or payment.

---

## 1. Chronology

| Date (2026) | Event | Source of proof |
|---|---|---|
| Dec 20 21:53 – Dec 21 17:21 | I authored the redesign: stock/project imagery, brand marks, the six screens, then `assets/styles.css` and `assets/main.js`. | Filesystem creation metadata, preserved as commit dates in this repository (commits 1–6). |
| Dec 22, ~03:00 IST (Tuesday) | I sent `zaymar.html` (1.9 MB, self-contained UI demo) to the intermediary as a **demo**, with the message "Ui demo..", after he said the family considered my quote high. | `screenshots/chat-1-*.jpeg`, `chat-2-*.jpeg` |
| Dec 22, ~03:03–03:04 IST | I told him the quote for the full build — SEO, service-related discoverability, all features — was **7–10k**. He had earlier relayed that his father considered 250 SAR the going rate. | `screenshots/chat-1-*.jpeg`, `chat-2-*.jpeg` |
| Dec 23, 17:53 IST (Wednesday) | He replied that a local developer ("Adnan bhaiya") had made a website that "needs some work" and that details would follow. No payment, no licence, no acknowledgement. | `screenshots/chat-3-*.jpeg` |
| Dec 25 14:50:21 GMT | `https://zaymariconic.com/` page last modified. | HTTP `Last-Modified` response header |
| Dec 28 05:29 IST | I discovered the live site is my demo and said so to him: "Pehle malum hota use karte bole to ni bhejta tha ye" (had I known you would use it, I would not have sent it). | `screenshots/chat-4-*.jpeg` |
| Dec 28 06:07 IST | I captured the live page and ran the automated comparison. | `evidence/comparison.md` |

Note on sequence: this repository was published at 06:0x IST on **Dec 28**, three days *after* their page was last modified on Dec 25. The copied material therefore came from the demo file I sent on Dec 22, not from anything published.

## 2. Proof of copying

Full machine-generated output: [`evidence/comparison.md`](evidence/comparison.md). Summary:

1. **99.9% of my stylesheet is reproduced verbatim.** 1,592 of my 1,594 non-blank lines of `assets/styles.css` appear unchanged inside their single inline `<style>` block, including one uninterrupted run of **3,854 consecutive lines**.
2. **57 of my private design comments are in their production page**, e.g.:
   - `palette — measured from WhatsApp brand sheet (1280×853)`
   - `the sheet's signature facet ramp: blue → teal → green`
   - `the licensed plate is hazier than the sheet's dusk blue`
   - `sideways pre-state would widen the mobile layout viewport past 375px`
   - `alpha curve sampled off the sheet: solid to ~10% width, dead by ~60%`
   These describe my own working process against a brand sheet. They cannot arise from independent development.
3. **10 of 10 embedded base64 images are byte-identical to my asset files**, matched by SHA-256: `assets/brand/favicon.png`, `logo-compact.png`, `logo-compact-reverse.png`, `about.jpg`, `assets/stock/hero-dusk.jpg`, `hero-refinery.jpg`, `sectors.jpg`, `svc-manpower.jpg`.
4. **`<title>` and `<meta name="description">` are character-identical to my `index.html`**, including the `&amp;` entity.
5. **Their host serves only `/`.** `/about`, `/services`, `/projects`, `/careers`, `/contact` all return 404 — my multi-screen export was published as one page rather than rebuilt.
6. **File size matches the file I sent.** Their page is 1,920,093 bytes; the demo I sent on Dec 22 is shown in WhatsApp as `zaymar.html — 1.9 MB`.

## 3. What I claim, and what I do not

**Claimed (my original authorship):**
- `assets/styles.css` — the design system: tokens, type scale, spacing rhythm, layout geometry, motion, and my comments.
- The HTML document structure, class naming scheme, and section composition of `index.html`.
- The single-file build `zaymar.html` as a compilation of the above.

**Not claimed by me, and excluded from these notices:**
- Zaymar Iconic Company's name, logo, brand artwork, CR number, address and phone numbers — those belong to the company.
- Stock photography in `assets/stock/` from Pexels and Pixabay, licensed to anyone under those licences (see `assets/stock/credits.json`).
- Webfonts served by Google Fonts.
- Their JavaScript: `assets/main.js` is **not** reproduced (0.3% line overlap). I make no claim about it.

This narrow scope is deliberate. A DMCA notice that over-claims third-party or client-owned material is the fastest way to have it rejected or countered.

## 4. Infrastructure identified

| Item | Value | How verified |
|---|---|---|
| Infringing URL | `https://zaymariconic.com/` | HTTP 200, 1,920,093 bytes |
| Origin server | nginx @ `84.13.151.89` | DNS `A` record, `Server:` header, no `cf-ray`/`cf-cache-status` |
| Content host | **Oracle Svenska AB** (Oracle Cloud), RIPE netblock `84.12.0.0 - 84.13.255.255` | `whois 84.13.151.89` |
| Host abuse mailbox | `domain-contact_ww_grp@oracle.com` | RIPE abuse-mailbox for org `ORG-OSA29-RIPE` |
| DNS / CDN | Cloudflare (`april.ns.cloudflare.com`, `moura.ns.cloudflare.com`) — **DNS only, not proxying** | `dig NS`, response headers |
| Registrar | **GoDaddy.com, LLC**, WHOIS privacy via Domains By Proxy, LLC | `whois zaymariconic.com` |
| Domain created | 2026-01-10T15:40:50Z (predates my work; the dispute is the page content, not the domain) | `whois` |
| Operator contact on page | `info@zaymariconic.com`, `tel:+966558046331`, `tel:+966533600346` | extracted from snapshot |

## 5. Ready-to-submit notices

| File | Target | What it achieves |
|---|---|---|
| [`submit-oracle-host.md`](submit-oracle-host.md) | Oracle Cloud (the host) | **Most effective.** The host is the only party that can remove the page. |
| [`submit-cloudflare.md`](submit-cloudflare.md) | Cloudflare DMCA | They provide DNS for the domain, not the content. Expect a narrower response. |
| [`submit-google-search.md`](submit-google-search.md) | Google Search | Removes the URL from Google's index. Does not take the site down. |
| [`submit-godaddy.md`](submit-godaddy.md) | GoDaddy (registrar) | Registrar forwards to the domain holder; useful as a formal record. |
| [`DMCA-NOTICE.md`](DMCA-NOTICE.md) | canonical notice | The signed notice body, reusable for email and any other agent. |
| [`DEMAND-LETTER.md`](DEMAND-LETTER.md) | the operator | A takedown cannot recover unpaid fees. That is a contract claim, made in writing. |

## 6. Keep this packet private

`complaint/` contains a named counterparty, a phone number, a personal email address and private chat transcripts. Publish it only if you intend to. See the note in the repository README or move this folder to a private repository before pushing.
