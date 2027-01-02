---
name: portfolio-motion
description: Motion rules of this portfolio project — Intro, Reveal, card stagger, CSS micro-interactions, page crossfade, reduced motion and the checks they must pass. Use before adding, changing, reviewing or debugging any animation, transition, hover or press state, or when a block stays hidden, jerks, flashes or plays before it is seen. Complements the official gsap-* skills, which cover the GSAP API.
---

# Portfolio motion

**Main principle: minimal, careful motion with no decorative effects. Reuse what exists.**

This skill holds the project's rules. For the GSAP API use the `gsap-*` skills (`gsap-react`, `gsap-scrolltrigger`, `gsap-timeline` and so on). Where they offer more (parallax, scrub, pinning, elastic eases), these rules win. Do not add another animation library.

## Where the code is

| What | Where |
|---|---|
| GSAP entry point: import `gsap`, `ScrollTrigger`, `useGSAP` only from here | `src/lib/gsap.ts` |
| First-screen entrance | `src/components/animations/Intro.tsx`, `Intro.module.css`, `IntroWords.tsx` |
| Scroll reveal | `src/components/animations/Reveal.tsx`, `RevealWords.tsx` |
| `useReducedMotion`, `useOnScreen` | `src/components/motion.ts` |
| `transition-feedback` utility, page crossfade | `src/app/globals.css` |
| Own CSS / matter-js motion (do not rewrite with GSAP) | `ProjectFolder`, `SkillsFolder`, `ToolOrbit`, `AnimatedCounter` |

## Server and client

- Pages and sections stay server components. They wrap content in `Intro` / `Reveal` and mark elements with data attributes.
- `"use client"` belongs only to the code that runs in the browser: the wrappers, `lib/gsap.ts`, components with their own state or effects. `IntroWords` and `RevealWords` need none.
- Create animations inside `useGSAP` with a `scope` ref. Wrap later callbacks in `contextSafe`.

## First screen: `Intro`

- Mark elements with `data-intro-item`: `rise` (fade, 24px up), `fade`, `reveal` (picture uncovered top to bottom), `card`.
- Headings: `<IntroWords text="…" />`, two of them for a heading with an accent part.
- Elements follow document order. **The whole entrance ends within 1.5 s**, however many there are (start spread 0.7 s, step at most 0.12 s, fade 0.6 s, uncover 0.8 s).
- The header is never animated.

## Scroll: `Reveal`

- Mark blocks with `data-reveal`: `title` (with `RevealWords`), `rise`, `item`, `fade` (no movement: pictures).
- Standard: **0.55 s**, 14px, starts when the top passes 92% of the screen. Allowed range 500–800 ms; do not leave 550 ms without a reason.
- **Each element appears once** per page document.
- Animate large blocks, not small details. A case gallery is one block. Leave dividers, header and footer still.
- An element inside another marked element moves with its parent.

## Below the screen: wait for scroll

**Nothing below the visible area may play before it is seen, at any window width or height.**

- A first-screen element that *can* start below the screen (phone, short window) gets both `data-intro-item` and `data-reveal`, and the page has `<Reveal>` around `<Intro>`. `Intro` then passes it to `Reveal`. Examples: `contact/page.tsx`, `CaseView.tsx`.
- Decide by measuring, not by guessing: a block that is on screen at 900px may be below it at 600px.

## Project cards

- Cards appear one after another: `<li data-intro-item="card" data-reveal="item">` (`WorkGrid.tsx`). On the first screen `Intro` staggers them (about 0.1 s apart); below it `Reveal` does (0.1 s, delay capped at 0.4 s).
- Switching a category on `/work` adds no extra animation: it is not a new page.

## Micro-interactions: CSS and Tailwind, no GSAP

- `motion-safe:transition-feedback`: **200 ms** (allowed 150–300 ms). Never `transition-colors` / `transition-all`: they include the outline.
- **The focus ring appears at once.**
- Every pressable element has `active:` (a color, or `motion-safe:active:translate-y-px`). No scale, bounce or glow.
- Never let a CSS transition and GSAP drive the same property: `Intro.module.css` switches transitions off until the intro ends. Check this for new animated elements with transitions, in `Reveal` too.

## Between pages

- CSS cross-document View Transitions only (`@view-transition` in `globals.css`): **crossfade 300 ms**. GSAP, the client router and `<ViewTransition>` do not drive page transitions.
- The header stays still: `data-site-header`, named in `globals.css` (a CSS module would rename it), raised with `z-10` so the open menu stays on top.
- Keep the full-reload links (`<a>`, `reloadDocument`): they fix keyboard focus.

## Reduced motion

It does **not** mean "no animation". Remove spatial motion: movement, scaling, rotation, uncovering, parallax, smooth scrolling, press shift. Keep soft fades and the page crossfade.

| Part | With `prefers-reduced-motion: reduce` |
|---|---|
| `Intro` | all items fade together, 0.3 s, opacity only |
| `Reveal` | 0.3 s fade on scroll, no movement, stagger or delay |
| Crossfade | unchanged |
| Press and hover | color only; give a color change where the only feedback was a shift |
| Folders, orbit, counters | still; all content reachable |

Use `gsap.matchMedia()`, `useReducedMotion()`, `motion-safe:` / `motion-reduce:`.

## Accessibility and safety

- Do not hide content in server markup. The one exception is `Intro.module.css`, with its 4 s fallback.
- Hide with `opacity`, never `autoAlpha` / `visibility`: a hidden element must still take focus.
- **A hidden element that receives focus becomes visible immediately.** `Reveal` does this on `focusin`; keep it.
- Clear inline styles when an animation ends (`clearProps`).
- Keystatic (`src/app/(admin)/`) gets no animations.

## Mandatory: nothing stays hidden after coming back

**After going to another page and returning, every block must be visible once scrolled to. An animation may never leave content transparent or hidden.**

Pages can be restored without running effects again (back/forward cache, Cache Components keeping a page hidden in the DOM). `Intro` replays on `pageshow` and resets on `pagehide`; do not break that.

Required manual test for any animation change:

1. Scroll the page to the bottom.
2. Go to another page.
3. Come back, once with a link and once with the back and forward buttons.
4. Scroll to the bottom again: **every block must be visible.**

A block below the screen stays transparent until it is scrolled to; that is expected before step 4.

## Checks before finishing

- Widths **375, 768, 1024, 1440**, plus short windows (about 600px high).
- Normal mode and emulated reduced motion, in a browser, not only by reading the code.
- No horizontal scrolling, clipped content, layout jumps or first-frame flash; nothing plays below the screen.
- Keyboard: Tab order after a page change, focus on a block not yet revealed.
- `npm run lint`, `npm run build`.
- Say what was not checked (for example a real phone, Safari, Firefox).

## Documentation

A changed component gets its `.stories.tsx` (Controls) and `.mdx` updated in the same change. A new wrapper needs both. If a rule here changes, update this file and the animation section of `CLAUDE.md`.
