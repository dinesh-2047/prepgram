export const QUESTIONS = [
  {
    id: "html-css-medium-001",
    number: 1,
    topic: "ARIA & Accessibility",
    question: "What is the 'First Rule of ARIA' and why does it matter in real projects?",
    answer: "The WAI-ARIA First Rule states: if you can use a native HTML element or attribute with the semantics and behavior you require already built in, use it instead of repurposing an element and adding an ARIA role. Native elements like `<button>`, `<select>`, and `<input>` automatically provide keyboard navigation, focus handling, and browser accessibility mappings without fragile custom JavaScript.",
    keyTakeaway: "No ARIA is better than bad ARIA—always prefer native semantic HTML before reaching for `role` attributes."
  },
  {
    id: "html-css-medium-002",
    number: 2,
    topic: "ARIA & Accessibility",
    question: "How do `aria-label`, `aria-labelledby`, and native `<label>` compare in accessible name calculation?",
    answer: "An element's accessible name resolves by precedence: `aria-labelledby` (highest—overrides everything, referencing one or more visible IDs), then `aria-label` (invisible string override), then native `<label>` or inner text, then `title`/`placeholder` (lowest). Never put `aria-label` on a non-interactive `<div>` or `<span>` without a semantic role.",
    code: `<h2 id="billing-heading">Billing Address</h2>
<section aria-labelledby="billing-heading">
  <button type="button" aria-label="Close billing dialog">&times;</button>
</section>`,
    language: "html",
    keyTakeaway: "`aria-labelledby` wins over `aria-label` and reuses visible on-screen text as the accessible name."
  },
  {
    id: "html-css-medium-003",
    number: 3,
    topic: "ARIA & Accessibility",
    question: "What is the difference between `aria-labelledby` and `aria-describedby`?",
    answer: "`aria-labelledby` provides the primary accessible *name* of an element (read first by screen readers, e.g., 'Password'). `aria-describedby` provides supplemental *descriptive text* (read after a pause, e.g., 'Must be at least 12 characters with one symbol') so hint or error text stays linked to the input.",
    code: `<label for="pwd">Password</label>
<input id="pwd" type="password" aria-describedby="pwd-hint pwd-err" aria-invalid="true" />
<p id="pwd-hint">At least 12 characters.</p>
<p id="pwd-err">Password is too short.</p>`,
    language: "html",
    keyTakeaway: "`aria-labelledby` names *what* the control is; `aria-describedby` supplies extra instructions or validation errors."
  },
  {
    id: "html-css-medium-004",
    number: 4,
    topic: "ARIA & Accessibility",
    question: "Compare `aria-hidden=\"true\"`, the HTML `inert` attribute, and the `hidden` attribute.",
    answer: "`hidden` hides an element visually and removes it from both layout and the accessibility tree (unless overridden by CSS `display`). `aria-hidden=\"true\"` leaves the element visible on screen while hiding it from screen readers—dangerous if applied to focusable elements. The `inert` attribute leaves content visible if desired, but removes it from screen readers, pointer clicks, text selection, and Tab focus all at once (ideal for background content behind a modal).",
    code: `<main inert>
  <!-- Unclickable, unfocusable, and hidden from AT while modal is open -->
</main>
<div role="dialog" aria-modal="true">...</div>`,
    language: "html",
    keyTakeaway: "Never put `aria-hidden=\"true\"` on a focusable element; use `inert` to disable entire background subtrees safely."
  },
  {
    id: "html-css-medium-005",
    number: 5,
    topic: "ARIA & Accessibility",
    question: "How do `aria-live=\"polite\"` and `aria-live=\"assertive\"` work for dynamic updates?",
    answer: "An ARIA live region instructs screen readers to announce dynamic DOM text insertions without moving focus. `aria-live=\"polite\"` (equivalent to `role=\"status\"`) waits until the user finishes their current speech or typing pause—ideal for toast confirmations or search result counts. `aria-live=\"assertive\"` (equivalent to `role=\"alert\"`) interrupts speech immediately—reserve it strictly for urgent errors or session timeouts.",
    code: `<div role="status" aria-live="polite" class="sr-only">
  3 filters applied, 24 results shown.
</div>`,
    language: "html",
    keyTakeaway: "Mount the live region container empty on initial page load, then inject text into it so screen readers reliably announce changes."
  },
  {
    id: "html-css-medium-006",
    number: 6,
    topic: "ARIA & Accessibility",
    question: "How do `aria-expanded`, `aria-controls`, and `aria-haspopup` communicate interactive widget state?",
    answer: "`aria-expanded=\"true|false\"` sits on the trigger button (not the panel) to announce whether an accordion, dropdown, or menu is open. `aria-controls=\"panel-id\"` links the trigger to the controlled panel ID. `aria-haspopup=\"menu|dialog|listbox\"` tells screen readers that activating the control opens a popup widget rather than triggering an immediate action.",
    code: `<button type="button" aria-expanded="false" aria-controls="user-menu" aria-haspopup="menu">
  Account
</button>
<ul id="user-menu" role="menu" hidden>...</ul>`,
    language: "html",
    keyTakeaway: "Place `aria-expanded` on the toggle `<button>` itself and keep its boolean string synchronized via JavaScript."
  },
  {
    id: "html-css-medium-007",
    number: 7,
    topic: "ARIA & Accessibility",
    question: "Why use `aria-current=\"page\"` or `aria-current=\"step\"` instead of only an `.active` CSS class?",
    answer: "Visual `.active` classes convey the current navigation item or checkout step to sighted users, but screen readers ignore class names. Setting `aria-current=\"page\"` on the active nav link (or `aria-current=\"step\"` on a stepper) announces 'current page' alongside the link text—and you can hook CSS directly onto `[aria-current=\"page\"]`.",
    code: `<nav aria-label="Main">
  <a href="/dashboard" aria-current="page">Dashboard</a>
  <a href="/settings">Settings</a>
</nav>`,
    language: "html",
    keyTakeaway: "Style `[aria-current=\"page\"]` directly in CSS so visual state and screen-reader state share one source of truth."
  },
  {
    id: "html-css-medium-008",
    number: 8,
    topic: "ARIA & Accessibility",
    question: "How does the `.sr-only` (visually hidden) CSS pattern hide text visually while keeping it accessible?",
    answer: "Using `display: none` or `visibility: hidden` hides elements from screen readers too. The `.sr-only` utility clips the element to a `1px × 1px` off-flow box with `clip-path: inset(50%)` and `overflow: hidden` so it occupies zero visual space while remaining readable by assistive technologies.",
    code: `.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}`,
    language: "css",
    keyTakeaway: "Use `.sr-only` when screen readers need extra context (like icon-only button labels or skip links) without altering visual layout."
  },
  {
    id: "html-css-medium-009",
    number: 9,
    topic: "ARIA & Accessibility",
    question: "How do skip links work, and why should multiple `<nav>` landmarks have unique labels?",
    answer: "A skip link is the first focusable `<a href=\"#main-content\">` in `<body>`, visually hidden until `:focus`, allowing keyboard users to bypass repetitive header navigation in one keystroke. When a page contains multiple `<nav>` regions (primary header, breadcrumbs, footer), giving each a distinct `aria-label` lets screen reader users distinguish them in landmark menus.",
    code: `<a class="skip-link" href="#main-content">Skip to main content</a>
<header>
  <nav aria-label="Primary">...</nav>
</header>
<main id="main-content" tabindex="-1">...</main>`,
    language: "html",
    keyTakeaway: "Always include a skip link for keyboard users and label multiple `<nav>` landmarks uniquely."
  },
  {
    id: "html-css-medium-010",
    number: 10,
    topic: "ARIA & Accessibility",
    question: "How do `:focus`, `:focus-visible`, and `:focus-within` differ?",
    answer: "`:focus` matches whenever an element receives focus (via mouse click, touch, or keyboard Tab). `:focus-visible` uses browser heuristics to match primarily when focus should be shown visually—such as keyboard Tab navigation or text inputs—avoiding ugly focus rings on mouse clicks without hurting keyboard accessibility. `:focus-within` matches a parent container whenever any descendant inside it has focus.",
    code: `button:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px;
}
.search-bar:focus-within {
  border-color: #2563eb;
}`,
    language: "css",
    keyTakeaway: "Never write `outline: none` without a `:focus-visible` replacement—keyboard users depend on visible focus indicators."
  },
  {
    id: "html-css-medium-011",
    number: 11,
    topic: "ARIA & Accessibility",
    question: "What is the 'roving tabindex' pattern for composite widgets like tablists or toolbars?",
    answer: "In composite widgets (tabs, toolbars, radio groups), pressing `Tab` should enter the widget once and exit it once, while Arrow keys move focus internally. Roving `tabindex` sets `tabindex=\"0\"` on the single currently active item and `tabindex=\"-1\"` on all other items, updating those attributes and calling `.focus()` as Arrow keys are pressed.",
    keyTakeaway: "Roving `tabindex` prevents keyboard users from having to press Tab 20 times through every button in a toolbar."
  },
  {
    id: "html-css-medium-012",
    number: 12,
    topic: "ARIA & Accessibility",
    question: "What accessibility requirements must a custom modal dialog satisfy?",
    answer: "A modal must: 1) Move focus inside the dialog when opened, 2) Trap Tab/Shift+Tab focus inside the modal (or mark background DOM `inert`), 3) Close on `Escape` and restore focus back to the trigger button that opened it, and 4) Expose `role=\"dialog\"`, `aria-modal=\"true\"`, and an accessible label via `aria-labelledby`. Native `<dialog>.showModal()` handles steps 1, 2, and 3 automatically.",
    keyTakeaway: "Restoring focus to the trigger element on modal close is just as critical as trapping focus while open."
  },
  {
    id: "html-css-medium-013",
    number: 13,
    topic: "ARIA & Accessibility",
    question: "What are the WCAG 2.1 AA minimum color contrast ratios for text and UI components?",
    answer: "WCAG 2.1 Level AA requires at least `4.5:1` contrast between normal body text and its background, `3:1` for large text (`>= 18pt` / `24px` regular, or `>= 14pt` / `18.66px` bold), and `3:1` for non-text UI components (input borders, toggle states, focus rings, meaningful icons). Level AAA raises text requirements to `7:1` and `4.5:1`.",
    keyTakeaway: "Verify `4.5:1` for normal text and `3:1` for large text, icons, and input borders/focus outlines."
  },
  {
    id: "html-css-medium-014",
    number: 14,
    topic: "ARIA & Accessibility",
    question: "How should you respect `prefers-reduced-motion` in CSS?",
    answer: "Users with vestibular disorders can experience nausea or dizziness from parallax scrolling, zooming, or continuous animations. Query `@media (prefers-reduced-motion: reduce)` to disable or replace spatial motion with instant transitions or subtle opacity fades.",
    code: `@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}`,
    language: "css",
    keyTakeaway: "Always pair motion-heavy CSS animations with a `@media (prefers-reduced-motion: reduce)` fallback."
  },
  {
    id: "html-css-medium-015",
    number: 15,
    topic: "ARIA & Accessibility",
    question: "How do you implement automatic dark mode using `prefers-color-scheme` and CSS variables?",
    answer: "Define semantic design tokens (`--bg-surface`, `--text-primary`) on `:root` for the light default, then override only those custom property values inside `@media (prefers-color-scheme: dark)`. Components reference the tokens, avoiding duplicate component-level CSS.",
    code: `:root {
  color-scheme: light dark;
  --bg: #ffffff;
  --fg: #0f172a;
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0f172a;
    --fg: #f8fafc;
  }
}
body { background: var(--bg); color: var(--fg); }`,
    language: "css",
    keyTakeaway: "Override CSS custom properties once inside `@media (prefers-color-scheme: dark)` instead of duplicating component selectors."
  },
  {
    id: "html-css-medium-016",
    number: 16,
    topic: "ARIA & Accessibility",
    question: "How do you make inline form validation errors accessible to screen readers?",
    answer: "Set `aria-invalid=\"true\"` on the invalid input, link the error message `<p id=\"...\">` via `aria-describedby`, avoid relying solely on a red border (use an icon/text label too), and announce dynamic error summaries via `role=\"alert\"` or `aria-live=\"polite\"`—or move focus to the first invalid field on submit.",
    keyTakeaway: "Never indicate form errors by color alone; combine `aria-invalid`, `aria-describedby`, and clear text."
  },
  {
    id: "html-css-medium-017",
    number: 17,
    topic: "ARIA & Accessibility",
    question: "What ARIA roles and attributes structure an accessible Tab interface?",
    answer: "The container holding tabs uses `role=\"tablist\"`. Each tab button uses `role=\"tab\"`, `aria-selected=\"true|false\"`, and `aria-controls=\"panel-id\"`. Each content panel uses `role=\"tabpanel\"` and `aria-labelledby=\"tab-id\"`, with inactive panels hidden using the `hidden` attribute.",
    code: `<div role="tablist" aria-label="Account Settings">
  <button role="tab" id="tab-1" aria-selected="true" aria-controls="panel-1">Profile</button>
  <button role="tab" id="tab-2" aria-selected="false" aria-controls="panel-2" tabindex="-1">Billing</button>
</div>
<div role="tabpanel" id="panel-1" aria-labelledby="tab-1">...</div>
<div role="tabpanel" id="panel-2" aria-labelledby="tab-2" hidden>...</div>`,
    language: "html",
    keyTakeaway: "Tabs require `tablist`, `tab` (`aria-selected`), and `tabpanel` (`aria-labelledby`) paired with Arrow-key navigation."
  },
  {
    id: "html-css-medium-018",
    number: 18,
    topic: "ARIA & Accessibility",
    question: "When should you use `aria-pressed` vs `aria-checked` vs `aria-selected`?",
    answer: "`aria-pressed` is for toggle buttons (e.g., Bold formatting button or Mute button, keeping `role=\"button\"`). `aria-checked` is for checkboxes, radio buttons, and `role=\"switch\"` controls. `aria-selected` is for selectable items inside composite widgets like `tab`, `option` in a `listbox`, or `gridcell`.",
    keyTakeaway: "Use `aria-pressed` for toggle buttons, `aria-checked` for checkboxes/switches, and `aria-selected` for tabs/listbox options."
  },
  {
    id: "html-css-medium-019",
    number: 19,
    topic: "Responsive Design",
    question: "How does `clamp(min, preferred, max)` enable fluid typography without media queries?",
    answer: "`clamp()` locks a CSS value between a minimum floor and a maximum ceiling while scaling smoothly with a fluid preferred value (typically combining `rem` + `vw`). Including a `rem` component in the middle expression ensures text still scales when a user zooms or changes browser base font size—satisfying WCAG resize rules.",
    code: `h1 {
  font-size: clamp(1.75rem, 1.2rem + 2.5vw, 3.25rem);
}`,
    language: "css",
    keyTakeaway: "Always include a `rem` term inside `clamp()`'s preferred argument (e.g., `1rem + 2vw`) so browser zoom still scales text."
  },
  {
    id: "html-css-medium-020",
    number: 20,
    topic: "Responsive Design",
    question: "How do CSS `min()` and `max()` functions simplify responsive sizing?",
    answer: "`min(a, b)` resolves to whichever value is smaller at runtime; `max(a, b)` resolves to whichever is larger. For example, `width: min(90%, 1100px)` replaces writing both `width: 90%; max-width: 1100px;` in a single declaration.",
    code: `.container {
  width: min(100% - 2rem, 72rem);
  margin-inline: auto;
  padding-block: max(2rem, 5vh);
}`,
    language: "css",
    keyTakeaway: "`width: min(100% - 2rem, 72rem)` gives fluid gutter padding on mobile and a max-width cap on desktop in one line."
  },
  {
    id: "html-css-medium-021",
    number: 21,
    topic: "Responsive Design",
    question: "What syntax rules must you follow when using `calc()` in CSS?",
    answer: "`calc()` lets you combine incompatible units (such as `100% - 48px` or `1rem + 2vw`). Crucially, the `+` and `-` operators *must* have whitespace on both sides (otherwise `-48px` parses as a negative token), whereas `*` and `/` do not strictly require spaces (though spacing is best practice) and division by `0` is invalid.",
    code: `.sidebar-layout {
  width: calc(100% - 280px);
}`,
    language: "css",
    keyTakeaway: "Always surround `+` and `-` inside `calc()` with spaces (`100% - 2rem`), or the declaration becomes invalid."
  },
  {
    id: "html-css-medium-022",
    number: 22,
    topic: "Responsive Design",
    question: "Why do `100dvh`, `100svh`, and `100lvh` solve the classic mobile `100vh` viewport bug?",
    answer: "On mobile browsers, `100vh` equals the largest viewport height (with the URL bar retracted), causing bottom buttons on a `100vh` hero to get clipped behind the visible address bar on initial load. `svh` (Small Viewport Height) always fits when browser chrome is expanded; `lvh` matches retracted chrome; `dvh` (Dynamic Viewport Height) updates dynamically as toolbars slide away.",
    code: `.hero {
  min-height: 100vh; /* Legacy fallback */
  min-height: 100svh; /* Safe initial fit without layout jump */
}`,
    language: "css",
    keyTakeaway: "Prefer `100svh` for stable initial mobile heroes (no jank during scroll) and `100dvh` for full-screen app shells/modals."
  },
  {
    id: "html-css-medium-023",
    number: 23,
    topic: "Responsive Design",
    question: "What is the modern Media Queries Level 4 range syntax?",
    answer: "Instead of verbose `min-width` and `max-width` prefixes, modern CSS supports mathematical comparison operators (`>=`, `<=`, `<`, `>`), including double-bounded ranges in one condition.",
    code: `@media (width >= 768px) {
  .layout { grid-template-columns: 240px 1fr; }
}
@media (480px <= width < 1024px) {
  .banner { padding: 1.5rem; }
}`,
    language: "css",
    keyTakeaway: "Range syntax (`width >= 768px`) is cleaner and eliminates off-by-1px overlaps at breakpoints (`< 768px` vs `>= 768px`)."
  },
  {
    id: "html-css-medium-024",
    number: 24,
    topic: "Responsive Design",
    question: "How do `@media (hover: hover)` and `(pointer: coarse)` prevent sticky hover bugs on touchscreens?",
    answer: "Touchscreens emulate `:hover` on tap, leaving hover states visually 'stuck' after lifting a finger. Wrapping hover effects in `@media (hover: hover) and (pointer: fine)` applies hover enhancements only to true mouse/trackpad pointers, while `(pointer: coarse)` lets you enlarge tap targets for touch fingers.",
    code: `@media (hover: hover) and (pointer: fine) {
  .card:hover { transform: translateY(-4px); }
}
@media (pointer: coarse) {
  .btn { min-height: 44px; }
}`,
    language: "css",
    keyTakeaway: "Use `(hover: hover)` to scope hover animations to mouse pointers and `(pointer: coarse)` to ensure >=44px touch targets."
  },
  {
    id: "html-css-medium-025",
    number: 25,
    topic: "Responsive Design",
    question: "How does the CSS `aspect-ratio` property work on responsive containers and media?",
    answer: "`aspect-ratio: width / height` (e.g., `16 / 9` or `1`) defines a preferred box ratio whenever at least one dimension is `auto`. If the content overflows the forced ratio, the box still grows automatically to fit content unless constrained by `overflow` or `min-height: 0`.",
    code: `.video-embed {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}`,
    language: "css",
    keyTakeaway: "`aspect-ratio: 16 / 9` replaces legacy `padding-bottom: 56.25%` wrapper hacks for responsive videos and cards."
  },
  {
    id: "html-css-medium-026",
    number: 26,
    topic: "Responsive Design",
    question: "What are CSS Logical Properties and why should you prefer them over physical directions?",
    answer: "Physical properties (`margin-left`, `padding-top`, `border-right`) assume left-to-right horizontal writing. Logical properties map to text flow axes: `inline` (start/end along text reading direction) and `block` (start/end perpendicular to text). Writing `margin-inline-start` or `padding-block` automatically flips correctly for RTL languages (Arabic, Hebrew) and vertical writing modes.",
    code: `.alert {
  padding-block: 0.75rem;
  padding-inline: 1rem;
  border-inline-start: 4px solid #2563eb;
}`,
    language: "css",
    keyTakeaway: "Use `margin-inline`, `padding-block`, and `inset-inline-start` so layouts adapt seamlessly to RTL internationalization."
  },
  {
    id: "html-css-medium-027",
    number: 27,
    topic: "Responsive Design",
    question: "How do `scroll-behavior: smooth` and `scroll-margin-top` solve sticky-header anchor jumps?",
    answer: "When jumping to an `#id` anchor link on a page with a fixed or sticky header, the target heading often lands hidden underneath the header. Setting `scroll-margin-top` (e.g., `80px`) on anchor targets adds breathing room above the scrolled target without affecting layout spacing.",
    code: `html { scroll-behavior: smooth; }
h2[id], section[id] {
  scroll-margin-top: 5rem;
}`,
    language: "css",
    keyTakeaway: "Use `scroll-margin-top` on anchored headings so sticky navbars never obscure jump-link targets."
  },
  {
    id: "html-css-medium-028",
    number: 28,
    topic: "Responsive Design",
    question: "How does CSS Scroll Snap create native touch-friendly carousels?",
    answer: "Applying `scroll-snap-type: x mandatory` (or `proximity`) on a horizontally scrollable container and `scroll-snap-align: start | center` on child slides makes the browser smoothly snap each swipe or scroll to clean slide boundaries with zero JavaScript.",
    code: `.carousel {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  gap: 1rem;
}
.carousel > .slide {
  flex: 0 0 85%;
  scroll-snap-align: center;
}`,
    language: "css",
    keyTakeaway: "Combine `scroll-snap-type: x mandatory` with `scroll-snap-align` for physics-accurate native carousels."
  },
  {
    id: "html-css-medium-029",
    number: 29,
    topic: "Responsive Design",
    question: "What problem does `overscroll-behavior: contain` solve?",
    answer: "By default, when a user scrolls to the bottom of a scrollable modal, drawer, or chat box, further wheel/touch scrolling 'chains' out and scrolls the underlying `<body>` page. Setting `overscroll-behavior: contain` traps scroll chaining inside the element and also disables browser pull-to-refresh on that container when set on `body`.",
    code: `.modal-body {
  max-height: 70vh;
  overflow-y: auto;
  overscroll-behavior: contain;
}`,
    language: "css",
    keyTakeaway: "Add `overscroll-behavior: contain` to scrollable drawers and modals to prevent background page scroll chaining."
  },
  {
    id: "html-css-medium-030",
    number: 30,
    topic: "Responsive Design",
    question: "How does `touch-action` improve mobile touch responsiveness?",
    answer: "`touch-action` declares which touch gestures the browser handles natively. `touch-action: manipulation` enables panning and pinch-zoom while disabling legacy double-tap-to-zoom delay on buttons, eliminating tap lag. `touch-action: none` lets custom JS pointer-event canvases or sliders handle dragging without scrolling the page.",
    keyTakeaway: "Use `touch-action: manipulation` on interactive controls or `touch-action: pan-y` on custom horizontal sliders."
  },
  {
    id: "html-css-medium-031",
    number: 31,
    topic: "Responsive Design",
    question: "Why are content-driven breakpoints better than device-specific breakpoints?",
    answer: "Device widths change every year across foldables, tablets, and ultra-wide monitors. Content-driven breakpoints add a `@media` rule only at the exact width where text lines grow uncomfortable (`> 75ch`) or components wrap awkwardly—resulting in fewer, more resilient breakpoints.",
    keyTakeaway: "Design breakpoints around where your *content* breaks, not specific phone models."
  },
  {
    id: "html-css-medium-032",
    number: 32,
    topic: "Responsive Design",
    question: "What does the `ch` unit measure, and why is it ideal for readable typography?",
    answer: "`1ch` equals the advance width of the `0` (zero) glyph in the element's current font. Typographic readability research recommends keeping body copy lines between `55ch` and `75ch` (~60–70 characters per line), making `max-width: 65ch` a font-adaptive measure for articles.",
    code: `.prose p {
  max-width: 65ch;
}`,
    language: "css",
    keyTakeaway: "Set `max-width: 65ch` on long-form text containers for optimal reading line length across font sizes."
  },
  {
    id: "html-css-medium-033",
    number: 33,
    topic: "CSS Grid & Flexbox",
    question: "How does the `fr` unit work in CSS Grid compared to percentages (`%`)?",
    answer: "The `fr` (fraction) unit distributes *remaining available free space* in the grid container *after* subtracting fixed tracks (`px`/`rem`), auto-sized tracks, and `gap` values. Using `%` ignores `gap`—for example, `grid-template-columns: 50% 50%; gap: 20px;` overflows by 20px, whereas `1fr 1fr` with `gap: 20px` fits cleanly inside 100%.",
    code: `.two-col {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}`,
    language: "css",
    keyTakeaway: "`fr` allocates free space *after* `gap` and fixed tracks are subtracted, preventing percentage+gap overflows."
  },
  {
    id: "html-css-medium-034",
    number: 34,
    topic: "CSS Grid & Flexbox",
    question: "How do `auto-fill` and `auto-fit` differ inside `repeat(..., minmax(250px, 1fr))`?",
    answer: "Both automatically create as many columns `>= 250px` as fit in the container without media queries. When a row has fewer items than available columns, `auto-fill` preserves empty ghost tracks of `250px` so existing cards stay narrow; `auto-fit` collapses empty tracks to `0px` and stretches existing cards to fill the full row width.",
    code: `.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
  gap: 1rem;
}`,
    language: "css",
    keyTakeaway: "`auto-fit` collapses empty tracks so items stretch; `auto-fill` keeps empty track slots reserved. Nest `min(260px, 100%)` to prevent mobile overflow."
  },
  {
    id: "html-css-medium-035",
    number: 35,
    topic: "CSS Grid & Flexbox",
    question: "How does `grid-template-areas` simplify responsive macro layouts?",
    answer: "`grid-template-areas` lets you draw an ASCII-like 2D map of named regions (`\"header header\"`, `\"sidebar main\"`), placing children with `grid-area: sidebar`. Redefining the ASCII map inside one `@media` query rearranges the entire layout without touching child selectors (use `.` for an empty cell).",
    code: `.shell {
  display: grid;
  grid-template-areas:
    "header"
    "main"
    "sidebar";
}
@media (width >= 768px) {
  .shell {
    grid-template-columns: 240px 1fr;
    grid-template-areas:
      "header header"
      "sidebar main";
  }
}
.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main    { grid-area: main; }`,
    language: "css",
    keyTakeaway: "`grid-template-areas` keeps all region coordinates in the parent container so responsive rearrangements happen in one rule."
  },
  {
    id: "html-css-medium-036",
    number: 36,
    topic: "CSS Grid & Flexbox",
    question: "What does `grid-column: 1 / -1` do, and what are the pros/cons of `grid-auto-flow: dense`?",
    answer: "Grid lines are numbered positively from the start (`1, 2, ...`) and negatively from the end (`-1` is the final explicit line), so `grid-column: 1 / -1` spans an entire explicit row. `grid-auto-flow: dense` backfills earlier empty gaps left by large spanning items with smaller subsequent items—visually compact, though visual order diverges from DOM tab order.",
    keyTakeaway: "Use `1 / -1` to span full explicit grid width; only use `grid-auto-flow: dense` on non-sequential decorative grids."
  },
  {
    id: "html-css-medium-037",
    number: 37,
    topic: "CSS Grid & Flexbox",
    question: "What is the difference between explicit and implicit grid tracks (`grid-auto-rows`)?",
    answer: "Explicit tracks are defined by `grid-template-columns` and `grid-template-rows`. When items exceed the defined rows/columns (or are placed outside them), CSS Grid generates implicit tracks sized by `auto` unless controlled via `grid-auto-rows` or `grid-auto-columns`.",
    code: `.dashboard {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: minmax(140px, auto);
}`,
    language: "css",
    keyTakeaway: "Control the height of dynamically added grid rows with `grid-auto-rows`."
  },
  {
    id: "html-css-medium-038",
    number: 38,
    topic: "CSS Grid & Flexbox",
    question: "In CSS Grid, how do `justify-items`/`align-items` differ from `justify-content`/`align-content`?",
    answer: "`*-items` properties (`justify-items`, `align-items`, shorthand `place-items`) align grid items *inside their own individual grid cells*. `*-content` properties (`justify-content`, `align-content`, shorthand `place-content`) align the *entire grid track group* inside the container when total track sizes are smaller than the container.",
    keyTakeaway: "`place-items` centers content inside each cell; `place-content` centers the whole grid tracks inside the outer container."
  },
  {
    id: "html-css-medium-039",
    number: 39,
    topic: "CSS Grid & Flexbox",
    question: "How can you layer elements on top of each other using CSS Grid without `position: absolute`?",
    answer: "Assigning multiple grid children to the exact same cell (`grid-area: 1 / 1`) stacks them in the same space while keeping the container intrinsically sized to the tallest/widest child—ideal for hero image overlays and badges, and controllable via `z-index`.",
    code: `.hero-stack { display: grid; }
.hero-stack > * { grid-area: 1 / 1; }
.hero-stack > .caption {
  align-self: end;
  z-index: 1;
}`,
    language: "css",
    keyTakeaway: "Grid stacking (`grid-area: 1 / 1`) keeps overlapped layers in normal document flow so container height never collapses."
  },
  {
    id: "html-css-medium-040",
    number: 40,
    topic: "CSS Grid & Flexbox",
    question: "When should you choose CSS Grid vs Flexbox?",
    answer: "Flexbox is content-first and 1-dimensional (aligning items along a single wrapping row or column, where each item's intrinsic width drives sizing—great for navbars, button groups, and toolbars). CSS Grid is layout-first and 2-dimensional (coordinating rows and columns simultaneously with strict column alignment across rows—great for page shells and card matrices).",
    keyTakeaway: "Intrinsic item-driven 1D flow -> Flexbox. Parent-enforced 2D rows & columns -> CSS Grid."
  },
  {
    id: "html-css-medium-041",
    number: 41,
    topic: "CSS Grid & Flexbox",
    question: "Why do flex and grid items sometimes refuse to shrink below long words or `<pre>` blocks, causing overflow?",
    answer: "Flex items and `1fr` grid tracks default to `min-width: auto` (and `min-height: auto`), meaning the browser prevents them from shrinking smaller than their minimum intrinsic content size. Setting `min-width: 0` (or `overflow: hidden`) on the flex/grid child overrides that floor so `text-overflow: ellipsis` or wrapping works.",
    code: `.flex-child-text {
  min-width: 0; /* Allows shrinking below intrinsic content width */
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}`,
    language: "css",
    keyTakeaway: "Whenever a flex or `1fr` grid child blows out its container width, add `min-width: 0` to that child."
  },
  {
    id: "html-css-medium-042",
    number: 42,
    topic: "CSS Grid & Flexbox",
    question: "Why should you be careful when reordering elements with CSS `order` or `row-reverse`?",
    answer: "CSS `order` changes only the *visual* painting order while leaving the DOM source order intact. Keyboard `Tab` navigation and screen readers still follow DOM order, causing focus to jump erratically across the screen and failing WCAG Focus Order criteria.",
    keyTakeaway: "Avoid using CSS `order` to rearrange interactive elements; reorder the HTML DOM whenever logical reading order changes."
  },
  {
    id: "html-css-medium-043",
    number: 43,
    topic: "CSS Grid & Flexbox",
    question: "When does `align-content` do something in Flexbox vs having zero effect?",
    answer: "`align-content` distributes extra cross-axis space between wrapped *flex lines*. It has zero effect on single-line flex containers (`flex-wrap: nowrap`)—even with only one row—and only activates when `flex-wrap: wrap` (or `wrap-reverse`) is enabled and there is spare container height/width.",
    keyTakeaway: "For single-line Flexbox cross-axis alignment, use `align-items`; `align-content` only applies to multi-line wrapped flex containers."
  },
  {
    id: "html-css-medium-044",
    number: 44,
    topic: "CSS Grid & Flexbox",
    question: "Explain the difference between `flex: initial`, `flex: auto`, and `flex: 1`.",
    answer: "`flex: initial` (`0 1 auto`) shrinks if needed but never grows beyond content size. `flex: auto` (`1 1 auto`) grows and shrinks starting from each item's own content width (giving longer items proportionally more total width). `flex: 1` (`1 1 0%`) grows and shrinks from a `0%` basis, making all items truly equal width.",
    keyTakeaway: "Want proportional distribution based on content size? Use `flex: auto`. Want strictly equal widths? Use `flex: 1`."
  },
  {
    id: "html-css-medium-045",
    number: 45,
    topic: "CSS Grid & Flexbox",
    question: "How does `margin-inline-start: auto` (`margin-left: auto`) behave inside a Flex container?",
    answer: "In Flexbox, `auto` margins absorb all remaining free space along their axis *before* `justify-content` runs. Putting `margin-inline-start: auto` on the third item in a horizontal navbar pushes it and all following items cleanly to the far right edge.",
    code: `.navbar { display: flex; align-items: center; gap: 1rem; }
.navbar .login-btn { margin-inline-start: auto; }`,
    language: "css",
    keyTakeaway: "`margin-inline-start: auto` splits a single flex row into left-aligned and right-aligned groups without wrapper `<div>`s."
  },
  {
    id: "html-css-medium-046",
    number: 46,
    topic: "CSS Grid & Flexbox",
    question: "How do you build a sticky-footer layout (footer pinned to bottom on short pages) with Grid or Flexbox?",
    answer: "Set `min-height: 100svh` on the page wrapper. With CSS Grid: `grid-template-rows: auto 1fr auto;` (header, main, footer) automatically expands `<main>` to push `<footer>` down. With Flexbox: `flex-direction: column` and `main { flex: 1; }` achieves the same effect.",
    code: `.page {
  display: grid;
  grid-template-rows: auto 1fr auto;
  min-height: 100svh;
}`,
    language: "css",
    keyTakeaway: "`grid-template-rows: auto 1fr auto` with `min-height: 100svh` keeps footers at the bottom on short pages cleanly."
  },
  {
    id: "html-css-medium-047",
    number: 47,
    topic: "CSS Grid & Flexbox",
    question: "What is the shortest way to center content in CSS Grid with `place-items`?",
    answer: "`place-items` is the shorthand for `align-items` followed by `justify-items`. Setting `display: grid; place-items: center;` on a container centers a single child (or every cell's item) both vertically and horizontally in two lines.",
    code: `.center-grid {
  display: grid;
  place-items: center;
  min-height: 200px;
}`,
    language: "css",
    keyTakeaway: "`display: grid; place-items: center;` centers children in two declarations."
  },
  {
    id: "html-css-medium-048",
    number: 48,
    topic: "CSS Grid & Flexbox",
    question: "How do `min-content`, `max-content`, and `fit-content()` size Grid tracks or boxes?",
    answer: "`min-content` shrinks to the narrowest width possible without overflowing (typically the longest single word or widest fixed element). `max-content` expands to fit all content on one unbroken line. `fit-content(300px)` behaves like `max-content` up to the `300px` cap, then wraps.",
    keyTakeaway: "`fit-content(limit)` sizes to content naturally up to a maximum ceiling."
  },
  {
    id: "html-css-medium-049",
    number: 49,
    topic: "CSS Grid & Flexbox",
    question: "In Flexbox (`row`), if both `width` and `flex-basis` are set on an item, which wins?",
    answer: "`flex-basis` overrides `width` (in `row` direction) and `height` (in `column` direction) whenever `flex-basis` is not `auto`. When `flex-basis: auto`, Flexbox falls back to checking `width` (or `height` in column), and if that is also `auto`, it uses `max-content`. `min-width` and `max-width` still clamp the final result.",
    keyTakeaway: "In Flexbox, `flex-basis` (non-`auto`) takes precedence over `width`, subject to `min-width`/`max-width`."
  },
  {
    id: "html-css-medium-050",
    number: 50,
    topic: "CSS Grid & Flexbox",
    question: "Why should you be cautious with percentage `gap` values (e.g., `gap: 5%`) on auto-height containers?",
    answer: "Percentage `row-gap` resolves against the container's height. If the container has `height: auto`, percentage `row-gap` can resolve inconsistently or collapse to `0` during intrinsic sizing passes. Prefer `rem`, `px`, or `clamp()` for `gap` values.",
    keyTakeaway: "Use `rem` or `clamp()` for `gap` instead of `%` to avoid height-dependent resolution quirks."
  },
  {
    id: "html-css-medium-051",
    number: 51,
    topic: "CSS Grid & Flexbox",
    question: "How does CSS Multi-column layout (`columns`) differ from Grid, and what does `break-inside: avoid` do?",
    answer: "CSS Multi-column (`column-count: 3` or `column-width: 240px`) flows continuous text or cards vertically down column 1, then wraps into column 2 like a newspaper—rather than row-by-row like Grid. Adding `break-inside: avoid` prevents individual cards or headings from splitting awkwardly across two columns.",
    code: `.masonry-text {
  columns: 260px;
  column-gap: 1.5rem;
}
.masonry-text > article {
  break-inside: avoid;
  margin-bottom: 1.5rem;
}`,
    language: "css",
    keyTakeaway: "Use `break-inside: avoid` inside multi-column layouts (and `@media print`) to keep cards from tearing mid-box."
  },
  {
    id: "html-css-medium-052",
    number: 52,
    topic: "CSS Grid & Flexbox",
    question: "How do you align card footers at the bottom across equal-height cards in a Grid row?",
    answer: "Grid items stretch to match the tallest card in their row automatically (`align-items: stretch`). Turning each `.card` itself into a vertical flex container (`display: flex; flex-direction: column;`) and giving the body `flex: 1` (or the footer `margin-top: auto`) pins all card footers flush at the bottom.",
    code: `.card {
  display: flex;
  flex-direction: column;
}
.card-footer {
  margin-top: auto;
}`,
    language: "css",
    keyTakeaway: "Nest `display: flex; flex-direction: column` inside Grid cards with `margin-top: auto` on the footer."
  },
  {
    id: "html-css-medium-053",
    number: 53,
    topic: "Specificity & Cascade",
    question: "How do `:is()` and `:where()` differ in specificity?",
    answer: "Both accept forgiving selector lists to avoid repeating long ancestor chains (e.g., `section :is(h1, h2, h3)`). The crucial difference is specificity: `:is()` takes the specificity of its *most specific* argument (even if that argument didn't match the current element), whereas `:where()` always has **zero specificity `(0, 0, 0)`**, making it ideal for easily overridable base/reset styles.",
    code: `/* Specificity: (1, 0, 1) because #hero is inside :is() */
:is(#hero, .card) p { color: slategray; }

/* Specificity: (0, 0, 1) because :where() contributes 0 */
:where(#hero, .card) p { color: slategray; }`,
    language: "css",
    keyTakeaway: "Use `:where()` for low-specificity library defaults and `:is()` when normal specificity is desired."
  },
  {
    id: "html-css-medium-054",
    number: 54,
    topic: "Specificity & Cascade",
    question: "How does `:not()` calculate specificity and accept multiple selectors in modern CSS?",
    answer: "In Selectors Level 4, `:not(.a, #b)` accepts a comma-separated list of complex selectors. Like `:is()`, `:not()` itself adds zero specificity, but adopts the specificity of its highest-specificity argument inside the parentheses.",
    code: `.nav a:not(.active, [aria-disabled="true"]) {
  opacity: 0.8;
}`,
    language: "css",
    keyTakeaway: "`:not()` takes the specificity of its heaviest inner selector and supports comma-separated selector lists."
  },
  {
    id: "html-css-medium-055",
    number: 55,
    topic: "Specificity & Cascade",
    question: "Compare `:nth-child()` vs `:nth-of-type()`, and explain the `:nth-child(An+B of S)` syntax.",
    answer: "`:nth-child(2)` matches an element only if it is the 2nd child *of any tag* inside its parent. `:nth-of-type(2)` filters siblings by the element's tag name first (e.g., 2nd `<p>` regardless of intervening `<h2>`s). Modern CSS also supports `:nth-child(even of .visible)`, which filters by `.visible` class before counting even items.",
    code: `/* Stripes only non-hidden table rows */
tr:nth-child(even of :not([hidden])) {
  background: #f1f5f9;
}`,
    language: "css",
    keyTakeaway: "`:nth-of-type()` filters by HTML tag name; `:nth-child(An+B of .cls)` lets you count filtered subsets by class."
  },
  {
    id: "html-css-medium-056",
    number: 56,
    topic: "Specificity & Cascade",
    question: "How do `:empty` and `:only-child` work, and what traps `:empty`?",
    answer: "`:empty` matches elements with no child elements and no text nodes—watch out because even a single whitespace/newline between tags (`<div> </div>`) prevents `:empty` from matching (HTML comments are ignored). `:only-child` matches an element that has zero siblings inside its parent.",
    keyTakeaway: "A single space or line break inside an HTML tag breaks `:empty` matching."
  },
  {
    id: "html-css-medium-057",
    number: 57,
    topic: "Specificity & Cascade",
    question: "Why is `:user-invalid` better UX than `:invalid`, and how does `:placeholder-shown` help?",
    answer: "`:invalid` matches a `required` input *immediately* on page load before the user has even interacted with it, flashing premature red borders. `:user-invalid` only matches *after* the user has edited or blurred the field. Alternatively, `:not(:placeholder-shown):invalid` styles invalid fields only after the user starts typing.",
    code: `input:user-invalid {
  border-color: #dc2626;
}`,
    language: "css",
    keyTakeaway: "Prefer `:user-invalid` over `:invalid` so untouched required inputs don't look broken on initial render."
  },
  {
    id: "html-css-medium-058",
    number: 58,
    topic: "Specificity & Cascade",
    question: "What does the `:indeterminate` pseudo-class match?",
    answer: "`:indeterminate` matches checkboxes whose `.indeterminate` DOM property is set to `true` via JS (common for 'Select All' parent checkboxes with partial selections), radio groups where none are checked yet, and `<progress>` elements without a `value` attribute.",
    keyTakeaway: "Checkbox indeterminate state can only be set via JavaScript (`checkbox.indeterminate = true`), not an HTML attribute."
  },
  {
    id: "html-css-medium-059",
    number: 59,
    topic: "Specificity & Cascade",
    question: "How does the `:target` pseudo-class work?",
    answer: "`:target` matches the single element whose `id` matches the current URL fragment (`#section-2`). It can highlight scrolled-to headings/comments or power zero-JS CSS drawers/lightboxes.",
    code: `section:target {
  background-color: #fef9c3;
  transition: background-color 0.4s ease;
}`,
    language: "css",
    keyTakeaway: "`:target` styles the element matching the URL `#hash` fragment."
  },
  {
    id: "html-css-medium-060",
    number: 60,
    topic: "Specificity & Cascade",
    question: "What can you style with `::selection`, `::marker`, and `::backdrop`?",
    answer: "`::selection` styles text highlighted by the user (`color`, `background-color`). `::marker` styles list bullet points or `<summary>` disclosure arrows (`color`, `font-size`, `content`). `::backdrop` styles the full-viewport overlay behind a top-layer `<dialog>.showModal()` or fullscreen element.",
    code: `dialog::backdrop {
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(4px);
}
li::marker {
  color: #2563eb;
}`,
    language: "css",
    keyTakeaway: "`::backdrop` lets you blur or dim the background behind native `<dialog>` modals without extra overlay `<div>`s."
  },
  {
    id: "html-css-medium-061",
    number: 61,
    topic: "Specificity & Cascade",
    question: "How do CSS Counters work (`counter-reset`, `counter-increment`, `counter()`)?",
    answer: "CSS Counters number headings, steps, or sections automatically in CSS. `counter-reset` initializes a named counter on a parent container; `counter-increment` adds to it on each matched element; `content: counter(name)` renders the value inside `::before` or `::after`.",
    code: `.steps { counter-reset: step; }
.step::before {
  counter-increment: step;
  content: "Step " counter(step) ": ";
  font-weight: 700;
}`,
    language: "css",
    keyTakeaway: "CSS Counters dynamically renumber visual steps in CSS without hardcoding numbers in HTML."
  },
  {
    id: "html-css-medium-062",
    number: 62,
    topic: "Specificity & Cascade",
    question: "How can `attr()` inside `content` enhance print stylesheets or CSS tooltips?",
    answer: "In `::before` or `::after`, `content: attr(data-tooltip)` reads an HTML attribute string directly into generated content. In `@media print`, `a[href^=\"http\"]::after { content: \" (\" attr(href) \")\"; }` prints full destination URLs next to hyperlinks on paper.",
    keyTakeaway: "`attr()` inside `content` binds HTML attribute text directly into `::before`/`::after` pseudo-elements."
  },
  {
    id: "html-css-medium-063",
    number: 63,
    topic: "Specificity & Cascade",
    question: "How do CSS Cascade Layers (`@layer`) resolve conflicts, and where do unlayered styles sit?",
    answer: "`@layer` groups stylesheets into explicit priority tiers (declared at the top via `@layer reset, base, components, utilities;`). Later-declared layers beat earlier layers *regardless of selector specificity* inside them! Crucially, any unlayered CSS rule has *higher* priority than all `@layer` rules (for normal declarations).",
    code: `@layer reset, components, utilities;

@layer components {
  #card.featured { padding: 2rem; }
}
@layer utilities {
  .p-4 { padding: 1rem; } /* Wins over #card.featured because utilities > components! */
}`,
    language: "css",
    keyTakeaway: "Layer order overrides selector specificity; unlayered rules override all layered rules."
  },
  {
    id: "html-css-medium-064",
    number: 64,
    topic: "Specificity & Cascade",
    question: "What is the difference between `all: unset`, `all: revert`, and `all: revert-layer`?",
    answer: "`all: unset` resets every property (except `unicode-bidi`/`direction`) to `inherit` (if inherited) or CSS spec `initial`—stripping even useful browser defaults like `<button>` cursor or `<ul>` display. `all: revert` rolls back author styles to the browser's user-agent stylesheet defaults. `all: revert-layer` rolls back only to the previous `@layer`.",
    keyTakeaway: "Use `all: revert` instead of `all: unset` when resetting elements while keeping browser user-agent semantics."
  },
  {
    id: "html-css-medium-065",
    number: 65,
    topic: "Specificity & Cascade",
    question: "What is the specificity difference between `:root` and `html`?",
    answer: "Both select the root `<html>` element in HTML documents, but `html` is a type selector with specificity `(0, 0, 1)`, whereas `:root` is a pseudo-class with specificity `(0, 1, 0)`. Thus `:root` overrides `html` for conflicting rules and is conventional for global CSS custom properties.",
    keyTakeaway: "`:root` has class-level specificity `(0, 1, 0)`, higher than `html` `(0, 0, 1)`."
  },
  {
    id: "html-css-medium-066",
    number: 66,
    topic: "Specificity & Cascade",
    question: "Does an element's `class=\"a b\"` order in HTML affect which CSS rule wins?",
    answer: "No. The order of class tokens inside the HTML `class` attribute is completely ignored by CSS. Only selector specificity and source order inside the CSS stylesheet(s) decide which declaration wins.",
    keyTakeaway: "Class order in HTML never affects cascade precedence—only CSS specificity, `@layer`, and CSS source order do."
  },
  {
    id: "html-css-medium-067",
    number: 67,
    topic: "Specificity & Cascade",
    question: "What does `accent-color` do for native HTML form controls?",
    answer: "`accent-color` sets your brand color on native `<input type=\"checkbox\">`, `radio`, `range`, and `<progress>` elements in a single line—automatically adjusting checkmark contrast and preserving native accessibility and OS keyboard behavior.",
    code: `:root {
  accent-color: #4f46e5;
}`,
    language: "css",
    keyTakeaway: "Use `accent-color` to theme native checkboxes, radios, and sliders without rebuilding inaccessible custom controls."
  },
  {
    id: "html-css-medium-068",
    number: 68,
    topic: "Specificity & Cascade",
    question: "What does `appearance: none` do, and what must you replace when using it?",
    answer: "`appearance: none` strips OS-native chrome/widgets from `<select>`, `<input type=\"search\">`, checkboxes, or buttons so you can apply full custom borders, padding, and backgrounds. When stripping native `<select>` or `<input type=\"checkbox\">`, you must provide your own custom arrow/checkmark indicator and clear `:focus-visible` states.",
    keyTakeaway: "`appearance: none` removes native OS widget chrome; always restore focus rings and visual indicators afterward."
  },
  {
    id: "html-css-medium-069",
    number: 69,
    topic: "Variables & Animation",
    question: "How do CSS Custom Properties (`--var`) handle fallback values and inheritance?",
    answer: "Custom properties inherit down the DOM tree like `color`. You read them with `var(--token, fallback)`, where the fallback is used only if `--token` is undefined in scope (if `--token` is defined with an invalid value for the property, the declaration becomes invalid at computed-value time rather than using the fallback).",
    code: `.btn {
  background: var(--btn-bg, #2563eb);
  color: var(--btn-fg, #ffffff);
}`,
    language: "css",
    keyTakeaway: "CSS variables are live DOM-inherited properties; `var(--x, fallback)` falls back only when `--x` is unset."
  },
  {
    id: "html-css-medium-070",
    number: 70,
    topic: "Variables & Animation",
    question: "How do you scope CSS Custom Properties for component variants cleanly?",
    answer: "Define default component tokens on `.btn` and override only the custom property in modifier classes (`.btn--danger`) or media queries, keeping all structural CSS rules written once.",
    code: `.btn {
  --btn-bg: #2563eb;
  background: var(--btn-bg);
}
.btn--danger {
  --btn-bg: #dc2626;
}`,
    language: "css",
    keyTakeaway: "Mutating component-scoped `--vars` in modifier classes avoids repeating property rules."
  },
  {
    id: "html-css-medium-071",
    number: 71,
    topic: "Variables & Animation",
    question: "What can CSS Custom Properties do at runtime that Sass/preprocessor variables (`$var`) cannot?",
    answer: "Sass variables compile away at build time into static values. CSS Custom Properties live in the browser's CSSOM: they respond to `@media` queries, hover/class state changes, cascade/inheritance on specific DOM subtrees, and can be read or updated dynamically at runtime with `element.style.setProperty('--x', val)`.",
    keyTakeaway: "CSS variables are dynamic and cascade-aware at runtime; preprocessor variables are static compile-time constants."
  },
  {
    id: "html-css-medium-072",
    number: 72,
    topic: "Variables & Animation",
    question: "How do CSS `transition` properties work, and why should you avoid `transition: all`?",
    answer: "`transition` smoothly interpolates changes between two states (`transition: transform 200ms ease, opacity 200ms ease`). Using `transition: all` forces the browser to track and potentially animate unintended properties (like `border-color`, `width`, or `font-size`) during theme switches or layout updates, hurting performance and causing unwanted flickers.",
    code: `.card {
  transition: transform 200ms ease-out, box-shadow 200ms ease-out;
}`,
    language: "css",
    keyTakeaway: "Always list explicit properties in `transition` (e.g., `transform`, `opacity`) instead of `transition: all`."
  },
  {
    id: "html-css-medium-073",
    number: 73,
    topic: "Variables & Animation",
    question: "How do `cubic-bezier()` and `steps()` timing functions differ?",
    answer: "`cubic-bezier(x1, y1, x2, y2)` defines a smooth continuous acceleration curve (supporting overshoot/bounce when `y` exceeds `[0, 1]`). `steps(n, jump-term)` jumps in discrete frames without interpolation—ideal for sprite-sheet animations or typewriter blinking cursors.",
    code: `.cursor {
  animation: blink 1s steps(2, start) infinite;
}`,
    language: "css",
    keyTakeaway: "Use `cubic-bezier()` for organic physics curves and `steps()` for frame-by-frame discrete animations."
  },
  {
    id: "html-css-medium-074",
    number: 74,
    topic: "Variables & Animation",
    question: "How can you smoothly animate a collapsible accordion without knowing its `height` (fixing `height: auto`)?",
    answer: "Historically CSS could not transition between `height: 0` and `height: auto`. A reliable modern technique wraps content inside a CSS Grid container transitioning `grid-template-rows: 0fr` to `1fr` (with `overflow: hidden` on the inner wrapper), or uses modern `interpolate-size: allow-keywords` / `calc-size(auto)` where supported.",
    code: `.accordion-body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 250ms ease;
}
.accordion-body.is-open { grid-template-rows: 1fr; }
.accordion-inner { overflow: hidden; }`,
    language: "css",
    keyTakeaway: "Transitioning `grid-template-rows: 0fr -> 1fr` smoothly animates unknown-height accordions in pure CSS."
  },
  {
    id: "html-css-medium-075",
    number: 75,
    topic: "Variables & Animation",
    question: "When should you choose `@keyframes` `animation` over `transition`?",
    answer: "`transition` only interpolates between a start state and end state triggered by a property change (like `:hover` or adding a class). `@keyframes` `animation` supports multi-step timelines (`0%`, `50%`, `100%`), can run immediately on mount without a trigger, and can loop infinitely (`infinite`) or reverse (`alternate`).",
    code: `@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
.skeleton { animation: pulse 1.5s ease-in-out infinite; }`,
    language: "css",
    keyTakeaway: "Transitions react to state changes A -> B; `@keyframes` animations run multi-stage, auto-starting, or looping timelines."
  },
  {
    id: "html-css-medium-076",
    number: 76,
    topic: "Variables & Animation",
    question: "What do `animation-fill-mode: forwards`, `backwards`, and `both` do?",
    answer: "`none` (default) applies keyframe styles only while running. `forwards` retains the final `100%` keyframe styles after the animation completes. `backwards` applies the `0%` keyframe styles immediately during any `animation-delay` period before playback starts. `both` combines `forwards` and `backwards`.",
    keyTakeaway: "Use `animation-fill-mode: both` on delayed entrance animations so elements start invisible at `0%` and stay visible at `100%`."
  },
  {
    id: "html-css-medium-077",
    number: 77,
    topic: "Variables & Animation",
    question: "How do `transform` and `transform-origin` affect layout vs visual geometry?",
    answer: "`transform` (`translate`, `scale`, `rotate`, `skew`) modifies an element's visual rendering *without* altering its original space in document flow or triggering reflow on siblings. `transform-origin` shifts the pivot point (default `50% 50%`, e.g., `top left` for dropdown scales).",
    keyTakeaway: "`transform` never pushes or pulls neighboring layout elements—it acts purely in visual/compositor space."
  },
  {
    id: "html-css-medium-078",
    number: 78,
    topic: "Variables & Animation",
    question: "Why does the order of functions inside a `transform` list change the final position?",
    answer: "CSS transforms apply right-to-left (or sequentially in the element's transformed local coordinate system). `transform: translateX(100px) rotate(45deg)` translates along the X-axis and rotates around the shifted origin, whereas `rotate(45deg) translateX(100px)` rotates the coordinate axes by 45 degrees first and then translates diagonally along the rotated X-axis.",
    code: `/* Different final positions! */
.a { transform: translateX(100px) rotate(45deg); }
.b { transform: rotate(45deg) translateX(100px); }`,
    language: "css",
    keyTakeaway: "Put `translate` before `rotate`/`scale` when you want screen-aligned movement rather than movement along a rotated axis."
  },
  {
    id: "html-css-medium-079",
    number: 79,
    topic: "Variables & Animation",
    question: "Why is animating `transform: translate()` much smoother than animating `top` or `left`?",
    answer: "Animating `top`, `left`, `width`, or `margin` invalidates Layout (Reflow) and Paint on the main CPU thread on every frame, easily dropping below 60fps. Animating `transform` and `opacity` can be offloaded to the browser's GPU Compositor thread, skipping Layout and Paint completely.",
    keyTakeaway: "Animate `transform` and `opacity` for 60/120fps animations; avoid animating layout geometry properties."
  },
  {
    id: "html-css-medium-080",
    number: 80,
    topic: "Variables & Animation",
    question: "How do `perspective`, `transform-style: preserve-3d`, and `backface-visibility: hidden` create a 3D card flip?",
    answer: "`perspective` sets viewer depth (smaller px = stronger foreshortening). `transform-style: preserve-3d` ensures child faces rotate in true 3D space instead of flattening onto the parent plane. `backface-visibility: hidden` hides each card face when rotated past 90 degrees away from the viewer.",
    code: `.card-scene { perspective: 1000px; }
.card-inner {
  transform-style: preserve-3d;
  transition: transform 0.6s;
}
.card-face { backface-visibility: hidden; }
.card-back { transform: rotateY(180deg); }`,
    language: "css",
    keyTakeaway: "3D flips need `perspective`, `transform-style: preserve-3d` on the flipper, and `backface-visibility: hidden` on both faces."
  },
  {
    id: "html-css-medium-081",
    number: 81,
    topic: "Variables & Animation",
    question: "How does `clip-path` work, and why is it performant for reveal animations?",
    answer: "`clip-path` masks an element to a geometric shape (`circle()`, `ellipse()`, `inset()`, `polygon()`) without affecting its bounding box layout. Anything outside the clip region is hidden and does not receive pointer events, and interpolating `clip-path` with matching vertex counts runs smoothly without reflow.",
    code: `.diagonal-hero {
  clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%);
}`,
    language: "css",
    keyTakeaway: "`clip-path` creates non-rectangular visuals and wipe animations without changing box layout."
  },
  {
    id: "html-css-medium-082",
    number: 82,
    topic: "Variables & Animation",
    question: "What is the difference between `filter` and `backdrop-filter` (glassmorphism)?",
    answer: "`filter` (`blur()`, `brightness()`, `drop-shadow()`) applies graphical effects to the *element itself* and its children. `backdrop-filter` applies effects to the pixels *behind* a semi-transparent element, creating frosted-glass UI effects (and note that `filter: drop-shadow()` follows transparent PNG/SVG alpha shapes, unlike `box-shadow`).",
    code: `.glass-bar {
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(12px);
}`,
    language: "css",
    keyTakeaway: "`filter` affects the element itself; `backdrop-filter` blurs what sits behind a translucent element."
  },
  {
    id: "html-css-medium-083",
    number: 83,
    topic: "Variables & Animation",
    question: "What does `isolation: isolate` do when using `mix-blend-mode`?",
    answer: "`mix-blend-mode` blends an element's pixels with everything painted behind it—potentially bleeding all the way down to `<body>`. Setting `isolation: isolate` on a parent wrapper creates a new stacking context that stops `mix-blend-mode` children from blending with anything outside that wrapper.",
    keyTakeaway: "Use `isolation: isolate` to contain `mix-blend-mode` or `z-index: -1` children safely within a component."
  },
  {
    id: "html-css-medium-084",
    number: 84,
    topic: "Variables & Animation",
    question: "How do `linear-gradient`, `radial-gradient`, and `conic-gradient` differ, and how do hard color stops work?",
    answer: "`linear-gradient` transitions colors along a straight angle; `radial-gradient` radiates outward from an ellipse/circle center; `conic-gradient` sweeps around a center point (great for pie charts and color wheels). Placing two adjacent color stops at the exact same percentage (`#2563eb 50%, #e2e8f0 50%`) creates a razor-sharp hard edge instead of a smooth blend.",
    code: `.progress-ring {
  background: conic-gradient(#2563eb 0% 65%, #e2e8f0 65% 100%);
  border-radius: 50%;
}`,
    language: "css",
    keyTakeaway: "`conic-gradient` with matching stop percentages builds crisp CSS pie/donut charts with zero SVG or JS."
  },
  {
    id: "html-css-medium-085",
    number: 85,
    topic: "Media, SVG & SEO",
    question: "How do `srcset` width descriptors (`w`) and the `sizes` attribute work together on `<img>`?",
    answer: "`srcset` lists candidate image URLs paired with their intrinsic pixel widths (`400w`, `800w`, `1200w`). `sizes` tells the browser's preload scanner—before CSS finishes loading—how wide the image will render at different viewports (e.g., `(width >= 768px) 50vw, 100vw`). The browser multiplies rendered CSS width by device pixel ratio (DPR) and picks the best file.",
    code: `<img
  src="hero-800.jpg"
  srcset="hero-400.jpg 400w, hero-800.jpg 800w, hero-1600.jpg 1600w"
  sizes="(min-width: 768px) 50vw, 100vw"
  alt="Workspace desk"
  width="1600"
  height="1000"
/>`,
    language: "html",
    keyTakeaway: "Always pair `w` descriptors in `srcset` with `sizes`; without `sizes`, the browser assumes `100vw`."
  },
  {
    id: "html-css-medium-086",
    number: 86,
    topic: "Media, SVG & SEO",
    question: "When should you use DPR descriptors (`1x`, `2x`) in `srcset` instead of width descriptors (`w`)?",
    answer: "Use `1x`, `2x`, `3x` descriptors when an image always renders at a fixed CSS pixel width (such as a `48px × 48px` avatar or logo) and only needs sharper assets on Retina/HiDPI displays. Never mix `x` and `w` descriptors in the same `srcset`.",
    code: `<img src="avatar-48.png" srcset="avatar-48.png 1x, avatar-96.png 2x" alt="User avatar" width="48" height="48" />`,
    language: "html",
    keyTakeaway: "Fixed-size UI assets -> `1x, 2x` descriptors; fluid responsive images -> `w` descriptors + `sizes`."
  },
  {
    id: "html-css-medium-087",
    number: 87,
    topic: "Media, SVG & SEO",
    question: "When do you need `<picture>` with `<source media=\"...\">` instead of plain `<img srcset>`?",
    answer: "Plain `srcset` lets the browser pick resolution variants of the *same* image crop. `<picture>` gives you deterministic **art direction**: serving a tight square/portrait crop on mobile (`media=\"(max-width: 767px)\"`) and a wide panoramic crop on desktop, while keeping a fallback `<img>` at the end for `alt` and rendering.",
    code: `<picture>
  <source media="(min-width: 768px)" srcset="banner-wide.jpg" />
  <img src="banner-square.jpg" alt="Annual conference stage" width="600" height="600" />
</picture>`,
    language: "html",
    keyTakeaway: "Use `<img srcset>` for resolution switching; use `<picture>` for art direction (different aspect ratios/crops) or format fallbacks."
  },
  {
    id: "html-css-medium-088",
    number: 88,
    topic: "Media, SVG & SEO",
    question: "How does `<picture>` serve modern formats like AVIF and WebP with safe fallbacks?",
    answer: "Place `<source type=\"image/avif\">` first and `<source type=\"image/webp\">` second inside `<picture>`, ending with `<img src=\"photo.jpg\">`. The browser picks the *first* `<source>` whose MIME type it supports, downloading only one image, and ignores `<source>` if unsupported.",
    code: `<picture>
  <source srcset="photo.avif" type="image/avif" />
  <source srcset="photo.webp" type="image/webp" />
  <img src="photo.jpg" alt="Product showcase" width="800" height="600" />
</picture>`,
    language: "html",
    keyTakeaway: "Order `<source type>` from smallest/newest (AVIF -> WebP) down to universal fallback (`<img>` JPEG/PNG)."
  },
  {
    id: "html-css-medium-089",
    number: 89,
    topic: "Media, SVG & SEO",
    question: "How do `fetchpriority=\"high\"` and `decoding=\"async\"` optimize image loading?",
    answer: "`fetchpriority=\"high\"` tells the browser's network scheduler to elevate a critical above-the-fold LCP hero image ahead of lower-priority scripts or thumbnails. `decoding=\"async\"` lets the browser decode non-critical image bitmaps off the main rendering path without stalling text painting.",
    code: `<img src="hero.avif" alt="Hero banner" fetchpriority="high" width="1200" height="600" />`,
    language: "html",
    keyTakeaway: "Add `fetchpriority=\"high\"` (and avoid `loading=\"lazy\"`) on your primary above-the-fold LCP image."
  },
  {
    id: "html-css-medium-090",
    number: 90,
    topic: "Media, SVG & SEO",
    question: "Compare inline `<svg>` vs `<img src=\"icon.svg\">` vs SVG `<use>` sprites.",
    answer: "Inline `<svg>` allows full CSS styling (`fill: currentColor`), individual path animations, and zero extra network requests, but bloats HTML if repeated dozens of times and isn't cached separately. `<img src=\"icon.svg\">` is HTTP-cached and isolated, though internal SVG paths cannot be styled by page CSS. SVG sprites (`<svg><use href=\"sprite.svg#icon\"/></svg>`) combine HTTP caching with CSS `currentColor` styling.",
    keyTakeaway: "Use inline SVG for unique interactive graphics, `<img>` for large illustrations, and `<use>` sprites (or icon components) for repeated icons."
  },
  {
    id: "html-css-medium-091",
    number: 91,
    topic: "Media, SVG & SEO",
    question: "What do `viewBox` and `preserveAspectRatio` control on an `<svg>`?",
    answer: "`viewBox=\"min-x min-y width height\"` defines the internal coordinate system of the vector canvas, allowing the SVG to scale cleanly to any CSS `width`/`height`. `preserveAspectRatio` (default `xMidYMid meet`) acts like `object-fit` (`meet` = `contain`, `slice` = `cover`, `none` = stretch when set directly to `none`).",
    code: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
  <path d="M5 12h14" stroke="currentColor" stroke-width="2" />
</svg>`,
    language: "html",
    keyTakeaway: "Always keep a `viewBox` on SVGs so changing `width`/`height` scales the artwork instead of cropping it."
  },
  {
    id: "html-css-medium-092",
    number: 92,
    topic: "Media, SVG & SEO",
    question: "How does the `stroke-dasharray` / `stroke-dashoffset` SVG line-drawing animation technique work?",
    answer: "`stroke-dasharray` splits an SVG stroke into dashes and gaps. Setting both `stroke-dasharray` and `stroke-dashoffset` equal to the path's total length hides the stroke completely; animating `stroke-dashoffset` down to `0` smoothly 'draws' the path along its contour.",
    code: `.check-path {
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
  animation: draw 0.6s ease forwards;
}
@keyframes draw {
  to { stroke-dashoffset: 0; }
}`,
    language: "css",
    keyTakeaway: "Set `stroke-dasharray` and `stroke-dashoffset` to the path length (`path.getTotalLength()`) and animate `dashoffset` to `0`."
  },
  {
    id: "html-css-medium-093",
    number: 93,
    topic: "Media, SVG & SEO",
    question: "How do you make inline SVGs accessible for informative vs decorative icons?",
    answer: "For decorative icons inside a labeled button (`<button><svg>...</svg> Save</button>`), add `aria-hidden=\"true\"` and `focusable=\"false\"` to the `<svg>` so screen readers skip it. For standalone informative SVGs (like a chart or icon-only status), add `role=\"img\"` and either `aria-label=\"...\"` or an inner `<title>` referenced via `aria-labelledby`.",
    keyTakeaway: "Hide decorative inline icons with `aria-hidden=\"true\"`; give standalone meaningful SVGs `role=\"img\"` and an accessible title/label."
  },
  {
    id: "html-css-medium-094",
    number: 94,
    topic: "Media, SVG & SEO",
    question: "What does `<link rel=\"canonical\">` do for SEO?",
    answer: "When identical or nearly identical content is reachable at multiple URLs (e.g., with tracking query params `?utm_source=...`, trailing slashes, or print views), `<link rel=\"canonical\" href=\"https://example.com/guide\" />` tells search engines which authoritative URL should receive all ranking signals and appear in search results.",
    code: `<link rel="canonical" href="https://prepgram.dev/topics/html-css" />`,
    language: "html",
    keyTakeaway: "Use `<link rel=\"canonical\">` with an absolute URL to prevent duplicate-content SEO dilution."
  },
  {
    id: "html-css-medium-095",
    number: 95,
    topic: "Media, SVG & SEO",
    question: "What are Open Graph (`og:*`) and Twitter Card meta tags used for?",
    answer: "Open Graph (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`) and Twitter (`twitter:card=\"summary_large_image\"`) metadata tags control how links preview when shared across Slack, LinkedIn, Discord, iMessage, and X/Twitter, ensuring rich social cards instead of bare URLs.",
    code: `<meta property="og:title" content="Prepgram HTML & CSS Mastery" />
<meta property="og:description" content="300+ curated interview questions and quizzes." />
<meta property="og:image" content="https://prepgram.dev/og-card.png" />
<meta name="twitter:card" content="summary_large_image" />`,
    language: "html",
    keyTakeaway: "Always use absolute `https://` URLs for `og:image` so social scrapers can fetch preview thumbnails."
  },
  {
    id: "html-css-medium-096",
    number: 96,
    topic: "Media, SVG & SEO",
    question: "How does `<meta name=\"robots\">` differ from `robots.txt`?",
    answer: "`robots.txt` controls whether crawlers are allowed to *crawl* URL paths—ironically, blocking a URL in `robots.txt` prevents Google from reading a `noindex` meta tag on that page, so the URL can still appear in search results without a snippet. `<meta name=\"robots\" content=\"noindex, nofollow\">` allows crawling the page and explicitly forbids *indexing* it.",
    keyTakeaway: "To keep a page out of search indexes completely, allow crawling and serve `<meta name=\"robots\" content=\"noindex\">` (or `X-Robots-Tag`)."
  },
  {
    id: "html-css-medium-097",
    number: 97,
    topic: "Media, SVG & SEO",
    question: "How does JSON-LD structured data (`<script type=\"application/ld+json\">`) improve SEO?",
    answer: "JSON-LD embeds Schema.org structured metadata inside `<head>` or `<body>` without cluttering visible HTML tags. Search engines parse it to generate rich search results (star ratings, FAQs, breadcrumbs, recipes, event dates) directly in SERPs.",
    code: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "CSS Grid Guide",
  "author": { "@type": "Person", "name": "Alex Rivera" }
}
</script>`,
    language: "html",
    keyTakeaway: "JSON-LD (`application/ld+json`) decouples structured SEO schema from HTML presentation markup."
  },
  {
    id: "html-css-medium-098",
    number: 98,
    topic: "Media, SVG & SEO",
    question: "Compare `<link rel=\"preconnect\">`, `dns-prefetch`, `preload`, and `prefetch`.",
    answer: "`dns-prefetch` resolves DNS early for third-party origins. `preconnect` performs DNS + TCP + TLS handshake early for critical third-party origins (use sparingly, max 2–4 origins). `preload` high-priority fetches a resource needed on the *current* page immediately. `prefetch` low-priority fetches assets likely needed for the *next* navigation during idle time.",
    code: `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin />
<link rel="prefetch" href="/next-page-bundle.js" />`,
    language: "html",
    keyTakeaway: "`preload` is for current-page critical assets; `prefetch` is for likely next-page assets; `preconnect` warms up critical third-party connections."
  },
  {
    id: "html-css-medium-099",
    number: 99,
    topic: "Media, SVG & SEO",
    question: "Why is the `crossorigin` attribute mandatory on `<link rel=\"preload\" as=\"font\">` even for same-origin fonts?",
    answer: "By specification, browsers fetch CSS `@font-face` resources in anonymous CORS mode. If `<link rel=\"preload\" as=\"font\">` omits `crossorigin`, the preload request uses non-CORS credentials mode, causing the browser to discard the preloaded response and fetch the font a *second* time when CSS requests it.",
    code: `<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin />`,
    language: "html",
    keyTakeaway: "Always include `crossorigin` on `<link rel=\"preload\" as=\"font\">` to avoid double-downloading fonts."
  },
  {
    id: "html-css-medium-100",
    number: 100,
    topic: "Media, SVG & SEO",
    question: "How do `font-display: swap`, `optional`, and `fallback` affect FOIT vs FOUT and CLS?",
    answer: "`block` causes Flash of Invisible Text (FOIT) for up to 3 seconds. `swap` immediately renders fallback text (FOUT) and swaps to the web font whenever it arrives—great for visibility, though mismatched font metrics can trigger CLS. `fallback` waits ~100ms then swaps only within ~3s. `optional` waits ~100ms; if not cached/ready, it stays on fallback for that page load, guaranteeing zero CLS.",
    code: `@font-face {
  font-family: "Inter";
  src: url("/fonts/inter.woff2") format("woff2");
  font-display: swap;
}`,
    language: "css",
    keyTakeaway: "Use `font-display: swap` with metric-adjusted fallbacks (`size-adjust`) or `font-display: optional` to prevent FOIT and minimize CLS."
  },
  {
    id: "html-css-medium-101",
    number: 101,
    topic: "Media, SVG & SEO",
    question: "Why are variable fonts beneficial for web performance and typography?",
    answer: "Instead of downloading 6 separate static `.woff2` files for weights 300, 400, 500, 600, 700, and italic, a single variable font file interpolates continuous axes (`wght`, `wdth`, `slnt`) smoothly via standard `font-weight` or `font-variation-settings`, cutting HTTP requests and total payload size.",
    code: `@font-face {
  font-family: "InterVar";
  src: url("/fonts/inter-var.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}`,
    language: "css",
    keyTakeaway: "One variable font replaces multiple static weight files, lowering HTTP overhead while unlocking continuous weights."
  },
  {
    id: "html-css-medium-102",
    number: 102,
    topic: "Media, SVG & SEO",
    question: "What do the `contenteditable` and `spellcheck` HTML attributes control?",
    answer: "`contenteditable=\"true\"` turns any element into an in-browser editable rich-text region (supporting `\"plaintext-only\"` in modern browsers to strip pasted HTML formatting). `spellcheck=\"false\"` disables red browser squiggles on code editors, usernames, or SKU inputs.",
    keyTakeaway: "Set `spellcheck=\"false\"` on code blocks and technical identifiers; use `contenteditable=\"plaintext-only\"` when rich paste isn't desired."
  },
  {
    id: "html-css-medium-103",
    number: 103,
    topic: "Media, SVG & SEO",
    question: "How does the HTML `<template>` element work?",
    answer: "`<template>` holds client-side HTML fragments that the browser parses for syntax validity but *does not render*, *does not fetch* nested `<img>` resources for, and *does not execute* scripts inside until JavaScript clones `template.content.cloneNode(true)` and appends it into the live DOM.",
    code: `<template id="row-tpl">
  <tr><td class="name"></td><td class="role"></td></tr>
</template>`,
    language: "html",
    keyTakeaway: "`<template>` stores inert, unrendered DOM blueprints ready for fast `cloneNode(true)` instantiation."
  },
  {
    id: "html-css-medium-104",
    number: 104,
    topic: "Media, SVG & SEO",
    question: "Why have inline SVG interactive hotspots largely replaced HTML `<map>` and `<area>` image maps?",
    answer: "HTML `<map>`/`<area>` coordinates are hardcoded in fixed CSS pixels, meaning clickable regions misalign whenever an image scales responsively unless JavaScript recalculates `coords`. Inline `<svg>` overlays with `viewBox` scale clickable `<a xlink:href>`/`<path>` shapes proportionally at every viewport size.",
    keyTakeaway: "Use responsive inline SVGs instead of pixel-locked `<map>`/`<area>` tags for interactive diagrams."
  },
  {
    id: "html-css-medium-105",
    number: 105,
    topic: "Media, SVG & SEO",
    question: "What does the CSS `color-scheme: light dark` property change automatically?",
    answer: "Declaring `color-scheme: light dark` on `:root` (or `<meta name=\"color-scheme\" content=\"light dark\">`) tells the browser the page supports both themes, so native scrollbars, form inputs, `<select>` popups, checkboxes, and `Canvas`/`CanvasText` system colors automatically adapt to the OS dark/light preference.",
    code: `:root {
  color-scheme: light dark;
}`,
    language: "css",
    keyTakeaway: "Adding `color-scheme: light dark` prevents bright white native scrollbars and form inputs from clashing with dark mode UIs."
  }
];
