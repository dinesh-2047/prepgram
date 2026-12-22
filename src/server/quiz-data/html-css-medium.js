export const MCQS = [
  {
    id: "html-css-medium-mcq-001",
    number: 1,
    refQuestionId: "html-css-medium-001",
    topic: "ARIA & Accessibility",
    question: "According to the First Rule of ARIA, when should you use `<div role=\"button\" tabindex=\"0\">` instead of `<button>`?",
    options: [
      "Whenever you want to remove default browser padding",
      "Whenever the button sits inside a `<nav>` landmark",
      "Only when native HTML `<button>` cannot achieve the required semantics or behavior",
      "Always, because ARIA roles override native HTML accessibility"
    ],
    correctIndex: 2,
    explanation: "The First Rule of ARIA says to always prefer native semantic HTML (`<button>`) over custom ARIA roles whenever possible."
  },
  {
    id: "html-css-medium-mcq-002",
    number: 2,
    refQuestionId: "html-css-medium-002",
    topic: "ARIA & Accessibility",
    question: "In this HTML, what accessible name does a screen reader announce for the `<input>`?",
    code: `<span id="alt-name">Work Email</span>
<label for="email">Personal Email</label>
<input id="email" aria-label="Primary Email" aria-labelledby="alt-name" />`,
    language: "html",
    options: [
      "\"Personal Email\"",
      "\"Primary Email\"",
      "\"Work Email Primary Email Personal Email\"",
      "\"Work Email\""
    ],
    correctIndex: 3,
    explanation: "Accessible name precedence gives highest priority to `aria-labelledby`, overriding both `aria-label` and native `<label>`."
  },
  {
    id: "html-css-medium-mcq-003",
    number: 3,
    refQuestionId: "html-css-medium-003",
    topic: "ARIA & Accessibility",
    question: "Which ARIA attribute links a form input to supplemental hint or validation error text (while keeping its primary label intact)?",
    options: [
      "`aria-describedby`",
      "`aria-labelledby`",
      "`aria-controls`",
      "`aria-owns`"
    ],
    correctIndex: 0,
    explanation: "`aria-describedby` attaches secondary descriptive text (hints/errors) without replacing the element's primary accessible name."
  },
  {
    id: "html-css-medium-mcq-004",
    number: 4,
    refQuestionId: "html-css-medium-004",
    topic: "ARIA & Accessibility",
    question: "What happens if you apply `aria-hidden=\"true\"` to a visible `<button>` that remains in the Tab order?",
    options: [
      "The browser automatically removes the button from keyboard Tab navigation",
      "Keyboard users can focus an invisible-to-screen-reader button, leaving assistive tech users confused",
      "The button becomes `display: none` visually",
      "Clicking the button no longer fires `onclick`"
    ],
    correctIndex: 1,
    explanation: "`aria-hidden=\"true\"` hides an element from the accessibility tree without disabling Tab focus—use the `inert` attribute to disable both focus and AT access safely."
  },
  {
    id: "html-css-medium-mcq-005",
    number: 5,
    refQuestionId: "html-css-medium-005",
    topic: "ARIA & Accessibility",
    question: "Which ARIA live region setting announces non-urgent toast notifications after the screen reader finishes its current speech?",
    options: [
      "`aria-live=\"assertive\"`",
      "`aria-live=\"off\"`",
      "`aria-live=\"polite\"`",
      "`aria-live=\"eager\"`"
    ],
    correctIndex: 2,
    explanation: "`aria-live=\"polite\"` (or `role=\"status\"`) queues announcements until the user is idle instead of interrupting mid-sentence."
  },
  {
    id: "html-css-medium-mcq-006",
    number: 6,
    refQuestionId: "html-css-medium-006",
    topic: "ARIA & Accessibility",
    question: "Where should `aria-expanded=\"true|false\"` be placed on an accessible accordion widget?",
    options: [
      "On the outer `<div>` wrapper",
      "On the collapsible content panel",
      "On `<body>`",
      "On the toggle `<button>` trigger itself"
    ],
    correctIndex: 3,
    explanation: "`aria-expanded` belongs on the interactive control (`<button>`) that expands or collapses the target panel."
  },
  {
    id: "html-css-medium-mcq-007",
    number: 7,
    refQuestionId: "html-css-medium-007",
    topic: "ARIA & Accessibility",
    question: "Why is `aria-current=\"page\"` better than only adding `.active` to the current navigation link?",
    options: [
      "Screen readers announce it as the current page, and CSS can also style `[aria-current=\"page\"]` directly",
      "It prevents the browser from reloading the page on click",
      "It automatically injects a skip link into `<header>`",
      "It raises CSS specificity to `(1, 0, 0)`"
    ],
    correctIndex: 0,
    explanation: "`aria-current=\"page\"` communicates active navigation state to assistive technologies and serves as a single-source-of-truth CSS hook."
  },
  {
    id: "html-css-medium-mcq-008",
    number: 8,
    refQuestionId: "html-css-medium-008",
    topic: "ARIA & Accessibility",
    question: "Why can't `.sr-only` simply use `display: none` or `visibility: hidden`?",
    options: [
      "`display: none` is deprecated in CSS3",
      "`display: none` and `visibility: hidden` hide text from screen readers as well as sighted users",
      "`visibility: hidden` collapses width to 0px",
      "`display: none` breaks `clamp()` typography"
    ],
    correctIndex: 1,
    explanation: "Both `display: none` and `visibility: hidden` exclude elements from the accessibility tree, so screen readers would not read them."
  },
  {
    id: "html-css-medium-mcq-009",
    number: 9,
    refQuestionId: "html-css-medium-010",
    topic: "ARIA & Accessibility",
    question: "How does `:focus-visible` improve upon `:focus` for button styling?",
    options: [
      "`:focus-visible` forces focus rings to stay visible even when unfocused",
      "`:focus-visible` activates only on mouse hover",
      "`:focus-visible` shows focus outlines primarily during keyboard/non-pointer navigation while suppressing them on mouse clicks",
      "`:focus-visible` matches parent containers when any child is focused"
    ],
    correctIndex: 2,
    explanation: "`:focus-visible` uses browser input-modality heuristics so keyboard users see clear focus rings without distracting mouse click outlines."
  },
  {
    id: "html-css-medium-mcq-010",
    number: 10,
    refQuestionId: "html-css-medium-011",
    topic: "ARIA & Accessibility",
    question: "In the roving `tabindex` pattern for a horizontal toolbar, what `tabindex` values are assigned?",
    options: [
      "`tabindex=\"1\"` on the first button and `tabindex=\"2\"` on the second",
      "`tabindex=\"0\"` on every button in the toolbar",
      "`tabindex=\"-1\"` on all buttons including the active one",
      "`tabindex=\"0\"` on the single currently active button and `tabindex=\"-1\"` on all other toolbar buttons"
    ],
    correctIndex: 3,
    explanation: "Roving `tabindex` keeps one `tabindex=\"0\"` entry point for Tab while using Arrow keys to swap `0`/`-1` and call `.focus()`."
  },
  {
    id: "html-css-medium-mcq-011",
    number: 11,
    refQuestionId: "html-css-medium-013",
    topic: "ARIA & Accessibility",
    question: "What is the minimum WCAG 2.1 AA contrast ratio for normal body text against its background?",
    options: [
      "`4.5:1`",
      "`3:1`",
      "`7:1`",
      "`2.5:1`"
    ],
    correctIndex: 0,
    explanation: "WCAG 2.1 AA requires at least `4.5:1` for normal text and `3:1` for large text and non-text UI components/graphics."
  },
  {
    id: "html-css-medium-mcq-012",
    number: 12,
    refQuestionId: "html-css-medium-014",
    topic: "ARIA & Accessibility",
    question: "Which CSS media query detects users who requested minimal animations in OS accessibility settings?",
    options: [
      "`@media (motion: none)`",
      "`@media (prefers-reduced-motion: reduce)`",
      "`@media (animation-state: paused)`",
      "`@media (forced-motion: off)`"
    ],
    correctIndex: 1,
    explanation: "`@media (prefers-reduced-motion: reduce)` lets developers disable or tone down parallax and spatial motion for vestibular safety."
  },
  {
    id: "html-css-medium-mcq-013",
    number: 13,
    refQuestionId: "html-css-medium-017",
    topic: "ARIA & Accessibility",
    question: "Which ARIA attribute belongs on a `role=\"tab\"` element to indicate whether it is currently open?",
    options: [
      "`aria-checked`",
      "`aria-pressed`",
      "`aria-selected`",
      "`aria-current`"
    ],
    correctIndex: 2,
    explanation: "Tabs inside a `tablist` use `aria-selected=\"true|false\"` (`aria-pressed` is for toggle buttons; `aria-checked` is for checkboxes/switches)."
  },
  {
    id: "html-css-medium-mcq-014",
    number: 14,
    refQuestionId: "html-css-medium-019",
    topic: "Responsive Design",
    question: "Why is `font-size: clamp(1rem, 2.5vw, 2rem)` an accessibility risk compared to `clamp(1rem, 0.75rem + 1.5vw, 2rem)`?",
    options: [
      "Pure `vw` units are invalid inside `clamp()`",
      "Adding `rem` and `vw` forces GPU compositing",
      "`2.5vw` ignores `max-width` media queries",
      "A pure `vw` preferred value does not scale when a user zooms in up to 200%, potentially failing WCAG text-resize criteria"
    ],
    correctIndex: 3,
    explanation: "Viewport `vw` units stay fixed to viewport width during browser text zoom; blending a `rem` component ensures user zoom scales the font."
  },
  {
    id: "html-css-medium-mcq-015",
    number: 15,
    refQuestionId: "html-css-medium-020",
    topic: "Responsive Design",
    question: "What does `width: min(100% - 2rem, 64rem);` accomplish?",
    options: [
      "Acts as `width: calc(100% - 2rem)` on narrow screens and caps at `max-width: 64rem` on wide screens",
      "Sets minimum width to `64rem`",
      "Subtracts `64rem` from `100%` on mobile",
      "Triggers a syntax error because `calc()` is omitted"
    ],
    correctIndex: 0,
    explanation: "`min()` accepts math expressions directly without wrapping in `calc()` and selects the smaller of `100% - 2rem` or `64rem`."
  },
  {
    id: "html-css-medium-mcq-016",
    number: 16,
    refQuestionId: "html-css-medium-021",
    topic: "Responsive Design",
    question: "Why does `width: calc(100%-32px);` fail to apply in CSS?",
    options: [
      "`calc()` cannot mix `%` and `px`",
      "Missing whitespace around the `-` operator inside `calc()` makes `-32px` parse as a negative token",
      "`calc()` requires `var()` arguments",
      "`100%` must come second in subtraction"
    ],
    correctIndex: 1,
    explanation: "Inside `calc()`, `+` and `-` must have whitespace on both sides (`calc(100% - 32px)`) to be parsed as binary operators."
  },
  {
    id: "html-css-medium-mcq-017",
    number: 17,
    refQuestionId: "html-css-medium-022",
    topic: "Responsive Design",
    question: "Which viewport unit stays locked to the *smallest* mobile viewport height (when browser URL/navigation bars are expanded), avoiding scroll jump?",
    options: [
      "`100vh`",
      "`100lvh`",
      "`100svh`",
      "`100vmin`"
    ],
    correctIndex: 2,
    explanation: "`svh` (Small Viewport Height) matches the viewport with dynamic browser toolbars visible, preventing initial clipping and scroll-time resizing."
  },
  {
    id: "html-css-medium-mcq-018",
    number: 18,
    refQuestionId: "html-css-medium-023",
    topic: "Responsive Design",
    question: "Which Media Queries Level 4 expression correctly targets viewports from `600px` up to (but excluding) `1024px`?",
    options: [
      "`@media (600px > width > 1024px)`",
      "`@media (width: 600px..1024px)`",
      "`@media (min-width: 600px < 1024px)`",
      "`@media (600px <= width < 1024px)`"
    ],
    correctIndex: 3,
    explanation: "Media Queries Level 4 supports chained range comparisons like `(600px <= width < 1024px)`."
  },
  {
    id: "html-css-medium-mcq-019",
    number: 19,
    refQuestionId: "html-css-medium-024",
    topic: "Responsive Design",
    question: "Why wrap hover-only micro-interactions inside `@media (hover: hover) and (pointer: fine)`?",
    options: [
      "To prevent 'sticky hover' states on touchscreens where tapping emulates `:hover`",
      "Because `:hover` throws errors on mobile Safari otherwise",
      "To enable `cursor: pointer` on iOS",
      "To double animation framerate on desktops"
    ],
    correctIndex: 0,
    explanation: "Touch devices often leave `:hover` active after a tap until the user taps elsewhere; `(hover: hover)` restricts hover styles to true hover-capable pointers."
  },
  {
    id: "html-css-medium-mcq-020",
    number: 20,
    refQuestionId: "html-css-medium-026",
    topic: "Responsive Design",
    question: "In a right-to-left (RTL) Arabic layout (`dir=\"rtl\"`), which physical side does `margin-inline-start: 1rem;` apply to?",
    options: [
      "Left side",
      "Right side",
      "Top side",
      "Bottom side"
    ],
    correctIndex: 1,
    explanation: "`inline-start` maps to the start of the text reading direction: left in LTR and right in RTL."
  },
  {
    id: "html-css-medium-mcq-021",
    number: 21,
    refQuestionId: "html-css-medium-027",
    topic: "Responsive Design",
    question: "When clicking `<a href=\"#pricing\">`, the `#pricing` heading lands hidden underneath a `64px` fixed navbar. Which CSS property on `#pricing` fixes this?",
    options: [
      "`margin-top: 80px;`",
      "`top: 80px;`",
      "`scroll-margin-top: 80px;`",
      "`overscroll-behavior: 80px;`"
    ],
    correctIndex: 2,
    explanation: "`scroll-margin-top` adds scroll-snap/anchor-jump offset above the target element without altering its normal layout spacing."
  },
  {
    id: "html-css-medium-mcq-022",
    number: 22,
    refQuestionId: "html-css-medium-028",
    topic: "Responsive Design",
    question: "Which pair of properties enables native horizontal CSS Scroll Snap on a carousel and its child cards?",
    options: [
      "`snap-x: mandatory` on container; `snap-align: center` on children",
      "`overflow: snap` on container; `scroll-position: center` on children",
      "`scroll-behavior: snap` on container; `align-self: snap` on children",
      "`scroll-snap-type: x mandatory` on container; `scroll-snap-align: center` on children"
    ],
    correctIndex: 3,
    explanation: "The scroll container receives `scroll-snap-type` (`x`/`y` + `mandatory`/`proximity`), and children specify `scroll-snap-align`."
  },
  {
    id: "html-css-medium-mcq-023",
    number: 23,
    refQuestionId: "html-css-medium-029",
    topic: "Responsive Design",
    question: "What does `overscroll-behavior: contain` prevent inside a scrollable sidebar drawer?",
    options: [
      "Scroll chaining—reaching the bottom of the drawer won't scroll the main `<body>` behind it",
      "Horizontal overflow inside flexbox children",
      "Sticky headers inside the drawer",
      "Mouse wheel events inside the drawer"
    ],
    correctIndex: 0,
    explanation: "`overscroll-behavior: contain` stops scroll momentum from propagating upward into outer scroll ancestors."
  },
  {
    id: "html-css-medium-mcq-024",
    number: 24,
    refQuestionId: "html-css-medium-032",
    topic: "Responsive Design",
    question: "Why is `max-width: 65ch;` frequently set on article `<p>` blocks?",
    options: [
      "It forces exactly 65 characters per line",
      "`ch` scales with the font's `0` glyph width to maintain a readable ~60–75 character line measure",
      "`ch` equals `1%` of viewport height",
      "It triggers `text-wrap: balance` automatically"
    ],
    correctIndex: 1,
    explanation: "`1ch` is the width of the `0` character in the current font, making `65ch` a font-adaptive measure for comfortable reading."
  },
  {
    id: "html-css-medium-mcq-025",
    number: 25,
    refQuestionId: "html-css-medium-033",
    topic: "CSS Grid & Flexbox",
    question: "What happens when a Grid container uses `grid-template-columns: 50% 50%; gap: 24px;`?",
    options: [
      "The browser shrinks each column by `12px` so they fit inside 100%",
      "The gap collapses to `0px` automatically",
      "The columns overflow the container horizontally by `24px` (use `1fr 1fr` instead)",
      "CSS Grid ignores `gap` when percentages are used"
    ],
    correctIndex: 2,
    explanation: "Percentage tracks resolve against the full container width *without* subtracting `gap`; `1fr 1fr` divides remaining free space *after* subtracting `gap`."
  },
  {
    id: "html-css-medium-mcq-026",
    number: 26,
    refQuestionId: "html-css-medium-034",
    topic: "CSS Grid & Flexbox",
    question: "In `grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))` with only 2 cards inside a `1200px` container, how do the 2 cards size?",
    options: [
      "Each card stays `250px` wide leaving empty space on the right",
      "Both cards stack vertically",
      "The grid shrinks to `500px` total width",
      "Empty implicit tracks collapse to `0`, and the 2 cards stretch evenly to ~`600px` each"
    ],
    correctIndex: 3,
    explanation: "`auto-fit` collapses empty tracks to zero so existing items expand to fill the row, whereas `auto-fill` keeps empty `250px` slots reserved."
  },
  {
    id: "html-css-medium-mcq-027",
    number: 27,
    refQuestionId: "html-css-medium-035",
    topic: "CSS Grid & Flexbox",
    question: "Inside `grid-template-areas`, what character represents an intentionally empty grid cell?",
    options: [
      "A period (`.`)",
      "A hyphen (`-`)",
      "An underscore (`_`)",
      "`null`"
    ],
    correctIndex: 0,
    explanation: "One or more consecutive periods (`.` or `...`) denote an empty cell in `grid-template-areas`."
  },
  {
    id: "html-css-medium-mcq-028",
    number: 28,
    refQuestionId: "html-css-medium-036",
    topic: "CSS Grid & Flexbox",
    question: "In a 4-column explicit CSS Grid, what does `grid-column: 1 / -1;` do on a child item?",
    options: [
      "Places the item in column 1 only",
      "Spans the item across all 4 explicit columns from the start line to the final end line",
      "Hides the item behind column 1",
      "Reverses the column order"
    ],
    correctIndex: 1,
    explanation: "Grid line `1` is the first explicit start line and `-1` is the final explicit end line, so `1 / -1` spans the entire explicit row."
  },
  {
    id: "html-css-medium-mcq-029",
    number: 29,
    refQuestionId: "html-css-medium-038",
    topic: "CSS Grid & Flexbox",
    question: "In CSS Grid, what is the difference between `place-items: center` and `place-content: center`?",
    options: [
      "They are identical aliases",
      "`place-content` aligns items inside each cell; `place-items` centers the grid tracks",
      "`place-items` aligns grid items inside their cells; `place-content` aligns the whole grid track group within a larger container",
      "`place-items` only works in Flexbox"
    ],
    correctIndex: 2,
    explanation: "`place-items` (`align-items` + `justify-items`) controls item alignment inside each cell; `place-content` aligns the entire track block inside the container."
  },
  {
    id: "html-css-medium-mcq-030",
    number: 30,
    refQuestionId: "html-css-medium-039",
    topic: "CSS Grid & Flexbox",
    question: "What layout effect does this CSS produce on `.banner` children?",
    code: `.banner { display: grid; }
.banner > * { grid-area: 1 / 1; }`,
    language: "css",
    options: [
      "Places children side-by-side in equal columns",
      "Hides all children except the first",
      "Offsets each child diagonally",
      "Stacks all direct children on top of each other in cell (1, 1) while keeping container height in flow"
    ],
    correctIndex: 3,
    explanation: "Assigning multiple grid items to `grid-area: 1 / 1` layers them in the exact same grid cell without `position: absolute`."
  },
  {
    id: "html-css-medium-mcq-031",
    number: 31,
    refQuestionId: "html-css-medium-041",
    topic: "CSS Grid & Flexbox",
    question: "A flex item containing a long unbroken URL overflows its container even though `text-overflow: ellipsis` is set. What single declaration on that flex item fixes it?",
    options: [
      "`min-width: 0;`",
      "`flex-grow: 0;`",
      "`align-self: stretch;`",
      "`flex-wrap: nowrap;`"
    ],
    correctIndex: 0,
    explanation: "Flex items and `1fr` grid items default to `min-width: auto`, preventing shrinking below intrinsic text width until `min-width: 0` is applied."
  },
  {
    id: "html-css-medium-mcq-032",
    number: 32,
    refQuestionId: "html-css-medium-042",
    topic: "CSS Grid & Flexbox",
    question: "Why is using CSS `order` on interactive flex items discouraged for major layout rearrangement?",
    options: [
      "CSS `order` only accepts negative integers",
      "Visual order changes while DOM tab order and screen-reader reading order stay unchanged, disorienting keyboard users",
      "`order` disables `flex-shrink`",
      "`order` is not supported in CSS Grid"
    ],
    correctIndex: 1,
    explanation: "Reordering visually with CSS `order` (or `row-reverse`) disconnects visual sequence from Tab focus order."
  },
  {
    id: "html-css-medium-mcq-033",
    number: 33,
    refQuestionId: "html-css-medium-043",
    topic: "CSS Grid & Flexbox",
    question: "When does `align-content` have an effect inside a Flexbox container?",
    options: [
      "On single-line flex containers with 1 item",
      "Only when `flex-direction: column`",
      "Only on multi-line wrapped flex containers (`flex-wrap: wrap`) with extra cross-axis space",
      "Never—`align-content` is exclusive to CSS Grid"
    ],
    correctIndex: 2,
    explanation: "In Flexbox, `align-content` distributes space between multiple wrapped flex lines and does nothing when `flex-wrap: nowrap`."
  },
  {
    id: "html-css-medium-mcq-034",
    number: 34,
    refQuestionId: "html-css-medium-045",
    topic: "CSS Grid & Flexbox",
    question: "In a horizontal flex navbar containing 4 links, applying `margin-inline-start: auto` to the 3rd link does what?",
    options: [
      "Centers the 3rd link in the navbar",
      "Makes the 3rd link stretch to `100%` width",
      "Collapses the gap between links 1 and 2",
      "Pushes the 3rd and 4th links to the far end of the navbar, splitting the row into two groups"
    ],
    correctIndex: 3,
    explanation: "Auto margins inside Flexbox consume all available free space before `justify-content` runs, splitting items cleanly left and right."
  },
  {
    id: "html-css-medium-mcq-035",
    number: 35,
    refQuestionId: "html-css-medium-046",
    topic: "CSS Grid & Flexbox",
    question: "Which CSS Grid template keeps a footer pinned to the bottom on short pages while growing naturally on tall pages?",
    code: `.layout {
  display: grid;
  min-height: 100svh;
  /* Which template? */
}`,
    language: "css",
    options: [
      "`grid-template-rows: auto 1fr auto;`",
      "`grid-template-rows: 1fr 1fr 1fr;`",
      "`grid-template-columns: auto 1fr auto;`",
      "`grid-template-rows: 100px auto 100px;`"
    ],
    correctIndex: 0,
    explanation: "`auto 1fr auto` sizes header and footer to their content while `<main>` (`1fr`) absorbs any leftover viewport height."
  },
  {
    id: "html-css-medium-mcq-036",
    number: 36,
    refQuestionId: "html-css-medium-049",
    topic: "CSS Grid & Flexbox",
    question: "What is the initial main-axis basis of `.item` before free space distribution in this CSS?",
    code: `.row { display: flex; }
.item {
  width: 200px;
  flex-basis: 120px;
}`,
    language: "css",
    options: [
      "`200px`",
      "`120px` (in `row` direction, non-`auto` `flex-basis` overrides `width`)",
      "`320px`",
      "`0px`"
    ],
    correctIndex: 1,
    explanation: "When `flex-basis` is set to a value other than `auto`, it takes precedence over `width` (in `row` mode) or `height` (in `column` mode)."
  },
  {
    id: "html-css-medium-mcq-037",
    number: 37,
    refQuestionId: "html-css-medium-051",
    topic: "CSS Grid & Flexbox",
    question: "Which CSS property prevents a card inside a CSS multi-column (`columns: 3`) layout from splitting in half across two columns?",
    options: [
      "`overflow: hidden;`",
      "`column-span: none;`",
      "`break-inside: avoid;`",
      "`white-space: nowrap;`"
    ],
    correctIndex: 2,
    explanation: "`break-inside: avoid` instructs multi-column and print engines not to fragment an element's box across column or page breaks."
  },
  {
    id: "html-css-medium-mcq-038",
    number: 38,
    refQuestionId: "html-css-medium-053",
    topic: "Specificity & Cascade",
    question: "What is the specificity of `:where(#sidebar, .card) > p`?",
    options: [
      "`(1, 0, 1)`",
      "`(1, 1, 1)`",
      "`(0, 1, 1)`",
      "`(0, 0, 1)` (because `:where()` contributes zero specificity)"
    ],
    correctIndex: 3,
    explanation: "`:where()` always has `0` specificity regardless of IDs inside it, leaving only `p` `(0, 0, 1)`."
  },
  {
    id: "html-css-medium-mcq-039",
    number: 39,
    refQuestionId: "html-css-medium-053",
    topic: "Specificity & Cascade",
    question: "What is the specificity of `:is(#hero, .card) p` when matching `<div class=\"card\"><p>Text</p></div>`?",
    options: [
      "`(1, 0, 1)`—`:is()` always adopts the highest specificity of any selector in its list",
      "`(0, 1, 1)`—it uses only the branch that matched",
      "`(0, 0, 1)`",
      "`(1, 1, 1)`"
    ],
    correctIndex: 0,
    explanation: "Unlike `:where()`, `:is()` takes the highest specificity among all arguments in its list (`#hero` = `1,0,0`), even when `.card` is the branch that matched."
  },
  {
    id: "html-css-medium-mcq-040",
    number: 40,
    refQuestionId: "html-css-medium-055",
    topic: "Specificity & Cascade",
    question: "What does `li:nth-child(2 of .highlight)` select?",
    options: [
      "The 2nd `<li>` child only if it happens to have `.highlight`",
      "The 2nd `<li>` among the subset of siblings matching `.highlight`",
      "Every 2nd child inside `.highlight`",
      "It is invalid CSS syntax"
    ],
    correctIndex: 1,
    explanation: "The `of S` selector list inside `:nth-child()` filters siblings by `.highlight` first before applying the index `2`."
  },
  {
    id: "html-css-medium-mcq-041",
    number: 41,
    refQuestionId: "html-css-medium-056",
    topic: "Specificity & Cascade",
    question: "Why does `.box:empty` fail to match `<div class=\"box\">  </div>`?",
    options: [
      "Class selectors cannot combine with `:empty`",
      "`:empty` only works on `<input>` elements",
      "The spaces inside the `<div>` create a whitespace text node, so the element is not empty",
      "`:empty` ignores HTML comments too and fails on `<div>`"
    ],
    correctIndex: 2,
    explanation: "Even whitespace/newlines between opening and closing tags constitute a text node, preventing `:empty` from matching (HTML comments are ignored)."
  },
  {
    id: "html-css-medium-mcq-042",
    number: 42,
    refQuestionId: "html-css-medium-057",
    topic: "Specificity & Cascade",
    question: "Why is `:user-invalid` preferred over `:invalid` for styling error borders on `required` inputs?",
    options: [
      "`:user-invalid` validates passwords against leaked databases",
      "`:invalid` cannot match `<input type=\"email\">`",
      "`:user-invalid` automatically prints error text below the input",
      "`:user-invalid` triggers only after the user interacts with the field, avoiding red error outlines on initial page load"
    ],
    correctIndex: 3,
    explanation: "`:invalid` matches empty `required` inputs immediately on load; `:user-invalid` waits until user interaction."
  },
  {
    id: "html-css-medium-mcq-043",
    number: 43,
    refQuestionId: "html-css-medium-058",
    topic: "Specificity & Cascade",
    question: "How do you put an `<input type=\"checkbox\">` into the `:indeterminate` state?",
    options: [
      "Via JavaScript: `checkbox.indeterminate = true;`",
      "Via HTML attribute: `<input type=\"checkbox\" indeterminate />`",
      "Via CSS: `input { state: indeterminate; }`",
      "By setting `value=\"null\"`"
    ],
    correctIndex: 0,
    explanation: "There is no `indeterminate` HTML attribute—it is strictly a DOM property set via JavaScript."
  },
  {
    id: "html-css-medium-mcq-044",
    number: 44,
    refQuestionId: "html-css-medium-060",
    topic: "Specificity & Cascade",
    question: "Which pseudo-element styles the dimmed overlay behind a `<dialog>` opened with `showModal()`?",
    options: [
      "`dialog::after`",
      "`dialog::backdrop`",
      "`dialog::overlay`",
      "`dialog::mask`"
    ],
    correctIndex: 1,
    explanation: "`::backdrop` is the top-layer pseudo-element rendered immediately beneath a modal `<dialog>` or fullscreen element."
  },
  {
    id: "html-css-medium-mcq-045",
    number: 45,
    refQuestionId: "html-css-medium-061",
    topic: "Specificity & Cascade",
    question: "Which CSS property initializes a CSS Counter before `counter-increment` and `counter()` are used?",
    options: [
      "`counter-init`",
      "`counter-start`",
      "`counter-reset`",
      "`counter-set-zero`"
    ],
    correctIndex: 2,
    explanation: "`counter-reset: section;` creates/resets a named counter scope on an ancestor container."
  },
  {
    id: "html-css-medium-mcq-046",
    number: 46,
    refQuestionId: "html-css-medium-063",
    topic: "Specificity & Cascade",
    question: "In this layered CSS, what color is `<h1 id=\"title\" class=\"hero\">`?",
    code: `@layer base, components;

h1 { color: green; }

@layer components {
  #title.hero { color: crimson; }
}`,
    language: "css",
    options: [
      "Crimson, because `#title.hero` has much higher specificity",
      "Crimson, because `@layer components` appears later in the file",
      "Default black, because conflicting layers cancel",
      "Green, because unlayered rules take priority over all `@layer` rules"
    ],
    correctIndex: 3,
    explanation: "Unlayered normal rules sit in an implicit highest-priority tier above every named `@layer`, beating even `#title.hero` inside `@layer components`."
  },
  {
    id: "html-css-medium-mcq-047",
    number: 47,
    refQuestionId: "html-css-medium-064",
    topic: "Specificity & Cascade",
    question: "How does `all: revert` differ from `all: unset` on a `<button>`?",
    options: [
      "`all: revert` preserves browser user-agent button defaults (cursor, inline-block, border/bg), whereas `all: unset` strips them to CSS initial values",
      "`all: unset` keeps user-agent defaults; `all: revert` strips them",
      "`all: revert` only resets `color` and `font`",
      "They are completely identical on `<button>`"
    ],
    correctIndex: 0,
    explanation: "`all: revert` rolls author styles back to the browser's user-agent stylesheet; `all: unset` resets non-inherited properties to spec `initial` (turning `display` into `inline`)."
  },
  {
    id: "html-css-medium-mcq-048",
    number: 48,
    refQuestionId: "html-css-medium-065",
    topic: "Specificity & Cascade",
    question: "In an HTML document, what is the computed `background-color` of `<html>` given these rules?",
    code: `:root { background-color: navy; }
html  { background-color: teal; }`,
    language: "css",
    options: [
      "`teal`, because `html` appears second",
      "`navy`, because `:root` has pseudo-class specificity `(0, 1, 0)` vs `html` `(0, 0, 1)`",
      "Transparent",
      "Browser default white"
    ],
    correctIndex: 1,
    explanation: "`:root` is a pseudo-class (`0, 1, 0`), which beats type selector `html` (`0, 0, 1`) regardless of source order."
  },
  {
    id: "html-css-medium-mcq-049",
    number: 49,
    refQuestionId: "html-css-medium-067",
    topic: "Specificity & Cascade",
    question: "Which CSS property tints native `<input type=\"checkbox\">`, `radio`, `range`, and `<progress>` controls with your brand color?",
    options: [
      "`color-scheme`",
      "`tint-color`",
      "`accent-color`",
      "`caret-color`"
    ],
    correctIndex: 2,
    explanation: "`accent-color` styles native form controls automatically while preserving OS accessibility and checkmark contrast."
  },
  {
    id: "html-css-medium-mcq-050",
    number: 50,
    refQuestionId: "html-css-medium-069",
    topic: "Variables & Animation",
    question: "What color renders on `.text` in the snippet below?",
    code: `:root { --accent: 123px; }
.text { color: var(--accent, blue); }`,
    language: "css",
    options: [
      "`blue`, because `123px` is invalid for `color`",
      "Red error highlight",
      "Purple",
      "Inherited/initial color (`black`), because `--accent` IS defined so the `blue` fallback is NOT used, making `color: 123px` invalid at computed-value time"
    ],
    correctIndex: 3,
    explanation: "Fallbacks in `var(--x, fallback)` only trigger when `--x` is undefined; if `--x` holds an invalid value for that property, the property falls back to `inherit`/`initial`."
  },
  {
    id: "html-css-medium-mcq-051",
    number: 51,
    refQuestionId: "html-css-medium-071",
    topic: "Variables & Animation",
    question: "Which capability is unique to CSS Custom Properties (`--var`) compared to Sass variables (`$var`)?",
    options: [
      "Updating values dynamically at runtime via `@media` queries, DOM inheritance, or `element.style.setProperty()`",
      "Performing arithmetic inside stylesheets",
      "Sharing color constants across files",
      "Zero syntax errors during compilation"
    ],
    correctIndex: 0,
    explanation: "Sass variables compile away at build time; CSS Custom Properties remain live in the browser DOM/CSSOM at runtime."
  },
  {
    id: "html-css-medium-mcq-052",
    number: 52,
    refQuestionId: "html-css-medium-072",
    topic: "Variables & Animation",
    question: "Why should you list explicit properties like `transition: transform 200ms, opacity 200ms` instead of `transition: all 200ms`?",
    options: [
      "`transition: all` disables GPU acceleration",
      "`transition: all` watches every animatable property and can accidentally animate layout or theme switches unexpectedly",
      "`transition: all` only transitions `color`",
      "`transition: all` ignores `cubic-bezier()`"
    ],
    correctIndex: 1,
    explanation: "Listing exact properties prevents unintended animations on resize, theme toggling, or inherited property changes."
  },
  {
    id: "html-css-medium-mcq-053",
    number: 53,
    refQuestionId: "html-css-medium-073",
    topic: "Variables & Animation",
    question: "Which timing function jumps abruptly through discrete frames (ideal for sprite sheets or blinking cursors)?",
    options: [
      "`ease-in-out`",
      "`cubic-bezier(0.4, 0, 0.2, 1)`",
      "`steps(4, end)`",
      "`linear`"
    ],
    correctIndex: 2,
    explanation: "`steps()` divides an animation or transition into discrete non-interpolated steps."
  },
  {
    id: "html-css-medium-mcq-054",
    number: 54,
    refQuestionId: "html-css-medium-074",
    topic: "Variables & Animation",
    question: "How does the CSS Grid `0fr -> 1fr` accordion trick animate a panel smoothly without knowing its pixel height?",
    options: [
      "Setting `height: 0fr` to `height: 1fr` on a block `<div>`",
      "Setting `flex-grow: 0` to `flex-grow: 1` on `<body>`",
      "Setting `max-height: 9999px` with `steps(10)`",
      "Setting `display: grid; grid-template-rows: 0fr;` transitioning to `1fr`, with `overflow: hidden` on the single inner child"
    ],
    correctIndex: 3,
    explanation: "Grid tracks cleanly interpolate `0fr` to `1fr`, smoothly collapsing or expanding the inner `overflow: hidden` child to its intrinsic height."
  },
  {
    id: "html-css-medium-mcq-055",
    number: 55,
    refQuestionId: "html-css-medium-076",
    topic: "Variables & Animation",
    question: "Which `animation-fill-mode` value retains the `100%` final keyframe styles after an animation finishes?",
    options: [
      "`forwards`",
      "`backwards`",
      "`none`",
      "`infinite`"
    ],
    correctIndex: 0,
    explanation: "`forwards` keeps the final keyframe styles applied after completion; `backwards` applies the `0%` frame during `animation-delay`; `both` does both."
  },
  {
    id: "html-css-medium-mcq-056",
    number: 56,
    refQuestionId: "html-css-medium-078",
    topic: "Variables & Animation",
    question: "Do `.box-a` and `.box-b` end up in the exact same final position on screen?",
    code: `.box-a { transform: translateX(100px) rotate(90deg); }
.box-b { transform: rotate(90deg) translateX(100px); }`,
    language: "css",
    options: [
      "Yes, `transform` functions are commutative",
      "No—`.box-a` moves 100px right then rotates; `.box-b` rotates 90° first and translates 100px downward along its rotated X-axis",
      "Yes, because `rotate(90deg)` always runs last",
      "`.box-b` is invalid because `rotate` cannot precede `translateX`"
    ],
    correctIndex: 1,
    explanation: "Matrix transforms are non-commutative: rotating first turns the local X-axis downward by 90°, so `translateX(100px)` moves vertically."
  },
  {
    id: "html-css-medium-mcq-057",
    number: 57,
    refQuestionId: "html-css-medium-079",
    topic: "Variables & Animation",
    question: "Why is animating `transform: translateX(200px)` dramatically smoother than animating `left: 200px`?",
    options: [
      "`left` only updates at 30fps",
      "`left` cannot be used with `cubic-bezier()`",
      "`transform` and `opacity` can run on the GPU Compositor thread, skipping main-thread Layout and Paint",
      "`transform` caches pixels in `localStorage`"
    ],
    correctIndex: 2,
    explanation: "Changing `left` triggers Layout and Paint on the main thread every frame, while `transform` stays in the Composite stage."
  },
  {
    id: "html-css-medium-mcq-058",
    number: 58,
    refQuestionId: "html-css-medium-080",
    topic: "Variables & Animation",
    question: "In a 3D flip card, what happens if you omit `backface-visibility: hidden;` on the front and back card faces?",
    options: [
      "The 3D rotation becomes 2D",
      "`perspective` stops working",
      "The card refuses to rotate past 90 degrees",
      "The mirrored backside of the front face remains visible when flipped 180 degrees"
    ],
    correctIndex: 3,
    explanation: "`backface-visibility: hidden` hides the reverse side of a 3D-rotated element so the other face can show cleanly."
  },
  {
    id: "html-css-medium-mcq-059",
    number: 59,
    refQuestionId: "html-css-medium-082",
    topic: "Variables & Animation",
    question: "Which CSS property creates a frosted-glass blur over content sitting *behind* a semi-transparent navbar?",
    options: [
      "`backdrop-filter: blur(12px);`",
      "`filter: blur(12px);`",
      "`mix-blend-mode: blur;`",
      "`box-shadow: inset 0 0 12px;`"
    ],
    correctIndex: 0,
    explanation: "`backdrop-filter` applies graphical effects to the area behind an element (`filter` blurs the element's own contents)."
  },
  {
    id: "html-css-medium-mcq-060",
    number: 60,
    refQuestionId: "html-css-medium-082",
    topic: "Variables & Animation",
    question: "Why might you use `filter: drop-shadow(...)` instead of `box-shadow` on a transparent PNG or custom SVG star icon?",
    options: [
      "`box-shadow` doesn't support alpha transparency",
      "`filter: drop-shadow()` hugs the non-transparent pixel contours of the shape, whereas `box-shadow` traces a rectangle",
      "`filter: drop-shadow()` supports `spread-radius` and `inset`",
      "`box-shadow` only works on `<div>` elements"
    ],
    correctIndex: 1,
    explanation: "`drop-shadow()` follows the alpha mask contour of irregular PNGs/SVGs, whereas `box-shadow` always draws around the rectangular border box."
  },
  {
    id: "html-css-medium-mcq-061",
    number: 61,
    refQuestionId: "html-css-medium-083",
    topic: "Variables & Animation",
    question: "How do you prevent a child with `mix-blend-mode: multiply` from blending with `<body>` background colors outside its parent card?",
    options: [
      "Set `overflow: hidden` on `<body>`",
      "Set `pointer-events: none` on the card",
      "Set `isolation: isolate` on the parent card",
      "Set `z-index: -1` on the child"
    ],
    correctIndex: 2,
    explanation: "`isolation: isolate` creates a new stacking context that stops `mix-blend-mode` from blending beyond the parent boundary."
  },
  {
    id: "html-css-medium-mcq-062",
    number: 62,
    refQuestionId: "html-css-medium-084",
    topic: "Variables & Animation",
    question: "What visual does `background: conic-gradient(#2563eb 0% 25%, #e2e8f0 25% 100%);` render inside a `border-radius: 50%` circle?",
    options: [
      "A horizontal progress bar",
      "A blurred radial spotlight",
      "A diagonal 45° gradient blend",
      "A sharp-edged pie chart with a 25% blue wedge and 75% gray wedge"
    ],
    correctIndex: 3,
    explanation: "Matching stop positions (`25%` and `25%`) in a `conic-gradient` produce a crisp hard edge sweeping 25% around the circle."
  },
  {
    id: "html-css-medium-mcq-063",
    number: 63,
    refQuestionId: "html-css-medium-085",
    topic: "Media, SVG & SEO",
    question: "Why does `<img srcset=\"a-400.jpg 400w, a-800.jpg 800w\" sizes=\"(min-width: 800px) 50vw, 100vw\">` include the `sizes` attribute?",
    options: [
      "So the browser's preload scanner knows the image's rendered CSS layout width before CSS loads and picks the right candidate",
      "To crop the image to `50vw` automatically",
      "To set `max-width` in CSS without writing CSS",
      "Because `srcset` throws a parse error without `sizes`"
    ],
    correctIndex: 0,
    explanation: "Without `sizes`, browsers assume `100vw` when evaluating `w` descriptors in `srcset`; `sizes` enables accurate early download selection."
  },
  {
    id: "html-css-medium-mcq-064",
    number: 64,
    refQuestionId: "html-css-medium-087",
    topic: "Media, SVG & SEO",
    question: "When should you use `<picture>` with `<source media=\"...\">` instead of `<img srcset=\"...\">`?",
    options: [
      "When serving the exact same image crop at 1x and 2x resolutions",
      "When serving completely different crops or aspect ratios per viewport (art direction)",
      "Whenever an image needs an `alt` attribute",
      "Whenever `loading=\"lazy\"` is used"
    ],
    correctIndex: 1,
    explanation: "`<picture>` enforces deterministic art direction (e.g., portrait crop on mobile, panoramic landscape on desktop) or MIME format fallbacks."
  },
  {
    id: "html-css-medium-mcq-065",
    number: 65,
    refQuestionId: "html-css-medium-088",
    topic: "Media, SVG & SEO",
    question: "In `<picture>` with AVIF, WebP, and JPEG fallbacks, what order must `<source>` elements follow?",
    code: `<picture>
  <!-- 1 -->
  <!-- 2 -->
  <img src="photo.jpg" alt="Product" />
</picture>`,
    language: "html",
    options: [
      "JPEG `<img />` first, then WebP, then AVIF",
      "Order does not matter; the browser downloads all three and picks the smallest",
      "Most modern/compact format first (`image/avif`, then `image/webp`), with fallback `<img>` last",
      "`image/webp` must always come before `image/avif`"
    ],
    correctIndex: 2,
    explanation: "The browser picks the *first* `<source>` whose `type` it supports, so put AVIF first, WebP second, and the universal `<img>` last."
  },
  {
    id: "html-css-medium-mcq-066",
    number: 66,
    refQuestionId: "html-css-medium-089",
    topic: "Media, SVG & SEO",
    question: "Which attribute tells the browser to elevate network download priority for an above-the-fold LCP hero `<img>`?",
    options: [
      "`loading=\"eager\"`",
      "`decoding=\"sync\"`",
      "`importance=\"max\"`",
      "`fetchpriority=\"high\"`"
    ],
    correctIndex: 3,
    explanation: "`fetchpriority=\"high\"` hints to the browser scheduler to prioritize the hero image ahead of lower-priority assets."
  },
  {
    id: "html-css-medium-mcq-067",
    number: 67,
    refQuestionId: "html-css-medium-090",
    topic: "Media, SVG & SEO",
    question: "What is a limitation of loading an SVG via `<img src=\"icon.svg\">` instead of inline `<svg>`?",
    options: [
      "External page CSS rules cannot style or animate internal `<path>` fills/strokes inside the SVG",
      "`<img src=\"icon.svg\">` blurs on Retina screens",
      "`<img src=\"icon.svg\">` cannot be cached by HTTP headers",
      "`<img src=\"icon.svg\">` cannot accept an `alt` attribute"
    ],
    correctIndex: 0,
    explanation: "SVG loaded via `<img>` runs in an isolated document context, blocking external CSS selectors and `currentColor` inheritance."
  },
  {
    id: "html-css-medium-mcq-068",
    number: 68,
    refQuestionId: "html-css-medium-091",
    topic: "Media, SVG & SEO",
    question: "What happens if an `<svg width=\"48\" height=\"48\">` omits the `viewBox` attribute when resized to `width=\"24\" height=\"24\"`?",
    options: [
      "It scales smoothly down to 24×24",
      "The SVG artwork does not scale down and gets cropped at 24×24",
      "The SVG renders inverted",
      "The SVG automatically generates a `viewBox=\"0 0 24 24\"`"
    ],
    correctIndex: 1,
    explanation: "`viewBox` establishes the scalable internal coordinate space; without it, shrinking `width`/`height` crops the fixed-pixel viewport."
  },
  {
    id: "html-css-medium-mcq-069",
    number: 69,
    refQuestionId: "html-css-medium-092",
    topic: "Media, SVG & SEO",
    question: "Which pair of CSS properties animates an SVG line drawing itself along a `<path>`?",
    options: [
      "`stroke-width` and `stroke-linecap`",
      "`clip-path` and `path-length`",
      "`stroke-dasharray` and `stroke-dashoffset`",
      "`fill-opacity` and `stroke-miterlimit`"
    ],
    correctIndex: 2,
    explanation: "Setting `stroke-dasharray` and `stroke-dashoffset` to the path length hides the stroke, then animating `stroke-dashoffset` to `0` draws the line."
  },
  {
    id: "html-css-medium-mcq-070",
    number: 70,
    refQuestionId: "html-css-medium-093",
    topic: "Media, SVG & SEO",
    question: "How should you mark up a decorative inline `<svg>` icon inside `<button><svg>...</svg> Delete</button>`?",
    options: [
      "Add `role=\"img\"` and `alt=\"trash icon\"`",
      "Remove the `<button>` text and put `title=\"Delete\"` on `<svg>`",
      "Wrap `<svg>` in `<figcaption>`",
      "Add `aria-hidden=\"true\"` and `focusable=\"false\"` to `<svg>`"
    ],
    correctIndex: 3,
    explanation: "Since the button already has visible text 'Delete', hide the decorative SVG from screen readers with `aria-hidden=\"true\"`."
  },
  {
    id: "html-css-medium-mcq-071",
    number: 71,
    refQuestionId: "html-css-medium-094",
    topic: "Media, SVG & SEO",
    question: "What does `<link rel=\"canonical\" href=\"https://example.com/guide\" />` tell search engines?",
    options: [
      "Consolidate duplicate/query-parameter URL ranking signals onto this authoritative URL",
      "Block crawlers from indexing the page",
      "Preload the CSS stylesheet for `/guide`",
      "Redirect users immediately via HTTP 301"
    ],
    correctIndex: 0,
    explanation: "Canonical links tell search engines which URL is the master copy when multiple URLs serve duplicate content."
  },
  {
    id: "html-css-medium-mcq-072",
    number: 72,
    refQuestionId: "html-css-medium-096",
    topic: "Media, SVG & SEO",
    question: "Why can blocking a page in `robots.txt` prevent `<meta name=\"robots\" content=\"noindex\">` from working?",
    options: [
      "`robots.txt` overrides `<head>` HTML parsing in browsers",
      "If crawlers are forbidden from fetching the page by `robots.txt`, they can never read the `noindex` meta tag inside it",
      "`noindex` only works inside JSON-LD",
      "Google ignores `noindex` on HTTPS URLs"
    ],
    correctIndex: 1,
    explanation: "To drop a URL from search indexes using `noindex`, crawlers must be allowed to fetch the page (or read an `X-Robots-Tag` header)."
  },
  {
    id: "html-css-medium-mcq-073",
    number: 73,
    refQuestionId: "html-css-medium-097",
    topic: "Media, SVG & SEO",
    question: "Which `<script>` `type` embeds Schema.org structured SEO data (JSON-LD) without executing JavaScript?",
    options: [
      "`<script type=\"text/json\">`",
      "`<script type=\"schema/org\">`",
      "`<script type=\"application/ld+json\">`",
      "`<script type=\"application/seo+json\">`"
    ],
    correctIndex: 2,
    explanation: "Search engines parse `<script type=\"application/ld+json\">` for rich results like FAQs, breadcrumbs, and ratings."
  },
  {
    id: "html-css-medium-mcq-074",
    number: 74,
    refQuestionId: "html-css-medium-098",
    topic: "Media, SVG & SEO",
    question: "Which resource hint fetches an asset at low priority during idle time for a likely *next* page navigation?",
    options: [
      "`rel=\"preload\"`",
      "`rel=\"preconnect\"`",
      "`rel=\"dns-prefetch\"`",
      "`rel=\"prefetch\"`"
    ],
    correctIndex: 3,
    explanation: "`rel=\"prefetch\"` caches likely next-navigation resources at idle priority; `rel=\"preload\"` eagerly fetches critical *current*-page resources."
  },
  {
    id: "html-css-medium-mcq-075",
    number: 75,
    refQuestionId: "html-css-medium-099",
    topic: "Media, SVG & SEO",
    question: "What bug occurs if you write `<link rel=\"preload\" href=\"/font.woff2\" as=\"font\" type=\"font/woff2\" />` WITHOUT `crossorigin`?",
    options: [
      "The browser fetches the font twice because CSS `@font-face` requests fonts in CORS mode while the preload lacked `crossorigin`",
      "The font renders in Comic Sans",
      "The browser blocks all CSS stylesheets",
      "The preload tag throws an uncaught JS exception"
    ],
    correctIndex: 0,
    explanation: "Fonts are always fetched with CORS by `@font-face`, so `crossorigin` is mandatory on font `<link rel=\"preload\">` tags even for same-origin fonts."
  },
  {
    id: "html-css-medium-mcq-076",
    number: 76,
    refQuestionId: "html-css-medium-100",
    topic: "Media, SVG & SEO",
    question: "Which `font-display` setting guarantees zero font-swap layout shift (CLS) by sticking with the fallback font if the web font isn't ready within ~100ms?",
    options: [
      "`font-display: block;`",
      "`font-display: optional;`",
      "`font-display: swap;`",
      "`font-display: auto;`"
    ],
    correctIndex: 1,
    explanation: "`font-display: optional` uses the web font only if available within an ~100ms block period (or cached), otherwise sticking to fallback for that navigation."
  },
  {
    id: "html-css-medium-mcq-077",
    number: 77,
    refQuestionId: "html-css-medium-103",
    topic: "Media, SVG & SEO",
    question: "If you put `<img src=\"photo.jpg\">` inside an HTML `<template>` tag, when does the browser download `photo.jpg`?",
    options: [
      "Immediately when parsing `<head>`",
      "Right after `DOMContentLoaded`",
      "Only after JavaScript clones `template.content` and inserts it into the live DOM",
      "Never, `<template>` strips `<img>` elements during parsing"
    ],
    correctIndex: 2,
    explanation: "`<template>` content is inert—scripts don't run and images don't fetch until cloned and attached to the active document."
  },
  {
    id: "html-css-medium-mcq-078",
    number: 78,
    refQuestionId: "html-css-medium-105",
    topic: "Media, SVG & SEO",
    question: "What does `color-scheme: light dark;` on `:root` immediately update without custom CSS?",
    options: [
      "Every custom class background color",
      "All third-party `<svg>` logo colors",
      "JPEG image brightness",
      "Native browser scrollbars, form controls, `<select>` menus, and system canvas colors to match OS light/dark mode"
    ],
    correctIndex: 3,
    explanation: "`color-scheme: light dark` opts browser-owned UI chrome (scrollbars, inputs, checkboxes, default canvas) into dark mode adaptation."
  },
  {
    id: "html-css-medium-mcq-079",
    number: 79,
    refQuestionId: "html-css-medium-009",
    topic: "ARIA & Accessibility",
    question: "How should two separate `<nav>` landmarks on one page (top header nav and footer nav) be distinguished for screen readers?",
    options: [
      "Give each `<nav>` a distinct `aria-label` (e.g., `aria-label=\"Primary\"` and `aria-label=\"Footer\"`)",
      "Use `<div>` for the footer nav instead of `<nav>`",
      "Add `role=\"navigation-2\"` to the second `<nav>`",
      "Give the second `<nav>` `tabindex=\"-1\"`"
    ],
    correctIndex: 0,
    explanation: "Labeling multiple `<nav>` elements with `aria-label` lets screen reader landmark menus differentiate them clearly."
  },
  {
    id: "html-css-medium-mcq-080",
    number: 80,
    refQuestionId: "html-css-medium-010",
    topic: "ARIA & Accessibility",
    question: "Which selector highlights `.field-group` whenever the `<input>` inside it is focused?",
    options: [
      "`.field-group:focus`",
      "`.field-group:focus-within`",
      "`.field-group:focus-visible`",
      "`.field-group > :focus-parent`"
    ],
    correctIndex: 1,
    explanation: "`:focus-within` matches an ancestor whenever the element itself or any descendant inside it receives focus."
  },
  {
    id: "html-css-medium-mcq-081",
    number: 81,
    refQuestionId: "html-css-medium-015",
    topic: "ARIA & Accessibility",
    question: "What is the cleanest way to theme an app for dark mode using `@media (prefers-color-scheme: dark)`?",
    options: [
      "Duplicate every `.btn`, `.card`, and `.header` rule inside the media query",
      "Load a blocking JavaScript file to rewrite inline styles",
      "Define semantic CSS custom properties on `:root` and override only those token values inside `@media (prefers-color-scheme: dark)`",
      "Apply `filter: invert(1)` to `<body>`"
    ],
    correctIndex: 2,
    explanation: "Overriding CSS custom properties on `:root` inside the media query keeps component rules DRY and avoids inverted images."
  },
  {
    id: "html-css-medium-mcq-082",
    number: 82,
    refQuestionId: "html-css-medium-018",
    topic: "ARIA & Accessibility",
    question: "Which ARIA attribute belongs on a custom 'Mute Audio' toggle `<button>`?",
    options: [
      "`aria-selected=\"true\"`",
      "`aria-checked=\"true\"`",
      "`aria-expanded=\"true\"`",
      "`aria-pressed=\"true\"`"
    ],
    correctIndex: 3,
    explanation: "Toggle buttons use `aria-pressed=\"true|false\"` (`aria-checked` is for checkboxes/switches; `aria-expanded` is for collapsible disclosures)."
  },
  {
    id: "html-css-medium-mcq-083",
    number: 83,
    refQuestionId: "html-css-medium-025",
    topic: "Responsive Design",
    question: "What happens if content inside a container with `aspect-ratio: 16 / 9;` and `width: 300px; height: auto;` exceeds `168.75px` in height?",
    options: [
      "The container expands vertically to fit its content unless constrained by `overflow` or `max-height`",
      "The content is automatically clipped without `overflow: hidden`",
      "The container widens horizontally to maintain 16:9",
      "`aspect-ratio` turns off CSS Grid inside the box"
    ],
    correctIndex: 0,
    explanation: "`aspect-ratio` sets a *preferred* box ratio; normal-flow containers expand past it if content overflows unless clipped."
  },
  {
    id: "html-css-medium-mcq-084",
    number: 84,
    refQuestionId: "html-css-medium-030",
    topic: "Responsive Design",
    question: "What does `touch-action: manipulation;` do on interactive mobile buttons?",
    options: [
      "Disables all scrolling on the page",
      "Enables panning and pinch-zoom while disabling double-tap-to-zoom delay so taps respond immediately",
      "Prevents `pointerdown` events from firing",
      "Forces hardware haptic feedback"
    ],
    correctIndex: 1,
    explanation: "`touch-action: manipulation` removes legacy double-tap-zoom detection delay without sacrificing pinch-to-zoom accessibility."
  },
  {
    id: "html-css-medium-mcq-085",
    number: 85,
    refQuestionId: "html-css-medium-037",
    topic: "CSS Grid & Flexbox",
    question: "Which Grid property defines the height of automatically generated rows created when items spill beyond explicit `grid-template-rows`?",
    options: [
      "`grid-template-auto`",
      "`grid-row-height`",
      "`grid-auto-rows`",
      "`grid-overflow-rows`"
    ],
    correctIndex: 2,
    explanation: "`grid-auto-rows` sizes implicit rows generated automatically beyond explicit template tracks."
  },
  {
    id: "html-css-medium-mcq-086",
    number: 86,
    refQuestionId: "html-css-medium-044",
    topic: "CSS Grid & Flexbox",
    question: "What does `flex: auto;` expand to, and how does it differ from `flex: 1;`?",
    options: [
      "`flex: auto` is `0 0 auto`; `flex: 1` is `1 0 0`",
      "`flex: auto` disables `flex-shrink`",
      "They are identical shorthands",
      "`flex: auto` is `1 1 auto` (distributing extra space on top of content size), whereas `flex: 1` is `1 1 0%` (equal total sizes)"
    ],
    correctIndex: 3,
    explanation: "`flex: auto` uses `flex-basis: auto`, giving items with longer content proportionally larger final widths than `flex: 1` (`0%` basis)."
  },
  {
    id: "html-css-medium-mcq-087",
    number: 87,
    refQuestionId: "html-css-medium-047",
    topic: "CSS Grid & Flexbox",
    question: "What two properties does `place-items: center end;` set in CSS Grid?",
    options: [
      "`align-items: center;` and `justify-items: end;`",
      "`justify-items: center;` and `align-items: end;`",
      "`align-content: center;` and `justify-content: end;`",
      "`grid-row: center;` and `grid-column: end;`"
    ],
    correctIndex: 0,
    explanation: "In two-value `place-*` shorthands, the first value is always block/align (`align-items`) and the second is inline/justify (`justify-items`)."
  },
  {
    id: "html-css-medium-mcq-088",
    number: 88,
    refQuestionId: "html-css-medium-054",
    topic: "Specificity & Cascade",
    question: "What is the specificity of `ul li:not(.active, #special)`?",
    options: [
      "`(0, 0, 2)` (because `:not()` adds zero)",
      "`(1, 0, 2)` (because `:not()` takes the specificity of its heaviest argument `#special`)",
      "`(1, 1, 2)`",
      "`(0, 1, 2)`"
    ],
    correctIndex: 1,
    explanation: "`:not()` adds no specificity itself, but adopts the specificity of its highest argument (`#special` = `1, 0, 0`) plus `ul li` (`0, 0, 2`)."
  },
  {
    id: "html-css-medium-mcq-089",
    number: 89,
    refQuestionId: "html-css-medium-059",
    topic: "Specificity & Cascade",
    question: "When a user navigates to `/faq#shipping`, which CSS rule matches `<section id=\"shipping\">`?",
    options: [
      "`section:active`",
      "`section:focus-within`",
      "`section:target`",
      "`section:current`"
    ],
    correctIndex: 2,
    explanation: "`:target` matches the element whose `id` matches the active URL `#fragment`."
  },
  {
    id: "html-css-medium-mcq-090",
    number: 90,
    refQuestionId: "html-css-medium-062",
    topic: "Specificity & Cascade",
    question: "How can CSS render an element's `data-badge` attribute text inside a `::after` pseudo-element?",
    options: [
      "`content: var(data-badge);`",
      "`content: env(data-badge);`",
      "`content: prop(data-badge);`",
      "`content: attr(data-badge);`"
    ],
    correctIndex: 3,
    explanation: "`attr(data-badge)` inside `content` reads the attribute value string directly into generated pseudo-element content."
  },
  {
    id: "html-css-medium-mcq-091",
    number: 91,
    refQuestionId: "html-css-medium-068",
    topic: "Specificity & Cascade",
    question: "After applying `appearance: none;` to a native `<select>` to style its border and padding, what disappears that you must provide yourself?",
    options: [
      "The native dropdown chevron arrow icon",
      "The `<option>` list popup on click",
      "Keyboard arrow-key selection",
      "Form submission of the selected value"
    ],
    correctIndex: 0,
    explanation: "`appearance: none` strips OS widget chrome—including the `<select>` dropdown arrow—so you should render a custom SVG chevron."
  },
  {
    id: "html-css-medium-mcq-092",
    number: 92,
    refQuestionId: "html-css-medium-075",
    topic: "Variables & Animation",
    question: "Which feature is possible with `@keyframes` `animation` that `transition` alone cannot do?",
    options: [
      "Interpolate `opacity` from `0` to `1` on `:hover`",
      "Run multi-step sequences (`0% -> 50% -> 100%`) and loop `infinite`ly immediately on element mount",
      "Use `cubic-bezier()` easing",
      "Trigger GPU compositing"
    ],
    correctIndex: 1,
    explanation: "`transition` only animates A->B state changes; `@keyframes` animations support multi-stage keyframes, auto-start on mount, and infinite looping."
  },
  {
    id: "html-css-medium-mcq-093",
    number: 93,
    refQuestionId: "html-css-medium-081",
    topic: "Variables & Animation",
    question: "If `.btn` uses `clip-path: circle(40%);`, what happens to mouse clicks outside the visible circle (near the square corners)?",
    options: [
      "Clicks still trigger `.btn` because the box is rectangular",
      "Clicks trigger a CSS warning",
      "Clicks outside the `clip-path` region pass through and do not hit `.btn`",
      "`clip-path` disables `:hover` completely"
    ],
    correctIndex: 2,
    explanation: "Hit-testing respects `clip-path`: areas clipped away outside the shape do not intercept pointer events."
  },
  {
    id: "html-css-medium-mcq-094",
    number: 94,
    refQuestionId: "html-css-medium-086",
    topic: "Media, SVG & SEO",
    question: "In which scenario is `srcset` with `1x, 2x` descriptors better than `400w, 800w`?",
    options: [
      "A fluid hero banner changing from `100vw` on mobile to `50vw` on desktop",
      "Art-directed crops switching from vertical to horizontal",
      "A full-bleed background video poster",
      "A fixed-width `40px × 40px` avatar icon needing sharp rendering on HiDPI/Retina displays"
    ],
    correctIndex: 3,
    explanation: "DPR descriptors (`1x`, `2x`) suit fixed-CSS-pixel images like avatars/logos, while `w` descriptors + `sizes` suit fluid responsive images."
  },
  {
    id: "html-css-medium-mcq-095",
    number: 95,
    refQuestionId: "html-css-medium-095",
    topic: "Media, SVG & SEO",
    question: "Which Open Graph meta tag must use an absolute `https://` URL for social link previews to display thumbnails reliably?",
    options: [
      "`<meta property=\"og:image\" content=\"https://...\">`",
      "`<meta property=\"og:title\">`",
      "`<meta property=\"og:type\">`",
      "`<meta name=\"twitter:card\">`"
    ],
    correctIndex: 0,
    explanation: "Social crawlers require fully qualified `https://` URLs in `og:image` (relative `/og.png` paths frequently fail to render)."
  },
  {
    id: "html-css-medium-mcq-096",
    number: 96,
    refQuestionId: "html-css-medium-101",
    topic: "Media, SVG & SEO",
    question: "What is the main performance advantage of a variable font in `@font-face`?",
    options: [
      "It renders fonts on the GPU without CSSOM",
      "A single `.woff2` file supports a continuous range of weights/styles (`100 900`), cutting multiple HTTP requests and bytes",
      "It eliminates the need for `font-display`",
      "It automatically translates text into other languages"
    ],
    correctIndex: 1,
    explanation: "One variable font file replaces 5–10 separate static weight/italic font downloads."
  },
  {
    id: "html-css-medium-mcq-097",
    number: 97,
    refQuestionId: "html-css-medium-012",
    topic: "ARIA & Accessibility",
    question: "When a user closes an accessible modal dialog, where should keyboard focus be moved?",
    options: [
      "To `document.body`",
      "To the browser URL bar",
      "Back to the trigger button/element that originally opened the modal",
      "To the page `<footer>`"
    ],
    correctIndex: 2,
    explanation: "Restoring focus to the opening trigger prevents keyboard users from losing their place and having to Tab through the whole page again."
  },
  {
    id: "html-css-medium-mcq-098",
    number: 98,
    refQuestionId: "html-css-medium-040",
    topic: "CSS Grid & Flexbox",
    question: "For a multi-row card layout where cards must align vertically in columns AND horizontally across rows, which layout model fits best?",
    options: [
      "Inline-block with fixed widths",
      "Floats with clearfix",
      "Flexbox with `flex-wrap: wrap`",
      "CSS Grid (`display: grid`)"
    ],
    correctIndex: 3,
    explanation: "CSS Grid excels at 2-dimensional alignment across both rows and columns simultaneously."
  },
  {
    id: "html-css-medium-mcq-099",
    number: 99,
    refQuestionId: "html-css-medium-070",
    topic: "Variables & Animation",
    question: "Why is overriding `--btn-bg` inside `.btn--danger` cleaner than overriding `background-color` directly in component architecture?",
    options: [
      "Variant classes only mutate data tokens while base component rules (`background`, hover calculations, borders) stay defined once",
      "Custom properties have higher specificity than classes",
      "It disables browser cache invalidation",
      "`background-color` cannot be used inside `@media` queries"
    ],
    correctIndex: 0,
    explanation: "Tokenizing variants via CSS custom properties keeps component styling DRY and composable."
  },
  {
    id: "html-css-medium-mcq-100",
    number: 100,
    refQuestionId: "html-css-medium-102",
    topic: "Media, SVG & SEO",
    question: "Which attribute disables red browser spellcheck underlines on a `<textarea>` meant for editing code?",
    options: [
      "`autocorrect=\"off\"`",
      "`spellcheck=\"false\"`",
      "`translate=\"no\"`",
      "`novalidate`"
    ],
    correctIndex: 1,
    explanation: "`spellcheck=\"false\"` turns off browser spell-checking squiggles on code editors or technical fields."
  }
];
