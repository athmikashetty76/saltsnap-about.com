# salt.snap — South India's New Age Storytellers

Website for **Salt Snap**, a digital media and content house telling food, voxpop,
entertainment and lifestyle stories from Bengaluru, Mangaluru and beyond.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 ·
Motion · Lucide icons · hand-built SVG illustrations ·
`next/image`. Light and dark themes.

---

## Quick start

Requires Node.js 20 or later.

```bash
npm install
npm run dev          # http://localhost:3000 (Turbopack + pre-compiles every page)
```

> `npm run dev` warms the main routes first. Development mode can still compile routes after edits. `npm run dev:plain` skips warming. Production Link prefetching is enabled for the main menu.

For a local production-speed preview (stop the development server first):

```bash
npm run preview:build
npm run preview:start
```

This uses a separate `.next-preview` build in server mode, retaining the contact API. The existing default static export configuration is unchanged; see the deployment note below. No navigation latency has been measured for this update.

Copy `.env.example` to `.env.local` and fill in:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used for the sitemap, robots and Open Graph |
| `CONTACT_WEBHOOK_URL` | Contact and collaborate forms POST each enquiry here as JSON (Zapier, Make, Slack, Formspree, your own API). **Without it, forms work in dev only. In production they show an honest "not connected" error with an Instagram DM fallback.** |

---

## Project structure

```
src/
  app/                     Routes (App Router)
    page.tsx               Home
    videos/ [slug]/        Video library (search + filter) and video detail
    categories/ [slug]/    Category index and detail
    creators/ [slug]/      Creator index and profile
    about/ services/ work/ case-studies/ [slug]/
    contact/ collaborate/  Enquiry forms
    privacy/ terms/        Legal templates
    api/contact/route.ts   Form endpoint (validation, honeypot, webhook)
    not-found.tsx          Custom 404
    sitemap.ts robots.ts   SEO
    template.tsx           Page transitions
  content/                 ALL editable copy and data. Edit here, not in components.
    site.ts                Brand, nav, verified socials, placeholder flag
    videos.ts              Instagram reels
    categories.ts creators.ts services.ts work.ts
  components/
    art/                   SVG illustrations: brush stroke, arrows, scribbles,
                           stamp, leaves, tape, torn-paper clip-path
    home/                  Home page sections
    layout/                Navbar, mobile menu, search, footer, logo
    ui/                    Buttons, Polaroid, Reveal/Parallax, cards, etc.
    video/                 Video modal, click-to-load embed, cards, browser
    forms/                 Enquiry form (validation, loading/success/error)
  lib/                     GSAP setup, search, shared validation
public/
  images/                  Optimised photographs (WebP) and cut-outs (PNG)
  textures/                Paper grain and fibre SVGs
scripts/                   Image download and processing pipeline
docs/IMAGE-PROMPTS.md      AI prompts for every photo slot
```

---

## Content editing

* **Videos:** `src/content/videos.ts`. Each entry needs the Instagram reel ID,
  the part of the URL after `/reel/` (e.g. `Dc0TFmczhNr`). Playback uses Instagram's
  official embed and only loads when someone presses play.
* **Socials:** `src/content/site.ts`, under `socials`. Only verified profiles. A `null` entry is
  hidden everywhere. Currently only Instagram is set.
* **Creators, categories, services, case studies:** the matching file in `src/content/`.

---

## Images

### Current status: placeholders ⚠️

All photographs in `public/images/` are **Unsplash placeholders** (Unsplash
License: free for commercial use, no attribution required). They are **not**
Salt Snap photos, and the people shown are **not** Salt Snap creators. The site
discloses this in the footer and on creator pages while
`PLACEHOLDER_MEDIA = true` (`src/content/site.ts`).

### Replacing an image (no code changes)

Export your photo at the size below, save it as WebP (quality ~80) and overwrite
the file with the **same name**.

| File | Size (px) | Used in |
|---|---|---|
| hero-food.webp | 1600 × 2000 | Hero main photo |
| bengaluru-portrait.webp | 1200 × 1500 | Hero Polaroid |
| mangaluru-coast.webp | 1200 × 900 | Hero Polaroid |
| featured-video.webp | 2400 × 1350 | Featured video and its reel thumbnail |
| thumb-seafood / students / welcome / pav .webp | 640 × 360 | Video thumbnails |
| cat-food / voxpop / entertainment / lifestyle .webp | 900 × 1200 | Category cards |
| creator-1 … creator-8.webp | 600 × 600 | Creator portraits |
| about-production.webp | 1200 × 1500 | About collage |
| about-temple.webp, about-team.webp | 1200 × 900 | About collage |
| journey-banner.webp | 2520 × 1080 | Journey banner |
| collab-team.webp | 1200 × 900 | Let's Create Together |
| camera-cutout.png | 1200 × 900, transparent | Let's Create Together |
| og-image.jpg | 1200 × 630 | Social share preview |

Keep faces in the upper-middle of portrait photos; the layouts crop with
`object-cover`. To adjust a crop, change the `object-[x_y]` class on that image.

**Hero pop-out cut-out:** add a transparent PNG of the hero subject at
`public/images/hero-food-cutout.png` (same framing as `hero-food.webp`) and set
`heroCutout` in `src/content/site.ts`. The subject will then break out of the frame.

When every photo is original, set `PLACEHOLDER_MEDIA = false`.

### Regenerating the placeholder set

```bash
npm run images
```

This downloads the Unsplash originals listed in `scripts/process-images.mjs`,
then resizes, crops and converts them, and keys out the camera background. To
use your own originals, put them in `.image-cache/` and point the script at
them.

### Generating matching photos with AI

`docs/IMAGE-PROMPTS.md` has a ready-to-use prompt for every slot, written to
match the design reference. Generated people are fictional and must stay
labelled as placeholders.

---

## Design system

* Colours (`src/app/globals.css`): paper `#FCFBF8`, ink `#111111`,
  coral `#F26350`, peach `#FCE1D2`, sand `#F0EDE7`, muted `#666666`

### Light and dark themes

* The theme follows the visitor's device setting by default. The sun/moon button in the header
  switches it, and the choice is saved in `localStorage`.
* A tiny inline script in `layout.tsx` sets `<html data-theme>` before the page paints, so there's no flash.
* Theme-aware tokens (`paper`, `ink`, `peach`, `sand`, `muted`, `card`, `night`) are CSS variables
  redefined under `:root[data-theme="dark"]`. Use them instead of hard-coded colours.
* `bg-night` is for always-dark blocks (featured video, journey banner, footer, photo
  overlays). Buttons use `bg-ink text-paper`, so they invert automatically in dark mode.
* Polaroids and paper notes stay light in both themes (they're "physical" objects), with `text-night` captions.
* Type: Playfair Display (headings), DM Sans (body and nav), Caveat (handwritten). The fonts are
  bundled in `src/fonts` (SIL Open Font License, via Fontsource), so builds work offline.
  Sizes use `clamp()` (`text-hero`, `text-h2`, `text-h3`).
* Utilities: `polaroid`, `tape`, `blob`, `zoom-media`, `accent`, `accent-serif`,
  `eyebrow`, `hand`, `container-site`
* Torn edges: `tornClipPath({ seed, amp })` from `components/art`

## Motion and accessibility

* **Nothing animates on scroll.** No scroll reveals, no parallax, no smooth scrolling, so the page scrolls
  natively and stays fast on phones. `Reveal` and `Parallax` are now plain wrappers.
* Page switches are instant (no loader, no transition). `components/layout/InstantNav.tsx` prefetches
  every main page while the browser is idle, and starts navigating on mouse press (touch keeps normal taps).
  Measured in production: the new page is on screen 28–48 ms after pressing the button. Light, snappy touches only: a quick hero load-in, a tilted ticker band (`components/ui/Marquee.tsx`,
  pauses on hover), a "New reels every week" sticker, a sticker-style hover `lift` on cards, an
  animated nav underline, the mobile menu, and modals.
* `prefers-reduced-motion` is respected (`MotionConfig` plus a CSS fallback; the ticker stops).
* Skip link, visible focus rings, labelled controls, `aria-current` nav, focus
  handling in modals, Escape to close, 44 px touch targets, keyboard-scrollable carousels

## Known gaps and placeholders

| Item | Status |
|---|---|
| Photography | Unsplash placeholders, to be replaced with original Salt Snap photos |
| Hero subject cut-out | Slot ready (`heroCutout`), no cut-out supplied yet |
| Creator names, bios and photos | Sample role-based profiles, to be replaced with real creators |
| Video titles and descriptions | Working copy from the design reference. Confirm each matches its reel. View counts are hidden until real numbers are available. |
| Follower count "6.7K+" | From the design brief. Verify before launch. |
| YouTube, Facebook, X | Hidden until verified URLs are provided |
| Case studies | Sample structure, no real client results |
| About copy, legal pages | Draft or template text, to be reviewed |
| Form delivery | Needs `CONTACT_WEBHOOK_URL` in production |

## December update — authentic media and production clips

The published video index contains Instagram and YouTube only. Four Drive clips
are embedded on Home, About, Services and Our Work using click-to-load players;
clip five is not displayed. Set sharing to Anyone with the link / Viewer and
verify playback and titles before publishing. Preview images are real supplied
studio photographs, not extracted video frames. No uploaded beer photographs
were added. Case study graphics use supplied brand logos or a text-only title
where campaign imagery is missing. Creator-specific credits and social links
remain unchanged until confirmed. The About timeline is edited/condensed from
the supplied company story; no historical photographs or CRM screenshots are
asserted to be archival or live product imagery.

Deployment note: the inherited next.config.ts has output: "export", but the
existing POST /api/contact endpoint requires server hosting. For functional
server-side enquiries, remove output: "export", configure CONTACT_WEBHOOK_URL,
and deploy with a Node.js Next.js server. For static cPanel hosting, the form
must instead use an independently hosted endpoint and the incompatible route
must be removed from the static build. This update preserves the existing
hosting configuration rather than making that choice on your behalf. In both
modes, configure the real canonical domain before publishing.
