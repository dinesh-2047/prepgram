export const QUESTIONS = [
  {
    id: "frontend-medium-001",
    number: 1,
    topic: "Critical Rendering Path & Performance",
    question: "Walk through every stage of the browser's Critical Rendering Path (CRP) from HTML bytes to pixels on screen.",
    answer: "The CRP follows six core stages: 1) Parse HTML bytes into the DOM tree; 2) Parse CSS bytes into the CSSOM tree; 3) Combine DOM and CSSOM into the Render Tree (only visible nodes); 4) Run Layout (Reflow) to compute exact box coordinates and sizes; 5) Paint pixels into layers (text, colors, borders, shadows); and 6) Composite those layers onto the GPU screen buffer.",
    keyTakeaway: "DOM + CSSOM -> Render Tree -> Layout -> Paint -> Composite; optimizing CRP reduces time to first render."
  },
  {
    id: "frontend-medium-002",
    number: 2,
    topic: "Critical Rendering Path & Performance",
    question: "What is the difference between Reflow (Layout), Repaint, and Compositing-only updates?",
    answer: "Reflow recalculates element geometry and positions (triggered by changing `width`, `height`, `top`, `font-size`, or inserting DOM nodes) and cascades through descendants/siblings. Repaint redraws visual styles without changing geometry (like `color` or `background-color`). Compositing-only updates (`transform`, `opacity`) skip both Layout and Paint and run directly on the GPU.",
    code: `/* Expensive: triggers Layout + Paint on every frame */
.slide-bad { left: 200px; }

/* Smooth: handled on the compositor thread */
.slide-good { transform: translateX(200px); }`,
    language: "css",
    keyTakeaway: "Animate `transform` and `opacity` to stay on the GPU compositor and bypass Layout and Paint."
  },
  {
    id: "frontend-medium-003",
    number: 3,
    topic: "Critical Rendering Path & Performance",
    question: "What causes Layout Thrashing (forced synchronous layout), and how do you eliminate it?",
    answer: "Layout thrashing occurs when JavaScript repeatedly interleaves DOM style writes and geometric reads (such as `offsetHeight` or `getBoundingClientRect()`) inside a loop. Reading a layout property forces the browser to flush pending style changes and run a synchronous layout immediately on every iteration. Fix it by batching all DOM reads before all DOM writes (or using `requestAnimationFrame`).",
    code: `// Bad: forces synchronous layout on every iteration
cards.forEach((card) => {
  const height = card.offsetHeight; // Read (flushes layout)
  card.style.height = height + 10 + "px"; // Write (invalidates layout)
});

// Good: batch reads first, then batch writes
const heights = cards.map((card) => card.offsetHeight);
cards.forEach((card, i) => {
  card.style.height = heights[i] + 10 + "px";
});`,
    language: "javascript",
    keyTakeaway: "Never interleave layout reads (`offsetWidth`, `getBoundingClientRect`) and style writes inside loops; batch reads then writes."
  },
  {
    id: "frontend-medium-004",
    number: 4,
    topic: "Critical Rendering Path & Performance",
    question: "How does CSS `will-change` work, and why is overusing it harmful?",
    answer: "`will-change: transform` hints to the browser in advance to promote an element onto its own GPU compositor layer before an animation starts, preventing initial frame stutter. However, promoting hundreds of elements consumes huge amounts of GPU VRAM and increases layer-compositing overhead, degrading performance on mobile devices.",
    code: `.drawer {
  transition: transform 250ms ease-out;
  will-change: transform;
}`,
    language: "css",
    keyTakeaway: "Apply `will-change` sparingly only to elements actively about to animate; never blanket-apply it via `*`."
  },
  {
    id: "frontend-medium-005",
    number: 5,
    topic: "Critical Rendering Path & Performance",
    question: "How do `content-visibility: auto` and `contain-intrinsic-size` accelerate long pages?",
    answer: "`content-visibility: auto` tells the browser to skip layout and paint work for offscreen sections until they scroll near the viewport. Pairing it with `contain-intrinsic-size` supplies an estimated placeholder height so the scrollbar doesn't jump wildly as sections enter view.",
    code: `.feed-section {
  content-visibility: auto;
  contain-intrinsic-size: 0 600px;
}`,
    language: "css",
    keyTakeaway: "`content-visibility: auto` cuts initial rendering cost on long pages, while `contain-intrinsic-size` stabilizes scrollbar height."
  },
  {
    id: "frontend-medium-006",
    number: 6,
    topic: "Critical Rendering Path & Performance",
    question: "How can you optimize render-blocking CSS for faster First Contentful Paint?",
    answer: "Extract and inline small critical above-the-fold CSS directly in `<head>`, load non-critical stylesheets asynchronously (for example via `media=\"print\" onload=\"this.media='all'\"` or route-level CSS splitting), and split print/orientation stylesheets using matching `media` attributes so non-matching styles don't block first paint.",
    code: `<style>/* Minimal critical above-the-fold CSS */</style>
<link rel="stylesheet" href="/non-critical.css" media="print" onload="this.media='all'" />`,
    language: "html",
    keyTakeaway: "Keep `<head>` CSS minimal and defer non-critical styles so the browser paints above-the-fold content immediately."
  },
  {
    id: "frontend-medium-007",
    number: 7,
    topic: "Critical Rendering Path & Performance",
    question: "Compare `<link rel=\"preload\">`, `<link rel=\"modulepreload\">`, `<link rel=\"prefetch\">`, and `<link rel=\"dns-prefetch\">`.",
    answer: "`dns-prefetch` resolves DNS early for an external origin. `preload` fetches a high-priority resource required for the CURRENT navigation immediately. `modulepreload` fetches, parses, and compiles an ES module graph in parallel for the current page. `prefetch` speculatively fetches low-priority assets likely needed for the NEXT navigation during idle time.",
    code: `<link rel="dns-prefetch" href="https://cdn.example.com" />
<link rel="preload" href="/hero.avif" as="image" fetchpriority="high" />
<link rel="modulepreload" href="/assets/app-entry.js" />
<link rel="prefetch" href="/assets/settings-chunk.js" />`,
    language: "html",
    keyTakeaway: "Use `preload`/`modulepreload` for critical current-page assets and `prefetch` for probable next-page routes."
  },
  {
    id: "frontend-medium-008",
    number: 8,
    topic: "Critical Rendering Path & Performance",
    question: "Why is `requestAnimationFrame` superior to `setTimeout` for visual animations?",
    answer: "`setTimeout(..., 16)` drifts out of sync with the display's refresh cycle (60Hz/120Hz), causing dropped or doubled frames, and continues burning CPU in background tabs. `requestAnimationFrame` schedules your callback right before the browser's next repaint, matching the monitor's refresh rate and automatically throttling in hidden tabs.",
    code: `function animateProgress(start, duration) {
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    bar.style.transform = \`scaleX(\${progress})\`;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}`,
    language: "javascript",
    keyTakeaway: "`requestAnimationFrame` synchronizes JS visual updates to the browser's exact vsync paint cycle."
  },
  {
    id: "frontend-medium-009",
    number: 9,
    topic: "Critical Rendering Path & Performance",
    question: "When should you use `requestIdleCallback`, and what are its limitations?",
    answer: "`requestIdleCallback` queues low-priority work (like sending non-urgent telemetry or pre-indexing search data) to run only when the main thread has spare idle time at the end of a frame. It includes a `timeout` fallback so tasks don't starve indefinitely, and Safari lacks native support (requiring a `setTimeout` shim).",
    code: `const scheduleIdle = window.requestIdleCallback || ((cb) => setTimeout(() => cb({ timeRemaining: () => 0 }), 50));

scheduleIdle((deadline) => {
  while (queue.length && deadline.timeRemaining() > 2) {
    processNextAnalyticsEvent(queue.shift());
  }
}, { timeout: 2000 });`,
    language: "javascript",
    keyTakeaway: "`requestIdleCallback` runs background tasks during frame idle slices; always provide a fallback and timeout."
  },
  {
    id: "frontend-medium-010",
    number: 10,
    topic: "Critical Rendering Path & Performance",
    question: "Why is `IntersectionObserver` preferred over `scroll` event listeners for lazy loading and infinite scroll?",
    answer: "`scroll` listeners fire dozens of times per second on the main thread and usually call `getBoundingClientRect()`, triggering forced layouts. `IntersectionObserver` performs intersection math asynchronously inside the browser engine and invokes your callback only when target elements cross configured visibility thresholds.",
    code: `const observer = new IntersectionObserver((entries, obs) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      loadImage(entry.target);
      obs.unobserve(entry.target);
    }
  }
}, { rootMargin: "200px 0px" });

document.querySelectorAll("img[data-src]").forEach((img) => observer.observe(img));`,
    language: "javascript",
    keyTakeaway: "`IntersectionObserver` monitors viewport visibility off the main thread without expensive scroll-handler polling."
  },
  {
    id: "frontend-medium-011",
    number: 11,
    topic: "Critical Rendering Path & Performance",
    question: "What problem does `ResizeObserver` solve that `window.addEventListener('resize')` cannot?",
    answer: "`window.resize` only fires when the entire browser viewport changes size. `ResizeObserver` notifies you whenever an individual container element changes dimensions—for example when a sidebar collapses, CSS Grid wraps, or dynamic content expands—allowing responsive component layouts and chart redraws.",
    code: `const ro = new ResizeObserver((entries) => {
  for (const entry of entries) {
    const { width } = entry.contentRect;
    redrawChart(width);
  }
});
ro.observe(chartContainer);`,
    language: "javascript",
    keyTakeaway: "`ResizeObserver` tracks element-level dimension changes regardless of whether the window itself resized."
  },
  {
    id: "frontend-medium-012",
    number: 12,
    topic: "Critical Rendering Path & Performance",
    question: "What does `MutationObserver` do, and what are its practical use cases?",
    answer: "`MutationObserver` asynchronously observes changes to a DOM subtree (added/removed child nodes, attribute updates, or text mutations) in batches. It is useful for third-party script integration, auto-resizing embedded widgets, or cleaning up external DOM hooks when elements are removed.",
    code: `const mo = new MutationObserver((mutations) => {
  for (const m of mutations) {
    if (m.type === "childList") console.log("Children changed:", m.addedNodes.length);
  }
});
mo.observe(container, { childList: true, subtree: true });`,
    language: "javascript",
    keyTakeaway: "`MutationObserver` batches DOM structural and attribute changes asynchronously without polling."
  },
  {
    id: "frontend-medium-013",
    number: 13,
    topic: "Critical Rendering Path & Performance",
    question: "What is a Long Task on the main thread, and how do you break one up to keep UI responsive?",
    answer: "A Long Task is any continuous main-thread execution lasting over 50ms, during which the browser cannot respond to clicks, typing, or frame paints. Break heavy work into small chunks and yield back to the event loop between chunks using `scheduler.yield()` (with a `setTimeout(..., 0)` fallback) or offload CPU-bound loops to a Web Worker.",
    code: `const yieldToMain = () =>
  window.scheduler?.yield ? window.scheduler.yield() : new Promise((r) => setTimeout(r, 0));

async function processItems(items) {
  let start = performance.now();
  for (const item of items) {
    heavyTransform(item);
    if (performance.now() - start > 16) {
      await yieldToMain();
      start = performance.now();
    }
  }
}`,
    language: "javascript",
    keyTakeaway: "Yielding every ~16–50ms (or using Web Workers) keeps main-thread input delay low during heavy work."
  },
  {
    id: "frontend-medium-014",
    number: 14,
    topic: "Critical Rendering Path & Performance",
    question: "Why can CSS `contain: layout paint` speed up complex interactive widgets?",
    answer: "CSS containment tells the browser that an element's internal subtree is independent of the rest of the page. When something inside changes, the browser can re-layout and repaint only that contained subtree instead of invalidating the entire document.",
    keyTakeaway: "CSS `contain` limits layout and paint invalidation scope to a self-contained component boundary."
  },
  {
    id: "frontend-medium-015",
    number: 15,
    topic: "Core Web Vitals & Metrics",
    question: "What is Largest Contentful Paint (LCP), what counts as 'good', and how do you optimize its 4 sub-parts?",
    answer: "LCP measures how quickly the largest visible image, video poster, or text block in the viewport finishes rendering; Google considers <= 2.5 seconds at the 75th percentile 'good'. LCP breaks down into: TTFB (optimize server/CDN), Resource Load Delay (remove `loading=\"lazy\"` on LCP image, add `fetchpriority=\"high\"` or preload), Resource Load Duration (use AVIF/WebP + responsive `srcset`), and Element Render Delay (minimize render-blocking CSS/JS).",
    keyTakeaway: "Optimize LCP across TTFB, early discovery (`fetchpriority=\"high\"`), compressed media, and zero render-blocking bottlenecks."
  },
  {
    id: "frontend-medium-016",
    number: 16,
    topic: "Core Web Vitals & Metrics",
    question: "What is Interaction to Next Paint (INP), how did it improve on FID, and what are its three phases?",
    answer: "INP replaced First Input Delay (FID) as a Core Web Vital (good <= 200ms). While FID only measured the initial delay of the first interaction, INP tracks ALL clicks, taps, and key presses over the entire page lifecycle and reports near the worst interaction latency. Each interaction consists of Input Delay (waiting on main thread), Processing Duration (event callbacks), and Presentation Delay (layout + paint to next frame).",
    keyTakeaway: "INP measures full end-to-end responsiveness across the entire session: Input Delay + Event Handler + Next Paint."
  },
  {
    id: "frontend-medium-017",
    number: 17,
    topic: "Core Web Vitals & Metrics",
    question: "How is Cumulative Layout Shift (CLS) calculated, and what causes unexpected shifts?",
    answer: "CLS measures visual stability across session windows (good <= 0.1). Each unexpected shift score equals `impact fraction` (area of viewport affected) multiplied by `distance fraction` (how far elements moved). Common causes include images/ads/embeds without reserved dimensions, dynamically injected banners above existing content, and web fonts swapping with mismatched metrics.",
    keyTakeaway: "Prevent CLS by reserving explicit dimensions (`aspect-ratio`, `width`/`height`, skeleton heights) and avoiding top-of-page insertions."
  },
  {
    id: "frontend-medium-018",
    number: 18,
    topic: "Core Web Vitals & Metrics",
    question: "What do TTFB, FCP, and TBT measure, and how do lab metrics relate to field metrics?",
    answer: "TTFB (Time to First Byte) measures server/network response latency until the first byte arrives. FCP (First Contentful Paint) marks when the first text or image renders. TBT (Total Blocking Time) sums main-thread blocking time (>50ms tasks) between FCP and TTI in synthetic lab tests (Lighthouse), serving as a lab proxy for field INP.",
    keyTakeaway: "TBT is the synthetic lab proxy for INP; lowering Long Tasks improves both TBT and real-user INP."
  },
  {
    id: "frontend-medium-019",
    number: 19,
    topic: "Core Web Vitals & Metrics",
    question: "Compare Synthetic (Lab) testing with Real User Monitoring (RUM) for web performance.",
    answer: "Lab testing (Lighthouse, WebPageTest) runs in a controlled environment with fixed throttling—great for debugging regressions in CI before shipping, though it misses real-world device diversity and post-load interactions. RUM (Chrome UX Report / `web-vitals` JS library) collects Core Web Vitals from actual users across real networks, CPUs, and caches.",
    code: `import { onLCP, onINP, onCLS } from "web-vitals";

function sendMetric(metric) {
  navigator.sendBeacon("/analytics/vitals", JSON.stringify(metric));
}

onLCP(sendMetric);
onINP(sendMetric);
onCLS(sendMetric);`,
    language: "javascript",
    keyTakeaway: "Use Lab tools to reproduce and prevent regressions in CI, and RUM to measure actual user experience in production."
  },
  {
    id: "frontend-medium-020",
    number: 20,
    topic: "Core Web Vitals & Metrics",
    question: "How can web font loading cause CLS, and how do `size-adjust` and `font-display: optional` fix it?",
    answer: "When `font-display: swap` swaps from a fallback system font to a web font with different glyph widths/heights, paragraphs reflow and trigger CLS. Using CSS `@font-face` metric overrides (`size-adjust`, `ascent-override`, `descent-override`) aligns the fallback font's box dimensions to the web font, while `font-display: optional` skips swapping if the font isn't cached within ~100ms.",
    code: `@font-face {
  font-family: "Inter-Fallback";
  src: local("Arial");
  size-adjust: 107%;
  ascent-override: 90%;
}`,
    language: "css",
    keyTakeaway: "Align fallback font metrics with `size-adjust` or use `font-display: optional` to eliminate font-swap CLS."
  },
  {
    id: "frontend-medium-021",
    number: 21,
    topic: "Core Web Vitals & Metrics",
    question: "What is the Back/Forward Cache (bfcache), and what common coding mistakes disable it?",
    answer: "bfcache is an in-memory browser snapshot of a full page (including JS heap) that makes Back/Forward button navigation instantaneous. Common mistakes that disqualify a page from bfcache include registering `unload` listeners (use `pagehide` instead), returning `Cache-Control: no-store` on HTML, or leaving open IndexedDB transactions or WebSocket connections on hide.",
    code: `window.addEventListener("pagehide", (event) => {
  if (event.persisted) {
    socket?.close(); // Clean up so bfcache can snapshot safely
  }
});`,
    language: "javascript",
    keyTakeaway: "Never attach `unload` listeners or unnecessarily send `Cache-Control: no-store` if you want instant bfcache navigations."
  },
  {
    id: "frontend-medium-022",
    number: 22,
    topic: "Core Web Vitals & Metrics",
    question: "What is the 'facade pattern' for third-party embeds like YouTube players or chat widgets?",
    answer: "Heavy third-party embeds (YouTube iframes, Google Maps, live chat SDKs) often pull hundreds of kilobytes of blocking JS on initial load. A facade renders a lightweight static preview image and button initially, and only injects the real third-party iframe/SDK when the user hovers or clicks.",
    keyTakeaway: "Facades defer expensive third-party embed bundles until explicit user interaction."
  },
  {
    id: "frontend-medium-023",
    number: 23,
    topic: "Core Web Vitals & Metrics",
    question: "How does the Speculation Rules API speed up multi-page navigations?",
    answer: "Speculation Rules (`<script type=\"speculationrules\">`) let developers declaratively tell Chromium browsers to `prefetch` or fully `prerender` likely next-page URLs (such as on hover/pointerdown via `eagerness: \"moderate\"`), delivering near-zero-millisecond page transitions.",
    code: `<script type="speculationrules">
{
  "prerender": [
    {
      "where": { "href_matches": "/products/*" },
      "eagerness": "moderate"
    }
  ]
}
</script>`,
    language: "html",
    keyTakeaway: "Speculation Rules enable near-instant MPA navigations via browser-managed prefetching and prerendering."
  },
  {
    id: "frontend-medium-024",
    number: 24,
    topic: "Core Web Vitals & Metrics",
    question: "How do `performance.mark()`, `performance.measure()`, and `PerformanceObserver` work for custom profiling?",
    answer: "The User Timing API lets you place named high-resolution timestamps (`performance.mark`), compute elapsed durations (`performance.measure`), and collect them asynchronously via `PerformanceObserver`—appearing directly inside Chrome DevTools Performance timelines and RUM dashboards.",
    code: `performance.mark("grid-render-start");
renderDataGrid(rows);
performance.mark("grid-render-end");
const measure = performance.measure("grid-render", "grid-render-start", "grid-render-end");
console.log(\`Grid rendered in \${measure.duration.toFixed(1)}ms\`);`,
    language: "javascript",
    keyTakeaway: "`performance.mark` and `measure` instrument app-specific bottlenecks cleanly in both DevTools and production RUM."
  },
  {
    id: "frontend-medium-025",
    number: 25,
    topic: "Core Web Vitals & Metrics",
    question: "How do image CDNs and placeholder techniques (LQIP / BlurHash) improve perceived image loading?",
    answer: "Image CDNs automatically resize, crop, and negotiate optimal formats (`Accept: image/avif,image/webp`) at the edge. Pairing them with a tiny inline blurred preview (LQIP or CSS-decoded BlurHash) inside a fixed aspect-ratio box eliminates jarring blank boxes and layout shifts while high-res images stream in.",
    keyTakeaway: "Edge format negotiation shrinks payloads while fixed-ratio LQIP/BlurHash placeholders preserve perceived speed and zero CLS."
  },
  {
    id: "frontend-medium-026",
    number: 26,
    topic: "Core Web Vitals & Metrics",
    question: "Why does reducing JavaScript bundle size improve INP and LCP more than reducing equivalent image bytes?",
    answer: "Images are decoded off the main thread and do not execute code, whereas every kilobyte of JavaScript must be downloaded, decompressed, parsed, compiled, and executed on the single main thread—directly delaying hydration, blocking user inputs (INP), and postponing client-rendered LCP.",
    keyTakeaway: "Byte-for-byte, JavaScript is far more expensive than images because of main-thread parsing, compilation, and execution."
  },
  {
    id: "frontend-medium-027",
    number: 27,
    topic: "State Management Architecture",
    question: "Why should frontend architectures distinguish between Client UI State and Server State?",
    answer: "Client UI state (modal open/closed, sidebar collapsed, theme) is synchronous, owned solely by the browser, and always fresh. Server state (user profile, paginated orders) is asynchronous, shared across users, cached locally, and potentially stale—requiring caching, deduplication, background revalidation, and error/loading states best handled by tools like TanStack Query or SWR.",
    keyTakeaway: "Stop stuffing fetched API data into manual global Redux slices; treat server state as an asynchronous cache."
  },
  {
    id: "frontend-medium-028",
    number: 28,
    topic: "State Management Architecture",
    question: "How does the Stale-While-Revalidate (SWR) pattern improve UX in data-fetching libraries?",
    answer: "When a component mounts or regains focus, SWR immediately renders cached ('stale') data in 0ms to avoid loading spinners, while silently firing a background request to revalidate. Once fresh data returns, the UI updates seamlessly; if unchanged, the user experiences instant navigation.",
    keyTakeaway: "SWR pairs instant cached renders with silent background freshness updates."
  },
  {
    id: "frontend-medium-029",
    number: 29,
    topic: "State Management Architecture",
    question: "What is normalized state, and when is it worth adopting?",
    answer: "Normalized state flattens nested relational entities into lookup maps keyed by ID (`byId: { 'u1': ... }`) plus ordered ID arrays (`allIds: ['u1']`), much like database tables. It prevents duplicating the same entity across multiple lists and guarantees O(1) updates so renaming a user reflects everywhere immediately.",
    code: `const state = {
  usersById: {
    "u1": { id: "u1", name: "Aarav" },
    "u2": { id: "u2", name: "Elena" }
  },
  postIds: ["p10", "p11"],
  postsById: {
    "p10": { id: "p10", authorId: "u1", title: "State Patterns" }
  }
};`,
    language: "javascript",
    keyTakeaway: "Normalizing entities by ID avoids duplicate data and prevents out-of-sync updates across views."
  },
  {
    id: "frontend-medium-030",
    number: 30,
    topic: "State Management Architecture",
    question: "Why should derived state be computed during render rather than synchronized via effects or extra store fields?",
    answer: "Storing derived values (like `filteredItems` or `cartTotal`) separately from source state (`items` and `searchQuery`) introduces synchronization bugs, extra render passes, and stale intermediate states. Computing derived values directly (memoized only if genuinely expensive) keeps a single source of truth.",
    code: `// Good: derived directly from source state
function getVisibleTasks(tasks, filter) {
  return tasks.filter((t) => (filter === "all" ? true : t.status === filter));
}`,
    language: "javascript",
    keyTakeaway: "Never duplicate computable data in state; derive it directly from minimal source-of-truth state."
  },
  {
    id: "frontend-medium-031",
    number: 31,
    topic: "State Management Architecture",
    question: "How do Finite State Machines (FSMs) prevent impossible UI states compared to boolean flags?",
    answer: "Using separate booleans like `isLoading`, `isError`, and `isSuccess` allows impossible combinations (`isLoading: true` AND `isError: true`). Modeling state as a discriminated union or FSM (`status: 'idle' | 'loading' | 'success' | 'error'`) with explicit valid transitions makes invalid UI states unrepresentable.",
    code: `function requestReducer(state, event) {
  switch (state.status) {
    case "idle":
    case "error":
      return event.type === "FETCH" ? { status: "loading" } : state;
    case "loading":
      if (event.type === "RESOLVE") return { status: "success", data: event.data };
      if (event.type === "REJECT") return { status: "error", error: event.error };
      return state;
    default:
      return state;
  }
}`,
    language: "javascript",
    keyTakeaway: "Replace overlapping boolean flags with explicit state machines to make impossible states unreachable."
  },
  {
    id: "frontend-medium-032",
    number: 32,
    topic: "State Management Architecture",
    question: "What is unidirectional data flow (Flux pattern), and why does it simplify debugging?",
    answer: "In unidirectional data flow, UI interactions dispatch plain Action objects to a central Reducer/Store, which computes the next immutable State, which re-renders the View. Because state never mutates ad hoc from arbitrary callbacks, every change is traceable, predictable, and replayable in dev tools.",
    keyTakeaway: "View -> Action -> Reducer -> Immutable State -> View guarantees predictable, traceable state transitions."
  },
  {
    id: "frontend-medium-033",
    number: 33,
    topic: "State Management Architecture",
    question: "How do you implement Optimistic UI updates safely with rollback?",
    answer: "Snapshot the previous state before applying the optimistic change immediately in UI/cache so the user sees instant feedback (e.g., liking a post). Then send the API request; if it fails, restore the exact snapshot and show a non-blocking error toast so the UI stays consistent with the server.",
    code: `async function toggleLike(postId) {
  const previous = cache.get(postId);
  cache.set(postId, { ...previous, liked: !previous.liked, likes: previous.likes + (previous.liked ? -1 : 1) });
  try {
    await api.toggleLike(postId);
  } catch (err) {
    cache.set(postId, previous); // Rollback on failure
    notifyError("Could not update like. Reverted.");
  }
}`,
    language: "javascript",
    keyTakeaway: "Optimistic UI requires snapshotting prior state so failed mutations roll back cleanly."
  },
  {
    id: "frontend-medium-034",
    number: 34,
    topic: "State Management Architecture",
    question: "How is an Undo/Redo history stack typically architected in a frontend editor?",
    answer: "Maintain `{ past: State[], present: State, future: State[] }`. On a new edit, push `present` onto `past`, set the new `present`, and clear `future` (cap `past` length to bound memory). Undo pops from `past` into `present` and pushes old `present` onto `future`; Redo does the reverse.",
    code: `function undo(history) {
  if (history.past.length === 0) return history;
  const previous = history.past[history.past.length - 1];
  return {
    past: history.past.slice(0, -1),
    present: previous,
    future: [history.present, ...history.future]
  };
}`,
    language: "javascript",
    keyTakeaway: "Past/Present/Future stacks (or inverse command pairs) enable clean, deterministic Undo/Redo."
  },
  {
    id: "frontend-medium-035",
    number: 35,
    topic: "State Management Architecture",
    question: "What are the benefits and hazards of using a global Event Bus (Pub/Sub) for state communication?",
    answer: "A Pub/Sub event bus decouples unrelated modules (e.g., triggering a global toast notification from an API interceptor). However, overusing it for core state creates hidden spaghetti dependencies, makes control flow hard to trace, and causes memory leaks if subscribers forget to unsubscribe on unmount.",
    keyTakeaway: "Reserve Pub/Sub for cross-cutting notifications and always return an unsubscribe cleanup function."
  },
  {
    id: "frontend-medium-036",
    number: 36,
    topic: "State Management Architecture",
    question: "When should state stay local to a component versus being lifted or moved to a global store?",
    answer: "Keep state local (e.g., hover, input draft, dropdown open) as long as only one component uses it. Lift it to the nearest common parent when two siblings need coordination. Promote it to context/global store only when widely distant components across routes need reactive access (auth session, theme, shopping cart).",
    keyTakeaway: "Co-locate state as close as possible to where it is used; elevate to global state only when genuinely shared."
  },
  {
    id: "frontend-medium-037",
    number: 37,
    topic: "State Management Architecture",
    question: "Compare controlled versus uncontrolled form inputs in component frameworks.",
    answer: "Controlled inputs store value in framework state and update via `onChange`, making instant formatting, conditional fields, and cross-field validation straightforward at the cost of re-renders on every keystroke. Uncontrolled inputs let the DOM hold the value and read it via `ref`/`FormData` on submit, minimizing re-renders in huge forms.",
    keyTakeaway: "Use controlled inputs for dynamic, interdependent UI and uncontrolled/`FormData` inputs for high-performance large forms."
  },
  {
    id: "frontend-medium-038",
    number: 38,
    topic: "State Management Architecture",
    question: "How do `dirty`, `touched`, and `submitted` flags improve form validation UX?",
    answer: "Showing red validation errors before the user finishes typing a field feels hostile. Tracking `touched` (blurred at least once) and `dirty` (value changed from initial) lets you display errors only after blur or submit, while clearing errors immediately as the user corrects the input.",
    keyTakeaway: "Validate eagerly for clear feedback, but display field errors only after `touched` or form submission."
  },
  {
    id: "frontend-medium-039",
    number: 39,
    topic: "State Management Architecture",
    question: "Why should global store selectors subscribe to narrow slices instead of the entire store object?",
    answer: "If a component subscribes to the root store object, any unrelated field update triggers a re-render in that component. Selecting minimal primitive slices or using equality-checked selectors ensures components only re-render when the specific slice they display actually changes.",
    keyTakeaway: "Use granular store selectors so unrelated state mutations never cause cascading re-renders."
  },
  {
    id: "frontend-medium-040",
    number: 40,
    topic: "Bundling, Code Splitting & Caching",
    question: "How do route-based and component-based code splitting work with dynamic `import()`?",
    answer: "Dynamic `import('./Chart.js')` returns a Promise and tells the bundler to split that module and its exclusive dependencies into a separate async chunk loaded only when needed. Route-based splitting splits each page bundle; component-based splitting defers heavy modals, rich-text editors, or charts until opened.",
    code: `exportBtn.addEventListener("click", async () => {
  const { exportToPdf } = await import("./pdf-exporter.js");
  exportToPdf(reportData);
});`,
    language: "javascript",
    keyTakeaway: "Use dynamic `import()` at route boundaries and behind heavy interactive triggers to keep initial JS bundles lean."
  },
  {
    id: "frontend-medium-041",
    number: 41,
    topic: "Bundling, Code Splitting & Caching",
    question: "Why can barrel files (`index.js` re-exporting everything) hurt tree shaking and build speed?",
    answer: "If a barrel file (`src/components/index.js`) re-exports 80 modules and any imported file has top-level side effects (or the package lacks `\"sideEffects\": false` in `package.json`), the bundler may struggle to eliminate unused modules—and dev servers must parse all 80 files just to resolve one import.",
    code: `// Can pull extra modules or slow dev resolution:
import { Button } from "@/components";

// Direct path import avoids barrel overhead:
import { Button } from "@/components/Button";`,
    language: "javascript",
    keyTakeaway: "Avoid deep barrel files for large UI libraries, or mark packages `\"sideEffects\": false` when side-effect-free."
  },
  {
    id: "frontend-medium-042",
    number: 42,
    topic: "Bundling, Code Splitting & Caching",
    question: "What does `\"sideEffects\": false` in `package.json` tell a bundler?",
    answer: "It promises the bundler that importing files in the package performs no top-level global mutations (like polyfilling `Array.prototype` or mutating `window`) and only exports values. This allows bundlers to safely prune entire unreferenced files—while CSS imports should still be listed in an array like `\"sideEffects\": [\"*.css\"]` so stylesheets aren't dropped.",
    code: `{
  "name": "@acme/ui",
  "sideEffects": ["*.css"]
}`,
    language: "json",
    keyTakeaway: "`\"sideEffects\"` unlocks aggressive dead-file elimination while preserving imported CSS side effects."
  },
  {
    id: "frontend-medium-043",
    number: 43,
    topic: "Bundling, Code Splitting & Caching",
    question: "How do you diagnose and shrink a bloated production JavaScript bundle?",
    answer: "Generate a treemap visualization (via `rollup-plugin-visualizer`, `webpack-bundle-analyzer`, or `@next/bundle-analyzer`), identify oversized dependencies (e.g. `moment.js` with all locales, full `lodash`, duplicate versions of the same package), replace them with smaller/tree-shakeable alternatives (`date-fns`, `lodash-es`), and lazy-load heavy features.",
    keyTakeaway: "Always inspect bundle treemaps to spot duplicate versions, non-tree-shakeable CommonJS libs, and accidental locale bundles."
  },
  {
    id: "frontend-medium-044",
    number: 44,
    topic: "Bundling, Code Splitting & Caching",
    question: "What is the optimal HTTP `Cache-Control` strategy for hashed static assets versus `index.html`?",
    answer: "Content-hashed JS/CSS/font files (`app.9d2f1a.js`) never change at the same URL, so serve them with `Cache-Control: public, max-age=31536000, immutable` (1 year, zero revalidation). Meanwhile, `index.html` has a fixed URL pointing to the latest hashes, so serve it with `Cache-Control: no-cache` + `ETag` so browsers always revalidate before using it.",
    code: `# Hashed static bundle
Cache-Control: public, max-age=31536000, immutable

# Entry HTML shell
Cache-Control: no-cache`,
    language: "bash",
    keyTakeaway: "Cache content-hashed assets for 1 year `immutable`, and set `index.html` to `no-cache` so deploys go live immediately."
  },
  {
    id: "frontend-medium-045",
    number: 45,
    topic: "Bundling, Code Splitting & Caching",
    question: "What is the critical difference between `Cache-Control: no-cache` and `Cache-Control: no-store`?",
    answer: "`no-cache` DOES allow the browser and CDN to store a cached copy, but forces revalidation with the origin server (`If-None-Match` / `ETag`) before serving it—returning a fast `304 Not Modified` if unchanged. `no-store` forbids storing the response in any cache at all (and also disables bfcache), reserved for sensitive financial/medical data.",
    keyTakeaway: "`no-cache` means 'cache, but always revalidate'; `no-store` means 'never write to cache anywhere'."
  },
  {
    id: "frontend-medium-046",
    number: 46,
    topic: "Bundling, Code Splitting & Caching",
    question: "Explain how `ETag` conditional requests work and what `304 Not Modified` saves.",
    answer: "The server attaches a version fingerprint header (`ETag: \"v42\"`) to a response. On subsequent requests, the browser sends `If-None-Match: \"v42\"`. If the resource hasn't changed, the server replies with `304 Not Modified` and an empty body, saving bandwidth while confirming freshness.",
    code: `// Request header sent automatically by browser
If-None-Match: "8a4f2c-1024"

// Server response when unchanged
HTTP/1.1 304 Not Modified`,
    language: "bash",
    keyTakeaway: "`ETag` + `If-None-Match` validation avoids re-downloading unchanged payloads via `304 Not Modified`."
  },
  {
    id: "frontend-medium-047",
    number: 47,
    topic: "Bundling, Code Splitting & Caching",
    question: "What do `public`, `private`, `s-maxage`, and `stale-while-revalidate` mean in `Cache-Control`?",
    answer: "`public` permits shared CDN proxies to cache the response, whereas `private` restricts caching strictly to the user's browser (for personalized data). `s-maxage` overrides `max-age` specifically for shared CDNs. `stale-while-revalidate=60` lets caches serve a slightly expired response immediately while refreshing it asynchronously in the background.",
    code: `Cache-Control: public, max-age=60, s-maxage=300, stale-while-revalidate=600`,
    language: "bash",
    keyTakeaway: "Use `private` for user-specific responses and `s-maxage` + `stale-while-revalidate` to tune CDN edge freshness."
  },
  {
    id: "frontend-medium-048",
    number: 48,
    topic: "Bundling, Code Splitting & Caching",
    question: "Why is the `Vary` HTTP response header critical when serving compressed or CORS-enabled assets via CDNs?",
    answer: "`Vary` tells intermediate caches which request headers change the cached response representation. For example, `Vary: Accept-Encoding` ensures a CDN never serves a Brotli-compressed file to an older client asking for Gzip, and `Vary: Origin` stops a CDN from caching `Access-Control-Allow-Origin: https://a.com` and serving it to `https://b.com`.",
    keyTakeaway: "Include `Vary: Origin` (for dynamic CORS) and `Vary: Accept-Encoding` so CDNs separate incompatible cache variants."
  },
  {
    id: "frontend-medium-049",
    number: 49,
    topic: "Bundling, Code Splitting & Caching",
    question: "What are the performance trade-offs between CSS Modules / Zero-runtime CSS-in-JS versus Runtime CSS-in-JS?",
    answer: "Runtime CSS-in-JS (classic `styled-components` or Emotion) injects `<style>` tags dynamically during JS execution, adding bundle weight, main-thread style serialization overhead, and extra friction with React Server Components. CSS Modules, Tailwind, and zero-runtime CSS-in-JS (Vanilla Extract, Panda CSS) extract static `.css` files at build time with zero runtime cost.",
    keyTakeaway: "Build-time CSS solutions (CSS Modules, Tailwind, Vanilla Extract) eliminate runtime JS style-injection overhead."
  },
  {
    id: "frontend-medium-050",
    number: 50,
    topic: "Bundling, Code Splitting & Caching",
    question: "Why did vendor chunking strategies change between HTTP/1.1 and HTTP/2?",
    answer: "Under HTTP/1.1's ~6-connection limit, bundling everything into 1–2 giant files avoided connection queueing. Under HTTP/2 multiplexing, many smaller parallel chunks download efficiently over one TCP connection—allowing granular chunk splitting so updating one route doesn't invalidate the cache of stable vendor libraries (though hundreds of tiny 2KB chunks still hurt compression ratios).",
    keyTakeaway: "Balance chunk granularity in HTTP/2: separate stable frameworks from frequently changing app code without over-fragmenting."
  },
  {
    id: "frontend-medium-051",
    number: 51,
    topic: "Bundling, Code Splitting & Caching",
    question: "Why does Brotli (`br`) outperform Gzip for frontend text assets, and what is static pre-compression?",
    answer: "Brotli achieves roughly 15–20% smaller text sizes than Gzip thanks to a built-in dictionary of common HTML/CSS/JS tokens. Because high Brotli compression levels (level 11) are CPU-intensive on the fly, static pre-compression generates `.br` and `.gz` files during the CI build so the CDN/server streams them instantly.",
    keyTakeaway: "Pre-compress JS/CSS/SVG assets with Brotli level 11 at build time for maximum bandwidth savings with zero runtime CPU cost."
  },
  {
    id: "frontend-medium-052",
    number: 52,
    topic: "Bundling, Code Splitting & Caching",
    question: "When should tiny assets be inlined as Data URIs (`data:image/...`), and when does inlining backfire?",
    answer: "Inlining icons under ~2–4 KB eliminates extra HTTP requests. However, inlining larger images inflates base64 size by ~33%, bloats CSS/JS bundles (blocking parsing), and prevents browsers from caching the image independently when code changes.",
    keyTakeaway: "Only inline tiny assets (<4 KB); keep larger media as separate cacheable files."
  },
  {
    id: "frontend-medium-053",
    number: 53,
    topic: "Bundling, Code Splitting & Caching",
    question: "What does `<script type=\"importmap\">` allow browsers to do without a bundler?",
    answer: "An Import Map tells the browser how to resolve bare module specifiers (like `import confetti from 'canvas-confetti'`) directly to CDN or versioned local URLs inside native ES modules, enabling bundle-free micro-frontends or rapid prototyping while keeping clean import syntax.",
    code: `<script type="importmap">
{
  "imports": {
    "lodash-es": "https://cdn.example.com/lodash-es@4.17.21/lodash.js"
  }
}
</script>`,
    language: "html",
    keyTakeaway: "Import maps resolve bare ES module names to exact URLs natively in the browser."
  },
  {
    id: "frontend-medium-054",
    number: 54,
    topic: "Networking & Fetch Patterns",
    question: "Why is forgetting to check `response.ok` a classic bug with the Fetch API?",
    answer: "`fetch()` only rejects its Promise on network failures (DNS failure, offline, CORS block) or aborts. HTTP error responses like `404 Not Found` or `500 Internal Server Error` resolve normally with `response.ok === false`, so you must explicitly check `response.ok` before parsing JSON.",
    code: `async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(\`HTTP \${res.status}: \${res.statusText}\`);
  }
  return res.json();
}`,
    language: "javascript",
    keyTakeaway: "`fetch()` does not reject on HTTP 4xx/5xx statuses; always guard with `if (!res.ok)`."
  },
  {
    id: "frontend-medium-055",
    number: 55,
    topic: "Networking & Fetch Patterns",
    question: "How do `AbortController` and `AbortSignal` prevent wasted requests and stale state updates?",
    answer: "Creating an `AbortController` and passing `controller.signal` to `fetch()` lets you call `controller.abort()` when a component unmounts or when a user types a newer search query. The browser cancels the in-flight request and rejects with an `AbortError` (`err.name === 'AbortError'`), which you ignore safely.",
    code: `let controller;
async function searchProducts(query) {
  controller?.abort();
  controller = new AbortController();
  try {
    const res = await fetch(\`/api/search?q=\${encodeURIComponent(query)}\`, {
      signal: controller.signal
    });
    renderResults(await res.json());
  } catch (err) {
    if (err.name !== "AbortError") showError(err);
  }
}`,
    language: "javascript",
    keyTakeaway: "Use `AbortController` to cancel superseded requests and component-unmount fetches cleanly."
  },
  {
    id: "frontend-medium-056",
    number: 56,
    topic: "Networking & Fetch Patterns",
    question: "How do you implement clean request timeouts with `AbortSignal.timeout()`?",
    answer: "`fetch()` has no built-in timeout option and can hang indefinitely on stalled connections. `AbortSignal.timeout(ms)` creates a self-aborting signal after `ms` milliseconds, and `AbortSignal.any([userSignal, AbortSignal.timeout(5000)])` lets you combine manual cancellation with a timeout.",
    code: `const res = await fetch("/api/report", {
  signal: AbortSignal.timeout(5000)
});`,
    language: "javascript",
    keyTakeaway: "Pair `AbortSignal.timeout()` (and `AbortSignal.any()`) with `fetch` so hung networks fail predictably."
  },
  {
    id: "frontend-medium-057",
    number: 57,
    topic: "Networking & Fetch Patterns",
    question: "Explain the race condition in live typeahead search and two ways to solve it.",
    answer: "If request A (`\"re\"`) takes 400ms and request B (`\"react\"`) takes 100ms, B resolves first and updates UI, then A resolves later and overwrites the UI with stale results. Solve this either by aborting previous requests via `AbortController`, or by tracking a monotonic `requestId` / ignoring responses whose ID doesn't match the latest request.",
    keyTakeaway: "Cancel older requests with `AbortController` or ignore out-of-order responses with a request sequence counter."
  },
  {
    id: "frontend-medium-058",
    number: 58,
    topic: "Networking & Fetch Patterns",
    question: "When should you debounce versus throttle a frontend handler?",
    answer: "Debouncing delays execution until a quiet period passes after the LAST event—ideal for search-as-you-type API calls or window-resize layout recalculations. Throttling guarantees execution at most once every `N` milliseconds during continuous activity—ideal for scroll progress bars, analytics heartbeats, or pointer-drag tracking.",
    code: `function debounce(fn, wait = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}`,
    language: "javascript",
    keyTakeaway: "Debounce waits for pauses (search input); throttle limits maximum execution rate during continuous events (scroll)."
  },
  {
    id: "frontend-medium-059",
    number: 59,
    topic: "Networking & Fetch Patterns",
    question: "How should frontend API clients implement retry logic safely?",
    answer: "Only retry idempotent requests (`GET`, `PUT`, or requests with an `Idempotency-Key`) on transient failures (network errors, `429`, `502`, `503`, `504`)—never retry `400`, `401`, `403`, or `404`. Use exponential backoff with random jitter (and honor `Retry-After` headers) so thousands of clients don't DDoS a recovering server simultaneously.",
    code: `async function fetchWithRetry(url, retries = 3) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(url);
    if (res.ok || (res.status < 500 && res.status !== 429) || attempt === retries) {
      return res;
    }
    const base = 200 * 2 ** attempt;
    const jitter = Math.random() * 100;
    await new Promise((r) => setTimeout(r, base + jitter));
  }
}`,
    language: "javascript",
    keyTakeaway: "Retry only transient errors on idempotent calls using exponential backoff plus jitter."
  },
  {
    id: "frontend-medium-060",
    number: 60,
    topic: "Networking & Fetch Patterns",
    question: "What is in-flight request deduplication, and how does it simplify component trees?",
    answer: "If three independent widgets on a dashboard mount at once and each calls `useUser()`, naive fetching fires three identical `GET /api/user` requests. Request deduplication caches the pending Promise by request key while in flight so all callers share one HTTP response.",
    code: `const inFlight = new Map();

function dedupedGet(url) {
  if (!inFlight.has(url)) {
    const p = fetch(url).then((r) => r.json()).finally(() => inFlight.delete(url));
    inFlight.set(url, p);
  }
  return inFlight.get(url);
}`,
    language: "javascript",
    keyTakeaway: "Keying and sharing pending Promises prevents duplicate concurrent GET requests across decoupled components."
  },
  {
    id: "frontend-medium-061",
    number: 61,
    topic: "Networking & Fetch Patterns",
    question: "Compare Offset/Limit pagination versus Cursor-based pagination for live feeds.",
    answer: "Offset pagination (`?page=3&limit=20`) lets users jump to arbitrary page numbers, but if new items are inserted at the top of a live feed, items shift down and appear duplicated on page 2. Cursor pagination (`?after=cursor_92`) anchors to a specific record ID/timestamp, eliminating duplicates and remaining fast on large tables.",
    keyTakeaway: "Use cursor pagination for real-time feeds/infinite scroll; use offset pagination only when arbitrary page jumping is needed."
  },
  {
    id: "frontend-medium-062",
    number: 62,
    topic: "Networking & Fetch Patterns",
    question: "Why should unload analytics use `navigator.sendBeacon()` inside `visibilitychange` instead of `fetch()`?",
    answer: "Standard `fetch()` calls started inside `unload` or `pagehide` are frequently cancelled by the browser as the tab closes. `navigator.sendBeacon(url, data)` queues a small asynchronous POST request managed by the browser process that completes reliably in the background without delaying page navigation.",
    code: `document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    navigator.sendBeacon("/api/telemetry", JSON.stringify({ durationMs: performance.now() }));
  }
});`,
    language: "javascript",
    keyTakeaway: "Pair `visibilitychange` (`hidden`) with `navigator.sendBeacon()` for reliable telemetry without blocking tab teardown."
  },
  {
    id: "frontend-medium-063",
    number: 63,
    topic: "Networking & Fetch Patterns",
    question: "How do Short Polling, Long Polling, and Server-Sent Events (SSE) differ?",
    answer: "Short polling hits the server on a fixed timer (`setInterval`), wasting requests when nothing changes. Long polling keeps a request open until the server has new data or times out, then immediately reconnects. SSE (`EventSource`) keeps a single unidirectional HTTP stream open so the server pushes text events incrementally with automatic reconnection.",
    keyTakeaway: "Prefer SSE over polling for unidirectional live feeds (notifications, AI token streaming, dashboards)."
  },
  {
    id: "frontend-medium-064",
    number: 64,
    topic: "Networking & Fetch Patterns",
    question: "Why must you NOT set a manual `Content-Type: multipart/form-data` header when sending `FormData` with `fetch()`?",
    answer: "Multipart uploads require a unique boundary delimiter string (`Content-Type: multipart/form-data; boundary=----WebKitFormBoundary...`) so the server can separate fields and files. When you omit `Content-Type` and pass a `FormData` body, the browser automatically generates both the header and the exact matching boundary.",
    code: `const form = new FormData();
form.append("avatar", fileInput.files[0]);

// Do NOT set Content-Type manually!
await fetch("/api/avatar", { method: "POST", body: form });`,
    language: "javascript",
    keyTakeaway: "Let the browser set `Content-Type` automatically for `FormData` so the multipart `boundary` matches the body."
  },
  {
    id: "frontend-medium-065",
    number: 65,
    topic: "Networking & Fetch Patterns",
    question: "How does GraphQL caching on the frontend differ from REST URL-based caching?",
    answer: "REST relies on HTTP GET URLs, so HTTP caches, CDNs, and SWR keys work naturally by URL. Most GraphQL APIs use `POST /graphql`, bypassing HTTP caches; instead, GraphQL clients (Apollo, Relay, urql) normalize responses by `__typename + id` into an in-memory graph cache so updating an entity updates every query referencing it.",
    keyTakeaway: "REST caches easily at the HTTP/URL layer; GraphQL relies on client-side normalized entity caches."
  },
  {
    id: "frontend-medium-066",
    number: 66,
    topic: "Networking & Fetch Patterns",
    question: "Why is `navigator.onLine` insufficient on its own to prove a user has working internet access?",
    answer: "`navigator.onLine === true` only means the device is connected to a local network interface (like Wi-Fi or a virtual adapter), NOT that the internet or your API server is reachable (captive portals, DNS outages, or flaky hotel Wi-Fi still return `true`). Always handle actual request timeouts and failures gracefully.",
    keyTakeaway: "Treat `navigator.onLine === false` as definitely offline, but treat `true` as optimistic and still handle request errors."
  },
  {
    id: "frontend-medium-067",
    number: 67,
    topic: "Forms, UX & Accessibility",
    question: "Why is client-side validation purely a UX feature while server-side validation is a security requirement?",
    answer: "Anyone can bypass browser JS/HTML validation using DevTools, `curl`, or modified HTTP payloads. Client-side validation gives instant feedback without a network round-trip, whereas server-side validation enforces data integrity, authorization, and security boundaries.",
    keyTakeaway: "Validate on the client for fast UX feedback; always re-validate every constraint on the server."
  },
  {
    id: "frontend-medium-068",
    number: 68,
    topic: "Forms, UX & Accessibility",
    question: "How does schema-based validation (Zod / Valibot / Yup) improve frontend form reliability?",
    answer: "Declarative schemas define field types, transforms, and cross-field rules in one place, validate API payloads and form inputs identically, produce structured per-field error maps, and can even be shared between frontend and backend in a monorepo.",
    code: `import { z } from "zod";

const SignupSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "At least 8 characters")
});`,
    language: "javascript",
    keyTakeaway: "Schema libraries centralize validation rules and keep frontend forms aligned with backend contracts."
  },
  {
    id: "frontend-medium-069",
    number: 69,
    topic: "Forms, UX & Accessibility",
    question: "How do you wire accessible form error messages using `aria-invalid` and `aria-describedby`?",
    answer: "When a field fails validation, set `aria-invalid=\"true\"` on the input and point `aria-describedby` to the error element's `id`. Screen readers will announce both the invalid state and the exact error hint when the user focuses the input.",
    code: `<label for="pw">Password</label>
<input id="pw" type="password" aria-invalid="true" aria-describedby="pw-err" />
<p id="pw-err" role="alert">Password must be at least 8 characters.</p>`,
    language: "html",
    keyTakeaway: "Combine `aria-invalid=\"true\"` and `aria-describedby` so assistive tech links errors directly to their inputs."
  },
  {
    id: "frontend-medium-070",
    number: 70,
    topic: "Forms, UX & Accessibility",
    question: "When should you use `aria-live=\"polite\"` versus `aria-live=\"assertive\"` for dynamic UI updates?",
    answer: "`aria-live=\"polite\"` waits until the screen reader finishes its current sentence before announcing updates—ideal for toast notifications, search result counts, and autosave indicators. `aria-live=\"assertive\"` (or `role=\"alert\"`) interrupts immediately and should be reserved for urgent errors or session-expiration warnings.",
    code: `<div aria-live="polite" class="sr-only">
  Showing 14 matching results.
</div>`,
    language: "html",
    keyTakeaway: "Use `aria-live=\"polite\"` for status updates and reserve `assertive` only for urgent interruptions."
  },
  {
    id: "frontend-medium-071",
    number: 71,
    topic: "Forms, UX & Accessibility",
    question: "What are the essential accessibility requirements for a custom modal dialog (if not using native `<dialog>`)?",
    answer: "An accessible custom modal requires: `role=\"dialog\"` and `aria-modal=\"true\"` with `aria-labelledby`; moving initial focus inside the modal on open; trapping `Tab`/`Shift+Tab` inside the modal (or marking background siblings `inert`); closing on `Escape`; and returning focus back to the trigger button when closed.",
    keyTakeaway: "Custom modals must manage focus entry, focus trapping (`inert`), `Escape` dismissal, and focus restoration on close."
  },
  {
    id: "frontend-medium-072",
    number: 72,
    topic: "Forms, UX & Accessibility",
    question: "How does the HTML `inert` attribute simplify modal and drawer accessibility?",
    answer: "Adding the `inert` boolean attribute to the main app container while a modal or slide-over drawer is open prevents mouse clicks, text selection, keyboard `Tab` focus, and screen reader virtual-cursor navigation from escaping into the dimmed background content.",
    code: `appRoot.inert = true;
modalEl.hidden = false;
modalCloseBtn.focus();`,
    language: "javascript",
    keyTakeaway: "Setting `inert` on background regions replaces brittle JavaScript `Tab`-key trap hacks."
  },
  {
    id: "frontend-medium-073",
    number: 73,
    topic: "Forms, UX & Accessibility",
    question: "When should you display a Skeleton screen, a Spinner, or a Progress bar?",
    answer: "Use Skeleton screens for predictable page/card layouts loading in ~0.5–3s to match final geometry (preventing CLS and improving perceived speed). Use indeterminate Spinners for short action confirmations (button submit). Use determinate Progress bars for multi-second uploads or downloads where percentage completion is measurable.",
    keyTakeaway: "Skeletons preserve layout geometry during initial loads; progress bars communicate measurable long operations."
  },
  {
    id: "frontend-medium-074",
    number: 74,
    topic: "Forms, UX & Accessibility",
    question: "How do native `Intl.DateTimeFormat`, `Intl.NumberFormat`, and `Intl.PluralRules` improve frontend i18n?",
    answer: "The built-in `Intl` API formats dates, times, currencies, compact numbers, and locale-specific plural categories (`one`, `few`, `many`, `other`) accurately across languages directly in the browser without shipping massive locale libraries.",
    code: `const price = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR"
}).format(1299.5); // "1.299,50 €"

const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" }).format(new Date());`,
    language: "javascript",
    keyTakeaway: "Leverage native `Intl` formatters for currency, dates, and plurals before reaching for heavy third-party libraries."
  },
  {
    id: "frontend-medium-075",
    number: 75,
    topic: "Forms, UX & Accessibility",
    question: "How do you honor `prefers-reduced-motion` inside JavaScript-driven animations?",
    answer: "Query `window.matchMedia('(prefers-reduced-motion: reduce)')`, listen for live changes, and skip smooth scrolling, autoplay carousels, or spring physics in favor of instant state transitions or subtle opacity fades.",
    code: `const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
element.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });`,
    language: "javascript",
    keyTakeaway: "Check `matchMedia('(prefers-reduced-motion: reduce)')` in JS before triggering smooth-scroll or scripted motion."
  },
  {
    id: "frontend-medium-076",
    number: 76,
    topic: "Forms, UX & Accessibility",
    question: "How can CSS adapt touch target sizes using `@media (pointer: coarse)`?",
    answer: "`@media (pointer: coarse)` detects touch-primary devices (phones/tablets) where fingers lack mouse precision, letting you enlarge checkboxes, icon buttons, and spacing to at least 44x44px (or 24x24px WCAG 2.2 minimum) without making desktop toolbars bulky.",
    code: `@media (pointer: coarse) {
  .icon-btn {
    min-width: 44px;
    min-height: 44px;
  }
}`,
    language: "css",
    keyTakeaway: "Use `@media (pointer: coarse)` to provide generous finger-friendly touch targets on touchscreens."
  },
  {
    id: "frontend-medium-077",
    number: 77,
    topic: "Forms, UX & Accessibility",
    question: "How do you make drag-and-drop interfaces (like Kanban boards or sortable lists) accessible?",
    answer: "Mouse drag-and-drop excludes keyboard and assistive-tech users. Always pair drag handles with keyboard alternatives—such as Move Up / Move Down buttons, arrow-key reordering announced via an `aria-live` region, or a column-selector menu.",
    keyTakeaway: "Every drag-and-drop interaction must have an equally capable keyboard and screen-reader alternative."
  },
  {
    id: "frontend-medium-078",
    number: 78,
    topic: "Forms, UX & Accessibility",
    question: "Why is `rel=\"noopener noreferrer\"` recommended on external links using `target=\"_blank\"`?",
    answer: "Older browsers exposed `window.opener` to the newly opened external tab, letting a malicious site redirect your original tab to a phishing login page ('reverse tabnabbing'). While modern browsers imply `noopener` on `target=\"_blank\"`, adding `rel=\"noopener noreferrer\"` protects legacy browsers and prevents leaking the `Referer` URL header.",
    keyTakeaway: "Use `rel=\"noopener noreferrer\"` on external `target=\"_blank\"` links to block tabnabbing and referrer leaks."
  },
  {
    id: "frontend-medium-079",
    number: 79,
    topic: "Forms, UX & Accessibility",
    question: "What constraints apply when using the modern async Clipboard API (`navigator.clipboard.writeText`)?",
    answer: "`navigator.clipboard` only works in secure contexts (HTTPS or `localhost`), usually requires a transient user gesture (click/key press) or explicit permission, and returns a Promise that can reject if focus is lost or permissions are denied—so always wrap calls in `try/catch` and give clear UI confirmation.",
    code: `async function copyCode(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast("Copied to clipboard");
  } catch {
    showToast("Copy failed—please copy manually");
  }
}`,
    language: "javascript",
    keyTakeaway: "Async Clipboard calls require HTTPS + user activation and should gracefully handle Promise rejections."
  },
  {
    id: "frontend-medium-080",
    number: 80,
    topic: "Frontend Security",
    question: "Contrast Stored, Reflected, and DOM-based Cross-Site Scripting (XSS) with common DOM sinks.",
    answer: "Stored XSS saves malicious payloads in the database (e.g. a comment) and serves them to other users. Reflected XSS bounces a payload immediately from a URL parameter in server HTML. DOM-based XSS happens purely client-side when JS reads an untrusted source (`location.search`, `location.hash`) and writes it into dangerous sinks like `innerHTML`, `eval()`, `document.write()`, or `href=\"javascript:...\"`.",
    keyTakeaway: "Never pass untrusted input into HTML/JS execution sinks (`innerHTML`, `eval`, `javascript:` URLs)."
  },
  {
    id: "frontend-medium-081",
    number: 81,
    topic: "Frontend Security",
    question: "How should you safely render rich user-generated HTML when plain `textContent` isn't enough?",
    answer: "If you must render formatted HTML (from a CMS or Markdown parser), sanitize the HTML string through a battle-tested library like DOMPurify on a strict tag/attribute allowlist before inserting it into the DOM, stripping `<script>`, `<iframe>`, `onerror`/`onload` handlers, and `javascript:` links.",
    code: `import DOMPurify from "dompurify";

const cleanHtml = DOMPurify.sanitize(untrustedHtml, {
  ALLOWED_TAGS: ["b", "i", "em", "strong", "a", "p", "ul", "li"],
  ALLOWED_ATTR: ["href", "target", "rel"]
});
container.innerHTML = cleanHtml;`,
    language: "javascript",
    keyTakeaway: "Sanitize any unavoidable HTML markup with DOMPurify using a minimal tag/attribute allowlist."
  },
  {
    id: "frontend-medium-082",
    number: 82,
    topic: "Frontend Security",
    question: "How does Cross-Site Request Forgery (CSRF) work, and how do `SameSite` cookies + CSRF tokens stop it?",
    answer: "In CSRF, a malicious third-party site tricks a logged-in user's browser into submitting a hidden form or request to your API, and the browser automatically attaches session cookies. `SameSite=Lax`/`Strict` stops cookies from being sent on cross-site POSTs, while double-submit or synchronizer CSRF tokens require a secret header/field that an attacker's origin cannot read.",
    keyTakeaway: "Defend cookie-authenticated endpoints using `SameSite=Lax`/`Strict`, CSRF tokens, and `Origin` checks."
  },
  {
    id: "frontend-medium-083",
    number: 83,
    topic: "Frontend Security",
    question: "Why does CORS alone NOT protect against CSRF attacks?",
    answer: "CORS blocks cross-origin JS from READING a response, not from SENDING a 'simple' request (such as an HTML `<form method=\"POST\">` or `fetch` with `text/plain`). By the time CORS blocks the response in the browser, the server has already executed the state-changing mutation unless protected by `SameSite` cookies, CSRF tokens, or requiring `application/json` (which forces a preflight).",
    keyTakeaway: "CORS restricts reading responses, whereas CSRF exploits side effects of sent requests—always enforce dedicated CSRF defenses."
  },
  {
    id: "frontend-medium-084",
    number: 84,
    topic: "Frontend Security",
    question: "What are the security trade-offs of storing tokens in `HttpOnly` cookies vs in-memory JS vs `localStorage`?",
    answer: "`localStorage` persists across reloads but is completely exposed to any XSS script. In-memory JS variables protect against persistent storage theft and CSRF, though XSS can still grab them at runtime and tokens vanish on refresh unless paired with an `HttpOnly` refresh cookie. `HttpOnly` cookies block JS access altogether (best XSS resilience) when paired with CSRF protections.",
    keyTakeaway: "Keep long-lived refresh/session tokens in `HttpOnly; Secure; SameSite` cookies rather than `localStorage`."
  },
  {
    id: "frontend-medium-085",
    number: 85,
    topic: "Frontend Security",
    question: "Why does OAuth 2.0 for SPAs use Authorization Code Flow with PKCE instead of the legacy Implicit Flow?",
    answer: "The deprecated Implicit Flow returned access tokens directly in the URL hash fragment (`#access_token=...`), leaking tokens into browser history, referrer headers, and logs. Authorization Code + PKCE (Proof Key for Code Exchange) sends a hashed `code_challenge` and proves ownership with the `code_verifier` during the token exchange without needing a client secret in browser code.",
    keyTakeaway: "Always use OAuth 2.0 Authorization Code + PKCE in public browser apps; never use the Implicit flow."
  },
  {
    id: "frontend-medium-086",
    number: 86,
    topic: "Frontend Security",
    question: "What is Clickjacking, and how do you defend your frontend against it?",
    answer: "Clickjacking embeds your authenticated site inside a transparent `<iframe>` overlaid above deceptive buttons on an attacker's page, tricking users into clicking 'Delete Account' or 'Transfer Funds'. Prevent framing by sending `Content-Security-Policy: frame-ancestors 'none'` (or `'self'`) along with `X-Frame-Options: DENY`.",
    code: `Content-Security-Policy: frame-ancestors 'self'
X-Frame-Options: SAMEORIGIN`,
    language: "bash",
    keyTakeaway: "Set CSP `frame-ancestors` (and `X-Frame-Options`) to prevent untrusted domains from embedding your app in an iframe."
  },
  {
    id: "frontend-medium-087",
    number: 87,
    topic: "Frontend Security",
    question: "How do Open Redirect vulnerabilities happen in frontend login flows, and how do you prevent them?",
    answer: "If `/login?next=https://evil.com` blindly calls `window.location.assign(next)` after sign-in, attackers can phish users with a legitimate login URL that redirects to a fake lookalike site—or even `javascript:alert(1)`! Always validate redirect targets as relative paths (`next.startsWith('/') && !next.startsWith('//')`) or against an exact allowlist of origins.",
    code: `function getSafeRedirect(rawNext) {
  try {
    const parsed = new URL(rawNext, window.location.origin);
    return parsed.origin === window.location.origin ? parsed.pathname + parsed.search : "/";
  } catch {
    return "/";
  }
}`,
    language: "javascript",
    keyTakeaway: "Validate post-login `redirect`/`next` URLs against `window.location.origin` before navigating."
  },
  {
    id: "frontend-medium-088",
    number: 88,
    topic: "Frontend Security",
    question: "What is Prototype Pollution in frontend JavaScript, and where does it creep in?",
    answer: "Prototype pollution occurs when recursive object merge utilities or URL query parsers copy attacker-controlled keys like `__proto__`, `constructor`, or `prototype` onto `Object.prototype`. This can alter app logic or enable DOM XSS gadgets. Defend by rejecting `__proto__`/`constructor`/`prototype` keys and using `Object.create(null)` or `Map` for arbitrary dictionaries.",
    code: `const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);
function safeMerge(target, source) {
  for (const key of Object.keys(source)) {
    if (FORBIDDEN_KEYS.has(key)) continue;
    target[key] = source[key];
  }
  return target;
}`,
    language: "javascript",
    keyTakeaway: "Filter `__proto__`, `constructor`, and `prototype` in custom deep-merge/query parsers to prevent prototype pollution."
  },
  {
    id: "frontend-medium-089",
    number: 89,
    topic: "Frontend Security",
    question: "Why can rendering user-uploaded `.svg` files inline or directly on your origin cause XSS?",
    answer: "SVG is an XML format that natively supports `<script>` tags and inline event handlers like `<svg onload=\"...\">`. If you serve or inline an untrusted user SVG on your main origin, embedded scripts run with full access to your app's DOM and cookies. Sanitize SVGs strictly, serve user uploads from an isolated sandbox domain, or render via `<img>` with `Content-Disposition: attachment`.",
    keyTakeaway: "Treat user-uploaded SVGs like executable HTML/JS—sanitize them or serve them from an isolated content domain."
  },
  {
    id: "frontend-medium-090",
    number: 90,
    topic: "Frontend Security",
    question: "What security checks are mandatory when communicating across windows/iframes with `window.postMessage`?",
    answer: "On the receiver side, ALWAYS validate `event.origin` against an exact expected origin before trusting `event.data`. On the sender side, ALWAYS pass the exact target origin (`iframe.contentWindow.postMessage(data, 'https://widget.example.com')`) instead of wildcard `'*'` so sensitive payloads aren't leaked if the iframe navigated elsewhere.",
    code: `window.addEventListener("message", (event) => {
  if (event.origin !== "https://payments.example.com") return;
  handlePaymentStatus(event.data);
});`,
    language: "javascript",
    keyTakeaway: "Verify `event.origin` on receipt and specify an explicit `targetOrigin` (never `'*'`) when sending `postMessage`."
  },
  {
    id: "frontend-medium-091",
    number: 91,
    topic: "Frontend Security",
    question: "How do teams reduce frontend supply-chain risk from third-party npm packages and scripts?",
    answer: "Commit lockfiles with integrity hashes, run automated vulnerability audits (`npm audit` / Dependabot / Snyk), minimize unnecessary dependencies, inspect postinstall scripts (`--ignore-scripts` in CI where feasible), and use Subresource Integrity (SRI) plus CSP for external CDN scripts.",
    keyTakeaway: "Lock dependency hashes, audit transitive packages continuously, and constrain third-party scripts with CSP/SRI."
  },
  {
    id: "frontend-medium-092",
    number: 92,
    topic: "Frontend Security",
    question: "Why should frontend error payloads or URLs avoid leaking sensitive tokens or PII?",
    answer: "Putting API keys, reset tokens, or emails in URL query strings leaks them into browser history, proxy logs, analytics scripts, and `Referer` headers. Put sensitive tokens in `Authorization` headers or `POST` bodies, and scrub PII before shipping frontend error logs to observability tools.",
    keyTakeaway: "Never pass secrets or PII in URL query strings, and scrub sensitive fields before sending client telemetry."
  },
  {
    id: "frontend-medium-093",
    number: 93,
    topic: "Testing & Reliability",
    question: "Describe the Frontend Testing Pyramid (or Testing Trophy) and how effort should be balanced.",
    answer: "Static analysis (linting, TypeScript) catches syntax/type bugs instantly at the base. Unit tests cover pure business logic, formatters, and reducers. Integration/Component tests (Testing Library + MSW) offer the highest ROI by verifying real UI interactions and mocked network flows. A focused suite of E2E tests (Playwright/Cypress) guards critical user journeys end-to-end.",
    keyTakeaway: "Lean heavily on static checks and component integration tests, reserving slower E2E tests for core business flows."
  },
  {
    id: "frontend-medium-094",
    number: 94,
    topic: "Testing & Reliability",
    question: "What is Testing Library's core querying philosophy, and why avoid `data-testid` as a first resort?",
    answer: "Testing Library encourages testing UI the way users experience it—not internal component state or CSS class names. Querying by `getByRole`, `getByLabelText`, or `getByText` validates accessibility semantics (like proper `<button>` roles and `<label>` associations) at the same time; `data-testid` is an escape hatch when no accessible text/role uniquely identifies an element.",
    code: `// Prefer accessible queries:
const submitBtn = screen.getByRole("button", { name: /place order/i });
const emailInput = screen.getByLabelText(/email address/i);`,
    language: "javascript",
    keyTakeaway: "Query elements by accessible role and label first so tests fail if accessibility breaks."
  },
  {
    id: "frontend-medium-095",
    number: 95,
    topic: "Testing & Reliability",
    question: "Why is Mock Service Worker (MSW) preferred over manually stubbing `global.fetch` in tests?",
    answer: "Stubbing `global.fetch` couples tests tightly to how your app calls `fetch` and skips headers, status codes, and URL parsing. MSW intercepts requests at the network/fetch boundary using real `Request`/`Response` objects and reusable handlers shared across unit tests, Storybook, and local dev.",
    code: `import { http, HttpResponse } from "msw";

export const handlers = [
  http.get("/api/user", () => {
    return HttpResponse.json({ id: 1, name: "Maya" }, { status: 200 });
  })
];`,
    language: "javascript",
    keyTakeaway: "MSW intercepts realistic HTTP requests without mocking internal client modules or breaking request semantics."
  },
  {
    id: "frontend-medium-096",
    number: 96,
    topic: "Testing & Reliability",
    question: "How do `getBy*`, `queryBy*`, and `findBy*` differ in Testing Library?",
    answer: "`getBy*` throws immediately if zero or >1 matches exist—ideal for asserting elements currently on screen. `queryBy*` returns `null` if missing instead of throwing—used strictly to assert an element is NOT rendered (`expect(queryByText(...)).not.toBeInTheDocument()`). `findBy*` returns a Promise that polls until the element appears asynchronously.",
    keyTakeaway: "Use `getBy` for present elements, `queryBy` to assert absence, and `findBy` for async appearance."
  },
  {
    id: "frontend-medium-097",
    number: 97,
    topic: "Testing & Reliability",
    question: "How do you prevent flakiness in End-to-End (Playwright / Cypress) tests?",
    answer: "Never insert arbitrary `sleep(2000)` waits. Rely on built-in auto-waiting web-first assertions (`await expect(locator).toBeVisible()`), isolate test state/databases per spec, mock volatile external third-party APIs, use resilient role/label locators instead of brittle CSS paths, and capture traces/screenshots on retry.",
    code: `await page.getByRole("button", { name: "Save" }).click();
await expect(page.getByRole("status")).toHaveText("Changes saved");`,
    language: "javascript",
    keyTakeaway: "Eliminate E2E flakiness with web-first auto-retrying assertions, isolated test data, and zero fixed sleeps."
  },
  {
    id: "frontend-medium-098",
    number: 98,
    topic: "Testing & Reliability",
    question: "What is Visual Regression Testing, and what does it catch that functional tests miss?",
    answer: "Visual regression tools (Playwright screenshot diffs, Chromatic + Storybook) render components/pages in real headless browsers and compare pixel snapshots against approved baselines. They catch overlapping text, broken responsive grids, z-index clipping, and unintended CSS cascade side effects that pass DOM assertions.",
    keyTakeaway: "Visual snapshot testing catches CSS layout regressions and visual glitches invisible to DOM-only tests."
  },
  {
    id: "frontend-medium-099",
    number: 99,
    topic: "Testing & Reliability",
    question: "What percentage of accessibility bugs can automated tools like `axe-core` catch, and what requires manual checks?",
    answer: "Automated linters and `axe-core` reliably catch ~30–50% of issues—such as missing `alt` attributes, low color contrast, duplicate IDs, and invalid ARIA values. Manual testing with keyboard-only navigation (`Tab`, `Enter`, `Escape`) and screen readers (VoiceOver/NVDA) is still essential to verify logical focus order, custom widget usability, and meaningful label phrasing.",
    keyTakeaway: "Combine automated `axe-core` CI checks with manual keyboard and screen-reader audits."
  },
  {
    id: "frontend-medium-100",
    number: 100,
    topic: "Testing & Reliability",
    question: "How do you test debounced inputs or polling timers deterministically without waiting real seconds?",
    answer: "Use fake timers (`vi.useFakeTimers()` in Vitest or `jest.useFakeTimers()`), trigger the user input, then call `vi.advanceTimersByTime(300)` to fast-forward virtual time instantly and assert that the debounced callback fired once.",
    code: `vi.useFakeTimers();
const onSearch = vi.fn();
const debounced = debounce(onSearch, 300);

debounced("re");
debounced("react");
expect(onSearch).not.toHaveBeenCalled();

vi.advanceTimersByTime(300);
expect(onSearch).toHaveBeenCalledExactlyOnceWith("react");`,
    language: "javascript",
    keyTakeaway: "Fake timers make time-dependent debounce, throttle, and retry tests fast and deterministic."
  },
  {
    id: "frontend-medium-101",
    number: 101,
    topic: "Testing & Reliability",
    question: "How do global handlers (`window.onerror` and `unhandledrejection`) complement UI Error Boundaries?",
    answer: "Framework Error Boundaries (like React's `ErrorBoundary`) catch rendering/lifecycle errors inside the component tree and show fallback UI, but they do NOT catch errors inside event handlers, `setTimeout`, or async Promises. `window.addEventListener('error')` and `'unhandledrejection'` capture those escaped runtime failures for telemetry.",
    code: `window.addEventListener("unhandledrejection", (event) => {
  reportErrorToMonitoring(event.reason);
});`,
    language: "javascript",
    keyTakeaway: "Pair UI Error Boundaries for graceful recovery with global `error`/`unhandledrejection` listeners for async telemetry."
  },
  {
    id: "frontend-medium-102",
    number: 102,
    topic: "Testing & Reliability",
    question: "How should frontend error monitoring (like Sentry) handle minified production builds securely?",
    answer: "During CI build, generate hidden source maps (`sourcemap: 'hidden'` so JS bundles contain no `sourceMappingURL` comment), upload the `.map` files directly to Sentry tagged with the release SHA, and delete `.map` files before deploying static assets to the public CDN.",
    keyTakeaway: "Upload hidden source maps privately to your error tracker in CI and omit them from public CDN hosting."
  },
  {
    id: "frontend-medium-103",
    number: 103,
    topic: "Testing & Reliability",
    question: "How do frontend Feature Flags work safely without causing UI flicker on load?",
    answer: "Bootstrapping initial flag evaluations on the server (or embedding them in the initial HTML payload / edge middleware cookie) prevents a jarring layout flash where users see the old UI briefly before client-fetched flags arrive. Always define safe default fallbacks if the flag service times out.",
    keyTakeaway: "Bootstrap feature flags during SSR or edge delivery with safe defaults to avoid client-side UI flicker."
  },
  {
    id: "frontend-medium-104",
    number: 104,
    topic: "Testing & Reliability",
    question: "What are Performance Budgets in CI, and how do teams enforce them?",
    answer: "Performance budgets set hard thresholds in CI—for example, max initial JS gzipped size (<= 150 KB), max LCP (<= 2.5s), or minimum Lighthouse score (>= 90). Tools like `size-limit`, `bundlesize`, or Lighthouse CI fail PRs that accidentally import massive libraries or regress Core Web Vitals.",
    code: `{
  "size-limit": [
    { "path": "dist/assets/index-*.js", "limit": "150 kB" }
  ]
}`,
    language: "json",
    keyTakeaway: "Automated bundle-size and Lighthouse CI budgets catch performance regressions before PRs merge."
  },
  {
    id: "frontend-medium-105",
    number: 105,
    topic: "Testing & Reliability",
    question: "What is Contract Testing between frontend and backend teams, and why does it prevent integration surprises?",
    answer: "Contract testing (using OpenAPI/JSON Schema validation or Pact) verifies that the API responses expected by frontend mocks/schemas match what the backend actually produces. Running contract checks in CI catches renamed fields or broken enum types before staging or production deploys fail.",
    keyTakeaway: "Shared OpenAPI/Zod schemas or consumer-driven contracts stop silent API drift between frontend and backend."
  }
];

