Room to Thrive website source and build backup

The editable site is in worker/. Run node build.mjs from this folder to
rebuild dist/. Deployment uses a Cloudflare-compatible Worker runtime
with a D1 database binding named DB. The drizzle/ folder contains the
database schema migrations in order.

This archive does not contain a copy of the hosted database, private chat
messages, Git history, sign-in sessions, or runtime secret values.
Admin authorization depends on the hosting platform's trusted identity
headers. The optional AI reply feature requires a server-side
OPENAI_API_KEY. The owner/admin can still answer messages without an API key.
