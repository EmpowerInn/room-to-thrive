# Room to Thrive v7

## Admin portal at `/admin`
- Admins sign in with a username and password. Passwords are hashed with PBKDF2-SHA256 at 100,000 rounds, and plain passwords are never stored.
- Sessions use a secure, HttpOnly, SameSite=Strict cookie and last 12 hours. Signing out ends the session on the server.
- Protection against guessing:
  - After 5 wrong passwords, an account is locked for 15 minutes.
  - After 10 failed tries from one connection in 15 minutes, that connection is blocked.
  - The error message never says whether the username exists.
- Requests from other sites are rejected (Origin check and JSON only). The page cannot be framed and is excluded from search engines.
- **Dashboard:** live counts with direct links:
  - support requests waiting for review
  - help chats that asked for the team
  - upcoming seminars and how many families registered
  - library entries
  - published family stories
  It also has a setup check for emails, AI and document encryption.
- **Roles:**
  - **Owner:** can add admins, reset their passwords and remove them.
  - **Editor:** manages content only.
- Every admin can change their own password. Doing so signs out their other devices.
- When signed in, all existing editing tools appear on the site pages as before:
  - seminars, registrations, reminders and CSV export
  - library editor
  - help chat replies
  - family support review with AI
  An "Admin" link also appears in the menu.
- The old sign-in through the hosting platform still works too.

### First-time setup
1. Run migration `drizzle/0007_admin_accounts.sql`.
2. Add a secret `ADMIN_SETUP_CODE` with any long phrase only you know.
3. Open `/admin`, enter the setup code, then choose your username and password. That first account is the **owner**.
   If you open /admin while signed in to the hosting platform as the site owner, no setup code is needed.
4. After setup, the setup form disappears for good. You can then delete `ADMIN_SETUP_CODE`.

## About page
- Added links to the 5 Amazon books, shown as "Book 1" to "Book 5" until we have the real titles. Amazon blocks automated lookups.
- Added Peter's LinkedIn to the footer of every page. The About page already had it.
