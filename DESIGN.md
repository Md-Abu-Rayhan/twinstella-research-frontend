---
name: Stellarox Research
description: Archival Research Dossier design system pairing uncoated ivory paper strata, deep carbon-espresso ink, forest-emerald verification accents, and editorial vermilion proof annotations.
colors:
  ivory: "#f3efe6"
  sheet: "#fcfbf7"
  linen: "#eae4d7"
  linen-deep: "#e0d8c8"
  carbon: "#171614"
  carbon-elevated: "#22201d"
  ink-secondary: "#444039"
  ink-muted: "#635d54"
  ink-on-dark-secondary: "#d2cbbd"
  ink-on-dark-muted: "#a79f90"
  forest: "#1c5d3f"
  forest-deep: "#14452f"
  mint-on-dark: "#7ee0ab"
  ink-on-forest-muted: "#d3e5da"
  vermilion: "#b83321"
  vermilion-on-dark: "#ffb3a7"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(2.25rem, 4.1vw, 3.65rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(1.75rem, 2.9vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.22
    letterSpacing: "0em"
  body:
    fontFamily: "Public Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.74rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0.06em"
rounded:
  xs: "2px"
  base: "3px"
  tab: "6px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "40px"
  sec-tablet: "72px"
  sec-desktop: "88px"
components:
  button-ink:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.base}"
    padding: "10px 20px"
    height: "44px"
  button-ink-hover:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.sheet}"
  button-soft:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.base}"
    padding: "10px 20px"
    height: "44px"
  button-soft-hover:
    backgroundColor: "{colors.linen}"
    textColor: "{colors.carbon}"
  button-forest:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.base}"
    padding: "10px 20px"
    height: "44px"
  button-forest-hover:
    backgroundColor: "{colors.forest-deep}"
    textColor: "{colors.sheet}"
  card-dossier:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.base}"
    padding: "16px 18px 22px"
  card-package-featured:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.base}"
    padding: "22px"
  input-field:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.base}"
    padding: "10px 12px"
    height: "44px"
  tab-filter-active:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.base}"
    padding: "9px 14px"
  header-bar:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.carbon}"
    height: "74px"
---

# Design System: Stellarox Research

## Overview

**Creative North Star: "Archival Research Dossier"**

Stellarox Research frames peer-reviewed AI and machine learning research support as a verifiable laboratory and editorial dossier rather than a marketing brochure. Every visual decision evokes physical academic filing: uncoated archival ivory stock, crisp index sheets with subtle ruled ledger lines, hairline borders, numbered tabs, and authoritative serif typography anchored by tabular monospace filing codes.

Full-width contrasting strata—ivory, sheet white, warm linen, deep carbon-espresso, and forest-emerald—organize dense technical services, engagement tiers, and publication ethics into scannable, high-contrast chapters. Color is strictly functional: forest-emerald denotes verification, compliance, and optimal benchmark outcomes, while editorial vermilion is reserved for scope boundaries, inline manuscript deletions, and margin cautions.

**Key Characteristics:**
- Uncoated archival paper hierarchy alternating across five full-width tonal strata (`ivory`, `sheet`, `linen`, `carbon`, `forest`).
- Authoritative serif headlines paired with crisp grotesque UI prose and tabular monospace filing codes, metrics, and fee ranges.
- Tactile paper layering conveyed through stacked-sheet pseudo-elements, 1px hairline rules, and physical folder tabs rather than heavy ambient drop shadows.
- Restraint in accents: forest-emerald signals verification and optimal results; vermilion signals redline deletions and scope limits.

## Colors

A warm archival neutral base anchored by deep carbon-espresso ink, punctuated by forest-emerald verification accents and sparing editorial vermilion proof markings.

### Primary
- **Forest Verification** (`forest`): Used for primary verification stamps, optimal 5-fold CV benchmark curves, COPE/NDA seal borders, checkmarks, inline `<ins>` redline additions, text-link accents, focus rings, and full-width high-trust sections.
- **Forest Deep** (`forest-deep`): Hover state for forest action buttons and high-contrast endpoint callouts on light paper sheets.
- **Mint On Dark** (`mint-on-dark`): Semantic checkmarks and clause icons inside dark carbon strata and the featured dark package card so verification marks remain legible on dark surfaces.

### Secondary
- **Vermilion Proof** (`vermilion`): Reserved strictly for editorial redline proof markings (`<del>` manuscript edits), scope-limit warnings, FAQ open-state rotation markers, and lower-left dossier margin callouts.
- **Vermilion On Dark** (`vermilion-on-dark`): Heading accent for scope-limit callouts inside dark carbon package cards.

### Neutral
- **Archival Ivory** (`ivory`): Primary page canvas, header bar backdrop (`rgba(243, 239, 230, 0.96)`), hero ground, and primary alternating section stratum; also serves as foreground text on dark carbon surfaces.
- **Index Sheet** (`sheet`): Elevated card, form input, modal panel, and interactive dossier sheet surface; also serves as foreground text on solid carbon buttons and forest strata.
- **Warm Linen** (`linen`): Recessed secondary surface for file-folder tabs (unselected), standards strip, service catalogue header bands, and stacked dossier under-sheets.
- **Deep Linen** (`linen-deep`): Deepest stacked paper edge (`::after` under-sheet), hover state on secondary catalogue expansion bars, and scrollbar thumb fill.
- **Carbon Espresso** (`carbon`): Primary body/heading ink on light surfaces, solid primary CTA fill, featured package card ground, hero lower-fold package index, ethics stratum, and footer ground.
- **Carbon Elevated** (`carbon-elevated`): Hover surface for hero package index cells and recessed fee well inside dark carbon package cards.
- **Ink Secondary** (`ink-secondary`): Supporting paragraphs, navigation links, table descriptions, and axis labels on light archival surfaces.
- **Ink Muted** (`ink-muted`): Stage notes, sub-labels, optional field tags, and muted metadata on light surfaces.
- **Ink On Dark Secondary** (`ink-on-dark-secondary`): Supporting descriptions, scope lists, and footer navigation links on carbon strata.
- **Ink On Dark Muted** (`ink-on-dark-muted`): Numeric indices, BDT notes, and footer column headings on carbon strata.
- **Ink On Forest Muted** (`ink-on-forest-muted`): Section notes, numeric indices, and ledger icons on forest-emerald strata.

### Named Rules
**The Five-Strata Alternation Rule.** Sections sit on full-width tonal bands (`ivory`, `sheet`, `linen`, `carbon`, `forest`) separated by 1px hairline borders (`rgba(23, 22, 20, 0.14)` on light, `rgba(243, 239, 230, 0.16)` on dark) rather than floating inside boxed page wrappers.

**The Proof-Ink Scarcity Rule.** Forest-emerald is restricted to verification states, interactive focus, and trust strata; vermilion is restricted to scope limits, margin cautions, and redline deletions—never for decorative badges or general brand fills.

## Typography

**Display Font:** `Source Serif 4` (with `Georgia, serif`)
**Body Font:** `Public Sans` (with `system-ui, -apple-system, sans-serif`)
**Label/Mono Font:** `JetBrains Mono` (with `ui-monospace, monospace`)

**Character:** Editorial scholarship meets laboratory precision—humanist serif authority for research claims, clean grotesque legibility for dense scope prose, and tabular monospace for filing codes, epoch axes, and transparent USD/BDT fee ranges.

### Hierarchy
- **Display** (600 weight, `clamp(2.25rem, 4.1vw, 3.65rem)`, line-height `1.06`, letter-spacing `-0.028em`): Hero title (`h1`) only, balanced with `text-wrap: balance`.
- **Headline** (700 weight, `clamp(1.75rem, 2.9vw, 2.5rem)`, line-height `1.15`, letter-spacing `-0.02em`): Section titles (`h2`) anchored in the left sticky margin column or stack header.
- **Title** (700 weight, `1.12rem`–`1.5rem`, line-height `1.22`–`1.5`): Subsection titles (`1.35rem`), package card titles (`1.25rem`), modal heading (`1.5rem`), and prose lead paragraphs (`1.25rem`, regular weight).
- **Body** (400–600 weight, `1rem` desktop / `0.9375rem` mobile `<640px`, line-height `1.62` desktop / `1.52` mobile): Primary prose, form controls (`0.9375rem`), navigation links (`0.9rem`), and compact metadata/card deliverables (`0.84rem`–`0.875rem`), capped at `68ch` (`52ch`–`54ch` in hero intro).
- **Label** (600–700 weight, `0.72rem`–`0.78rem`, letter-spacing `0.04em`–`0.06em`, uppercase): Dossier header codes (`DOC-SRX-2026`), ledger metadata labels (`.meta-label`), catalogue column headers, and footer headings in `JetBrains Mono`, alongside dense chart callouts and stamp text (`0.65rem`–`0.72rem`, compressing to `0.64rem`–`0.65rem` at `<=480px`).

### Named Rules
**The Tabular Data Rule.** Every figure, price range, epoch tick, F1 percentage, and numbered ledger index (`01`–`08`) uses `JetBrains Mono` (or `Source Serif 4` for display fees) with `font-variant-numeric: tabular-nums` so columns align vertically.

**The Direct Headline Rule.** Hero and section headings open directly with `Source Serif 4` display type—never preceded by eyebrow kickers or category pills above `h1` or `h2`. Uppercase monospace labels belong strictly to filing codes beside the wordmark, aside metadata, and table headers.

## Layout

Pages follow a centered container (`--max: 1240px` up to `1439px`, `1280px` at `>=1440px`) with responsive horizontal padding (`16px` mobile, `32px` at `>=640px`, `40px` at `>=1024px`) and vertical section rhythm (`24px` mobile, `72px` at `>=640px`, `88px` at `>=1024px`).

Two structural layouts govern content sections:
- **Split Margin Layout (`split`):** On viewports `>=960px`, a `0.36fr / 0.64fr` grid with a `56px` gap pins the section heading, note, and contextual aside (`position: sticky`, `top: calc(var(--header-h) + 28px)`) beside the scrolling ledger or form.
- **Stacked Layout (`stack`):** Full-width header (`max-width: 68ch`) placed above multi-column grids such as the 4-column research package grid (`>=1120px`, 2-column at `>=720px`), 4-column workflow ledger (`>=1080px`, 2-column at `>=720px`), and full-width 31-service catalogue table (`>=900px`).

The hero occupies `min-height: calc(100svh - var(--header-h))` on desktop (`>=980px`), splitting `1.03fr / 0.97fr` between the left research-stage ledger and the right 7-tab dossier sheet, anchored at the fold by a full-width 4-column carbon package index strip. On mobile (`<640px`), vertical spacing, input heights (`38px`), and package details compress into collapsible disclosures and a 4-row collapsed service preview.

## Elevation & Depth

Surface hierarchy relies primarily on tonal paper shifts (`ivory` → `sheet` → `linen`) and 1px hairline rules (`rgba(23, 22, 20, 0.14)` rest, `rgba(23, 22, 20, 0.26)` strong) rather than pervasive drop shadows. Shadows are reserved strictly for physical stacked sheets, sticky/floating overlays, and focus states.

### Shadow Vocabulary
- **Dossier Sheet & Featured Card** (`box-shadow: 0 14px 32px rgba(23, 22, 20, 0.08), 0 2px 6px rgba(23, 22, 20, 0.05)`): Lifts the 7-tab proof dossier and the recommended carbon package card above surrounding ivory stock.
- **Scrolled Header** (`box-shadow: 0 6px 20px rgba(23, 22, 20, 0.06)`): Subtle separation when the sticky dossier header scrolls past `8px`.
- **Floating WhatsApp Action** (`box-shadow: 0 8px 24px rgba(23, 22, 20, 0.22)`): Grounds the fixed bottom-right consultation pill over light and dark strata alike.
- **Toast Notification** (`box-shadow: 0 12px 28px rgba(0, 0, 0, 0.24)`): Elevates transient confirmation bars at `z-index: 140`.
- **Modal Dialog Panel** (`box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28)`): Isolates the project assessment dialog over a `rgba(23, 22, 20, 0.68)` scrim.
- **Input Focus Halo** (`box-shadow: 0 0 0 2px rgba(28, 93, 63, 0.09)`): Soft emerald perimeter paired with a `1px` forest border on focused form inputs.

### Named Rules
**The Paper-Stack Depth Rule.** Physical layering in the hero dossier is built with `::before` (`5px, 6px` offset in `linen`) and `::after` (`10px, 12px` offset in `linen-deep`) pseudo-sheets rather than heavy blur shadows, preserving crisp printed edges.

## Shapes

- **Primary Archival Corners (`3px`):** Shared across buttons, cards, inputs, dropzones, tags, modal panels, toast bars, and dossier sheets for crisp printed-stock geometry.
- **Stamp & Badge Corners (`2px`):** Tighter rectangular corners reserved for the `Recommended` package badge, `.clause-mark` icon squares, and the rotated `-4deg` double-bordered COPE/NDA archival seal (`border: 2px solid` with `outline: 1px solid`, `outline-offset: -5px`).
- **Folder Tabs (`6px 6px 0 0`):** Top-rounded index tabs along the upper edge of the dossier sheet that lift `-2px` and merge seamlessly into the active sheet background by erasing their bottom border.
- **Floating Pill Exception (`999px`):** Applied exclusively to the persistent floating WhatsApp pill (`.wa-float`) and scrollbar thumb, keeping all inline controls rectangular.
- **Ruled Ledger Lines:** `.dossier-body` renders subtle `28px` repeating horizontal ledger rules (`rgba(23, 22, 20, 0.05)`), and multi-item lists separate rows with `1px` bottom hairlines and `2px` carbon top anchors on major ledgers (`.vm-ledger`, `.domains-ledger`, `.steps-ledger`).

## Components

Components feel crisp, tactile, and mechanically responsive—immediate `160ms` transitions (`cubic-bezier(0.22, 1, 0.36, 1)`) without bounce.

### Buttons
- **Shape:** Crisp archival rectangle (`3px` radius), `44px` minimum height (`38px` compact `.btn-sm`), `10px 20px` padding, `0.9375rem` `600` weight text.
- **Primary (`btn-ink`):** Carbon background with index-sheet text; shifts to forest verification fill on hover and depresses `translateY(1px)` on active press. Inside the dark featured package card, inverts to sheet background with carbon text (`ivory` on hover).
- **Secondary (`btn-soft`):** Index-sheet background with carbon text and strong hairline border (`rgba(23, 22, 20, 0.26)`); shifts to warm linen with solid carbon border on hover.
- **Forest Action (`btn-forest` / `.contact-wa`):** Forest-emerald fill with sheet-white text; deepens to `forest-deep` on hover.
- **Text Link (`.text-link`):** Borderless underlined forest link (`16px` arrow or chevron icon) shifting to carbon on hover with `3px` rightward arrow translation.

### Stage Controls & Filter Tabs
- **Research Stage Bar (`.stage-group`):** Segmented `2×2` mobile / inline desktop group (`3px` radius, `1px` internal hairline dividers). Active state (`aria-pressed="true"`) uses ivory fill, `700` weight, and an inset `2px` carbon bottom rule.
- **Service Filter Tabs (`.tab`):** `9px 14px` padding, index-sheet fill with strong hairline border and monospace count badge (`opacity: 0.8`); active state flips to solid carbon fill with sheet text.

### Cards / Containers
- **Corner Style:** `3px` radius with `1px` strong hairline border (`rgba(23, 22, 20, 0.26)`).
- **Background:** Index-sheet (`sheet`) for standard package cards, FAQ disclosures, and service ledger rows; `ivory` for form cards and table wrappers; `carbon` for the recommended package card.
- **Shadow Strategy:** Flat at rest except the hero dossier sheet and recommended carbon package card (`sheet` shadow).
- **Internal Padding:** `22px` on package cards (`12px 13px` on `<640px`), `18px 22px` on service catalogue rows, `24px` on form cards.

### Inputs / Fields
- **Style:** Index-sheet fill, `1px` strong hairline border, `3px` radius, `44px` minimum height (`10px 12px` padding), `112px` minimum height for textareas; dashed `1.5px` border on `.dropzone` over an `ivory` well.
- **Focus:** `forest` border plus soft emerald outer halo (`0 0 0 2px rgba(28, 93, 63, 0.09)`); global keyboard `:focus-visible` uses a `2px` solid forest outline with `2px` offset.

### Navigation
- **Header (`.hdr`):** Sticky `74px` desktop (`58px` mobile) translucent archival ivory bar (`rgba(243, 239, 230, 0.96)` with `8px` backdrop blur) and `1px` bottom border. Brand displays uppercase `Public Sans` wordmark (`0.95rem`, `700`, `0.07em` tracking) beside a vertical-ruled `JetBrains Mono` filing code (`DOC-SRX-2026`, visible `>=480px`). Desktop (`>=960px`) shows 6 nav links (`border-bottom: 1.5px solid forest` on hover) and compact `btn-ink` CTA; mobile collapses into a `42×42px` toggle drawer.

### Signature Component: 7-Tab Research Dossier & Redline Proof
- **Structure:** Seven `40px` (`42px` active) numbered file-folder tabs (`1`–`7`) sit `-1px` over a `min-height: 328px` index sheet backed by two offset linen under-sheets. Each tab renders ruled ledger content (`sheetSettle` `240ms` reveal): an interactive 40-epoch SVG convergence chart (static on initial paint, wiping left-to-right via `clip-path` `.chart-svg.is-drawing` / `wipeCurve` `520ms` on tab switch, paired with single-line `nowrap` endpoint callouts), milestone pricing index, inline `<del>`/`<ins>` manuscript redline proof, COPE & NDA ledger, publisher venue tags, modeling framework tags, or USD/BDT settlement rules. Anchored by a rotated `-4deg` forest-emerald stamp in the lower right and a vermilion L-bracket margin rule below the lower left.

### Floating Consultation Action
- **Behavior (`.wa-float`):** Fixed bottom-right `999px` forest-emerald pill (`opacity: 0; pointer-events: none; transform: translateY(10px)`) that remains hidden above the fold across all viewports and reveals (`.is-shown`) once scroll passes `460px`.

## Do's and Don'ts

### Do:
- **Do** alternate full-width section strata (`ivory`, `sheet`, `linen`, `carbon`, `forest`) separated by 1px hairline rules so long research pages stay scannable without card overload.
- **Do** apply `JetBrains Mono` with `font-variant-numeric: tabular-nums` to all pricing ranges, fold indices (`01`–`08`), epoch axes, and filing codes.
- **Do** preserve `44px` minimum touch targets on primary buttons and form inputs, `2px` forest `:focus-visible` outlines, and `prefers-reduced-motion` instant fallbacks on chart and sheet animations.
- **Do** reserve vermilion strictly for `<del>` redline proof deletions, scope-limit warnings, FAQ active plus-to-close toggles, and margin cautions.

### Don't:
- **Don't** place eyebrow kickers or category badges above `h1` or `h2` display headings; open directly with `Source Serif 4` titles.
- **Don't** replace crisp `3px` archival borders and `1px` hairline rules with rounded pill buttons (`999px` is reserved for the floating WhatsApp chip) or heavy ambient drop shadows.
- **Don't** invent fabricated testimonials, institutional partner logos, or journal acceptance guarantees; keep illustrative benchmark curves explicitly labeled as illustrative.
- **Don't** use unstyled raw color accents on dark carbon strata without switching to their accessible dark-surface equivalents (`mint-on-dark` `#7ee0ab` and `vermilion-on-dark` `#ffb3a7`).
