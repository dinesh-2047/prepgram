export const MCQS = [
  {
    id: "frontend-hard-mcq-001",
    number: 1,
    refQuestionId: "frontend-hard-001",
    topic: "Rendering Architectures",
    question: "Which rendering model pre-builds HTML at deploy time for CDN speed, yet automatically regenerates stale pages asynchronously in the background after a `revalidate` interval?",
    options: [
      "Client-Side Rendering (CSR)",
      "Incremental Static Regeneration (ISR)",
      "Pure Static Site Generation (SSG) without revalidation",
      "Edge-only WebSocket rendering"
    ],
    correctIndex: 1,
    explanation: "ISR serves static CDN-cached HTML instantly and refreshes stale routes asynchronously in the background once their revalidation window expires."
  },
  {
    id: "frontend-hard-mcq-002",
    number: 2,
    refQuestionId: "frontend-hard-002",
    topic: "Rendering Architectures",
    question: "How does out-of-order Streaming SSR render slow `<Suspense>` sections without waiting for the entire client JS bundle to load first?",
    options: [
      "It polls a REST API every 500ms after hydration",
      "It stores unfinished HTML inside `localStorage`",
      "It streams `<div hidden>` fragments plus a tiny inline `<script>` over the open HTTP response that swaps the fallback `<template>` slot immediately",
      "It blocks the initial HTML shell until every database query resolves"
    ],
    correctIndex: 2,
    explanation: "As async Suspense boundaries resolve on the server, Streaming SSR flushes hidden HTML chunks and tiny inline swap scripts over HTTP chunked transfer."
  },
  {
    id: "frontend-hard-mcq-003",
    number: 3,
    refQuestionId: "frontend-hard-003",
    topic: "Rendering Architectures",
    question: "What fundamental cost do React Server Components (RSC) eliminate compared to traditional SSR?",
    options: [
      "HTTP network requests for CSS files",
      "DNS lookups on the initial navigation",
      "Browser HTML tokenization",
      "Shipping server-only component code and heavy formatting/parsing libraries inside the client hydration JavaScript bundle"
    ],
    correctIndex: 3,
    explanation: "Traditional SSR still ships component JS to hydrate on the client; RSC executes solely on the server and omits server-component code from client bundles."
  },
  {
    id: "frontend-hard-mcq-004",
    number: 4,
    refQuestionId: "frontend-hard-004",
    topic: "Rendering Architectures",
    question: "What causes the 'uncanny valley' in traditional SSR apps, and which Core Web Vital suffers most?",
    options: [
      "Users see painted SSR HTML immediately, yet clicks are delayed during one giant synchronous JS hydration Long Task—hurting INP",
      "Images render upside down until CSS finishes loading—hurting CLS",
      "The server refuses to send HTML until JS runs—hurting TTFB",
      "Cookies are stripped during hydration—hurting SEO"
    ],
    correctIndex: 0,
    explanation: "Painted SSR markup looks ready before JS finishes hydrating; monolithic main-thread hydration blocks clicks and spikes INP."
  },
  {
    id: "frontend-hard-mcq-005",
    number: 5,
    refQuestionId: "frontend-hard-005",
    topic: "Rendering Architectures",
    question: "Why does calling `new Date().toLocaleTimeString()` directly inside an SSR component cause a Hydration Mismatch?",
    options: [
      "`Date` is not defined in Node.js",
      "The server's timezone/clock produces a different string than the user's browser on initial client render",
      "Hydration forbids calling methods on objects",
      "`toLocaleTimeString()` mutates `window.location`"
    ],
    correctIndex: 1,
    explanation: "Server and browser locales/timestamps diverge during initial render; render a deterministic server value first and localize post-hydration."
  },
  {
    id: "frontend-hard-mcq-006",
    number: 6,
    refQuestionId: "frontend-hard-006",
    topic: "Rendering Architectures",
    question: "How does Resumability (e.g., Qwik) differ from Islands Architecture (e.g., Astro) and Selective Hydration?",
    options: [
      "Resumability runs all components inside an iframe",
      "Resumability forces full-page reloads on every click",
      "Resumability serializes listener/state boundaries into HTML and lazy-loads tiny event handlers on interaction without replaying component trees on startup",
      "Resumability disables Server-Side Rendering"
    ],
    correctIndex: 2,
    explanation: "Rather than re-executing component graphs at load time (hydration), resumable frameworks resume directly from serialized HTML metadata on interaction."
  },
  {
    id: "frontend-hard-mcq-007",
    number: 7,
    refQuestionId: "frontend-hard-007",
    topic: "Rendering Architectures",
    question: "When can deploying SSR to globally distributed Edge workers actually be SLOWER than a single-region Origin SSR server?",
    options: [
      "When serving static marketing pages with zero database queries",
      "When using HTTP/3",
      "When Brotli compression is enabled",
      "When each Edge request makes multiple sequential round-trips across continents to a centralized single-region database"
    ],
    correctIndex: 3,
    explanation: "Edge compute far from a centralized database multiplies cross-region DB RTTs; co-locate SSR with data or use edge read replicas/caches."
  },
  {
    id: "frontend-hard-mcq-008",
    number: 8,
    refQuestionId: "frontend-hard-009",
    topic: "Rendering Architectures",
    question: "How do platforms prevent Version Skew crashes when a deploy deletes old lazy JS chunks while users still have older tabs open?",
    options: [
      "Keep previous hashed chunk artifacts on the CDN across deploys, tag requests with a deployment ID, and recover via hard reload on mismatch",
      "Disable content hashing on JS filenames",
      "Force-close all users' browser tabs via WebSockets",
      "Serve `index.html` with `max-age=31536000, immutable`"
    ],
    correctIndex: 0,
    explanation: "Retaining prior hashed assets and detecting build-ID skew avoids 404 ChunkLoadErrors during rolling deployments."
  },
  {
    id: "frontend-hard-mcq-009",
    number: 9,
    refQuestionId: "frontend-hard-011",
    topic: "Rendering Architectures",
    question: "What does `document.startViewTransition(() => updateDOM())` automate?",
    options: [
      "Compiling CSS Modules at runtime",
      "Capturing before/after snapshots and running compositor cross-fades or shared-element morphs (`view-transition-name`)",
      "Prefetching Service Worker caches",
      "Preventing XSS inside `innerHTML`"
    ],
    correctIndex: 1,
    explanation: "The View Transitions API snapshots old and new states and animates matching `view-transition-name` elements on the GPU compositor."
  },
  {
    id: "frontend-hard-mcq-010",
    number: 10,
    refQuestionId: "frontend-hard-012",
    topic: "Rendering Architectures",
    question: "What severe bug happens if a Node.js SSR server stores the logged-in user or Redux store in a module-level singleton variable?",
    code: `// server-store.js (Module singleton!)
export const globalStore = createStore();`,
    language: "javascript",
    options: [
      "Node.js throws a SyntaxError on import",
      "CSS styles fail to hydrate",
      "Concurrent requests share the same module scope, leaking User A's private data into User B's rendered HTML",
      "The browser clears `localStorage` automatically"
    ],
    correctIndex: 2,
    explanation: "Module-level state persists across requests in a Node SSR process; instantiate stores and query caches per request."
  },
  {
    id: "frontend-hard-mcq-011",
    number: 11,
    refQuestionId: "frontend-hard-017",
    topic: "Micro-Frontends & Modularity",
    question: "What is the primary valid reason to adopt a runtime Micro-Frontend architecture?",
    options: [
      "To improve tree shaking for a 5-person startup team",
      "To make initial page bundles smaller than a single monolithic app",
      "To eliminate the need for semantic versioning",
      "To allow large autonomous product teams to build, test, and deploy vertical slices independently on separate schedules"
    ],
    correctIndex: 3,
    explanation: "Micro-frontends trade runtime/operational simplicity for organizational autonomy and independent deployments across multiple teams."
  },
  {
    id: "frontend-hard-mcq-012",
    number: 12,
    refQuestionId: "frontend-hard-019",
    topic: "Micro-Frontends & Modularity",
    question: "In Module Federation, why must `react` and `react-dom` be configured with `singleton: true` in `shared`?",
    options: [
      "So the host and all remotes share one framework runtime instance, avoiding invalid Hook/Context crashes from duplicate copies",
      "So React compiles into WebAssembly",
      "So every remote ships its own private React copy",
      "To disable semver checks completely"
    ],
    correctIndex: 0,
    explanation: "Libraries with global/internal state like React Hooks or Router contexts break if two separate copies load on the same page."
  },
  {
    id: "frontend-hard-mcq-013",
    number: 13,
    refQuestionId: "frontend-hard-020",
    topic: "Micro-Frontends & Modularity",
    question: "Why is an async `import('./bootstrap')` boundary preferred over setting `eager: true` on shared dependencies in Module Federation?",
    options: [
      "`eager: true` breaks CSS Modules",
      "`eager: true` forces synchronous bundling into the entry chunk and bypasses asynchronous version negotiation with remotes",
      "`bootstrap` files cannot use ES Modules",
      "`eager: true` disables TypeScript"
    ],
    correctIndex: 1,
    explanation: "An async bootstrap boundary gives Module Federation an async tick to negotiate shared library versions across remotes before running app code."
  },
  {
    id: "frontend-hard-mcq-014",
    number: 14,
    refQuestionId: "frontend-hard-021",
    topic: "Micro-Frontends & Modularity",
    question: "Which technique prevents MFE A's global `.card` or reset styles from accidentally corrupting MFE B?",
    options: [
      "Loading both MFEs' global CSS in `<head>` without prefixes",
      "Using inline `style` attributes on every `<span>` only",
      "Enforcing CSS isolation via unique class prefixes/CSS Modules, `@layer`, or Shadow DOM encapsulation",
      "Disabling `browserslist`"
    ],
    correctIndex: 2,
    explanation: "Explicit style boundaries (Shadow DOM, scoped class prefixes/hashes, Cascade Layers) keep independently deployed MFEs from colliding."
  },
  {
    id: "frontend-hard-mcq-015",
    number: 15,
    refQuestionId: "frontend-hard-022",
    topic: "Micro-Frontends & Modularity",
    question: "Which cross-MFE communication pattern keeps independently deployed micro-frontends loosely coupled?",
    options: [
      "Direct imports of another MFE's internal Redux reducer files",
      "Mutating another MFE's DOM nodes via `querySelector`",
      "Sharing a single mutable `window.GLOBAL_APP_STATE` object",
      "Versioned browser `CustomEvent`s, URL query/route state, or a minimal shell event contract"
    ],
    correctIndex: 3,
    explanation: "Event contracts (`CustomEvent`) and URL parameters avoid tight runtime coupling to another team's internal state shape."
  },
  {
    id: "frontend-hard-mcq-016",
    number: 16,
    refQuestionId: "frontend-hard-027",
    topic: "Micro-Frontends & Modularity",
    question: "How do monorepo orchestrators like Turborepo and Nx keep CI fast as workspace packages grow?",
    options: [
      "By hashing task inputs for remote build caching and running `--affected` pipelines only on packages impacted by the PR",
      "By skipping TypeScript and test execution on PRs",
      "By merging all packages into a single 10,000-line file",
      "By installing dependencies without lockfiles"
    ],
    correctIndex: 0,
    explanation: "Content-hashed remote caching and affected-graph filtering prevent rebuilding/retesting untouched packages."
  },
  {
    id: "frontend-hard-mcq-017",
    number: 17,
    refQuestionId: "frontend-hard-028",
    topic: "Micro-Frontends & Modularity",
    question: "What defines the Strangler Fig strategy when modernizing a legacy monolithic frontend?",
    options: [
      "Freezing all product features for 18 months for a big-bang rewrite",
      "Routing traffic incrementally by route/feature to the new stack behind a proxy/shell while legacy routes keep running until retired",
      "Embedding the legacy app inside `<canvas>`",
      "Running automated regex find-and-replace over jQuery files"
    ],
    correctIndex: 1,
    explanation: "Strangler Fig replaces legacy routes slice by slice behind a routing layer, delivering continuous production value safely."
  },
  {
    id: "frontend-hard-mcq-018",
    number: 18,
    refQuestionId: "frontend-hard-031",
    topic: "Service Workers & Offline-First",
    question: "In which Service Worker lifecycle event should old version caches (`shell-v1`) be deleted?",
    options: [
      "`register`",
      "`install`",
      "`activate`",
      "`fetch`"
    ],
    correctIndex: 2,
    explanation: "Deleting old caches inside `install` would break currently open tabs still controlled by the previous Service Worker; delete them in `activate`."
  },
  {
    id: "frontend-hard-mcq-019",
    number: 19,
    refQuestionId: "frontend-hard-032",
    topic: "Service Workers & Offline-First",
    question: "Why can blindly calling `self.skipWaiting()` in a Service Worker `install` handler crash open tabs?",
    options: [
      "`skipWaiting()` deletes IndexedDB databases",
      "`skipWaiting()` disables HTTPS",
      "`skipWaiting()` blocks `DOMContentLoaded`",
      "The new SW takes over an older tab whose HTML still references deleted `v1` lazy-loaded JS chunk hashes"
    ],
    correctIndex: 3,
    explanation: "Prompting the user to reload (or reloading cleanly on `controllerchange`) avoids mismatching old HTML shells with new SW caches."
  },
  {
    id: "frontend-hard-mcq-020",
    number: 20,
    refQuestionId: "frontend-hard-033",
    topic: "Service Workers & Offline-First",
    question: "Which Service Worker caching strategy is best for content-hashed immutable assets (`app.8a1f3c.js`, WOFF2 fonts)?",
    options: [
      "Cache-First (with network fallback)",
      "Network-Only",
      "Network-First",
      "No caching"
    ],
    correctIndex: 0,
    explanation: "Content-hashed immutable files never change at that URL, so serving Cache-First yields instant 0ms loads with zero stale risk."
  },
  {
    id: "frontend-hard-mcq-021",
    number: 21,
    refQuestionId: "frontend-hard-034",
    topic: "Service Workers & Offline-First",
    question: "Why is caching `status === 0` opaque (`no-cors`) responses in Service Worker Cache Storage dangerous?",
    options: [
      "Opaque responses execute arbitrary scripts in the SW",
      "Browsers pad opaque response quota usage (often ~7 MB per entry) to prevent cross-origin size leaks, rapidly exhausting disk quota",
      "Opaque responses expire after 100ms",
      "Cache Storage throws a SyntaxError on opaque responses"
    ],
    correctIndex: 1,
    explanation: "Every cached opaque `no-cors` response can consume megabytes of padded origin storage quota; guard with `if (res.ok)` or use CORS."
  },
  {
    id: "frontend-hard-mcq-022",
    number: 22,
    refQuestionId: "frontend-hard-036",
    topic: "Service Workers & Offline-First",
    question: "What happens if you `await fetch('/api/enrich')` inside an active IndexedDB `readwrite` transaction before calling `store.put(...)`?",
    options: [
      "IndexedDB pauses the transaction cleanly for up to 60 seconds",
      "The browser caches the fetch response inside the IDB index automatically",
      "The IDB transaction auto-commits while waiting on the network microtask/macrotask, causing `store.put()` to throw `TransactionInactiveError`",
      "IndexedDB upgrades its schema version automatically"
    ],
    correctIndex: 2,
    explanation: "IDB transactions auto-commit when the event loop drains without pending IDB requests; fetch data BEFORE opening the transaction."
  },
  {
    id: "frontend-hard-mcq-023",
    number: 23,
    refQuestionId: "frontend-hard-037",
    topic: "Service Workers & Offline-First",
    question: "Why does the Origin Private File System (OPFS) inside a Web Worker dramatically outperform IndexedDB for SQLite WASM or video editing?",
    options: [
      "OPFS stores files in plain `localStorage` strings",
      "OPFS shares files publicly across all websites",
      "OPFS runs natively inside CSS stylesheets",
      "`FileSystemSyncAccessHandle` gives Web Workers fast, synchronous, block-level random read/write access directly on sandboxed storage"
    ],
    correctIndex: 3,
    explanation: "Synchronous byte-level file handles in OPFS remove IndexedDB transaction/serialization overhead for WASM storage engines."
  },
  {
    id: "frontend-hard-mcq-024",
    number: 24,
    refQuestionId: "frontend-hard-039",
    topic: "Service Workers & Offline-First",
    question: "Which browser API coordinates exclusive cross-tab access so only ONE tab refreshes an expiring OAuth token at a time?",
    options: [
      "Web Locks API (`navigator.locks.request`)",
      "`MutationObserver`",
      "`IntersectionObserver`",
      "`requestIdleCallback`"
    ],
    correctIndex: 0,
    explanation: "`navigator.locks.request` grants an exclusive async lock across tabs/workers of the same origin and auto-releases if a tab crashes."
  },
  {
    id: "frontend-hard-mcq-025",
    number: 25,
    refQuestionId: "frontend-hard-043",
    topic: "Service Workers & Offline-First",
    question: "What critical privacy risk exists if a Service Worker caches authenticated JSON API responses (`/api/profile`)?",
    options: [
      "JSON responses corrupt the precache manifest",
      "If a user logs out on a shared device and another user logs in without purging API caches, stale private data from User A can be served to User B",
      "Service Workers strip TLS encryption from cached JSON",
      "Cached JSON automatically leaks via `document.title`"
    ],
    correctIndex: 1,
    explanation: "Always exclude sensitive private APIs or explicitly clear runtime API caches on logout and account switches."
  },
  {
    id: "frontend-hard-mcq-026",
    number: 26,
    refQuestionId: "frontend-hard-045",
    topic: "Real-Time & Multithreading",
    question: "When is Server-Sent Events (SSE) generally a simpler, stronger choice than WebSockets?",
    options: [
      "For 60Hz bidirectional binary multiplayer game packets",
      "For peer-to-peer WebRTC video calls",
      "For server-to-client unidirectional streaming (like live notifications, stock tickers, or LLM token streams) over standard HTTP",
      "For sending 50 MB client file chunks over UDP"
    ],
    correctIndex: 2,
    explanation: "SSE runs over standard HTTP/2 with built-in automatic reconnection (`Last-Event-ID`) and zero WebSocket upgrade proxy headaches."
  },
  {
    id: "frontend-hard-mcq-027",
    number: 27,
    refQuestionId: "frontend-hard-047",
    topic: "Real-Time & Multithreading",
    question: "Why can opening 7 browser tabs on the same origin with SSE `EventSource` freeze API calls if the server runs HTTP/1.1?",
    options: [
      "SSE disables `fetch()` globally",
      "Browsers crash when more than 5 `EventSource` instances exist",
      "SSE consumes 100% of GPU memory",
      "HTTP/1.1 caps concurrent connections per origin at ~6, so 6 long-lived SSE streams starve new HTTP requests (fixed by HTTP/2 multiplexing or `SharedWorker`)"
    ],
    correctIndex: 3,
    explanation: "HTTP/1.1's 6-connection limit is easily exhausted across tabs by persistent SSE connections; HTTP/2 or `SharedWorker` solves this."
  },
  {
    id: "frontend-hard-mcq-028",
    number: 28,
    refQuestionId: "frontend-hard-048",
    topic: "Real-Time & Multithreading",
    question: "In WebRTC, what is the difference between a STUN server and a TURN server?",
    options: [
      "STUN helps peers discover their public NAT-mapped IP/port for direct P2P; TURN acts as an encrypted media relay when symmetric NATs/firewalls block direct P2P",
      "STUN encrypts video while TURN renders audio",
      "STUN is only for text DataChannels; TURN is only for SDP",
      "TURN replaces HTTPS on the signaling server"
    ],
    correctIndex: 0,
    explanation: "Most peers connect directly using STUN discovery, falling back to TURN relaying when restrictive corporate/symmetric NATs block direct UDP."
  },
  {
    id: "frontend-hard-mcq-029",
    number: 29,
    refQuestionId: "frontend-hard-049",
    topic: "Real-Time & Multithreading",
    question: "Why would a collaborative cursor or multiplayer game configure `createDataChannel('pos', { ordered: false, maxRetransmits: 0 })`?",
    options: [
      "To force strict TCP ordering",
      "To avoid head-of-line blocking on dropped packets when only the newest real-time coordinate matters",
      "To persist every cursor frame in IndexedDB",
      "To bypass ICE negotiation"
    ],
    correctIndex: 1,
    explanation: "Unordered, unreliable DataChannels drop stale lost packets instead of stalling newer updates behind retransmissions."
  },
  {
    id: "frontend-hard-mcq-030",
    number: 30,
    refQuestionId: "frontend-hard-051",
    topic: "Real-Time & Multithreading",
    question: "What happens to `buf` on the main thread right after executing `worker.postMessage(buf, [buf])`?",
    code: `const buf = new ArrayBuffer(1024 * 1024);
worker.postMessage(buf, [buf]);
console.log(buf.byteLength);`,
    language: "javascript",
    options: [
      "Logs `1048576` because `buf` is deeply cloned",
      "Throws a `DataCloneError`",
      "Logs `0` because passing `[buf]` in the transfer list transfers ownership zero-copy and detaches it from the sender thread",
      "Blocks until the worker finishes reading `buf`"
    ],
    correctIndex: 2,
    explanation: "Transferable ownership moves memory in O(1) without copying and neuters (`byteLength === 0`) the buffer on the sending thread."
  },
  {
    id: "frontend-hard-mcq-031",
    number: 31,
    refQuestionId: "frontend-hard-052",
    topic: "Real-Time & Multithreading",
    question: "Which HTTP response headers are required to unlock `SharedArrayBuffer` in modern browsers?",
    options: [
      "`Access-Control-Allow-Origin: *` only",
      "`X-Frame-Options: DENY` and `Cache-Control: immutable`",
      "`Strict-Transport-Security` and `Vary: Origin`",
      "`Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp` (or `credentialless`)"
    ],
    correctIndex: 3,
    explanation: "Cross-Origin Isolation via COOP + COEP mitigates Spectre side-channel risks and enables `SharedArrayBuffer`."
  },
  {
    id: "frontend-hard-mcq-032",
    number: 32,
    refQuestionId: "frontend-hard-054",
    topic: "Real-Time & Multithreading",
    question: "What does `canvas.transferControlToOffscreen()` allow a WebGL or 2D chart engine to do?",
    options: [
      "Run rendering and `requestAnimationFrame` loops inside a Web Worker completely decoupled from main-thread UI/layout jank",
      "Render `<canvas>` without a GPU",
      "Convert `<canvas>` pixels automatically into semantic HTML `<button>` elements",
      "Share `<canvas>` directly across cross-origin tabs"
    ],
    correctIndex: 0,
    explanation: "`OffscreenCanvas` moves Canvas drawing off the main thread into a Worker so heavy React/DOM work cannot stutter frame rendering."
  },
  {
    id: "frontend-hard-mcq-033",
    number: 33,
    refQuestionId: "frontend-hard-056",
    topic: "Real-Time & Multithreading",
    question: "Why stream a 400 MB NDJSON download via `res.body.pipeThrough(new TextDecoderStream()).getReader()` instead of `await res.json()`?",
    options: [
      "`res.json()` does not support HTTPS",
      "Streaming processes chunks incrementally with bounded memory and natural backpressure instead of buffering 400 MB at once",
      "Streaming disables CORS checks",
      "`TextDecoderStream` compresses responses by 90%"
    ],
    correctIndex: 1,
    explanation: "Streams keep memory flat and let UI render initial records immediately rather than spiking RAM and freezing the main thread on giant JSON parses."
  },
  {
    id: "frontend-hard-mcq-034",
    number: 34,
    refQuestionId: "frontend-hard-061",
    topic: "High-Frequency UI & Virtualization",
    question: "What is the total per-frame time budget on a 120Hz ProMotion display before a frame is dropped?",
    options: [
      "16.67 ms",
      "50.0 ms",
      "8.33 ms",
      "100.0 ms"
    ],
    correctIndex: 2,
    explanation: "1000ms / 120Hz = 8.33ms total budget for JS, style, layout, paint, and compositing combined."
  },
  {
    id: "frontend-hard-mcq-035",
    number: 35,
    refQuestionId: "frontend-hard-062",
    topic: "High-Frequency UI & Virtualization",
    question: "In a virtualized list with dynamic variable row heights, how do performant implementations locate `startIndex` from `scrollTop` quickly?",
    options: [
      "Call `getBoundingClientRect()` on all 100,000 items on every scroll tick",
      "Wait 1 second after scrolling stops before calculating rows",
      "Store all row heights in `document.cookie`",
      "Maintain a prefix-sum / Fenwick offset table of estimated + measured heights and binary-search `scrollTop`"
    ],
    correctIndex: 3,
    explanation: "Prefix-sum/Fenwick structures with binary search locate `startIndex` in O(log N) and refine estimates dynamically via `ResizeObserver`."
  },
  {
    id: "frontend-hard-mcq-036",
    number: 36,
    refQuestionId: "frontend-hard-065",
    topic: "High-Frequency UI & Virtualization",
    question: "What do the four letters in the FLIP animation technique stand for?",
    options: [
      "First, Last, Invert, Play",
      "Frame, Layout, Idle, Paint",
      "Focus, Listener, Input, Pointer",
      "Fixed, Linear, Inline, Position"
    ],
    correctIndex: 0,
    explanation: "Measure First rect, update DOM and measure Last rect, Invert back via `transform`, then Play by removing the inverse transform smoothly."
  },
  {
    id: "frontend-hard-mcq-037",
    number: 37,
    refQuestionId: "frontend-hard-066",
    topic: "High-Frequency UI & Virtualization",
    question: "Why does CSS `animation-timeline: scroll()` stay smoother than a JS `window.addEventListener('scroll')` progress bar?",
    options: [
      "It runs inside `requestIdleCallback`",
      "It binds keyframe progress directly to scroll offset on the browser's compositor thread, immune to main-thread JS stalls",
      "It disables GPU acceleration",
      "It increases `scroll` event firing to 1000Hz"
    ],
    correctIndex: 1,
    explanation: "Scroll-driven CSS animations on composited properties (`transform`, `opacity`) run off the main thread in lockstep with scrolling."
  },
  {
    id: "frontend-hard-mcq-038",
    number: 38,
    refQuestionId: "frontend-hard-067",
    topic: "High-Frequency UI & Virtualization",
    question: "Why would a browser whiteboard or signature pad call `event.getCoalescedEvents()` inside a `pointermove` listener?",
    options: [
      "To convert touch events into keyboard events",
      "To throttle input down to 10fps",
      "To retrieve all high-frequency sub-frame stylus/mouse points collected since the previous visual frame for smooth ink strokes",
      "To prevent pointer events from bubbling"
    ],
    correctIndex: 2,
    explanation: "Browsers coalesce high-rate pointer samples to one event per frame; `getCoalescedEvents()` exposes the raw intermediate coordinates."
  },
  {
    id: "frontend-hard-mcq-039",
    number: 39,
    refQuestionId: "frontend-hard-069",
    topic: "High-Frequency UI & Virtualization",
    question: "What typically causes the browser warning `'ResizeObserver loop completed with undelivered notifications'`?",
    options: [
      "Observing more than 2 elements on a page",
      "Forgetting to pass `{ passive: true }` to `ResizeObserver`",
      "Using `ResizeObserver` on an `<img>` element",
      "A `ResizeObserver` callback synchronously mutates styles that alter the observed element's size in the same frame"
    ],
    correctIndex: 3,
    explanation: "Changing the observed box's layout inside its own `ResizeObserver` callback prevents layout convergence within a single animation frame."
  },
  {
    id: "frontend-hard-mcq-040",
    number: 40,
    refQuestionId: "frontend-hard-070",
    topic: "High-Frequency UI & Virtualization",
    question: "What does the `requestAnimationFrame` dirty-flag coalescing pattern accomplish for a WebSocket stream pushing 500 messages/second?",
    options: [
      "Buffers incoming data and commits DOM updates at most once per display frame (~60/120Hz), avoiding wasted intermediate layouts",
      "Drops 99% of WebSocket connections",
      "Converts WebSockets into Short Polling",
      "Moves DOM nodes into a Web Worker"
    ],
    correctIndex: 0,
    explanation: "Buffer latest values in memory and flush once per `requestAnimationFrame` so the DOM never updates faster than the monitor can paint."
  },
  {
    id: "frontend-hard-mcq-041",
    number: 41,
    refQuestionId: "frontend-hard-074",
    topic: "High-Frequency UI & Virtualization",
    question: "What happens if you apply `contain: strict` to a `<div>` that has NO explicit CSS `width` or `height`?",
    options: [
      "The `<div>` expands to 100vw x 100vh",
      "Because `strict` includes `size` containment, the `<div>` ignores its children's size and collapses to 0x0",
      "The browser throws a CSS runtime exception",
      "It automatically enables `content-visibility: auto`"
    ],
    correctIndex: 1,
    explanation: "`contain: size` (part of `strict`) sizes elements independently of descendants; use `contain: content` when dimensions depend on children."
  },
  {
    id: "frontend-hard-mcq-042",
    number: 42,
    refQuestionId: "frontend-hard-076",
    topic: "Memory Profiling & Diagnostics",
    question: "In Chrome DevTools' 'Three-Snapshot Technique' for hunting memory leaks, why take Snapshot 2 AFTER running the flow once, rather than just comparing Snapshot 1 and Snapshot 2?",
    options: [
      "Chrome deletes Snapshot 1 automatically",
      "Garbage collection only runs after 3 snapshots",
      "Running the flow once warms one-time lazy caches/modules so comparing Snapshot 3 (after repeating the flow) isolates true ongoing leaks",
      "Snapshot 2 only captures CSS styles"
    ],
    correctIndex: 2,
    explanation: "Warming lazy singletons before Snapshot 2 filters out legitimate one-time allocations when inspecting objects leaked between Snapshots 2 and 3."
  },
  {
    id: "frontend-hard-mcq-043",
    number: 43,
    refQuestionId: "frontend-hard-077",
    topic: "Memory Profiling & Diagnostics",
    question: "In a Heap Snapshot, why sort objects by 'Retained Size' instead of 'Shallow Size'?",
    options: [
      "Shallow Size only counts DOM nodes",
      "Retained Size measures network download bytes",
      "Shallow Size includes GPU textures",
      "Retained Size reveals how much total memory (including referenced closures, arrays, and detached DOM) would be freed if an object were collected"
    ],
    correctIndex: 3,
    explanation: "A tiny 64-byte controller/closure can retain 40 MB of orphaned arrays or detached DOM nodes; Retained Size exposes the true leak anchor."
  },
  {
    id: "frontend-hard-mcq-044",
    number: 44,
    refQuestionId: "frontend-hard-078",
    topic: "Memory Profiling & Diagnostics",
    question: "Why is `WeakMap` ideal for caching metadata keyed by DOM elements?",
    options: [
      "Keys in a `WeakMap` are held weakly, so removing a DOM element allows GC to reclaim both the node and its cached metadata automatically",
      "`WeakMap` persists across page reloads in IndexedDB",
      "`WeakMap` is synchronous across Web Workers",
      "`WeakMap` supports primitive string keys with `.clear()`"
    ],
    correctIndex: 0,
    explanation: "`WeakMap` prevents cache dictionaries from pinning detached DOM elements in memory forever."
  },
  {
    id: "frontend-hard-mcq-045",
    number: 45,
    refQuestionId: "frontend-hard-079",
    topic: "Memory Profiling & Diagnostics",
    question: "In a DevTools Performance Flamegraph, which view immediately ranks leaf functions by their own Self Time so you see what burned CPU?",
    options: [
      "Event Log",
      "Bottom-Up",
      "Network Waterfall",
      "Application Manifest"
    ],
    correctIndex: 1,
    explanation: "Bottom-Up aggregates functions by Self Time (CPU spent directly in that function) and expands upward to show who called them."
  },
  {
    id: "frontend-hard-mcq-046",
    number: 46,
    refQuestionId: "frontend-hard-081",
    topic: "Memory Profiling & Diagnostics",
    question: "What critical production debugging insight does the Long Animation Frames (LoAF) API provide that the legacy Long Tasks API lacked?",
    options: [
      "DNS server IP addresses",
      "User password hashes",
      "Full frame rendering timing (`blockingDuration`) AND `scripts` attribution (source URL and function) causing slow interactive frames",
      "Exact CSS rule specificity scores"
    ],
    correctIndex: 2,
    explanation: "LoAF exposes script URLs/entries behind slow frames including paint/presentation overhead, directly explaining production INP spikes."
  },
  {
    id: "frontend-hard-mcq-047",
    number: 47,
    refQuestionId: "frontend-hard-085",
    topic: "Memory Profiling & Diagnostics",
    question: "What does importing `web-vitals/attribution` add to production Core Web Vitals telemetry?",
    options: [
      "Automatic image compression",
      "Offline Service Worker precaching",
      "Browser extension blocking",
      "Diagnostic context like the exact `interactionTarget` selector for INP, LCP element/sub-parts, and largest shift target for CLS"
    ],
    correctIndex: 3,
    explanation: "Attribution builds pinpoint the specific DOM element and bottleneck phase driving poor field LCP, INP, or CLS."
  },
  {
    id: "frontend-hard-mcq-048",
    number: 48,
    refQuestionId: "frontend-hard-087",
    topic: "Advanced Security & Isolation",
    question: "Why is a Strict Nonce-based CSP (`script-src 'nonce-...' 'strict-dynamic'`) stronger than allowlisting CDN domains like `https://cdn.example.com`?",
    options: [
      "Host allowlists are often bypassed via JSONP/open redirects/hosted uploads on allowed domains, whereas nonces trust only server-stamped scripts",
      "Nonces disable HTTPS certificate validation",
      "`'strict-dynamic'` allows `eval()` safely",
      "Domain allowlists do not work in Chromium"
    ],
    correctIndex: 0,
    explanation: "Per-request cryptographic nonces + `'strict-dynamic'` defeat allowlist bypasses while allowing blessed scripts to load sub-dependencies."
  },
  {
    id: "frontend-hard-mcq-049",
    number: 49,
    refQuestionId: "frontend-hard-089",
    topic: "Advanced Security & Isolation",
    question: "When adding Subresource Integrity (`integrity=\"sha384-...\"`) to a CDN `<script>`, why must `crossorigin=\"anonymous\"` also be present?",
    options: [
      "To allow the CDN script to read `HttpOnly` cookies",
      "Because CORS is required for the browser to inspect the cross-origin response bytes and verify the cryptographic hash before execution",
      "To bypass CSP completely",
      "To make the script load synchronously before `<head>`"
    ],
    correctIndex: 1,
    explanation: "Without `crossorigin=\"anonymous\"` (CORS), browsers refuse to perform SRI verification on cross-origin scripts."
  },
  {
    id: "frontend-hard-mcq-050",
    number: 50,
    refQuestionId: "frontend-hard-090",
    topic: "Advanced Security & Isolation",
    question: "What does enforcing `Content-Security-Policy: require-trusted-types-for 'script'` prevent at the browser engine level?",
    options: [
      "Third-party CSS font loading",
      "WebSocket connections",
      "Passing raw unvalidated strings into DOM XSS sinks like `element.innerHTML` or `eval()` without a `TrustedHTML` policy",
      "Sending cookies over `SameSite=Lax`"
    ],
    correctIndex: 2,
    explanation: "Trusted Types lock down DOM XSS sinks so raw strings throw a `TypeError` unless wrapped by an audited policy."
  },
  {
    id: "frontend-hard-mcq-051",
    number: 51,
    refQuestionId: "frontend-hard-091",
    topic: "Advanced Security & Isolation",
    question: "How can a backend inspect Fetch Metadata headers (`Sec-Fetch-Site`, `Sec-Fetch-Mode`) to block cross-site CSRF/XS-Leak probes?",
    options: [
      "Allow only requests where `Sec-Fetch-Site` equals `'cross-site'`",
      "Disable `Sec-Fetch-*` headers via CORS",
      "Read `Sec-Fetch-Site` inside client `localStorage`",
      "Reject state-changing or sensitive requests where `Sec-Fetch-Site === 'cross-site'` and `Sec-Fetch-Mode !== 'navigate'`"
    ],
    correctIndex: 3,
    explanation: "Browsers guarantee `Sec-Fetch-*` headers cannot be spoofed by client JS, giving servers a strong Resource Isolation Policy check."
  },
  {
    id: "frontend-hard-mcq-052",
    number: 52,
    refQuestionId: "frontend-hard-093",
    topic: "Advanced Security & Isolation",
    question: "Why is `<iframe sandbox=\"allow-scripts allow-same-origin\" srcdoc=\"...\">` unsafe for rendering untrusted user HTML?",
    options: [
      "Granting both `allow-scripts` and `allow-same-origin` lets scripts inside the iframe access `window.parent.document` and remove the sandbox",
      "Browsers reject `srcdoc` when `allow-scripts` is set",
      "`allow-same-origin` disables CSS inside the iframe",
      "Sandboxed iframes share `localStorage` across different domains"
    ],
    correctIndex: 0,
    explanation: "Never combine `allow-scripts` and `allow-same-origin` for untrusted content; omit `allow-same-origin` so the iframe gets an isolated opaque origin."
  },
  {
    id: "frontend-hard-mcq-053",
    number: 53,
    refQuestionId: "frontend-hard-094",
    topic: "Advanced Security & Isolation",
    question: "How does the Backend-for-Frontend (BFF) authentication architecture minimize OAuth token exposure in SPAs?",
    options: [
      "It stores OAuth refresh tokens inside `sessionStorage`",
      "It keeps OAuth access/refresh tokens strictly on a same-origin backend proxy, issuing only an opaque `HttpOnly` session cookie to the browser",
      "It sends tokens in URL query parameters",
      "It embeds tokens in `manifest.json`"
    ],
    correctIndex: 1,
    explanation: "With a BFF, browser JavaScript never sees or handles raw OAuth tokens, neutralizing token theft via XSS."
  },
  {
    id: "frontend-hard-mcq-054",
    number: 54,
    refQuestionId: "frontend-hard-096",
    topic: "Advanced Security & Isolation",
    question: "What attack does adding `base-uri 'none'` (or `'self'`) to a Content Security Policy stop?",
    options: [
      "SQL injection on login APIs",
      "Clickjacking inside third-party iframes",
      "HTML injection of `<base href=\"https://evil.com/\">` hijacking subsequent relative `<script src>` or `<form action>` URLs",
      "DNS rebinding"
    ],
    correctIndex: 2,
    explanation: "Without `base-uri` protection, an injected `<base>` tag redirects all relative script/form URLs on the page to an attacker's domain."
  },
  {
    id: "frontend-hard-mcq-055",
    number: 55,
    refQuestionId: "frontend-hard-097",
    topic: "Design Systems & A11y at Scale",
    question: "In a three-tier Design Token architecture, what role does the middle 'Semantic' tier (e.g. `--bg-surface-danger`) play?",
    options: [
      "It hardcodes raw hex values directly inside button CSS",
      "It replaces ARIA roles in HTML",
      "It compiles JavaScript into CSS",
      "It maps functional UI intent to primitive palette tokens so Light/Dark modes and multi-brand themes swap cleanly without editing components"
    ],
    correctIndex: 3,
    explanation: "Semantic tokens bridge raw palette primitives and component tokens, enabling clean theme and brand switching."
  },
  {
    id: "frontend-hard-mcq-056",
    number: 56,
    refQuestionId: "frontend-hard-098",
    topic: "Design Systems & A11y at Scale",
    question: "How do SSR apps eliminate a Flash of Incorrect Theme (e.g. white flash before dark mode renders) when theme preference is in `localStorage`?",
    options: [
      "Execute a tiny synchronous inline `<script>` in `<head>` that sets `data-theme` on `<html>` before `<body>` paints (or read theme from a cookie during SSR)",
      "Switch themes inside `useEffect` after hydration",
      "Wait until `window.load` to apply CSS custom properties",
      "Store CSS variables inside IndexedDB"
    ],
    correctIndex: 0,
    explanation: "Setting `data-theme` synchronously in `<head>` (or server-side via cookie) prevents painting the wrong theme before hydration."
  },
  {
    id: "frontend-hard-mcq-057",
    number: 57,
    refQuestionId: "frontend-hard-099",
    topic: "Design Systems & A11y at Scale",
    question: "Why do design system teams build on Headless UI primitives (like Radix UI or React Aria)?",
    options: [
      "Headless primitives include opinionated brand colors and shadows",
      "Headless primitives encapsulate complex ARIA state, focus management, and keyboard behavior while leaving styling 100% open to the design system",
      "Headless primitives bypass the DOM completely",
      "Headless primitives automatically generate Figma mockups"
    ],
    correctIndex: 1,
    explanation: "Headless libraries solve subtle accessibility and keyboard edge cases without locking you into a fixed CSS framework."
  },
  {
    id: "frontend-hard-mcq-058",
    number: 58,
    refQuestionId: "frontend-hard-100",
    topic: "Design Systems & A11y at Scale",
    question: "In the following CSS, which color wins on `<h2 class=\"title text-red\">` inside `<div class=\"card\">`?",
    code: `@layer reset, base, components, utilities;

@layer components {
  .card .title { color: slategray; }
}
@layer utilities {
  .text-red { color: crimson; }
}`,
    language: "css",
    options: [
      "`slategray`, because `.card .title` has higher specificity `(0, 2, 0)`",
      "Browser default black",
      "`crimson`, because the `utilities` `@layer` has higher cascade priority than the `components` `@layer` regardless of specificity",
      "Throws a CSS parse error"
    ],
    correctIndex: 2,
    explanation: "Cascade `@layer` order takes precedence over selector specificity inside different layers, eliminating `!important` hacks."
  },
  {
    id: "frontend-hard-mcq-059",
    number: 59,
    refQuestionId: "frontend-hard-101",
    topic: "Design Systems & A11y at Scale",
    question: "How can a host page theme an element nested inside a Web Component's Shadow DOM without breaking encapsulation?",
    options: [
      "Host page class selectors automatically match inside Shadow DOM",
      "By calling `document.write()`",
      "By disabling Shadow DOM with `mode: 'closed'`",
      "Via CSS Custom Properties (which pierce Shadow DOM) and explicitly exposed `::part()` selectors"
    ],
    correctIndex: 3,
    explanation: "CSS variables inherit across shadow boundaries naturally, and `part=\"...\"` exposes curated internal nodes to host `::part()` styling."
  },
  {
    id: "frontend-hard-mcq-060",
    number: 60,
    refQuestionId: "frontend-hard-102",
    topic: "Design Systems & A11y at Scale",
    question: "Why do searchable ARIA comboboxes prefer `aria-activedescendant` over roving `tabindex` while arrowing through suggestions?",
    options: [
      "DOM focus stays on the `<input>` so the user can keep typing while `aria-activedescendant` tells screen readers which option is highlighted",
      "`aria-activedescendant` disables `Tab` navigation globally",
      "Roving `tabindex` does not work on `<button>`",
      "`aria-activedescendant` automatically submits forms"
    ],
    correctIndex: 0,
    explanation: "Keeping focus on the text input while announcing highlighted listbox options via `aria-activedescendant` allows seamless typing + arrowing."
  },
  {
    id: "frontend-hard-mcq-061",
    number: 61,
    refQuestionId: "frontend-hard-103",
    topic: "Design Systems & A11y at Scale",
    question: "Why do buttons or cards styled ONLY with `box-shadow` and `background-color` (and no `border`) break in `@media (forced-colors: active)`?",
    options: [
      "Forced colors mode deletes `font-size` rules",
      "Forced colors mode strips `box-shadow` and overrides `background-color` with `Canvas`, making boundaries invisible unless a `border` (even `transparent`) is defined",
      "Forced colors mode disables CSS Grid",
      "`box-shadow` throws a layout thrashing warning"
    ],
    correctIndex: 1,
    explanation: "A `border: 1px solid transparent` preserves clean borders in normal mode while becoming visible automatically in Forced Colors mode."
  },
  {
    id: "frontend-hard-mcq-062",
    number: 62,
    refQuestionId: "frontend-hard-008",
    topic: "Rendering Architectures",
    question: "How do `Surrogate-Key` / `Cache-Tag` headers allow e-commerce SSR pages to stay CDN-cached yet update seconds after a price change?",
    options: [
      "They disable CDN caching completely",
      "They poll the origin server from the user's browser every second",
      "The origin tags HTML responses (e.g. `product-42`), and CMS/price-update webhooks purge only that tag across edge PoPs in milliseconds",
      "They store prices in `sessionStorage`"
    ],
    correctIndex: 2,
    explanation: "Tag-based edge purging invalidates only affected routes instantaneously while keeping the rest of the catalog edge-cached."
  },
  {
    id: "frontend-hard-mcq-063",
    number: 63,
    refQuestionId: "frontend-hard-010",
    topic: "Rendering Architectures",
    question: "Which browser event fires when the user clicks the Back or Forward button between two `history.pushState()` SPA entries?",
    options: [
      "`pushstate`",
      "`DOMContentLoaded`",
      "`hashchange` exclusively",
      "`popstate`"
    ],
    correctIndex: 3,
    explanation: "SPA routers listen to `window`'s `popstate` event to render the route corresponding to browser history navigation."
  },
  {
    id: "frontend-hard-mcq-064",
    number: 64,
    refQuestionId: "frontend-hard-015",
    topic: "Rendering Architectures",
    question: "What does Partial Prerendering (PPR) / App Shell + Streaming combine?",
    options: [
      "Static CDN-cached HTML shell delivery (instant TTFB) paired with dynamic Suspense streaming for personalized per-user holes over the same response",
      "Running SQL queries inside Service Workers",
      "Sending only JSON with zero HTML",
      "Compiling React into SVG paths"
    ],
    correctIndex: 0,
    explanation: "PPR serves the static frame instantaneously from edge cache while streaming dynamic personalized sections."
  },
  {
    id: "frontend-hard-mcq-065",
    number: 65,
    refQuestionId: "frontend-hard-016",
    topic: "Rendering Architectures",
    question: "How do nested client-side `useEffect` data fetches create a network waterfall in an SSR application?",
    options: [
      "They execute in parallel before HTML arrives",
      "HTML renders -> JS downloads/hydrates -> parent fetches API 1 -> child mounts and fetches API 2 sequentially instead of fetching in parallel on the server/router",
      "They block CSSOM construction",
      "They cache all responses in `Cache-Control: immutable`"
    ],
    correctIndex: 1,
    explanation: "Deferring data fetching until child components mount after hydration creates multi-round-trip serial waterfalls."
  },
  {
    id: "frontend-hard-mcq-066",
    number: 66,
    refQuestionId: "frontend-hard-023",
    topic: "Micro-Frontends & Modularity",
    question: "How should URL routing be split in a shell + micro-frontend setup?",
    options: [
      "Every MFE listens to `popstate` and rewrites every route globally",
      "MFEs cannot use client-side routing",
      "The App Shell owns top-level prefixes (`/billing/*`), while each MFE owns its internal nested sub-routes using a configured basename",
      "All routes must use URL hash `#` fragments"
    ],
    correctIndex: 2,
    explanation: "Prefix ownership lets teams add internal routes independently without touching the App Shell repository."
  },
  {
    id: "frontend-hard-mcq-067",
    number: 67,
    refQuestionId: "frontend-hard-024",
    topic: "Micro-Frontends & Modularity",
    question: "Why wrap a Vue or Svelte micro-frontend inside a Custom Element (`<orders-widget>`) when embedding it into a React shell?",
    options: [
      "Custom Elements automatically share React Context",
      "Custom Elements eliminate the need for JavaScript",
      "Custom Elements compress bundles with Brotli",
      "Custom Elements expose standard browser mount/unmount lifecycle callbacks (`connectedCallback`/`disconnectedCallback`) and optional Shadow DOM isolation"
    ],
    correctIndex: 3,
    explanation: "Web Components provide a framework-agnostic DOM mounting boundary."
  },
  {
    id: "frontend-hard-mcq-068",
    number: 68,
    refQuestionId: "frontend-hard-026",
    topic: "Micro-Frontends & Modularity",
    question: "What protects the overall page if a single remote Micro-Frontend CDN fails to load or throws at runtime?",
    options: [
      "Wrapping each remote mount boundary in an Error Boundary + load timeout with a localized degraded fallback UI",
      "Reloading the whole page in an infinite loop",
      "Serving `remoteEntry.js` with `no-cors`",
      "Merging all remotes into one synchronous script"
    ],
    correctIndex: 0,
    explanation: "Fault isolation ensures a failure in a secondary widget degrades gracefully rather than blanking the entire application."
  },
  {
    id: "frontend-hard-mcq-069",
    number: 69,
    refQuestionId: "frontend-hard-029",
    topic: "Micro-Frontends & Modularity",
    question: "How should authentication be shared cleanly across Micro-Frontends on `app.example.com` and `billing.example.com`?",
    options: [
      "Copy the JWT into `window.name`",
      "Centralize auth in the Shell/BFF using an `HttpOnly; Secure; SameSite=Lax; Domain=.example.com` cookie or a host-provided token getter",
      "Each MFE implements its own separate OAuth redirect login loop",
      "Pass the user's password in query parameters"
    ],
    correctIndex: 1,
    explanation: "Centralized shell/BFF session management avoids fragmented auth flows and duplicate login redirects across MFEs."
  },
  {
    id: "frontend-hard-mcq-070",
    number: 70,
    refQuestionId: "frontend-hard-035",
    topic: "Service Workers & Offline-First",
    question: "How does the Background Sync API ensure a user's offline form submission still reaches the server if they close the browser tab immediately?",
    options: [
      "It keeps a WebSocket open inside `sessionStorage`",
      "It forces the user to keep the tab open",
      "The payload is stored in IndexedDB and a `sync` tag wakes up the Service Worker to flush the outbox once connectivity returns",
      "It writes the submission into DNS TXT records"
    ],
    correctIndex: 2,
    explanation: "Background Sync delegates retry execution to the browser's Service Worker even after the page tab is closed."
  },
  {
    id: "frontend-hard-mcq-071",
    number: 71,
    refQuestionId: "frontend-hard-038",
    topic: "Service Workers & Offline-First",
    question: "Which API lets an app broadcast a `'LOGOUT'` signal across all open tabs AND Service Workers on the same origin without touching disk storage?",
    options: [
      "`sessionStorage`",
      "`window.postMessage` with `'*'`",
      "`navigator.sendBeacon`",
      "`BroadcastChannel`"
    ],
    correctIndex: 3,
    explanation: "`BroadcastChannel` offers fast in-memory pub/sub across windows, iframes, and workers of the same origin."
  },
  {
    id: "frontend-hard-mcq-072",
    number: 72,
    refQuestionId: "frontend-hard-040",
    topic: "Service Workers & Offline-First",
    question: "What does `await navigator.storage.persist()` request from the browser?",
    options: [
      "Permission to protect origin IndexedDB/Cache Storage from automatic best-effort LRU eviction under low disk space",
      "Unlimited RAM for Web Workers",
      "Permanent `HttpOnly` cookie lifetimes",
      "Bypassing CORS on third-party origins"
    ],
    correctIndex: 0,
    explanation: "Persistent storage protects critical offline-first user data from silent browser storage eviction."
  },
  {
    id: "frontend-hard-mcq-073",
    number: 73,
    refQuestionId: "frontend-hard-042",
    topic: "Service Workers & Offline-First",
    question: "Why do collaborative offline-first editors (like Figma or local-first note apps) favor CRDTs over naive client-timestamp Last-Write-Wins (LWW)?",
    options: [
      "CRDTs require less memory than plain strings",
      "LWW silently overwrites concurrent edits and breaks under client clock skew, whereas CRDTs merge concurrent edits deterministically without data loss",
      "CRDTs disable IndexedDB",
      "LWW cannot store integers"
    ],
    correctIndex: 1,
    explanation: "CRDTs guarantee strong eventual consistency across offline peers regardless of message arrival order or skewed clocks."
  },
  {
    id: "frontend-hard-mcq-074",
    number: 74,
    refQuestionId: "frontend-hard-044",
    topic: "Service Workers & Offline-First",
    question: "What startup bottleneck does Service Worker Navigation Preload (`registration.navigationPreload.enable()`) eliminate?",
    options: [
      "CSSOM parsing time",
      "Image decoding time",
      "Waiting for the sleeping Service Worker process to boot before the browser starts fetching the HTML document from the network",
      "TLS certificate verification"
    ],
    correctIndex: 2,
    explanation: "Navigation Preload starts the HTML network fetch in parallel with Service Worker startup."
  },
  {
    id: "frontend-hard-mcq-075",
    number: 75,
    refQuestionId: "frontend-hard-046",
    topic: "Real-Time & Multithreading",
    question: "Why do production WebSocket clients send periodic application-level ping/pong heartbeats even though TCP is a connected protocol?",
    options: [
      "To boost bandwidth speed",
      "Because browsers close WebSockets every 5 seconds by default",
      "To compress JSON frames automatically",
      "To detect silent 'half-open' dropped connections (e.g. Wi-Fi switch or NAT timeout) and monitor `bufferedAmount` health"
    ],
    correctIndex: 3,
    explanation: "NAT/cellular switches can silently drop a TCP route without sending FIN/RST; application heartbeats detect dead sockets promptly."
  },
  {
    id: "frontend-hard-mcq-076",
    number: 76,
    refQuestionId: "frontend-hard-050",
    topic: "Real-Time & Multithreading",
    question: "When does moving a function to a Dedicated Web Worker make performance WORSE?",
    options: [
      "When the task takes 0.5ms to compute, yet requires structured-cloning a huge un-transferred object across threads every frame",
      "When parsing a 20 MB CSV file",
      "When running SHA-256 hashing over large blobs",
      "When indexing 50,000 search documents"
    ],
    correctIndex: 0,
    explanation: "Structured clone serialization overhead can outweigh tiny computations; batch work or use Transferables."
  },
  {
    id: "frontend-hard-mcq-077",
    number: 77,
    refQuestionId: "frontend-hard-053",
    topic: "Real-Time & Multithreading",
    question: "Why must workers use `Atomics` operations when mutating a `SharedArrayBuffer` concurrently?",
    options: [
      "`SharedArrayBuffer` is read-only without `Atomics`",
      "Concurrent non-atomic read-modify-write sequences cause race conditions and CPU memory reordering bugs",
      "`Atomics` encrypts shared memory",
      "`Atomics` bypasses COOP/COEP headers"
    ],
    correctIndex: 1,
    explanation: "`Atomics.add`, `compareExchange`, `wait`, and `notify` enforce indivisible operations and memory synchronization across threads."
  },
  {
    id: "frontend-hard-mcq-078",
    number: 78,
    refQuestionId: "frontend-hard-055",
    topic: "Real-Time & Multithreading",
    question: "Which priority in `scheduler.postTask()` should be assigned to analytics batching or search index warming?",
    options: [
      "`user-blocking`",
      "`realtime`",
      "`background`",
      "`critical`"
    ],
    correctIndex: 2,
    explanation: "`scheduler.postTask` supports `user-blocking`, `user-visible`, and `background`; low-urgency work belongs in `background`."
  },
  {
    id: "frontend-hard-mcq-079",
    number: 79,
    refQuestionId: "frontend-hard-057",
    topic: "Real-Time & Multithreading",
    question: "Why did `AudioWorklet` replace the older `ScriptProcessorNode` for custom Web Audio DSP?",
    options: [
      "`ScriptProcessorNode` only supported MP3 files",
      "`AudioWorklet` runs inside CSS animations",
      "`ScriptProcessorNode` bypassed speaker volume controls",
      "`ScriptProcessorNode` ran audio callbacks on the busy main UI thread, causing audio glitches whenever layout or JS stalled"
    ],
    correctIndex: 3,
    explanation: "`AudioWorklet` executes audio synthesis/DSP in a dedicated real-time audio rendering thread."
  },
  {
    id: "frontend-hard-mcq-080",
    number: 80,
    refQuestionId: "frontend-hard-058",
    topic: "Real-Time & Multithreading",
    question: "Which pattern maximizes performance when integrating WebAssembly (WASM) into a web app?",
    options: [
      "Use `WebAssembly.instantiateStreaming()`, batch work to minimize tiny JS-WASM boundary calls, and run heavy WASM in a Web Worker",
      "Call a WASM function once per character in a 10 MB string on the main thread",
      "Base64-encode the `.wasm` binary inside `localStorage`",
      "Disable typed array linear memory"
    ],
    correctIndex: 0,
    explanation: "Streaming compilation + batched linear memory access inside Web Workers avoids boundary overhead and main-thread jank."
  },
  {
    id: "frontend-hard-mcq-081",
    number: 81,
    refQuestionId: "frontend-hard-063",
    topic: "High-Frequency UI & Virtualization",
    question: "Which ARIA attributes tell screen readers the true total item count and position inside a virtualized list that only mounts 20 DOM rows out of 5,000?",
    options: [
      "`aria-hidden` and `aria-disabled`",
      "`aria-setsize=\"5000\"` and `aria-posinset` (or `aria-rowcount` / `aria-rowindex` on tables)",
      "`aria-live=\"assertive\"` and `aria-busy`",
      "`aria-controls` and `aria-owns`"
    ],
    correctIndex: 1,
    explanation: "Without `aria-setsize`/`aria-posinset` (or `aria-rowcount`/`aria-rowindex`), screen readers mistakenly announce '1 of 20' instead of '1 of 5,000'."
  },
  {
    id: "frontend-hard-mcq-082",
    number: 82,
    refQuestionId: "frontend-hard-064",
    topic: "High-Frequency UI & Virtualization",
    question: "When rendering an interactive node graph with 25,000 pan/zoom nodes in `<canvas>` or WebGL, how do you support hover/click hit-testing and accessibility?",
    options: [
      "Attach 25,000 DOM `click` listeners to the `<canvas>`",
      "Loop through all 25,000 nodes linearly on every `mousemove`",
      "Use a spatial index (quadtree / R-tree) or offscreen color-picking buffer for fast hit-testing, plus a semantic hidden DOM mirror for keyboard/screen readers",
      "Convert `<canvas>` into an animated GIF"
    ],
    correctIndex: 2,
    explanation: "Spatial trees keep hit-testing O(log N) on canvas/WebGL scenes, while a synchronized ARIA/DOM layer restores keyboard and assistive access."
  },
  {
    id: "frontend-hard-mcq-083",
    number: 83,
    refQuestionId: "frontend-hard-068",
    topic: "High-Frequency UI & Virtualization",
    question: "How do 60/120fps WebGL or Canvas games eliminate micro-stutters caused by JavaScript Garbage Collection?",
    options: [
      "Create new arrays and closures on every `requestAnimationFrame` callback",
      "Call `window.gc()` every frame",
      "Store frame coordinates in `sessionStorage`",
      "Reuse pre-allocated `Float32Array` buffers and object pools instead of allocating short-lived heap objects inside the hot loop"
    ],
    correctIndex: 3,
    explanation: "Minimizing per-frame allocations in hot loops prevents GC stop-the-world pauses from blowing past the 8.33ms/16.67ms frame budget."
  },
  {
    id: "frontend-hard-mcq-084",
    number: 84,
    refQuestionId: "frontend-hard-071",
    topic: "High-Frequency UI & Virtualization",
    question: "When building a custom virtualized list that recycles DOM nodes and updates `scrollTop` manually, what should you set on the scroll container to prevent double-jump compensation?",
    options: [
      "`overflow-anchor: none`",
      "`overflow: hidden`",
      "`position: fixed`",
      "`will-change: scroll-position`"
    ],
    correctIndex: 0,
    explanation: "Disabling native scroll anchoring (`overflow-anchor: none`) avoids browser automatic scroll adjustments fighting manual virtualizer offsets."
  },
  {
    id: "frontend-hard-mcq-085",
    number: 85,
    refQuestionId: "frontend-hard-073",
    topic: "High-Frequency UI & Virtualization",
    question: "How do collaborative design tools render remote cursors smoothly at 60/120fps when WebSocket updates arrive only 15 times per second?",
    options: [
      "Increase WebSocket polling to 500 messages/second per user",
      "Interpolate (`lerp`) between the previous and target cursor coordinates inside `requestAnimationFrame` using `transform: translate3d(...)`",
      "Animate CSS `left` and `top` properties",
      "Reload the canvas on every message"
    ],
    correctIndex: 1,
    explanation: "Client-side frame interpolation turns sparse network updates into smooth 60/120Hz motion on the GPU compositor."
  },
  {
    id: "frontend-hard-mcq-086",
    number: 86,
    refQuestionId: "frontend-hard-075",
    topic: "Memory Profiling & Diagnostics",
    question: "Which scenario creates a 'Detached DOM tree' memory leak in a Single-Page App?",
    options: [
      "Removing an element via `el.remove()` when no JS variable or listener references it",
      "Using `DocumentFragment` during creation",
      "Removing a large subtree from the document while a global cache, closure, or forgotten listener still holds a reference to one of its child nodes",
      "Setting `display: none` on a `<div>`"
    ],
    correctIndex: 2,
    explanation: "Any JS reference pointing to a removed DOM node pins that node—and via `parentNode`/`childNodes` links, its entire detached tree—in memory."
  },
  {
    id: "frontend-hard-mcq-087",
    number: 87,
    refQuestionId: "frontend-hard-080",
    topic: "Memory Profiling & Diagnostics",
    question: "In Chrome DevTools Performance traces, what do red warning triangles on purple 'Layout' bars indicate?",
    options: [
      "Network CORS errors",
      "Service Worker cache misses",
      "Memory quota exceeded",
      "Forced synchronous layouts (Layout Thrashing) triggered by reading geometric properties after mutating styles"
    ],
    correctIndex: 3,
    explanation: "DevTools flags forced reflows with red triangles on purple Layout bars and links directly to the offending JS line."
  },
  {
    id: "frontend-hard-mcq-088",
    number: 88,
    refQuestionId: "frontend-hard-082",
    topic: "Memory Profiling & Diagnostics",
    question: "In a framework profiler flamegraph, you observe 120 tiny 0.3ms re-renders firing across the whole tree on a single keystroke. What is the root cause and fix?",
    options: [
      "State placement / coarse context churn; move state closer to leaves, split contexts, or use granular selectors",
      "An expensive O(N^2) sort inside one leaf component; move it to a Web Worker",
      "Slow DNS resolution",
      "Missing `alt` attributes"
    ],
    correctIndex: 0,
    explanation: "High-frequency shallow commits signal overly broad state subscriptions or monolithic Context providers."
  },
  {
    id: "frontend-hard-mcq-089",
    number: 89,
    refQuestionId: "frontend-hard-083",
    topic: "Memory Profiling & Diagnostics",
    question: "In the DevTools Network Timing waterfall, what does a long green 'Waiting for server response (TTFB)' bar signify?",
    options: [
      "The browser spent too long parsing JavaScript",
      "Time elapsed between sending the HTTP request and receiving the first byte back from the server/CDN",
      "Time spent waiting for DNS resolution",
      "Time spent decoding a PNG image"
    ],
    correctIndex: 1,
    explanation: "TTFB reflects network latency plus backend/CDN processing time before the first response byte arrives."
  },
  {
    id: "frontend-hard-mcq-090",
    number: 90,
    refQuestionId: "frontend-hard-084",
    topic: "Memory Profiling & Diagnostics",
    question: "Which mistake causes a classic steadily climbing RSS memory leak on a Node.js SSR server?",
    options: [
      "Creating a new `QueryClient` inside each request handler",
      "Streaming HTML with `renderToPipeableStream`",
      "Attaching `process.on(...)` listeners inside request handlers or pushing keys into an unbounded module-level `Map`",
      "Using `async`/`await`"
    ],
    correctIndex: 2,
    explanation: "Per-request global listeners and unbounded module-level caches leak memory across requests until the Node process OOM-crashes."
  },
  {
    id: "frontend-hard-mcq-091",
    number: 91,
    refQuestionId: "frontend-hard-086",
    topic: "Memory Profiling & Diagnostics",
    question: "How does a frontend circuit breaker protect core user flows when a non-critical recommendations API starts timing out?",
    options: [
      "It retries the failing API 50 times synchronously on the main thread",
      "It redirects the user to a 500 error page",
      "It disables all CSS animations",
      "After consecutive failures, it trips open temporarily to serve fallback/empty UI immediately without hammering the degraded service"
    ],
    correctIndex: 3,
    explanation: "Circuit breakers fail fast during third-party outages so degraded side-widgets don't degrade app responsiveness or block checkout."
  },
  {
    id: "frontend-hard-mcq-092",
    number: 92,
    refQuestionId: "frontend-hard-088",
    topic: "Advanced Security & Isolation",
    question: "Why roll out `Content-Security-Policy-Report-Only` before enforcing a strict CSP?",
    options: [
      "It collects real-world violation reports (`report-to`) without blocking legitimate payment/analytics scripts while you tune the policy",
      "It encrypts inline scripts automatically",
      "Browsers refuse to run `Content-Security-Policy` unless `Report-Only` ran first",
      "It replaces HTTPS certificates"
    ],
    correctIndex: 0,
    explanation: "`Report-Only` lets teams catch and fix missing nonces or legitimate integrations safely before turning on enforcement."
  },
  {
    id: "frontend-hard-mcq-093",
    number: 93,
    refQuestionId: "frontend-hard-092",
    topic: "Advanced Security & Isolation",
    question: "What does `Permissions-Policy: camera=(), microphone=(), geolocation=(self)` enforce?",
    options: [
      "Encrypts WebRTC video streams",
      "Disables camera and microphone across the page and iframes, and restricts geolocation strictly to same-origin (`self`)",
      "Grants camera access without prompting the user",
      "Blocks `localStorage` in third-party iframes"
    ],
    correctIndex: 1,
    explanation: "`Permissions-Policy` locks down sensitive browser/hardware APIs for both the document and embedded third-party frames."
  },
  {
    id: "frontend-hard-mcq-094",
    number: 94,
    refQuestionId: "frontend-hard-095",
    topic: "Advanced Security & Isolation",
    question: "Which header prevents external sites from embedding your private image or JSON endpoints cross-origin (helping mitigate XS-Leaks)?",
    options: [
      "`Access-Control-Allow-Origin: *`",
      "`X-Powered-By: Express`",
      "`Cross-Origin-Resource-Policy: same-origin`",
      "`Content-Disposition: inline`"
    ],
    correctIndex: 2,
    explanation: "`CORP: same-origin` instructs browsers to block cross-origin no-cors loads of your resources in `<img>`, `<script>`, or `<iframe>`."
  },
  {
    id: "frontend-hard-mcq-095",
    number: 95,
    refQuestionId: "frontend-hard-104",
    topic: "Design Systems & A11y at Scale",
    question: "How do mature design systems make breaking prop renames painless across 40 consuming product repositories?",
    options: [
      "Delete the old prop silently in a patch release",
      "Force every team to rewrite components manually without notice",
      "Disable SemVer and publish every change as `1.0.0`",
      "Deprecate additively with dev-only warnings first, then ship automated `jscodeshift` AST codemods alongside a SemVer major release"
    ],
    correctIndex: 3,
    explanation: "Additive deprecation windows + automated AST codemods drastically reduce upgrade friction across large orgs."
  },
  {
    id: "frontend-hard-mcq-096",
    number: 96,
    refQuestionId: "frontend-hard-105",
    topic: "Design Systems & A11y at Scale",
    question: "How can a UI package enforce that consuming apps only import public entrypoints and never reach into internal `src/utils/secret.js` files?",
    options: [
      "Define an explicit `\"exports\"` map in `package.json` combined with ESLint `no-restricted-imports` rules",
      "Put internal files in `.gitignore`",
      "Rename `.js` files to `.txt`",
      "Disable tree shaking"
    ],
    correctIndex: 0,
    explanation: "Node/bundler `\"exports\"` maps encapsulate private internals at resolution time, reinforced by ESLint boundary rules."
  },
  {
    id: "frontend-hard-mcq-097",
    number: 97,
    refQuestionId: "frontend-hard-004",
    topic: "Rendering Architectures",
    question: "Which combination best eliminates SSR's main-thread hydration 'uncanny valley'?",
    options: [
      "Shipping larger unsplit JS bundles with `async`",
      "React Server Components + route/component code splitting + Selective Hydration (or Resumability/Islands)",
      "Moving all CSS into `useEffect`",
      "Disabling `<Suspense>` boundaries"
    ],
    correctIndex: 1,
    explanation: "Reducing client JS via RSC/Islands and hydrating incrementally via Suspense boundaries keeps main-thread startup responsive."
  },
  {
    id: "frontend-hard-mcq-098",
    number: 98,
    refQuestionId: "frontend-hard-013",
    topic: "Rendering Architectures",
    question: "What makes a checkout or search form 'progressively enhanced'?",
    options: [
      "It renders a blank white screen until WebAssembly finishes loading",
      "It disables native `<form>` submission completely",
      "Standard HTML `<a href>` and `<form action method=\"POST\">` work server-side without JS, while hydrated JS upgrades interactions to client transitions and optimistic UI",
      "It stores all form fields in `window.name`"
    ],
    correctIndex: 2,
    explanation: "Progressive enhancement builds a working HTML/HTTP baseline first and layers richer JS enhancements on top."
  },
  {
    id: "frontend-hard-mcq-099",
    number: 99,
    refQuestionId: "frontend-hard-041",
    topic: "Service Workers & Offline-First",
    question: "Which mechanism delivers a Web Push notification to a user when zero browser tabs for your web app are open?",
    options: [
      "A `setInterval` inside `localStorage`",
      "An open `WebSocket` inside the closed tab",
      "A CSS `@keyframes` timer",
      "The backend sends a VAPID-signed message to the browser vendor's Push Service, which wakes the registered Service Worker's `push` event"
    ],
    correctIndex: 3,
    explanation: "Browser Push Services maintain the persistent OS/device connection and wake the origin's Service Worker on demand."
  },
  {
    id: "frontend-hard-mcq-100",
    number: 100,
    refQuestionId: "frontend-hard-059",
    topic: "Real-Time & Multithreading",
    question: "Why must a `SharedWorker` track connected `MessagePort`s with disconnect notifications or heartbeats?",
    options: [
      "Because tabs can close or crash without explicit cleanup, and tracking live ports lets the `SharedWorker` close shared WebSockets when zero tabs remain",
      "Because `SharedWorker` deletes `IndexedDB` if more than 2 ports connect",
      "Because `MessagePort` only transmits CSS strings",
      "Because `SharedWorker` runs inside the GPU process"
    ],
    correctIndex: 0,
    explanation: "Explicit `pagehide` disconnect messages plus heartbeat pruning prevent resource leaks from crashed or closed tabs in a `SharedWorker`."
  }
];

