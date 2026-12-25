# Spark & Spice: design tokens

Read from the Figma CSS (`design/css/landing.md`), the frame `frames/landing-1440.png` and the owner's notes. Every value here goes into `@theme` in `src/styles/global.css`. Nothing is invented: "to confirm" means not settled yet.

Status: **landing page at 1440 fully specified.** No phone (375) frame yet.

## Colours

Hex values given by the owner, confirmed by the Figma CSS and by sampling the frame. Names are proposals (named after the brand, not the use); the owner can rename them.

| Token | Hex | Owner's name | Where it appears on the landing page |
|---|---|---|---|
| `--color-spice` | `#A22127` | primary | Tagline banner, red section, "them", "I want to see your work" button, the faint footer word (16% opacity) |
| `--color-paper` | `#FBF8EF` | background | Page background, portfolio text card, text on dark sections, Subscribe button |
| `--color-ink` | `#0B0402` | secondary | Text, "Start your project" and "Sign me up" buttons, newsletter panel |
| `--color-wine` | `#450405` | also secondary | Portfolio section, footer, "I want to know how it works" button, "View full project", contact line |
| `--color-sage` | `#698D7E` | here and there | Accent |
| `--color-sage-deep` | `#5A796C` | sage, a bit darker (owner's choice) | Method card, so its paragraph passes 4.5:1 |
| `--color-blush` | `#F88294` | here and there | Pink zebra paper, footer "MENU" label |
| `--color-rose` | `#FAA1AF` | (not in Figma) | The Website Experience's colour: blush lightened 25% towards white (owner's request) |
| `--color-rose-deep` | `#E4586D` | (not in Figma) | Rose twice as dark (lightness 81% → 62%): the scalloped photo frames on the Website Experience page (owner's request: black was too strong) |
| `--color-petal` | `#FAE3DF` | (not named) | The blog post's author card |
| `--color-gold-deep`, `--color-gold`, `--color-gold-light` | `#9A7432`, `#C9A55C`, `#F2DEB0` | (not in Figma) | The contact opener's gold edge, under the carved frame image (owner's request); decoration only, never text |
| `--color-white` | `#FFFFFF` | (not named) | Testimonial cards, photo borders, headings on photos |

**Near-blacks merged into `ink`.** The Figma CSS uses seven blacks that are indistinguishable on screen: `#000000` (most text), `#0F0403` (intro heading), `#131315` (testimonials), `#1C0B09` (card borders), `#090201` / `#080200` (buttons), `#0D0503` (newsletter panel). All become `ink`. Likewise `#FAF9F4` (one button border) becomes `paper`.

### Contrast checks (WCAG 2.2 AA)

| Foreground | Background | Ratio | Needs | Pass |
|---|---|---|---|---|
| ink | paper | 19.15 | 4.5 | ✅ |
| ink | white | 20.34 | 4.5 | ✅ |
| paper | spice | 7.11 | 4.5 | ✅ |
| paper | wine | 15.54 | 4.5 | ✅ |
| paper | ink | 19.15 | 4.5 | ✅ |
| spice | paper | 7.11 | 4.5 | ✅ |
| wine | paper | 15.54 | 4.5 | ✅ |
| ink | blush | 8.34 | 4.5 | ✅ |
| spice | wine | 2.19 | 4.5 | ❌ not used: footer "MENU" is blush (owner OK) |
| blush | wine | 6.77 | 4.5 | ✅ footer "MENU" label |
| rose | wine | 8.4 | 4.5 | ✅ the Website Experience's folder, card and band |
| paper / white | sage | 3.46 / 3.68 | 4.5 | ❌ not used for body text |
| paper | sage-deep `#5A796C` | 4.51 | 4.5 | ✅ method card text |
| ink | sage | 5.53 | 4.5 | ✅ |
| ink | petal | 16.58 | 4.5 | ✅ blog author card |
| spice | ink (link next to body text) | 2.70 | 3 | ❌ so links in posts are spice **and** underlined |

Text over photos sits on dark overlays from Figma (hero 20%, services 41%, method 68%, project image 47% black); checked once built.

## Fonts

| Token | Family | Weights / styles used | Letter spacing | Licence |
|---|---|---|---|---|
| `--font-display` | Instrument Serif | 400, 400 italic | -0.02em | SIL Open Font License (Google Fonts) |
| `--font-body` | Momo Trust Sans | 300, 400, 600 | -0.02em | SIL Open Font License (Google Fonts) |
| `--font-script` | Monsieur La Doulaise | 400 | -0.02em for "skips" and "past projects"; none on the logo | SIL Open Font License (Google Fonts) |
| `--font-button` | Libertinus Serif | 400 | -0.03em | SIL Open Font License |


"Read more about my story" on the envelope card was Newsreader in Figma; the owner chose Libertinus Serif instead (four fonts in total).

All self-hosted as woff2, subset to Latin (plus Cyrillic if the site goes Macedonian). Preloaded: Instrument Serif 400, Momo Trust Sans 400.

## Text styles (1440)

Line heights in Figma are written as `124%` or `109.78%`; kept as ratios. Odd sizes such as 69.2752px come from groups scaled in Figma; kept to two decimals, so the page matches exactly.

| Token | Font | Size | Line height | Weight / case | Used for |
|---|---|---|---|---|---|
| `--text-display-2xl` | Instrument Serif | 112.7px (measured from the portfolio frame) | 1.1 | 400 | Portfolio hero "A Portfolio of projects" |
| `--text-display-lg` | Instrument Serif | 101.13px (measured from the blog frame) | 1.1 | 400 | Blog hero "Pull up a chair, darling." |
| `--text-display-xl` | Instrument Serif | 94.12px | 103px | 400 | "Brand & Website Design" |
| `--text-title` | Instrument Serif | 71.4px (measured from the portfolio frame) | 124% | 400 | Portfolio project names |
| `--text-display` | Instrument Serif | 87.69px | 96px | 400 | "hear it from them", "Where to, next?", "Hear it from me" |
| `--text-display-sm` | Instrument Serif | 81.56px (measured from the about frame) | 1.0947 | 400 | My story "I took the long way, so you don't have to." |
| `--text-h1` | Instrument Serif | 69.28px | 76px | 400 | Hero heading, "Years of tasting…", "A world of taste & spice" |
| `--text-h1-sm` | Instrument Serif | 63.9px | 70px | 400 | Links page: "Take a look around", "Hi! I'm Tijana" (measured from the frame) |
| `--text-h2` | Instrument Serif | 61.36px | 1.24 | 400 | "The Spark & Spice method", "A little spice in your inbox." |
| `--text-h3` | Instrument Serif | 52.69px | 1.24 | 400 | Project name on image ("FLEUR & FOLLE") |
| `--text-nav-lg` | Instrument Serif | 48.03px | 1.24 | 400 | Footer menu links |
| `--text-wordmark` | Instrument Serif | 273.27px | 1.24 | 400 italic | Faint "SPARK & SPICE" in the footer |
| `--text-script-xl` | Monsieur La Doulaise | 101.13px | 1.0978 | 400 | "skips" |
| `--text-script-lg` | Monsieur La Doulaise | 81.02px | 1.24 | 400 | "past projects" |
| `--text-logo-lg` | Monsieur La Doulaise | 56.96px | 89px | 400 | Footer logo |
| `--text-logo` | Monsieur La Doulaise | 32px | 50px | 400 | Header logo |
| `--text-label` | Momo Trust Sans | 24px | 1.24 | 400, uppercase | Footer "MENU", "LET'S CONNECT" |
| `--text-lead` | Momo Trust Sans | 20px | 1.24 | 400 | Section paragraphs; eyebrows ("SERVICES I OFFER", "PORTFOLIO OF", "CLIENT TESTIMONIALS", written in capitals) |
| `--text-lead-loose` | Momo Trust Sans | 20px | 1.44 | 400 | Portfolio text card |
| `--text-tag` | Momo Trust Sans | 20px | 1.24 | 600, uppercase | Tagline banner |
| `--text-body` | Momo Trust Sans | 18px | 1.24 | 400 | Letter |
| `--text-body-alt` | Momo Trust Sans | 18.49px | 1.24 | 400 | "Ready for a brand…" (uppercase), contact line (underlined), newsletter paragraph |
| `--text-subline` | Momo Trust Sans | 18px | 1.0978 | 400, uppercase | Hero subline |
| `--text-card` | Momo Trust Sans | 17.74px | 1.24 | 400 (quote), 600 (name), 300 (role) | Testimonials |
| `--text-ui` | Momo Trust Sans | 16px | 21px | 300 | Header "Menu" |
| `--text-note` | Momo Trust Sans | 16px | 1.24 | 400 | Footer "Mood boards, makeovers…" |
| `--text-small` | Momo Trust Sans | 14px | 1.24 | 400 | Footer contact line and © |
| `--text-button-sm` | Libertinus Serif | 20px | 1.0978 | 400 | "Start your project" |
| `--text-button` | Libertinus Serif | 24px | 1.0978 | 400 (some uppercase) | Outline buttons; newsletter field and Subscribe (24.13px in Figma) |
| `--text-button-lg` | Libertinus Serif | 31.94px | 1.0978 | 400, uppercase | The three "Where to, next?" buttons |
| `--text-envelope` | Libertinus Serif | 35.14px | 1.0978 | 400, -0.03em | "Read more about my story", rotated -6.88° |

Phone sizes: to come from a 375 frame, or interpreted (large headings scale down with `clamp()`).

## Layout (1440)

| Token / item | Value | Source |
|---|---|---|
| `--container-max` | 1262px | Hero, banner, header frame |
| `--gutter` (desktop) | 89px | 1440 − 1262 = 2 × 89 |
| `--container-narrow` | 1050px | Method card, newsletter panel |
| Header row | 1145px wide, 50px tall, 44px from the top; "Menu" text and icon 21px apart | Frame 34712 / 34711 |
| Header → hero | 26px | Frame 34715 gap |
| Hero card | 1262 × 569px, padding 208px 262px 94px, text box 738px wide, subline 210px below heading top, 543px wide | Frame 34714 / 34713 |
| Hero → banner | 25px | 689 → 714 |
| Banner | 1262 × 57px, padding 16px 24px | Frame 34729 |
| Text widths | 570px (section paragraphs), 595px (intro), 765px (method), 954px (newsletter), 1045px (portfolio line), 859px (intro heading) | CSS |
| Buttons | outline: padding 16px, height 60px, border 1px; header: padding 12px 16px, 46px; large: padding 21.29px, 77.59px tall | CSS |
| Footer | 774px tall; content 93px from left, 123px from right; menu columns 188px apart; rows 59.59px apart; icons 54px with 12px gaps | CSS |

Sections, top to bottom (y in the 10245px frame):

| Section | Top | Height | Inner spacing |
|---|---|---|---|
| Header + hero | 44 | 645 | |
| Banner | 714 | 57 | |
| Intro statement | heading 938 | to 1317 | heading 228px tall, paragraph 1217 |
| Story letter | 1473 | to ~2440 | letter text inset 98px left, 103px top; polaroid 1530; envelope 1888 |
| Red section | 2602 | 1413 | first image starts 44px above the section (overlaps the cream) |
| Services (photo) | 4015 | 690 | eyebrow 106px from top, heading +96, paragraph +144, button +167 |
| Past projects (wine) | 4705 | 1278 | eyebrow 119px from top, cards at 5045 (537px tall, 43px apart) |
| Method (photo) | 5983 | 852 | card at 6219 (447px tall), seal overlaps the card top by 73px |
| Testimonials | eyebrow 6955 | to ~7622 | cards 360 × 460px, 29px apart |
| Where to, next? | 7863 | to 8711 | buttons at 8218 / 8367 / 8516 (149px apart), contact line 8665 |
| Newsletter | 8830 | 389 | heading +53, paragraph +157, field +255 |
| Heart divider | 9219 | 286 | |
| Footer | 9471 | 774 | "MENU" +127, links +185, big word +364, logo +474, small print +656 |

Note: in Figma the footer starts 2px from the left edge (left: 2px, width 1438px). Treated as full width.

## Shape

| Token | Value | Where used |
|---|---|---|
| `--radius-lg` | 24px | Hero card, method card, newsletter panel |
| `--radius-xl` | 40px | How it works hero card (measured from the exported photo) |
| `--radius-md` | 16px | Tagline banner |
| `--radius-sm` | 8px | Social icon tiles |
| `--radius-arch` | 180.04px (half the card width: a full quarter circle) | Top outer corner of the left and right testimonial cards |
| Buttons, portfolio cards, middle testimonial card | 0 | |
| `--border-card` | 1.77px ink | Testimonial cards |
| Photo frame | 10px white border | Polaroid (rotated 3.12°) and "Where to, next?" photo |
| Rotations | polaroid 3.12°, envelope -5.3°, envelope text -6.88°, martini 6.45°, zebra paper -3° | |
| Blend | `mix-blend-mode: darken` on cut-outs with white backgrounds (lips, martini, letter, signature, envelope, hearts); `multiply` for the paper texture on the method card and newsletter panel | |

## Motion

The tagline banner is a marquee (confirmed); its full text has six phrases: FRACTIONAL, NOT DIMINISHED ✦ YOUR DESIGNER, MONTHLY ✦ SENIOR TASTE, NO FULL-TIME HIRE ✦ SCOPE IT, SHIP IT ✦ BUILT FOR B2B FOUNDERS ✦ PULL UP A CHAIR, DARLING ✦. The full list of animations is in `design/motion.md`. Everything that moves stops under `prefers-reduced-motion`.

| Token | Value | Where used |
|---|---|---|
| `--ease-*`, `--duration-*` | set once the animations are agreed | |

## Frames received

| Page | 375 | 768 | 1440 | Final? |
|---|---|---|---|---|
| Landing (home) | – | – | ✅ `landing-1440.png` + CSS | to confirm |
