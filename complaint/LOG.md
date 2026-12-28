# Filing log

Dates computed from Monday 28 December 2026 as the send date. Business days exclude weekends only — Saudi and Indian public holidays in this window will push real response times further.

| Sent | Channel | To | What went | Proof to keep | Next step |
|---|---|---|---|---|---|
| 2026-12-28 | **Oracle Cloud** (host) | `domain-contact_ww_grp@oracle.com` | [`DMCA-NOTICE.md`](DMCA-NOTICE.md) + evidence attachments | the sent email, with headers | **by Mon 11 Jan 2027** — if no acknowledgement, reply to your own message asking for a case reference |
| 2026-12-28 | **GoDaddy** (registrar) | `copyrightclaims@godaddy.com` | [`GODADDY-EMAIL.md`](GODADDY-EMAIL.md) body | the sent email | **by Mon 04 Jan 2027** — chase if silent; ask whether the registrant was notified |
| 2026-12-28 | **Google Search** | reportcontent.google.com | § 512(d) removal request | reference number from the [dashboard](https://reportcontent.google.com/dashboard?product=1) | confirm whether **both** hostnames are on the request |
| — | **Bing** | webmaster DMCA form | **not filed** | — | rebuild from [`bing-paste.md`](bing-paste.md) |

Entries above are recorded as you reported them. I cannot read your mailbox, so nothing here is independently verified by me — save the three sent messages into `complaint/sent/` (File → Save As → `.eml`, or drag from Mail) so the packet carries its own proof of service dates rather than relying on a screenshot.

## Do now, takes a minute

1. **Save the sent copies** into `complaint/sent/`. A DMCA notice is only as good as your ability to prove the date it was received.
2. **Check the Google request covers `www`.** Google delists per URL. `https://www.zaymariconic.com/` serves the identical document — SHA-256 `ced2ee0c…`, 1,920,093 bytes — so if only the apex was listed, that copy is still in the index.
3. **Note the reference numbers** from Oracle and GoDaddy replies in this table as they arrive.

## Monitoring

The page has not changed yet, and that is expected within hours of a host notice. Re-check and record the hash:

```bash
for h in zaymariconic.com www.zaymariconic.com; do
  curl -s "https://$h/" | shasum -a 256
done
```

`ced2ee0c8f99a8b5753bec27474c7bd29378bef45c1df4dbd6d9af886c286b4e` = unchanged. Anything else = they edited or replaced it, and you want a **second Internet Archive capture of the new state** immediately, because a modified page invites the argument that the copy was coincidental.

Watch for a **counter-notification**. Both the host and Google can pass one to you; if one arrives, respond in writing and get counsel before it expires — do not negotiate by WhatsApp.

## Still open, in priority order

| # | Item | Why it is the highest-value thing left |
|---|---|---|
| 1 | **Bing** | Google's delisting does nothing for Bing, and Yahoo, DuckDuckGo, Siri and Spotlight suggestions all run on Bing's index. [`bing-paste.md`](bing-paste.md) makes this a five-minute job. |
| 2 | **Zaymar Iconic Company** | They own the brand, the domain and — critically — the **trademark rights you do not have**. A company complaining that a third party built their site on stolen code and unlicensed brand assets moves the operator faster than any form, and is the only thing that could ever touch the domain. Contact details for them are in the screenshots; use their official channels, not the operator's. |
| 3 | **Demand letter** | [`DEMAND-LETTER.md`](DEMAND-LETTER.md) is the only route to the unpaid fee; every takedown above recovers nothing. Fill the two placeholders (intermediary name, currency) first. Mail is reachable: `zaymariconic.com` has MX `10 mail.zaymariconic.com`, so `info@` on that domain resolves to their own server at the same Oracle address. **Do not use `info@zymaar.com` — that domain is not registered** (RDAP 404, no NS/MX records), so mail to it bounces. |
| 4 | **India — cybercrime.gov.in** | An MHA/I4C police intake, forwarded to a State/UT cyber cell; it cannot touch Oracle, GoDaddy or Cloudflare. Filing is worth it **only if the intermediary is in India or holds an Indian passport**, because an FIR reaches a person rather than a server. Assessment, the portal's own rules and the honest framing of the offence: [`submit-india-cybercrime.md`](submit-india-cybercrime.md). |
| 5 | **Saudi Arabia** | The company and the operator are Dammam-based, so the local consumer/comms routes can matter more than US forms. I have not verified which authority is correct and will not guess a portal — say the word and I'll research it properly. |
| 6 | **Counsel** | A letter on a law firm's letterhead produces host action faster than anything filed here, and is the only path to money. |

## Closed

**Cloudflare.** Their intake rejected the domain — `A URL contains a domain that is not active on Cloudflare` — because the A record points at Oracle unproxied, and their policy declines email substitutes. Not recoverable, not worth more time.
