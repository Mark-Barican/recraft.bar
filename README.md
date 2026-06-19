# Recraft — Landing Site

A moody, cinematic landing page for **Recraft**, an intimate cocktail bar set inside a
converted vintage house. Built to match the speakeasy aesthetic: warm amber light,
inky shadows, aged wood and brick, soft film grain.

Instagram: [@recraft.bar](https://www.instagram.com/recraft.bar/)

## Tech stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** — moody palette defined in `app/globals.css`
- **Framer Motion** — staggered text reveal, scroll reveals, flickering Edison bulbs
- **Lenis** — smooth scrolling (`components/smooth-scroll.tsx`)
- **lucide-react** — icons
- **next/font** — Cormorant Garamond (display) + Inter (body)

## Run it

```bash
npm install      # already done
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Edit the content

Almost everything lives in **`lib/site.ts`** — name, tagline, Instagram link,
email/phone, address, hours, cocktail list, gallery captions, and the marquee words.
Update the `TODO` placeholders (address, phone, hours) with the bar's real details.

## Add real photos

The gallery and feature images use a styled placeholder (`components/ui/photo-frame.tsx`).
To use real shots:

1. Drop images into the `public/` folder (e.g. `public/photos/interior.jpg`).
2. Pass the path via the `src` prop, e.g.
   `<PhotoFrame src="/photos/interior.jpg" title="..." caption="..." />`
   in `components/gallery.tsx`, `story.tsx`, and `visit.tsx`.

The component already wires up `next/image` with `fill` + hover zoom when `src` is set.

## Structure

```
app/
  layout.tsx      fonts, metadata, smooth scroll, film-grain overlay
  page.tsx        section composition
  globals.css     palette, grain, glow, flicker/float/marquee animations
components/
  navbar.tsx      sticky nav + animated mobile menu
  hero.tsx        full-screen animated hero
  marquee.tsx     infinite scrolling word strip
  story.tsx       "A house, not a bar"
  cocktails.tsx   signature serves grid
  gallery.tsx     photo wall
  visit.tsx       hours, address, reserve CTA
  footer.tsx
  reveal.tsx      scroll-reveal helpers
  ui/             cta-button, photo-frame, instagram-icon
lib/site.ts       all editable content
```

## Deploy

Push to GitHub and import on [Vercel](https://vercel.com/new) — zero config for Next.js.
