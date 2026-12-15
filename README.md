# Digi Invites

A mobile-first digital invitation storefront prototype built inside the existing TanStack Start project. The designs are original CSS invitation illustrations; all listings, contact details, reviews and form submissions are demo-only.

## Sitemap

- `/` — Home and featured invitations
- `/categories` — Seven occasion collections
- `/categories/:categorySlug` — Four sample designs for an occasion
- `/invitations/:invitationSlug` — Invitation preview, browse controls and WhatsApp enquiry
- `/testimonials` — Six sample reviews
- `/feedback` — Validated demo feedback form
- `/contact` — Demo contact form, contact details and Kolhapur map

## Main project files

```text
src/
  components/digi-invites.tsx       Shared navigation, cards and invitation artwork
  lib/digi-invites-data.ts           All sample categories, cards, reviews and business details
  lib/digi-invites-forms.ts          Client-side Zod validation rules
  routes/                            One route file per page and dynamic collection/preview
  styles.css                         Design tokens, layouts and mobile styles
  test/digi-invites-forms.test.ts    Form validation checks
```

## Run locally

Use Bun, which this project uses for package management:

```sh
bun install
bun run dev
```

The preview is available at the local address printed by the development command. Check a production build with:

```sh
bun run build
bun run test
```

## Deployment

This project uses TanStack Start and its current server build is configured for Cloudflare Workers through the Lovable project setup. Publish from Lovable to use that configured deployment path. Vercel and Netlify are not configured in this repository; deploying there would require a separately verified adapter and deployment setup rather than treating this as a static Vite site.

## Before launch

- Replace the wordmark with the approved logo and set the matching browser-tab icon.
- Replace the 28 illustrative invitation designs, titles, descriptions, prices and category copy with the real catalogue.
- Replace the demo WhatsApp number in `src/lib/digi-invites-data.ts` with the business number, then test the pre-filled invitation message and page link.
- Replace the Kolhapur sample address, phone, email, working hours, directions and map location with verified business details.
- Replace generic social links with the business's real profiles.
- Replace all six sample testimonials with permissioned, verified customer reviews.
- Connect the feedback and contact forms to an approved destination such as Google Sheets or Formspree; until then they show a local thank-you state only.
- Confirm final prices, terms, privacy wording and invitation personalisation options before publishing.