# CR-017 DMARC proposal

**Not applied. DNS was not changed.**

Checked on 16 December 2026 with public DNS:

- `dig TXT _dmarc.10pointstudios.com` returned no record.
- Nameservers are `dns1.registrar-servers.com` and `dns2.registrar-servers.com`.
- The apex has an SPF TXT record: `v=spf1 include:spf.efwd.registrar-servers.com ~all`. This proposal does not change SPF.
- The website A records are GitHub Pages addresses. Mail DNS and web hosting are separate, and this draft does not change either.

Proposed record, for Scott to edit before anyone publishes it:

| Field | Value |
| --- | --- |
| Host | `_dmarc.10pointstudios.com` |
| Type | TXT |
| Value | `v=DMARC1; p=none; rua=mailto:<report address unknown>` |

`p=none` would monitor and would not reject or quarantine mail. The `rua` mailbox is unknown. The angle-bracket text is not a real address and must not be copied into DNS. Scott needs to replace it with a mailbox he controls, then someone can publish the TXT record. This pull request does not publish it.
