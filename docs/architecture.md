# Architecture

## Stack

- Astro static site with plain CSS.
- Spanish and English homepages live at `/es/` and `/en/`; the base-path root redirects to Spanish.
- GitHub is the source of truth. A local preview runs with `npm run dev`.
- Hosted on GitHub Pages at `https://dmilesrossello.github.io/Strongbox-Website/`. `.github/workflows/deploy-pages.yml` checks, builds and deploys `dist/` on each push to `main` (Daniel merges, so merging is the publish step). Pages source must be set to "GitHub Actions" in repository settings.
- Rollback: revert the commit on `main`, or re-run an earlier successful deploy run.
- There is no backend, CMS, analytics, or locally hosted contact form.

## Folder layout

- `src/pages/`: localized routes.
- `src/components/`: shared homepage markup and small scroll interactions.
- `src/content/`: Spanish and English copy and public membership details.
- `src/layouts/`: document shell, metadata, favicon, and `hreflang`.
- `src/styles/sb.css`: brand tokens, responsive styles, hover transitions, and reduced-motion behavior.
- `src/assets/fonts/`: self-hosted DM Sans files and their OFL license.
- `public/brand/`: the official SB monogram used in the page header, hero, footer, and favicon.
- `public/coaches/juanjo.jpg`: owner-requested coach photo from Juanjo's current public WodBuster profile.
- `docs/design/`: journeys and page specification.

## Routing and data flow

Each localized Astro page passes its language and content to a shared homepage component. Language switches map between matching homepages; each page emits `es`, `en`, and `x-default` alternate links. The page includes the publicly displayed memberships, activities, phone, and address from the current Strongbox website. Booking, timetable, member-area, and legal links continue to the existing WodBuster site.

Scroll reveals, the decorative progress line, and the bird's-eye illustration of two vertical sled lanes use a small local script. The athletes are a top-down sled-push sprite sheet (`public/illustrations/sled-push-sprite.png`, 25 frames made from the owner's GIF, rotated to run down the lanes, white background removed). The lane position and sprite frame follow page scroll and reverse on upward scrolling; the illustration stays static when JavaScript is unavailable or reduced motion is requested.

## External services and environment

- **WodBuster** receives visitors when they follow booking, timetable, member-area, or legal links. Any trial-class form data is entered on its existing site, not collected by this static page.
- **Instagram** is embedded from the official `strongbox.mallorca` profile in a lazy-loaded iframe. Instagram receives normal browser request metadata when the iframe loads and controls its embedded posts/videos. No Instagram video files are copied into this repository.
- DM Sans font files and the selected SB logo assets are hosted from this repository; no external font service is called.
- Juanjo's profile photo is self-hosted; the owner requested the image from the existing public WodBuster site.
- No environment variables are required.

## Decisions

| Date | Decision | Reason | Alternatives considered |
| --- | --- | --- | --- |
| 2026-12-12 | Use Astro static pages with a small local scroll-reveal/progress script. | The site is content-led but the owner requested a motion-led scroll experience. | A client-rendered framework or WebGL would add weight and complexity. |
| 2026-12-12 | Use the supplied SB monogram in the page header, hero, footer, and favicon; do not use the old WodBuster logo. | The owner prefers the monogram and explicitly identified the WodBuster image as outdated. | A newly drawn mark or old WodBuster mark would not be the approved brand. |
| 2026-12-12 | Use a light background with ink typography and restrained sand accents. | The owner requested a lighter theme and clear gym/location messaging on the first screen. | A dark, high-contrast landing page would not match the requested direction. |
| 2026-12-12 | Drive the two sled-lane silhouettes and their stride from page scroll position. | The owner requested two athletes that move only while scrolling and reverse when scrolling up. | Timed autoplay could keep moving while the visitor is stopped. |
| 2026-12-12 | Use DM Sans for large text and headings to avoid the stretched look reported by the owner. | The owner requested a sleeker, less condensed typography treatment. | The Brand Kit's Barlow Condensed headings remain available as a future option if the owner prefers them. |
| 2026-12-12 | Use a lazy Instagram profile embed instead of downloading videos. | The owner requested embeds from the official profile; Instagram controls playback and content updates. | Self-hosting videos would copy media files and require selecting approved downloads. |
| 2026-12-12 | Configure the GitHub Pages base path but do not enable deployment. | GitHub remains the code source; production publishing and settings need explicit owner approval. | Automatic deployment from `main` could publish without owner approval. |
| 2026-12-12 | Deploy to GitHub Pages with the official Actions workflow on push to `main`. | Daniel asked to open the site from a GitHub link; only he merges to `main`, so each deploy follows his approval. | Netlify/Vercel would add an account and secrets; a `gh-pages` branch adds a second source of truth. |
