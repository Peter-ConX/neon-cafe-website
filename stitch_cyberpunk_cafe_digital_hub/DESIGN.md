---
name: Cyber-Atmospheric Design System
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#849495'
  outline-variant: '#3a494b'
  surface-tint: '#00dbe7'
  primary: '#e1fdff'
  on-primary: '#00363a'
  primary-container: '#00f2ff'
  on-primary-container: '#006a71'
  inverse-primary: '#00696f'
  secondary: '#ebb2ff'
  on-secondary: '#520072'
  secondary-container: '#b600f8'
  on-secondary-container: '#fff6fc'
  tertiary: '#faf6f6'
  on-tertiary: '#313030'
  tertiary-container: '#dddada'
  on-tertiary-container: '#605f5f'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#74f5ff'
  primary-fixed-dim: '#00dbe7'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#f8d8ff'
  secondary-fixed-dim: '#ebb2ff'
  on-secondary-fixed: '#320047'
  on-secondary-fixed-variant: '#74009f'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474746'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  max-width: 1440px
---

## Brand & Style
This design system captures the high-contrast, immersive aesthetic of a futuristic metropolis. It blends **Sleek Minimalism** with **Glassmorphism**, evoking the feeling of a premium neon-lit sanctuary amidst a rain-slicked urban landscape. The experience is designed to feel tech-forward yet intimate, using translucency and light-refraction to create depth.

**Target Audience:** Tech-savvy urbanites, digital nomads, and enthusiasts of high-fidelity futuristic aesthetics.
**Emotional Response:** Focused, electrified, sophisticated, and deeply immersive.

## Colors
The palette is built on a foundation of "Void Black" to ensure maximum contrast for neon accents. 

- **Base:** `#0D0D0D` (Charcoal) serves as the primary canvas.
- **Primary:** `#00F2FF` (Electric Blue) is used for critical interactive states and data visualization.
- **Secondary:** `#BC13FE` (Neon Purple) provides atmospheric depth and secondary highlights.
- **Glass Surfaces:** Semi-transparent variants of the base color with `backdrop-filter: blur(20px)` and white/blue opacity-based strokes.
- **Functional States:** Success uses a vibrant emerald, while errors use a high-saturation crimson to cut through the neon glow.

## Typography
The system employs a dual-font strategy to balance readability with a "data-rich" feel.

- **Headlines:** Sora provides a modern, geometric feel that anchors the UI. Large titles should use tight tracking and heavy weights.
- **Body:** Inter ensures high legibility for menus, descriptions, and functional text.
- **Data & Accents:** JetBrains Mono is used for labels, timestamps, and metadata to reinforce the tech-forward, "terminal" aesthetic.
- **Treatment:** Display text often features a subtle `text-shadow` in Primary or Secondary colors to simulate a neon glow.

## Layout & Spacing
The layout follows a **Fluid Grid** model with generous margins to create a premium, spacious feel.

- **Structure:** A 12-column grid for desktop, transitioning to 4 columns on mobile.
- **Rhythm:** An 8px linear scale handles most spacing, while a 4px scale is used for tight component internals.
- **Density:** High whitespace around primary actions to let the glassmorphic backgrounds breathe.
- **Adaptation:** On mobile, glass cards transition to full-width containers to maximize screen real estate, while maintaining consistent blur effects.

## Elevation & Depth
Depth is not communicated through traditional shadows, but through **Tonal Translucency** and **Light Refraction**.

- **Z-Index 1 (Base):** Solid `#0D0D0D`.
- **Z-Index 2 (Cards):** Background: `rgba(13, 13, 13, 0.6)` with `backdrop-filter: blur(24px)`.
- **Z-Index 3 (Overlays):** Background: `rgba(26, 26, 26, 0.8)` with a 1px solid border at 20% opacity of the Primary color.
- **Glow Effects:** Interactive elements emit a "Floor Glow"—a soft, diffused drop shadow using the Primary hex code at 30% opacity, concentrated primarily on the Y-axis.

## Shapes
The shape language is precise and architectural.

- **Base Radius:** `0.25rem` (Soft) is used for buttons and inputs to maintain a disciplined, "machined" look.
- **Large Components:** Cards use `0.5rem` to differentiate from smaller interactive elements.
- **Detailing:** Occasional 45-degree chamfered corners (clipped corners) on decorative elements or headers to evoke classic cyberpunk industrial design.

## Components
- **Buttons:** Primary buttons are solid Electric Blue with black text. Secondary buttons are "Ghost" style with a 1px Neon Purple border and a subtle hover glow.
- **Input Fields:** Dark, semi-transparent backgrounds with a bottom-only 2px border that "lights up" (Primary color) on focus.
- **Chips/Badges:** Monospace text inside small, high-contrast capsules. Used for status indicators (e.g., "ONLINE", "BREWING").
- **Cards:** The hallmark component. Must feature a subtle gradient border (Electric Blue to Neon Purple) at low opacity and heavy backdrop blur.
- **Navigation:** A fixed, top-aligned blur bar with minimal iconography and mono-spaced labels.
- **Progress Bars:** Represented as "Data Streams"—thin lines that use a flickering glow effect when active.