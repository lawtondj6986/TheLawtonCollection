# The Lawton Collection

Marketing site for **Michelle Lawton**, real estate on Cape Cod (Falmouth and the Upper Cape) and the South Shore of Massachusetts. Brockton roots. Straight advice.

Next.js (App Router) · TypeScript · Tailwind CSS · Supabase · Resend · Vercel

## Run it locally

```bash
npm install
cp .env.example .env.local   # fill in what you have; everything is optional locally
npm run dev                   # http://localhost:3000
npm run build                 # production build, must pass before deploy
```

With no Supabase or Resend keys the site still runs. Form submissions are validated, but they return a friendly error because there's nowhere to store or send them.

## Environment variables

| Variable | Where | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | public | Canonical URL, used for metadata, the sitemap and Open Graph. Defaults to `https://www.thelawtoncollection.com` (Vercel serves www and redirects the bare domain to it). |
| `NEXT_PUBLIC_BROKERAGE_NAME` | public | Brokerage shown in the footer (required by Massachusetts advertising rules). Defaults to `CENTURY 21 North East`. |
| `NEXT_PUBLIC_AGENT_TITLE` | public | Michelle's title. Defaults to `Broker Associate`. |
| `NEXT_PUBLIC_C21_PROFILE_URL` | public | Link to her CENTURY 21 agent profile (footer, About, structured data). |
| `NEXT_PUBLIC_PHONE` | public | Phone as displayed. Defaults to `508-942-1180`. |
| `NEXT_PUBLIC_PHONE_TEL` | public | Phone for `tel:` links. Defaults to `+15089421180`. |
| `NEXT_PUBLIC_EMAIL` | public | Public email for the header menu, footer, contact and About pages. Defaults to `Michelle.lawton@comcast.net`. |
| `NEXT_PUBLIC_LICENSE` | public | License number for the footer. Hidden when blank. |
| `NEXT_PUBLIC_FACEBOOK_URL` / `_INSTAGRAM_URL` / `_LINKEDIN_URL` | public | Optional. Michelle's profile links; shown in the footer and given to search engines only when set. |
| `SUPABASE_URL` | server | Supabase project URL. |
| `SUPABASE_SERVICE_ROLE_KEY` | server | Service-role key. **Server only, never add `NEXT_PUBLIC_`.** |
| `RESEND_API_KEY` | server | Resend key. Email is skipped when blank; leads are still stored. |
| `LEAD_TO_EMAIL` | server | Where lead notifications go. Use commas for more than one address. Defaults to `Michelle.lawton@comcast.net`. |
| `LEAD_FROM_EMAIL` | server | Sender on a Resend-verified domain. Falls back to Resend's test sender. |
| `RATE_LIMIT_SALT` | server | Random string that salts the hashed IP for rate limiting. |
| `LEAD_WEBHOOK_URL` | server | Optional. Every lead is also POSTed as JSON here (a Zapier or Make webhook, or a CRM's inbound webhook), so leads can flow into any CRM or a Google Sheet. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION` | public | Optional. Paste the verification codes from Google Search Console / Bing Webmaster Tools. |

Never invent a license number, brokerage name, office hours, sold price or review count. If a value isn't on file, leave it blank and the row disappears.

## Supabase

Create a project, open **SQL editor**, and run [`supabase/schema.sql`](supabase/schema.sql):

```sql
-- The Lawton Collection: tables for leads and the market letter list.
-- Run once in the Supabase SQL editor. The site writes with the service-role
-- key from the server only; row level security is on with no public policies,
-- so the anon key can read or write nothing.

create extension if not exists pgcrypto;

create table if not exists public.leads (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  kind          text not null check (kind in ('contact', 'valuation', 'place', 'listing')),
  purpose       text check (purpose in ('buying', 'selling', 'both', 'question')),
  name          text not null,
  email         text,
  phone         text,
  town          text,
  market        text check (market in ('cape', 'south_shore')),
  timing        text,
  notes         text,
  listing_slug  text,
  source_page   text not null,
  list_consent  boolean not null default false,
  ip_hash       text,
  user_agent    text,
  constraint leads_contact_present check (email is not null or phone is not null)
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_ip_hash_idx on public.leads (ip_hash, created_at);

create table if not exists public.subscribers (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  email            text not null unique,
  name             text,
  market           text check (market in ('cape', 'south_shore')),
  source_page      text not null,
  consent          boolean not null default false,
  consented_at     timestamptz,
  unsubscribed_at  timestamptz,
  ip_hash          text
);

create index if not exists subscribers_ip_hash_idx on public.subscribers (ip_hash, updated_at);

alter table public.leads enable row level security;
alter table public.subscribers enable row level security;
```

Row level security is on with no policies, so only the server (service role) can read or write. The public (anon) key is refused. The script is safe to run more than once.

**Setup, start to finish**

1. Create a free project at [supabase.com](https://supabase.com) (region: US East).
2. **SQL Editor → New query**: paste [`supabase/schema.sql`](supabase/schema.sql) and click **Run**.
3. **Project Settings → API Keys**: copy the **Project URL** and the **secret** key (`sb_secret_…`, or the legacy `service_role` key). Never the publishable/anon key.
4. In Vercel, **Settings → Environment Variables** (Production and Preview), add `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `RATE_LIMIT_SALT` (any long random string).
5. **Deployments → ⋯ → Redeploy** so the new variables take effect.
6. Open `https://<your-site>/api/form-health`. It should say `"database":"ok"` and `"leadsWork":true`. It shows status words only, no data or keys.
7. Send one test message from the Contact page and look for it in **Table Editor → leads**.

Read leads in the Supabase table editor, or export them to CSV.

**What the forms were tested against**: the schema above loaded into Postgres 16 behind PostgREST (the API layer Supabase uses), with Supabase's `anon` and `service_role` roles. Contact, home value, town pages, and the market update all store correctly; the honeypot stores nothing; repeat sign-ups update one subscriber row; the anon key is refused by row level security; the rate limit stops a sixth submission from one IP within ten minutes.

## Calculators (/tools)

Four calculators, adapted from the Mullings Team client tools: monthly payment, what I can afford, what I keep when I sell, and two- or three-family rent.

- **Math**: `lib/calc.ts`, pure functions with no imports. `npm test` runs `scripts/calc.test.mjs`; CI runs it on every push.
- **Defaults are examples, not market data.** Change them in each calculator's `defaults`. The commission default (5%) is only a starting example; set it to whatever Michelle prefers.
- **Deed excise**: $2.28 per $500 on the South Shore, $3.24 per $500 in Barnstable County, price rounded up to the next $500 (`DEED_EXCISE_PER_500`). Update there if the state or county changes the rate.
- **Direct links**: `/tools#payment`, `#afford`, `#net`, `#multi`.
- **Send to Michelle**: hands the numbers to the contact form through `sessionStorage`; the lead's source page records which calculator it came from.
- **Not included, on purpose**: an automated home value estimate (the site promises none), a commercial lease calculator, and town price statistics.

## The gift page (/merry-christmas)

A private page for Michelle: a Christmas greeting and a eight-stop tour of her site. It is not linked from any page, not in the sitemap, and marked so search engines skip it; anyone with the address can still open it. It prints as a one-page card with a QR code (`public/brand/gift-qr.svg`) that opens the page. To remove it, delete `app/merry-christmas/` and the QR file.

## Market update (/market-report)

All figures live in `content/market.ts`, each beside the source it was read from and its date. The rule: print only numbers you can point to in a published report. To publish a new edition, update the numbers, dates, and sources there; the page and the dollar examples (computed from the rates) follow. State and county figures come from the monthly reports linked on marealtor.com/market-data (Market One Sheet and Local Market Update by county); Upper Cape town figures come from the Cape association's public statistics site. Town profiles (history, population, household income, median price, homes sold, days to sell, and the outside links) live in `content/towns.ts`, with the same rule; they appear on /south-shore, each town page, and the market update. `recentSales` is for Michelle's own closed sales; while it is empty, no "recently sold" section appears.

## Accessibility

- Built toward WCAG 2.2 AA. `/accessibility` says so in plain words and tells people how to reach Michelle if something gets in their way. It also says the site has not had a formal outside audit; keep that sentence true.
- Text size: `components/TextSize.tsx` (footer, phone menu, and the accessibility page) sets `data-text` on `<html>`; the sizes are in `app/globals.css`, and a one-line script in `app/layout.tsx` applies the saved choice before the page paints.
- Calculator fields are text boxes with - and + buttons, not number spinners, so the scroll wheel cannot change a value and commas show while reading. Screen readers hear one line with the main answer after typing stops.
- "Share a link to these numbers" puts the values in the address (`/tools?c=payment&price=...`). Only numbers and the listed choices are read back from a link.
- High-contrast mode (Windows) and reduced motion are handled in `app/globals.css`. Motion that starts by itself stays under five seconds.

## Guides (/start, /checklists, /glossary)

- `/start`: three taps (what, where, when) lead to a short list of next steps. "Send these answers to Michelle" opens the contact form with the answers filled in; in the command center those leads read "Start here answers". The choices and the steps each one leads to are in `components/StartHere.tsx`.
- `/checklists`: seller and buyer lists from `content/checklists.ts`. Ticks are kept in the visitor's own browser, never sent. The page prints on one sheet.
- `/glossary`: plain-English meanings from `content/glossary.ts`, kept in alphabetical order. The deed tax rates there must match `lib/calc.ts`; `npm test` fails if they drift, or if a banned word slips into either file.
- On How it works, the first glossary word in each step links to its meaning (`components/WithTerms.tsx`).
- Homes for sale shows a wish-list form while there are no listings; those leads read "Buyer wish list".

## Print and share materials (docs/)

- `docs/launch-kit.md`: posts, email, text, and tagged links.
- `docs/website-report.pdf`: the ten-page report on the design, layout, and features, prepared for Michelle in December 2026.
- `docs/qr/`: QR codes in navy on cream, PNG for printing and SVG for sign shops. Each one lands on the site with a source tag: `yard-sign`, `flyer`, `open-house`, `business-card`. Print them at least 1 inch wide (3 inches or more on a yard sign rider).
- `docs/email-signature.html`: open in a browser, copy, paste into the email app's signature settings.
- Home screen: on an iPhone, open the site in Safari, tap Share → Add to Home Screen. The LC icon and "Lawton Collection" appear like an app. The same works for `/admin`.

## Command center (/admin)

Michelle's private view of leads and market-update sign-ups, built for her phone.

- **Sign in** at `/admin/sign-in`: enter an allowed email, get a six-digit code by email, enter it. Codes work once and expire in 10 minutes; a signed cookie keeps you signed in for 30 days.
- **Who can sign in**: the addresses in `ADMIN_EMAILS` (defaults to Michelle's and Dan's).
- **Needs**: Supabase (run `supabase/schema.sql`, which adds the `admin_codes` table and the lead `status` columns) and Resend to send the code. Set `AUTH_SECRET` to any long random string in Vercel (it falls back to the Supabase key if unset).
- **Leads**: counts for new / this week / this month / all time, filters by status and area, Call / Text / Email buttons, where each lead came from, a status (New → Contacted → Closed), a private note, and a spreadsheet download.
- **Sign-ups**: the market-update list with a spreadsheet download.
- `/admin` is blocked from search engines.

## Email from @thelawtoncollection.com (Resend + Namecheap)

Lead alerts and the auto-reply are sent through Resend. They work with Resend's test sender, but to send from an address on her own domain:

1. Sign up at [resend.com](https://resend.com) (free tier is enough) and create an API key. Put it in Vercel as `RESEND_API_KEY`.
2. In Resend, **Domains → Add Domain** → `thelawtoncollection.com`. Resend shows three or four DNS records (an MX and TXT for sending, a TXT for DKIM, and optionally a DMARC TXT).
3. In Namecheap, **Domain List → Manage → Advanced DNS**, add each record exactly as Resend shows it. Host names in Namecheap are relative: if Resend shows `send.thelawtoncollection.com`, enter the host as `send`; for `resend._domainkey.thelawtoncollection.com`, enter `resend._domainkey`. Leave the existing A and CNAME records for the website alone.
4. Back in Resend, click **Verify**. It usually passes within an hour.
5. In Vercel, set `LEAD_FROM_EMAIL` to `Michelle Lawton <hello@thelawtoncollection.com>` and redeploy. Replies still go to `LEAD_TO_EMAIL` (her Comcast address) because every email sets Reply-To.
6. Check `/api/form-health`: `email` and `autoReply` should both read `on`.

## How the forms work

- Server actions in `app/actions.ts` handle every form and validate on the server.
- **Honeypot**: a hidden `website` field. If it's filled in, the submission is quietly dropped.
- **Rate limit**: at most 5 submissions per salted, hashed IP in 10 minutes, counted across both tables (a market-update box ticked on another form does not count twice). The raw IP is never stored.
- Each lead stores its `source_page` and `market` (`cape` or `south_shore`). Listing inquiries also store the listing slug.
- The market-letter checkbox is unchecked by default. Checking it adds the email to `subscribers`.
- If `RESEND_API_KEY` is set, Michelle gets a large-print email at `LEAD_TO_EMAIL` with Call, Text, and Reply buttons. Without it, the lead is still stored in Supabase and the visitor still sees the thank-you page.
- **Auto-reply**: when `LEAD_FROM_EMAIL` is a verified Resend sender, the person who wrote in gets a short fixed confirmation ("Michelle Lawton has your note"). It never includes what they typed.
- **Where leads come from**: the site remembers `utm_source`, `utm_medium`, `utm_campaign`, the referring site, and the landing page for the visit (browser session only) and stores them with the lead. Share links like `https://www.thelawtoncollection.com/?utm_source=facebook&utm_campaign=easton-open-house` to see which posts bring leads.
- **CRM handoff**: set `LEAD_WEBHOOK_URL` and every lead is also sent as JSON. In Zapier: "Webhooks by Zapier → Catch Hook" → your CRM (Follow Up Boss, HubSpot, kvCORE, a Google Sheet).

## Content

- **Listings**: `content/listings.ts`. Typed, manual entries. Put photos in `public/listings/<slug>/`. Until a photo file exists, the site shows a described placeholder. The site shows a "new listings are on the way" message when the list is empty. `lib/listings.ts` marks where an IDX adapter would go. Cape Cod & Islands MLS and MLS PIN are separate feeds and each needs the broker's signed agreement first.
- **Credentials**: `content/credentials.ts`. Designations and awards as shown on her CENTURY 21 profile. Add only what is on record.
- **Villages and towns**: `content/places.ts`. Local notes only: no prices, ratings or statistics.
- **Photography**: `content/images.ts`. Crops in `public/brand/crops/` come from the brand references in `public/brand/` (original filenames kept). These are direction images and are never shown as a listing.
- **Monogram**: `lib/monogram.ts`. Traced from `public/brand/02-name-lockup.jpg`. One path drives the header, the footer, the favicon (`app/icon.tsx`) and the Open Graph image (`app/opengraph-image.tsx`).

## Deploy on Vercel

1. Push this repo to GitHub.
2. In Vercel: **Add New → Project**, import the repo. The framework preset is Next.js; keep the defaults.
3. Under **Settings → Environment Variables**, add the variables above for Production (and Preview if you want forms to work on previews).
4. Deploy. Check that `npm run build` passes locally first.
5. Under **Settings → Domains**, add `thelawtoncollection.com` and `www.thelawtoncollection.com`, then set the DNS records Vercel shows at your registrar.
6. In Resend, verify the sending domain and set `LEAD_FROM_EMAIL` to an address on it.
7. Submit each form once on production. Confirm the row appears in Supabase and the email arrives.

## Not in this build

IDX or MLS search, maps with pins, buyer accounts, a blog engine, chat and payments are all deliberately left out.
