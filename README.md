# CSEC ASTU, The Living Legacy

React, TypeScript, and Vite website built from the club Figma design for CSEC ASTU, the Computer Science and Engineering Club at Adama Science and Technology University. Prepared for the Portfolio Challenge submission on January 3, 2027.

Motion is subtle only: fade-rise reveals, count-up stats, tab fades, a scroll progress line, and quiet hover states. Native scroll, no 3D, no WebGL. Reduced motion is respected.

## Pages

The site uses hash routing with no extra dependencies, so it works on any static host with zero config. Links look like `yoursite.com/#/work`.

| Page | Link | What is on it |
| --- | --- | --- |
| Home | `#/` | Hero, impact, legacy era explorer, people, achievements, work and division explorer, events, partner footer with inquiry dialog |
| Work and Divisions | `#/work` | The five divisions with real club photos, three achievements, and club projects |
| Partner | `#/partner` | Five partnership options, what partners get, how to start, inquiry dialog, and visit details with a Google Maps link |
| Admin demo | `#/admin` | Non-coder admin demo: sign in, add an event with a photo, preview it, publish it |

Home section links such as `#impact`, `#legacy`, and `#events` still work, including from the other pages. The header takes you home first, then scrolls to the section.

## Run locally

```bash
npm install
npm run dev
```

Open the local address Vite prints, usually http://localhost:5173.

## Check and build

```bash
npm run typecheck
npm run build
npm run preview
```

## Deploy

Any static host works. No environment variables, no server, no rewrite rules needed, because routing lives in the hash part of the link.

- Vercel: import the repo, framework preset Vite, build command `npm run build`, output directory `dist`.
- Netlify: build command `npm run build`, publish directory `dist`.
- Cloudflare Pages: build command `npm run build`, build output directory `dist`.

Deploy the built site, then test the live link on a phone and on a computer before submitting.

## Admin demo walkthrough

The admin demo proves a club member with no coding experience can update the site. It is a demo, and its limits are stated below.

1. Open `#/admin` (or the Admin demo link in the footer or mobile menu).
2. Sign in with the demo code shown on the sign-in screen: `csec-demo`. The code is public on purpose so judges can enter. It is not real security.
3. Press **Add event**. Fill in title, date, category, place, and a short summary. Choose **Upcoming** or **Past archive**.
4. Press **Upload photo** and pick a photo. It is shrunk in the browser, so large phone photos are fine.
5. Check the **Preview**. It is the exact card visitors will see.
6. Use the **Visible on the site** toggle to show or hide the event.
7. Press **Save to list**. Nothing is live yet.
8. Press **Publish**. The status changes from "Unpublished changes" to "Everything published".
9. Open the home page and scroll to **Events**. Your event is live there.

In the list you can also **Edit**, **Hide** or **Show**, move events **Up** and **Down**, and **Delete**. Every change needs a Publish press before visitors see it.

### Backups

- **Export events (JSON)** downloads the current list as `csec-astu-events.json`. Keep it as a backup, or share it with a teammate.
- **Import events (JSON)** loads an exported file into the list. Press Publish to make it live.
- **Reset to original events** replaces everything with the original placeholder events.
- The original events also live in code at `src/data/events.ts` (the `SEED_EVENTS` list), so the site always has a safe fallback.

### Honest limits of the admin demo

- Published events save in **this browser only** (localStorage). Other visitors do not see them. A shared backend is the next step for the real site.
- The sign-in is a **demo code shown on screen**, not security. A real deployment needs secure sign-in for approved people only, with the check done on a server, never in page code.
- Photos are stored inside the browser as data. Very large lists of photos can fill browser storage. Export a backup before big changes.

## Editing content

- Events: use the admin demo, or edit `SEED_EVENTS` in `src/data/events.ts`.
- Divisions, achievements, projects, partner options, and visit details: `src/data/content.ts`.
- Homepage sections: `src/components/` (Hero, Impact, Legacy, People, Achievements, Work, Events, Partner).
- Photos: `public/images/`. Replace a file and keep the same name, or update the path in code.
- Colors, fonts, and layout: `src/styles.css`. The palette is cream, ink, and bronze, with serif headings.

## Content that still needs the team

These are flagged honestly so nothing unverified goes live by accident:

- **Project copy needed.** Meri AI, CampusFix, Qesem, HackScore-AI, and colleges.astu.edu.et show a neutral line only ("Built by club members. Project details to be confirmed by the team."). The team must write and verify a real summary for each project before claiming more.
- **Division names to confirm.** Development, Competitive Programming, Cybersecurity, AI and Data, and Design and Media still need club confirmation.
- **Placeholder people, milestones, and events.** Homepage profiles, legacy milestones, and the seed events are marked as placeholders in the copy. Replace them with verified club content, real names, and real dates.
- **Photo permission pending.** Photos are real club photos. Confirm club permission before public go-live, credit CSEC ASTU, and remove any photo the club asks to remove.
- **Partner email is a placeholder.** Inquiries copy to the clipboard or open an email to partnerships@csec-astu.org. Connect a real inbox or form service before launch.
- **Hidden on purpose.** One event and one alumni spotlight from the content seed stay off the public site until the club and the person give permission. Do not publish them early.

## Team checklist for January 3, 2027

- [ ] Live link deployed and tested on a phone and a computer
- [ ] GitHub repo public, with real commits from every team member
- [ ] Home, Work and Divisions, and Partner pages checked end to end
- [ ] Admin demo tested: sign in, add event with photo, preview, publish, see it on home
- [ ] Verified bios and photos for every person shown, with permission
- [ ] Project summaries written and verified by the team
- [ ] Division names confirmed by the club
- [ ] Club photo permission confirmed
- [ ] Real partner contact inbox connected
- [ ] 3-minute demo video recorded (script in `DEMO-SCRIPT.md`)
- [ ] This README updated with the live link and repo link
