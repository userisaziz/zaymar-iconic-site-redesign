# Filing status — as of 2026-12-28

**Nothing has been submitted yet.** All three portals are filled and sitting on their forms, waiting on your signature and Submit.

| # | Channel | State | What it can actually do |
|---|---|---|---|
| 1 | **Oracle Cloud** (host) | not sent | **The only one that removes the page.** Email `domain-contact_ww_grp@oracle.com` with [`DMCA-NOTICE.md`](DMCA-NOTICE.md) + attachments. |
| 2 | **Cloudflare** (DNS) | filled; box ticked by you; signature + Turnstile + Submit pending | Forwards the report in full to the host and the site owner; may publish to Lumen. |
| 3 | **Google Search** | filled; 3 sworn boxes + date + signature + Submit pending | Delists the URL from Google only. |
| 4 | **GoDaddy** (registrar) | filled; address/city/state/phone + certification + signature pending | Their own form says it cannot process a claim against a site not hosted by GoDaddy. Expect a decline. |

## Reported URLs — include both

```
https://zaymariconic.com/
https://www.zaymariconic.com/
```

Verified 2026-12-28: `www` serves a page with the **same SHA-256** as the apex snapshot (`ced2ee0c8f99a8b5753bec27474c7bd29378bef45c1df4dbd6d9af886c286b4e`, 1,920,093 bytes), so it is a second copy to report, not a redirect. Cloudflare requires one hostname per report, so file the apex and `www` separately there; Google accepts one URL per line.

The origin IP is **not** independently reportable: `https://84.13.151.89/` returns a 301 to plain HTTP, and `http://84.13.151.89/` serves a 1,753-byte placeholder app shell with none of your code in it. Use the IP only to identify the host (Oracle) in the notice, not as an infringing URL.

No sibling domains found: `zymaar.com`, `zymaar.sa`, `zaymar.com.sa`, `zaymariconic.sa`, `zaymariconic.com.sa` have no A records.

## Not yet started

| Channel | Why it matters |
|---|---|
| **Bing / DuckDuckGo** | Google's notice does nothing for Bing's index — and DuckDuckGo, Apple's Siri and Spotlight suggestions, and Yahoo all run on Bing. Largest gap after the host. |
| **Demand letter to `info@zaymariconic.com`** | The only route to the unpaid 7–10k. A takedown cannot recover money. Fill the placeholders in [`DEMAND-LETTER.md`](DEMAND-LETTER.md) first. |
| **Zaymar Iconic Company itself** | They own the brand and the domain. Their objection to a third party running their site on stolen code will move the operator faster than any form, and only *they* hold trademark rights — which is what a domain complaint requires. |
| **Wayback Machine freeze** | Submit the URL to the Internet Archive now so a third party timestamps the copied page before they edit or delete it. Do this before they get the notice. |
| **Saudi Arabia** | The operator and the company are Dammam-based. There are local IP and telecom complaint routes; not researched here, and no portal will be guessed. Say the word and I'll verify the correct authority. |
| **Counsel** | A demand letter on a lawyer's letterhead produces host action faster than self-filed forms, and is the only path to damages. |

## What is not available

A UDRP/SURS domain seizure. The domain was registered **2026-01-10**, months before this work existed, and those procedures require **trademark** rights in the disputed name — which belong to Zaymar Iconic Company, not to you. You can get the page removed; you cannot take the domain.
