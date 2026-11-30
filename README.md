# relay_vanguard

Relay Vanguard training notes, announcements, and operating documents — plus the team's own site.

## Site

The standalone Relay Vanguard page (Astro, static, Cloudflare Pages ready). The site root `/` is the team page itself.

```bash
npm install
npm run dev            # local dev
npm run build          # static build → dist/
npm run build:cloudflare
npm run validate       # checks dist/ for required assets and identity leaks
npm run deploy:cloudflare   # wrangler pages deploy (project: relay-vanguard)
```

- `src/pages/index.astro` — the whole page (hero, news, roster, world, training, gallery, join) and its styles.
- `src/data/relay-vanguard.ts` — content: roster, staff, schedules, gallery, links.
- `src/components/relay/` — nav and lightbox.
- `functions/api/relay-vanguard.ts` — Cloudflare Pages Function that returns the current practice schedule.
- `public/assets/media/relay-vanguard/` — images, including the team wordmark `relay-vanguard-wordmark.webp`.

## Documents

- `training-briefs/` — practice briefs and notice summaries.
