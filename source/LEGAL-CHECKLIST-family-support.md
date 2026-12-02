# Family support page: pre-launch legal checklist

I am not a lawyer, and this is not legal advice. It lists what the site already does and the questions to take to a lawyer or accountant. A one-hour review should cover it.

## Already built into the site (v6)
- **No money handling.** Donors give on the family's own fundraiser (Help Hope Live, GoFundMe, GiveSendGo and similar). Empower Inn, LLC never collects, holds or passes on money.
- **Clear disclosures for donors.**
  - The site is run by a company, not a registered charity.
  - Gifts are usually not tax-deductible.
  - Listing a family is not an endorsement or a guarantee.
  - Each platform sets its own rules and fees.
  - Donors are invited to report a concern.
- **Terms that families must accept**, with a required checkbox:
  - They must be 18 or older and the parent or legal guardian.
  - The team may decline any request without a reason, and approval does not guarantee money.
  - The team may edit or remove a story.
  - False documents lead to removal, and the platform may be told.
  - Families are responsible for taxes and benefits reporting. No legal, tax or benefits advice is given.
  - Families are told that OpenAI is used to read documents.
  - Families can withdraw at any time, and documents are deleted after 90 days.
- **Consent checkboxes:** the information is true; documents may be read by the team and an AI tool; the story may be published; the terms are accepted.
- **Benefits warning** about SSI and Medicaid, which points families to Help Hope Live, ABLE accounts and special needs trusts.
- **Privacy:**
  - Documents are private, encrypted when `DOCUMENT_KEY` is set, and only the editor can download them.
  - Documents are deleted automatically.
  - Families get tips on what to keep out of public stories, and the AI review flags privacy problems.
  - The Your privacy section on /about now explains how support requests are handled.
- **A person decides every request.** The AI only helps read the documents.

## Questions for your lawyer
1. **Charitable solicitation rules.** Some states regulate anyone who asks the public for donations, even for individuals. Does listing families and linking to their fundraisers require registration in North Carolina or other states where donors live? Should the page say "We do not solicit donations"?
2. **Terms of Use and Privacy Policy.** Should the terms on the page become a full Terms of Use and Privacy Policy? Ask about state privacy and data breach laws for health and ID documents. HIPAA usually does not apply because you are not a health plan or provider, but confirm this.
3. **Liability.** What happens if a family turns out to be fraudulent, or if a donor complains? Is the disclaimer enough? Does the LLC need general or cyber liability insurance?
4. **Children's information.** Is it enough for parents to consent before a child's story is published? Should you ban photos of children's faces?
5. **AI processing.** Check that the OpenAI terms and data processing agreement fit how you handle documents.
6. **Record keeping.** Is 90 days the right retention period? Do you need to keep any record of a decision, without the documents, for longer?
7. **Platform rules.** Check that GoFundMe, Help Hope Live and GiveSendGo allow third-party sites to link to and describe their campaigns. Linking is normally fine.

## Questions for your accountant
- Empower Inn, LLC receives no donations, so nothing should be reported as income. Confirm this.
- If you ever want donations to be tax-deductible, you would need a 501(c)(3) or a fiscal sponsor. Ask what that would involve.

## Before launch
- [ ] Lawyer review of the page text, the terms and the privacy section
- [ ] Decide whether to publish a full Terms of Use and Privacy Policy
- [ ] Set `DOCUMENT_KEY`, run migration 0006, and test one request from start to finish
- [ ] Confirm the contact address (info@autims.org or info@autism.org?) so donor concerns reach you
