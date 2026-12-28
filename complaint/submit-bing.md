# Bing — https://www.bing.com/webmaster/contentremovalform/showcontentremovalform

**Update, later the same day:** the filled tab was lost when the in-app browser session reset — the Cloudflare and archive tabs went with it. Nothing was submitted. Rebuild the whole thing in a couple of minutes from [`bing-paste.md`](bing-paste.md); the field map below is what was entered and verified.

**Pre-filled 2026-12-28** in the in-app browser, no sign-in required. Field order below is the form's own order. Validation is clean: `aria-invalid` is unset on every control and no error text is rendered.

**Left for you, deliberately:** the three statutory checkboxes, the **Signature** field, and **Submit**. Same rule as the other portals — those are your declarations under penalty of perjury and I will not make them for you.

| Form field | What is entered |
|---|---|
| Search Type | `Web` |
| Your first name | `Abdul` |
| Your last name | `Aziz` |
| Reporting Organization (optional) | blank |
| Full name of copyright owner | `Abdul Aziz` |
| Country/region of the copyright owner | `India` |
| Email address | `azizadnan370@gmail.com` |
| Type of work | `Software` — the list is Artwork, Ebook, Film/TV, Music, Photograph, Software, Text, Video, Video Game. Change to `Text` if you prefer to lead with the markup rather than the stylesheet. |
| Title of work | `Zaymar Iconic Company - website redesign, front-end source and design system` — same work title as [`DMCA-NOTICE.md`](DMCA-NOTICE.md) §1. |
| Authorized example of copyrighted work | `https://github.com/userisaziz/zaymar-iconic-site-redesign/blob/main/assets/styles.css` — verified HTTP 200, 87,492 bytes. Deliberately the file, not the repo root, because the form asks for a page-specific URL. |
| Description | My authorship and the measured comparison: 1,592 of 1,594 non-blank stylesheet lines verbatim, a 3,854-line uninterrupted run, 57 private comments, identical `<title>`/meta description, 10 of 10 embedded images byte-identical by SHA-256, page size 1,920,093 bytes with SHA-256 `ced2ee0c…`, `Last-Modified: Fri, 25 Dec 2026 14:50:21 GMT` three days after the demo — plus the paragraph scoping out their brand, business details, stock photography and Google Fonts. |
| Attachment(s) | left empty. The field is optional and would upload my stylesheet; the GitHub link already serves it. |
| Source Page URL / Source Image URL | **not applicable** — those two inputs are hidden and `required=false` while Search Type is `Web`. They appear only for Image reports. |
| URL(s) you are asking us to remove | `https://zaymariconic.com/`<br>`https://www.zaymariconic.com/` — one per line, 10 maximum. |
| Bulk Submission | left empty. |
| Additional information | The Internet Archive capture at `20261228011441`, that its payload decompresses to the same 1,920,093 bytes and SHA-256, that removal is sought from Bing's web index and the surfaces Bing supplies, and that a parallel notice under § 512(c)(3)(A) was served on Oracle Cloud as host of record on 28 December 2026. **The wording in the lost draft said "is being served" because nothing had gone out yet — Oracle and GoDaddy have both been emailed since, so use the current text in [`bing-paste.md`](bing-paste.md) rather than this row.** See [`evidence/wayback-2026-12-28.md`](evidence/wayback-2026-12-28.md). |
| Good-faith checkbox | **untouched — yours** |
| Accuracy / under penalty of perjury checkbox | **untouched — yours** |
| 17 U.S.C. § 512(f) acknowledgement checkbox | **untouched — yours** |
| Signature | **empty — yours.** The form says typing your name *is* the electronic signature. |

There is no CAPTCHA on this form; there is a hidden `_aa_honeypot` input, which must stay **empty** or the submission is discarded as bot traffic. It is empty.

## The one awkward field

The URL box warns:

> "Page specific URL where the copyright is infringed … and not the homepage URL (e.g., http://www.example.com)"

Here the homepage **is** the page carrying the infringing inline `<style>` block — there is no deeper URL to give, and the subpages return 404 (see [`evidence/comparison.md`](evidence/comparison.md)). Both reported URLs are the exact documents serving the copied code, which is what the field is really asking for. If Bing rejects it on that ground, re-file naming the archived URLs at the same timestamp.

## Why this one is worth filing

Bing's index is what Yahoo, DuckDuckGo, and Apple's Siri and Spotlight suggestions serve from, and the form says it covers algorithmic (non-paid) links in Bing and via Yahoo plus Bing's image and video indexes. Google's notice does nothing for any of those. This route closes the gap listed in [`STATUS.md`](STATUS.md).

Microsoft logs these requests in its public [copyright removal requests report](https://www.microsoft.com/en-us/corporate-responsibility/copyright-removal-requests-report) — aggregate counts of requests and URLs, not your personal details.
