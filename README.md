# Leather & Canvas Masters (Next.js)

Next.js 15 (App Router, TypeScript). The old plain HTML/CSS version is kept in `../leather-canvas-masters`.

## Run
    npm install
    npm run dev      # http://localhost:3210
    npm run build && npm start

## Adding photos
Drop the photo in `public/photos/` (max 1400px wide) and add one line to `lib/catalog.ts`.
Category cards, counts, filter buttons and the lightbox update on their own. New categories go in `categories`.

## Where things are
- `app/page.tsx` page order, `app/layout.tsx` fonts + SEO, `app/globals.css` styles
- `components/` one file per section; `lib/wa.ts` WhatsApp number, phones and message helper

## Still to fill in
- Email (see the `EMAIL:` comment in `components/Contact.tsx`, and add it to the JSON-LD in `app/page.tsx`)
- Clean logo file (current `public/logo-*.png` was cut from the invoice book photo)
- Photos for tarpaulins, car ports, camping essentials, leather belts; real reviews; social links
