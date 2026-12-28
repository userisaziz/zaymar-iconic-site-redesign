# Cloudflare DMCA — https://abuse.cloudflare.com/dmca

**Pre-filled on 2026-12-28** in the in-app browser. Filled: your full name, copyright holder name, email (both fields), title, Country = India, the infringing URL, the full evidence description, and user agent. **Left for you:** Address, City, State/province, Telephone (I do not have them), the § 512(f) checkbox, the digital signature, the Turnstile challenge, and Submit.

**Publishing warning from the form itself:** nearly every field carries the note *"This field may be released by Cloudflare to third parties such as the [Lumen Database](https://lumendatabase.org/)."* Lumen is a public, searchable archive of takedown notices run by the Berkman Klein Center. Once submitted, your name, email, postal address, telephone and this description are permanently public and indexed, and Cloudflare states it forwards the report **in full, unredacted** to the hosting provider and the website owner. That is the normal cost of a DMCA notice — but it is why the text below names only your work and not the intermediary.

**Reality check before you file:** this domain resolves straight to an nginx origin at `84.13.151.89`; there is no `cf-ray` or `cf-cache-status` header, so Cloudflare is providing **DNS only**, not proxying the content. Cloudflare's DMCA intake is built around material served through its network. They can still act on a domain in their system, and the form has "forward my report to the website hosting provider" and "to the website owner" pre-ticked and locked on, which is the useful part — expect a narrower response than from the host. File it anyway; do not treat it as the takedown.

| Form field | What to enter |
|---|---|
| URL of the infringing content | `https://zaymariconic.com/` |
| Which best describes you | I am the copyright owner |
| Full name | Abdul Aziz |
| Company (optional) | leave blank, or your freelance/trading name if you have one |
| Email | azizadnan370@gmail.com |
| Country | India |
| Describe the copyrighted work | Original front-end source created 20–21 December 2026: a bespoke 1,594-line stylesheet implementing a design system (tokens, type scale, spacing, layout geometry, motion, inline design commentary) plus the HTML document structure and class-naming scheme of a website redesign. |
| Where can we see the original | `https://github.com/userisaziz/zaymar-iconic-site-redesign` |
| Why are you sure it is infringing | Measured, not assumed: 1,592 of my 1,594 non-blank stylesheet lines (99.9%) appear verbatim in the inline `<style>` block of the reported page, including one uninterrupted run of 3,854 lines. 57 of my private working comments are reproduced verbatim, e.g. `palette — measured from WhatsApp brand sheet (1280×853)`. The `<title>` and meta description are character-identical to my file. All 10 base64 images embedded in the page are byte-identical to my asset files by SHA-256. I sent the file as an evaluation demo on 22 December 2026; no licence was granted and no payment was made. |
| Anything else the agent should know | I do not claim the site owner's trademarks, brand artwork, business registration details, or Pexels/Pixabay stock photography. My claim is limited to my stylesheet and markup. The origin server is Oracle Cloud at `84.13.151.89`; a parallel notice has been sent there. |
| Good-faith / perjury statements | Tick both. They are statutory under 17 U.S.C. § 512(f) — misrepresentation is actionable, which is why the claim above is scoped and numeric. |
| Electronic signature | Abdul Aziz |

## Outcome 2026-12-28 — the form refused the domain

The DNS-only caveat above turned out to be fatal, not merely narrowing. On submission the form returned:

> A URL contains a domain that is not active on Cloudflare: zaymariconic.com

That is a check against their own network, so completing the address fields and the signature changes nothing. The "forward my report to the hosting provider and to the website owner" options never came into play because the report was not accepted in the first place.

Their [reporting-abuse](https://www.cloudflare.com/trust-hub/reporting-abuse/) page also closes the fallback I would otherwise suggest: *"Cloudflare is generally unable to process complaints submitted to us by email. If you email us a complaint, you will likely receive an automated response directing you to use the abuse reporting form instead."* Physical mail to their Legal Department is described as causing "significant delays".

**Do not spend more time here.** Send the same notice to Oracle per [`submit-oracle-host.md`](submit-oracle-host.md), which is the host of record and the party that can delete the file.
