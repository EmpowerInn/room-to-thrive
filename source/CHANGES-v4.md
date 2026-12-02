# Room to Thrive v4 (December 1, 2026)

## No more "Sign in with ChatGPT"
- The help chat ("Ask for help") now works without any sign-in. Each device gets a private, random conversation key stored in the browser.
- Spam limits: 20 messages per conversation per hour and 40 per network per hour (network stored only as a one-way hash).
- "Ask the assistant" is now the main button. The assistant sees the last few messages, so it can hold a real conversation, and it is trained (by its instructions) as a benefits navigator for U.S. programs. It hands harder or personal questions to the team as before.
- The assistant only replies automatically when OPENAI_API_KEY is set. Without it, messages go to the team.

## New: Benefits helper
- Six quick questions (state, child's age, diagnosis, coverage, income, what would help) build a personal step-by-step plan: early intervention, school evaluation/IEP/504, Medicaid/CHIP, EPSDT, disability waivers/Katie Beckett, private insurance, SSI, ABLE, respite, AAC devices, adulthood planning, Parent Center.
- Each step has: why it may fit, how to apply, a tick-off document checklist, and official links.
- Copy, print or save the plan, or send it to the assistant with one click.
- School evaluation request letter generator (EN/ES/FR), filled in on the device only.
- Everything in English, Spanish and French. Answers never leave the device.
- Linked in the header, in Start here, and above the government help section.

## Other
- Header: "Start here" moved into More to make room; menu button now appears below 1180px wide.

## Database
- Run `drizzle/0005_help_chat_device.sql` (after 0004).
