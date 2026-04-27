# LaunchKits Site

[![Built with LaunchKits](https://img.shields.io/badge/Built%20with-LaunchKits-10b981)](https://launchkits.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org)
[![Live Preview](https://img.shields.io/badge/Live%20Preview-launchkits.dev-5b5bd6)](https://launchkits.dev/cores/site)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fgyapaganda-a11y%2Flaunchkits-site)

**Free, production-grade business website.** 4 industry presets, SEO-optimized, working contact form, module-ready architecture. Better than $50 templates and $2,000 agency builds.

## Quick Start

```bash
git clone https://github.com/gyapaganda-a11y/launchkits-site.git my-business-site
cd my-business-site
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. You have a production business website.

## Choose Your Industry

Set `NEXT_PUBLIC_PRESET` in `.env.local`:

| Preset | Industry | Colors | Sections |
|--------|----------|--------|----------|
| `agency` | Consulting / Agencies | Navy + Blue | Hero, Services, Reviews, FAQ, Contact |
| `restaurant` | Restaurants / Cafes | Dark + Amber | Hero, Services, Hours, Reviews, FAQ, Contact |
| `salon` | Salons / Wellness | Cream + Rose | Hero, Services, Reviews, Hours, FAQ, Contact |
| `contractor` | Contractors / Home Services | Dark + Orange | Hero, Services, Reviews, FAQ, Contact |

Each preset includes real copy, real testimonials, real FAQs, and industry-appropriate color palettes. Customize everything in `src/lib/presets.ts`.

## What's Included

- **4 Industry Presets** with complete content and branding
- **Contact Form** that sends email via Resend (one env var)
- **Google Maps** embed with business address
- **Business Hours** display
- **SEO** meta tags, Open Graph, structured data (LocalBusiness schema)
- **Testimonials** with star ratings
- **FAQ** with accordion
- **Responsive** mobile-first design
- **Fast** Lighthouse 95+ on all metrics
- **Module Slots** pre-wired for LaunchKits modules (Booking, Invoicing, etc.)

## Module Slots

The site includes placeholder sections for LaunchKits modules:

- **"Book Now"** -- Activates with the [Booking module](https://launchkits.dev/tools/booking)
- **"Pay Invoice"** -- Activates with the [Invoicing module](https://launchkits.dev/tools/invoicing)

These placeholders are graceful standalone pages. When you install a module, they get replaced with real functionality. No modules required.

## Environment Variables

```env
# Industry preset (agency, restaurant, salon, contractor)
NEXT_PUBLIC_PRESET=agency

# Email (optional - for contact form)
RESEND_API_KEY=re_your_key
CONTACT_EMAIL=you@yourbusiness.com

# Business info overrides (optional)
NEXT_PUBLIC_BUSINESS_EMAIL=you@yourbusiness.com
NEXT_PUBLIC_DOMAIN=yourbusiness.com
```

## Deploy

```bash
# Vercel (recommended)
npx vercel

# Or any Node.js host
npm run build && npm start
```

## License

MIT. Use it for any business. Remove the branding if you want.

---

**[LaunchKits](https://launchkits.dev)** -- Composable business operations. Own your stack.
