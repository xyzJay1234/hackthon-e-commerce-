# Design System Specification: Kinetic Noir

## 1. Overview & Creative North Star

### Creative North Star: Kinetic Noir
This design system is built to evoke the sensation of a high-performance luxury vehicle moving through a rain-slicked city at night. We are moving away from the "flat web" and toward a **Cinematic Editorial** experience. The system rejects the rigidity of standard grids in favor of intentional asymmetry, overlapping elements, and high-contrast typography that feels like a premium digital magazine.

The goal is to balance the surgical precision of Apple with the aggressive innovation of Tesla. We achieve this through:
*   **Atmospheric Depth:** Using light and shadow to define space rather than lines.
*   **Intentional Friction:** Using massive scale shifts in typography to force the eye to move purposefully across the screen.
*   **The Spotlight Effect:** Using our signature red and subtle glows to guide the user toward high-value interactions.

---

## 2. Colors

The palette is anchored in deep, obsidian blacks and charcoal grays, punctuated by a "Cinematic Red" that pulses with energy.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning or containment. 
Boundaries must be defined solely through background color shifts. For example, a `surface_container_low` section sitting on a `surface` background creates a natural edge. If a section needs to feel "elevated," use a lighter surface tier, not a stroke.

### Surface Hierarchy & Nesting
Treat the UI as a physical environment. Use the container tiers to create "nested" depth:
*   **Base:** `surface` (#131313) is your canvas.
*   **Lowest Importance:** `surface_container_lowest` (#0e0e0e) for recessed areas like footer depths or inactive sidebars.
*   **Highest Importance:** `surface_container_highest` (#353534) for floating cards or active modals.

### The "Glass & Gradient" Rule
To achieve a signature look, utilize Glassmorphism for floating elements. 
*   **Technique:** Use `surface_variant` at 60% opacity with a `backdrop-filter: blur(20px)`. 
*   **Signature Textures:** For primary CTAs, do not use flat colors. Use a linear gradient from `primary_container` (#e30613) to `inverse_primary` (#c0000c) at a 45-degree angle. This provides the "visual soul" found in high-end automotive paint.

---

## 3. Typography

The system utilizes **Inter** across all scales, relying on extreme contrast to establish authority.

| Role | Size | Weight | Intent |
| :--- | :--- | :--- | :--- |
| **display-lg** | 3.5rem | Bold | Hero statements; should often be kerned tight (-2%). |
| **headline-lg** | 2.0rem | Medium | Editorial section headers; use with ample whitespace. |
| **title-md** | 1.125rem | Semi-bold | High-level navigation or card titles. |
| **body-lg** | 1.0rem | Regular | Primary narrative text; generous line-height (1.6). |
| **label-sm** | 0.6875rem | Bold | Uppercase for metadata or technical specs. |

**Editorial Strategy:** Pair `display-lg` with `label-sm` in close proximity. The massive jump in scale creates a "technical manual" aesthetic that feels high-tech and sophisticated.

---

## 4. Elevation & Depth

### The Layering Principle
Avoid "drop shadows" that look like shadows. Instead, stack surface tiers. Place a `surface_container_low` card on top of a `surface` background to create a soft, natural lift.

### Ambient Shadows
When a floating effect (like a modal) is required, shadows must be:
*   **Extra-diffused:** Blur values between 40px–80px.
*   **Low-opacity:** 4% to 8% opacity.
*   **Tinted:** Use a shadow color derived from `on_surface` (a very faint gray) rather than pure black to mimic natural ambient light.

### The "Ghost Border" Fallback
If a border is absolutely required for accessibility (e.g., input fields), use the **Ghost Border**:
*   Token: `outline_variant` at 15% opacity.
*   **Prohibition:** Never use 100% opaque, high-contrast borders.

---

## 5. Components

### Buttons: The "Ignition" Style
*   **Primary:** Gradient of `primary_container` to `inverse_primary`. Roundedness: `md` (0.375rem). Add a subtle 8px outer glow using the `primary` color at 20% opacity.
*   **Secondary:** Glassmorphic. `surface_variant` (40% opacity) with a backdrop blur. 
*   **Tertiary:** Text-only in `on_surface`, using `label-md` bold for a "technical" look.

### Cards & Lists: The "No-Divider" Mandate
*   **Cards:** Forbid the use of divider lines. Separate content using `body-sm` for labels and `title-lg` for data points.
*   **Spacing:** Use "Breathing Room." Every card should have a minimum of `2rem` (32px) internal padding.
*   **Lists:** Separate items using a subtle shift from `surface_container` to `surface_container_high` on hover.

### Input Fields: Minimalist Technical
*   **Style:** No background fill. Only a bottom border (the "Ghost Border" at 20% opacity).
*   **Focus State:** The bottom border transitions to `primary` (#ffb4aa) with a soft 4px glow underneath the line.

### Signature Component: The "Spotlight" Hero
*   A background element using a radial gradient: `surface_bright` at 10% opacity in the center, fading to `surface` at the edges. This mimics a car headlight hitting a dark surface and should be placed behind key typography.

---

## 6. Do's and Don'ts

### Do:
*   **Embrace Asymmetry:** Place a `display-lg` header on the left and a small `body-md` paragraph on the far right. Use the whitespace as a design element.
*   **Use Glow for Feedback:** Interactive elements should "hum" with light. A subtle `primary` glow on hover indicates high-tech responsiveness.
*   **Nesting Surfaces:** Use `surface_container_lowest` for the main background and `surface_container` for content blocks to create deep "wells" of content.

### Don't:
*   **Don't use 1px lines:** If you feel the need to draw a line, use a spacing gap or a tonal shift instead.
*   **Don't crowd the edges:** Luxury is defined by wasted space. If a layout feels "efficient," it is likely not premium enough.
*   **Don't use pure white:** Use `on_surface` (#e5e2e1) for text. Pure white (#ffffff) is too harsh against the deep black and breaks the "cinematic" mood.
*   **Don't use standard shadows:** If the shadow looks like a "fuzzy gray box," it is wrong. It must feel like light is bending around the object.