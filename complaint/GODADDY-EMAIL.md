# Email to GoDaddy's Copyright Agent

Verbatim source for everything below: [godaddy.com/legal/agreements/trademark-copyright-infringement](https://www.godaddy.com/legal/agreements/trademark-copyright-infringement), "B. Copyright Claims", page last revised 5/28/2026. Read from the live page in this browser session.

```
To:      copyrightclaims@godaddy.com
Subject: Copyright Claim - zaymariconic.com - unlicensed reproduction of my front-end source code
From:    azizadnan370@gmail.com
Attach:  DMCA-NOTICE.md, evidence/comparison.md, evidence/wayback-2026-12-28.md,
         hashes.txt, LICENSE, screenshots/chat-1..4
```

GoDaddy requires the words **"Copyright Claim"** to appear in the subject line. Send from the same address named in the notice.

---

## Body — replace the four bracketed placeholders, then send

> **Note on the placeholders:** GoDaddy's own list of elements requires "an address, telephone number, and, if available, an electronic mail address at which the Complaining Party may be contacted". I have deliberately not pre-filled your street line or phone number in this file because this repository is public. Fill them in the draft in your mail client, not here.

```text
To the Copyright Agent, GoDaddy.com, LLC:

This is a notification of claimed copyright infringement under 17 U.S.C. 512(c), submitted through the channel specified in your Trademark / Copyright Infringement policy (section B, Copyright Claims).

1. IDENTIFICATION OF THE COPYRIGHTED WORK

I am the author of an original website front-end design and its source code, created 20-21 December 2026, comprising:

  - a bespoke stylesheet of 1,594 non-blank lines implementing a design system (colour tokens, typographic scale, spacing rhythm, layout geometry, responsive breakpoints, motion timing, and my own inline design commentary);
  - the HTML document structure, class-naming scheme and section composition of the associated page;
  - a single-file build of the above, distributed as zaymar.html (1,920,093 bytes).

Work title: Zaymar Iconic Company - website redesign, front-end source and design system.
Date of creation: 20-21 December 2026.
Where the original may be examined, with commit history timestamped to each file's creation metadata and a proprietary all-rights-reserved licence:
  https://github.com/userisaziz/zaymar-iconic-site-redesign
  Stylesheet: https://github.com/userisaziz/zaymar-iconic-site-redesign/blob/main/assets/styles.css

2. IDENTIFICATION OF THE INFRINGING MATERIAL AND WHERE IT IS LOCATED

  https://zaymariconic.com/
  https://www.zaymariconic.com/

Both hostnames serve the same document: 1,920,093 bytes, SHA-256 ced2ee0c8f99a8b5753bec27474c7bd29378bef45c1df4dbd6d9af886c286b4e, response header Last-Modified: Fri, 25 Dec 2026 14:50:21 GMT, served by nginx at origin 84.13.151.89.

The infringing material within those pages is the inline <style> element in the document head (92,615 bytes) and the HTML markup of the page.

The claim is measured, not asserted:

  - 1,592 of my 1,594 non-blank stylesheet lines (99.9%) appear verbatim in that inline <style> block, including one uninterrupted run of 3,854 consecutive lines.
  - 57 of my private working comments appear verbatim, for example "palette - measured from WhatsApp brand sheet (1280x853)" and "the licensed plate is hazier than the sheet's dusk blue".
  - The <title> and <meta name="description"> of the served page are character-identical to my index.html.
  - All 10 images embedded in the page as base64 data are byte-identical by SHA-256 to the asset files in my repository.
  - The served page is the same 1,920,093 bytes as the single-file demo I produced.

An Internet Archive capture made by a third party on 28 December 2026 at 01:14:41 UTC corroborates this state of the page. It was the first capture the Archive held for this domain. Its stored payload decompresses to the same 1,920,093 bytes and the same SHA-256 as the live page and contains my private comments:
  https://web.archive.org/web/20261228011441/https://zaymariconic.com/

Full SHA-256 digests of every item referenced above are attached in hashes.txt, and the automated line-by-line comparison is attached as evidence/comparison.md.

3. HOW THE WORK CAME INTO THE REGISTRANT'S HANDS

I delivered the single-file build to a third party on 22 December 2026 solely as an evaluation demo for a proposed paid development engagement. No licence, assignment or permission to publish was granted, and no payment was received. The page carrying the copied code was deployed on 25 December 2026, three days after the demo was sent.

4. CONTACT INFORMATION

Abdul Aziz
[street address]
[bengaluru, karnataka, india - complete as you wish it recorded]
[telephone number]
azizadnan370@gmail.com
GitHub: userisaziz

5. STATEMENT OF GOOD FAITH

I have a good-faith belief that the use of the material identified in section 2 is not authorized by me, by my agent, or by law.

6. STATEMENT OF ACCURACY, UNDER PENALTY OF PERJURY

I have a good-faith belief that the information in this notification is accurate, and, under penalty of perjury, that I am the owner of, or authorized to act on behalf of the owner of, the exclusive rights that are allegedly infringed.

7. RELIEF REQUESTED

I am asking GoDaddy, as registrar of the domain, to:

  a) forward this written notification to the registrant of zaymariconic.com, as your policy provides upon receipt of an appropriate notification;
  b) record this claim against the domain and the registrant's account;
  c) exercise the measures your policy states are available to you while a claim is under investigation - notifying the registrant that you will lock down the domain name(s) and/or redirect the DNS - and
  d) advise me whether the registrant submits a counter-notification.

I am not asking GoDaddy to remove files from a server GoDaddy does not operate. The origin is Oracle Cloud, and a parallel notice under 17 U.S.C. 512(c)(3)(A) is being served on Oracle's abuse contact for that purpose.

8. MATERIAL I EXPRESSLY DO NOT CLAIM

I make no copyright claim in the trade name, logo or brand artwork of Zaymar Iconic Company; the company's registration number, address or telephone numbers; stock photographs sourced from Pexels or Pixabay and governed by their own licences; webfonts served by Google Fonts; or the operator's JavaScript. I assert no trademark rights in the domain name; those rights belong to Zaymar Iconic Company, not to me. This notice concerns my original stylesheet and markup only.

/s/ Abdul Aziz
Author and copyright owner of the work identified in section 1.
azizadnan370@gmail.com
[date]
```

---

## What this page corrected in my earlier advice

I previously recorded that GoDaddy, as registrar, would merely forward and log the notice. **Their own policy text is stronger than that**, under the same section B:

> "While GoDaddy is investigating the claim, GoDaddy, at its sole discretion and without any legal obligation to do so, may notify the alleged infringer it will **lock down the domain name(s), redirect the DNS**, and/or if it is solely stored on a GoDaddy server, temporarily remove or deny access to the allegedly infringing material."

Locking the domain or redirecting DNS takes the site offline for visitors **even though the content sits on Oracle's servers** — which is exactly the outcome the hosting-only reading ruled out. It is discretionary, not owed, and nothing in the policy promises it for a copyright claim, so this remains a secondary route. But it is no longer a route to skip, and section 7(c) above asks for it in their own words.

Two further points from that page:

- **The portal their policy actually names is different from the one that failed.** Section B directs claims to `https://supportcenter.godaddy.com/ipclaims` or the email above. The 403 came from `legalportal.godaddy.com/abuse/ipclaims`, a separate intake that states it only processes DMCA claims against sites *hosted* by GoDaddy. If you want a web form, try the supportcenter one; the email has no such gate.
- Mailing alternative, if a paper notice is ever needed: `Copyright Agent, GoDaddy, 100 S. Mill Ave, Tempe, AZ 85281 USA`.

## Before you send

1. Replace the four bracketed placeholders and the `[date]`.
2. Attach every file listed at the top. The notice is only effective if it carries all six statutory elements, which it does.
3. Keep the sentence scoping out what you do not claim. The § 512(f) misrepresentation exposure attaches to overbroad notices, and this one is numeric and bounded.
4. Send the Oracle notice first or the same day — that is the route that removes the page. See [submit-oracle-host.md](submit-oracle-host.md).
