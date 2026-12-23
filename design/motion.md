# Spark & Spice: animations

Two lists: the owner's own animations (described in their words), and suggestions to accept or drop. Write **yes**, **no** or a change in the "Owner" column.

Rules for all of them:
- Built with CSS and small vanilla scripts (no animation library unless one clearly earns its place).
- Under `prefers-reduced-motion: reduce`, everything stops or becomes a simple fade; the marquee stands still.
- Nothing flashes more than three times a second; nothing moves forever without a way to pause it.
- Content is readable before the animation runs (no text hidden if JavaScript fails).
- Scroll-linked effects use CSS scroll-driven animations (`animation-timeline: scroll()` / `view()`), with a small script where a browser lacks them. Under reduced motion: no pinning, no parallax, words at full colour, the collage in its designed layout.
- Reference recordings live in `design/motion-refs/` (large files: keep them out of git).

## The owner's animations

| # | Where | What it should do | Reference |
|---|---|---|---|
| 1 | Hero | **On load (intro):** the hero photo first fills the whole screen edge to edge. The heading and subline rise a little and fade in, then the photo shrinks into its rounded 1262px card (corners round to 24px) and the header with the cream around it appears. **On scroll (parallax):** very subtle (owner: "needs to be very subtle"): the heading and subline lag about 12% behind the scroll. | `design/motion-refs/hero.mp4` (4.3–6.2s intro, 9.7–12.4s parallax) |
| 2 | A world of taste & spice | **Pinned heading:** "A world of taste & spice", bigger (display-xl), stays fixed in the middle of the screen while the section scrolls (owner: bigger, more in the middle, so the images go through it). **Word-by-word reveal:** the words start faint and turn full colour one by one as you scroll. **Collage passes through it (multi-speed / layered parallax):** the six project images, stacked in two close rows (owner: not much space between the first three and the second three), start below the screen and rise past the heading in front of it, about 1.6x the page speed, each slightly faster or slower than the others. The pin ends while the second row is passing the heading (owner's screenshot: "too red too long"), then the section moves on. Phones too, with the images in two columns. | `design/motion-refs/world-of-taste-and-spice.mp4` (0–2.6s reveal, 3–7s collage) |
| 3 | Past projects | **Pinned horizontal scroll:** the section stops (pins) while the row of projects scrolls right to left with the page scroll until the last project is in view, then the page continues to the sections below. On phones too. | owner's message |
| 4 | Services, Method | **Background parallax:** the fabric and cinema-seat photos lag a little behind the scroll (they drift 140 Figma px as the section passes). | owner's message |
| 5 | Whole site | **Little delights, all scroll-driven, subtle, only on things that draw the eye:** signature writes itself on; polaroid settles into its tilt and the envelope rises a little; lips "kiss" in and the martini tips into its tilt; the wax seal stamps down; testimonial hearts pop in; the heart divider beats once; the "Where to, next?" photo and zebra paper settle; the big faint SPARK & SPICE in the footer rises into place; the back-to-top button fades in after a screen of scrolling. The signature draws quickly as it comes into view and ends with a dot. | owner's message |
| 6 | Section headings | **Heading reveal** "here and there": Services, Method, Testimonials, "Where to, next?" and the newsletter headings rise softly into focus (fade, rise, blur to sharp) as they scroll in. | owner's message |
| 7 | Newsletter | **Panel opens:** the ink panel opens out from a smaller rounded shape as it scrolls in; its text and form rise in after it. | owner's message |
| 8 | Header | **Shows on scroll up:** once the page is past the header, it hides while scrolling down and slides back in, on a see-through frosted bar at the top, when scrolling up. | owner's message |

## Confirmed

| Where | What |
|---|---|
| Tagline banner | Marquee: the three phrases scroll sideways in a loop. Pauses on hover and keyboard focus. |

## Suggestions

| # | Where | Suggestion | Owner |
|---|---|---|---|
| S1 | Hero | ~~Heading rises and fades in on load~~: replaced by the owner's animation 1. Still possible on top: the italic "spark" and "spice" arrive a beat after the rest. | |
| S2 | Header | On scroll down the header tucks away; on scroll up it comes back, with the cream background. | |
| S3 | Intro statement | The lips cut-out "kisses" in (small scale + fade), the martini tips slightly as it enters. "skips" is written on, as if by pen. | |
| S4 | Story letter | Letter and polaroid slide in from opposite sides and settle at their tilt. The "Read my story" card rises out of the envelope on hover. | |
| S5 | World of taste & spice | ~~Gentle parallax~~: replaced by the owner's animation 2. | |
| S6 | Services | Fabric photo slowly pans; button fills with cream on hover, text turns wine. | |
| S7 | Past projects | Row of projects scrolls sideways by drag, swipe or arrow buttons, snapping to each card. | |
| S8 | Method | The wax seal "stamps" down (drops, small bounce) when the card comes into view. | |
| S9 | Testimonials | Cards rise in one after another; the heart beats once. | |
| S10 | Where to, next? | The three buttons slide in from the right, one by one; on hover each shifts a few pixels and darkens. | |
| S11 | Heart divider | Single heartbeat when it comes into view. | |
| S12 | Footer | The large faint "SPARK & SPICE" letters slide up into place; links get an underline that draws from the left on hover. | |
| S13 | Every section | Headings and paragraphs fade up gently on scroll (the "default" entrance), used sparingly so it doesn't feel busy. | |
