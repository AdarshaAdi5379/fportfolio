---
name: Adarsha K K — Production Systems Timetable
description: Lit Goldenrod Slide Rack visual system for Adarsha K K's full-stack and systems architecture portfolio.
colors:
  goldenrod-bed: "#e2ab2e"
  goldenrod-lit: "#ebb941"
  goldenrod-edge: "#c7921e"
  carbon-ink: "#172122"
  carbon-slate: "#233032"
  carbon-muted: "#334345"
  bible-ivory: "#f3ede0"
  ivory-warm: "#e8dfca"
  vermilion: "#b83527"
  bottle-green: "#1e593a"
  ink-secondary: "#263234"
  ink-muted: "#3d4744"
  ink-on-dark-muted: "#c5cec9"
typography:
  display:
    fontFamily: "Barlow Condensed, system-ui, sans-serif"
    fontSize: "5.375rem"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Barlow Condensed, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Barlow Condensed, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  none: "0px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "40px"
  xl: "80px"
components:
  button-primary:
    backgroundColor: "{colors.carbon-ink}"
    textColor: "{colors.goldenrod-lit}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.carbon-slate}"
  button-secondary:
    backgroundColor: "{colors.bible-ivory}"
    textColor: "{colors.carbon-ink}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
  pane-ivory:
    backgroundColor: "{colors.bible-ivory}"
    textColor: "{colors.carbon-ink}"
    rounded: "{rounded.none}"
    padding: "32px"
  plate-carbon:
    backgroundColor: "{colors.carbon-ink}"
    textColor: "{colors.bible-ivory}"
    rounded: "{rounded.none}"
    padding: "24px"
---

# Design System: Adarsha K K — Production Systems Timetable

## Overview

**Creative North Star: "The Lit Goldenrod Slide Rack"**

An engineering production timetable laid out on an illuminated goldenrod workbed (`#E2AB2E`), pairing opaque Bible Ivory prose panes with dark Carbon Slate telemetry boards and `-11deg` raked parallelogram tabs. Every surface reads as printed schedule hardware rather than a glowing SaaS template, rejecting cold blue/cyan gradients, decorative blur, and eyebrow clutter.

**Key Characteristics:**
- Warm lit goldenrod field carrying the entire page rhythm.
- Sharp `0px` corners with `1.5px` Carbon rules (`#172122`) and zero ghost shadows.
- Condensed uppercase `Barlow Condensed` display headlines paired with `Source Sans 3` prose and `IBM Plex Mono` tabular data.
- Fixed-cell functional accents: Bottle Green (`#1E593A`) confirms live production; Vermilion (`#B83527`) signals high-stakes or commercial load.

## Colors

Warm industrial print palette built around high-contrast ink-on-paper and ivory-on-carbon pairs.

### Primary
- **Goldenrod Bed** (`goldenrod-bed`): Full-viewport illuminated worktable ground and inactive tab surface.
- **Carbon Ink** (`carbon-ink`): Primary text ink, active raked tabs, solid CTA fills, and schedule board backgrounds.

### Secondary
- **Bottle Green** (`bottle-green`): Live production status badges, confirmed metric markers, and live demo buttons.
- **Vermilion** (`vermilion`): Commercial/clinical badges, tagline emphasis on ivory panes, and capability markers.

### Neutral
- **Bible Ivory** (`bible-ivory`): Opaque reading surfaces for case studies, modals, experience sheets, and contact dispatch fields.
- **Warm Ivory** (`ivory-warm`): Secondary recessed ivory for tech chips, metric callouts, and unselected slide rows.
- **Carbon Slate** (`carbon-slate`): Interactive hover surface on dark boards and secondary infrastructure tags.

### Named Rules
**The Two-Signal Rule.** Only Bottle Green and Vermilion carry status meaning; never introduce blue, cyan, or purple highlights anywhere on the main surface.

**The Opaque Prose Rule.** Long-form prose never sits directly on translucent glass or glowing particles; prose always rests on opaque Bible Ivory or opaque Carbon plates.

## Typography

**Display Font:** Barlow Condensed (weights 500–800, self-hosted WOFF2)
**Body Font:** Source Sans 3 (variable weight 400–700, self-hosted WOFF2)
**Label/Mono Font:** IBM Plex Mono (weights 400–600, self-hosted WOFF2)

**Character:** Compressed, disciplined timetable lettering for headlines and schedule headers, grounded by calm human-scale sans prose and tabular monospace strictly for IDs, clocks, metrics, and stack tags.

### Hierarchy
- **Display** (800, `56px`–`86px`, `0.88` line-height, `-0.025em`): Hero thesis statement (`<h1>`).
- **Headline** (800, `36px`–`60px`, `1.0`, `-0.02em`): Section titles (`<h2>`), always uppercase without eyebrows above them.
- **Title** (700, `24px`–`36px`, `1.1`): Project, role, and capability headings (`<h3>`).
- **Body** (400–500, `14px`–`18px`, `1.6`): Summaries, taglines, and experience bullet items (capped around `60–70ch`).
- **Label** (500–600, `10px`–`12px`, `0.02em`): System codes (`SC-01`), live IST clock, tabular counters, and tech stack tags.

### Named Rules
**The Real-Data Mono Rule.** Use `IBM Plex Mono` exclusively for IDs, timestamps, metrics, and stack pills—never for multi-word prose taglines or subtitles.

## Layout

Centered `.shell` container (`max-width: 1260px`, horizontal gutters `20px` mobile / `32px` tablet / `48px` desktop) separated into horizontal timetable bands by `1.5px solid #172122` section rules. On desktop (`lg+`), the first viewport pairs the hero thesis with a `-4deg` slanted Production Board above a 4-cell ruled summary strip; Projects renders as a tabbed slide rack with a flush split pane and a compact 5-row index ledger below.

## Elevation & Depth

This system uses zero ambient box-shadows on cards or modals; depth comes solely from surface contrast (Goldenrod bed -> Bible Ivory -> Carbon Slate) and `1.5px`–`2px` crisp structural borders.

### Named Rules
**The Border-Not-Shadow Rule.** Elevation is declared once via `1.5px solid #172122` borders (and `2px` on modal dialogs); never combine borders with soft drop shadows.

## Shapes

All containers, buttons, badges, and inputs use crisp `0px` square corners (`border-radius: 0`). Interactive navigation tabs, primary buttons, and project slide tabs apply `--rake: -11deg` (`skewX(-11deg)`) with inner text counter-sheared (`skewX(11deg)`) so baselines remain flat.

## Components

### Buttons
- **Shape:** `0px` radius, `1.5px solid #172122` border; primary CTAs use `--rake: -11deg` parallelogram shells.
- **Primary:** Carbon Ink (`#172122`) background with Lit Goldenrod (`#EBB941`) uppercase condensed label (`12px 24px`).
- **Hover / Focus:** Transitions smoothly in `180ms` to Carbon Slate (`#233032`); `:focus-visible` renders a `2px` Carbon outline with an Ivory outer halo.
- **Secondary:** Opaque Bible Ivory (`#F3EDE0`) with Carbon Ink text (`12px 24px`), shifting to Warm Ivory (`#E8DFCA`) on hover.

### Chips
- **Style:** Square `0px` tags (`1px` border `rgba(23,33,34,0.3)` on Warm Ivory) for tech stack items; filled Bottle Green or Vermilion blocks for status badges.

### Cards / Containers
- **Corner Style:** `0px` sharp corners.
- **Background:** Bible Ivory (`#F3EDE0`) for content panes, Carbon Ink (`#172122`) for dark boards.
- **Shadow Strategy:** Flat (`none`), separated by `1.5px` Carbon rules; multi-column panels share one outer border with internal flush dividers rather than nested bordered cards.

### Navigation
- **Style:** Sticky solid Goldenrod bar (`bg-bed`, `border-b-[1.5px] border-carbon`) with a boxed nameplate left, joined `-11deg` raked nav tabs center (`bg-carbon text-bed-lit` when active), and a `44×44px` square mobile menu trigger opening a full-screen Carbon drawer.

### Floating Timetable Control Strip
- **Behavior:** Fixed bottom Carbon strip hidden at `scrollY <= 360` so the first viewport stays unobstructed, revealing `Specs`, `Timetable`, `3D Archive`, Mute or Audio, and `Top` triggers after scrolling.

## Do's and Don'ts

### Do:
- **Do** keep `Barlow Condensed` uppercase headings flush without eyebrow kickers above them.
- **Do** use `tabular-nums` on every live clock, index code, and metric readout.
- **Do** preserve `prefers-reduced-motion` static fallbacks on Lenis and `StoryCanvas`.

### Don't:
- **Don't** add blue, cyan, or purple gradients, glowing particle backdrops, or `backdrop-blur` glass cards.
- **Don't** nest bordered cards inside padded cards; use flush split borders instead.
- **Don't** use Unicode emojis or arrow characters where `lucide-react` vector icons belong.
