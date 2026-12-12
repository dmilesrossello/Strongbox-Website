# Homepage

## Direction

A light, cinematic walkthrough of the real Strongbox offer. Take high-level inspiration
from Anduril's pacing and transitions, but do not copy its content, layouts, assets, or
code. Use the official SB monogram, restrained sand accents, clear ink-on-white
typography, and no tilted-card layouts.

## Sections

1. **Header:** official SB monogram, navigation, member-area link, and ES/EN switch.
2. **Hero / entry:** immediately identify a CrossFit and HYROX gym in Palma de Mallorca;
   show the address, free-trial CTA, pricing CTA, and official monogram.
3. **The box:** community copy, shared effort, level-adapted classes, limited spaces, coach
   attention, and a bird's-eye illustration of two vertical sled lanes.
4. **Coach profile:** Juanjo, with his current public WodBuster photo and the published
   CrossFit Level 2, Olympic lifting, and kettlebell details.
5. **Activities:** current published activities, including Open Box, WOD, HYROX / Hybrid /
   Racing, weightlifting, gymnastics, yoga, stretching, PUMP & CARDIO, OPEN 26.3, and
   12 DAYS.
6. **Memberships:** seven current plans with published monthly prices; native disclosure
   rows reveal each plan's included activities.
7. **Timetable:** direct link to the current WodBuster timetable.
8. **Community:** lazy embed of the official Strongbox Instagram profile, including its
   current posts and videos.
9. **Contact:** current free-trial CTA, phone number, and Palma address.
10. **Footer:** official SB monogram and current legal/privacy/cookie policy links.

## Motion and interaction

- Reveal content as the reader moves through each gym chapter; show a subtle route-progress
  line.
- In the bird's-eye sled-lane illustration, tie athlete position and stride to page scroll;
  freeze when scrolling stops and reverse their facing and movement when scrolling up.
- Use smooth, restrained transitions and buttons that lift on hover.
- Do not skew, rotate, or place sections in generic tilted cards.
- Keep content visible without JavaScript and disable scroll/hover/reveal motion for
  `prefers-reduced-motion`; keep the lane illustration static in that mode.
- The Instagram embed is a third-party document; load it lazily and preserve its own
  playback controls.

## Responsive behavior

- Desktop keeps a single header row, wide chapter spacing, and large type.
- Tablet moves navigation to a second row and keeps the chapter order.
- Mobile uses a horizontal scrollable nav, full-width actions, stacked content, and compact
  price rows.

## Content source

The current public Strongbox site (`strongbox.wodbuster.com`) is the source for published
activities, membership prices, trial-class text, phone, address, member-area link,
timetable link, and legal links. Instagram content comes from `@strongbox.mallorca`. The
stale WodBuster Strong Box logo and its Bigstock backgrounds are not used.
