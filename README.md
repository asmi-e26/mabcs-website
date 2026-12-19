# MABCS Website (Next.js + Tailwind CSS)

Structured conversion of the approved single-file prototype. The UI is unchanged: the original CSS and markup were kept as-is and split into components.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Before you start

- **Add `public/img/facade.png`.** The About section used a local file (`./img/facade.png`) that was not part of the shared code. Every other image still loads from the original Vercel Blob URLs (see `src/data/images.ts`).
- Replace `public/favicon.svg` with your real favicon (a simple placeholder is included).

## Structure

```
src/
  app/
    layout.tsx          Fonts, metadata, Header + <main> + Footer (shared by every page)
    page.tsx            Home page (composes the sections)
    globals.css         Tailwind (theme + utilities only) + imports of /styles
  components/
    layout/             Header (scroll + active link), Footer
    home/               Hero, Ticker, About, Services, ServiceCard, Process
    contact/            ContactSection, QuoteForm (client component)
    ui/                 Icons, Reveal (scroll-in animation)
  context/QuoteContext  Lets service cards pre-select a service in the form
  data/                 All copy and config: site, services, home, images
  lib/                  validators, submitQuote (stub), cn
  styles/               Prototype CSS split per section (plain CSS)
public/                 favicon, img/
```

## Notes

- **Tailwind v4 is installed without its preflight reset**, so it cannot change the approved design. Utility classes work as normal for new pages. The prototype CSS sits in the `components` layer, so utilities override it when you need them to.
- **Content lives in `src/data`.** Edit copy there rather than in components. `services.ts` is the base for the upcoming service pages (each service already has a `slug`).
- **Hash links use `/#section`** so the header and footer keep working from future inner pages.
- **Quote form** is front-end only: `lib/submitQuote.ts` is a stub that waits 900 ms (same as the prototype). Phase 2: replace it with a call to `app/api/quote/route.ts`.
- **Fonts** are still loaded with the Google Fonts `<link>` in `layout.tsx`, exactly as in the prototype. They can move to `next/font` later (the CSS font names would need updating).
- `trailingSlash: true` is set in `next.config.ts` to match the planned URLs (`/about-us/`, etc.).

## Adding a page

1. Create `src/app/about-us/page.tsx` (the header and footer come from the layout).
2. Reuse the existing classes (`.wrap`, `.h`, `.eyebrow`, `.btn`) and components, or use Tailwind utilities.
3. Add page-specific CSS as a new file in `src/styles/` and import it in `globals.css`.
