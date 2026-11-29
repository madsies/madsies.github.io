
<b>Link To Figma Prototype [Here](https://www.figma.com/proto/S7kUS2Rpgldsf3NB3huiqC/Untitled?timeline=keyframe&node-id=11-119&p=f&t=Ty9JkB9W2BKiZTfs-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1)</b>

## Some images for the prototype, the link is a much better viewing experience, with mobile on the 2nd page

#### Initial Load
![](PrototypeScreenshots/1.png)

#### Bento-Box Modules
![](PrototypeScreenshots/2.png)

#### Why sums Stacked Section
![](PrototypeScreenshots/3.png)


## Key Design Notes:

- Main high-contrast colour: #1ab394 - Same as original site, key to brand identity
- Main White Colours: #f1f1f1, #ffffff - Neutral and pure white
- Main Black Colours: '#121212', '#1e1e1e' - Black variants for cards and base 
- Pastel Colours, to fit with Neo Brutalism Theme: '#8CE99A',  '#FFE066',  '#D0BFFF', '#FFC078', '#A5D8FF','#FCC2D7'

# SUMS Website Redesign - Design Concept & Rationale

## 1. Visual Direction: Why Neo-Brutalism Fits SUMS
* **Bridging Institutional Trust & Student Culture:** Students’ Unions sit at a unique intersection. They are multi-million-pound charities and democratic institutions, yet their core audience is energetic and youth led. Neo-Brutalism pairs **structured, high-contrast containers** (Reliable and clear) with **bold typography, pastel color presets, and clear sections** (reflecting student society culture).

* **High-Contrast Data Clarity:** Solid `2px` borders, hard offset shadows, and distinct pastel cards (`Mint`, `Butter`, `Lavender`, `Peach`, `Sky`, `Rose`) separate complex operational stats from narrative copy, making important data scannable on first load.


---

## 2. Structural Changes & Relocation Rationale
* **Elevated Partner Banner (Moved Up from lower page):** Relocated the university and Students’ Union showcase into a full-width scrolling marquee directly beneath the hero section. Placing social proof immediately on first load establishes credibility before visitors dive into technical features, Showing that the service is trusted by other unions.

* **Live Metrics:** Opened by a bold tagline *"By Students' Unions, For Students' Unions"* mission badge with immediate proof points (`20+ Student Unions`, and a rela union quote) so decision-makers see scale and trust right away.

* **Bento Grid Modules:** Grouped core services  into a modular Bento layout. This mirrors how SUMS unifies disconnected campus tools under one system while letting different union roles (officers vs. finance/operations staff) spot relevant tools immediately.

* **Speech-Bubble Union Voices:** Styled testimonials as squared-off, alternating speech bubbles to give student and staff feedback a conversational, community-driven feel rather than a static corporate quote block.

* **Sticky Navigation with Direct Section Anchors:** Simplified the top bar to jump straight to *Modules*, *Why SUMS*, and *Testimonials*, reducing friction for busy union staff looking for specific platform capabilities.

---

## 3. Accessibility & Responsive Engineering
* **Light & Dark Modes:** Built custom design tokens in Material-UI where dark mode uses deeper, accessible tinted surfaces rather than harsh neon-on-black, ensuring `contrastText` remains readable across every pastel preset.
* **Fluid Responsive Typography:** Implemented CSS `clamp()` scaling across all typography variants (`h1` through `caption`) so bold display headings scale smoothly from desktop monitors down to mobile viewports without overflowing or breaking layout hierarchy.
* **Tactile & Keyboard-Friendly Interactions:** Interactive elements (`NeoButton`, `InfoBox`, and the hover-pausing partner marquee) provide clear visual state feedback (`transform: translate` with shadow shifts) to support intuitive navigation across desktop and touch devices.