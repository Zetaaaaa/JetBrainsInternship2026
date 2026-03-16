# CSS Mapping Investigation Report

## 1. Selected UI Element: The Glass Card
* **Selector:** `.glass-card`
* **Description:** A complex UI component using Tailwind `@apply` directives, custom CSS variables, and nested PostCSS rules.

## 2. Property Analysis (Step-by-Step)

| Property | Computed Value | Rule in Styles Panel | Generated CSS Location | Traced Source (via Map)                    |
| :--- | :--- | :--- | :--- |:-------------------------------------------|
| **Padding** | `40px` | `.glass-card` | `index-[hash].css:1` | `main.css:11` (`@apply p-10`)              |
| **Border-Color** | `rgb(96, 165, 250)` | `.glass-card:hover` | `index-[hash].css:1` | `main.css:19` (`theme('colors.blue.400')`) |
| **Background** | `rgba(255, 255, 255, 0.05)` | `.glass-card` | `index-[hash].css:1` | `main.css:12`                              |
| **Display** | `block` | `div` (User Agent) | N/A | No source mapping                          |
| **Z-Index** | `-10` | `.glass-card::before` | `index-[hash].css:1` | `main.css:24` (`@apply -z-10`)             |




## 3. Ambiguities and Breakdown Cases

### Case A: The "Abstraction Gap" (Utility Macros)
When using `@apply p-10`, the **Computed** tab shows `40px` and the **Styles** tab shows `padding: 2.5rem`. The source map points to the line containing `@apply p-10`. The mapping becomes ambiguous because the string `p-10` exists nowhere in the browser's memory; it is a build-time instruction. Tracing the "why" behind the `2.5rem` value requires external knowledge of Tailwind's spacing scale.

### Case B: Variable Definition vs. Usage
For the property `background: var(--accent-gradient)`, the source map correctly identifies the line in `.glass-card` where the variable is *used*. However, it does not automatically link to the `:root` block where the variable is *defined*. This creates an indirect mapping where the developer must perform a second manual search to find the original value source.

### Case C: User-Agent Styles and Resets
Elements like the default `display: block` for a `div` or margins from Tailwind's "Preflight" (CSS Reset) often have no direct mapping to authored code. In the **Styles** panel, these may appear as "user agent stylesheet" or lead to a massive, minified block of reset code that the developer never touched, effectively breaking the 1-to-1 mental model of "I wrote this line, so I see this style."

---