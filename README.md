# IRONCLAD ATHLETICS — website

A fast, static 5-page site (Home, About, Membership, Trainers, Contact)
with a built-in "no code" content editor and a working contact form.

## What's inside
- Plain HTML/CSS/JS — no build step, loads fast, works everywhere.
- `content.json` — the ONE file that holds your gym name, address,
  membership prices, and trainer bios. All 5 pages read from it.
- `/admin` — a visual editor (Decap CMS) so you can update prices and
  trainers from a browser, no code editing required.
- Contact form wired to **Netlify Forms** — submissions land in your
  Netlify dashboard and can be forwarded to your email automatically.
- Google Maps embed using your address, no API key needed.

## Deploy it (one-time setup, ~10 minutes)

1. **Put this folder in a GitHub repo.**
   Create a new repo on GitHub and push these files to it.

2. **Connect it to Netlify.**
   Netlify → "Add new site" → "Import an existing project" → pick the repo.
   Build command: leave blank. Publish directory: `.` (already set in `netlify.toml`).

3. **Turn on Netlify Identity + Git Gateway** (this powers the /admin editor):
   Site settings → Identity → Enable Identity.
   Then Identity → Services → Enable Git Gateway.
   Under Identity settings, invite yourself as a user (your email) so you
   can log in to `/admin`.

4. **Turn on Forms** (usually automatic):
   Site settings → Forms — you should see the "contact" form listed
   after your first deploy. Add a notification (Forms → Settings →
   add an email notification) so submissions email you directly.

5. Visit `yoursite.netlify.app/admin` and log in with the email you
   invited in step 3. You can now edit gym info, prices, and trainers
   from that screen — changes go live automatically after saving.

## Editing without the CMS
If you ever want to edit content by hand instead, everything lives in
`content.json` in plain, readable fields — no HTML/CSS knowledge needed.

## Before you launch
- Replace the phone number and email in `content.json` with your real ones.
- Double check the address/map — it currently points to
  "Diamond Plaza, Manikganj, 1800". Open `contact.html` in a browser to
  confirm the map pin lands in the right spot before going live.
- Trainer photos: the site currently shows initials instead of photos
  (since no real photos were provided). To add real photos later, ask
  and I can wire an image field into the admin panel and cards.
