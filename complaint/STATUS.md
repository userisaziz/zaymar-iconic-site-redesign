# Filing status — as of 2026-12-28

**Nothing that can remove the page has been submitted.** Oracle, Cloudflare and Bing are filled and sitting on their forms waiting on your signature and Submit. Google's filing state is unknown. GoDaddy's send failed at their edge.

| # | Channel | State | What it can actually do |
|---|---|---|---|
| 1 | **Oracle Cloud** (host) | not sent | **The only one that removes the page.** Email `domain-contact_ww_grp@oracle.com` with [`DMCA-NOTICE.md`](DMCA-NOTICE.md) + attachments. |
| 2 | **Cloudflare** (DNS) | filled; box ticked by you; signature + Turnstile + Submit pending | Forwards the report in full to the host and the site owner; may publish to Lumen. |
| 3 | **Google Search** | **unverified** — that tab has been closed and the reports dashboard now loads signed-out, so I cannot tell whether it went through. Sign in at https://reportcontent.google.com/dashboard?product=1 and search the URL before assuming anything. | Delists the URL from Google only. |
| 4 | **GoDaddy** (registrar) | you filled address/state/city/phone, ticked certification, signed, and pressed Send Report → **rejected with HTTP 403** on `POST /api/v1/submit/ipclaims`. The form has since reset to blank — refill from [`godaddy-paste.txt`](godaddy-paste.txt). | Their own form says it cannot process a claim against a site not hosted by GoDaddy. Expect a decline even on success. |
| 5 | **Bing** (webmaster) | filled, validation clean; 3 statutory boxes + signature + Submit pending | Delists from Bing and from the indexes Bing supplies — Yahoo, DuckDuckGo, Siri and Spotlight suggestions. [`submit-bing.md`](submit-bing.md) |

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
| **Demand letter to `info@zaymariconic.com`** | The only route to the unpaid 7–10k. A takedown cannot recover money. Fill the placeholders in [`DEMAND-LETTER.md`](DEMAND-LETTER.md) first. |
| **Zaymar Iconic Company itself** | They own the brand and the domain. Their objection to a third party running their site on stolen code will move the operator faster than any form, and only *they* hold trademark rights — which is what a domain complaint requires. |
| **Saudi Arabia** | The operator and the company are Dammam-based. There are local IP and telecom complaint routes; not researched here, and no portal will be guessed. Say the word and I'll verify the correct authority. |
| **Counsel** | A demand letter on a lawyer's letterhead produces host action faster than self-filed forms, and is the only path to damages. |

## Evidence frozen — done 2026-12-28

The Internet Archive now holds its own copy of the infringing page, timestamped `Mon, 28 Dec 2026 01:14:41 GMT`, and it is the first capture that domain ever had. Full detail and verification in [`evidence/wayback-2026-12-28.md`](evidence/wayback-2026-12-28.md).

Re-checked at the same time, the page is **still live and unchanged**: both hostnames return HTTP 200, `server: nginx`, `content-length: 1920093`, `last-modified: Fri, 25 Dec 2026 14:50:21 GMT`, SHA-256 `ced2ee0c…`. A records still point at `84.13.151.89` (Oracle), nameservers at Cloudflare.

## GoDaddy — send failed at their edge

Not a form error on your side. `POST https://legalportal.godaddy.com/api/v1/submit/ipclaims` returned **403** with an HTML body, which the app tried to `JSON.parse` — hence `Unexpected token '<', "<html> <h"... is not valid JSON`. At the moment of the failure every required field was populated, certification ticked, signature present, reCAPTCHA token issued. A later read of the same tab showed the form **reset to blank** — so nothing is waiting in that browser any more.

Cause is their bot/WAF layer refusing the automated browser session. I will not work around a block on a legal filing. To retry from your own normal browser, paste [`godaddy-paste.txt`](godaddy-paste.txt) into the Description box and follow the refill order in [`submit-godaddy.md`](submit-godaddy.md). If it 403s again, drop the route — GoDaddy hosts nothing here, so the best outcome was always "forwarded to the registrant, logged".

## What is not available

A UDRP/SURS domain seizure. The domain was registered **2026-01-10**, months before this work existed, and those procedures require **trademark** rights in the disputed name — which belong to Zaymar Iconic Company, not to you. You can get the page removed; you cannot take the domain.
