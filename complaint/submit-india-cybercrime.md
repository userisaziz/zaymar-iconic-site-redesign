# India — National Cyber Crime Reporting Portal (cybercrime.gov.in)

Checked in a real browser on 2026-12-28. Page footer: "Website Content Managed by Ministry of Home Affairs, Govt. of India … Last Updated : 21-12-2026 Version 2.0". Social handles point at **CyberDost / I4C** (Indian Cyber Crime Coordination Centre, MHA).

**Read this first: it is a police complaint intake, not a takedown channel.** Nothing on this portal removes a page, a domain or a file. Its own FAQ says where complaints go:

> "The complaints reported on the portal shall be handled by the concerned State/UT police authorities based on your selection of State/ UT while reporting the complaint."

So the only thing an Indian cyber cell can do is investigate **a person it can reach**. It has no authority over Oracle Cloud, GoDaddy or Cloudflare, and no practical way to serve an order on any of them.

## What the portal says it accepts

From https://cybercrime.gov.in/faq, verbatim:

> "This portal caters all types of Cybercrime complaints including complaints pertaining to online, Child Sexual Exploitative and Abuse Material (CSEAM) or sexually explicit content such as Rape/Gang Rape (RGR) content and other cyber crimes such as mobile crimes, online and social media crimes, online financial frauds, ransomware, hacking, cryptocurrency crimes and online cyber trafficking."

Two intake sections: **Report Crime related to Women/Child**, and **Report Other Cybercrimes** — "you will be able to report the complaint by selecting appropriate category and sub-category". **Copyright, source-code theft and unpaid-invoice disputes are not named anywhere in that taxonomy.** The nearest fit is "online and social media crimes" / an "other" sub-category, and the facts have to be stated truthfully (see the warning below).

## Mechanics, as published

| Step | What the FAQ states |
|---|---|
| Registration | "Initially, register yourself using your name and valid **Indian mobile number**. You will receive a One Time Password (OTP) on your mobile number. The OTP remains valid for 30 minutes only." An Indian mobile number is a hard requirement — there is no non-India path. |
| Mandatory fields | "fields marked with a red asterisk (*) are mandatory … your name, phone number, email address, details of the complaint and necessary information supporting the complaint." |
| Evidence | Uploads get a hash: "Hash value acts as a unique fingerprint/ number to a digital file you upload as evidence in the portal … will ensure the integrity of digital evidence." My [`hashes.txt`](hashes.txt) SHA-256 values are the same kind of fingerprint, so the two records cross-check. |
| Receipt | "you will receive a SMS and an e-mail with a **complaint reference number** on your registered mobile number and e-mail id." |
| Tracking | `/check-status` — "The complainant will receive a acknowledgement number which can be used to track the progress of the complaint." |
| Withdrawal | "Complaint filed under REPORT Cybercrime section can be withdrawn **before it is converted into FIR**." That sentence is also the confirmation that conversion into an FIR is the intended path. |
| Anonymity | Anonymous reporting exists **only** for the Women/Child RGR category, not for this. |
| False information | "Providing false information could make complainant liable to penal action as per the Indian Penal Code." |
| Helpline | 1930 is on the homepage for **financial cyber fraud**. Not this. |

## The one question that decides whether to file

**Where is the intermediary physically, and what passport does he hold?** The portal's value rises and falls entirely on that answer, because an FIR reaches people, not servers.

From the four screenshots in [`screenshots/`](screenshots):

- He writes Hindi/Urdu in Latin script, and the user writes back in the same register. That is consistent with either north India or a Pakistani/Indian expat in the Gulf — it does not prove either.
- Chat 3, Wednesday 17:53: *"Mai boltu adnan bhaiya **yaha pe** jo website banaya usse thoda kaam hai uske baad aapku details detu"* — "the website made **here** still needs some work". "Yaha" (here) most naturally means where he is, and the whole thread is about a Dammam company. If he is an Indian national on a Saudi work visa, an Indian FIR still reaches him: family address, passport, police verification at exit. If he is in India, this becomes the fastest lever in the entire packet.
- Chat 4, 05:28–05:29: *"Pehle malum hota use karte bole to ni bhejta tha ye"*, *"Puch k use karna tha kuch b ni bolta tha"* — the user confronting him after he deployed the demo without asking, and his side never denying the copy. That admission-in-context is the most useful evidence in the file, and it is the reason a police complaint is worth considering at all: this is not a stranger scraping CSS, it is a named person the user sent the file to.

**If he turns out to be resident in Saudi Arabia and not an Indian national, do not file here.** The portal will generate an acknowledgement number and a dead end.

## Do not overstate the offence

The code was **sent voluntarily** by its author over WhatsApp. That matters, because the IT Act sections a cyber cell reaches for — §43 and §66, which are about unauthorized access and misuse of a computer — do not obviously fit a file the complainant delivered himself. Framing this as "hacking" to get the complaint accepted would be exactly the false-information exposure the FAQ warns about, and it would poison the credibility of the DMCA notices, which rest on measured, verifiable facts.

The honest characterisation is **criminal copyright infringement plus a money claim**: Copyright Act 1957 §63 (penalty) read with §64, which makes the offence cognizable and lets a Magistrate authorise search and seizure on a complainant's application — that is the section that gives an Indian complaint teeth against a person in India — alongside cheating / criminal breach of trust for the unpaid fee. **Confirm the framing with counsel before filing.** Once an FIR names a person and their address, it cannot be quietly withdrawn later, and anything written in it becomes a permanent public record against you.

## If you file, this is the shape

1. Section: **Report Other Cybercrimes**; pick the closest sub-category rather than inventing one, and put the detail in the free-text narration.
2. State/UT: your own state of residence (that is what the FAQ's routing sentence is built around). Change it only if the accused's address is in a different state and you have reason to file there.
3. Narration, in date order, from [`EVIDENCE.md`](EVIDENCE.md): created 20–21 Dec → demo sent 22 Dec 03:00 IST with the message "Ui demo.." → `Last-Modified: Fri, 25 Dec 2026 14:50:21 GMT` → confronted 28 Dec → page still live.
4. Attach: `evidence/comparison.md`, `hashes.txt`, the Wayback record, and the four chat screenshots. Record the portal's own evidence hash values next to mine.
5. Write the **complaint reference number** into [`LOG.md`](LOG.md) the moment the SMS arrives.

## New measurements, 2026-12-28

Two things surfaced while checking whether an Indian route could even name the right respondent:

- **`info@zymaar.com` does not exist.** RDAP for `zymaar.com` returns **HTTP 404** from Verisign — the domain is not registered — and DNS returns no A, no MX, no TXT and **no NS records** at all. Chat 4 shows the user asking for something to be forwarded to that address. Mail sent there bounces, and it must not appear on the demand letter.
- **`info@zaymariconic.com` is a live mail path on the infringing server.** MX `10 mail.zaymariconic.com` → `84.13.151.89`, and port 25 answers:
  `220 anydo-hostserver.subnet05110854.vcn05110854.oraclevcn.com ESMTP`
  The hostname is an Oracle Cloud VCN default, which independently confirms the host identity used in the Oracle notice. Ports 80, 443, 465, 587 open; 22 filtered. SPF: `v=spf1 a mx ip4:84.13.151.89 include:zeptomail.sa -all` — **zeptomail.sa** is a Saudi transactional-mail service, another data point that whoever runs this operates from Saudi Arabia.
- RDAP for `zaymariconic.com`: registration `2026-01-10T15:40:50Z`, expiry `2029-01-10T15:40:50Z`, last changed `2026-08-18T07:49:41Z`, statuses `client delete/renew/transfer/update prohibited`. Paid to 2029 and locked — which is why a registrar complaint about the *domain* goes nowhere without trademark rights.

## One problem with this folder

This repository is **public** (`private=false` on the GitHub API) and it contains [`screenshots/`](screenshots) — the private WhatsApp thread — plus [`DEMAND-LETTER.md`](DEMAND-LETTER.md). Anyone, including the person being complained about, can download the entire evidence set and the demand before it is served. If you want the demo repo public but the complaint private, the fix is a separate private repository or to move `complaint/` out of git entirely; either way it needs a history rewrite plus a force push, so say the word and I'll do it carefully rather than assume.
