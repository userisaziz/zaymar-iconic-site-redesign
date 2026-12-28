# Oracle Cloud — host takedown (do this one first)

The page is served from Oracle Cloud, so Oracle is the only party that can actually remove it.
Cloudflare is DNS-only here (no `cf-ray` header) and GoDaddy is only the registrar.

**Route A — email (fastest, keeps a timestamped record)**
- To: `domain-contact_ww_grp@oracle.com`
  (RIPE abuse-mailbox for `ORG-OSA29-RIPE` / Oracle Svenska AB, which holds netblock `84.12.0.0 - 84.13.255.255` containing `84.13.151.89`)
- Subject: `DMCA Takedown Notice — zaymariconic.com (84.13.151.89) — unlicensed reproduction of my front-end source`
- Body: paste [`DMCA-NOTICE.md`](DMCA-NOTICE.md) in full.
- Attach: `evidence/comparison.md`, `evidence/2026-12-28-zaymariconic-com-snapshot.html.gz`, `hashes.txt`.

**Route B — Oracle abuse web form**
Oracle also runs a compliance/abuse intake at `https://www.oracle.com/legal/abuse/`. If you use it, the fields map as follows.

| Form field | What to enter |
|---|---|
| Your role | Copyright owner |
| Full name | Abdul Aziz |
| Email | azizadnan370@gmail.com |
| Country | India |
| Infringing URL / IP | `https://zaymariconic.com/` and `84.13.151.89` |
| Type of abuse | Copyright infringement (DMCA) |
| Description of your work | Original front-end source: a 1,594-line bespoke stylesheet (design system) and the HTML structure of a website redesign, created 20–21 December 2026. |
| Where the original is | `https://github.com/userisaziz/zaymar-iconic-site-redesign` |
| Why it infringes | 99.9% of my stylesheet appears verbatim in their inline `<style>` block, including a 3,854-line uninterrupted run and 57 of my private design comments; all 10 embedded images are byte-identical to my asset files by SHA-256. Sent as an evaluation demo on 22 December 2026; never licensed, never paid. |
| Scope limits | I do not claim the company's name, logo, business details, or any Pexels/Pixabay stock photography. |
| Signature | Abdul Aziz |

**Follow-up:** if there is no acknowledgement within 10 business days, reply to your own email asking for a case number, then escalate to Cloudflare and Google.
