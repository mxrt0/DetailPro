# DetailPro — сайт за студио за автодетайлинг

A one-page marketing website for a fictional Bulgarian car detailing studio. All visitor-facing text is in Bulgarian.
The project is built as a portfolio piece and as a starting point for real client sites.

Live demo: https://detailpro.martinterziev.dev

**Stack:** React 19, Vite, TypeScript, Tailwind CSS v4, Lucide icons, self-hosted variable fonts (Unbounded for headings, Onest for body text, both with Cyrillic).

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check and production build into dist/
npm run preview   # serve the production build locally
npm run lint      # oxlint
```

Requires Node 20.19+ or 22.12+.

## Project structure

```
src/
  config/          All editable business content. Start here when adapting the site.
    site.ts        Name, contact details, address, hours, social links, demo mode, navigation
    prices.ts      Every price on the site (services and packages), plus the currency
    services.ts    The six services: title, description, photo
    packages.ts    The three pricing packages and what each includes
    content.ts     "Why us" points, process steps, testimonials, FAQ
    gallery.ts     Gallery photos, captions and categories
    images.ts      Hero, "about" and before/after photos
    inquiry.ts     Options for the "Услуга" select, built from services and packages
  components/
    sections/      Header, Hero, Services, About, Pricing, Process, Testimonials, Faq, Footer, PrivacyDialog
    gallery/       Gallery grid with filters, Lightbox, BeforeAfter slider
    contact/       Contact section, ContactForm, Field
    ui/            Button, Container, Photo, Reveal, SectionHeader, Logo, SocialLinks
  context/         Shared state for the selected inquiry topic
  hooks/           useActiveSection, useInView, useScrolled
  lib/             Price formatting, image URL helpers, form validation and submission
  types.ts         Shared TypeScript types
```

Page order follows the navigation: Hero → Услуги → Цени → Как работим → Галерия → За нас (why choose us) → Отзиви →
Въпроси → Контакти.

## Adapting the site for a real business

1. **Business details:** edit `src/config/site.ts` (phone, email, address, hours, social links).
2. **Demo mode:** set `demoMode: false` in `site.ts`. This removes the notes saying that prices, testimonials,
   contact details, the before/after image and the privacy policy are examples.
3. **Prices:** change the numbers in `src/config/prices.ts`. Currency is EUR (Bulgaria's currency since 2026);
   formatting uses `Intl.NumberFormat('bg-BG')`.
4. **Testimonials:** replace the sample entries in `src/config/content.ts` with real reviews, and use real names
   only with the customer's permission.
5. **Photos:** replace the Unsplash IDs in `config/images.ts`, `config/services.ts` and `config/gallery.ts`. To use
   the studio's own photos, put them in `public/images/` and change `unsplashUrl`/`unsplashSrcSet` in
   `src/lib/images.ts` (or the `Photo` component) to build local URLs.
6. **Before/after:** `BeforeAfter.tsx` currently simulates the "before" state with a CSS filter on one photo. For real
   results, give it two photos of the same car taken from the same angle.
7. **Privacy policy:** the text in `PrivacyDialog.tsx` is a generic template. Have a lawyer review it before launch.
8. **SEO:** update the title, description and Open Graph tags in `index.html`. Once the domain is known, add
   `og:url`, a canonical link and a `sitemap.xml`. For best social previews, replace `og:image` with a
   1200×630 image hosted on the site itself.

## Integrations that still need setup

### Contact form

The form validates input in the browser. It sends a JSON `POST` to the URL in `VITE_INQUIRY_ENDPOINT`:

```json
{ "name": "...", "phone": "...", "email": "...", "service": "...", "message": "..." }
```

Copy `.env.example` to `.env` and set the endpoint. Formspree, Getform, Basin or your own serverless function will all
work, as long as the endpoint returns a 2xx status on success. The service needs to accept JSON. With Formspree, use the
form's `https://formspree.io/f/<id>` URL.

**If no endpoint is set, the form does not pretend to send anything.** After a valid submission it says that online
sending is not active yet. It then offers to open the visitor's email client with the inquiry already filled in, or
to call the studio.

### Google Maps

Set `contact.mapEmbedUrl` in `site.ts` to an embed URL from Google Maps (Share → Embed a map → copy the `src` value).
Until it is set, the contact section shows a styled placeholder with an "Отвори в Google Maps" link that searches for
`contact.mapQuery`.

### Social links

`site.social` currently links to each platform's home page. Replace them with the studio's profile URLs. If you remove
an entry, its icon disappears everywhere it is used.

## Images

All photos are hotlinked from Unsplash (free license) through `images.unsplash.com`. URLs include `auto=format`
(WebP/AVIF) and a responsive `srcset`. The hero is art-directed: portrait phones get a portrait photo. Everything
below the fold is lazy-loaded. If a photo fails to load, `Photo` shows a neutral placeholder with the logo mark.

## Accessibility and motion

- Semantic landmarks, one `h1`, a section heading hierarchy, and a skip link
- Visible gold focus outlines; the mobile menu closes with Esc
- The FAQ accordion uses `aria-expanded`/`aria-controls`
- Native `<dialog>` for the lightbox and privacy policy, which gives focus trapping and Esc to close
- The lightbox supports arrow keys and swipe
- Form errors are linked through `aria-describedby`, and focus moves to the first invalid field
- The before/after slider is a real range input, so it works with the keyboard
- `prefers-reduced-motion` turns off the reveal animations, the hero sequence and smooth scrolling
