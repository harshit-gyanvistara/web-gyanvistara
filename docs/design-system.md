# Design system: clean and crisp

Based on a UI study of herdr.dev (Dec 2026). We borrow its patterns, not its brand, copy or assets.
The whole site uses it. Component reference: `/design-system`. It replaces [design.md](design.md).

## What makes that UI feel crisp

| Area | Observed | Rule here |
|---|---|---|
| Colour | Near-black canvas, one off-white, two greys, one accent | Colour carries meaning (status, active item), never decoration |
| Type | Geist + mono; large headings at weight 560, tracking -0.035 to -0.045em | Two families, weights 400/500/560 |
| Headlines | Line 1 bright, line 2 grey | `<Headline first second />` |
| Depth | 1px hairlines; shadow only on windows and screenshots | No glass, no gradient borders |
| Shape | Radius 6 to 12; pill only for the main button | `--ds-r-*` |
| Actions | One solid pill, then a quiet text link with an arrow | One `Button` per view area |
| Layout | 1280px wrap, 32px gutter, about 112px between sections | `ds-wrap`, `ds-section` |
| Motion | 0.15 to 0.25s on colour and transform | No parallax, blur-ins or blobs |

One change from the source: its smallest grey (`#5d6168`) is about 3:1 on the background, below WCAG AA, so `--ds-dim` is lighter.
The light theme is our addition; the source page was studied in dark only.

## Code pattern

```
styles/ds/tokens.css        1. values only (dark default, [data-theme="light"])
styles/ds/components.css    2. base, 3. components, 4. sections
components/ds/index.tsx        server components
components/ds/interactive.tsx  Tabs, CopyBlock, Toc, ThemeRoot
app/design-system/page.tsx     reference composition
```

Rules:
1. Components use `var(--ds-*)` for colour, type and radius. A new colour goes into both themes first.
2. Every class starts with `ds-`. There is no other stylesheet.
3. Server components by default; add `"use client"` only for state or observers.
4. Variants are props or `data-*` attributes (`<Status tone="ok">`), not new class families.
5. Content is passed as data (`items`, `columns`), so pages contain copy and order only.

## Design flow (page order)

1. **Nav**: brand, up to 6 quiet links, one small pill.
2. **Hero**: two-tone headline, short lead with one bright sentence, pill + text link, note, three numbers, product visual.
3. **Show it**: split heading (title left, lead right), tabs that switch a product window, three notes under hairlines.
4. **Explain it**: document layout, sticky numbered contents, `##` headings, prose with copyable examples.
5. **Questions**: native `<details>` with a `+`.
6. **Close**: repeat the headline and the one action.
7. **Footer**: about column plus three link columns.

## Illustrations

`components/ds/illustrations.tsx` (SVG) and `styles/ds/illustrations.css` (paint and motion).

- Hairline shapes on `--ds-surface`; colour only from tokens, so both themes work.
- The resting state is the finished picture. Motion only reveals it, and stops for reduced motion or "Pause motion".
- One story per picture: hero (sentence to draft), three notes (boards, review, workspace), close (a free evening).

## Workflow for a new page

1. Write the copy in the order above and drop steps you don't need.
2. Compose it from `components/ds`; add no page-specific CSS at first.
3. If something is missing, add a component to layer 3 using tokens only.
4. Check 375px and 1280px, both themes, keyboard focus and reduced motion.

## Site shell

`app/layout.tsx` loads the fonts and the three stylesheets once, puts `.ds` on `<body>` and restores the saved theme.
`components/SiteNav.tsx` and `components/Footer.tsx` wrap every page; the theme and motion switches are in the footer.
Home page patterns (grid, table, form, prose, sticky button) are at the end of `styles/ds/components.css`.
