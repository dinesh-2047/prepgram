export const MCQS = [
  {
    id: "frontend-medium-mcq-001",
    number: 1,
    refQuestionId: "frontend-medium-001",
    topic: "Critical Rendering Path & Performance",
    question: "In the browser's Critical Rendering Path, which stage directly follows combining the DOM and CSSOM into the Render Tree?",
    options: [
      "HTTP DNS lookup",
      "Layout (computing box geometry and positions)",
      "Service Worker installation",
      "Gzip decompression"
    ],
    correctIndex: 1,
    explanation: "The CRP flows DOM + CSSOM -> Render Tree -> Layout -> Paint -> Composite."
  },
  {
    id: "frontend-medium-mcq-002",
    number: 2,
    refQuestionId: "frontend-medium-002",
    topic: "Critical Rendering Path & Performance",
    question: "Which CSS property change can the browser animate solely on the GPU compositor, bypassing both Layout and Paint?",
    options: [
      "`width: 240px`",
      "`margin-top: 16px`",
      "`transform: translateX(120px)`",
      "`font-size: 1.5rem`"
    ],
    correctIndex: 2,
    explanation: "`transform` and `opacity` can be handled on the compositor thread without triggering expensive Layout (reflow) or Paint passes."
  },
  {
    id: "frontend-medium-mcq-003",
    number: 3,
    refQuestionId: "frontend-medium-003",
    topic: "Critical Rendering Path & Performance",
    question: "Why does the following loop degrade performance dramatically on 500 elements?",
    code: `for (const box of boxes) {
  const w = box.offsetWidth;
  box.style.width = w + 10 + "px";
}`,
    language: "javascript",
    options: [
      "Because `offsetWidth` returns a Promise",
      "Because `style.width` runs inside a Web Worker",
      "Because `for..of` loops ignore CSSOM rules",
      "Because reading `offsetWidth` right after invalidating styles triggers forced synchronous layout (Layout Thrashing) on every iteration"
    ],
    correctIndex: 3,
    explanation: "Interleaving layout writes (`style.width`) and geometric reads (`offsetWidth`) forces the browser to recompute layout synchronously on every loop iteration."
  },
  {
    id: "frontend-medium-mcq-004",
    number: 4,
    refQuestionId: "frontend-medium-004",
    topic: "Critical Rendering Path & Performance",
    question: "What happens if a developer adds `* { will-change: transform, opacity; }` globally across a large page?",
    options: [
      "GPU memory usage spikes and compositing slows down due to promoting hundreds of unnecessary layers",
      "Every animation automatically runs at 240fps with zero memory cost",
      "Layout thrashing is permanently fixed",
      "Images automatically convert to WebP"
    ],
    correctIndex: 0,
    explanation: "Excessive layer promotion via `will-change` consumes significant GPU VRAM and increases compositor layer-management overhead."
  },
  {
    id: "frontend-medium-mcq-005",
    number: 5,
    refQuestionId: "frontend-medium-005",
    topic: "Critical Rendering Path & Performance",
    question: "Why should `content-visibility: auto` usually be paired with `contain-intrinsic-size`?",
    options: [
      "To disable lazy image loading",
      "To supply an estimated offscreen height so the scrollbar doesn't jump as sections enter the viewport",
      "To force synchronous layout on hidden sections",
      "To enable CORS on stylesheets"
    ],
    correctIndex: 1,
    explanation: "Without `contain-intrinsic-size`, skipped offscreen sections collapse to 0px height until scrolled near, causing erratic scrollbar jumps."
  },
  {
    id: "frontend-medium-mcq-006",
    number: 6,
    refQuestionId: "frontend-medium-007",
    topic: "Critical Rendering Path & Performance",
    question: "Which resource hint fetches low-priority assets during idle time for a LIKELY NEXT page navigation rather than the current page?",
    options: [
      "`<link rel=\"preload\">`",
      "`<link rel=\"modulepreload\">`",
      "`<link rel=\"prefetch\">`",
      "`<link rel=\"preconnect\">`"
    ],
    correctIndex: 2,
    explanation: "`prefetch` speculatively warms the cache for probable next navigations, whereas `preload`/`modulepreload` target critical current-page assets."
  },
  {
    id: "frontend-medium-mcq-007",
    number: 7,
    refQuestionId: "frontend-medium-008",
    topic: "Critical Rendering Path & Performance",
    question: "What key advantage does `requestAnimationFrame` provide over `setInterval(step, 16)` for smooth JS animations?",
    options: [
      "It runs inside an isolated Web Worker thread",
      "It forces 1000fps even on 60Hz screens",
      "It skips the GPU compositor",
      "It aligns callbacks directly before each display vsync repaint and pauses automatically in hidden background tabs"
    ],
    correctIndex: 3,
    explanation: "`requestAnimationFrame` matches the monitor's refresh cycle cleanly and conserves battery/CPU when tabs are backgrounded."
  },
  {
    id: "frontend-medium-mcq-008",
    number: 8,
    refQuestionId: "frontend-medium-010",
    topic: "Critical Rendering Path & Performance",
    question: "Why is `IntersectionObserver` preferred over a `window.scroll` listener for triggering infinite scroll or lazy media?",
    options: [
      "`IntersectionObserver` computes viewport intersections asynchronously without firing on every scroll pixel or forcing layout via `getBoundingClientRect()`",
      "`scroll` events do not fire on mobile browsers",
      "`IntersectionObserver` works even when JavaScript is disabled",
      "`IntersectionObserver` preloads every image on the page immediately"
    ],
    correctIndex: 0,
    explanation: "`IntersectionObserver` avoids main-thread scroll-handler churn and synchronous geometry queries."
  },
  {
    id: "frontend-medium-mcq-009",
    number: 9,
    refQuestionId: "frontend-medium-011",
    topic: "Critical Rendering Path & Performance",
    question: "Which observer notifies your code when a chart's container `<div>` shrinks because a sidebar opened, even though the browser window size didn't change?",
    options: [
      "`MutationObserver`",
      "`ResizeObserver`",
      "`PerformanceObserver`",
      "`window.onresize`"
    ],
    correctIndex: 1,
    explanation: "`ResizeObserver` tracks dimension changes on individual DOM elements independently of window resizes."
  },
  {
    id: "frontend-medium-mcq-010",
    number: 10,
    refQuestionId: "frontend-medium-013",
    topic: "Critical Rendering Path & Performance",
    question: "In browser performance profiling, any continuous main-thread task exceeding what duration is classified as a 'Long Task'?",
    options: [
      "10 ms",
      "16.6 ms",
      "50 ms",
      "500 ms"
    ],
    correctIndex: 2,
    explanation: "Tasks over 50ms block main-thread input responsiveness and contribute directly to Total Blocking Time (TBT) and poor INP."
  },
  {
    id: "frontend-medium-mcq-011",
    number: 11,
    refQuestionId: "frontend-medium-015",
    topic: "Core Web Vitals & Metrics",
    question: "What is Google's 'Good' threshold (at the 75th percentile) for Largest Contentful Paint (LCP)?",
    options: [
      "<= 0.1 seconds",
      "<= 200 milliseconds",
      "<= 5.0 seconds",
      "<= 2.5 seconds"
    ],
    correctIndex: 3,
    explanation: "LCP <= 2.5s is Good, 2.5s–4.0s Needs Improvement, and > 4.0s is Poor."
  },
  {
    id: "frontend-medium-mcq-012",
    number: 12,
    refQuestionId: "frontend-medium-016",
    topic: "Core Web Vitals & Metrics",
    question: "How does Interaction to Next Paint (INP) differ from the older First Input Delay (FID) metric?",
    options: [
      "INP evaluates Input Delay + Event Processing + Presentation Delay across ALL interactions in the session, not just the initial delay of the first click",
      "INP only measures page load time before `DOMContentLoaded`",
      "INP measures how many layout shifts occur during scroll",
      "INP ignores JavaScript event handlers completely"
    ],
    correctIndex: 0,
    explanation: "FID only captured input delay on the very first interaction; INP measures end-to-end visual responsiveness across the entire visit (good <= 200ms)."
  },
  {
    id: "frontend-medium-mcq-013",
    number: 13,
    refQuestionId: "frontend-medium-017",
    topic: "Core Web Vitals & Metrics",
    question: "Which scenario is MOST likely to increase Cumulative Layout Shift (CLS)?",
    options: [
      "Animating a toast with `transform: translateY(-20px)`",
      "Inserting an ad banner dynamically at the top of `<main>` after initial paint without reserved space",
      "Scrolling smoothly down a long article",
      "Opening a modal in the browser's top layer"
    ],
    correctIndex: 1,
    explanation: "Injecting unsized banners or images above already-painted content pushes visible elements downward unexpectedly, spiking CLS."
  },
  {
    id: "frontend-medium-mcq-014",
    number: 14,
    refQuestionId: "frontend-medium-018",
    topic: "Core Web Vitals & Metrics",
    question: "Which synthetic Lighthouse metric acts as the primary lab proxy for field Interaction to Next Paint (INP)?",
    options: [
      "Time to First Byte (TTFB)",
      "First Contentful Paint (FCP)",
      "Total Blocking Time (TBT)",
      "Speed Index"
    ],
    correctIndex: 2,
    explanation: "Total Blocking Time (TBT) sums main-thread blocking (>50ms tasks) in lab runs and strongly correlates with field INP."
  },
  {
    id: "frontend-medium-mcq-015",
    number: 15,
    refQuestionId: "frontend-medium-020",
    topic: "Core Web Vitals & Metrics",
    question: "How can `size-adjust` inside a fallback `@font-face` rule reduce CLS?",
    options: [
      "It compresses the WOFF2 file further",
      "It forces the browser to disable system fonts",
      "It automatically translates font glyphs",
      "It scales the fallback font's dimensions to match the web font's line metrics so swapping causes minimal text reflow"
    ],
    correctIndex: 3,
    explanation: "`size-adjust`, `ascent-override`, and `descent-override` align fallback font metrics with the target web font to prevent layout shift on swap."
  },
  {
    id: "frontend-medium-mcq-016",
    number: 16,
    refQuestionId: "frontend-medium-021",
    topic: "Core Web Vitals & Metrics",
    question: "Which mistake disables the browser's instant Back/Forward Cache (bfcache)?",
    options: [
      "Attaching an `unload` event listener or serving the HTML document with `Cache-Control: no-store`",
      "Using `<script defer>` on the page",
      "Listening to `visibilitychange` or `pagehide`",
      "Using CSS Custom Properties"
    ],
    correctIndex: 0,
    explanation: "`unload` handlers and `Cache-Control: no-store` commonly disqualify pages from bfcache; use `pagehide` instead."
  },
  {
    id: "frontend-medium-mcq-017",
    number: 17,
    refQuestionId: "frontend-medium-022",
    topic: "Core Web Vitals & Metrics",
    question: "What does the 'facade pattern' do for heavy third-party widgets like YouTube embeds or live-chat bubbles?",
    options: [
      "Runs the third-party iframe inside a Service Worker",
      "Renders a lightweight static preview initially and loads the real heavy iframe/SDK only upon user interaction",
      "Strips all `<script>` tags using `innerHTML`",
      "Preloads all third-party video segments on `DOMContentLoaded`"
    ],
    correctIndex: 1,
    explanation: "Facades eliminate initial third-party JS/network bloat by deferring heavy embeds until the user hovers or clicks."
  },
  {
    id: "frontend-medium-mcq-018",
    number: 18,
    refQuestionId: "frontend-medium-023",
    topic: "Core Web Vitals & Metrics",
    question: "What capability does `<script type=\"speculationrules\">` unlock in Chromium browsers?",
    options: [
      "Encrypted WebSocket messaging",
      "Automatic CSS tree shaking",
      "Declarative prefetching and prerendering of likely next-page URLs for near-instant MPA navigations",
      "Blocking third-party tracking cookies"
    ],
    correctIndex: 2,
    explanation: "Speculation Rules let apps declaratively trigger browser prefetch or full background prerendering on hover/pointerdown."
  },
  {
    id: "frontend-medium-mcq-019",
    number: 19,
    refQuestionId: "frontend-medium-026",
    topic: "Core Web Vitals & Metrics",
    question: "Why does 300 KB of JavaScript typically hurt INP and startup far more than a 300 KB WebP image?",
    options: [
      "Images bypass TCP congestion control",
      "JavaScript files cannot be compressed with Brotli",
      "WebP images are cached in `localStorage` automatically",
      "JavaScript must be parsed, compiled, and executed on the single main thread, blocking rendering and input handlers"
    ],
    correctIndex: 3,
    explanation: "Images decode off the critical JS execution path, whereas JS competes directly with user input and rendering on the main thread."
  },
  {
    id: "frontend-medium-mcq-020",
    number: 20,
    refQuestionId: "frontend-medium-027",
    topic: "State Management Architecture",
    question: "Why are tools like TanStack Query or SWR better suited for API data than raw global Redux/Zustand slices?",
    options: [
      "Server state is asynchronous and potentially stale, requiring built-in caching, request deduplication, and background revalidation",
      "Redux cannot store arrays or nested objects",
      "TanStack Query stores all API data inside cookies automatically",
      "SWR eliminates the need for backend REST/GraphQL endpoints"
    ],
    correctIndex: 0,
    explanation: "Server-state libraries manage async lifecycle, cache invalidation, deduplication, and stale-while-revalidate natively."
  },
  {
    id: "frontend-medium-mcq-021",
    number: 21,
    refQuestionId: "frontend-medium-029",
    topic: "State Management Architecture",
    question: "What problem does normalizing state (`byId` maps + `allIds` arrays) solve in complex frontend apps?",
    options: [
      "It automatically translates UI strings into multiple languages",
      "It eliminates duplicate copies of the same entity across views so updating an item reflects consistently everywhere in O(1)",
      "It removes the need for `JSON.parse` on network responses",
      "It prevents CSS specificity conflicts"
    ],
    correctIndex: 1,
    explanation: "Normalized state keeps a single canonical copy per entity ID, avoiding out-of-sync duplicates across lists and detail views."
  },
  {
    id: "frontend-medium-mcq-022",
    number: 22,
    refQuestionId: "frontend-medium-030",
    topic: "State Management Architecture",
    question: "How should `filteredTodos` (computed from `todos` and `searchTerm`) ideally be managed?",
    options: [
      "Stored in a separate `filteredTodos` state variable synchronized via an effect",
      "Persisted in `sessionStorage` on every keystroke",
      "Derived directly during render (memoized if expensive) rather than duplicated in state",
      "Fetched from a dedicated backend endpoint on every filter change"
    ],
    correctIndex: 2,
    explanation: "Deriving computable values directly from source state avoids synchronization bugs and redundant render cycles."
  },
  {
    id: "frontend-medium-mcq-023",
    number: 23,
    refQuestionId: "frontend-medium-031",
    topic: "State Management Architecture",
    question: "Why is `status: 'idle' | 'loading' | 'success' | 'error'` (a Finite State Machine) safer than separate `isLoading`, `isError`, and `isSuccess` booleans?",
    options: [
      "Booleans consume 10x more RAM in V8",
      "State machines automatically retry failed `fetch` calls",
      "Boolean flags cannot be serialized into JSON",
      "An explicit status union makes impossible combinations like `isLoading: true && isError: true` unrepresentable"
    ],
    correctIndex: 3,
    explanation: "Explicit state enums/FSMs enforce mutually exclusive states and valid transitions."
  },
  {
    id: "frontend-medium-mcq-024",
    number: 24,
    refQuestionId: "frontend-medium-033",
    topic: "State Management Architecture",
    question: "What MUST happen in an Optimistic UI implementation if the background mutation request fails?",
    options: [
      "Restore the previously snapshotted state (rollback) and notify the user clearly",
      "Leave the optimistic state permanently and ignore the server error",
      "Reload the entire browser tab immediately",
      "Clear `localStorage` and log the user out"
    ],
    correctIndex: 0,
    explanation: "Optimistic UI snapshots prior state before applying the optimistic update so failures roll back cleanly to match server truth."
  },
  {
    id: "frontend-medium-mcq-025",
    number: 25,
    refQuestionId: "frontend-medium-034",
    topic: "State Management Architecture",
    question: "In an Undo/Redo reducer managing `{ past, present, future }`, what should happen to `future` when the user performs a brand-new edit after undoing twice?",
    options: [
      "`future` stays untouched and merges with the new edit",
      "`future` is cleared (`[]`), old `present` moves onto `past`, and the edit becomes the new `present`",
      "`past` is cleared",
      "`present` is appended to `future`"
    ],
    correctIndex: 1,
    explanation: "Creating a new timeline branch after undoing discards the obsolete `future` redo stack."
  },
  {
    id: "frontend-medium-mcq-026",
    number: 26,
    refQuestionId: "frontend-medium-038",
    topic: "State Management Architecture",
    question: "What is the best UX timing for showing a field-level validation error like 'Invalid email'?",
    options: [
      "On the very first keystroke (`\"a\"`)",
      "Only after a full page reload",
      "After the field becomes `touched` (blurred) or on submit, then clearing immediately as the user fixes it",
      "Never show inline field errors"
    ],
    correctIndex: 2,
    explanation: "Reward early, validate late: avoid scolding users mid-typing before blur (`touched`), then clear errors eagerly once valid."
  },
  {
    id: "frontend-medium-mcq-027",
    number: 27,
    refQuestionId: "frontend-medium-040",
    topic: "Bundling, Code Splitting & Caching",
    question: "How do bundlers split a heavy PDF export module out of the main initial bundle?",
    code: `button.addEventListener("click", async () => {
  const { exportPdf } = await import("./pdf-export.js");
  exportPdf();
});`,
    language: "javascript",
    options: [
      "They inline `pdf-export.js` into `index.html`",
      "They convert `pdf-export.js` into a CSS file",
      "They skip `pdf-export.js` completely during build",
      "Dynamic `import()` creates a separate async chunk downloaded only when the click handler runs"
    ],
    correctIndex: 3,
    explanation: "Dynamic `import()` signals bundlers (Vite/webpack/Rollup) to code-split that dependency graph into an on-demand chunk."
  },
  {
    id: "frontend-medium-mcq-028",
    number: 28,
    refQuestionId: "frontend-medium-041",
    topic: "Bundling, Code Splitting & Caching",
    question: "Why can importing `{ Button } from './components'` (a giant barrel `index.js`) slow down dev builds or weaken tree shaking?",
    options: [
      "Bundlers and dev servers may have to traverse and parse all re-exported component modules, and top-level side effects in any sibling module can prevent pruning",
      "ES Modules forbid re-exporting from `index.js`",
      "Barrel files disable HTTPS",
      "Browsers reject files named `index.js`"
    ],
    correctIndex: 0,
    explanation: "Deep barrel files expand module resolution graphs and can retain side-effectful siblings unless marked side-effect-free."
  },
  {
    id: "frontend-medium-mcq-029",
    number: 29,
    refQuestionId: "frontend-medium-042",
    topic: "Bundling, Code Splitting & Caching",
    question: "In a UI library's `package.json`, why write `\"sideEffects\": [\"*.css\"]` instead of `\"sideEffects\": false` if components import `.css` files?",
    options: [
      "Because CSS files cannot be minified",
      "So tree shaking won't strip out side-effect-only `import './Button.css'` statements that have no JS export bindings",
      "Because `false` disables TypeScript checking",
      "To force browsers to ignore CSS specificity"
    ],
    correctIndex: 1,
    explanation: "CSS imports (`import './styles.css'`) have no exported JS values; listing `\"*.css\"` in `sideEffects` stops bundlers from pruning them."
  },
  {
    id: "frontend-medium-mcq-030",
    number: 30,
    refQuestionId: "frontend-medium-044",
    topic: "Bundling, Code Splitting & Caching",
    question: "Which `Cache-Control` header pair is ideal for a SPA's `index.html` versus its content-hashed `main.7f2a1b.js` bundle?",
    options: [
      "Both `public, max-age=31536000, immutable`",
      "Both `no-store`",
      "`index.html`: `no-cache`; `main.7f2a1b.js`: `public, max-age=31536000, immutable`",
      "`index.html`: `max-age=31536000`; `main.7f2a1b.js`: `no-store`"
    ],
    correctIndex: 2,
    explanation: "Revalidating `index.html` (`no-cache`) ensures users always discover the latest chunk hashes, while hashed JS/CSS stay cached forever (`immutable`)."
  },
  {
    id: "frontend-medium-mcq-031",
    number: 31,
    refQuestionId: "frontend-medium-045",
    topic: "Bundling, Code Splitting & Caching",
    question: "What does `Cache-Control: no-cache` actually tell the browser to do?",
    options: [
      "Never save the response to disk or memory under any circumstances",
      "Cache the file for 1 year without checking the server",
      "Delete all cookies for the domain",
      "Store the response in cache, but revalidate freshness (`ETag` / `If-None-Match`) with the server before using it"
    ],
    correctIndex: 3,
    explanation: "`no-cache` allows caching with mandatory server revalidation (`304 Not Modified`); `no-store` forbids caching entirely."
  },
  {
    id: "frontend-medium-mcq-032",
    number: 32,
    refQuestionId: "frontend-medium-046",
    topic: "Bundling, Code Splitting & Caching",
    question: "When a browser sends `If-None-Match: \"v12\"` and the resource has not changed, what status code does the server return?",
    options: [
      "`304 Not Modified` (with an empty body)",
      "`200 OK` (with the full payload again)",
      "`301 Moved Permanently`",
      "`412 Precondition Failed`"
    ],
    correctIndex: 0,
    explanation: "`304 Not Modified` confirms the cached representation is still valid without retransmitting the response body."
  },
  {
    id: "frontend-medium-mcq-033",
    number: 33,
    refQuestionId: "frontend-medium-048",
    topic: "Bundling, Code Splitting & Caching",
    question: "Why should an API or CDN endpoint returning dynamic `Access-Control-Allow-Origin` headers also include `Vary: Origin`?",
    options: [
      "To allow wildcard `*` with `credentials: include`",
      "So the CDN keys cached responses by requesting `Origin` instead of serving Site A's CORS header to Site B",
      "To force Brotli compression on JSON",
      "To bypass CORS preflight `OPTIONS` calls"
    ],
    correctIndex: 1,
    explanation: "Without `Vary: Origin`, a shared CDN could cache `Access-Control-Allow-Origin: https://a.com` and wrongly serve it to requests from `https://b.com`."
  },
  {
    id: "frontend-medium-mcq-034",
    number: 34,
    refQuestionId: "frontend-medium-049",
    topic: "Bundling, Code Splitting & Caching",
    question: "What performance advantage do CSS Modules or zero-runtime CSS-in-JS (e.g. Vanilla Extract) have over runtime CSS-in-JS?",
    options: [
      "They automatically convert PNGs into SVGs",
      "They eliminate HTTP requests by storing CSS in `localStorage`",
      "They extract static `.css` files at build time, eliminating JS bundle weight and runtime style-injection overhead",
      "They skip the browser's CSSOM construction phase"
    ],
    correctIndex: 2,
    explanation: "Build-time CSS avoids shipping style engines to the browser and prevents main-thread style serialization during renders."
  },
  {
    id: "frontend-medium-mcq-035",
    number: 35,
    refQuestionId: "frontend-medium-051",
    topic: "Bundling, Code Splitting & Caching",
    question: "Why do many production static servers pre-compress `.br` (Brotli) files during CI instead of compressing at level 11 on every HTTP request?",
    options: [
      "Brotli only works on binary `.png` files at runtime",
      "CDNs reject dynamically compressed responses",
      "Pre-compression disables browser caching",
      "Maximum-ratio Brotli compression is CPU-heavy on the fly, so pre-compressing once in CI gives smallest payloads with zero request CPU cost"
    ],
    correctIndex: 3,
    explanation: "Brotli level 11 is slow to compute per request; pre-generating `.br` artifacts at build time delivers max compression instantaneously."
  },
  {
    id: "frontend-medium-mcq-036",
    number: 36,
    refQuestionId: "frontend-medium-054",
    topic: "Networking & Fetch Patterns",
    question: "What does this `fetch()` snippet print when the API returns `HTTP 404 Not Found`?",
    code: `try {
  const res = await fetch("/api/missing");
  console.log("Resolved:", res.ok, res.status);
} catch (err) {
  console.log("Rejected:", err.message);
}`,
    language: "javascript",
    options: [
      "`Resolved: false 404`",
      "`Rejected: 404 Not Found`",
      "`Resolved: true 404`",
      "Nothing; it hangs forever"
    ],
    correctIndex: 0,
    explanation: "`fetch()` only rejects on network failures or aborts; HTTP 4xx/5xx responses resolve with `res.ok === false`."
  },
  {
    id: "frontend-medium-mcq-037",
    number: 37,
    refQuestionId: "frontend-medium-055",
    topic: "Networking & Fetch Patterns",
    question: "When you call `controller.abort()` on an in-flight `fetch(url, { signal: controller.signal })`, what happens?",
    options: [
      "`fetch` resolves with `{ ok: false, status: 0 }`",
      "The browser cancels the request and rejects the Promise with an `AbortError` (`err.name === 'AbortError'`)",
      "The request completes in the background and writes to `localStorage`",
      "The browser reloads the tab"
    ],
    correctIndex: 1,
    explanation: "Aborting cancels the pending fetch and rejects with an `AbortError` (or custom abort reason), which callers handle without showing false error banners."
  },
  {
    id: "frontend-medium-mcq-038",
    number: 38,
    refQuestionId: "frontend-medium-057",
    topic: "Networking & Fetch Patterns",
    question: "In a live search box, a user types `'a'` (takes 500ms) then `'ab'` (takes 80ms). Without cancellation or sequence checks, what bug occurs?",
    options: [
      "The browser throws a CORS error",
      "Both requests fail with HTTP 429",
      "Results for `'ab'` render first, then older `'a'` results resolve later and overwrite the UI with stale data",
      "The input clears automatically"
    ],
    correctIndex: 2,
    explanation: "Out-of-order network responses create a race condition; prevent it with `AbortController` or a latest-request sequence ID."
  },
  {
    id: "frontend-medium-mcq-039",
    number: 39,
    refQuestionId: "frontend-medium-058",
    topic: "Networking & Fetch Patterns",
    question: "Which technique is best for firing a search API call only after the user stops typing for 300ms?",
    options: [
      "Throttling",
      "Long Polling",
      "CSS containment",
      "Debouncing"
    ],
    correctIndex: 3,
    explanation: "Debouncing resets a timer on each event and executes once the burst pauses; throttling fires periodically during continuous activity."
  },
  {
    id: "frontend-medium-mcq-040",
    number: 40,
    refQuestionId: "frontend-medium-059",
    topic: "Networking & Fetch Patterns",
    question: "Why should exponential backoff retries include random jitter and skip `400 Bad Request` errors?",
    options: [
      "Jitter prevents synchronized client retry storms ('thundering herd'), and `400` is a non-transient client payload error that retrying won't fix",
      "Jitter increases server CPU load intentionally",
      "`400` means the CDN needs a 2-second warmup",
      "Exponential backoff only works for `POST` requests without `Idempotency-Key`"
    ],
    correctIndex: 0,
    explanation: "Only retry transient errors (5xx/429/network) on safe/idempotent calls, adding jitter so clients spread out retry waves."
  },
  {
    id: "frontend-medium-mcq-041",
    number: 41,
    refQuestionId: "frontend-medium-061",
    topic: "Networking & Fetch Patterns",
    question: "Why does cursor-based pagination (`?after=id_90`) outperform offset pagination (`?page=2`) on a fast-moving social feed?",
    options: [
      "Cursor pagination caches all database rows in `sessionStorage`",
      "Cursor pagination anchors to a stable item boundary so newly inserted top posts don't cause duplicate items on the next page",
      "Offset pagination cannot sort descending",
      "Cursor pagination skips TLS handshakes"
    ],
    correctIndex: 1,
    explanation: "With offset pagination, new inserts shift row positions between page requests, causing skipped or duplicated items."
  },
  {
    id: "frontend-medium-mcq-042",
    number: 42,
    refQuestionId: "frontend-medium-062",
    topic: "Networking & Fetch Patterns",
    question: "Which API + lifecycle event is most reliable for sending session analytics when a user closes or navigates away from a tab?",
    options: [
      "`fetch()` inside `window.unload`",
      "`XMLHttpRequest` inside `DOMContentLoaded`",
      "`navigator.sendBeacon()` inside `visibilitychange` (when `visibilityState === 'hidden'`)",
      "`localStorage.setItem()` inside `beforeprint`"
    ],
    correctIndex: 2,
    explanation: "`visibilitychange` fires reliably even on mobile tab switches, and `sendBeacon()` transmits queued telemetry asynchronously without blocking teardown."
  },
  {
    id: "frontend-medium-mcq-043",
    number: 43,
    refQuestionId: "frontend-medium-063",
    topic: "Networking & Fetch Patterns",
    question: "Which real-time pattern uses standard HTTP streaming (`EventSource`) for server-to-client text updates with built-in automatic reconnection?",
    options: [
      "Short Polling",
      "WebRTC DataChannel",
      "GraphQL Mutations",
      "Server-Sent Events (SSE)"
    ],
    correctIndex: 3,
    explanation: "SSE streams server events over HTTP via `EventSource` and automatically reconnects with `Last-Event-ID`."
  },
  {
    id: "frontend-medium-mcq-044",
    number: 44,
    refQuestionId: "frontend-medium-064",
    topic: "Networking & Fetch Patterns",
    question: "What happens if you manually set `'Content-Type': 'multipart/form-data'` on a `fetch()` call whose body is `new FormData(form)`?",
    options: [
      "The header lacks the browser-generated multipart `boundary=...` parameter, causing the server parser to fail",
      "The browser compresses the upload with Brotli",
      "The file converts automatically to JSON base64",
      "It enables upload progress events in `fetch`"
    ],
    correctIndex: 0,
    explanation: "Omit `Content-Type` when sending `FormData` so the browser generates the header with the exact `boundary` string matching the body."
  },
  {
    id: "frontend-medium-mcq-045",
    number: 45,
    refQuestionId: "frontend-medium-067",
    topic: "Forms, UX & Accessibility",
    question: "Why must every validation rule checked in frontend JavaScript also be enforced on the backend?",
    options: [
      "Browser JS only validates strings shorter than 10 characters",
      "Client-side checks improve UX but can be trivially bypassed via DevTools, `curl`, or crafted HTTP requests",
      "HTML5 validation attributes only work in Safari",
      "Server validation makes CSS `:valid` pseudo-classes work"
    ],
    correctIndex: 1,
    explanation: "Client validation is a UX helper; the server is the only trustworthy security and data-integrity boundary."
  },
  {
    id: "frontend-medium-mcq-046",
    number: 46,
    refQuestionId: "frontend-medium-069",
    topic: "Forms, UX & Accessibility",
    question: "Which ARIA attributes connect a form `<input>` to its validation error message `<p id=\"email-err\">` for screen readers?",
    options: [
      "`aria-hidden=\"true\"` and `aria-label=\"email-err\"`",
      "`aria-expanded=\"false\"` and `aria-controls=\"email-err\"`",
      "`aria-invalid=\"true\"` and `aria-describedby=\"email-err\"`",
      "`role=\"presentation\"` and `aria-live=\"off\"`"
    ],
    correctIndex: 2,
    explanation: "`aria-invalid=\"true\"` marks the invalid state and `aria-describedby` instructs screen readers to announce the linked error message on focus."
  },
  {
    id: "frontend-medium-mcq-047",
    number: 47,
    refQuestionId: "frontend-medium-070",
    topic: "Forms, UX & Accessibility",
    question: "Which `aria-live` politeness level should be used on a non-urgent 'Saved draft' toast or '12 results found' status banner?",
    options: [
      "`aria-live=\"assertive\"`",
      "`aria-live=\"off\"`",
      "`aria-live=\"immediate\"`",
      "`aria-live=\"polite\"`"
    ],
    correctIndex: 3,
    explanation: "`aria-live=\"polite\"` waits for a natural pause in screen-reader speech; reserve `assertive` for critical errors."
  },
  {
    id: "frontend-medium-mcq-048",
    number: 48,
    refQuestionId: "frontend-medium-072",
    topic: "Forms, UX & Accessibility",
    question: "What does setting `appRoot.inert = true` do when a custom modal dialog is open?",
    options: [
      "Prevents clicks, text selection, keyboard `Tab` focus, and screen reader navigation from reaching the background `appRoot`",
      "Applies `display: none` to `appRoot`",
      "Deletes all event listeners inside `appRoot` permanently",
      "Freezes CSS animations inside the modal"
    ],
    correctIndex: 0,
    explanation: "The `inert` attribute isolates inactive background regions from pointer, keyboard, and assistive-technology interaction."
  },
  {
    id: "frontend-medium-mcq-049",
    number: 49,
    refQuestionId: "frontend-medium-074",
    topic: "Forms, UX & Accessibility",
    question: "Which built-in browser API formats currencies and dates cleanly by locale without shipping heavy JS libraries?",
    options: [
      "`Date.prototype.toUTCString`",
      "`Intl.NumberFormat` and `Intl.DateTimeFormat`",
      "`JSON.stringify`",
      "`URLSearchParams`"
    ],
    correctIndex: 1,
    explanation: "The standard `Intl` namespace handles locale-aware numbers, currencies, dates, relative times, and plural rules natively."
  },
  {
    id: "frontend-medium-mcq-050",
    number: 50,
    refQuestionId: "frontend-medium-078",
    topic: "Forms, UX & Accessibility",
    question: "What vulnerability did `rel=\"noopener\"` historically prevent on `<a target=\"_blank\">` links?",
    options: [
      "SQL Injection",
      "DNS Cache Poisoning",
      "Reverse tabnabbing via `window.opener` redirecting the original tab",
      "Prototype pollution"
    ],
    correctIndex: 2,
    explanation: "Without `noopener`, older browsers allowed the opened external tab to manipulate `window.opener.location` (reverse tabnabbing)."
  },
  {
    id: "frontend-medium-mcq-051",
    number: 51,
    refQuestionId: "frontend-medium-080",
    topic: "Frontend Security",
    question: "Which type of XSS occurs purely client-side when JS reads `location.hash` and writes it directly into `element.innerHTML`?",
    options: [
      "Server-Side Template Injection",
      "Stored XSS",
      "Cross-Site Request Forgery",
      "DOM-based XSS"
    ],
    correctIndex: 3,
    explanation: "DOM-based XSS flows from an untrusted client source (`location.hash`, `location.search`) into a dangerous DOM sink (`innerHTML`, `eval`)."
  },
  {
    id: "frontend-medium-mcq-052",
    number: 52,
    refQuestionId: "frontend-medium-081",
    topic: "Frontend Security",
    question: "If your app must render rich HTML authored by users (such as sanitized Markdown), what should run before assigning `innerHTML`?",
    options: [
      "An audited HTML sanitizer like DOMPurify configured with a strict tag/attribute allowlist",
      "`encodeURIComponent()`",
      "`JSON.stringify()`",
      "Base64 decoding"
    ],
    correctIndex: 0,
    explanation: "DOMPurify strips dangerous tags (`<script>`, `<iframe>`), inline `on*` handlers, and `javascript:` URLs against a strict allowlist."
  },
  {
    id: "frontend-medium-mcq-053",
    number: 53,
    refQuestionId: "frontend-medium-082",
    topic: "Frontend Security",
    question: "How does `SameSite=Lax` (or `Strict`) on a session cookie help defend against CSRF?",
    options: [
      "It encrypts the cookie payload with AES",
      "It stops the browser from attaching the session cookie on cross-site `POST` forms and subrequests",
      "It allows JavaScript to inspect the cookie securely",
      "It blocks same-origin `fetch()` calls"
    ],
    correctIndex: 1,
    explanation: "`SameSite=Lax` prevents browsers from automatically attaching cookies on cross-site state-changing requests."
  },
  {
    id: "frontend-medium-mcq-054",
    number: 54,
    refQuestionId: "frontend-medium-083",
    topic: "Frontend Security",
    question: "Why does CORS NOT stop a malicious site from mutating state via `<form action=\"https://bank.com/transfer\" method=\"POST\">`?",
    options: [
      "Because HTML `<form>` tags use WebSockets",
      "Because browsers disable CORS on HTTPS domains",
      "Because CORS only blocks reading the response; 'simple' cross-origin form POSTs still reach the server with cookies unless CSRF/SameSite protections reject them",
      "Because `<form>` submissions always send a preflight `OPTIONS` check"
    ],
    correctIndex: 2,
    explanation: "Simple cross-origin requests execute on the server without preflight; CORS only hides the response unless CSRF/SameSite checks block the request."
  },
  {
    id: "frontend-medium-mcq-055",
    number: 55,
    refQuestionId: "frontend-medium-085",
    topic: "Frontend Security",
    question: "Why did OAuth 2.0 deprecate the Implicit Flow in favor of Authorization Code Flow with PKCE for SPAs?",
    options: [
      "Implicit Flow required WebAssembly",
      "PKCE stores the OAuth `client_secret` safely inside `localStorage`",
      "Implicit Flow only worked with `POST` forms",
      "Implicit Flow exposed access tokens directly in the URL hash fragment, risking leaks via browser history, logs, and referrers"
    ],
    correctIndex: 3,
    explanation: "PKCE exchanges an authorization code using a dynamic `code_verifier`/`code_challenge` without exposing tokens in browser URL fragments."
  },
  {
    id: "frontend-medium-mcq-056",
    number: 56,
    refQuestionId: "frontend-medium-086",
    topic: "Frontend Security",
    question: "Which HTTP response header directive stops attackers from embedding your app inside an invisible `<iframe>` for Clickjacking?",
    options: [
      "`Content-Security-Policy: frame-ancestors 'none'` (or `X-Frame-Options: DENY`)",
      "`Access-Control-Allow-Origin: *`",
      "`Cache-Control: no-store`",
      "`Vary: User-Agent`"
    ],
    correctIndex: 0,
    explanation: "CSP `frame-ancestors` (and legacy `X-Frame-Options`) controls which origins are allowed to frame your document."
  },
  {
    id: "frontend-medium-mcq-057",
    number: 57,
    refQuestionId: "frontend-medium-087",
    topic: "Frontend Security",
    question: "What security bug is present in this post-login redirect helper?",
    code: `const params = new URLSearchParams(window.location.search);
const next = params.get("next") || "/";
window.location.assign(next);`,
    language: "javascript",
    options: [
      "`URLSearchParams` cannot parse query strings",
      "An attacker can craft `?next=https://evil.com` or `?next=javascript:alert(1)` causing an Open Redirect or XSS",
      "`window.location.assign` throws in strict mode",
      "The `|| \"/\"` fallback triggers an infinite reload"
    ],
    correctIndex: 1,
    explanation: "Always verify that parsed redirect URLs match `window.location.origin` (or a safe allowlist) before navigating."
  },
  {
    id: "frontend-medium-mcq-058",
    number: 58,
    refQuestionId: "frontend-medium-088",
    topic: "Frontend Security",
    question: "Which object keys must custom deep-merge or query-string utilities reject to prevent Prototype Pollution?",
    options: [
      "`id`, `name`, `value`",
      "`toString`, `length`, `size`",
      "`__proto__`, `constructor`, `prototype`",
      "`data`, `meta`, `errors`"
    ],
    correctIndex: 2,
    explanation: "Assigning user-controlled keys named `__proto__`, `constructor`, or `prototype` during recursive merges can pollute `Object.prototype`."
  },
  {
    id: "frontend-medium-mcq-059",
    number: 59,
    refQuestionId: "frontend-medium-089",
    topic: "Frontend Security",
    question: "Why is serving unsanitized user-uploaded `.svg` files inline on your main application domain dangerous?",
    options: [
      "SVGs consume more bandwidth than uncompressed BMPs",
      "SVGs automatically delete `HttpOnly` cookies",
      "Browsers crash when parsing XML inside HTTPS",
      "SVG files can contain embedded `<script>` tags and `onload` handlers that execute JavaScript on your origin"
    ],
    correctIndex: 3,
    explanation: "SVGs are active XML documents capable of running JS; sanitize them strictly or host uploads on an isolated sandbox domain."
  },
  {
    id: "frontend-medium-mcq-060",
    number: 60,
    refQuestionId: "frontend-medium-090",
    topic: "Frontend Security",
    question: "When receiving cross-window messages via `window.addEventListener('message', handler)`, what check MUST happen first?",
    options: [
      "Check `event.origin` against an exact trusted origin allowlist before reading `event.data`",
      "Call `event.preventDefault()`",
      "Verify `navigator.onLine === true`",
      "Store `event.data` directly in `innerHTML`"
    ],
    correctIndex: 0,
    explanation: "Any window can send a `postMessage` to your page; verifying `event.origin` ensures the sender is legitimate."
  },
  {
    id: "frontend-medium-mcq-061",
    number: 61,
    refQuestionId: "frontend-medium-093",
    topic: "Testing & Reliability",
    question: "In the Frontend Testing Trophy / Pyramid, which layer generally gives the highest confidence-per-minute ROI for UI workflows?",
    options: [
      "Testing CSS variable names with regex",
      "Component integration tests (e.g., Testing Library + MSW) testing real rendered interactions and mocked HTTP boundaries",
      "100% E2E tests against live production databases with zero unit/integration tests",
      "Manual QA checklists only"
    ],
    correctIndex: 1,
    explanation: "Component integration tests verify real DOM rendering, accessibility, state transitions, and HTTP error/success flows fast and reliably."
  },
  {
    id: "frontend-medium-mcq-062",
    number: 62,
    refQuestionId: "frontend-medium-094",
    topic: "Testing & Reliability",
    question: "According to Testing Library best practices, which query should be tried FIRST for finding a Submit button?",
    options: [
      "`container.querySelector('.btn-primary')`",
      "`screen.getByTestId('submit-btn')`",
      "`screen.getByRole('button', { name: /submit/i })`",
      "`document.getElementById('btn-1')`"
    ],
    correctIndex: 2,
    explanation: "`getByRole` mirrors how users and assistive technologies find controls, verifying accessible roles and names simultaneously."
  },
  {
    id: "frontend-medium-mcq-063",
    number: 63,
    refQuestionId: "frontend-medium-095",
    topic: "Testing & Reliability",
    question: "Why is Mock Service Worker (MSW) advantageous over mocking `global.fetch = vi.fn()` directly?",
    options: [
      "MSW runs tests directly inside production Kubernetes clusters",
      "MSW skips HTTP status codes completely",
      "MSW compiles TypeScript faster than esbuild",
      "MSW intercepts real HTTP/fetch calls at the network boundary with reusable handlers across tests, Storybook, and local dev"
    ],
    correctIndex: 3,
    explanation: "MSW decouples tests from internal fetch wrapper details and exercises real Request/Response serialization and error statuses."
  },
  {
    id: "frontend-medium-mcq-064",
    number: 64,
    refQuestionId: "frontend-medium-096",
    topic: "Testing & Reliability",
    question: "Which Testing Library query returns `null` (instead of throwing) so you can assert an element is NOT in the DOM?",
    options: [
      "`queryByText(...)`",
      "`getByText(...)`",
      "`findByText(...)`",
      "`getAllByText(...)`"
    ],
    correctIndex: 0,
    explanation: "`getBy*` throws immediately on 0 matches; `queryBy*` returns `null` for asserting non-existence; `findBy*` returns a Promise for async UI."
  },
  {
    id: "frontend-medium-mcq-065",
    number: 65,
    refQuestionId: "frontend-medium-097",
    topic: "Testing & Reliability",
    question: "What is the biggest anti-pattern that causes flaky Playwright or Cypress E2E tests?",
    options: [
      "Using `getByRole` locators",
      "Inserting arbitrary fixed sleeps like `waitForTimeout(2000)` instead of auto-retrying web-first assertions",
      "Running tests against isolated per-test seed data",
      "Capturing failure traces in CI"
    ],
    correctIndex: 1,
    explanation: "Hardcoded sleeps fail on slow CI machines and waste time on fast ones; rely on auto-waiting web-first assertions."
  },
  {
    id: "frontend-medium-mcq-066",
    number: 66,
    refQuestionId: "frontend-medium-098",
    topic: "Testing & Reliability",
    question: "What kind of bugs does Visual Regression Testing catch that unit/DOM tests commonly miss?",
    options: [
      "Incorrect reducer math",
      "Missing `.env` variables on the backend",
      "Overlapping text, z-index clipping, broken responsive CSS grids, and unintended stylesheet side effects",
      "Expired JWT signatures"
    ],
    correctIndex: 2,
    explanation: "Pixel-diffing rendered browser screenshots catches visual CSS/layout breakage invisible to DOM queries."
  },
  {
    id: "frontend-medium-mcq-067",
    number: 67,
    refQuestionId: "frontend-medium-100",
    topic: "Testing & Reliability",
    question: "How can unit tests verify a 500ms debounced search callback instantly without slowing down the test suite?",
    options: [
      "Use `await new Promise(r => setTimeout(r, 600))` in every test",
      "Skip testing debounced functions",
      "Mock `Math.random()`",
      "Enable fake timers (`vi.useFakeTimers()`) and advance virtual clock time with `vi.advanceTimersByTime(500)`"
    ],
    correctIndex: 3,
    explanation: "Fake timers make debounce, throttle, and retry backoff tests instant and deterministic."
  },
  {
    id: "frontend-medium-mcq-068",
    number: 68,
    refQuestionId: "frontend-medium-101",
    topic: "Testing & Reliability",
    question: "Which error will a React-style UI Error Boundary FAIL to catch, requiring `window.addEventListener('error')` or `'unhandledrejection'` instead?",
    options: [
      "An uncaught rejection inside an async `onClick` handler or `setTimeout` callback",
      "An error thrown synchronously inside a component's render function",
      "An error thrown inside a child component's constructor",
      "An error thrown inside a synchronous layout lifecycle method"
    ],
    correctIndex: 0,
    explanation: "Error Boundaries catch render/tree lifecycle errors, whereas async Promises, timers, and event handlers escape to global `error`/`unhandledrejection` handlers."
  },
  {
    id: "frontend-medium-mcq-069",
    number: 69,
    refQuestionId: "frontend-medium-103",
    topic: "Testing & Reliability",
    question: "How do teams avoid a jarring UI layout flash when evaluating frontend feature flags on initial page load?",
    options: [
      "Wait 3 seconds on a blank screen before rendering",
      "Bootstrap initial flag states during SSR/edge HTML delivery with safe fallback defaults",
      "Store flags inside `sessionStorage` after logout",
      "Reload the page twice on every visit"
    ],
    correctIndex: 1,
    explanation: "Evaluating flags at SSR/edge time and embedding them in the initial payload avoids post-hydration UI swaps."
  },
  {
    id: "frontend-medium-mcq-070",
    number: 70,
    refQuestionId: "frontend-medium-104",
    topic: "Testing & Reliability",
    question: "What does a CI Performance Budget tool like `size-limit` or Lighthouse CI enforce?",
    options: [
      "Maximum database row count in staging",
      "Minimum developer typing speed",
      "Automated failure when PRs exceed bundle size limits or regress Core Web Vitals thresholds",
      "Automatic SemVer major bumps on every commit"
    ],
    correctIndex: 2,
    explanation: "Performance budgets turn bundle weight and CWV targets into enforceable automated CI gates."
  },
  {
    id: "frontend-medium-mcq-071",
    number: 71,
    refQuestionId: "frontend-medium-006",
    topic: "Critical Rendering Path & Performance",
    question: "Why might an app inline a tiny ~2 KB snippet of critical CSS in `<head>` and defer the rest of its stylesheet?",
    options: [
      "Because browsers ignore external `.css` files over 5 KB",
      "To prevent `DOMContentLoaded` from firing",
      "To force Layout Thrashing",
      "So the browser can paint above-the-fold content on the very first HTML round-trip without waiting for external CSS"
    ],
    correctIndex: 3,
    explanation: "Inlining critical above-the-fold CSS removes render-blocking network round-trips for First Contentful Paint."
  },
  {
    id: "frontend-medium-mcq-072",
    number: 72,
    refQuestionId: "frontend-medium-009",
    topic: "Critical Rendering Path & Performance",
    question: "When calling `requestIdleCallback(work, { timeout: 2000 })`, what does `{ timeout: 2000 }` guarantee?",
    options: [
      "Even if the main thread stays continuously busy, `work` will execute after at most 2 seconds instead of starving forever",
      "The callback will abort if it takes longer than 2 seconds",
      "The browser throttles the network for 2 seconds",
      "The callback executes on a background Web Worker"
    ],
    correctIndex: 0,
    explanation: "Providing a `timeout` ensures low-priority idle work still runs within a bounded window on busy devices."
  },
  {
    id: "frontend-medium-mcq-073",
    number: 73,
    refQuestionId: "frontend-medium-012",
    topic: "Critical Rendering Path & Performance",
    question: "Which browser observer watches a DOM subtree for added/removed child nodes or attribute changes?",
    options: [
      "`IntersectionObserver`",
      "`MutationObserver`",
      "`ResizeObserver`",
      "`ReportingObserver`"
    ],
    correctIndex: 1,
    explanation: "`MutationObserver` delivers batched asynchronous notifications whenever observed DOM nodes, text, or attributes change."
  },
  {
    id: "frontend-medium-mcq-074",
    number: 74,
    refQuestionId: "frontend-medium-014",
    topic: "Critical Rendering Path & Performance",
    question: "What does `contain: layout paint` allow the browser rendering engine to optimize?",
    options: [
      "Disabling CORS on images",
      "Skipping HTML parsing completely",
      "Isolating layout and paint invalidations inside the element so updates don't force full-document recalculations",
      "Running CSS animations inside IndexedDB"
    ],
    correctIndex: 2,
    explanation: "CSS containment bounds the blast radius of DOM/style updates to the contained subtree."
  },
  {
    id: "frontend-medium-mcq-075",
    number: 75,
    refQuestionId: "frontend-medium-019",
    topic: "Core Web Vitals & Metrics",
    question: "What is the key difference between Lighthouse Lab testing and Chrome UX Report (CrUX) / `web-vitals` RUM data?",
    options: [
      "Lighthouse measures only SEO while RUM measures only CSS size",
      "RUM cannot measure LCP or CLS",
      "Lighthouse runs on real users' phones in production",
      "Lighthouse runs in a controlled synthetic environment (great for CI debugging), whereas RUM captures actual user sessions across real networks and devices"
    ],
    correctIndex: 3,
    explanation: "Synthetic lab runs catch regressions reproducibly before release; RUM reflects real-world field distribution across devices and user interactions."
  },
  {
    id: "frontend-medium-mcq-076",
    number: 76,
    refQuestionId: "frontend-medium-024",
    topic: "Core Web Vitals & Metrics",
    question: "Which API records custom named intervals that show up directly in Chrome DevTools Performance timelines?",
    options: [
      "`performance.mark()` and `performance.measure()`",
      "`console.dir()`",
      "`history.pushState()`",
      "`navigator.sendBeacon()`"
    ],
    correctIndex: 0,
    explanation: "The User Timing API (`performance.mark`/`measure`) instruments custom durations visible in DevTools and `PerformanceObserver`."
  },
  {
    id: "frontend-medium-mcq-077",
    number: 77,
    refQuestionId: "frontend-medium-028",
    topic: "State Management Architecture",
    question: "What does the Stale-While-Revalidate (SWR) strategy do when a user revisits a cached dashboard view?",
    options: [
      "Clears the cache and blocks on a spinner until the network responds",
      "Renders cached data immediately for 0ms perceived load while silently fetching fresh data in the background",
      "Stores responses permanently and never re-fetches",
      "Only works when the user is offline"
    ],
    correctIndex: 1,
    explanation: "SWR prioritizes instant display from cache while quietly refreshing data in the background."
  },
  {
    id: "frontend-medium-mcq-078",
    number: 78,
    refQuestionId: "frontend-medium-032",
    topic: "State Management Architecture",
    question: "What is the primary architectural benefit of unidirectional data flow (Action -> Reducer -> State -> View)?",
    options: [
      "Components mutate global variables directly from anywhere",
      "It eliminates the need for network requests",
      "Every state transition goes through deterministic pure functions, making bugs reproducible and traceable",
      "It turns synchronous JS into WebAssembly"
    ],
    correctIndex: 2,
    explanation: "Centralized action-driven state transitions keep updates predictable, testable, and easy to inspect in dev tools."
  },
  {
    id: "frontend-medium-mcq-079",
    number: 79,
    refQuestionId: "frontend-medium-036",
    topic: "State Management Architecture",
    question: "Where should state like 'is this dropdown menu open' live?",
    options: [
      "In a global Redux store persisted to `localStorage`",
      "In a backend PostgreSQL table",
      "In URL query parameters",
      "Locally inside the dropdown component itself"
    ],
    correctIndex: 3,
    explanation: "Keep ephemeral UI state co-located inside the component that owns it rather than polluting global stores."
  },
  {
    id: "frontend-medium-mcq-080",
    number: 80,
    refQuestionId: "frontend-medium-037",
    topic: "State Management Architecture",
    question: "When might uncontrolled inputs (read via `FormData` or `ref` on submit) be preferable over controlled inputs?",
    options: [
      "In huge multi-hundred-field forms where re-rendering the parent tree on every keystroke causes typing lag",
      "When you need instant currency masking on every character",
      "When integrating with WebSockets",
      "When CSS Grid is used for form layout"
    ],
    correctIndex: 0,
    explanation: "Uncontrolled inputs avoid framework state updates on every keystroke, keeping large forms snappy."
  },
  {
    id: "frontend-medium-mcq-081",
    number: 81,
    refQuestionId: "frontend-medium-039",
    topic: "State Management Architecture",
    question: "Why should components subscribe to narrow store selectors (e.g. `state => state.user.name`) instead of `state => state`?",
    options: [
      "`state => state` throws a ReferenceError in ES modules",
      "Subscribing to the root store object triggers unnecessary re-renders whenever any unrelated slice changes",
      "Narrow selectors automatically persist data to IndexedDB",
      "Root selectors disable `AbortController`"
    ],
    correctIndex: 1,
    explanation: "Granular selectors prevent cascading re-renders across components when unrelated global fields mutate."
  },
  {
    id: "frontend-medium-mcq-082",
    number: 82,
    refQuestionId: "frontend-medium-047",
    topic: "Bundling, Code Splitting & Caching",
    question: "What does `Cache-Control: public, s-maxage=300, stale-while-revalidate=600` tell a shared CDN?",
    options: [
      "Only the user's browser may cache it; CDNs must bypass",
      "Delete the cached object after 600ms",
      "Serve fresh from CDN for 300s, and for the next 600s serve the stale copy immediately while revalidating asynchronously",
      "Disable `ETag` headers completely"
    ],
    correctIndex: 2,
    explanation: "`s-maxage` configures shared CDN TTL, and `stale-while-revalidate` serves slightly stale edge responses instantly during background refresh."
  },
  {
    id: "frontend-medium-mcq-083",
    number: 83,
    refQuestionId: "frontend-medium-050",
    topic: "Bundling, Code Splitting & Caching",
    question: "Why can splitting an app into 400 tiny 2 KB chunks backfire even on HTTP/2?",
    options: [
      "HTTP/2 only allows 6 requests per origin",
      "Browsers reject files smaller than 5 KB",
      "Treeshaking stops working when there are multiple chunks",
      "Too many tiny files reduce Brotli/Gzip compression efficiency and increase request scheduling/header overhead"
    ],
    correctIndex: 3,
    explanation: "Over-fragmentation hurts dictionary compression ratios and adds network request waterfalls; aim for balanced vendor/route chunks."
  },
  {
    id: "frontend-medium-mcq-084",
    number: 84,
    refQuestionId: "frontend-medium-052",
    topic: "Bundling, Code Splitting & Caching",
    question: "Why is inlining a 120 KB PNG hero photo as a base64 `data:` URI inside your JS/CSS bundle an anti-pattern?",
    options: [
      "Base64 inflates size by ~33%, blocks JS/CSS parsing, and prevents independent HTTP image caching",
      "Browsers cannot decode PNG base64 URIs",
      "Data URIs trigger CORS preflight requests",
      "Data URIs break `alt` text"
    ],
    correctIndex: 0,
    explanation: "Reserve Data URI inlining for tiny icons (<2–4 KB); larger images should remain cacheable binary files."
  },
  {
    id: "frontend-medium-mcq-085",
    number: 85,
    refQuestionId: "frontend-medium-053",
    topic: "Bundling, Code Splitting & Caching",
    question: "What problem does `<script type=\"importmap\">` solve in native browser ES Modules?",
    options: [
      "It compiles JSX directly in the browser",
      "It maps bare package specifiers like `'lodash-es'` to concrete CDN or local URLs without a bundler",
      "It encrypts module source code",
      "It replaces `package-lock.json` on Node servers"
    ],
    correctIndex: 1,
    explanation: "Import maps resolve bare module specifiers natively in the browser so standard `import` syntax works without build-time rewriting."
  },
  {
    id: "frontend-medium-mcq-086",
    number: 86,
    refQuestionId: "frontend-medium-056",
    topic: "Networking & Fetch Patterns",
    question: "How does `fetch('/api/slow', { signal: AbortSignal.timeout(4000) })` protect the UI?",
    options: [
      "It retries the request 4,000 times",
      "It caches the response for 4 seconds",
      "It automatically aborts the request if no response completes within 4 seconds",
      "It compresses the request body after 4 seconds"
    ],
    correctIndex: 2,
    explanation: "`AbortSignal.timeout(ms)` creates an automatically aborting signal so stalled requests don't hang UI spinners indefinitely."
  },
  {
    id: "frontend-medium-mcq-087",
    number: 87,
    refQuestionId: "frontend-medium-060",
    topic: "Networking & Fetch Patterns",
    question: "What does in-flight GET request deduplication achieve when four dashboard widgets call `getUser()` simultaneously?",
    options: [
      "All four calls fail with `429 Too Many Requests`",
      "It stores the user object in `document.cookie`",
      "It runs each request sequentially one after another",
      "It shares a single pending Promise across all four callers so only one network HTTP request is sent"
    ],
    correctIndex: 3,
    explanation: "Coalescing concurrent identical GETs by cache key prevents redundant duplicate network traffic on mount."
  },
  {
    id: "frontend-medium-mcq-088",
    number: 88,
    refQuestionId: "frontend-medium-065",
    topic: "Networking & Fetch Patterns",
    question: "Why do most GraphQL clients (Apollo, Relay, urql) rely on in-memory normalized caches instead of browser HTTP caching?",
    options: [
      "Because GraphQL typically sends queries as `POST /graphql` with JSON bodies, which standard HTTP/CDN GET caches do not cache out of the box",
      "Because GraphQL responses are encrypted binaries",
      "Because browsers ban caching JSON responses",
      "Because GraphQL cannot return HTTP 200"
    ],
    correctIndex: 0,
    explanation: "Since GraphQL operations usually travel over `POST`, clients normalize entities by `__typename + id` in memory rather than relying on URL caches."
  },
  {
    id: "frontend-medium-mcq-089",
    number: 89,
    refQuestionId: "frontend-medium-066",
    topic: "Networking & Fetch Patterns",
    question: "Why can `navigator.onLine === true` still result in failed `fetch()` calls?",
    options: [
      "`navigator.onLine` is inverted in Chrome",
      "`navigator.onLine` only checks local network interface status, not whether internet/DNS/API servers are actually reachable (e.g. captive Wi-Fi)",
      "`navigator.onLine` only works over WebSockets",
      "`navigator.onLine` returns `true` only when Service Workers are disabled"
    ],
    correctIndex: 1,
    explanation: "Treat `navigator.onLine === false` as definitely offline, but treat `true` optimistically and always handle network failures/timeouts."
  },
  {
    id: "frontend-medium-mcq-090",
    number: 90,
    refQuestionId: "frontend-medium-068",
    topic: "Forms, UX & Accessibility",
    question: "What is a major benefit of using schema validation libraries like Zod or Valibot across a frontend app?",
    options: [
      "They automatically style CSS forms",
      "They bypass server-side authorization checks",
      "They enforce consistent declarative rules across both form inputs and API response parsing from one schema",
      "They eliminate the need for `<label>` elements"
    ],
    correctIndex: 2,
    explanation: "Schema validators unify form field validation, cross-field rules, and runtime API payload validation cleanly."
  },
  {
    id: "frontend-medium-mcq-091",
    number: 91,
    refQuestionId: "frontend-medium-073",
    topic: "Forms, UX & Accessibility",
    question: "When is a Skeleton Screen better than a centered Spinner?",
    options: [
      "For a 45-second file upload",
      "Inside a small Submit button",
      "When the final layout shape is completely unknown",
      "During predictable initial page/card loads (~0.5–3s) to mirror final geometry, improve perceived speed, and prevent CLS"
    ],
    correctIndex: 3,
    explanation: "Matching skeleton dimensions preserves layout stability and improves perceived responsiveness on initial content loads."
  },
  {
    id: "frontend-medium-mcq-092",
    number: 92,
    refQuestionId: "frontend-medium-075",
    topic: "Forms, UX & Accessibility",
    question: "How should JavaScript animations or `scrollIntoView` honor OS reduced-motion settings?",
    options: [
      "Check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` and switch smooth/bouncy motion to instant or subtle transitions",
      "Ignore OS settings and always use `behavior: 'smooth'`",
      "Set `opacity: 0` on the entire document",
      "Disable all keyboard navigation"
    ],
    correctIndex: 0,
    explanation: "Check `matchMedia('(prefers-reduced-motion: reduce)')` in JS before triggering smooth scrolling or scripted animations."
  },
  {
    id: "frontend-medium-mcq-093",
    number: 93,
    refQuestionId: "frontend-medium-076",
    topic: "Forms, UX & Accessibility",
    question: "Which CSS media feature specifically detects touchscreens with less precise finger pointing so you can enlarge tap targets?",
    options: [
      "`@media (hover: hover)`",
      "`@media (pointer: coarse)`",
      "`@media (prefers-contrast: more)`",
      "`@media (color-gamut: p3)`"
    ],
    correctIndex: 1,
    explanation: "`pointer: coarse` targets touch-primary devices so buttons and checkboxes can scale up to >=44x44px comfortably."
  },
  {
    id: "frontend-medium-mcq-094",
    number: 94,
    refQuestionId: "frontend-medium-077",
    topic: "Forms, UX & Accessibility",
    question: "What is mandatory to make a drag-and-drop Kanban board accessible?",
    options: [
      "Using `div` elements with `draggable=\"true\"` only",
      "Hiding cards with `aria-hidden=\"true\"`",
      "Providing full keyboard/button alternatives (e.g., Move Up/Down or column selector) with `aria-live` status announcements",
      "Disabling focus outlines on cards"
    ],
    correctIndex: 2,
    explanation: "Pointer-only drag-and-drop is unusable for keyboard and screen-reader users without keyboard controls and live-region feedback."
  },
  {
    id: "frontend-medium-mcq-095",
    number: 95,
    refQuestionId: "frontend-medium-084",
    topic: "Frontend Security",
    question: "Which storage approach provides the strongest protection against persistent XSS token theft for long-lived refresh tokens?",
    options: [
      "Plain `localStorage`",
      "`sessionStorage`",
      "URL query parameters",
      "`HttpOnly; Secure; SameSite` cookies managed by the backend (never readable by client JS)"
    ],
    correctIndex: 3,
    explanation: "`HttpOnly` cookies cannot be read via `document.cookie` or JS, shielding refresh tokens from XSS exfiltration."
  },
  {
    id: "frontend-medium-mcq-096",
    number: 96,
    refQuestionId: "frontend-medium-091",
    topic: "Frontend Security",
    question: "Which combination helps defend against compromised npm packages or CDN supply-chain tampering on the frontend?",
    options: [
      "Committed lockfiles with hashes, dependency vulnerability audits, minimal dependencies, and SRI + strict CSP",
      "Deleting `package-lock.json` before every build",
      "Always installing `latest` floating versions in CI",
      "Disabling HTTPS on staging"
    ],
    correctIndex: 0,
    explanation: "Lockfile integrity, automated audits, least-privilege third-party dependencies, SRI, and CSP form layered supply-chain defense."
  },
  {
    id: "frontend-medium-mcq-097",
    number: 97,
    refQuestionId: "frontend-medium-092",
    topic: "Frontend Security",
    question: "Why should password-reset tokens or API keys NEVER be passed in URL query strings (`?token=secret`)?",
    options: [
      "Query strings cannot contain letters",
      "URLs leak into browser history, server/proxy access logs, analytics telemetry, and third-party `Referer` headers",
      "`URLSearchParams` automatically deletes keys named `token`",
      "HTTPS does not encrypt URL query parameters"
    ],
    correctIndex: 1,
    explanation: "Sensitive tokens in URLs persist in history/logs and leak via `Referer` headers; prefer headers or POST bodies (and `Referrer-Policy: no-referrer` on reset links)."
  },
  {
    id: "frontend-medium-mcq-098",
    number: 98,
    refQuestionId: "frontend-medium-099",
    topic: "Testing & Reliability",
    question: "If automated `axe-core` tests report 0 violations in CI, why is manual accessibility testing still required?",
    options: [
      "`axe-core` only checks font sizes",
      "`axe-core` refuses to run in Chromium",
      "Automated rules only catch ~30–50% of WCAG issues; keyboard flow, logical focus restoration, and meaningful label phrasing require human testing",
      "Screen readers ignore ARIA completely"
    ],
    correctIndex: 2,
    explanation: "Automated checks catch structural errors (contrast, missing `alt`, invalid ARIA), while keyboard usability and screen-reader UX require manual verification."
  },
  {
    id: "frontend-medium-mcq-099",
    number: 99,
    refQuestionId: "frontend-medium-102",
    topic: "Testing & Reliability",
    question: "How should CI handle production source maps when integrating Sentry or Datadog RUM?",
    options: [
      "Publish unminified source code in `public/src/`",
      "Never generate source maps at all",
      "Embed `.map` files inline inside HTML `<script>` tags",
      "Generate hidden source maps, upload them privately to the error tracker per release SHA, and exclude `.map` files from public CDN deploys"
    ],
    correctIndex: 3,
    explanation: "Hidden source maps uploaded privately decode production stack traces without exposing original source code to the public web."
  },
  {
    id: "frontend-medium-mcq-100",
    number: 100,
    refQuestionId: "frontend-medium-105",
    topic: "Testing & Reliability",
    question: "What does Frontend-Backend Contract Testing (e.g., Pact or OpenAPI schema validation) prevent?",
    options: [
      "Silent API drift where backend field renames or enum changes pass mocked frontend unit tests yet break in production",
      "CSS specificity collisions",
      "Browser bfcache eviction",
      "WebSocket ping timeouts"
    ],
    correctIndex: 0,
    explanation: "Contract testing verifies that frontend mocks/schemas stay synchronized with actual backend API responses in CI."
  }
];

