---
name: design
description: Use when designing or changing the visual language of this portfolio — colors, typography, spacing, surfaces, layout, or motion. Keeps new sections and components consistent with the dark-first cyber/neon system.
---

# Design

## Direction

This portfolio is dark-first, futuristic, and snappy: a deep-space canvas lit by
electric cyan and violet, frosted glass surfaces, and motion that responds to
the visitor. It should feel precise and premium, never noisy.

- Deep navy-black surfaces, one cyan accent (`accent`) and one violet partner
  (`accent-2`). The light theme is a cool white variant of the same system.
- Dark is the default theme; the toggle choice lasts for the visit.
- Space Grotesk display type, Inter body, small JetBrains Mono labels.
- Glow and gradient are accents, not fills: use them for focus, hover, and the
  one thing that matters in a view.
- Motion is quick (200-700 ms), eased with `--ease-out-expo` or a spring, and
  always responds to input. It uses transform and opacity only.
- Content leads. Effects must never hide, delay, or compete with the work.

## Tokens are the source of truth

Design tokens live in `app/globals.css` under `@theme inline` and the `:root` /
`.dark` blocks. Use the semantic Tailwind names, never raw colors:

- Surfaces: `paper`, `paper-raised`, `background`, `card`, `popover`, plus the
  `glass` utility for frosted panels
- Text: `ink`, `ink-soft`, `foreground`, `muted-foreground`
- Accent: `accent`, `accent-2`, `accent-soft`, `accent-foreground`, and the
  `--gradient-neon` token (use `text-gradient` for gradient text)
- Lines: `border`, `border-strong`, `input`, `ring`
- Type: `font-sans` (Inter), `font-display` (Space Grotesk), `font-mono` (JetBrains Mono)
- Scale: `text-hero`, `text-display`, `text-title`
- Radius: `--radius-sm` through `--radius-2xl`
- Shadows: `shadow-lift`, `shadow-lift-lg`, `shadow-glow`, `shadow-glow-lg`
- Motion: `--ease-out-expo`, `--ease-spring`

If a value is missing, add a token rather than a one-off hex or arbitrary value.
Do not add `dark:` overrides for `ink` / `paper`: they already invert.

## Motion and effects

- Page backdrop, scroll progress bar, and custom cursor live in
  `components/effects/` and are mounted once in `app/[lang]/layout.tsx`.
- Reusable primitives live in `components/motion/`: `SectionReveal`,
  `RevealItem` (staggered lists), `MaskReveal` (headline), `ScrambleText`
  (decode headings), `Spotlight` (cursor glow, with the `.spotlight` helper),
  `TiltCard`, `Magnetic`, and `Parallax`. Shared constants are in
  `components/motion/defines.ts`.
- Pointer effects (tilt, magnetic, cursor, spotlight) only run for
  `useFinePointer()`; touch devices never see them.
- Route changes use React `<ViewTransition>` in the page with the `page-enter` /
  `page-exit` classes; the theme toggle reveals the new theme as a circle via
  the View Transitions API.
- Server-rendered content must stay readable without JavaScript: the real text
  stays in the DOM, and animation only layers on top. The hero is the LCP, so
  do not delay the headline or portrait.
- Every effect needs a `prefers-reduced-motion` fallback that shows the final
  state instantly, and must work in RTL (Arabic).

## Typography

- Display and section headings: `font-display`, tight tracking, balanced lines.
- Body and supporting copy: `font-sans`, `text-pretty`, relaxed leading.
- Eyebrows, metadata, buttons, and labels: `font-mono`, uppercase, tracked.
- Keep body measure readable (roughly 60–75 characters).
- Avoid more than three type sizes in one component.

## Layout

- Reuse `section-spacing` / `section-spacing-top` for vertical rhythm.
- Reuse `section-lede`, `section-eyebrow`, `eyebrow-rule`, and `action-row`
  from `styles/utilities.css` before inventing new helpers.
- Prefer asymmetry and a clear reading column over centered card grids.
- Breakpoints are mobile-first. Test at 360 px, 768 px, and wide desktop.
- Respect `prefers-reduced-motion`; motion must degrade to an instant state.

## Styling placement

- Shared helpers go in `styles/utilities.css` and stay few.
- One-off section styles go in the component's `styles.css`, imported from
  `app/globals.css`.
- Prefer semantic class blocks (`hero-*`, `chatbot-*`) for multi-element
  layouts; use Tailwind utilities for local spacing and type.
- Use `cn()` from `lib/utils` for conditional classes.

## Review checklist

- Does it use existing tokens and helpers?
- Does it work in light and dark mode without custom overrides?
- Is the glow/gradient used sparingly and intentionally?
- Does every animation have a reduced-motion fallback and avoid layout shift?
- Do headings, body, and labels follow the type roles?
- Does it still read well at narrow widths and with long CMS text?
- Is there any decoration that does not help the content?
