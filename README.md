# Tropicare

Website for Tropicare beverages: company and product pages plus a contact form that saves enquiries to MongoDB.

## Stack

- **Next.js 16** (App Router, JavaScript) – pages, SEO and server actions
- **Tailwind CSS v4** – styling
- **MongoDB Atlas** – stores contact form enquiries
- **Vercel** – hosting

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
  actions/              Server actions (code that runs on form submit)
  components/           Reusable UI pieces
    layout/             Header, NavMenu (active link + mobile menu), Footer
    sections/           Home page sections (Hero, Capabilities, QualityPolicy…)
    ui/                 Container, ButtonLink, SectionHeading, PageHeader
    illustrations/      Bottle SVG used in the hero and product cards
    forms/              ContactForm
  config/site.js        Business name, description, nav links, contact details
  data/                 Production lines and product range content
  lib/mongodb.js        Server-only MongoDB connection
public/                 Logo files and other static assets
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
2. Create `.env.local` with `MONGODB_URI=` set to your MongoDB Atlas connection string (Atlas → Connect → Drivers).
   To get an email for every enquiry, also add `GMAIL_USER` (the Gmail address that sends), `GMAIL_APP_PASSWORD` (a Google app password, not your normal password) and optionally `NOTIFY_EMAIL` (where alerts go; defaults to `GMAIL_USER`). Without them the form still saves enquiries and just skips the email.
3. `npm run dev` and open http://localhost:3000

## Database

The contact form saves each enquiry to the `contact_submissions` collection in the `tropicare` database. MongoDB creates both on the first submission, so there is nothing to set up.

Each document looks like:

```json
{ "name": "…", "firmName": "…", "email": "…", "phone": "…" , "message": "…", "createdAt": "<date>" }
```

On Vercel, add `MONGODB_URI` under Project Settings → Environment Variables, and in Atlas → Network Access allow Vercel to connect (Vercel's addresses change, so this usually means `0.0.0.0/0`; use a strong database password).

## Scripts

- `npm run dev` – start the dev server
- `npm run build` – production build
- `npm run lint` – check code for problems
