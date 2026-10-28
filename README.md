# Tropicare

Website for Tropicare beverages: company and product pages plus a contact form that saves enquiries to Supabase.

## Stack

- **Next.js 16** (App Router, JavaScript) – pages, SEO and server actions
- **Tailwind CSS v4** – styling
- **Supabase** (Postgres) – stores contact form enquiries
- **Vercel** – hosting, plus a daily cron that keeps the free Supabase project awake

## Project structure

```
src/
  app/                  Routes only: each folder with page.js is a URL
    layout.js           Wraps every page; site-wide SEO metadata
    page.js             Home page  (/)
    services/           Services, lines and machinery  (/services)
    products/           Product portfolio  (/products)
    about/              About Us  (/about)
    contact/            Contact page  (/contact)
    api/keep-alive/     Daily cron endpoint  (/api/keep-alive)
  actions/              Server actions (code that runs on form submit)
  components/           Reusable UI pieces
    layout/             Header, NavMenu (active link + mobile menu), Footer
    sections/           Home page sections (Hero, Capabilities, QualityPolicy…)
    ui/                 Container, ButtonLink, SectionHeading, PageHeader
    illustrations/      Bottle SVG used in the hero and product cards
    forms/              ContactForm
  config/site.js        Business name, description, nav links, contact details
  data/                 Production lines and product range content
  lib/supabase.js       Server-only Supabase client
public/                 Logo files and other static assets
vercel.json             Cron schedule
```

Where new things go:

- New page → `src/app/<name>/page.js`
- New page → also add it to `nav` in `src/config/site.js`
- Header, footer → `src/components/layout/`
- Buttons, cards, containers → `src/components/ui/`
- Home page sections (hero, stats…) → `src/components/sections/`
- Product list and other content → `src/data/`

## Design

- Colours are tokens in `src/app/globals.css` (`brand`, `brand-deep`, `brand-soft`, `mist`, `juice`, `ink`, `muted`, `line`), used as Tailwind classes like `bg-brand` or `text-muted`.
- Fonts (set in `layout.js`): Rozha One for headings (`font-display`), Hanken Grotesk for body text, Doto for small dot-matrix labels (`font-code`), styled like batch codes printed on bottles.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the values (Supabase → Project Settings → API Keys).
3. `npm run dev` and open http://localhost:3000

## Database

Supabase table used by the contact form:

```sql
create table public.contact_submissions (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  firm_name text not null,
  email text not null,
  phone text,
  message text not null
);

alter table public.contact_submissions enable row level security;
```

RLS is on with no policies, so only the server (using the secret key) can read or write it.

Migration for databases created before `firm_name` existed (fills old rows with an empty value, then makes the column required for new rows):

```sql
alter table public.contact_submissions add column firm_name text not null default '';
alter table public.contact_submissions alter column firm_name drop default;
```

## Scripts

- `npm run dev` – start the dev server
- `npm run build` – production build
- `npm run lint` – check code for problems
