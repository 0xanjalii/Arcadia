---
name: Arcadia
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
  surface-tint: '#00dce6'
  primary: '#e3fdff'
  on-primary: '#00373a'
  primary-container: '#00f3ff'
  on-primary-container: '#006b71'
  inverse-primary: '#00696f'
  secondary: '#fface8'
  on-secondary: '#5e0053'
  secondary-container: '#ff24e4'
  on-secondary-container: '#520049'
  tertiary: '#f1ffc2'
  on-tertiary: '#283500'
  tertiary-container: '#bded00'
  on-tertiary-container: '#526800'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#6ff6ff'
  primary-fixed-dim: '#00dce6'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f53'
  secondary-fixed: '#ffd7f0'
  secondary-fixed-dim: '#fface8'
  on-secondary-fixed: '#3a0033'
  on-secondary-fixed-variant: '#840076'
  tertiary-fixed: '#c3f400'
  tertiary-fixed-dim: '#abd600'
  on-tertiary-fixed: '#161e00'
  on-tertiary-fixed-variant: '#3c4d00'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Space Mono
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Space Mono
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-bold:
    fontFamily: Space Mono
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.2'
  label-sm:
    fontFamily: Space Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.2'
spacing:
  unit: 8px
  gutter: 16px
  margin-mobile: 16px
  margin-desktop: 40px
  border-thick: 4px
  border-heavy: 8px
---

## Brand & Style

This design system is built on a foundation of **Neo-Brutalist Retro Arcade** aesthetics. It is designed to evoke the high-energy, nostalgic atmosphere of 1980s coin-op centers filtered through a modern, high-fidelity digital lens. The brand personality is aggressive, vibrant, and uncompromisingly digital.

The visual language draws from "Cyber-Brutalism," characterized by:
- **Raw Structure:** Heavy borders and visible grids that prioritize function over softness.
- **High Contrast:** Pure black backgrounds paired with intense neon accents to simulate glowing phosphor monitors.
- **Nostalgic Tech:** Intentional use of "lo-fi" elements like scanlines and monospaced fonts to create a technical, hardware-centric user experience.
- **Physical Feedback:** Interactions mimic physical arcade buttons with hard offsets and immediate, non-linear state changes.

## Colors

The palette is strictly high-contrast to ensure maximum legibility and visual punch. 

- **Primary (Electric Cyan):** Used for main actions, active states, and primary navigation links.
- **Secondary (Cyber Magenta):** Reserved for emphasis, warnings, or secondary interactive elements to create a "dual-tone" neon effect.
- **Tertiary (Acid Lime):** Used sparingly for success states, rewards, or highlighting specific data points.
- **Base (Deep Charcoal):** The background (#0A0A0A) provides the "void" necessary for neon colors to pop. 
- **Accents (White):** Used for all structural borders and primary text to maintain a brutalist, blueprint-like feel.

All colors should be applied with zero gradients, except when simulating a "glow" effect through specific component-level box-shadows.

## Typography

The typography strategy leverages geometric and monospaced families to replace traditional pixel fonts while maintaining a technical "machine" aesthetic.

- **Headlines:** Use **Space Grotesk**. Its geometric construction feels modern yet structural. Headlines should almost always be set in uppercase with tight letter spacing to maximize visual weight.
- **Body & Data:** Use **Space Mono**. This provides the "code-terminal" feel essential to the arcade aesthetic. The fixed width ensures that data tables and lists align perfectly, reinforcing the brutalist grid.
- **Styling:** Avoid italics. Use bold weights for emphasis. For a "glitch" or "header" effect, consider using text-shadows in Cyber Magenta or Electric Cyan with 0px blur and a 2px offset.

## Layout & Spacing

This design system uses a **Rigid Grid** philosophy based on an 8px base unit. 

- **Grid System:** A 12-column fixed grid for desktop, collapsing to 4 columns for mobile. 
- **Gutters & Margins:** Gutters are strictly 16px. Content margins are 40px on desktop to allow the heavy borders of cards to "breathe" against the screen edge.
- **Hard Alignment:** Elements should never have soft padding. Spacing between stacked components should follow a 2x (16px) or 4x (32px) rhythm.
- **Responsive Behavior:** On mobile, heavy 8px borders should scale down to 4px to preserve screen real estate, while maintaining the same high-contrast logic.

## Elevation & Depth

In this design system, depth is not conveyed through light and shadow, but through **Hard Offsets** and **Tonal Stacking**.

- **Brutalist Shadows:** Use 100% opaque, non-blurred color blocks. An element's "shadow" is simply a solid rectangle of Electric Cyan or White offset by 4px or 8px to the bottom-right.
- **Tonal Layers:** Since the background is #0A0A0A, "elevated" surfaces are defined by their thick White borders rather than a change in surface color.
- **The "Press" Effect:** Interaction is shown by moving the top layer to the position of the shadow (e.g., `translate(4px, 4px)`) and removing the shadow, simulating a physical button being depressed.
- **Neon Glow:** Hover states may use a high-spread, low-opacity outer glow in the primary color to simulate light emitting from a CRT screen.

## Shapes

The shape language is strictly **Sharp (0px)**. 

- **No Radii:** All buttons, cards, inputs, and containers must have 90-degree corners. This reinforces the brutalist architecture and the pixel-based heritage of arcade games.
- **Geometric Patterns:** Decorative elements should utilize 45-degree chamfers or pixel-staircase patterns rather than curves.
- **Icons:** Use stroke-based icons with square terminals and joins. Icon weights should match the `border-thick` (4px) variable for visual consistency.

## Components

### Buttons
Buttons are the core of the arcade experience.
- **Base Style:** 4px solid white border, #0A0A0A background, Space Mono bold text.
- **Shadow:** A solid 8px offset shadow in Electric Cyan.
- **Active State:** On click, the button translates 8px down/right, and the shadow disappears.

### Cards
- **Structure:** Heavy 8px white borders.
- **Header:** A dedicated top section with a background of Electric Cyan and black text to act as a "Title Bar."
- **Hover:** The border changes from White to Cyber Magenta, accompanied by a subtle scanline overlay pattern.

### Input Fields
- **Base:** 4px white border, black background.
- **Focus:** The border glows (solid shadow) in Acid Lime. The cursor should be a solid, blinking rectangle.

### Chips & Tags
- **Style:** Small, sharp-edged boxes with 2px borders. Use the Tertiary color (Acid Lime) for success/positive tags and Secondary (Magenta) for errors/warnings.

### CRT Overlay
- **Global UI:** A persistent, low-opacity CSS linear-gradient overlay of horizontal lines (scanlines) should be applied to the entire viewport to unify the "Screen" aesthetic.