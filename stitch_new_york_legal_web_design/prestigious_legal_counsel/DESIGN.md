---
name: Prestigious Legal Counsel
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#44474d'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#75777e'
  outline-variant: '#c5c6cd'
  surface-tint: '#515f78'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#0d1c32'
  on-primary-container: '#76849f'
  inverse-primary: '#b9c7e4'
  secondary: '#775a19'
  on-secondary: '#ffffff'
  secondary-container: '#fed488'
  on-secondary-container: '#785a1a'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#111c2c'
  on-tertiary-container: '#798499'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#b9c7e4'
  on-primary-fixed: '#0d1c32'
  on-primary-fixed-variant: '#39475f'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#d8e3fa'
  tertiary-fixed-dim: '#bcc7dd'
  on-tertiary-fixed: '#111c2c'
  on-tertiary-fixed-variant: '#3c475a'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  display-lg:
    fontFamily: EB Garamond
    fontSize: 64px
    fontWeight: '500'
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: EB Garamond
    fontSize: 48px
    fontWeight: '500'
    lineHeight: 56px
  headline-lg-mobile:
    fontFamily: EB Garamond
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
  headline-md:
    fontFamily: EB Garamond
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
  headline-sm:
    fontFamily: EB Garamond
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.1em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 32px
  margin-desktop: 64px
  margin-mobile: 20px
  section-padding: 120px
---

## Brand & Style
The brand personality of the design system is anchored in authority, heritage, and modern sophistication. It targets high-net-worth individuals and corporate entities who require a sense of unwavering stability and intellectual rigor. 

The visual style is **Corporate / Modern** with strong **Editorial** influences. It utilizes high-contrast layouts, expansive whitespace, and a disciplined grid to evoke the feeling of a prestigious Manhattan office. The aesthetic avoids trendy gimmicks in favor of timeless elegance, ensuring that every interaction feels deliberate, secure, and professional.

## Colors
The color palette is designed to project power and trust. 

- **Primary (Deep Navy):** Used for primary navigation, headings, and core brand elements to establish an authoritative foundation.
- **Secondary (Refined Gold):** Employed sparingly as a "prestige" accent for call-to-actions, active states, and decorative elements to signal high-end quality.
- **Tertiary (Slate Gray):** Used for secondary text, metadata, and supporting icons to provide a modern, balanced contrast to the navy.
- **Neutral:** A crisp white background is the default to maintain clarity, supplemented by very light gray tints for section background shifts.

## Typography
The typography strategy pairings create a dialogue between tradition and modernity. 

**EB Garamond** is the primary choice for headings and display text. Its classical proportions and sharp serifs convey an established history and intellectual depth. **Inter** serves as the functional counterpart, providing maximum legibility for long-form legal text, navigation, and data. 

To maintain the sophisticated tone, we use generous line heights and subtle negative letter spacing on larger headlines. Labels and small navigation items should utilize uppercase styling with increased letter spacing to create a sense of organized precision.

## Layout & Spacing
This design system utilizes a **Fixed Grid** model for desktop to ensure the content remains framed and composed like a luxury publication. 

- **Desktop:** A 12-column grid with a 1200px maximum width. Large 120px vertical padding between sections creates the "Generous Whitespace" required for an elite feel.
- **Mobile:** A fluid 4-column grid with 20px side margins. 
- **Rhythm:** All spacing (padding, margins, gaps) must be multiples of 8px. This creates a predictable and rhythmic vertical flow that reinforces the brand's organized nature. 

Layouts should favor asymmetrical balance—utilizing wide margins on one side of the text to draw focus and allow high-end architectural photography to breathe.

## Elevation & Depth
In this design system, depth is communicated through **Ambient Shadows** and **Tonal Layers**. We avoid heavy, artificial dropshadows.

- **Surface Levels:** The primary background is white. Secondary surfaces (like cards or sidebars) use a subtle off-white or light slate tint.
- **Shadows:** We use high-diffusion, low-opacity shadows (e.g., Blur: 24px, Y: 8px, Color: Navy @ 4% opacity). This creates a "lifted" effect that feels airy and premium.
- **Interactions:** Hover states on interactive cards should subtly deepen the shadow and shift the border color to Gold, rather than moving the element's position.

## Shapes
To maintain an authoritative and stable appearance, this design system uses **Soft (0.25rem)** roundedness. 

While perfectly sharp corners (0px) can feel overly aggressive, the 4px radius (Soft) provides a touch of modern refinement without sacrificing the disciplined, structured look of a professional law firm. This radius applies to buttons, input fields, and containers. Larger elements like featured imagery should remain perfectly sharp (0px) to mimic the lines of New York architecture.

## Components
- **Buttons:** Primary buttons are solid Deep Navy with white text. Secondary buttons use a Slate Gray outline. The "Prestige" button variant is a text-link style using Gold with an elongated horizontal arrow and no border.
- **Inputs:** Use a "Minimalist Professional" style—no background fill, just a 1px Slate Gray bottom border that transitions to Navy/Gold on focus.
- **Cards:** Cards should have a 1px border in a very light gray or white background with a subtle ambient shadow. No heavy padding inside cards; keep content centered and focused.
- **Chips/Labels:** Used for practice areas or legal tags. These should be Slate Gray text on a very light gray background, using the `label-md` type spec.
- **Photography:** All imagery must be high-contrast, professional architectural or environmental shots. Portraits should be shot with a shallow depth of field and consistent professional lighting. Avoid generic stock photography; favor imagery that feels specific to New York and high-level legal practice.