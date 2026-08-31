# WebTech — Next.js + GSAP recreation of the Figma "Tech Website Dark Theme" design

## Run it

```bash
npm install
cp .env.example .env.local   # then add your ANTHROPIC_API_KEY — see "AI chat widget" below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Production build: `npm run build && npm start`. The site itself works fine with no `.env.local` — only the chat widget needs the key.

## Pages

| Route | Content |
| --- | --- |
| `/` | Full landing page: cinematic pinned hero → About teaser → Counters → IT Solutions → Services (compact) → Portfolio (compact) → Testimonials (compact) → Contact |
| `/about` | Full About Us + Counters + IT Solutions |
| `/services` | All 8 services as an interactive accordion |
| `/portfolio` | Full case-study carousel (4 projects) |
| `/testimonials` | Full testimonial carousel (6 clients, paged 2 at a time) |
| `/contact` | Contact form + 3 office cards |

Navbar and Footer are shared across every page via `app/layout.tsx`.

## Language — Romanian / English

The site defaults to **Romanian** (with a real "despre companie" narrative — founding story, mission, offices) and can be switched to English with the **RO / EN** button in the navbar (desktop) and in the mobile menu.

- `lib/i18n/translations.ts` — every string on the site, typed against one `SiteContent` interface so `ro` and `en` can't drift out of shape. This is the file to edit for any copy change, in either language.
- `lib/i18n/LanguageProvider.tsx` — React context holding the current language, persisted to `localStorage` (`webtech-lang`) and mirrored onto `<html lang>`. All section/page components read from it via `useLanguage()`.
- Because the toggle is a pure client-side preference (no `/ro`, `/en` routes or cookie), the very first server-rendered HTML — and each page's `<title>`/meta description — is always Romanian; the page repaints in the stored language a moment after hydration if the visitor had picked English before. If you need the language baked into the URL/SSR (better for bilingual SEO), that's a bigger change: route groups under `app/[lang]/...` with a matching middleware redirect.
- The Romanian company details (founding year 2011, Bucharest HQ, 60+ people, the three offices) are illustrative placeholder facts written for this demo, not real WebTech history — replace them in `translations.ts` with the real story.

## AI chat widget

A floating assistant (bottom-right on every page — `components/ChatWidget.tsx`) answers visitor questions about WebTech: services, portfolio, offices, team, how to get in touch. It's grounded in exactly the copy already on the site, nothing else.

- **Setup:** copy `.env.example` to `.env.local` and set `ANTHROPIC_API_KEY` (get one at [console.anthropic.com](https://console.anthropic.com/settings/keys)). Without a key the widget still opens but shows a friendly "not available right now" message instead of crashing — the site doesn't require the key to run.
- **Model:** defaults to `claude-opus-5`. Override with `ANTHROPIC_MODEL` in `.env.local` — `claude-haiku-4-5` is a solid, much cheaper option for a scoped FAQ bot like this one if cost matters more than answer quality.
- **How it's grounded:** `lib/chat/systemPrompt.ts` builds the system prompt directly from `lib/i18n/translations.ts` (about/services/portfolio/testimonials/offices) in whichever language the visitor currently has selected — so the assistant can't say anything about WebTech that isn't already on the page it's embedded in, and it answers in the visitor's language automatically. It's instructed to decline off-topic questions and point to `/contact` for anything it doesn't know.
- **Backend:** `app/api/chat/route.ts` streams the reply token-by-token via the official `@anthropic-ai/sdk`, so replies start appearing well before the full answer is generated. It caps history to the last 20 turns and validates message length server-side.
- **Not included (add before shipping to real traffic):** per-IP rate limiting, and abuse/prompt-injection monitoring — this is a demo-grade integration, not a hardened production one.

## Structure

```
app/                     routes (App Router) — one folder per page, each with its own metadata
app/api/chat/route.ts    streaming chat endpoint (@anthropic-ai/sdk)
components/              Navbar, Footer, Button, SectionHeading, Reveal, Stagger, MaskReveal,
                         ParallaxImage, OverlapSection, PageIntro, Marquee/MarqueeBand,
                         MagneticWrap, CustomCursor, LanguageToggle, ChatWidget
components/sections/     Hero, AboutSection, CountersSection, ITSolutionsSection, ServicesSection,
                         PortfolioSection, TestimonialsSection, ContactSection
components/icons/        hand-drawn inline SVG icon set (no icon package dependency)
lib/i18n/translations.ts every string in RO + EN — edit here to change copy
lib/i18n/LanguageProvider.tsx  the RO/EN context + useLanguage() hook
lib/chat/systemPrompt.ts builds the chat widget's grounding prompt from translations.ts
lib/gsap.ts              registers GSAP + ScrollTrigger + the official @gsap/react useGSAP hook once
public/images/           photography (see below)
```

## Animation system (GSAP + ScrollTrigger)

- **Hero (`components/sections/Hero.tsx`)** — pinned for one viewport of scroll. As the user scrolls: the background zooms/drifts, a dark overlay ramps up, the title blurs/scales/fades and rises, the subtitle follows slightly offset, and the scroll cue fades out first. Everything is scroll-**scrubbed** (tied to scroll position, not a fire-once trigger), and `gsap.matchMedia()` shortens the pinned scroll distance on mobile.
- **`components/OverlapSection.tsx`** — wraps whatever section immediately follows the Hero on `/`. It slides up over the hero with rounded top corners that flatten out as it "seats" into place, so the sections read as one continuous cinematic move instead of a hard cut.
- **`components/Reveal.tsx` / `components/Stagger.tsx`** — the shared scroll-in system used for body copy, cards, footer columns and form fields: opacity/translate/blur-in, staggered for groups, triggered once per scroll direction.
- **`components/MaskReveal.tsx`** — every big heading (`SectionHeading`, `PageIntro`) rises out of a clipped mask instead of a plain fade, closer to the kinetic-type reveal on cinematic agency sites (the igloo.inc reference).
- **`components/ParallaxImage.tsx`** — every large photo (About, Portfolio) moves at a different speed than the page during scroll (true scrub-based parallax), and unmasks with a curtain-wipe `clip-path` reveal instead of a fade.
- **`components/MagneticWrap.tsx`** — pulls buttons/circular nav controls toward the cursor on hover (desktop only, respects `prefers-reduced-motion`); wired into `Button` and `CircleButton`.
- **`components/CustomCursor.tsx`** — a lagging ring + tight dot cursor-follower (mix-blend-mode invert) that scales up over any link/button, mounted once in `app/layout.tsx`. Auto-disables itself on touch/coarse-pointer devices via `matchMedia`.
- **`components/Marquee.tsx` / `MarqueeBand.tsx`** — an infinite CSS-only scrolling ticker used as a transition beat between sections on the home, services and portfolio pages.
- **`CountersSection.tsx`** — the stat numbers count up from 0 when they scroll into view, driven by the same ScrollTrigger.
- All GSAP work goes through `useGSAP()` from `@gsap/react` (official React binding) rather than raw `useEffect`, which is what fixes a real bug that would otherwise appear here: `ScrollTrigger`'s `pin: true` wraps the pinned element in an extra DOM "spacer" node, and if the cleanup doesn't run before React's own unmount, client-side navigation across pages throws a `removeChild` error. `useGSAP`'s layout-effect timing avoids that.

## Images

Most photography is real (downloaded from Unsplash, free-to-use license) and matched to what each slot depicts — no more generic random placeholders:

- The hero centerpiece is a scroll-scrubbed frame sequence (`components/HeroSequence.tsx`) — 80 preloaded JPEGs (`public/images/hero-sequence/frame-001.jpg`...`frame-080.jpg`) drawn to a canvas, one frame per scroll position, driven by the same GSAP `ScrollTrigger` that pins the hero.
- `about-team.jpg` — team/collaboration photography.
- `service-ai.png`, `service-frontend.png`, `service-devteam.png`, `service-mobile.png` — generated AI neural-network graphics (one hue per service tile), swapped in for the earlier stock code/team/phone photos so the services page reads as AI-forward. Generated locally with a small zero-dependency PNG encoder (see none checked in — regenerate via a similar script if you need to tweak the look).
- `portfolio-fintech.jpg`, `portfolio-ecommerce.jpg`, `portfolio-healthtech.jpg`, `portfolio-logistics.jpg` — a laptop dashboard, a retail checkout, a doctor with a phone, a warehouse aisle.
- `testimonial-*.jpg` — six distinct professional headshots.

Downloaded/generated files live in `public/images/` (not fetched at runtime), so the site has no external image dependency. Swap any file for real company photography whenever you have it — same filenames, same aspect ratios.

The Figma MCP connection hit its plan's rate limit partway through this build (Figma "Starter plan" tool-call cap), before the real exported photography and the WebTech logomark could be pulled directly from the design file, hence the curated stock photos above. Everything else (layout, spacing, type, color, radii, shadows) was pulled directly from the Figma file's design data.

Two more things worth swapping when you can:

- `components/Logo.tsx` — currently a styled "WebTech" text wordmark. Drop in the real logomark SVG from Figma (node `1:743`, "Logo-new") in its place.
- The "Neutral Face" display typeface used for headlines in Figma isn't a Google Fonts family, so headings use **Sora** (geometric/wide, close in spirit) and body copy uses **Manrope** (the same family the Figma file specifies). Swap the font import in `app/layout.tsx` if you have a license for the original.

## Notes

- Tailwind v4 (CSS-first config via `@theme` in `app/globals.css` — no `tailwind.config.js`).
- Color tokens: `bg-bg` (#121212), `bg-bg-soft` (#1e1e1e), `bg-black`, `text-white`, `text-grey` (#9c9c9c), `border-line`, `bg-card`.
- Footer's 30 links all resolve to one of the 6 real routes (mapped by topic) — nothing points at a dead `#` anchor.
- Contact form is client-side only (no backend wired up) — see the note printed after submit in `components/sections/ContactSection.tsx`.
