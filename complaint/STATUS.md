# Filing status — as of 2026-12-28

**Three notices are out, all on 28 December 2026: Google Search (filed by you), Oracle Cloud (emailed by you), GoDaddy (emailed by you).** Bing is still a draft; Cloudflare's intake refused the domain outright. Filing dates, proof-to-keep and follow-up deadlines are in [`LOG.md`](LOG.md).

**The page is still live.** Re-measured 2026-12-28 01:52 UTC — roughly 37 minutes after the Oracle mail — both hostnames return HTTP 200, `content-length: 1920093`, `last-modified: Fri, 25 Dec 2026 14:50:21 GMT`, SHA-256 `ced2ee0c…`. That is normal: a host notice is not a switch. Nothing filed so far removes the page, and Google never can — it only delists from Search.

Three notices are out today. Dates, proof-to-keep and follow-up deadlines: [`LOG.md`](LOG.md).

| # | Channel | State | What it can actually do |
|---|---|---|---|
| 1 | **Oracle Cloud** (host) | **SENT 2026-12-28** — emailed by you to `domain-contact_ww_grp@oracle.com`. **This is the only filing that can remove the page.** Recorded on your word: I cannot read your mailbox, so the proof is the sent copy in `complaint/sent/`. | There is no web form: `oracle.com/legal/abuse/` is **404** as of 2026-12-28, and OCI abuse tickets are a customer-console path you cannot use as a third party. Draft, attachment list and the Cloud Services Agreement clause are in [`submit-oracle-host.md`](submit-oracle-host.md). **Chase by Mon 11 Jan 2027** if unacknowledged. |
| 2 | **Cloudflare** (DNS) | **rejected by the form itself** — `A URL contains a domain that is not active on Cloudflare: zaymariconic.com`. The tab is gone after a browser reset; nothing was filed. | They only accept content reports for domains actively served through their network. This domain uses their nameservers with an unproxied A record pointing at Oracle, so their copyright intake will not take it. |
| 3 | **Google Search** | **FILED** — submitted by you on 28 December 2026. Recorded on your word: this browser session loads the dashboard signed-out, so I could not read the confirmation myself. | Delists the URL from Google only. The page stays live for everyone who has it or finds it another way. |
| 4 | **GoDaddy** (registrar) | **SENT 2026-12-28** — emailed by you to `copyrightclaims@godaddy.com`. The portal send had failed earlier (HTTP 403 on `POST /api/v1/submit/ipclaims`), so the email channel was used instead: [`GODADDY-EMAIL.md`](GODADDY-EMAIL.md). | Their policy does allow more than forwarding — while investigating they may **lock down the domain and redirect the DNS**, which takes the site down even though the content is on Oracle. Discretionary, not owed. **Chase by Mon 04 Jan 2027.** |
| 5 | **Bing** (webmaster) | filled and validated clean, then **lost to the same browser reset**. Rebuild in seconds from [`bing-paste.md`](bing-paste.md); 3 statutory boxes + signature + Submit stay yours. | Delists from Bing and from the indexes Bing supplies — Yahoo, DuckDuckGo, Siri and Spotlight suggestions. [`submit-bing.md`](submit-bing.md) |

## Reported URLs — include both

```
https://zaymariconic.com/
https://www.zaymariconic.com/
```

Verified 2026-12-28: `www` serves a page with the **same SHA-256** as the apex snapshot (`ced2ee0c8f99a8b5753bec27474c7bd29378bef45c1df4dbd6d9af886c286b4e`, 1,920,093 bytes), so it is a second copy to report, not a redirect. Cloudflare requires one hostname per report, so file the apex and `www` separately there; Google accepts one URL per line.

The origin IP is **not** independently reportable: `https://84.13.151.89/` returns a 301 to plain HTTP, and `http://84.13.151.89/` serves a 1,753-byte placeholder app shell with none of your code in it. Use the IP only to identify the host (Oracle) in the notice, not as an infringing URL.

No sibling domains found: `zymaar.com`, `zymaar.sa`, `zaymar.com.sa`, `zaymariconic.sa`, `zaymariconic.com.sa` have no A records. **`zymaar.com` is worse than unhosted — it is not registered at all** (Verisign RDAP returns HTTP 404, and DNS has no NS, MX or TXT records), so `info@zymaar.com`, which appears in the chat evidence, is an undeliverable address. Do not put it on the demand letter. `info@zaymariconic.com` is real: its MX points at the same Oracle IP, which answers on port 25 with `220 anydo-hostserver.subnet05110854.vcn05110854.oraclevcn.com ESMTP`. Detail in [`submit-india-cybercrime.md`](submit-india-cybercrime.md).

## Not yet started

| Channel | Why it matters |
|---|---|
| **Demand letter to `info@zaymariconic.com`** | The only route to the unpaid 7–10k. A takedown cannot recover money. Fill the placeholders in [`DEMAND-LETTER.md`](DEMAND-LETTER.md) first. |
| **Zaymar Iconic Company itself** | They own the brand and the domain. Their objection to a third party running their site on stolen code will move the operator faster than any form, and only *they* hold trademark rights — which is what a domain complaint requires. |
| **Saudi Arabia** | The operator and the company are Dammam-based. There are local IP and telecom complaint routes; not researched here, and no portal will be guessed. Say the word and I'll verify the correct authority. |
| **India — cybercrime.gov.in** | Drafted and assessed in [`submit-india-cybercrime.md`](submit-india-cybercrime.md). It is an MHA/I4C **police** intake routed to a State/UT cyber cell, not a removal channel, and it needs a valid Indian mobile number to register. Worth filing **only if the intermediary is in India or is an Indian national** — an FIR reaches people, not servers. |
| **Counsel** | A demand letter on a lawyer's letterhead produces host action faster than self-filed forms, and is the only path to damages. |

## Google — filed. Three things to check in the dashboard

Sign in at https://reportcontent.google.com/dashboard?product=1 — that is where the status of your request lives.

1. **Did both URLs go in?** One URL per line. If you listed only `https://zaymariconic.com/`, then `https://www.zaymariconic.com/` is still indexable, and it serves a byte-identical copy of the same document (verified 2026-12-28, SHA-256 `ced2ee0c…`, 1,920,093 bytes). File it as a second request if it is missing.
2. **Note any reference number and the date.** That is what makes a follow-up credible later.
3. **Watch for a counter-notification.** Google forwards your notice to the site owner, who can respond to it — see [`submit-google-search.md`](submit-google-search.md). Do not expect silence to mean agreement; it means nobody has answered yet.

Understand the ceiling on this route. A Google delisting changes what appears in Google Search. It does not touch the file on the server, does not touch Bing and the indexes Bing supplies to Yahoo, DuckDuckGo, Siri and Spotlight, does not stop the site being shared by WhatsApp or linked from a business card, and does not recover the unpaid development fee. The page measured at 1,920,093 bytes and `Last-Modified: Fri, 25 Dec 2026 14:50:21 GMT` today is the same page that was live before you filed.

## Evidence frozen — done 2026-12-28

The Internet Archive now holds its own copy of the infringing page, timestamped `Mon, 28 Dec 2026 01:14:41 GMT`, and it is the first capture that domain ever had. Full detail and verification in [`evidence/wayback-2026-12-28.md`](evidence/wayback-2026-12-28.md).

Re-checked at the same time, the page is **still live and unchanged**: both hostnames return HTTP 200, `server: nginx`, `content-length: 1920093`, `last-modified: Fri, 25 Dec 2026 14:50:21 GMT`, SHA-256 `ced2ee0c…`. A records still point at `84.13.151.89` (Oracle), nameservers at Cloudflare.

## GoDaddy — send failed at their edge

Not a form error on your side. `POST https://legalportal.godaddy.com/api/v1/submit/ipclaims` returned **403** with an HTML body, which the app tried to `JSON.parse` — hence `Unexpected token '<', "<html> <h"... is not valid JSON`. At the moment of the failure every required field was populated, certification ticked, signature present, reCAPTCHA token issued. A later read of the same tab showed the form **reset to blank** — so nothing is waiting in that browser any more.

Cause is their bot/WAF layer refusing the automated browser session. I will not work around a block on a legal filing. To retry from your own normal browser, paste [`godaddy-paste.txt`](godaddy-paste.txt) into the Description box and follow the refill order in [`submit-godaddy.md`](submit-godaddy.md). If it 403s again, drop the route — GoDaddy hosts nothing here, so the best outcome was always "forwarded to the registrant, logged".

## Cloudflare — intake refuses this domain, and there is no email fallback

The form rejected the URL outright:

> A URL contains a domain that is not active on Cloudflare: zaymariconic.com

That is a network check, not a data-entry problem — no amount of filling fixes it. Consistent with what we measured: the domain's nameservers are `april.ns.cloudflare.com` / `moura.ns.cloudflare.com`, but the A record resolves to `84.13.151.89`, which is Oracle space rather than Cloudflare's, and the responses carry `server: nginx` with no `cf-ray` or `cf-cache-status` header. Cloudflare is resolving this name, not serving this content.

Their [abuse approach](https://www.cloudflare.com/trust-hub/abuse-approach/) says the forwarding mechanism — send the complaint to the host and the operator, give the host the origin IP — applies to sites using their reverse-proxy and CDN services, and that "Cloudflare cannot remove from the Internet content that it does not host." Their [reporting-abuse page](https://www.cloudflare.com/trust-hub/reporting-abuse/) also rules out the obvious workaround:

> "Cloudflare is generally unable to process complaints submitted to us by email. If you email us a complaint, you will likely receive an automated response directing you to use the abuse reporting form instead."

The remaining categories do not fit either: Registrar applies only if Cloudflare registered the domain (GoDaddy did), and reports that reference only a domain name are declined outside that category. **Treat this channel as closed.** The Oracle notice is what reaches the party that hosts the file, and the value Cloudflare would have added — a forwarded copy to the operator — is what the demand letter does directly.

## What is not available

A UDRP/SURS domain seizure. The domain was registered **2026-01-10**, months before this work existed, and those procedures require **trademark** rights in the disputed name — which belong to Zaymar Iconic Company, not to you. You can get the page removed; you cannot take the domain.
