# Spark & Spice website: standing rules

Marketing website for the Spark & Spice studio, built from the Figma designs to match them almost pixel for pixel. Stack: **Astro + Tailwind CSS, hosted on Cloudflare**. Status: **building. Landing page done at 1440; Portfolio, the project pages, Services and My story built from their 1440 frames (`portfolio-1440.png`, `project-detail-1440.png`, `services-1440.png`, `about-1440.png`, no Figma CSS: sizes measured from the frames); the Blog built from `blog-1440.png` and `blog-detail-1440.png`, Contact from `contact-1440.png` and the owner's "Contact opener" screenshot, Links from `links-1440.png`, How it works from `howitworks-1440.png` (sizes measured from the frames); projects, the services' experiences, blog posts and the links page's buttons are edited in Pages CMS; the other pages wait for their designs.**

## Stack

- Astro (current stable), mostly static: every page is built to plain HTML at build time. The only server code is the contact form endpoint (`src/pages/api/contact.ts`, `prerender = false`), run on Cloudflare through `@astrojs/cloudflare`.
- Tailwind CSS v4 through `@tailwindcss/vite`. Design tokens live in `src/styles/global.css` under `@theme`. Tailwind's default palette is switched off (`--color-*: initial;`), so only brand colours exist.
- Hosting on Cloudflare (Workers with static assets, deployed with `wrangler`). `@astrojs/cloudflare` v15 reads `cloudflare.config.ts`, not `wrangler.jsonc`; images are optimised at build time (`imageService: 'compile'`). Headers in `public/_headers`, redirects in `public/_redirects`.
- No UI framework (React, Vue). Interactivity is small vanilla `<script>` blocks in Astro components. Add a dependency only when it clearly earns its place.
- Node 22+. `npm run dev` for local work, `npm run build` and `npm run preview` before each commit.

## Folder structure

```
sparkandspice/
  CLAUDE.md
  design/                    Figma exports, reference only, never shipped
    frames/                  one PNG per frame: <page>-<width>.png (home-1440.png, home-375.png)
    assets/                  images, logos and icons as exported from Figma
    tokens.md                colours, text styles, spacing and grid read from Figma
  public/                    copied as is
    _headers  _redirects  robots.txt
    favicon.svg  favicon.ico  apple-touch-icon.png  site.webmanifest
    fonts/                   self-hosted .woff2 files
    og/                      social share images, 1200×630
    video/                   short looping films (portfolio hero), cut and compressed from design/assets
  src/
    assets/images/           photos and graphics, optimised by astro:assets
    components/
      layout/                BaseHead, SkipLink, Header, Nav, Footer
      ui/                    Button, Heading, Container, Section, Picture, Icon, Card
      forms/                 ContactForm, Field
      blocks/                page sections shared by several pages (built from the designs)
    layouts/                 BaseLayout.astro (html, head, header, main, footer)
    lib/                     site.ts (name, URL, socials, contact), seo.ts (titles, JSON-LD)
    assets/projects/         project images, uploaded through Pages CMS
    assets/services/         the services' folder photos, uploaded through Pages CMS
    assets/blog/             blog covers and photos, uploaded through Pages CMS
    content/projects/        one .yml per project (Pages CMS writes these); schema in src/content.config.ts
    content/services/        one .yml per experience on the services page (Pages CMS writes these)
    content/blog/            one .yml per blog post (Pages CMS writes these); helpers in src/lib/blog.ts
    content/links/links.yml  the links page's buttons (Pages CMS writes this)
    pages/                   index.astro, one file per page, portfolio/[slug].astro (one page per project), 404.astro, privacy.astro, api/contact.ts
    styles/global.css        Tailwind import, @theme tokens, @font-face, base styles
  scripts/compare.mjs        (not built yet: comparisons run in the built-in browser at a 1455px viewport, so the page body is 1440)
  .pages.yml               Pages CMS settings: the project and service fields and where images go
  astro.config.mjs  cloudflare.config.ts (when needed; the adapter's defaults are used for now)  package.json  .gitignore
```

URLs come from file names in `src/pages`: lowercase, words joined by hyphens, no `.html`, no trailing slash (`trailingSlash: 'never'`, `build.format: 'file'`).

## Design tokens

Every value comes from the Figma file (its colour styles, text styles and auto layout), written down first in `design/tokens.md`, then in `@theme`. Never invent a value, and never use a raw hex or pixel value in a component when a token exists.

| Group | Token names | Notes |
|---|---|---|
| Colour | `--color-spice` #A22127, `--color-paper` #FBF8EF, `--color-ink` #0B0402, `--color-wine` #450405, `--color-sage` #698D7E, `--color-sage-deep` #5A796C, `--color-blush` #F88294, `--color-petal` #FAE3DF (blog author card), `--color-white` #FFFFFF | Named after the brand, not the use. Every text/background pair used is checked: 4.5:1 for body text, 3:1 for large text, icons, borders of fields and the focus ring. Ratios in `design/tokens.md`. Never spice text on wine (2.19:1): the footer "MENU" is blush. Text on sage uses `sage-deep`. |
| Fonts | `--font-display` Instrument Serif (-0.02em), `--font-body` Momo Trust Sans (-0.02em, also the tagline banner), `--font-script` Monsieur La Doulaise, `--font-button` Libertinus Serif (-0.03em) | Every element works out its own letter spacing from its own size (`* { letter-spacing: var(--ls, -0.02em) }` in `global.css`); anything set in Libertinus also sets `--ls: var(--tracking-button)`. Never rely on an inherited spacing: it shrinks on larger text. Checked on every page (owner's rule). All SIL Open Font License. Self-hosted woff2, `font-display: swap`, the main weights preloaded, a size-adjusted fallback to stop layout shift. |
| Text styles | `--text-<name>` with its `--line-height` and `--letter-spacing`: 30 styles from `display-2xl` (112.7px, portfolio hero) to `small` (14px), listed in `design/tokens.md` | One per size and font used in the Figma CSS, sizes kept to two decimals. Large sizes scale between the phone and desktop frames with `clamp()`. |
| Spacing | Figma has no grid unit: spacing is per section, written in `design/tokens.md` (Sections table) and `design/css/landing.md` | Section padding and gaps as given by Figma's CSS. |
| Layout | `--container-max` 1262px, `--gutter` 89px, `--container-narrow` 1050px; breakpoints at the Figma frame widths | Only the 1440 frame so far. |
| Shape | `--radius-lg` 24px, `--radius-md` 16px, `--radius-sm` 8px, `--radius-arch` (testimonial cards), `--border-card` 1.77px | No CSS shadows: shadows are baked into the images. |
| Motion | `--ease-<name>`, `--duration-<name>` | Everything that moves stops or fades under `prefers-reduced-motion: reduce`. |

## Shared components

- `BaseLayout` and `BaseHead`: language, title, description, canonical, Open Graph and Twitter tags, favicon set, theme colour, preloaded fonts, JSON-LD. Every page passes its own `title`, `description` and `ogImage`, and the build fails if one is missing.
- `SkipLink`, `Header`, `Nav`: "Skip to content" as the first focusable element. A real `<nav>` with `aria-current="page"`. The phone menu is a `<button>` with `aria-expanded` and `aria-controls`; Escape closes it and focus returns to the button.
- `Footer`: contact, socials, privacy link, ©.
- `Heading`: the level (`h1`–`h6`) is separate from the look (`variant`), so the design never forces a wrong level. One `h1` per page.
- `Button`: a `<button>` for actions and an `<a>` for links, styled the same. Visible `:focus-visible` ring from the tokens.
- `Picture`: wraps Astro's `<Picture>` (AVIF and WebP, `srcset`, `sizes`, width and height, lazy loading except the first image on screen). `alt` is required; pass `alt=""` only for decoration.
- `Icon`: inline SVG, `aria-hidden` unless it carries meaning alone.
- `Container`, `Section`, `Card`: layout from the tokens.
- `ContactForm`, `Field`: labels on every field, errors tied with `aria-describedby` and announced, works without JavaScript.
- `Header` (from the landing frame): "Menu" button with two-line icon on the left (opens a full menu at every width; the script logo in the open menu links home too, owner's request, design of the open menu still needed; on desktop the links size to the screen height so the whole menu shows without scrolling, owner's request), script logo in the middle linking home, "START YOUR PROJECT" button on the right, in capitals (on phones just "START", so the full name fits; owner's requests). `tone="light"` (passed as `headerTone` to `BaseLayout`): cream menu and logo while the header sits over a dark photo at the top of a page (services). Past its own height it tucks away while scrolling down and slides back in on a see-through frosted bar fixed to the top when scrolling up (owner's request); it also shows whenever focus moves into it.
- `Footer` (from the landing frame): wine background, blush "MENU" label, six links in Instrument Serif (Portfolio, My story, Services, How it works, Blog, Contact), "Let's connect" with Instagram, TikTok and Pinterest icon links (the frame shows placeholder icons; draw all three in the same style), script logo over a large faint "SPARK & SPICE" word, contact line with the studio address (not ready yet; never the owner's personal address), ©, Privacy Policy and Terms & Conditions links.
- `blocks/` for the landing page, top to bottom:
  - `Hero`: rounded photo card with heading (italic accent words) and uppercase subline over the photo. Darker photo on phones only (owner's request).
  - `TaglineBanner`: spice strip with three uppercase Momo Trust Sans phrases split by ✦, running as a marquee (CSS only; pauses on hover and focus, stands still under reduced motion; text present once for screen readers).
  - `IntroStatement`: large centred heading with a script word ("skips"), lips and martini cut-outs, paragraph. On phones only, the martini sits centred under the paragraph (owner's request).
  - `StoryLetter`: torn-paper letter with the owner's signature (`ui/Signature`, a vector redrawn from the owner's sketch, pen-style thick and thin, writes itself on as it scrolls in), tilted polaroid photo (10px white stroke, rounded corners: the photo is straightened out of the Figma export), envelope card "Read more about my story" (handwritten in the script font, three lines, centred on the card's visible face; owner's choice) linking to My story.
  - `WorkCollage`: spice section with My story's champagne glitter over the red at 13% (owner's request), collage of six project images around the heading "A world of taste & spice" (display-xl) and a paragraph. In motion (768px and up), a multi-speed parallax over a pinned heading: the heading scrolls in 96px under the red's top edge (no empty red band, owner's request) and pins once it reaches the middle of the screen, the images (two close rows) rise from below, arriving about as the heading pins (no long wait on the bare red, owner's request), and pass in front of it, each at a slightly different speed, and the pin ends while the second row passes the heading (owner's screenshot). Phones (owner's requests, phones only): the heading on one line, and the same motion with the images in two columns that run a little past both screen edges, straight but scattered, each its own size and place; they start just under the heading so the red is never bare, and the section is shorter (the right-hand column a little faster).
  - `ServicesOffer`: full-width fabric photo, eyebrow, "Brand & Website Design", paragraph, outline button.
  - `PortfolioCarousel`: wine section, "PORTFOLIO OF / past projects", a horizontal row of project images (the projects from `src/content/projects`: name, card image, intro; "View full project" opens each project's page, and so does a click anywhere on the project (owner's request: a plain link covers it, out of the tab order and hidden from screen readers); on hover or keyboard focus the cream text card with "View full project" fades in over the image (on touch screens it sits under the image), intro line, "My spicy portfolio" button. In motion (768px and up) a pinned horizontal scroll: heading and row stay pinned and the row slides right to left until the last project is in view; keyboard focus scrolls the page to the focused project. Phones are pinned too (text card under the image, four lines), with snap points so the page comes to rest on a whole project; reduced motion and screens under 600px tall: a normal sideways swipe.
  - `MethodCard`: cinema-seat photo (background parallax, like `ServicesOffer`'s fabric), sage-deep card with the owner's S&S wax seal (`wax-seal-monogram.png`, black background removed) and a paper texture multiplied over it as in Figma (`method-paper.jpg`, a crop of the letter paper), heading, paragraph, outline button.
  - `Testimonials`: eyebrow, "hear it from them", three cards (outer two arched), heart icon, name, role, quote.
  - `NextStep`: tilted photo on pink zebra paper, "Where to, next?", three large choice buttons (wine, spice, ink), contact link line.
  - `Newsletter`: ink panel, heading, paragraph, email field + Subscribe. No provider yet: built to the design, but not shown on the live site until a provider is chosen (a form that goes nowhere breaks trust).
  - A heart divider before the footer.
- `blocks/` for the portfolio page (`/portfolio`), top to bottom (the header, back-to-top, footer and heart divider are shared):
  - `PortfolioHero`: "A portfolio" and "of projects" (sentence case) either side of a small tilted bokeh film (a 10-second seamless loop in `public/video`, plays only when motion is welcome and the hero is on screen). In motion, a pinned zoom: the film starts almost black and white (a hint of colour), straightens and grows until it fills the screen, gaining its colour as it opens (owner's request), and darkens, the two halves of the heading slide together, then a short uppercase description rises in (my words, owner's request). A small pink guest check with "Good for the Plot" in red script (the owner's image, cut to clean edges) sits in the middle of the small film, a little askew, and slips away, shrinking and fading, as the film grows. The words are cream where they cross the film. Starts under the header, as in the frame. Phones (owner's request): the halves sit above and below the film and stack, and the film stops at a card 16px from the screen's sides that reaches the top of the screen (not full screen) and fits closely round the heading (settled 56px under the header) and the description; a shorter pin; the tabs follow 64px under it.
  - `ProjectGrid`: filter tabs (All, Branding, Website design; the chosen one underlined in spice; buttons with `aria-pressed`, the count announced), project cards in two columns (white, ink border, square image, categories, name, line), cards rise softly as they scroll in. The cards come from `src/content/projects` (lowest `order` first). Each card is a link to its project page (/portfolio/<slug>); on a mouse a spice circle with white "View" follows the pointer over a card and the image zooms slightly (owner's request); keyboard focus outlines the card; touch screens show a small spice "View project →" under the line instead (owner's request). "Load more" shows the next four and appears only once there are more than four projects. Only Igralishte has real content; the other three are placeholders until the owner fills them in.
  - `Testimonials` (shared).
  - Three lines of text in normal case (my words, owner's request).
  - `ReadyNext`: spice card with the method card's paper texture multiplied over it, "Ready to be next?", paragraph, "Let's make it happen" (ink, to Contact) and "Browse services" (outline), the laptop polaroid and the owner's portrait in a tilted white frame over its top right corner; they settle into place as it scrolls in. Tablet: the photos sit beside the text inside the card, buttons share a row or stack at the same width. Phones: the photos over the card's top edge, then text, buttons full width, roomy inside (owner's requests).
  - `Newsletter` (shared; "Weekly spice in your inbox." here, 43 below the card).
- Project pages (`/portfolio/<slug>`, `src/pages/portfolio/[slug].astro`), one per file in `src/content/projects`, edited by the owner in Pages CMS (app.pagescms.org, settings in `.pages.yml`; each save is a commit). Top to bottom:
  - Eyebrow (categories, uppercase), title (`--text-title`), intro (`--text-prose`, 20px on 27px lines, measured). On arrival the title's words rise into focus one after another (eyebrow just before, intro just after); while scrolling the block lags a little and fades as the photo rises over it (owner's request).
  - Big photo, full width, 822 tall at 1440; inside its frame it lags the scroll a little.
  - The project's sections, in the order chosen in the CMS (`blocks/ProjectSection`): `feature` (4:5 photo, heading and text under it, a second 4:5 photo beside, bottoms aligned), `wide` (one photo, 857 wide, never wider than the file), `pair` (two photos 536 tall side by side), `story` (heading and text, centred), `gallery` (two 4:5 columns edge to edge, the right one 160 lower), `testimonial` (review image beside heading and text). Section headings 48px (`--text-nav-lg`). Photos rise softly as they scroll in (`reveal-rise` in `global.css`), headings use `reveal-heading`.
  - `IntroStatement` without the cut-outs, with its own heading ("…a brand its owner is *proud* to show off.", script word in spice red) and paragraph that fit every project (my words, owner's request).
  - "← Back to portfolio" and "Next project →" (the next by order, wrapping round; `--text-h3`).
  - `Newsletter` (shared, "Weekly"), heart divider.
  - Below 1200px the feature's text moves under both photos, centred; phones: one column, the gallery stays two staggered columns, back / next stacked.
  - Share image: the big photo (or the card image) cropped to 1200×630 at build; description: the intro, cut at about 155 characters.
  - Copy: Igralishte's texts are mine (the frame's were samples); the client review is the owner's own image, its words in the alt text. Igralishte's images are 1x crops from the frame: to be replaced with sharper ones in the CMS.
- Services (`/services`), top to bottom:
  - `ServicesHero`: the owner's photo, a heart-shaped spotlight on a red curtain (`services-hero.jpg`, only 320×320 for now: a larger one is needed), under a 55% black layer as in the frame, full width and 923 tall, running up behind the header (light header), "Signature brands and websites for / businesses too *good* to look *generic*." ("good" and "generic" in italic, owner's request; `--text-display`), uppercase line. Words rise in on arrival; while scrolling the text lags a little and the photo more.
  - `IntroStatement` without the cut-outs (not in the frame; the owner felt the page was empty): "Three ways to work together. Pick the one that *suits* your business today." (script, spice red), paragraph. My words. Not "a pinch of spice" again: the landing hero has it, nothing else should (owner's request).
  - `ServiceFolders`: the three experiences as folders, read from `src/content/services` (one file each, edited in Pages CMS: name, short name for small tabs, order, colour, starting price, time, title, text, up to six items, photo; the page's description and OfferCatalog are built from the same files), lightest to fullest (owner's order): The Website Experience (blush, from $2,000, 1–2 weeks), The Signature Experience (spice, from $3,000, 2–3 weeks), The Complete Brand Experience (wine, from $4,500, 3–5 weeks); the most expensive is the darkest (owner's request). Stacking cards (owner's request): each folder scrolls up from below and sticks near the top, a step lower than the one before (30 at 1440, 14 on phones), covering it so the earlier tabs and top edges show behind, as in the frame; the covered ones dim a touch; once the third has landed the stack holds a moment and leaves together. Phones: shorter scroll between folders and a shorter hold (owner's request). Only where a folder fits the screen (the tallest sets every folder's height; phones leave the photo out while stacking), otherwise one under the other. Tabs are real folder tabs (rounded top, a soft slope on the right, curved feet into the body), drawn with a three-part mask so they take any colour and width; never past the body's edges (the Complete tab is anchored right). Each folder is an `article`, its tab the `h3`; phones show the full names too (owner's request), on tabs a little wider than a third that overlap only at their sloped edges. Each: price and time, a one-line title, paragraph, four short items (two columns at 1200px and up), "Start your project" (to Contact), photo 335×447. Text on blush is wine (white on blush is 2.3:1). Copy and inclusions are mine (owner to confirm). Photos: the frame's clutch for Signature, stand-ins for the other two (the portrait, Igralishte identity). Under 1200px three equal tabs.
  - A short centred note on the prices (lead text; my words). An "Every experience comes with" list of promises was tried and removed: it read as generic (owner).
  - `ReadyNext` with `variant="paper"`: the paper texture over cream, thin spice border, spice text in the frame's three lines, one wine "Book your discovery call" button.
  - `Newsletter` (shared, "Weekly"), heart divider.
  - Share image: the curtain cropped to 1200×630; JSON-LD: BreadcrumbList and an OfferCatalog with the three prices.
- My story (`/my-story`), top to bottom; the words are the owner's, as in the frame:
  - `AboutHero`: "Every brand has a story worth telling. / Mine starts with glitter, French novels / and a *very* stubborn ♡ for design." (`--text-h1`, the heart a spice outline that beats once after the words rise in), the owner's champagne glitter photo (`about-glitter-gold.jpg`, 736×1103: a larger one would be sharper) at 20% in one even sheet over the whole top of the page (behind the header too, as in the owner's screenshot) down to the end of the story, where it softens into the cream; it fades away as the page scrolls (owner's requests), three photos in 10px white frames (6px on phones; owner's request) scattered as in the owner's screenshot (the frame shows only the book): portrait at (209, 575), book at (587, 713), coffee at (967, 636), sitting clear of the headline before they rise (owner's request), the same scatter in proportion on tablet and phones; then, 64 under the book, the story in two columns (`--text-prose`, 430 and 424 wide at x 270 and 776). After a short scroll with the headline alone, the photos rise straight up faster than the page, each at its own speed, and pass over the headline, which sinks behind them into the space they leave and settles with room above the story (owner's requests: no sideways move, no tilt, no big empty gap). Ranges per screen (`--ab-from`, `--ab-to`, `--ab-lag`). Each scroll animation is written as one full `animation` shorthand in one rule: split across rules, the build merges them and drops `both`.
  - `AboutWhy`: red glitter band (`about-glitter.jpg`, cut from the frame with its text patched out: 1x, the original export at 2x is needed), "WHY SPARK&SPICE", "I took the long way, so you don't have to." (`--text-display-sm`), paragraph, "TAKE THE SHORTCUT" outline (to Services). The glitter lags the scroll a little.
  - `AboutFacts`: the walk photo in its white frame over the blazer portrait and the tinsel shot (they fan out from under it as it scrolls in), "Hear it from me" (`--text-display`), uppercase lead, six facts with bullets. Tablet: photos and text side by side; phones: stacked.
  - `AboutClose`: "Pour a glass, darling. You're next. / Your story, your style, and a brand that / *finally* sells the way it should." (spice italic), the owner's `Signature` (the frame shows a placeholder), "I WANT TO SEE YOUR WORK" (spice, to Portfolio) and "SIGN ME UP! LET'S DO THIS" (ink, to Contact), contact line.
  - `Newsletter` (shared, "Weekly"), heart divider. Share image: the blazer portrait. The frame's spice "Get Started" header button is not used.
- Blog (`/blog`, all list pages from `src/pages/blog/[...path].astro`; posts in `src/content/blog`, edited in Pages CMS: title, date, last updated, topic, up to four tags, excerpt, search description, cover with its description (required), draft, and the post itself as text, photo (description required, caption) and quote blocks). Top to bottom:
  - `BlogHero`: the microphone-on-stage photo (the frame's darkening is in the file), 621 tall at 1440, running up behind the header (light header), "Pull up a chair, *darling*." (`--text-display-lg`, 101px, measured), uppercase line. Motion as on the services hero.
  - `TaglineBanner` with `tone="ink"`: full-width black strip, six phrases split by "·" (from the frame).
  - `BlogList`: tabs All / All about design / Personal stories as links to real pages (`/blog/category/design`, `aria-current`); a topic's page and tab exist only once it has a post, so nothing empty is built or put in the sitemap. One white box with an ink border, rows of a 360 square cover, title (48px), excerpt (prose), tags as bordered boxes, "N min read · date" (reading time from the words, 220 a minute). Each row is one link. 6 posts a page, page numbers as links (`/blog/page/2`). With no posts (the live site until the first is published) a short note in my words. Tablet: smaller cover; phones: cover above the text.
  - `Newsletter` (shared, "Weekly"), heart divider.
  - Post pages (`/blog/<file name>`, `src/pages/blog/[slug].astro`): the owner's frame combined with what turns a reader from Google into a client (owner's request, after my advice). Top as in the frame (title `--text-display-2xl`, meta, rule, positions within 1–2px at 1440): topic (links to its page), title, "By Tijana · N min read · date", a thin rule, then the excerpt beside the cover (cover never wider than its file), with "In this post" (links to the subheadings, ids added at build) under the excerpt when there are three or more. The blocks in one centred column 720 wide (the frame's lines are about 140 characters, too long to read; owner agreed): text (the editor's h1s become h2s; links spice **and** underlined, as spice next to ink is 2.7:1), photo, quote, callout (petal box pointing to an experience or a discovery call). "The short version" (the post's takeaways). Then `PostOffer` (the experience chosen for the post, in its folder colour, with photo, price, time, three items, "Book a discovery call" and "See what's included"; none chosen: the three with prices), `PostAuthor` (the frame's petal card with the blazer portrait; the frame's comments left out, owner agreed: instead "Got a question about this post?" and "Ask me" to Contact), "Loved this? Bet you'll love *these* too!" (`PostRows`, shared with the blog page; same topic first, up to three), "Back to all articles", newsletter, heart. The frame's spice "Get Started" header button is not used.
  - Drafts show only while developing; the three sample posts (my words, the frame's covers at 360×360) are drafts for the owner to replace.
  - Search: own title and description per page (a post's search description, or its excerpt, cut at about 155 characters), share image from the cover (or the hero) with `og:image:alt`, `og:type` article with `article:*` dates, topic and tags (`BaseHead`'s `article` prop), JSON-LD `BlogPosting` per post (author: the owner as a Person, `site.owner`, linked to My story) and `Blog` on the lists, `BreadcrumbList` everywhere. Every image needs a description in the CMS.
- Contact (`/contact`), top to bottom:
  - `ContactHero`: "Get ready for your *best* looks ever." (`--text-display-xl`, spice; "best" in the script font, 120 wide), the description (`--text-prose`, wine, a break after "go." at 1200px and up). In motion (owner's request), a pinned zoom: it opens as the frame's "Contact opener", a cream card 832×460 on wine, its centre 20 below the screen's (owner's request: the frame's sat higher, centred below the navigation was too low) with the header cream over the wine and a gilded frame that fades as it opens (owner's request and image: the carved band of their gold oval frame, `design/assets/contact-gold-frame-oval.webp`, unrolled into straight sides with mitred corners, `contact-gold-frame.png`, drawn with `border-image`; 40 thick at 1440, 22 on phones; the card's corners nearly square while framed); on arrival the heading's words rise into focus one after another and the script "best" writes itself in (owner's request). It grows round the heading as the page scrolls into the frame's paper card (28 from the sides, 29 from the top, 764 tall at 900), the description rising in at the end, heading and description then centred together in the part of the card below the navigation (owner's request); the header's cream comes from `timeline-scope`, so without motion (or support) the card is simply open and the header dark inside it. Paper: the method card's texture multiplied at 50% (the frame's softer crumpled paper is still needed as a file). Tablet: a smaller opener, the card 16px from the edges. Phones (as on the portfolio, owner's request): a short pin, and the card stops 16 from the sides, reaching the top of the screen and fitting closely round the text (its height measured by a small script), the form 32 under it.
  - `forms/ContactForm`: in place of the frame's sample form (from another designer; owner's request), my questions: name, email, business, where to see it (optional), the experience as cards from `src/content/services` plus "Not sure yet", the business and what to change, launch timing and how they found the studio (both optional); a hidden honeypot field. White panel with an ink border on the wine (owner's request: no cream band). Works without JavaScript (browser checks, then a result page); with it: errors under each field (`aria-invalid`, `aria-describedby`), the count announced, focus on the first, and a thank-you note in place of the form. Questions and checks shared in `src/lib/contact.ts`.
  - `src/pages/api/contact.ts` (on demand): checks everything again, drops bots quietly, verifies Turnstile once `TURNSTILE_SECRET_KEY` exists, and emails the owner through Cloudflare's send-email binding `INQUIRIES` (settings `INQUIRY_TO`, `INQUIRY_FROM`; Reply-To is the client). While developing it prints the inquiry in the terminal. Without JavaScript it redirects to `/contact/thank-you` or `/contact/not-sent` (`src/pages/contact/[result].astro`, noindex, left out of the sitemap).
  - `ContactFaq` on wine: "What’s on your mind? / I can *answer* it." (the frame's "We" made "I", as on the rest of the site), the star portrait and FAQ card (cut from the frame, 1x), six questions as `details` (first open, numbered, arrow turns; prices and times from the services), my answers (owner to confirm), "FILL OUT THE FORM & GET STARTED" (spice, 58 tall, to the form).
  - `Newsletter` with `tone="paper"` on the wine (development only), the heart in white (`HeartDivider tone="white"`, owner's request), the footer.
  - Share image: the blazer portrait. JSON-LD: BreadcrumbList and ContactPage.
- Links (`/links`, the studio's link-in-bio page, not in the menu), top to bottom:
  - `LinksHero`: the film photo (`links-hero.jpg`) in a rounded card 39 from the sides and 25 from the top, running up behind the header (light header), the script "Spark & Spice" (the page's `h1`, `--text-script-xl`) and "Bookings for 2027 open!" (the frame's words); words rise in on arrival. While scrolling (owner's requests) the first screen (card and follow bar) holds still (70svh of scroll, 50 on phones) while the photo card shrinks towards its centre to 90% (no fading; owner: not too much), the name drifting left and the line right (less on phones), uncovering a plain wine card of the same size behind it (no text: owner's choice); only the photo is clipped to the card, so the words drift past its edge whole; scrolling up plays it back. Without motion: the frame's photo card alone. On shorter screens the card is lower, so the bar under it always shows in the first screen (owner's request). On phones no empty band follows the held part (owner's request). Under it the black "Follow me on" bar (socials and the handle sparkandspice.studio, all to the placeholder profile links); on phones one row, the label and the icons only (owner's request).
  - `LinksList`: "Take a look around" (`--text-h1-sm`, 63.9px measured), the uppercase line, buttons 806 wide (24px Libertinus) from `src/content/links/links.yml`, edited in Pages CMS ("Links page": words, link, red or outline; drag to reorder, add, remove; owner's request): the website, services, portfolio, inquiry form and the red "Join my newsletter 💌" (a `#newsletter` button shows only while the newsletter does; then the last button takes the red), the outline buttons cream inside so they stay cream over the damask (owner's request); phones: the line and the buttons full width; then "Don't see what you're looking for? Send me a message" (to Contact; the frame's line named a personal address, never used: the studio email replaces it once `site.email` is set).
  - `LinksFounder`: the frame's damask (the pattern at 45% over blush, baked into `links-damask.jpg`) round a spice card: "Meet the founder", "Hi! I'm Tijana", the owner's three paragraphs (18px), the owner's `Signature`, the tilted polaroid (`links-founder.png`). In motion (owner's request) the whole screen turns to the damask as the card comes in and back to cream as it leaves: a fixed layer behind the page (`.lk-page` isolates it, the section itself must not form a stacking context) whose opacity follows the section's view timeline; without support the damask is only the section's band, as in the frame. Tablet: photo beside the text; phones: photo above.
  - `Newsletter` (shared, "Weekly", development only), heart divider. Share image: the hero photo. JSON-LD: BreadcrumbList.
- How it works (`/how-it-works`), top to bottom:
  - `HowHero`: the green water photo (`hiw-hero.jpg`) in a card 45 from the sides and 25 from the top, corners `--radius-xl` (40, measured), running up behind the header (light header; phones: the card starts below a dark header, as on the landing page, owner's request), "the / Spark & Spice / method" (the `h1`; `--text-h1-sm` and the script at 143), the landing page's S&S wax seal (owner's request; the frame shows another seal) half over the card's bottom edge. Motion (owner's requests): the landing hero's intro (the photo fills the screen, then shrinks into the card), "the" drops in, the name writes itself on, "method" rises, then the seal is pressed on; while scrolling the words stay exactly as they arrived (owner's request: no fading, growing or drifting apart), only the seal turns a little.
  - `HowIntro`: "We take your story [photo], testing and tweaking, so your brand skips the trial runs and lands [photo] on a style that sells." (the frame's sentence had words missing; mine keeps its shape), the photos in dashed spice outlines as in the frame, opening up as they scroll in; the uppercase paragraph (the frame's words).
  - `HowSteps`: The Spark, The Recipe, The Spice (the frame's words) on wine: number, script title, paragraph, "What you get", beside the collage (`hiw-collage.png`, cut from the frame; it shows the same collage three times, per-step photos still needed); the middle step flipped; phones: collage above. In motion (owner's request, as on the links page) the whole screen turns wine as the steps come in (a fixed layer behind the page, `.hw-page` isolates it); on the way out the wine's bottom edge follows the section's, so The Spice leaves on wine and the process starts on cream right under it. One step at a time (owner's request; screens 576px tall and up): the steps share one place on a stage the height of the screen, held while the section (280svh) scrolls; each rises out and fades as the next rises in, the later collages settling from a tilt. Phones: The Recipe has its words above its collage (owner's request), the steps sit at the top of the held screen so the first follows the paragraph closely, a shorter hold (250svh).
  - `HowProcess`: "The process: from “Hello” to “Launch!”", the uppercase paragraph (frame), four stages as stacking cards (owner's request, as the services folders): sage-deep, spice, wine, ink, 971 wide, 546 tall, each sticking one 75 header lower so the earlier headers show and pile up (on shorter screens the cards give up some of their height, never their content, so the pile still fits; the frame's labels were placeholders: The Hello, The Bridge, The Reveal, The Launch, their key sessions, texts and items are mine, owner to confirm).
  - From tablet up, a centred bridge line in Instrument Serif (`--text-h3`) before it: "No guesswork, no loose ends. When the last stage wraps, you walk away with *everything* you need to show up like you mean it." (owner's request: the space was empty; my words, owner to confirm). Hidden on phones.
  - `HowGet`: sage-deep card (the method card's paper texture multiplied over it) 27 from the sides, "WHAT YOU *GET* ·" running as a slow marquee (52s a loop, owner's request; pauses on hover, still under reduced motion), uppercase paragraph and six things (the frame's words and 1x crops of its photos, 10px cream frames) rising in one after another, frames settling from a tilt, all straight and whole by the time each is fully on screen (the card clips with `overflow: clip`: `hidden` would make it a scroller and stall the animations).
  - `IntroStatement` with "…leaves the studio *ready* to be remembered." (script in sage, `scriptSage`) and the frame's paragraph; `ReadyNext variant="paper"` exactly as on Services (owner's request) with the frame's text; `Newsletter` (development only), heart. Share image: the hero photo. JSON-LD: BreadcrumbList.
- Cursor: over anything clickable the pointer is a small black heart with a white edge (`public/cursors/heart.svg`, the My story heart; owner's request), the hand as a fallback. Set in `global.css`; a component that sets its own cursor uses `var(--cursor-pointer)`.
- Heading reveal: the global class `reveal-heading` (in `global.css`) makes a section heading rise softly into focus as it scrolls in; used on Services, Method, Testimonials, "Where to, next?" and the newsletter.
- `ui/` additions: `ButtonOutline` (thin border, on dark or photo), `ButtonSolid` in ink/wine/spice, `Eyebrow`, `Polaroid` (tilted photo with white border), `Signature`, `BackToTop` (fixed bottom right, fades in after a screen of scrolling, a real link to the header `#top`).

## Matching the designs

1. Build each page section by section.
2. Run `scripts/compare.mjs` (or the built-in browser) at the exact frame width and compare with `design/frames/`. Name each difference precisely ("heading 48px, Figma 44px"; "gap 24px, Figma 32px").
3. At least two rounds per section, until no visible difference remains.
4. Between frame widths the layout must stay sound. Where no frame was designed, follow the nearest one and say what was interpreted. Breakpoints in use: the Figma compositions (letter, "Where to, next?") scale with the frame from 1200px (letter) and 1024px (next step); below that they flow as tablet (768px+) and phone layouts.

Browsers draw text slightly differently from Figma; a pixel or two in text is acceptable, layout and spacing must match.

## Rules for every task

1. Semantic HTML first: `header`, `nav`, `main`, `section` with a heading, `footer`, lists for lists, buttons for actions, links for navigation.
2. Everything works with the keyboard alone, in a sensible order, with the focus always visible.
3. No secret keys in the repo. Public keys only (the Turnstile site key). Secrets live in Cloudflare (`wrangler secret put`) and in a local `.dev.vars`, which is git-ignored.
4. No third-party script without the owner's OK. Each one is listed in the privacy page.
5. Images go through `src/assets` and the `Picture` component, never a raw `<img>` from `public/`, except the favicon and share images.
6. Commit per part with a short message, and push after every commit.
7. `npm run build` must pass with no errors or warnings before a commit.

## Launch checklist

**Accessibility (WCAG 2.2 AA)**
- [ ] Semantic landmarks, one `h1` per page, headings in order
- [ ] Every function reachable and usable by keyboard; skip link; no keyboard trap; phone menu closes with Escape
- [ ] Visible focus on everything focusable, never hidden behind a sticky header (2.4.11)
- [ ] Contrast: 4.5:1 text, 3:1 large text and UI parts, checked per token pair
- [ ] Alt text on meaningful images, `alt=""` on decoration
- [ ] `prefers-reduced-motion` respected; nothing flashes; no autoplay with sound
- [ ] Touch targets at least 24×24px (2.5.8); text readable at 200% zoom and at 320px wide
- [ ] Form labels, error messages and success messages announced
- [ ] `lang` set on `<html>`

**SEO**
- [ ] A unique title (about 60 characters) and description (about 155) per page
- [ ] One `h1` per page
- [ ] Clean URLs: lowercase, hyphens, no `.html`, no trailing slash
- [ ] `sitemap-index.xml` from `@astrojs/sitemap`, named in `robots.txt`
- [ ] Canonical URL on every page, on the final domain
- [ ] A share image per page (1200×630) with Open Graph and Twitter tags
- [ ] `_redirects`: `www` to the bare domain (or the other way), old URLs to new ones with 301
- [ ] Structured data: `Organization` (or `LocalBusiness`) and `WebSite` on the home page, `BreadcrumbList` where it helps; checked with Google's Rich Results Test
- [ ] 404 page returns status 404 and is `noindex`

**Security**
- [ ] HTTPS only: "Always Use HTTPS" on, HSTS with a long max-age
- [ ] `public/_headers`: `Content-Security-Policy` (no `unsafe-inline` for scripts; only the sources actually used), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` turning off unused features, `frame-ancestors 'none'`, `Cross-Origin-Opener-Policy: same-origin`
- [ ] No secret keys in the repo or the built files
- [ ] Forms: Cloudflare Turnstile plus a hidden honeypot field, validation on the server (required fields, lengths, email format), rate limiting, no HTML from input echoed back
- [ ] `npm audit` clean; dependencies up to date; Dependabot or Renovate on the repo

**Speed**
- [ ] Images compressed and responsive (AVIF and WebP, `srcset` and `sizes`), width and height set, below-the-fold images lazy
- [ ] Fonts self-hosted woff2, subset where possible, the main weights preloaded
- [ ] Minimal JavaScript: none on a page that doesn't need it
- [ ] Targets: LCP under 2.5 s, CLS under 0.1, INP under 200 ms on a phone

**Essentials**
- [ ] 404 page in the site's design
- [ ] Favicon set: SVG, ICO, apple-touch-icon, web manifest
- [ ] Contact form sends to the owner's inbox and shows a clear success or error
- [ ] Analytics: Cloudflare Web Analytics (no cookies, so no consent banner needed for it)
- [ ] Privacy page: what the form collects, where it goes, how long it is kept, analytics, contact
- [ ] Cookie consent only if a tool that sets cookies or tracks is added (none planned)

**Before launch:** the owner asks for an audit; I go through this list on the built site and report every item as passing, fixed or open. Then the owner checks it with Lighthouse (aims: 100 accessibility, best practices and SEO, 95+ performance on mobile), WAVE (no errors, no contrast errors) and securityheaders.com (aim A+).

## Open questions (answer before building)

- Received: `design/frames/landing-1440.png`, `design/frames/portfolio-1440.png`, `project-detail-1440.png`, `services-1440.png`, `about-1440.png`, `blog-1440.png`, `blog-detail-1440.png`, `contact-1440.png`, `links-1440.png`, `howitworks-1440.png` and their images (services: the hero photo, 320×320, needs a larger export; the clutch is cut from the frame; my story: the glitter background is cut from the frame, the photos are 1x) in `design/assets/`. Still needed: phone frames, the open menu, the other pages, the logo as SVG
- Header button on every page: ink "Start your project" (owner's choice; the portfolio frame's spice "Get Started" is not used)
- Exact sizes for the landing page at 1440: received (`design/css/landing.md`). Other pages: the owner pastes Figma's CSS into `design/css/<page>.md` (portfolio: none yet, measured from the frame)
- Images: re-export at 2x (most are 1x, the hero and the letter are smaller than they're shown, so they'd be blurry). Received since: `landing-heart-nobckg.png`, `paper-texture.png` (the torn letter paper, 628×805; faint marks in its white margins look like a stock-photo watermark: check its licence). The signature is a vector drawn from the owner's sketch; the envelope's white background was removed in code; the method card uses the letter paper as its texture (owner's call). Image fills checked against the frame: the exports already carry Figma's dark fills (hero 20% is added in CSS, services 41% and method 68% are baked in, portfolio 47% is added in CSS, the collage has none). Every stock image needs a licence for web use (the gold oval frame on the contact opener too); the guest check on the portfolio hero (`hero-guest-check.png`) and the champagne glitter on My story (`about-glitter-gold.jpg`) too
- Animations: the owner describes theirs and picks from the suggestions in `design/motion.md`
- Pages: six for now (Portfolio, My story, Services, How it works, Blog, Contact) plus Privacy Policy and Terms & Conditions; "View full project" suggests one page per project later
- Later: newsletter provider (none for now), the studio email address, the Instagram, TikTok and Pinterest profile links, real testimonials
- Where the code lives: a GitHub repository to push to
- English only, or English and Macedonian
- The domain, and whether it is already on Cloudflare
- Where contact form messages should go: built for Cloudflare Email Routing (free). To switch it on once the domain is on Cloudflare: turn on Email Routing, verify the owner's inbox as a destination, add the send-email binding `INQUIRIES` and the settings `INQUIRY_TO` / `INQUIRY_FROM` in the Worker (never in the repo), a rate-limiting rule on `/api/contact`, and Turnstile keys if spam gets through
