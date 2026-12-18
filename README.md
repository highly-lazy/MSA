# MSA Transportation Inc. — website

Next.js (App Router) + TypeScript + Tailwind CSS v4. Every page is prerendered to static HTML, so all text is in the HTML for search engines. Lead forms post to a server route (`/api/lead`) that delivers each lead to Telegram.

## Setup

```bash
npm install
cp .env.example .env.local   # fill in the keys you have
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
npm run lint                 # type check
```

Deploy: import the repo in Vercel (framework preset **Next.js**) and add the environment variables from `.env.example` under Project → Settings → Environment Variables.

## Environment variables

| Variable | Needed | What it is |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes | Public URL, used for canonical links, sitemap and Open Graph |
| `TELEGRAM_BOT_TOKEN` | yes | Bot token from BotFather. Server-only, never sent to the browser |
| `TELEGRAM_CHAT_SHIPPER` / `_DRIVER` / `_GENERAL` | option A | One chat ID per lead type |
| `TELEGRAM_CHAT_ID` + `TELEGRAM_TOPIC_SHIPPER` / `_DRIVER` / `_GENERAL` | option B | One supergroup with Topics. Takes priority over option A when `TELEGRAM_CHAT_ID` is set |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | recommended | Cloudflare Turnstile. Without the secret, the spam check is skipped and a warning is logged |
| `RESEND_API_KEY`, `LEAD_FALLBACK_EMAIL`, `RESEND_FROM` | recommended | Email fallback when Telegram fails. `LEAD_FALLBACK_EMAIL` can be a comma-separated list |
| `NEXT_PUBLIC_GA_ID` | optional | GA4 measurement ID (`G-…`) |
| `TELEGRAM_API_BASE` | tests only | Points the Telegram client at a mock server |

## Telegram

### Quickest setup
Put the token in `.env.local` as `TELEGRAM_BOT_TOKEN=…`, add the bot to your group and post a message there. Then run:

```bash
npm run telegram                      # lists chat IDs and topic IDs the bot can see
npm run telegram -- send <chat> [topic] # sends a test message
```

### Create the bot
1. In Telegram, open **@BotFather** and send `/newbot`.
2. Choose a name and a username ending in `bot`. BotFather replies with the token, which goes in `TELEGRAM_BOT_TOKEN`.

### Option A: a chat per lead type
1. Create three groups (for example *MSA – Quotes*, *MSA – Drivers*, *MSA – General*) and add the bot to each one.
2. Send any message in each group.
3. Open `https://api.telegram.org/bot<TOKEN>/getUpdates` in a browser. Each group appears as `"chat":{"id":-100…}`. Put those IDs in `TELEGRAM_CHAT_SHIPPER`, `TELEGRAM_CHAT_DRIVER` and `TELEGRAM_CHAT_GENERAL`.

### Option B: one group with Topics
1. Create a group, turn on **Topics** in its settings, then create three topics (Quotes, Drivers, General).
2. Add the bot as an admin so it can post in topics.
3. Post a message in each topic, then open `getUpdates`. `chat.id` goes in `TELEGRAM_CHAT_ID`. Each topic's `message_thread_id` goes in `TELEGRAM_TOPIC_SHIPPER`, `TELEGRAM_TOPIC_DRIVER` and `TELEGRAM_TOPIC_GENERAL`.

> `getUpdates` returns nothing while a webhook is set. This site uses no webhook, so it works out of the box.

### What a lead looks like
Each lead opens with a header (`🟨 NEW SHIPPER/BROKER QUOTE`, `🟦 NEW DRIVER APPLICATION` or `⬜ NEW GENERAL INQUIRY`). Quotes add a `Lane:` line. Then come the form fields, and finally a location and source block:

- location entered in the form
- approx. IP location, from Vercel's `x-vercel-ip-*` headers
- page URL, referrer and UTM source/medium/campaign (saved on the first visit, in sessionStorage)
- device type (mobile or desktop, from the user agent)
- time in America/New_York

### Reliability
- **Validation:** zod checks every submission in the browser and again on the server (`lib/leads/schema.ts`).
- **Spam protection:** a honeypot field, Cloudflare Turnstile, and a limit of 5 submissions per IP per 10 minutes. The rate limit is held in memory per server instance; for one global limit, back it with a KV store.
- **Telegram failure:** the server retries once, then emails the lead through Resend. If that also fails, it logs the lead in full (Vercel → Logs, search `LOST LEAD`) and tells the visitor to call.
- **Analytics:** each successful submit fires the GA4 events `lead_shipper`, `lead_driver` or `lead_general`, plus `generate_lead` with a `lead_type` parameter.

### Testing without a real bot
`TELEGRAM_API_BASE` lets you point the server at a local mock that records what it receives. All three lead types were tested this way: per-type chats, topic routing, the retry, HTML escaping and the location block. **Before launch, send one test lead of each type to a real test chat.**

## Christmas theme

From **Dec 1 to Jan 6** (by the visitor's own date), the site switches to its holiday look on its own: a greeting strip, string lights under the header, light snow on the hero sections, a red/white/green lane line in the footer and page heroes, and a holiday line in the CTA band. Outside those dates none of it shows, and no redeploy is needed.

- Force it on or off with `NEXT_PUBLIC_SEASON=christmas` or `NEXT_PUBLIC_SEASON=off`.
- The snow stops when the hero is off screen, and never runs for visitors who ask for reduced motion.
- Seasonal elements carry the `.xmas-only` class. Styles live at the end of `app/globals.css`, the date logic in `lib/season.ts`.

## Testimonials

Add entries to `content/testimonials.json`:

```json
[
  {
    "quote": "…",
    "name": "Full Name",
    "title": "Capacity Manager",
    "company": "Company",
    "rating": 5,
    "date": "2026-12-01",
    "source": "email",
    "permission": true,
    "logo": "/images/logos/company.png",
    "logo_permission": false
  }
]
```

- Only entries with `"permission": true` are shown. With none, the section is not rendered at all.
- A logo is shown only when `"logo_permission": true` is set.
- No `Review` or `AggregateRating` schema is emitted.

## Photos

Put the owner's photos in `public/images/` under these exact names, then redeploy. A missing file renders as a plain asphalt plate (in development it is labelled `PHOTO: <name>`). The fleet gallery shows only the `fleet-0N.jpg` files that exist.

Already in place (December 2026): units 033 and 999 and a new Volvo VNL. They fill the hero, the three equipment photos, `fleet-01` … `fleet-04` and `og-image.jpg`.

`hero-truck-highway.jpg`, `hero-yard-wide.jpg`, `equip-dryvan.jpg`, `equip-reefer.jpg`, `equip-poweronly.jpg`, `reefer-unit-detail.jpg`, `fleet-cab-interior.jpg`, `fleet-01.jpg` … `fleet-08.jpg`, `driver-01.jpg`, `driver-02.jpg` (only with the drivers' written consent), `dock-loading.jpg`, `team-dispatch.jpg`, `og-image.jpg` (1200×630).

Until `og-image.jpg` exists, social previews use a generated text card served from `/og`.

## Placeholders and TODOs

Fill these in `lib/site.ts`. In development (`npm run dev`) each unfilled one shows with a dashed yellow outline. On the live site it is left out (the row is hidden, or neutral wording is used), so visitors never see `{{...}}`.

| Placeholder | Where it shows |
|---|---|
| `{{TRUCK_COUNT}}` | Home fleet section, Fleet page |
| `{{TRAILER_COUNT}}` | Home fleet section, Fleet page |
| `{{RESPONSE_HOURS}}` | Success message after every form |
| `{{DRIVER_PAY}}` | Home driver section, Drive for MSA |
| `{{HOME_TIME}}` | Home driver section, Drive for MSA |
| `{{MIN_CDL_A_YEARS}}` | Driver requirements |
| `{{AUTO_LIABILITY_LIMIT}}` | Trust strip (Home, Brokers) |
| `{{CARGO_INSURANCE_LIMIT}}` | Trust strip (Home, Brokers) |
| `{{REEFER_TEMP_RANGE}}` | Reefer service page |
| `{{YARD_STREET_ADDRESS}}` | About and Contact; the yard map pins the exact spot once it is set |

Other TODOs:
- **Email:** the site uses `info@msatransport.com`, which the owner confirmed in November 2026. The brief suggested `dispatch@msatransportinc.com`; switch `COMPANY.email` if that inbox is created.
- **USDOT / MC:** filled from the public FMCSA record (USDOT 3498597, MC 1153963) and linked to SAFER.
- **SMS program wording** (TCR / 10DLC): set `SMS.campaignTypes` in `lib/site.ts` to match the campaign registered with TCR.
- **Legal pages:** the Privacy Policy and Terms are drafts. Have counsel review them.
