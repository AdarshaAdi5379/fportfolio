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

<!-- impeccable:design-map -->
Name: Adarsha K K — Production Systems Timetable
Colors: primary: goldenrod-bed #e2ab2e; secondary: vermilion #b83527; neutral: bible-ivory #f3ede0; primary: carbon-ink #172122; secondary: bottle-green #1e593a
Fonts: Barlow Condensed (display, headline, title); Source Sans 3 (body); IBM Plex Mono (label)
Spacing: xs 8px, sm 16px, md 24px, lg 40px, xl 80px
Radius: none 0px
North Star: "The Lit Goldenrod Slide Rack"
Rules:
- The Two-Signal Rule. Only Bottle Green and Vermilion carry status meaning; never introduce blue, cyan, or purple highlights anywhere on the main surface.
- The Opaque Prose Rule. Long-form prose never sits directly on translucent glass or glowing particles; prose always rests on opaque Bible Ivory or opaque Carbon plates.
- The Real-Data Mono Rule. Use `IBM Plex Mono` exclusively for IDs, timestamps, metrics, and stack pills—never for multi-word prose taglines or subtitles.
- The Border-Not-Shadow Rule. Elevation is declared once via `1.5px solid #172122` borders (and `2px` on modal dialogs); never combine borders with soft drop shadows.
Don't:
- Don't add blue, cyan, or purple gradients, glowing particle backdrops, or `backdrop-blur` glass cards.
- Don't nest bordered cards inside padded cards; use flush split borders instead.
- Don't use Unicode emojis or arrow characters where `lucide-react` vector icons belong.
Do:
- Do keep `Barlow Condensed` uppercase headings flush without eyebrow kickers above them.
- Do use `tabular-nums` on every live clock, index code, and metric readout.
- Do preserve `prefers-reduced-motion` static fallbacks on Lenis and `StoryCanvas`.
Full: .impeccable/design-full.md (read a section when you need its detail)
