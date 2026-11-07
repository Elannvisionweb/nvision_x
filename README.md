# nVisionX ’27 — website

Annual Tech Summit on **Sustainability and Impacts of AI**, organised by Elan & nVision at the Indian Institute of Technology Hyderabad.

Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · TypeScript. One runtime dependency besides React/Next: `lucide-react` (icons).

## Run

```bash
npm install
npm run dev          # http://localhost:3000
```

## Check and build

```bash
npm run check        # typecheck + lint
npm run build        # production build (type-checks again)
npm start            # serve the production build on :3000
```

**Low-memory machines.** If the build crashes with “heap out of memory”, “Segmentation fault” or `spawn UNKNOWN`, close other heavy apps or build with:

```bash
npm run typecheck && LOW_MEMORY_BUILD=1 npx next build --webpack
```

`LOW_MEMORY_BUILD=1` uses a single build worker and skips Next’s duplicate type pass (types are still checked by `npm run typecheck`).

## Deploy

**Cloudflare Pages (recommended):**
1. Connect your GitHub repository in the Cloudflare Dashboard (`Compute (Workers & Pages)` > `Create application` > `Pages` > `Connect to Git`).
2. Deployment settings:
   - **Framework preset:** `Next.js (Static HTML Export)` or `None`
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
3. Environment variables (set under Settings > Environment variables):
   - `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.pages.dev`)
   - `EXHIBITOR_WEBHOOK_URL` (your webhook endpoint for exhibitor submissions)
   - `EXHIBITOR_WEBHOOK_SECRET` (optional shared secret)
4. Cloudflare Pages automatically handles:
   - Static pages & assets from `out/`
   - Dynamic `/api/exhibitor` requests via `functions/api/exhibitor.ts` (Pages Functions)
   - Legacy redirects via `public/_redirects`
   - Edge security headers via `public/_headers`

**Vercel:** import the project, keep the defaults (`npm run build`), and set the environment variables below. Redirects, security headers, the sitemap and social images work automatically.

**Any Node host:** `npm ci && npm run build && npm start` (set `PORT` to change the port). The exhibitor form needs the Node server; the rest of the site is static.

### Environment variables (see `.env.example`)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL, e.g. `https://nvisionx.example`. Enables canonical/social absolute URLs and sitemap entries (Vercel’s URL is used automatically if unset). |
| `EXHIBITOR_WEBHOOK_URL` | Where exhibitor submissions are forwarded (JSON POST): Google Apps Script → Sheet, Zapier/Make, a form backend, or your API. |
| `EXHIBITOR_WEBHOOK_SECRET` | Optional. Sent as `Authorization: Bearer …` so the receiver can verify requests. |

Without `EXHIBITOR_WEBHOOK_URL`, development prints submissions to the console; **production returns 503 and the form tells the visitor nothing was sent** — data is never silently dropped and personal data is never logged in production.

## Where to edit things

| What | File |
| --- | --- |
| Event date, delegate registration link, contacts, social links, nav | `content/site.ts` |
| All website copy (from the approved content document) | `content/copy.ts` |
| Photos and whether they are approved | `content/media.ts` |
| Terms & Privacy text (currently drafts) | `content/legal.ts` |
| Previous sponsors & collaborators | `content/sponsors.ts` (logos in `public/sponsors/`) |
| Previous edition highlights & photos | `content/highlights.ts` |
| Event structured data (search engines) | `eventSchema` in `content/site.ts` |
| Exhibitor form fields + validation | `lib/exhibitor.ts` |
| Design tokens, type, buttons, motion | `app/globals.css` |
| Sections, in story order | `app/components/sections/` |

Every unconfirmed value renders as a hatched `[placeholder]` chip (search the code for `data-placeholder`).

## Before launch — needs official input

- **Content:** event date (`site.eventDate`), schedule timings, contact persons, official email, social links; confirm the four delegate benefits.
- **Registration:** delegate registration URL (`registration.delegateUrl`); exhibitor webhook (`EXHIBITOR_WEBHOOK_URL`).
- **Legal:** approved ’27 Terms and Privacy text in `content/legal.ts` (pages stay `noindex` while in draft).
- **Media:** confirm `tp-mid.jpg` / `tp-ends.jpg` and write accurate alt text in `content/media.ts`, or replace them; approved highlight photos in `content/highlights.ts`; sponsor website links (optional) in `content/sponsors.ts`; an official ’27 logo if one exists (`app/components/brand/Wordmark.tsx`).
- **SEO:** set `NEXT_PUBLIC_SITE_URL`; add `eventSchema.startDate` once the date is approved to publish Event structured data.

## Accessibility & motion

- Honours `prefers-reduced-motion`; visitors can also switch all animation off with the **Motion** switch (hero, menu, footer), remembered between visits.
- Content is fully readable without JavaScript; reveal effects are progressive enhancement.
- Dialogs use native `<dialog>`: focus contained and restored, Esc/backdrop close, page scroll locked, close button always visible.
- Deep links: `/#register-delegate` and `/#register-exhibitor` open the registration dialogs.
- Last year’s routes (`/about-us`, `/competitions`, `/expo`, `/visitors`) redirect to the matching sections.
