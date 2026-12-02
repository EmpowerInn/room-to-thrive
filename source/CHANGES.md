# Room to Thrive: changes (November 30, 2026)

## New: Parent seminars (live online sessions)
- New "Parent seminars" section near the top of the page, linked from the header, the hero and the footer.
- Parents register with a first name, email, optional child age range, access needs and a question. Registered parents see the join link right away, can add the session to their calendar (.ics), and the link is remembered on their device.
- Seats: when a seminar is full, new sign-ups go on a waitlist and do not see the link.
- "Suggest a topic or get notified" form for parents when no session fits.
- Past seminars with a recording link appear under "Past seminars and recordings".
- Times are shown in each parent's own time zone. English, Spanish and French text.
- Editor tools (only for the site owner): Add seminar, Edit, Remove, see registrations, download CSV, see topic requests.
- The join link is never sent to the public seminar list; it is only returned to people who register.
- The site does not send emails by itself. Use the registrations list/CSV to email parents.

## Database
- New migration `drizzle/0003_seminars.sql` (tables `seminars` and `seminar_registrations`). Run it on the D1 database before deploying the new build.

## Design, accessibility and performance
- Header: 15+ links reduced to 5 main links, a "More" menu and a highlighted "Parent seminars" button. On phones and tablets the links fold into a Menu button. Header stays visible while scrolling.
- Comfort settings (sensory-friendly): calmer colors with no motion, larger text, more line spacing, simple heading font. Saved on the device and applied before the page draws.
- Resource library shows 8 cards first with "Show all", and long descriptions fold with "Show more".
- Guide sections, government help and Charlotte listings use a card grid instead of long single columns (page about 17% shorter on desktop).
- Fixed broken page structure: "Government help" and "More languages" were nested inside another section.
- Research section moved lower so family help comes first.
- Skip link now goes to the main content. Larger footer with disclaimer and quick links.
- Hero image is now served as a cached file (`/hero.webp`) instead of being embedded in every page load: the page went from about 370 KB to about 180 KB.
- Autism-specific page title, description, social preview tags and icon.
- Automated accessibility check (axe-core, WCAG 2.1 AA): no issues found on desktop, phone and Spanish versions.

## Build
`node build.mjs` as before. The new `dist/server/index.js` serves `/hero.webp` and the `/api/seminars` routes.
