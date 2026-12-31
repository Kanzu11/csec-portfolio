# CSEC ASTU — The Living Legacy

Editorial portfolio and partnership platform for **CSEC ASTU** (Computer Science and Engineering Club at Adama Science and Technology University), built for the **CSEC ASTU Portfolio Challenge**.

Repository: https://github.com/Kanzu11/csec-portfolio

## Design System

Built strictly around the club's editorial visual language—warm archival surfaces, high-contrast serif headlines, restrained bronze accents, and zero clutter:

| Role | Token | Value |
| --- | --- | --- |
| Primary Ink | `--primary` | `#171715` |
| Secondary Bronze | `--secondary` | `#7C5730` |
| Tertiary Charcoal | `--tertiary` | `#494648` |
| Surface Cream | `--surface` | `#F2EFE8` |
| Warm Accent | `--accent-warm` | `#FFDCC2` |

Typography:
- **Display / Headings**: `Newsreader` (optical sizing `6..72`, upright weight `500`)
- **Body / UI**: `Inter` (400 / 500 / 600 / 700 / 800)
- **Labels / Technical Meta**: `IBM Plex Mono` (400 / 500 / 600)

Includes an editorial **light / dark surface toggle** (`#F2EFE8` ↔ `#171715`) persisted in `localStorage`, the official stacked **`CSEC / ASTU` animated SVG emblem** (stroke-draw entrance + bronze glint pass + header/footer/favicon integration), bespoke **animated SVG motion icons** across metrics, proofs, divisions, and partnership tracks, **gliding tab indicators**, curtain clip-path photo reveals, scroll-spy chapter ticker, interactive hero code pillars with pointer parallax, connected 2014–2026 legacy timeline, and a keyboard-navigable **Quick Index** (`Ctrl+K` / `Cmd+K`). All motion respects `prefers-reduced-motion`.

## Pages & Routing

Zero-dependency hash routing (`#/...`) works on any static host with zero rewrite rules:

| Page | Route | Highlights |
| --- | --- | --- |
| Home | `#/` | Interactive Hero panel, Impact numbers, Legacy era explorer, Teams & Cohorts, interactive Achievements proof swapper, Work & 5-Division Explorer, live Events & Archive, Partner footer |
| Work & Divisions | `#/work` | All 5 divisions with campus photos & cadence, proof highlights, filterable member projects updated live from Admin Studio |
| Partner With Us | `#/partner` | Company quick-facts, 5 interactive partnership tracks that pre-fill the inquiry modal, 3-step start, Adama campus visit details & Maps link |
| Admin Studio | `#/admin` | Zero-code manager for **Events** and **Club Projects**: 1-click demo entry, drag-and-drop photo uploader + campus presets, search/filters, live card previews, **Save & Publish**, JSON export/import & reset |

## Run Locally

```bash
npm install
npm run dev
```

Verify types and build:

```bash
npm run typecheck
npm run build
npm run preview
```

## Admin Studio Walkthrough

1. Open `#/admin` (or click **Admin Studio** in the footer or `⌘K` Quick Index).
2. Enter demo code `csec-demo` or click **Auto-fill & enter →**.
3. On the **Events** tab, click **+ Add event** (or edit an existing event).
4. Fill plain fields, drop a photo (or select a campus preset thumbnail), and check the live visitor preview.
5. Click **Save & Publish** to push live to the homepage immediately—or **Save draft** to batch multiple edits before pressing **Publish**.
6. Switch to **Club Projects** to edit verified descriptions, stack tags, division assignments, and live URLs for projects shown on Home and `#/work`.
7. Use **Export / Import (JSON)** for backups and **Reset** to restore seed records at any time.

### Honest Limits of the Demo

- Published events and projects persist in **this browser's `localStorage` only**. Other visitors will not see edits until a shared backend / CMS is connected.
- The demo sign-in (`csec-demo`) is intentionally public for judging and is **not production security**. A live deployment must enforce server-side authentication for approved officers.
- No secrets, API keys, or private member records are stored in this repository.

## Deploy

Any static host works out of the box (`npm run build` → `dist/`):
- Vercel (Vite preset)
- Netlify
- Cloudflare Pages
- GitHub Pages

## Credit & License

- Built by [A2K team](https://github.com/Kanzu11/csec-portfolio) for the CSEC ASTU Portfolio Challenge.
- Verify club permission for all published photos, individual bios, and final project write-ups before public launch on `csec-astu.org`.
