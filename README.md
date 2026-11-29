# Weavora — Website

A production-ready Next.js website for **Weavora**, a Pune-based B2B biofibre packaging
brand. Built with Next.js 14 (App Router), TypeScript, Tailwind CSS and Framer Motion,
carrying the visual identity from the Weavora presentation deck into an interactive site.

---

## 1. What's inside

- **Home** — hero, "waste → fibre → purpose" story, material breakdown, process journey,
  product preview, sustainability/impact section, story teaser, CTA
- **Our Story**, **Materials**, **Products** (with detail modal), **Sustainability**,
  **For Businesses** (with a working, validated quote form), **Contact**, **FAQ**
- Sticky navbar with mobile menu, footer, floating WhatsApp button
- SEO metadata, Open Graph tags, sitemap.xml, robots.txt, favicon
- All content centralised in `lib/content.ts` — no text is hard-coded inside components
- Real photography from your presentation deck and product photos, cropped and placed
  under `public/images/`

## 2. Install dependencies

```bash
npm install
```

## 3. Run locally

```bash
cp .env.example .env.local   # then fill in the values, see section 6
npm run dev
```

Visit `http://localhost:3000`.

> **Note on fonts:** the site loads "Playfair Display" and "Inter" from Google Fonts at
> build time via `next/font/google`. This requires outbound internet access during
> `npm run build` / `npm run dev`. If you're building in a fully offline/sandboxed
> environment, that step will fail — it will work normally on your machine, CI, and on
> Vercel.

## 4. Adding your own images

Replace the placeholder/derived images in `public/images/` with your own high-resolution
photography when you have it. Keep the same filenames or update the paths in
`lib/content.ts`:

- `public/images/hero/` — hero and homepage imagery (currently: real product photo +
  cropped visuals from your presentation deck)
- `public/images/materials/` — the four material tiles (water hyacinth, flower waste,
  recycled paper, natural binder)
- `public/images/products/` — one image per product card
- `public/images/hero/og-image.jpg` — used for social sharing previews (1200x630)

Everything currently in place was sourced directly from your uploaded presentation and
product photos — nothing was replaced with generic stock imagery.

## 5. Editing brand content

Open **`lib/content.ts`**. Everything editable lives here:

- `brand` — name, tagline, description, SEO title/description
- `nav` / `footerNav` — navigation links
- `wasteStreams`, `binders` — the material story
- `journeySteps` — the 6-step process timeline
- `products` — product cards (name, description, material, applications, MOQ, image)
- `impactStatements`, `businessProjections` — sustainability copy. Projections are
  clearly labelled "Projected" per your instruction — do not present them as achieved
  results.
- `howItWorks`, `businessReasons` — the For Businesses page
- `faqs` — the FAQ page and accordion

No component files need to be touched for text changes.

## 6. Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_FORM_ENDPOINT` | Where the quote form POSTs its JSON payload. See below. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | International format, digits only, e.g. `919812345678`. Leave empty to hide the floating WhatsApp button. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Shown on the Contact page and footer. |
| `NEXT_PUBLIC_CONTACT_PHONE` | Shown on the Contact page and footer. |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Optional — hides the icon if empty. |
| `NEXT_PUBLIC_LINKEDIN_URL` | Optional — hides the icon if empty. |

### Connecting the quote form before launch

The form at `/for-businesses#quote` validates all fields client-side. Until
`NEXT_PUBLIC_FORM_ENDPOINT` is set, submissions are only logged to the browser console
and a dev-mode notice is shown on the form — **this is intentional**, so the site never
pretends to send an enquiry it can't actually deliver.

To connect it for real, you have two simple options:

**Option A — a form service (fastest):**
1. Create a form on [Formspree](https://formspree.io) or [Getform](https://getform.io).
2. Set `NEXT_PUBLIC_FORM_ENDPOINT` to the endpoint URL they give you.
3. Done — `QuoteForm.tsx` already POSTs a JSON body to whatever URL is configured.

**Option B — your own API route:**
1. Add `app/api/quote/route.ts` that receives the POST body and emails/stores it
   (e.g. via Resend, SendGrid, or a database).
2. Set `NEXT_PUBLIC_FORM_ENDPOINT=/api/quote`.

### Configuring WhatsApp

Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to your business number in international format with
no `+`, spaces or dashes (e.g. `919812345678`). The floating button and the pre-filled
message are already wired up in `components/WhatsAppButton.tsx`.

## 7. Deploying to Vercel

1. Push this project to a GitHub/GitLab/Bitbucket repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Add the environment variables from section 6 in the Vercel project settings
   (Settings → Environment Variables).
4. Deploy. Vercel auto-detects Next.js — no extra build configuration is needed.

## 8. Connecting a custom domain

In the Vercel dashboard: **Project → Settings → Domains → Add**, then follow Vercel's
instructions to point your domain's DNS (usually an `A` record or `CNAME`) at Vercel.

## 9. Updating SEO information

- Global title/description: `lib/content.ts` → `brand.metaTitle`, `brand.metaDescription`
- Per-page metadata: the `export const metadata` block at the top of each
  `app/**/page.tsx` file
- Site URL used for canonical links, sitemap and Open Graph: update the
  `https://weavora.example.com` placeholder in `app/layout.tsx`, `app/sitemap.ts` and
  `app/robots.ts` once you have a real domain

---

## ASSUMPTIONS / NEEDS FROM YOU

The build followed your "do not invent" rules strictly. Before launch, replace these:

1. **Contact details** — `.env.example` ships with empty/placeholder email, phone,
   Instagram and LinkedIn. Fill these in with your real details.
2. **WhatsApp number** — the floating button won't appear until
   `NEXT_PUBLIC_WHATSAPP_NUMBER` is set.
3. **Form endpoint** — the quote form works and validates correctly today, but
   submissions only reach you once `NEXT_PUBLIC_FORM_ENDPOINT` is connected (see
   section 6).
4. **Product dimensions/MOQ** — left as "Available in multiple sizes" / "Ask us for
   current bulk order minimums" since no exact figures were provided. Update
   `lib/content.ts` → `products` once you have them.
5. **Sustainability numbers** — the Sustainability page uses only qualitative
   statements and clearly-labelled business-plan projections (Year 1/2/3 bag volumes).
   No carbon/water-savings statistics were invented, per your instructions — add them
   only once you have verified figures.
6. **Legal pages** — `/privacy` and `/terms` currently contain placeholder text and
   need real policy content before launch.
7. **Product photography** — current images are cropped from your presentation deck and
   the product photo you uploaded. Replace with dedicated studio photography when
   available (see section 4).
8. **Domain** — replace the `weavora.example.com` placeholder wherever it appears once
   you have a real domain (see section 9).

## Remaining launch blockers

- [ ] Real contact details and WhatsApp number
- [ ] A connected form endpoint for the quote form
- [ ] Verified product dimensions/MOQ, if you want to state them
- [ ] Real privacy policy / terms content
- [ ] A production domain

## Tech stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide React icons
