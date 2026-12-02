# Room to Thrive

Website for families of autistic children (English, Spanish, French), live at https://autismsupport.app.

## Layout
- `server.mjs`: Node.js server for Azure App Service. It runs the site with a SQLite database at `/home/data/room-to-thrive.db`, applies `drizzle/` migrations on start and loads `public-library-entries.json` the first time.
- `worker.mjs`: the built site (generated, do not edit by hand).
- `source/worker/`: the editable site: `page.html`, `admin.html`, `index.js`, images and PDFs.

## Change the site
1. Edit files in `source/worker/`.
2. Run `npm run rebuild` (Node 22.13 or newer). This regenerates `worker.mjs`.
3. Commit and push to `main`. Azure deploys it automatically once Deployment Center is connected.

## Azure settings
See `README-AZURE.md`. Secrets (ADMIN_SETUP_CODE, RESEND_API_KEY, OPENAI_API_KEY, DOCUMENT_KEY) live in the web app's Environment variables, never in this repo.
