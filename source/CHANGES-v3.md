# Room to Thrive v3 (December 1, 2026)

## Automatic seminar emails
- Confirmation email right after sign-up, in the parent's language (EN/ES/FR) and own time zone, with the join link.
- Waitlist email, and an automatic "a seat opened for you" email when someone cancels.
- Every email has a one-click "cancel my place" link (opens the site and asks to confirm, so link scanners can't cancel by mistake).
- Editor buttons per seminar: "Email reminder" (sends the join link to everyone registered) and "Email cancellation" (when a seminar is marked cancelled).
- Topic suggestions get a thank-you email.
- Uses Resend. Set these site secrets: RESEND_API_KEY, EMAIL_FROM (for example "Room to Thrive <seminars@yourdomain.org>"), optional EMAIL_REPLY_TO. Without them the site works as before and simply sends no email.
- Max 10 sign-ups per email per hour (spam protection).

## Privacy and editor tools
- New "Your privacy" section (what we keep, why, how to cancel or delete), linked in the footer.
- Editors can remove a single sign-up from the registrations list.

## Search engines and sharing
- Upcoming seminars are published as Google "Event" data, plus organization data, so seminars can show in search results.
- /robots.txt and /sitemap.xml, canonical link, share image.
- Friendly "page not found" page instead of a raw error.

## Performance and security
- Hero image recompressed: 181 KB to 109 KB, no visible change.
- Referrer-Policy and Permissions-Policy headers on the page.

## Database
- Run `drizzle/0004_seminar_emails.sql` after 0003 (adds language, time zone and cancel token to sign-ups).

Automated accessibility check (axe-core, WCAG 2.1 AA): no issues.

## Family handbook (PDF)
- Added the bilingual handbook "Supporting Autistic Children / Cómo apoyar a los niños autistas" (17 pages) as a featured card at the top of Family guides, with "Read the handbook" (opens in the browser) and "Download PDF".
- Linked from Start here ("We just got a diagnosis"), the More menu and the footer. Labels in English, Spanish and French.
- Served by the site at /handbook/supporting-autistic-children.pdf (file in worker/handbook/).

## About us
- "Our approach" is now "About Room to Thrive" and says the site is run by Peter Ciprian (EN/ES/FR). Linked from the More menu and footer.
- About also says Peter shares videos for autistic kids on the Ranger & Daniel YouTube channel (linked) and volunteers with Special Olympics. LinkedIn link to be added once the URL is provided.
- Added "Peter on LinkedIn" button next to the YouTube button.
- Added "Books by Peter" with the three Payhip books (titles from the Payhip pages). Amazon books to be added once their titles are confirmed.
- About now says the site is run by Empower Inn, LLC, owned by Peter Ciprian; footer shows © 2026 Empower Inn, LLC; search data lists Empower Inn, LLC as parent organization.
