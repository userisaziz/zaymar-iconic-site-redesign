# GoDaddy — https://legalportal.godaddy.com/abuse

**Pre-filled 2026-12-28** at `legalportal.godaddy.com/abuse/ipclaims/copyright`, after you signed in: Domain `zaymariconic.com`, First/Last name, Country `India`, Email, and a full description carrying the measured evidence and a note that the origin is Oracle Cloud. **Left for you:** Street Address, State, City, Phone (all required, none of which I have), the certification checkbox, the Digital Signature field, and Send Report.

**Expect a rejection, in their own words**, shown under the Domain field:

> "We are only able to process DMCA copyright claims against websites **hosted by GoDaddy**. This is not the same as a domain being registered at GoDaddy. If the website is not hosted by GoDaddy we will be unable to process a DMCA copyright claim."

So submitting here is a record-keeping step at best. If you want GoDaddy to act on the **domain** rather than the page, the registrar route is the Copyright Agent listed at https://www.godaddy.com/legal/agreements/trademark-copyright-infringement — read the mailing address from that page directly; it blocks automated fetching, so it is not reproduced here rather than guessed.

**What to expect from the registrar:** GoDaddy is the registrar for `zaymariconic.com` (WHOIS shows GoDaddy.com, LLC with Domains By Proxy privacy). Registrars do not host content and generally will not suspend a domain over a copyright claim; their standard response is to forward the notice to the registrant and log it. File it as a documented third notice and to put the account holder on record — not as the takedown.

| Form field | What to enter |
|---|---|
| Type of complaint | Intellectual property / copyright infringement |
| Domain in question | `zaymariconic.com` |
| URL | `https://zaymariconic.com/` |
| Your relationship to the work | Copyright owner and author |
| Full name | Abdul Aziz |
| Email | azizadnan370@gmail.com |
| Phone / address | include them; GoDaddy rejects anonymous or unverifiable complainants more often than the others |
| Description | Paste section 1 and section 3 of [`DMCA-NOTICE.md`](DMCA-NOTICE.md). |
| Evidence summary | 99.9% verbatim line overlap between my stylesheet and the inline `<style>` block on the reported page; a 3,854-line uninterrupted run; 57 of my private design comments reproduced; 10 of 10 embedded images byte-identical by SHA-256; identical `<title>` and meta description. Page `Last-Modified: Fri, 25 Dec 2026 14:50:21 GMT`. My demo was sent on 22 December 2026 for evaluation only. |
| Relief requested | Forward this notice to the registrant and record it against the domain. Escalate under your abuse policy if the infringing content remains after the host notice. |
| Not claimed | The registrant's or Zaymar Iconic Company's trademarks, logo, business details, and any third-party stock photography. |
| Signature | Abdul Aziz |

**Ask for a case/reference number and keep it.** If Oracle and Cloudflare both stall, the reference numbers are what make a follow-up from a lawyer or a small-claims filing credible.

---

## Later on 2026-12-28 — the send failed, then the form reset

The submit attempt returned **HTTP 403** from `POST /api/v1/submit/ipclaims` with an HTML body, which the app fed to `JSON.parse` — that is the `Unexpected token '<', "<html> <h"... is not valid JSON` message on screen. It was not a field error: every required field was populated, the certification was ticked, the signature present, and a reCAPTCHA token issued.

A later read of the same tab shows the form **blank again** — Domain, names, address, City, State, Phone, Email, Description all empty, Country back to "Select one", certification unchecked. So the earlier note here ("draft is still intact in the tab") is no longer true. Something re-mounted the form after the failed send. Do not assume anything is still on that page.

## Refill order

Paste the whole notice from [`godaddy-paste.txt`](godaddy-paste.txt) — it is plain text, one block, nothing to strip. It now also carries the Internet Archive corroboration paragraph, which the version you first pasted did not have, and says a parallel notice **is being served** on Oracle rather than *has been* — nothing has been sent yet, and this text goes under a certification.

| Field | Value |
|---|---|
| Complaint type | Copyright (DMCA) — not Hosting |
| Domain | `zaymariconic.com` |
| First / Last name | `Abdul` / `Aziz` |
| Name of copyright owner | leave blank — it is you |
| Company name | leave blank |
| Street / City / State / Country | retype what you used; Country `India`. I am deliberately not storing the street line in this public repository. |
| Phone | retype |
| Email | `azizadnan370@gmail.com` |
| Description of issue | paste `godaddy-paste.txt` |
| Certification checkbox | **yours** |
| Digital Signature | **yours** — `Abdul Aziz` |
| reCAPTCHA | **yours** — it re-issues a fresh challenge after a reset |
| Send Report | **yours** |

If it 403s again from your own browser, stop. GoDaddy hosts nothing here, so this route was only ever a logged, forwarded notice — and the send that actually removes the page is the email in [`submit-oracle-host.md`](submit-oracle-host.md).

## Use the email channel instead — and note that I under-called registrar powers

Their [Trademark / Copyright Infringement](https://www.godaddy.com/legal/agreements/trademark-copyright-infringement) page (last revised 5/28/2026), section B, names two routes and not the one that failed:

- email to **`copyrightclaims@godaddy.com`**, with the words **"Copyright Claim"** in the subject line — full ready-to-send draft in [`GODADDY-EMAIL.md`](GODADDY-EMAIL.md)
- a web form at **`https://supportcenter.godaddy.com/ipclaims`** — a different portal from `legalportal.godaddy.com/abuse/ipclaims`
- postal: `Copyright Agent, GoDaddy, 100 S. Mill Ave, Tempe, AZ 85281 USA`

The same section says something the line above ("only ever a logged, forwarded notice") got wrong. Quoted from that page:

> "While GoDaddy is investigating the claim, GoDaddy, at its sole discretion and without any legal obligation to do so, may notify the alleged infringer it will **lock down the domain name(s), redirect the DNS**, and/or if it is solely stored on a GoDaddy server, temporarily remove or deny access to the allegedly infringing material."

Domain lockdown or DNS redirection takes the site offline for visitors even though the files sit on Oracle's servers, because visitors never reach the origin. That is real leverage, granted entirely at their discretion and with no obligation attached — so it is worth asking for in their own words, which section 7(c) of the draft does.
