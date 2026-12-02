# Room to Thrive v5

## 1. The site is now split into pages
Each page has its own address, title, description and canonical link, and all of them are in the sitemap.

| Address | What is on it |
|---|---|
| `/` | Hero, "What do you need today?" cards, "Where would you like to start?" |
| `/seminars` | Parent seminars, registration, waitlist and cancel links |
| `/benefits` | Benefits helper, letter generator, U.S. government help |
| `/find-help` | Help near you, outings, U.S. provider search, Charlotte, schools, outside the U.S. |
| `/guides` | Family handbook, diagnosis, therapies, communication, school, daily life, community, resource library, research |
| `/help` | Ask for help (assistant chat), email us |
| `/family-support` | **New**: family support requests (see below) |
| `/about` | About us, privacy, more languages |

- Moving between pages happens instantly without a reload, and Back and Forward work. Keyboard focus moves to each page's heading.
- Old links such as `/#therapies` or `/#seminars` still work: they open the right page and scroll to that section.
- Seminar emails now link to `/seminars#cancel-…`. Older links still work.
- `/guides/` redirects to `/guides`. Unknown addresses show a friendly 404 page with links.
- The current page is marked in the menu.

## 2. Family support requests (new)
Families going through a hard time can ask for help with one specific cost.

- **How giving works:** approved stories show a button to the family's own fundraiser on a platform such as Help Hope Live, GoFundMe or GiveSendGo. Room to Thrive never receives or holds money.
- **The form asks for:**
  - the family's details
  - the type of cost and the amount
  - a private explanation
  - whether the child gets SSI or Medicaid
  - a public title and story, and an optional fundraiser link
- **Three documents are required:** proof of the child's need, proof of the cost, and proof of parent or guardian status. Families can add up to 3 more. Files may be PDF, JPG, PNG or WebP, up to 10 MB each and 30 MB in total. The server checks each file's real type, not only its name.
- **Precautions:**
  - **Benefits:** a notice on the form explains that cash gifts can affect SSI or Medicaid, and points families to Help Hope Live, ABLE accounts, special needs trusts and the Benefits helper.
  - **Taxes:** donors are told that gifts are usually not tax-deductible.
  - **Privacy:** the form tells families what to leave out of the public story. The AI review also flags any of these details it finds.
  - **Consent:** families tick three consent boxes before sending.
  - **Spam:** the form has a hidden spam trap and allows 3 requests per day per connection.
- **Documents are private:**
  - They are stored in the database in chunks and are never public.
  - They can be downloaded only by the editor, as attachments.
  - They are encrypted with AES-GCM when `DOCUMENT_KEY` is set.
  - They are deleted 90 days after a decision, or straight away when a family withdraws.
- **Family status page:** each family gets a private link (`/family-support#status-…`) to check their request or withdraw it. The family receives emails when the request is received, approved, declined or needs more information. The team inbox (`EMAIL_REPLY_TO`) gets a notice for each new request.
- **Editor review panel (visible only to you):**
  - Open each request, download its documents and click **Run AI review**.
  - The AI reads the documents and reports on each one: what it appears to be, whether the names match, whether it supports the need, the dates, and what to look at. It also checks the amount against the bill, lists missing documents, flags privacy problems in the public story, adds a benefits note and suggests a next step.
  - The AI never decides. You do.
  - You can edit the public title and story, add the fundraiser link and a note to the family, then approve, decline, ask for more information or close.
  - Approving needs a fundraiser link, plus either an AI review or a tick saying you checked the documents yourself.
- Everything for families is in English, Spanish and French. The editor panel is in English.

## To go live
1. Run the new migration: `drizzle/0006_support_requests.sql`. If you have not yet run 0003 to 0005, run those first.
2. Set `DOCUMENT_KEY` to 32 random bytes in base64, for example from `openssl rand -base64 32`. Keep it safe: without it, stored documents cannot be opened.
3. `OPENAI_API_KEY` (already used by the chat) powers the AI review. `RESEND_API_KEY`, `EMAIL_FROM` and `EMAIL_REPLY_TO` power the emails.
4. Optional: add a daily cron trigger. The Worker has a `scheduled` handler that deletes expired documents. They are also cleaned up every time you open the review panel.
5. Before you launch, have a lawyer or accountant look at the page. You are collecting identity and medical documents and promoting fundraisers, which can bring state charitable-solicitation and privacy rules into play.
