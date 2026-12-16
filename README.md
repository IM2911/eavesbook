# Eavesbook

A free home maintenance calendar: 22 jobs that keep a house dry, warm and safe, each in the month it
belongs to, with a how-to guide and the official source behind its interval.

- Live: https://eavesbook.pages.dev
- Stack: Next.js 16 static export (`output: "export"`), Tailwind CSS 4, TypeScript, Vitest
- Hosting: Cloudflare Pages (project `eavesbook`)

## What is on the site

| Page | What it does |
|---|---|
| `/` | Home page, static HTML built with the taste-skill kit (`public/index.html`) |
| `/calendar` | All 12 months with their jobs; ticks per year and the hemisphere saved in `localStorage` |
| `/checklists`, `/checklists/[season]` | Printable seasonal checklists |
| `/how-often` | Every interval in one table, with its source |
| `/guides`, `/guides/[slug]` | 8 step-by-step guides |
| `/about`, `/contact`, `/privacy-policy`, `/terms`, `/cookie-policy`, `/cookie-settings`, `/credits` | Trust and legal pages |

All jobs, intervals and sources live in one file, `src/content/tasks.ts`. The calendar, the
checklists, the table and the guide sidebars all read from it. Guides are in
`src/content/guides.ts`. If you change the number of jobs, update the "22 jobs" line in
`public/index.html` (a test checks that it matches).

Months are written for the Northern Hemisphere; `src/lib/months.ts` shifts them six months for the
Southern Hemisphere.

## Commands

```bash
npm ci
npm run dev        # development server
npm run check      # typecheck, lint, tests, build
npm run build      # static export to out/
npm run preview    # serve out/ on http://localhost:4173
npm run deploy     # build and upload out/ to Cloudflare Pages (needs `wrangler login`)
```

## Configuration

Copy `.env.example` to `.env.local`. Every value is public (it ends up in the browser).

- `NEXT_PUBLIC_SITE_URL`: canonical origin (default `https://eavesbook.pages.dev`).
- `NEXT_PUBLIC_ADSENSE_CLIENT`: AdSense publisher ID. With it, every page loads the AdSense script
  and `scripts/sync-adsense.mjs` writes the tag into `public/index.html` and `public/ads.txt`.
  Empty: no ad code at all.
- `NEXT_PUBLIC_ADSENSE_SLOT_BELOW_TOOL`, `NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE`: optional ad unit IDs
  (under the calendar, inside guides). A placement renders only when its ID is set.
- `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT`: Formspree endpoint for the contact form.

## Content rules

- No interval, temperature or distance without a source on the same page.
- Where no official body sets an interval (gutters), the job is marked as common practice.
- Photographs are stand-ins from Wikimedia Commons, credited on `/credits`. Replace them with your
  own photographs when you have them.
