# Tracing Generated CSS Back to Source in WebStorm - JetBrains Internship 2026
*Modern CSS Build & Transformation Demo*

This project is a small frontend application built with **TypeScript**, **Vite**, and **Tailwind CSS**. It serves as a technical demonstration of how modern build tools transform developer-authored CSS into browser-optimized code while maintaining debuggability via **Source Maps**.

---

## Setup and Run Instructions
1.  **Install Dependencies:**
    Ensure you have [Node.js](https://nodejs.org/) installed, then run:
    ```bash
    npm install
    ```

2.  **Start Development Server:**
    Runs the project with Hot Module Replacement (HMR).
    ```bash
    npm run dev
    ```

3.  **Build for Production:**
    Transpiles TypeScript and processes CSS for the final build.
    ```bash
    npm run build
    ```

4.  **Preview Production Build:**
    Starts a local server to view the contents of the `/dist` folder.
    ```bash
    npm run preview
    ```

---

##  The CSS Transformation Pipeline

The CSS authored in `src/styles/main.css` is not "native" CSS; it is a hybrid of Tailwind directives and PostCSS nesting. Before it reaches the browser, it undergoes a transformation process:

1.  **Scanning:** Tailwind scans the project's HTML and TypeScript files for utility classes.
2.  **Expansion & Injection:** PostCSS replaces `@tailwind` directives with Preflight styles and only the specific utility classes used in the project.
3.  **Macro Resolution:** Tailwind directives like `@apply` and `theme()` are resolved. For instance, `@apply p-10` is replaced with the actual property `padding: 2.5rem;`.
4.  **Nesting Flattening:** Nested blocks using the `&` selector (like `&:hover`) are "unrolled" into separate, standard CSS rules.
5.  **Cleanup and optimization:** During the production build, Vite removes whitespace and comments to minimize file size.

---

## Locating Generated CSS and Source Maps

After running `npm run build`, you can find the output in the **`/dist`** directory.

* **Generated CSS:** `dist/assets/index-[hash].css`
    * This is the final, transformed, and minified file.
* **Source Maps:** `dist/assets/index-[hash].css.map`
    * This JSON file maps the generated code back to the original source.
---

## Task #2 
*Can be found in INVESTIGATION.md*