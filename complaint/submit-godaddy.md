# GoDaddy — https://legalportal.godaddy.com/abuse

**Verified on 2026-12-28 while pre-filling:** the portal loads without a login, but every "Create Report" button is gated behind a GoDaddy SSO sign-in (`sso.godaddy.com/?app=legalportal`) and a reCAPTCHA challenge, so it cannot be completed by automation. GoDaddy's own category text also reads *"Infringement of copyrighted or trademarked content **hosted on GoDaddy's servers**"* — this site is hosted on Oracle Cloud, so that intake is the wrong door for a takedown.

**Use these instead:**
- GoDaddy's published copyright route: https://www.godaddy.com/legal/agreements/trademark-copyright-infringement — it lists the DMCA submission instructions and the mailing address for the **Copyright Agent, GoDaddy.com, LLC**. Read the address from that page directly; it blocks automated fetching, so it is not reproduced here rather than guessed.
- The host, which can actually remove the page: [`submit-oracle-host.md`](submit-oracle-host.md).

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
