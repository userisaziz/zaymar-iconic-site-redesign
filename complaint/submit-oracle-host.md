# Oracle Cloud — host takedown (do this one first)

The page is served from Oracle Cloud, so Oracle is the only party that can actually remove it.
Cloudflare is DNS-only here (no `cf-ray` header) and GoDaddy is only the registrar.

**Route A — email. This is the only working channel; there is no Oracle abuse web form. It also keeps a timestamped record.**
- To: `domain-contact_ww_grp@oracle.com`
  (RIPE abuse-mailbox for `ORG-OSA29-RIPE` / Oracle Svenska AB, which holds netblock `84.12.0.0 - 84.13.255.255` containing `84.13.151.89`)
- Subject: `DMCA Takedown Notice — zaymariconic.com (84.13.151.89) — unlicensed reproduction of my front-end source`
- Body: paste [`DMCA-NOTICE.md`](DMCA-NOTICE.md) in full.
- Attach: `evidence/comparison.md`, `evidence/wayback-2026-12-28.md`, `evidence/2026-12-28-zaymariconic-com-snapshot.html.gz`, `hashes.txt`, `LICENSE`.
- Insert this paragraph above the signature, so the request is framed inside their own policy:

  > I am asking Oracle, as the hosting provider for `84.13.151.89`, to disable access to the material identified in section 3 — the inline stylesheet and markup served at `https://zaymariconic.com/` and `https://www.zaymariconic.com/` — or to forward this notification to the tenant operating that instance with a request that they remove it. Your Cloud Services Agreement reserves the right to take remedial action for an Acceptable Use Policy violation, "including removing or disabling access to material that violates the policy." I am not asking Oracle to adjudicate ownership; the evidence is documentary and attached. Please confirm receipt and a case reference.

**Route B — there is no public Oracle abuse web form.** `https://www.oracle.com/legal/abuse/` returns **404** ("Page not found | Oracle"), verified 2026-12-28 both by direct request and by loading it in a real browser. `/legal/dmca/`, `/corporate/legal/abuse/`, `/cloud/legal/` and the OCI docs abuse page are 404 too. Do not go hunting for a portal; Route A is the channel.

What Oracle runs instead is an **abuse Service Request** inside the customer's own OCI console, under the category *Account Provisioning, Billing, Termination and Abuse and Cloud Account Administration*. That is a customer-support path: it requires an Oracle account and a tenancy, which you do not have as a third-party complainant. It is where the operator's own support tickets go, not where you file.

If you want a second address on the email, `domain-contact_ww_grp@oracle.com` is the only Oracle contact this evidence chain actually supports — it is the abuse mailbox published in the RIPE database for the organisation holding the netblock, maintained by `ORCL-MNT`, role *Domain Administrator*. Nothing here is guessed, and I could not extract an entry from the U.S. Copyright Office [DMCA Designated Agent Directory](https://www.copyright.gov/dmca-directory/) — its search page renders an empty shell in this browser, so no agent record is quoted below.

**Useful leverage — Oracle's own contract language.** From the live Oracle Cloud Services Agreement ([PDF](https://www.oracle.com/contracts/docs/cloud_csa_online_v062223_dk_eng.pdf), fetched 2026-12-28), quoting what the extracted text contains:

> "we have the right to take remedial action if the Acceptable Use Policy is violated, and such remedial action may include **removing or disabling access to material** that violates the policy."

The same agreement lists, among Oracle's termination rights, that "You are using or using the Services to commit an illegal act" and "there is a violation of the Acceptable Use Policy". Cite the clause in the email — it tells the abuse desk that removal of specific material is inside their own policy, not a request for them to judge a copyright case.

**Follow-up:** if there is no acknowledgement within 10 business days, reply to your own email asking for a case number, then escalate to the registrar email in [`GODADDY-EMAIL.md`](GODADDY-EMAIL.md) and the search delistings in [`submit-google-search.md`](submit-google-search.md) and [`submit-bing.md`](submit-bing.md). Cloudflare is no longer an escalation target — their intake refuses this domain, see [`STATUS.md`](STATUS.md).
