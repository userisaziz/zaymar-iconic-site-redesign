# Bing — refill kit

The in-app browser session reset and **the filled Bing tab is gone**, along with the Cloudflare tab and the archive tab. Nothing was submitted; the drafts existed only in those pages. This file is the replacement so the form can be rebuilt in seconds. Field-by-field mapping and the reasoning is in [submit-bing.md](submit-bing.md).

## Short fields, in form order

| Field | Value |
|---|---|
| Search Type | `Web` |
| Your first name | `Abdul` |
| Your last name | `Aziz` |
| Reporting Organization | leave blank |
| Full name of copyright owner | `Abdul Aziz` |
| Country/region of the copyright owner | `India` |
| Email address | `azizadnan370@gmail.com` |
| Type of work | `Software` (alternative: `Text`) |
| Title of work | `Zaymar Iconic Company - website redesign, front-end source and design system` |
| Authorized example of copyrighted work | `https://github.com/userisaziz/zaymar-iconic-site-redesign/blob/main/assets/styles.css` |
| Attachment(s) / Source Page URL / Source Image URL | leave alone — hidden and not required for a Web report |
| URL(s) you are asking us to remove | the two lines in block 3 below |
| Bulk Submission | leave blank |
| Good-faith / penalty-of-perjury / § 512(f) boxes, Signature, Submit | **yours** |

## Block 1 — paste into "Description"

```text
My original front-end source, authored 20-21 December 2026: a bespoke stylesheet of 1,594 non-blank lines implementing a design system (colour tokens, typographic scale, spacing rhythm, layout geometry, responsive breakpoints, motion timing, and my own inline design commentary), together with the HTML document structure, class-naming scheme and section composition of a website redesign.

The copy was distributed as a single-file build, zaymar.html (1,920,093 bytes), and sent privately on 22 December 2026 as an evaluation demo for a proposed paid engagement. No licence, assignment or permission to publish was ever granted and no payment was made.

The reported page reproduces that source verbatim. Measured, not asserted:
- 1,592 of my 1,594 non-blank stylesheet lines (99.9%) appear verbatim inside the page inline <style> element (92,615 bytes), including one uninterrupted run of 3,854 consecutive lines.
- 57 of my private working comments appear verbatim, e.g. "palette - measured from WhatsApp brand sheet (1280x853)" and "the licensed plate is hazier than the sheet s dusk blue".
- The <title> and <meta name="description"> are character-identical to my index.html.
- All 10 images embedded in the page as base64 are byte-identical (SHA-256) to the asset files in my repository.
- The live page is 1,920,093 bytes with SHA-256 ced2ee0c8f99a8b5753bec27474c7bd29378bef45c1df4dbd6d9af886c286b4e, matching the demo file exactly; both the apex and www hostnames serve that identical copy.
- Response header Last-Modified: Fri, 25 Dec 2026 14:50:21 GMT, three days after I sent the demo.

I make no copyright claim in the trade name, logo or brand artwork of Zaymar Iconic Company, the company registration number, address or telephone numbers, stock photographs sourced from Pexels or Pixabay, webfonts served by Google Fonts, or the operator JavaScript. The claim is limited to my stylesheet and markup.
```

## Block 2 — paste into "additional information"

```text
Independent third-party timestamp: the Internet Archive captured https://zaymariconic.com/ on 28 December 2026 at 01:14:41 UTC (https://web.archive.org/web/20261228011441/https://zaymariconic.com/). The archived payload decompresses to the same 1,920,093 bytes and the same SHA-256 as the live page, and my private comments are present in it.

Removal is requested from Bing web index and from the indices Bing supplies to Yahoo, DuckDuckGo and related surfaces, because the infringing expression is the inline stylesheet and markup of that page, not a single image.

A parallel DMCA notice under 17 U.S.C. 512(c)(3)(A) was served on the host of record, Oracle Cloud, on 28 December 2026 (origin 84.13.151.89, abuse mailbox domain-contact_ww_grp@oracle.com), and a complaint was sent the same day to the domain registrar, GoDaddy. Cloudflare, which serves DNS only for this domain, declined the report because the domain is not active on its network.
```

## Block 3 — paste into "URL(s) you are asking us to remove"

```text
https://zaymariconic.com/
https://www.zaymariconic.com/
```
