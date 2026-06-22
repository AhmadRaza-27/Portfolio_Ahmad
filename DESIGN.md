---
name: Ahmad Raza Portfolio
description: Personal developer portfolio for Ahmad Raza, Full Stack Developer based in Karachi.
colors:
  ground: "#1a1410"
  ground-raised: "#211b14"
  ground-border: "#2e2519"
  foreground: "#f0ece4"
  foreground-muted: "#9a9086"
  foreground-dim: "#5a5248"
  accent: "#b85a2e"
  accent-hover: "#a04e27"
  accent-tint: "#2a1a10"
  accent-muted: "#8c4422"
typography:
  display:
    fontFamily: "'Satoshi', system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 9vw, 7rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "'Satoshi', system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "'Satoshi', system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 2vw, 1.375rem)"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "'Satoshi', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "'Satoshi', system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.1em"
rounded:
  none: "0"
  sm: "4px"
  md: "6px"
  lg: "10px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "32px"
  lg: "64px"
  xl: "120px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.sm}"
    padding: "12px 28px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.sm}"
    padding: "12px 28px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.sm}"
    padding: "12px 28px"
  button-ghost-hover:
    backgroundColor: "{colors.ground-raised}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.sm}"
    padding: "12px 28px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.foreground-muted}"
    rounded: "{rounded.none}"
    padding: "4px 0"
  nav-link-hover:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.none}"
    padding: "4px 0"
  chip-tech:
    backgroundColor: "{colors.ground-raised}"
    textColor: "{colors.foreground-muted}"
    rounded: "{rounded.none}"
    padding: "4px 10px"
---

# Design System: Ahmad Raza Portfolio

## 1. Overview

**Creative North Star: "The Focused Workshop"**

A craftsman's bench at night. Every tool on the surface has a reason to be there; nothing is displayed that isn't used. The light is warm amber, not the cold blue of an IDE. The system is organised by purpose, not by aesthetics. Decoration is absence. What remains after everything decorative is removed is the design.

This system exists in opposition to the current state of developer portfolios: the teal-glow, frosted-glass, bouncing-arrow, gradient-text template that AI has proliferated into monoculture. The Focused Workshop does not glow. It does not animate for the sake of animating. It does not label things "innovative" or call itself "passionate." It shows the work and trusts the viewer.

Typography does the hierarchy work. The surface is warm dark, not cold dark: near-black with a brown tint, not a blue-grey. The single accent color is terracotta: earthy, warm, unexpected in a dev context. It appears where it counts and nowhere else.

**Key Characteristics:**
- One typeface (Satoshi), two weights (800 and 400). Weight IS hierarchy.
- Warm-dark ground with brown tint, not blue/grey/teal.
- Terracotta accent used on 10% or less of any surface. Rarity is the point.
- No shadows, no elevation. Type weight is the depth system.
- No decorative borders, no glow effects, no gradient fills on text.
- Spacing varies with content weight. Same padding everywhere is monotony.
- Left-aligned composition. Centered stacks read as templates.

## 2. Colors: The Workshop Palette

A near-black warm ground, warm-white reading surface, one terracotta accent used sparingly.

### Primary
- **Terracotta** (`oklch(0.55 0.22 25)` / `#b85a2e`): The single accent. Used for interactive elements (primary CTAs, active nav states, section markers), inline emphasis, and hover states on key links. Never used decoratively. Its rarity on the surface is what makes it land.
- **Terracotta Hover** (`oklch(0.48 0.22 25)` / `#a04e27`): Pressed and hover state for interactive elements. Slightly darker, same hue.

### Neutral
- **Ground** (`oklch(0.10 0.018 40)` / `#1a1410`): The base background. Warm tint prevents it from reading as generic dark mode. Not black; brown-black.
- **Ground Raised** (`oklch(0.13 0.018 40)` / `#211b14`): Slightly lighter surface for interactive regions and section alternates. Tonal depth without shadows.
- **Ground Border** (`oklch(0.17 0.015 40)` / `#2e2519`): Hairline dividers and structural separators. Warm, nearly invisible.
- **Foreground** (`oklch(0.94 0.01 60)` / `#f0ece4`): Primary text and headings. Warm white, never pure.
- **Foreground Muted** (`oklch(0.62 0.015 55)` / `#9a9086`): Secondary text, metadata, labels. Readable but clearly secondary.
- **Foreground Dim** (`oklch(0.38 0.01 50)` / `#5a5248`): Placeholders, disabled states, decorative separators.
- **Accent Tint** (`oklch(0.15 0.03 25)` / `#2a1a10`): Terracotta-tinted surface for hover backgrounds on large interactive regions. Subtle warmth, not a glow.
- **Accent Muted** (`oklch(0.46 0.18 25)` / `#8c4422`): For accent elements that need less intensity (secondary labels, borders on accent-adjacent components).

### Named Rules
**The One Fire Rule.** Terracotta appears on 10% or fewer pixels of any given screen. Its scarcity is the design. If terracotta is everywhere, it becomes background. If terracotta is rare, it becomes signal.

**The No-Teal Rule.** This system contains zero teal, cyan, or blue-green. Every warm-dark portfolio that isn't this one uses those colors. The warm brown-black ground and terracotta accent are the explicit opposition.

**The Warm Ground Rule.** The background is never a neutral grey or blue-grey. `oklch(0.10 0.018 40)` has a brown hue angle (40) that reads as warm without reading as brown. Replacing it with a neutral or cool dark is prohibited.

## 3. Typography: Satoshi, Committed

**Display Font:** Satoshi Variable (with system-ui, sans-serif fallback)
**Body Font:** Satoshi Variable (same family, 400 weight)
**Label/Mono Font:** Satoshi Variable 500, tracked wide (0.1em)

**Character:** One family making two completely different statements through weight and size alone. At 800 weight, Satoshi at display sizes (-0.04em tracking) reads as confident and dense. At 400 weight, body size, it opens into legibility. The contrast between these two states is the entire typographic system.

### Hierarchy
- **Display** (800, `clamp(3.5rem, 9vw, 7rem)`, line-height 0.92, -0.04em): Reserved for the name / hero headline only. One use. Its scale overwhelms the screen in a controlled way.
- **Headline** (700, `clamp(2rem, 4vw, 3.5rem)`, line-height 1.05, -0.03em): Section titles. "Experience & Education," "Projects that ship." Four or fewer words. Left-aligned.
- **Title** (600, `clamp(1.125rem, 2vw, 1.375rem)`, line-height 1.3, -0.015em): Project names, role titles, institution names. Within sections.
- **Body** (400, 1rem, line-height 1.65, 0em): All running text. Max line length 68ch. Never centered.
- **Label** (500, 0.6875rem, line-height 1.2, 0.1em, UPPERCASE): Metadata: dates, technology tags, section eyebrows. Wide-tracked uppercase reads as deliberate; the small size keeps it from shouting.

### Named Rules
**The Two-Weight Rule.** The system contains two weights in use: 800 (display, headline) and 400 (body). Titles use 600. No 300, no 900, no italic. Weight contrast creates hierarchy without requiring multiple families.

**The No-Gradient-Text Rule.** Text is one solid color, always. No `background-clip: text` with gradient backgrounds. Emphasis is weight, not color shimmer.

**The Left-Align Rule.** Body text, headings, labels: all left-aligned. Center alignment is permitted only for single-item display elements (the hero name block). Centered body text reads as landing-page template.

## 4. Elevation

This system has no elevation. There are no shadows.

Depth is created entirely through typographic hierarchy and tonal surface layering. The ground surface (`oklch(0.10 0.018 40)`) and the raised surface (`oklch(0.13 0.018 40)`) differ by 0.03 lightness: perceptible on close inspection, invisible at a glance. That subtlety is intentional. Surfaces relate through content grouping and whitespace, not through floating or casting shadows.

Interactive elements (buttons, links) communicate state through color change (foreground to terracotta, background to accent-tint) and opacity shift. Never through `box-shadow`.

### Named Rules
**The No-Shadow Rule.** `box-shadow` is prohibited on all components. `filter: drop-shadow` is prohibited. The `--shadow-glow` pattern from the previous design is explicitly rejected. If an element needs to feel elevated, increase its visual weight through type or color, not by making it float.

## 5. Components

### Buttons
Type does not decorate buttons; buttons contain type. Shape is minimal.

- **Shape:** Square corners (`border-radius: 0`) on primary CTAs. Signals precision, not template friendliness. Optional `4px` radius on ghost variants for breathing room.
- **Primary:** Terracotta background (`#b85a2e`), warm-white text (`#f0ece4`). Padding `12px 28px`. Label style (uppercase, 0.1em tracking, 500 weight, 0.75rem).
- **Hover:** Darken background to `#a04e27`. No scale transform, no shadow, no glow. The color change is the response.
- **Ghost:** Transparent background, `1px solid #2e2519` border, warm-white text. Hover: background shifts to `#211b14`, border to `#5a5248`.
- **Disabled:** Foreground-dim text (`#5a5248`), no border, no background. Opacity without the `opacity` property.

### Chips / Tech Tags
- **Style:** Transparent background, `1px solid #2e2519` hairline border, foreground-muted text (`#9a9086`). Zero border-radius. Label size (0.6875rem, 500 weight, uppercase, 0.1em tracking). Padding `3px 8px`.
- **Hover (on links only):** Border shifts to accent-muted (`#8c4422`), text to foreground.

### Navigation
- **Style:** Left-aligned header, not centered. Logo/name on left, nav links right. No sticky glass background. On scroll: a single `1px solid #2e2519` bottom border appears. No blur, no opacity fade.
- **Links:** Foreground-muted at rest. Foreground on hover. Terracotta on active/current section. No underline by default; underline on focus-visible only (accessibility).
- **Mobile:** Hamburger toggle revealing full-screen nav. Not a bottom sheet, not a side drawer. Full-screen, type-forward.
- **Typography:** Label style. 500 weight, 0.75rem, 0.1em tracking, uppercase.

### Project Entries
Not cards. Projects are presented as list entries or editorial rows: title, stack tags, description, and a link arrow on the right. No icon badges, no rounded containers, no gradient backgrounds. A thin `1px` border (`#2e2519`) separates entries horizontally. Hover: row background shifts to `#211b14`.

### Section Eyebrows
Short uppercase label above section headline. Label style. Terracotta color. One use per section. Not repeated on every sub-item (that is the "repeated tiny uppercase tracked label" AI pattern from brand.md).

### Contact Links
Inline: icon (16px) + text, no wrapping card. Hover underlines the text in terracotta. Stacked vertically on the contact section, left-aligned.

## 6. Do's and Don'ts

### Do:
- **Do** use Satoshi 800 for display/headlines and 400 for body. Those are the only two weights in headlines and body.
- **Do** left-align all text and layout composition. The hero name block is the only center-aligned element.
- **Do** use terracotta (`#b85a2e`) only on interactive elements, active states, and section eyebrows. Keep it to 10% or less of any screen.
- **Do** cap body line length at 68ch. Lines wider than that lose reading rhythm.
- **Do** vary spacing between sections. The gap between hero and about, about and experience, experience and projects should differ based on content weight, not a fixed module.
- **Do** use label style (uppercase, 0.1em tracking, 0.6875rem, 500 weight) for technology tags, dates, and section eyebrows. This is a named, reusable pattern.
- **Do** use `prefers-reduced-motion` to disable scroll animations and entrance choreography.
- **Do** use semantic HTML: `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`. Ahmad is an engineer; the markup should signal that.

### Don't:
- **Don't** use `background-clip: text` with a gradient on any text element. Ever. This is a hard ban from PRODUCT.md's anti-reference list: "gradient text."
- **Don't** use `backdrop-filter: blur()` on any surface. The frosted-glass card is the clearest signal of AI template output. Banned.
- **Don't** use `box-shadow` with a colored glow (e.g. `0 0 60px oklch(0.78 0.16 175 / 40%)`). The `--shadow-glow` pattern from the previous design is explicitly what we're leaving behind.
- **Don't** use teal, cyan, or blue-green as an accent. The previous design's `oklch(0.78 0.16 175)` primary is the anti-reference color for this system.
- **Don't** use rounded corners (`border-radius > 6px`) on containers, project entries, or cards. Large border-radius (`rounded-3xl`, `rounded-2xl`) is the single most recognizable shadcn-template signal.
- **Don't** use the `backdrop-blur` + `bg-card/50` + `border-border` frosted-card combination. This pattern appears 12+ times in the previous codebase and is the entire thing being replaced.
- **Don't** animate with bounce or elastic easing. Ease-out-quart or ease-out-expo only.
- **Don't** use identical card grids: same-sized containers with icon + heading + text, repeated. The Skills section's four `rounded-2xl` identical cards are the exact failure this rule prevents.
- **Don't** use the "available for opportunities" badge with a pulsing green dot. This pattern appears on approximately 70% of AI-generated dev portfolios. Cut it.
- **Don't** use a 3D WebGL blob/icosahedron as the hero background. This is motion-as-substitute-for-substance: the previous design's `Scene3D` component.
- **Don't** center body copy or description text in any section. "Open to opportunities & collaborations" centered in the contact hero is the template move.
- **Don't** use `Sparkles`, `ArrowDown` bounce animations, or scroll-prompt choreography as decorative elements. These are AI-generated portfolio fingerprints.
