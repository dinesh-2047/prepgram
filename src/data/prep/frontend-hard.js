export const QUESTIONS = [
  {
    id: "frontend-hard-001",
    number: 1,
    topic: "Rendering Architectures",
    question: "Compare CSR, SSR, SSG, and ISR across TTFB, FCP, hydration cost, personalization, and infrastructure complexity.",
    answer: "CSR ships an empty HTML shell and builds DOM in JS (fast TTFB via CDN, slow FCP/SEO, zero server compute). SSG pre-renders HTML at build time (instant TTFB/FCP, great SEO, poor for per-user personalization or huge dynamic catalogs). SSR renders HTML per request (fresh personalized data and good FCP, higher TTFB and origin server load). ISR caches statically rendered pages at the edge and regenerates stale pages asynchronously in the background after a `revalidate` interval.",
    keyTakeaway: "Choose SSG/ISR for cacheable public content, SSR/Streaming for dynamic personalized pages, and CSR for authenticated app workspaces."
  },
  {
    id: "frontend-hard-002",
    number: 2,
    topic: "Rendering Architectures",
    question: "How does Streaming SSR with out-of-order Suspense boundaries work over HTTP?",
    answer: "Instead of waiting for the slowest database query before sending byte 1, Streaming SSR immediately flushes the HTML shell and fast above-the-fold sections using HTTP chunked transfer encoding, emitting lightweight fallback placeholders inside `<template>` slots. As slower async data resolves on the server, it streams `<div hidden>` fragments plus a tiny inline `<script>` that swaps the placeholder in place—without waiting for the main framework bundle.",
    code: `import { renderToPipeableStream } from "react-dom/server";

const { pipe } = renderToPipeableStream(<App />, {
  bootstrapScripts: ["/assets/client.js"],
  onShellReady() {
    res.setHeader("Content-Type", "text/html");
    pipe(res); // Flush shell immediately before slow Suspense queries finish
  }
});`,
    language: "javascript",
    keyTakeaway: "Streaming SSR overlaps server data fetching with browser parsing/asset downloading, slashing TTFB and FCP."
  },
  {
    id: "frontend-hard-003",
    number: 3,
    topic: "Rendering Architectures",
    question: "How do React Server Components (RSC) fundamentally differ from traditional SSR?",
    answer: "Traditional SSR still ships the entire component JavaScript bundle to the browser to hydrate the page. React Server Components execute exclusively on the server, never ship their component code or server-only dependencies (like Markdown parsers or DB clients) to the browser, and stream a serialized virtual tree payload directly—leaving only `'use client'` leaf components in the JS bundle.",
    code: `// Server Component (zero JS shipped to client)
import { db } from "@/server/db";
import { LikeButton } from "./LikeButton"; // 'use client' leaf

export default async function ArticlePage({ id }) {
  const article = await db.articles.findUnique({ where: { id } });
  return <article><h1>{article.title}</h1><LikeButton id={id} /></article>;
}`,
    language: "javascript",
    keyTakeaway: "Traditional SSR reduces time to first HTML; RSC eliminates server-only component JavaScript from the client bundle altogether."
  },
  {
    id: "frontend-hard-004",
    number: 4,
    topic: "Rendering Architectures",
    question: "What is the 'uncanny valley' of Hydration, and why does SSR sometimes hurt INP?",
    answer: "After SSR HTML paints, the page looks visually ready to the user, yet buttons do not respond until the client JS bundle downloads, parses, and executes hydration (attaching event listeners and reconciling component trees). If hydration runs as one giant synchronous Long Task on the main thread, clicks during that window suffer severe Input Delay (high INP).",
    keyTakeaway: "Monolithic hydration creates an interactive dead zone; mitigate it with code splitting, selective hydration, or RSC."
  },
  {
    id: "frontend-hard-005",
    number: 5,
    topic: "Rendering Architectures",
    question: "What causes Hydration Mismatch errors, and how do you fix them cleanly without breaking SSR?",
    answer: "Hydration mismatches occur when the DOM generated during server rendering differs from the first client render—caused by `Date.now()`, `Math.random()`, browser-only checks (`typeof window !== 'undefined'` altering JSX), timezone/locale differences, or invalid HTML nesting (like `<p>` inside `<p>` auto-corrected by the browser HTML parser). Fix by passing deterministic timestamps/locales from server props or deferring client-only UI via a `mounted` state after hydration.",
    code: `function LocalClock({ serverIso }) {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return <time dateTime={serverIso}>{hydrated ? new Date(serverIso).toLocaleTimeString() : "UTC"}</time>;
}`,
    language: "javascript",
    keyTakeaway: "Keep initial client render 100% deterministic with server HTML; defer browser-specific formatting until post-hydration."
  },
  {
    id: "frontend-hard-006",
    number: 6,
    topic: "Rendering Architectures",
    question: "Compare Selective Hydration, Partial Hydration (Islands), and Resumability (e.g. Qwik).",
    answer: "Selective Hydration (React 18+) prioritizes hydrating the specific `<Suspense>` subtree a user clicks on first and yields between boundaries. Islands Architecture (Astro) renders static HTML with zero JS except isolated interactive islands. Resumability avoids replay hydration entirely by serializing event listeners, state, and component boundaries into HTML attributes and lazy-loading tiny handler chunks on user interaction.",
    keyTakeaway: "All three eliminate monolithic JS startup: Selective prioritizes boundaries, Islands isolate JS, and Resumability skips replay."
  },
  {
    id: "frontend-hard-007",
    number: 7,
    topic: "Rendering Architectures",
    question: "What is the 'Edge SSR data locality trap', and when should SSR stay close to the origin database?",
    answer: "Running SSR on globally distributed Edge nodes yields ultra-low TTFB for static or edge-cached data, but if an Edge worker makes 5 sequential round-trips to a centralized database in `us-east-1`, cross-continental network latency multiplies and makes Edge SSR slower than Origin SSR hosted beside the database.",
    keyTakeaway: "Keep compute near your data: use Edge SSR only with read replicas, edge KV/caches, or single-round-trip APIs."
  },
  {
    id: "frontend-hard-008",
    number: 8,
    topic: "Rendering Architectures",
    question: "How do Surrogate Keys (Cache Tags) and `stale-while-revalidate` enable instant yet dynamic CDN-cached SSR?",
    answer: "CDNs tag cached SSR HTML responses with `Cache-Tag` / `Surrogate-Key` headers (e.g., `product-42 category-shoes`). Pages stay cached at the edge with `s-maxage` + `stale-while-revalidate` for millisecond TTFB, and whenever inventory or pricing changes in the CMS/DB, a webhook purges only the matching surrogate key in milliseconds.",
    code: `Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400
Surrogate-Key: product-42 home-feed`,
    language: "bash",
    keyTakeaway: "Cache-Tag / Surrogate-Key invalidation combines static CDN speeds with targeted instant freshness."
  },
  {
    id: "frontend-hard-009",
    number: 9,
    topic: "Rendering Architectures",
    question: "What is Version Skew during deployments, and how do platforms implement Skew Protection?",
    answer: "Version skew happens when a user's open browser tab holds an older `index.html` referencing `chunk-v1.js`, while a new deployment replaces the server with `v2` assets (deleting `chunk-v1.js`) or changes Server Action IDs. Mitigate by retaining previous hashed chunks on the CDN for several days, passing a deployment build ID header (`X-Deployment-Id`) to route/reject mismatched calls, and triggering a graceful hard navigation on chunk load failure.",
    keyTakeaway: "Retain old hashed chunks across deploys and detect build-ID mismatches to recover gracefully from version skew."
  },
  {
    id: "frontend-hard-010",
    number: 10,
    topic: "Rendering Architectures",
    question: "How does an SPA router work internally using the History API?",
    answer: "SPA routers intercept `<a>` clicks (`e.preventDefault()`), call `history.pushState(state, '', url)` to update the address bar without triggering a browser document request, match the path against a route table, prefetch/render the target view, and listen to `window.addEventListener('popstate')` for Back/Forward navigation while restoring scroll positions.",
    code: `function navigate(path) {
  history.pushState({ scrollY: 0 }, "", path);
  renderRoute(path);
}
window.addEventListener("popstate", () => {
  renderRoute(window.location.pathname);
});`,
    language: "javascript",
    keyTakeaway: "SPA routers pair `history.pushState`, `popstate` listeners, and manual scroll restoration."
  },
  {
    id: "frontend-hard-011",
    number: 11,
    topic: "Rendering Architectures",
    question: "How does the View Transitions API (`document.startViewTransition`) animate DOM and route changes?",
    answer: "Calling `document.startViewTransition(() => updateDOM())` instructs the browser to screenshot the old UI state, run your DOM mutation callback, capture the new state, and smoothly cross-fade or morph elements sharing matching CSS `view-transition-name` properties on the compositor—without complex manual FLIP geometry math.",
    code: `if (document.startViewTransition) {
  document.startViewTransition(() => {
    renderNewView();
  });
} else {
  renderNewView();
}`,
    language: "javascript",
    keyTakeaway: "`document.startViewTransition` provides compositor-driven before/after UI morphing with progressive fallback."
  },
  {
    id: "frontend-hard-012",
    number: 12,
    topic: "Rendering Architectures",
    question: "How do you prevent cross-request state leaks in a multi-tenant Node.js SSR server?",
    answer: "In the browser, module-level singletons (`let currentUser = null` or global Redux/Query stores) belong to one user. On a shared Node.js SSR server, concurrent requests share the same module scope! Always instantiate stores, `QueryClient`, and i18n instances per incoming HTTP request (or isolate via `AsyncLocalStorage`)—never in module-level globals.",
    code: `// Safe: create a fresh store instance per SSR request
export function handleRequest(req, res) {
  const store = createRequestStore({ user: req.user });
  const html = renderApp(store);
  res.send(html);
}`,
    language: "javascript",
    keyTakeaway: "Never hold mutable request/user state in module-level singletons on an SSR server; scope instances per request."
  },
  {
    id: "frontend-hard-013",
    number: 13,
    topic: "Rendering Architectures",
    question: "How can Progressive Enhancement make critical flows resilient even if JS bundles fail or delay?",
    answer: "Build core actions (navigation links `<a href>`, search `<form method=\"GET\">`, mutations `<form action=\"/api/checkout\" method=\"POST\">`) using standard HTML semantics backed by server routes first, then layer client-side JS interception (`fetch` + optimistic UI) on top when hydrated.",
    code: `<form action="/api/subscribe" method="POST" id="newsletter">
  <input type="email" name="email" required />
  <button type="submit">Subscribe</button>
</form>`,
    language: "html",
    keyTakeaway: "Progressive enhancement ensures core navigation and form submissions succeed even before hydration or on flaky networks."
  },
  {
    id: "frontend-hard-014",
    number: 14,
    topic: "Rendering Architectures",
    question: "Why does HTML streaming require careful placement of `<title>` and meta tags, and how do frameworks handle head hoisting?",
    answer: "Once the HTTP response starts streaming `<body>`, browsers have already parsed `<head>`. If a deeply nested component discovers SEO metadata late, traditional SSR had to buffer everything; modern frameworks either resolve critical `generateMetadata()` in parallel before flushing the shell or hoist `<title>`/`<meta>` tags and let browsers/crawlers reconcile them.",
    keyTakeaway: "Resolve critical SEO metadata before flushing the initial shell, or use framework metadata APIs that hoist head tags cleanly."
  },
  {
    id: "frontend-hard-015",
    number: 15,
    topic: "Rendering Architectures",
    question: "What is the 'App Shell + Edge Personalization' (or Partial Prerendering / PPR) architecture?",
    answer: "PPR / App Shell caching serves a static, CDN-cached HTML shell (header, navigation, layout skeleton) instantaneously at the edge in ~20ms, while streaming personalized dynamic holes (user avatar, cart count, recommendations) directly from origin compute over the same HTTP response.",
    keyTakeaway: "Partial Prerendering combines static-CDN TTFB for the shell with dynamic SSR streaming for personalized slots."
  },
  {
    id: "frontend-hard-016",
    number: 16,
    topic: "Rendering Architectures",
    question: "Why can overusing client-side `useEffect` data fetching inside an SSR app create network waterfalls?",
    answer: "If an SSR page renders a loading skeleton, ships JS, hydrates, runs `useEffect` to fetch user data, renders child A, which then runs its own `useEffect` to fetch permissions, users suffer a serial HTML -> JS -> API 1 -> API 2 waterfall. Fetch independent data in parallel on the server or preload at the router loader level before rendering.",
    keyTakeaway: "Eliminate client-side fetch waterfalls by hoisting parallel data requirements to server loaders or route handlers."
  },
  {
    id: "frontend-hard-017",
    number: 17,
    topic: "Micro-Frontends & Modularity",
    question: "When are Micro-Frontends justified, and when are they counterproductive over-engineering?",
    answer: "Micro-frontends solve an organizational scaling problem—allowing independent cross-functional product teams to own, test, and deploy separate vertical slices on independent release schedules. For a small team (<20–30 engineers) sharing one release cadence, MFEs add unnecessary runtime complexity, bundle duplication, and UX drift compared to a modular monorepo.",
    keyTakeaway: "Adopt micro-frontends for autonomous multi-team deployment independence, not merely for code splitting."
  },
  {
    id: "frontend-hard-018",
    number: 18,
    topic: "Micro-Frontends & Modularity",
    question: "Compare Build-time integration, Module Federation, Import Maps, and Server-side composition for Micro-Frontends.",
    answer: "Build-time integration publishes MFE packages to npm (simple runtime, zero duplication, but requires host rebuilds to deploy). Module Federation loads remote JS bundles dynamically at runtime and negotiates shared dependencies. Native Import Maps map bare specifiers to independent ESM URLs natively. Server-side composition stitches HTML fragments at the edge/proxy (best initial load/SEO, limited shared client state).",
    keyTakeaway: "Build-time couples deploys; Module Federation/Import Maps decouple runtime releases; edge composition optimizes initial HTML."
  },
  {
    id: "frontend-hard-019",
    number: 19,
    topic: "Micro-Frontends & Modularity",
    question: "How does Webpack / Rspack Module Federation work (`exposes`, `remotes`, `shared`, `singleton`)?",
    answer: "A remote MFE exposes components via `exposes` and generates a `remoteEntry.js` manifest. The host lists `remotes` to import those modules asynchronously at runtime. The `shared` map specifies libraries like `react` and `react-dom` with `singleton: true` and `requiredVersion` so only one runtime instance loads in memory, preventing Hooks/Context crashes.",
    code: `new ModuleFederationPlugin({
  name: "checkout",
  filename: "remoteEntry.js",
  exposes: { "./CartWidget": "./src/CartWidget" },
  shared: {
    react: { singleton: true, requiredVersion: "^19.0.0" },
    "react-dom": { singleton: true, requiredVersion: "^19.0.0" }
  }
});`,
    language: "javascript",
    keyTakeaway: "Configure frameworks like React as `singleton: true` in `shared` so host and remotes share one context/instance."
  },
  {
    id: "frontend-hard-020",
    number: 20,
    topic: "Micro-Frontends & Modularity",
    question: "Why is setting `eager: true` on shared dependencies in Module Federation usually discouraged unless necessary?",
    answer: "Module Federation normally loads shared libraries asynchronously so remotes can negotiate the highest compatible semver version before executing. Setting `eager: true` forces the host to bundle the shared library synchronously into its initial chunk, preventing asynchronous version negotiation and inflating initial bundle size (only needed if avoiding an async bootstrap boundary).",
    keyTakeaway: "Prefer an async `import('./bootstrap')` entry boundary over `eager: true` so Module Federation negotiates shared versions properly."
  },
  {
    id: "frontend-hard-021",
    number: 21,
    topic: "Micro-Frontends & Modularity",
    question: "How do you isolate CSS across independently deployed Micro-Frontends?",
    answer: "Without isolation, MFE A's global `.btn` or CSS reset overrides MFE B's layout. Mitigate via Shadow DOM encapsulation (strongest boundary, though portals/modals need extra care), build-time scoped CSS Modules / unique class prefixes per MFE (`checkout-btn`), or CSS Cascade Layers (`@layer host, mfe-checkout;`) paired with shared design tokens.",
    keyTakeaway: "Enforce style boundaries with unique CSS Module hashes/prefixes, `@layer`, or Shadow DOM, while sharing tokens via CSS custom properties."
  },
  {
    id: "frontend-hard-022",
    number: 22,
    topic: "Micro-Frontends & Modularity",
    question: "How should Micro-Frontends communicate without creating brittle coupling?",
    answer: "Avoid sharing a giant monolithic Redux store across independent MFE deployments. Instead, communicate via URL route/query parameters, browser `CustomEvent`s on `window` with versioned event schemas, or a tiny framework-agnostic Pub/Sub contract injected by the host shell.",
    code: `// MFE A emits versioned domain event
window.dispatchEvent(new CustomEvent("mfe:cart:item-added", {
  detail: { sku: "SKU-901", qty: 1 }
}));`,
    language: "javascript",
    keyTakeaway: "Communicate across MFE boundaries via narrow, versioned `CustomEvent` contracts or URL state—never shared internal stores."
  },
  {
    id: "frontend-hard-023",
    number: 23,
    topic: "Micro-Frontends & Modularity",
    question: "How should routing ownership be divided between the MFE App Shell and sub-apps?",
    answer: "The App Shell owns top-level route prefixes (`/orders/*` -> Orders MFE, `/billing/*` -> Billing MFE) and global chrome (header, auth guard). Each MFE mounts with a configured basename (`/orders`) and owns all nested sub-routes internally so adding `/orders/returns` requires zero changes to the App Shell.",
    keyTakeaway: "Shell owns top-level route prefixes; each MFE owns its internal sub-routing via a basename."
  },
  {
    id: "frontend-hard-024",
    number: 24,
    topic: "Micro-Frontends & Modularity",
    question: "What role do Web Components (`customElements.define`, Shadow DOM) play in framework-agnostic Micro-Frontends?",
    answer: "Wrapping an MFE inside a standard Custom Element (`<checkout-widget>`) gives every host framework a uniform DOM lifecycle (`connectedCallback`, `disconnectedCallback`, `attributeChangedCallback`) and optional Shadow DOM CSS isolation, letting a React shell embed a Vue or Svelte MFE cleanly.",
    code: `class CheckoutWidget extends HTMLElement {
  connectedCallback() {
    const shadow = this.attachShadow({ mode: "open" });
    shadow.innerHTML = "<style>:host { display: block; }</style><div id='root'></div>";
    mountCheckoutApp(shadow.getElementById("root"));
  }
}
customElements.define("checkout-widget", CheckoutWidget);`,
    language: "javascript",
    keyTakeaway: "Custom Elements provide a standard browser-native mount/unmount contract across heterogeneous frameworks."
  },
  {
    id: "frontend-hard-025",
    number: 25,
    topic: "Micro-Frontends & Modularity",
    question: "How do you prevent 'request waterfalls' when loading Module Federation remotes?",
    answer: "Loading the shell -> loading `remoteEntry.js` -> discovering shared dependencies -> loading remote chunks creates serial round-trips. Speed it up by preloading active route `remoteEntry.js` manifests in `<head>`, caching manifest URLs cleanly, and placing critical shell chrome outside remote bundles.",
    keyTakeaway: "Preload known `remoteEntry.js` manifests and avoid deep nested MFE-inside-MFE chains."
  },
  {
    id: "frontend-hard-026",
    number: 26,
    topic: "Micro-Frontends & Modularity",
    question: "How do you handle a failing or offline Micro-Frontend remote gracefully in production?",
    answer: "Wrap each dynamically loaded remote mount point in an Error Boundary + timeout/retry wrapper. If Team B's remote CDN fails or throws, the App Shell catches it and renders a localized fallback card ('Recommendations temporarily unavailable') instead of crashing the entire page.",
    keyTakeaway: "Isolate every remote MFE behind an Error Boundary and fallback UI so one team's outage never breaks the host app."
  },
  {
    id: "frontend-hard-027",
    number: 27,
    topic: "Micro-Frontends & Modularity",
    question: "How do Turborepo and Nx optimize large frontend monorepos?",
    answer: "They build a topological task graph across workspace packages (`build`, `lint`, `test`), compute content hashes of inputs (source files, lockfiles, env vars), skip unchanged packages via local/remote build caching, and run `--affected` CI tasks only on packages impacted by a PR.",
    code: `{
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**"]
    },
    "test": { "dependsOn": ["build"] }
  }
}`,
    language: "json",
    keyTakeaway: "Remote task caching and `--affected` graph execution keep monorepo CI fast as package count scales."
  },
  {
    id: "frontend-hard-028",
    number: 28,
    topic: "Micro-Frontends & Modularity",
    question: "How does the Strangler Fig pattern apply to migrating a legacy frontend monolith?",
    answer: "Instead of a risky multi-year 'big bang' rewrite, place a reverse proxy/edge router or app shell in front of the legacy app. Migrate one high-value route or feature slice at a time to the modern stack, routing `/new-feature/*` to the new app while `/legacy/*` stays on the old stack until the monolith is fully retired.",
    keyTakeaway: "Strangler Fig migrates routes incrementally behind a routing layer, delivering value continuously with low risk."
  },
  {
    id: "frontend-hard-029",
    number: 29,
    topic: "Micro-Frontends & Modularity",
    question: "How should shared authentication work across Micro-Frontends served from different subdomains or paths?",
    answer: "Host all MFEs under a common parent domain (`app.example.com/*` or `checkout.example.com`) using an `HttpOnly; Secure; SameSite=Lax; Domain=.example.com` session cookie (or a host-provided `getAccessToken()` bridge). Never let every individual MFE embed its own separate OAuth login redirect flow.",
    keyTakeaway: "Centralize authentication in the shell/BFF or parent-domain `HttpOnly` cookies rather than duplicating auth flows per MFE."
  },
  {
    id: "frontend-hard-030",
    number: 30,
    topic: "Micro-Frontends & Modularity",
    question: "What are the risks of sharing multiple major versions of a framework (e.g. React 17 and React 19) on one page?",
    answer: "Loading two framework runtimes doubles bundle size, breaks shared Context providers, causes synthetic event delegation conflicts across roots, and increases memory pressure. If gradual upgrades are unavoidable, isolate different major versions inside strict Web Component / Shadow DOM boundaries with separate React roots.",
    keyTakeaway: "Align MFEs on one singleton framework version by default; isolate legacy versions only as temporary migration bridges."
  },
  {
    id: "frontend-hard-031",
    number: 31,
    topic: "Service Workers & Offline-First",
    question: "Trace the complete Service Worker lifecycle (`register`, `install`, `waiting`, `activate`, `fetch`).",
    answer: "Calling `navigator.serviceWorker.register('/sw.js')` downloads the script. If new or byte-different, the `install` event fires—used with `event.waitUntil()` to precache static shell assets. Once installed, the new worker enters `waiting` until all existing tabs using the old worker close (unless `skipWaiting()` is called). Then `activate` fires to clean up old caches, and `fetch` intercepts network requests.",
    code: `self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("shell-v2").then((cache) => cache.addAll(["/", "/app.js", "/styles.css"]))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== "shell-v2").map((k) => caches.delete(k)))
    )
  );
});`,
    language: "javascript",
    keyTakeaway: "Use `install` to precache new assets and `activate` (never `install`) to purge old caches safely."
  },
  {
    id: "frontend-hard-032",
    number: 32,
    topic: "Service Workers & Offline-First",
    question: "Why can calling `self.skipWaiting()` unconditionally inside a Service Worker's `install` event break active tabs?",
    answer: "If an open tab loaded `index.html` from SW `v1` and SW `v2` forcefully takes over mid-session via `skipWaiting()` + `clients.claim()`, the old tab's lazy-loaded `chunk-123.js` request might hit `v2`'s cache which already deleted `v1`'s chunks—crashing dynamic imports. Instead, keep the new SW `waiting`, show a 'New version available — Reload' toast, and `postMessage({ type: 'SKIP_WAITING' })` when the user clicks Reload.",
    keyTakeaway: "Pair `skipWaiting()` with an explicit user reload prompt (and `controllerchange` reload) to prevent mid-session chunk mismatches."
  },
  {
    id: "frontend-hard-033",
    number: 33,
    topic: "Service Workers & Offline-First",
    question: "Compare the five standard Service Worker caching strategies and when to use each.",
    answer: "1) Cache-First: serve from cache, network fallback (hashed immutable assets, fonts). 2) Network-First: try network, fall back to cache offline (HTML documents, live API reads). 3) Stale-While-Revalidate: return cache instantly while updating cache from network in background (avatars, feeds). 4) Network-Only: bypass cache (POST/payments/auth). 5) Cache-Only: strictly precached offline shell assets.",
    code: `// Stale-While-Revalidate handler
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.open("api-swr").then(async (cache) => {
      const cached = await cache.match(event.request);
      const networkFetch = fetch(event.request).then((res) => {
        if (res.ok) cache.put(event.request, res.clone());
        return res;
      });
      return cached || networkFetch;
    })
  );
});`,
    language: "javascript",
    keyTakeaway: "Match strategy to volatility: Cache-First for hashed assets, Network-First for HTML/fresh APIs, SWR for fast non-critical reads."
  },
  {
    id: "frontend-hard-034",
    number: 34,
    topic: "Service Workers & Offline-First",
    question: "What is the 'Opaque Response' quota-padding trap in Service Worker Cache Storage?",
    answer: "Cross-origin requests made without CORS (`mode: 'no-cors'`) return opaque responses with `response.status === 0`, hiding headers and body from JS. Because browsers prevent attackers from measuring exact cross-origin file sizes via quota probes, Chrome pads each cached opaque response to ~7 MB of storage quota—quickly exhausting disk quota if cached blindly! Only cache CORS-enabled (`res.ok`) responses or explicitly bound opaque caches.",
    keyTakeaway: "Never blindly `cache.put()` `status === 0` opaque responses; check `res.ok` or use `crossorigin=\"anonymous\"`."
  },
  {
    id: "frontend-hard-035",
    number: 35,
    topic: "Service Workers & Offline-First",
    question: "How does the Background Sync API enable reliable offline mutations?",
    answer: "When a user submits a message or form offline, the app saves the payload in IndexedDB and registers a sync tag (`registration.sync.register('outbox-sync')`). Even if the user closes the tab, the browser wakes up the Service Worker and fires the `sync` event once network connectivity returns, replaying the queued mutations.",
    code: `// Client queues offline mutation in IndexedDB, then registers sync
const reg = await navigator.serviceWorker.ready;
await reg.sync.register("sync-outbox");

// In sw.js
self.addEventListener("sync", (event) => {
  if (event.tag === "sync-outbox") {
    event.waitUntil(flushOutboxFromIndexedDB());
  }
});`,
    language: "javascript",
    keyTakeaway: "Persist offline mutations in IndexedDB and replay them via Service Worker Background Sync (with fallback for browsers lacking Sync)."
  },
  {
    id: "frontend-hard-036",
    number: 36,
    topic: "Service Workers & Offline-First",
    question: "How do IndexedDB schema upgrades (`onupgradeneeded`), transactions, and object store indexes work?",
    answer: "IndexedDB databases are versioned integers (`indexedDB.open('app', 2)`). Only inside `onupgradeneeded` can you create/alter `objectStore`s and secondary indexes (`store.createIndex('by_status', 'status')`). Reads/writes run inside scoped `readonly` or `readwrite` transactions that auto-commit when microtasks finish—so never `await` unrelated network fetches inside an active IDB transaction!",
    code: `const req = indexedDB.open("prepgram-db", 2);
req.onupgradeneeded = (e) => {
  const db = e.target.result;
  if (!db.objectStoreNames.contains("notes")) {
    const store = db.createObjectStore("notes", { keyPath: "id" });
    store.createIndex("by_updated", "updatedAt");
  }
};`,
    language: "javascript",
    keyTakeaway: "Perform schema/index creation only in `onupgradeneeded`, and keep IDB transactions short without awaiting external I/O."
  },
  {
    id: "frontend-hard-037",
    number: 37,
    topic: "Service Workers & Offline-First",
    question: "What is the Origin Private File System (OPFS), and why is it faster than IndexedDB for SQLite/media apps?",
    answer: "OPFS provides a sandboxed, origin-private virtual filesystem optimized for raw byte-level random access. Inside a Web Worker, `FileSystemSyncAccessHandle` allows synchronous `read()`/`write()` calls directly on disk blocks—making browser ports of SQLite WASM, video editors, and DuckDB orders of magnitude faster than IndexedDB.",
    code: `// Inside a Web Worker
const root = await navigator.storage.getDirectory();
const fileHandle = await root.getFileHandle("local.db", { create: true });
const syncHandle = await fileHandle.createSyncAccessHandle();`,
    language: "javascript",
    keyTakeaway: "OPFS with `FileSystemSyncAccessHandle` inside Web Workers delivers near-native binary file I/O for WASM databases and editors."
  },
  {
    id: "frontend-hard-038",
    number: 38,
    topic: "Service Workers & Offline-First",
    question: "Compare `BroadcastChannel`, `localStorage` `storage` events, and `SharedWorker` for cross-tab communication.",
    answer: "`BroadcastChannel` offers a clean async pub/sub messaging pipe between all tabs, iframes, and Service Workers on the same origin without disk serialization. `storage` events only work between window tabs (not Workers) and serialize strings to disk. `SharedWorker` runs a single shared background JS thread across tabs—ideal for pooling one WebSocket or coordinating shared state.",
    code: `const authChannel = new BroadcastChannel("auth-sync");
authChannel.postMessage({ type: "LOGOUT" });

authChannel.onmessage = (event) => {
  if (event.data.type === "LOGOUT") redirectToLogin();
};`,
    language: "javascript",
    keyTakeaway: "Use `BroadcastChannel` for lightweight cross-tab/worker messaging (e.g. multi-tab logout sync) and `SharedWorker` for shared connections."
  },
  {
    id: "frontend-hard-039",
    number: 39,
    topic: "Service Workers & Offline-First",
    question: "How does the Web Locks API (`navigator.locks`) solve race conditions across multiple open tabs?",
    answer: "When five tabs open simultaneously, all five might try to refresh an expiring OAuth token or run an IndexedDB migration concurrently. `navigator.locks.request('token-refresh', async () => ...)` grants an exclusive async lock to one tab at a time and automatically releases it even if the holding tab crashes.",
    code: `await navigator.locks.request("auth-token-refresh", async () => {
  if (isTokenStillFresh()) return;
  await refreshAccessToken();
});`,
    language: "javascript",
    keyTakeaway: "`navigator.locks.request` coordinates exclusive multi-tab critical sections like token refresh or leader election."
  },
  {
    id: "frontend-hard-040",
    number: 40,
    topic: "Service Workers & Offline-First",
    question: "How do browser storage quotas and `navigator.storage.persist()` protect offline-first apps from eviction?",
    answer: "Under disk pressure, browsers treat origin storage as 'best-effort' and may silently evict IndexedDB/Cache Storage using an LRU policy. Calling `navigator.storage.estimate()` checks available quota/usage, and `await navigator.storage.persist()` requests persistent storage so the browser won't wipe offline user data without explicit user action.",
    keyTakeaway: "Check `storage.estimate()` and request `storage.persist()` for apps storing critical offline user work."
  },
  {
    id: "frontend-hard-041",
    number: 41,
    topic: "Service Workers & Offline-First",
    question: "How does Web Push Notification architecture work when the web app tab is closed?",
    answer: "The client subscribes via `registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: vapidPublicKey })` and sends the resulting endpoint + keys to your backend. Later, your backend signs a payload with the VAPID private key and sends it to the browser vendor's Push Service, which wakes up the user's Service Worker `push` event to call `self.registration.showNotification()`.",
    keyTakeaway: "Web Push relies on VAPID-authenticated Push Services waking the Service Worker `push` handler even when all tabs are closed."
  },
  {
    id: "frontend-hard-042",
    number: 42,
    topic: "Service Workers & Offline-First",
    question: "Compare Last-Write-Wins (LWW), Operational Transformation (OT), and CRDTs for offline-first conflict resolution.",
    answer: "LWW resolves concurrent edits by highest timestamp (simple, but silently loses edits and suffers from client clock skew). OT transforms edit positions against a central server log (used in Google Docs, hard to decentralize). CRDTs (Conflict-free Replicated Data Types like Yjs or Automerge) design mathematical state merges that commute and converge identically across offline peers without a central coordinator.",
    keyTakeaway: "Use LWW with server timestamps/version vectors for simple records, and CRDTs for collaborative offline-capable documents."
  },
  {
    id: "frontend-hard-043",
    number: 43,
    topic: "Service Workers & Offline-First",
    question: "What security hazard arises when caching authenticated API responses in a Service Worker?",
    answer: "If User A logs in, the Service Worker caches `/api/me` or `/api/invoices`, and User A logs out on a shared computer without purging the runtime Cache Storage, User B could briefly see User A's cached private data! Always tag user-scoped caches or purge all API caches explicitly on logout and user-change events.",
    keyTakeaway: "Exclude sensitive endpoints from shared caches or wipe private runtime caches synchronously on logout."
  },
  {
    id: "frontend-hard-044",
    number: 44,
    topic: "Service Workers & Offline-First",
    question: "How does Navigation Preload fix Service Worker startup latency on cold page loads?",
    answer: "When a user clicks a link to an SW-controlled site whose Service Worker is asleep, the browser normally delays the network HTML fetch until the SW boots (~50–200ms). Enabling `registration.navigationPreload.enable()` during `activate` lets the browser start the HTML network request in parallel with SW startup and hand `event.preloadResponse` to the `fetch` handler.",
    code: `self.addEventListener("activate", (event) => {
  event.waitUntil(self.registration.navigationPreload?.enable());
});

self.addEventListener("fetch", (event) => {
  if (event.request.mode === "navigate") {
    event.respondWith(
      event.preloadResponse.then((res) => res || fetch(event.request))
    );
  }
});`,
    language: "javascript",
    keyTakeaway: "`navigationPreload` eliminates SW boot delay from navigation TTFB by fetching HTML concurrently with SW initialization."
  },
  {
    id: "frontend-hard-045",
    number: 45,
    topic: "Real-Time & Multithreading",
    question: "Compare WebSockets, Server-Sent Events (SSE), and WebRTC across transport, directionality, and scaling.",
    answer: "WebSockets provide full-duplex bidirectional framing over TCP after an HTTP Upgrade handshake—ideal for chat, multiplayer state, and trading terminals, though requiring stateful load balancers. SSE is server-to-client unidirectional over standard HTTP (automatic reconnect + `Last-Event-ID`, easy through corporate proxies/HTTP/2). WebRTC establishes peer-to-peer UDP/DTLS/SRTP media and DataChannels with ultra-low latency.",
    keyTakeaway: "Use SSE for unidirectional streams, WebSockets for low-overhead bidirectional messaging, and WebRTC for P2P audio/video or ultra-low-latency UDP data."
  },
  {
    id: "frontend-hard-046",
    number: 46,
    topic: "Real-Time & Multithreading",
    question: "What makes a WebSocket client resilient in unreliable mobile networks?",
    answer: "Production WebSocket clients implement: 1) Application-level ping/pong heartbeats to detect 'half-open' dead TCP sockets silently dropped by NATs; 2) Exponential backoff + full jitter on reconnect to prevent thundering herds; 3) Sequence numbers/cursor replay on reconnect; 4) Offline send queue; and 5) Checking `ws.bufferedAmount` to apply backpressure.",
    code: `function scheduleReconnect(attempt) {
  const cap = Math.min(30000, 500 * 2 ** attempt);
  const delay = Math.random() * cap; // Full jitter
  setTimeout(connectWebSocket, delay);
}`,
    language: "javascript",
    keyTakeaway: "WebSockets need app heartbeats, jittered exponential reconnects, and `bufferedAmount` backpressure monitoring."
  },
  {
    id: "frontend-hard-047",
    number: 47,
    topic: "Real-Time & Multithreading",
    question: "What is the SSE 6-connection limit trap under HTTP/1.1, and how do HTTP/2 and `SharedWorker` solve it?",
    answer: "Browsers cap concurrent HTTP/1.1 connections to ~6 per origin. Opening 6 browser tabs each with an active SSE `EventSource` deadlocks all further API fetches in tab 7! Serving SSE over HTTP/2 raises the multiplexed stream limit (typically 100 streams per connection), or multiplexing one SSE/WebSocket inside a `SharedWorker` across tabs eliminates duplicate connections.",
    keyTakeaway: "Always serve SSE over HTTP/2 (or share one connection via `SharedWorker`) to avoid HTTP/1.1's 6-connection starvation."
  },
  {
    id: "frontend-hard-048",
    number: 48,
    topic: "Real-Time & Multithreading",
    question: "Explain the WebRTC connection setup flow: Signaling, SDP, ICE, STUN, and TURN.",
    answer: "Peers exchange SDP offers/answers (media codecs, capabilities) and ICE candidates (reachable IP:port pairs) through an out-of-band Signaling server (often WebSocket). STUN servers discover each peer's public NAT-mapped IP:port for direct P2P traversal; when symmetric NATs or strict corporate firewalls block P2P, a TURN server relays encrypted traffic as a fallback.",
    keyTakeaway: "STUN enables direct NAT traversal; TURN acts as the reliable relay fallback when strict firewalls block direct P2P."
  },
  {
    id: "frontend-hard-049",
    number: 49,
    topic: "Real-Time & Multithreading",
    question: "When should a WebRTC `RTCDataChannel` be configured with `ordered: false` and `maxRetransmits: 0`?",
    answer: "By default TCP-like reliable ordered delivery suffers head-of-line blocking—if packet #5 drops, packets #6–#10 wait even if they are newer! For real-time multiplayer positions, mouse cursors, or telemetry where only the latest state matters, setting `{ ordered: false, maxRetransmits: 0 }` gives fast UDP-like delivery.",
    code: `const dc = peerConnection.createDataChannel("cursors", {
  ordered: false,
  maxRetransmits: 0
});`,
    language: "javascript",
    keyTakeaway: "Unordered, zero-retransmit `RTCDataChannel` avoids head-of-line blocking for ephemeral real-time state."
  },
  {
    id: "frontend-hard-050",
    number: 50,
    topic: "Real-Time & Multithreading",
    question: "When do Dedicated Web Workers actually improve performance versus hurting via `postMessage` serialization cost?",
    answer: "Web Workers execute in a separate OS thread without DOM access, ideal for heavy CPU tasks (>16–50ms): CSV/JSON parsing, crypto hashing, image filtering, syntax highlighting, or local search indexing. However, `postMessage` copies data via the Structured Clone algorithm—so sending tiny 1ms tasks or cloning massive un-transferred objects every frame can cost more than running inline.",
    keyTakeaway: "Offload sustained CPU work to Web Workers, and measure structured-clone overhead across the thread boundary."
  },
  {
    id: "frontend-hard-051",
    number: 51,
    topic: "Real-Time & Multithreading",
    question: "How do Transferable Objects (`ArrayBuffer`, `ImageBitmap`, `MessagePort`) enable zero-copy Worker communication?",
    answer: "Passing a 50 MB `ArrayBuffer` via normal `postMessage(buf)` copies all 50 MB in memory. Listing `[buf]` in the transfer array (`worker.postMessage(buf, [buf])`) transfers memory ownership in O(1) microseconds without copying—and detaches (`byteLength === 0`) the buffer from the sender thread to prevent data races.",
    code: `const buffer = new ArrayBuffer(32 * 1024 * 1024);
// Zero-copy ownership transfer:
worker.postMessage({ buffer }, [buffer]);
console.log(buffer.byteLength); // 0 (neutered on main thread)`,
    language: "javascript",
    keyTakeaway: "Pass `ArrayBuffer` or `ImageBitmap` in the `postMessage` transfer list for zero-copy O(1) thread handoff."
  },
  {
    id: "frontend-hard-052",
    number: 52,
    topic: "Real-Time & Multithreading",
    question: "Why do `SharedArrayBuffer` and high-resolution timers require Cross-Origin Isolation (`COOP` and `COEP` headers)?",
    answer: "Following Spectre side-channel CPU vulnerabilities, browsers disabled `SharedArrayBuffer` (used by multithreaded WebAssembly/FFmpeg.wasm/audio engines) on standard origins because high-precision shared memory timers could leak cross-origin process memory. Serving `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp` (or `credentialless`) isolates your page in its own dedicated browser process.",
    code: `Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp`,
    language: "bash",
    keyTakeaway: "`SharedArrayBuffer` requires Cross-Origin Isolation via `COOP: same-origin` and `COEP: require-corp`/`credentialless`."
  },
  {
    id: "frontend-hard-053",
    number: 53,
    topic: "Real-Time & Multithreading",
    question: "How do `SharedArrayBuffer` and `Atomics` coordinate lock-free or synchronized worker threads?",
    answer: "`SharedArrayBuffer` exposes the exact same raw bytes to multiple Workers and the main thread simultaneously. Because concurrent writes can race or reorder, `Atomics.add()`, `Atomics.compareExchange()`, `Atomics.wait()`, and `Atomics.notify()` provide indivisible atomic operations and worker sleep/wake primitives.",
    code: `const shared = new Int32Array(sab);
Atomics.add(shared, 0, 1); // Thread-safe atomic increment
Atomics.notify(shared, 0, 1); // Wake 1 worker waiting on index 0`,
    language: "javascript",
    keyTakeaway: "Pair `SharedArrayBuffer` with `Atomics` operations to guarantee race-free memory synchronization across Workers."
  },
  {
    id: "frontend-hard-054",
    number: 54,
    topic: "Real-Time & Multithreading",
    question: "How does `OffscreenCanvas` keep WebGL or complex 2D charts smooth at 60–120fps even when the main thread is busy?",
    answer: "Calling `canvas.transferControlToOffscreen()` moves rendering ownership of a DOM `<canvas>` to a Web Worker. Inside the Worker, you acquire a `2d` or `webgl2` context and run `requestAnimationFrame` loops independently of main-thread React renders, layout passes, or user scrolling.",
    code: `// Main thread
const offscreen = canvas.transferControlToOffscreen();
renderWorker.postMessage({ canvas: offscreen }, [offscreen]);

// Worker thread
self.onmessage = ({ data: { canvas } }) => {
  const ctx = canvas.getContext("2d");
  // Draw animations off the main thread
};`,
    language: "javascript",
    keyTakeaway: "Transferring `<canvas>` via `transferControlToOffscreen()` decouples heavy Canvas/WebGL frame loops from main-thread jank."
  },
  {
    id: "frontend-hard-055",
    number: 55,
    topic: "Real-Time & Multithreading",
    question: "How does the Prioritized Task Scheduling API (`scheduler.postTask`) improve responsiveness?",
    answer: "`scheduler.postTask(cb, { priority, signal })` lets apps schedule main-thread tasks at explicit priority levels—`'user-blocking'` (urgent input feedback), `'user-visible'` (default UI updates), or `'background'` (analytics/prefetching)—and supports cancellation via `AbortSignal` / `TaskController`, preventing background tasks from starving user interactions.",
    code: `const controller = new TaskController({ priority: "background" });
scheduler.postTask(() => indexSearchDocuments(), { signal: controller.signal });`,
    language: "javascript",
    keyTakeaway: "`scheduler.postTask` enforces explicit task prioritization and cancellation on the main thread."
  },
  {
    id: "frontend-hard-056",
    number: 56,
    topic: "Real-Time & Multithreading",
    question: "How do `ReadableStream`, `TransformStream`, and backpressure work when streaming large fetch responses?",
    answer: "Instead of buffering a 500 MB JSON/NDJSON download via `await res.text()` (which spikes memory), `res.body.getReader()` or piping through `TextDecoderStream` and a `TransformStream` processes chunks incrementally. Streams enforce backpressure automatically—pausing upstream reads when downstream consumers fall behind.",
    code: `const res = await fetch("/api/export.ndjson");
const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  processChunk(value);
}`,
    language: "javascript",
    keyTakeaway: "Streaming `res.body` keeps memory bounded on huge payloads and naturally applies backpressure."
  },
  {
    id: "frontend-hard-057",
    number: 57,
    topic: "Real-Time & Multithreading",
    question: "Why should real-time audio processing use `AudioWorklet` instead of the legacy `ScriptProcessorNode`?",
    answer: "`ScriptProcessorNode` ran audio callbacks directly on the main UI thread, causing audio crackles and dropouts whenever layout or React updates paused JS. `AudioWorklet` executes user DSP code in a dedicated real-time audio rendering thread with deterministic small buffer latency.",
    keyTakeaway: "Use `AudioWorklet` for glitch-free audio DSP isolated from main-thread UI pauses."
  },
  {
    id: "frontend-hard-058",
    number: 58,
    topic: "Real-Time & Multithreading",
    question: "What are the main performance considerations when integrating WebAssembly (WASM) into a frontend app?",
    answer: "Use `WebAssembly.instantiateStreaming(fetch(...))` to compile bytes while downloading, minimize frequent small crossings across the JS-WASM boundary (batch structs in linear memory / TypedArrays instead of calling WASM per pixel), and run heavy WASM computation in a Web Worker so main-thread rendering stays unblocked.",
    keyTakeaway: "Stream-compile WASM, batch JS-WASM memory calls, and run long WASM routines inside Web Workers."
  },
  {
    id: "frontend-hard-059",
    number: 59,
    topic: "Real-Time & Multithreading",
    question: "How does a `SharedWorker` manage lifecycle and stale connections across multiple browser tabs?",
    answer: "A `SharedWorker` persists as long as at least one connected `MessagePort` remains open, communicating with each tab via `onconnect` -> `event.ports[0]`. Tabs must notify the worker on `pagehide`/`beforeunload` (or use weak heartbeats / `MessagePort` pings) so the worker drops closed tab ports and closes idle backend sockets when zero active ports remain.",
    code: `const ports = new Set();
self.onconnect = (event) => {
  const port = event.ports[0];
  ports.add(port);
  port.onmessage = (e) => {
    if (e.data === "DISCONNECT") ports.delete(port);
  };
};`,
    language: "javascript",
    keyTakeaway: "Track active `MessagePort`s with explicit disconnect/heartbeat cleanup inside `SharedWorker`."
  },
  {
    id: "frontend-hard-060",
    number: 60,
    topic: "Real-Time & Multithreading",
    question: "How does Comlink (or an RPC wrapper over `MessageChannel`) simplify complex Web Worker architectures?",
    answer: "Raw `postMessage` becomes unwieldy with dozens of message types and correlated request/response IDs. RPC wrappers generate unique correlation IDs or wrap `MessagePort`s behind `Proxy` objects so the main thread calls `await workerApi.parseCsv(file)` just like normal async functions while preserving Transferables.",
    keyTakeaway: "Promise-based RPC over `MessagePort`/correlation IDs keeps Worker integrations clean and maintainable."
  },
  {
    id: "frontend-hard-061",
    number: 61,
    topic: "High-Frequency UI & Virtualization",
    question: "What are the exact per-frame time budgets for 60Hz and 120Hz displays, and what happens if JS exceeds them?",
    answer: "A 60Hz monitor refreshes every `16.67ms`; a 120Hz ProMotion display refreshes every `8.33ms`. Because browser style, layout, paint, and compositor overhead consume ~4–6ms, JS work per frame should stay under ~10ms (60Hz) or ~4ms (120Hz). Exceeding the budget drops frames (jank), doubling visual latency.",
    keyTakeaway: "Target <=10ms JS per frame at 60Hz and <=4ms at 120Hz to leave headroom for browser layout and paint."
  },
  {
    id: "frontend-hard-062",
    number: 62,
    topic: "High-Frequency UI & Virtualization",
    question: "How does list virtualization (windowing) work for fixed-height versus dynamic/variable-height rows?",
    answer: "For fixed-height rows, `startIndex = Math.floor(scrollTop / rowHeight)` calculates visible items in O(1) inside a scroll container sized to `totalItems * rowHeight` using `transform: translateY(offset)`. For dynamic heights, maintain a Fenwick tree or prefix-sum offset array initialized with estimated heights, binary-search `scrollTop` to find `startIndex`, and re-measure rendered rows via `ResizeObserver`.",
    code: `// Fixed-height window math
const startIdx = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
const visibleCount = Math.ceil(viewportHeight / rowHeight) + overscan * 2;
const slice = items.slice(startIdx, startIdx + visibleCount);`,
    language: "javascript",
    keyTakeaway: "Fixed virtualization uses O(1) division; variable-height virtualization combines estimated prefix-sums, binary search, and `ResizeObserver` measurement."
  },
  {
    id: "frontend-hard-063",
    number: 63,
    topic: "High-Frequency UI & Virtualization",
    question: "What accessibility and UX pitfalls arise in virtualized lists/tables, and how do you mitigate them?",
    answer: "Because offscreen rows are unmounted from the DOM, `Ctrl+F` browser search misses offscreen items, screen readers misreport total count, and keyboard focus can vanish if a focused row scrolls out of view. Mitigate with `aria-rowcount` / `aria-setsize` / `aria-posinset`, keeping focused/active rows mounted, and providing in-app search filtering.",
    code: `<div role="list" aria-label="Activity log">
  <div role="listitem" aria-setsize="5000" aria-posinset="142">Event #142</div>
</div>`,
    language: "html",
    keyTakeaway: "Set `aria-setsize`/`aria-posinset` on virtualized rows and pin focused elements so keyboard navigation never loses focus."
  },
  {
    id: "frontend-hard-064",
    number: 64,
    topic: "High-Frequency UI & Virtualization",
    question: "When should you render 10,000+ interactive nodes with `<canvas>`/WebGL versus DOM or SVG?",
    answer: "DOM and SVG retain live scene-graph nodes, hit-testing, CSS styling, and accessibility trees—great up to ~1,000–3,000 elements, after which style/layout memory balloons. Canvas 2D / WebGL renders 50,000+ nodes at 60–120fps with flat memory by drawing pixels directly, at the cost of manual spatial indexing (quadtree/R-tree) for hover/click hit-testing and a parallel invisible DOM overlay for accessibility.",
    keyTakeaway: "Choose Canvas/WebGL for tens of thousands of dynamic primitives, paired with quadtree hit-testing and an accessible DOM mirror."
  },
  {
    id: "frontend-hard-065",
    number: 65,
    topic: "High-Frequency UI & Virtualization",
    question: "How does the FLIP animation technique animate layout transitions at 60/120fps?",
    answer: "FLIP stands for First, Last, Invert, Play: 1) Measure the element's `First` `getBoundingClientRect()`; 2) Apply the final DOM/CSS layout change and measure `Last` rect; 3) `Invert` by applying a zero-duration CSS `transform` (`translate` + `scale`) placing it visually back at `First`; 4) `Play` by removing the inverse transform inside `requestAnimationFrame` with a smooth CSS `transition: transform`.",
    code: `const first = card.getBoundingClientRect();
reorderDom(); // Triggers layout once
const last = card.getBoundingClientRect();
const dx = first.left - last.left;
const dy = first.top - last.top;
card.style.transform = \`translate(\${dx}px, \${dy}px)\`;
requestAnimationFrame(() => {
  card.style.transition = "transform 250ms ease-out";
  card.style.transform = "";
});`,
    language: "javascript",
    keyTakeaway: "FLIP turns expensive layout-property animations into GPU-accelerated `transform` transitions."
  },
  {
    id: "frontend-hard-066",
    number: 66,
    topic: "High-Frequency UI & Virtualization",
    question: "How does `animation-timeline: scroll()` achieve jitter-free scroll animations?",
    answer: "Traditional JS `scroll` listeners run on the main thread, lagging a frame behind compositor scrolling (rubber-banding/flickering). CSS Scroll-Driven Animations (`animation-timeline: scroll()` and `view()`) bind keyframe progress directly to scroll offsets on the compositor thread—staying locked at 120fps even if JS is busy.",
    code: `.reading-progress {
  transform-origin: left;
  animation: grow linear;
  animation-timeline: scroll(root);
}
@keyframes grow {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}`,
    language: "css",
    keyTakeaway: "CSS `animation-timeline: scroll()` executes scroll-linked effects on the compositor thread with zero JS overhead."
  },
  {
    id: "frontend-hard-067",
    number: 67,
    topic: "High-Frequency UI & Virtualization",
    question: "Why does a drawing or whiteboard app call `pointerEvent.getCoalescedEvents()`?",
    answer: "High-polling-rate styluses and gaming mice report samples at 240Hz–1000Hz, but browsers coalesce pointer moves to fire once per visual frame (60Hz/120Hz). Calling `e.getCoalescedEvents()` inside `pointermove` retrieves all intermediate sub-frame hardware coordinates so freehand ink curves stay smooth instead of jagged polygons.",
    code: `canvas.addEventListener("pointermove", (e) => {
  const points = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
  for (const pt of points) drawSegment(pt.clientX, pt.clientY);
});`,
    language: "javascript",
    keyTakeaway: "`getCoalescedEvents()` recovers high-frequency hardware pointer points lost to frame coalescing."
  },
  {
    id: "frontend-hard-068",
    number: 68,
    topic: "High-Frequency UI & Virtualization",
    question: "How do you prevent garbage collection (GC) stutters in 60/120fps real-time loops?",
    answer: "Allocating thousands of temporary objects, arrays, or closures inside every `requestAnimationFrame` tick triggers frequent minor/major GC pauses that drop frames. Reuse pre-allocated `Float32Array` buffers, mutate pooled objects in place, and avoid creating new strings or bound closures inside the hot render loop.",
    keyTakeaway: "Minimize per-frame heap allocations using TypedArrays and object pools inside hot animation loops."
  },
  {
    id: "frontend-hard-069",
    number: 69,
    topic: "High-Frequency UI & Virtualization",
    question: "What causes `'ResizeObserver loop completed with undelivered notifications'`, and how do you avoid infinite resize loops?",
    answer: "If a `ResizeObserver` callback modifies the observed element's size (e.g., wrapping text or changing height), the browser cannot resolve both layout states in a single frame pass and defers remaining notifications to the next frame—emitting that warning. Fix by modifying sizes only when deltas exceed a threshold, avoiding circular style writes on the observed box, or wrapping layout adjustments in `requestAnimationFrame`.",
    keyTakeaway: "Never mutate the observed element's own sizing synchronously inside `ResizeObserver` without convergence guards."
  },
  {
    id: "frontend-hard-070",
    number: 70,
    topic: "High-Frequency UI & Virtualization",
    question: "How does `requestAnimationFrame` coalescing prevent redundant work when high-frequency events fire faster than frame paint?",
    answer: "Events like `mousemove` or WebSocket ticker streams can arrive many times within a single 16.6ms frame. Instead of updating the DOM on every message, buffer the latest value into a variable and schedule at most one pending `requestAnimationFrame` callback using a dirty flag to flush only the final state once per paint.",
    code: `let pending = false;
let latestPrice = null;

socket.onmessage = (e) => {
  latestPrice = JSON.parse(e.data).price;
  if (!pending) {
    pending = true;
    requestAnimationFrame(() => {
      priceEl.textContent = latestPrice;
      pending = false;
    });
  }
};`,
    language: "javascript",
    keyTakeaway: "Coalesce bursty high-frequency updates with a `requestAnimationFrame` dirty flag so the DOM updates at most once per frame."
  },
  {
    id: "frontend-hard-071",
    number: 71,
    topic: "High-Frequency UI & Virtualization",
    question: "How does CSS `overflow-anchor` prevent scroll jumps when prepending messages in a chat or feed?",
    answer: "Scroll anchoring (`overflow-anchor: auto`, enabled by default) instructs the browser to lock the visual viewport onto an anchor node inside the scroll container when DOM nodes are inserted above it. However, if you build custom virtualized lists that recycle nodes manually, set `overflow-anchor: none` and adjust `scrollTop` explicitly to avoid double-compensation jumps.",
    keyTakeaway: "Rely on browser `overflow-anchor` for normal feeds, or disable it when managing `scrollTop` manually in custom virtualizers."
  },
  {
    id: "frontend-hard-072",
    number: 72,
    topic: "High-Frequency UI & Virtualization",
    question: "How does cooperative time-slicing keep large client-side tree updates responsive without Web Workers?",
    answer: "When a task must touch UI/DOM state (e.g., incremental rendering or framework concurrent transitions), split the work queue into small units (e.g. 5ms slices) checked via `performance.now()`, yielding via `scheduler.yield()` or `MessageChannel` when an urgent input arrives so high-priority clicks interrupt background rendering.",
    keyTakeaway: "Time-slicing bounds continuous main-thread work per slice so urgent user input preempts background rendering."
  },
  {
    id: "frontend-hard-073",
    number: 73,
    topic: "High-Frequency UI & Virtualization",
    question: "How do collaborative apps render remote multiplayer cursors smoothly at 60/120fps despite 10–20Hz network updates?",
    answer: "Instead of snapping cursor positions on each WebSocket message (which looks choppy at 15Hz), store target coordinates and smoothly interpolate (`lerp(current, target, alpha)`) inside a `requestAnimationFrame` loop using `transform: translate3d(x, y, 0)`—producing silky motion on 60/120Hz displays.",
    code: `function tickCursor() {
  pos.x += (target.x - pos.x) * 0.25;
  pos.y += (target.y - pos.y) * 0.25;
  cursorEl.style.transform = \`translate3d(\${pos.x}px, \${pos.y}px, 0)\`;
  requestAnimationFrame(tickCursor);
}`,
    language: "javascript",
    keyTakeaway: "Interpolate sparse network cursor coordinates in `requestAnimationFrame` using GPU `translate3d`."
  },
  {
    id: "frontend-hard-074",
    number: 74,
    topic: "High-Frequency UI & Virtualization",
    question: "Why does `contain: strict` require explicit dimensions on the container element?",
    answer: "`contain: strict` turns on `size`, `layout`, `style`, and `paint` containment simultaneously. Because `size` containment forbids the container's dimensions from depending on its children, omitting an explicit `width`/`height` (or `aspect-ratio`) collapses the element to 0x0!",
    keyTakeaway: "Only apply `contain: strict` (or `contain: size`) on boxes with explicit CSS dimensions; otherwise use `contain: content`."
  },
  {
    id: "frontend-hard-075",
    number: 75,
    topic: "Memory Profiling & Diagnostics",
    question: "What are the most common sources of memory leaks in modern Single-Page Applications?",
    answer: "1) Detached DOM subtrees still referenced by a JS closure, cache, or `querySelector` variable after removal from the document; 2) Uncleaned `window`/`document` event listeners or `setInterval` timers after component unmount; 3) Unbounded in-memory caches/Maps without LRU eviction; and 4) Unclosed Observers (`IntersectionObserver`, `ResizeObserver`) or WebSocket subscriptions.",
    keyTakeaway: "Always pair subscriptions, timers, observers, and global listeners with deterministic unmount cleanup."
  },
  {
    id: "frontend-hard-076",
    number: 76,
    topic: "Memory Profiling & Diagnostics",
    question: "Explain the 'Three-Snapshot Technique' for hunting memory leaks in Chrome DevTools.",
    answer: "Take Heap Snapshot 1 at baseline after forcing GC. Perform the suspected leaky flow (e.g., open and close a modal or navigate to a route and back) once to warm caches, then take Snapshot 2. Repeat the exact open/close flow again, force GC, and take Snapshot 3. Filter Snapshot 3 by 'Objects allocated between Snapshot 1 and Snapshot 2' and inspect the Retainers tree for detached DOM nodes or retained closures.",
    keyTakeaway: "Comparing Snapshot 3 against objects created between Snapshots 1 and 2 isolates true leaks from one-time lazy caches."
  },
  {
    id: "frontend-hard-077",
    number: 77,
    topic: "Memory Profiling & Diagnostics",
    question: "In Chrome DevTools Heap Snapshots, what is the difference between Shallow Size and Retained Size?",
    answer: "Shallow Size is the memory held directly by an object itself (very small for a plain JS wrapper). Retained Size is the total memory that would be freed by garbage collection if that object's reference chain were severed—making Retained Size the key column for spotting small controller/closure objects keeping megabytes of arrays or detached DOM alive.",
    keyTakeaway: "Sort Heap Snapshots by Retained Size to find the root references pinning megabytes of unreachable UI."
  },
  {
    id: "frontend-hard-078",
    number: 78,
    topic: "Memory Profiling & Diagnostics",
    question: "How do `WeakMap`, `WeakSet`, `WeakRef`, and `FinalizationRegistry` help prevent memory leaks?",
    answer: "`WeakMap` and `WeakSet` hold weak references to object/DOM keys: once a DOM node is removed and no strong references remain elsewhere, the garbage collector automatically reclaims both the key and its associated metadata. `WeakRef` + `FinalizationRegistry` allow optional weak caching and post-GC cleanup callbacks (though never rely on deterministic GC timing).",
    code: `const elementMetrics = new WeakMap();
function trackElement(el, meta) {
  elementMetrics.set(el, meta); // Automatically GC'd when el is detached & unreferenced
}`,
    language: "javascript",
    keyTakeaway: "Use `WeakMap` instead of `Map` when attaching metadata to DOM nodes or transient component instances."
  },
  {
    id: "frontend-hard-079",
    number: 79,
    topic: "Memory Profiling & Diagnostics",
    question: "How do you read a Performance Flamegraph (Top-Down vs Bottom-Up) to diagnose a main-thread bottleneck?",
    answer: "In Chrome DevTools Performance, the Flame Chart shows the call stack over time horizontally (wide flat bars indicate slow functions; tall jagged teeth indicate deep recursion). Bottom-Up sorts functions by Self Time—immediately revealing which leaf function actually burned CPU—while Call Tree shows which high-level caller triggered the total inclusive time.",
    keyTakeaway: "Sort Bottom-Up by Self Time to find exact CPU hotspots, then trace Call Tree/Flame Chart to see why they ran."
  },
  {
    id: "frontend-hard-080",
    number: 80,
    topic: "Memory Profiling & Diagnostics",
    question: "How do you spot Layout Thrashing inside a Chrome DevTools Performance recording?",
    answer: "Look in the Main thread flame chart for clusters of purple 'Layout' / 'Recalculate Style' blocks tagged with red warning triangles labeled 'Forced reflow is a likely performance bottleneck'. Clicking the block displays the exact JS line (such as `offsetHeight` or `getComputedStyle`) that forced synchronous layout.",
    keyTakeaway: "Red-flagged purple Layout slices in Performance traces pinpoint exact JS lines causing forced synchronous reflows."
  },
  {
    id: "frontend-hard-081",
    number: 81,
    topic: "Memory Profiling & Diagnostics",
    question: "What does the Long Animation Frames (LoAF) API provide over the older Long Tasks API?",
    answer: "The legacy `longtask` entry only reported that a >50ms task blocked the main thread without telling you WHICH script ran or whether rendering was delayed. `PerformanceLongAnimationFrameTiming` (`long-animation-frame`) measures the full frame including rendering (`blockingDuration`), exposes `scripts` attribution (source URL, function name, execution time), and ties directly to INP bottlenecks in production RUM.",
    code: `const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    if (entry.blockingDuration > 50) {
      console.log("Slow frame scripts:", entry.scripts.map((s) => s.sourceURL));
    }
  }
});
observer.observe({ type: "long-animation-frame", buffered: true });`,
    language: "javascript",
    keyTakeaway: "LoAF bridges the gap in production RUM by attributing slow >50ms interactive frames to specific scripts."
  },
  {
    id: "frontend-hard-082",
    number: 82,
    topic: "Memory Profiling & Diagnostics",
    question: "How do you diagnose 'many fast unnecessary re-renders' versus 'one expensive slow render' in a profiler?",
    answer: "In framework profilers (React DevTools Profiler / Flamegraph), a few components glowing bright yellow/orange with high Self Duration indicate an expensive render calculation (fix with memoization, virtualization, or worker offload). Hundreds of tiny green sub-millisecond commits firing on a single keystroke or mouse move indicate state placement/context churn (fix by splitting contexts, localizing state, or narrow selectors).",
    keyTakeaway: "Check both render frequency (state/context churn) and single-commit duration (computation/DOM size) in profiler recordings."
  },
  {
    id: "frontend-hard-083",
    number: 83,
    topic: "Memory Profiling & Diagnostics",
    question: "What do 'Stalled', 'DNS Lookup', 'Initial Connection', 'TTFB', and 'Content Download' mean in a Network Waterfall?",
    answer: "In DevTools Network Timing: `Queueing/Stalled` shows time spent waiting for a free browser connection slot or higher-priority resource; `DNS` + `TCP` + `SSL` measure new connection setup (eliminated by `preconnect` or HTTP/2 connection reuse); `Waiting for server response (TTFB)` measures backend/CDN latency; and `Content Download` reflects payload size vs bandwidth.",
    keyTakeaway: "Long `Stalled` phases indicate priority contention or HTTP/1.1 connection limits; long `Waiting` indicates backend/CDN TTFB."
  },
  {
    id: "frontend-hard-084",
    number: 84,
    topic: "Memory Profiling & Diagnostics",
    question: "How do you hunt down a memory leak in a long-running Next.js / Node.js SSR server?",
    answer: "Capture periodic V8 heap snapshots (`--heapsnapshot-signal=SIGUSR2` or `v8.writeHeapSnapshot()`), monitor RSS/heapUsed trends under synthetic load, and audit module-level caches (`Map`/`Set` without max size), unclosed event listeners on shared singletons (`process.on` inside request handlers), and closures retaining huge request/response objects.",
    keyTakeaway: "Never attach listeners to global objects per request or grow unbounded module-level caches in Node SSR processes."
  },
  {
    id: "frontend-hard-085",
    number: 85,
    topic: "Memory Profiling & Diagnostics",
    question: "How does `web-vitals/attribution` help teams debug Core Web Vitals in production?",
    answer: "Standard CWV reporting only gives a number (`INP: 420ms`). Importing `web-vitals/attribution` attaches diagnostic metadata—such as the exact `interactionTarget` CSS selector and `longestScript` for INP, the `element` selector and load sub-part breakdown for LCP, and `largestShiftTarget` for CLS.",
    code: `import { onINP } from "web-vitals/attribution";

onINP(({ value, attribution }) => {
  analytics.track("INP", {
    value,
    target: attribution.interactionTarget,
    phase: attribution.nextPaintTime
  });
});`,
    language: "javascript",
    keyTakeaway: "`web-vitals/attribution` pinpoints the exact DOM selector and script causing production LCP/INP/CLS regressions."
  },
  {
    id: "frontend-hard-086",
    number: 86,
    topic: "Memory Profiling & Diagnostics",
    question: "How do you design graceful degradation and circuit breakers when non-critical frontend dependencies fail?",
    answer: "Wrap optional third-party widgets (recommendations, reviews, chat) behind timeouts, Error Boundaries, and client-side circuit breakers: if a non-critical API fails repeatedly (e.g., 3 consecutive 5xx responses), open the circuit for 60 seconds and immediately render cached/empty state without hammering the degraded service or blocking checkout.",
    keyTakeaway: "Isolate optional third-party features with timeouts and circuit breakers so non-critical outages never block core revenue paths."
  },
  {
    id: "frontend-hard-087",
    number: 87,
    topic: "Advanced Security & Isolation",
    question: "How does a Content Security Policy (CSP) stop XSS, and why is a Strict Nonce CSP superior to domain allowlists?",
    answer: "Domain allowlists (`script-src https://cdn.example.com`) are frequently bypassed via JSONP endpoints, open redirects, or user-uploaded scripts hosted on allowed CDNs/clouds. A Strict CSP replaces host allowlists with a per-request cryptographic random nonce (`'nonce-r4nd0m'`) plus `'strict-dynamic'`, allowing only server-blessed `<script nonce=\"...\">` tags (and scripts they dynamically load) while blocking all injected inline scripts and `eval()`.",
    code: `Content-Security-Policy:
  default-src 'self';
  script-src 'nonce-R8x2kP9q' 'strict-dynamic';
  object-src 'none';
  base-uri 'none';
  frame-ancestors 'none';`,
    language: "bash",
    keyTakeaway: "Use cryptographic per-request nonces with `'strict-dynamic'`, `object-src 'none'`, and `base-uri 'none'` instead of brittle host allowlists."
  },
  {
    id: "frontend-hard-088",
    number: 88,
    topic: "Advanced Security & Isolation",
    question: "Why should teams roll out strict CSP first using `Content-Security-Policy-Report-Only`?",
    answer: "Deploying a strict enforcing CSP directly in production can silently break critical payment widgets, analytics tags, or inline styles. `Content-Security-Policy-Report-Only` instructs browsers to execute normally while streaming JSON violation reports to your `report-to` / `report-uri` endpoint so you can audit and fix legitimate violations before enforcing.",
    code: `Content-Security-Policy-Report-Only: default-src 'self'; script-src 'nonce-abc123' 'strict-dynamic'; report-to csp-endpoint`,
    language: "bash",
    keyTakeaway: "Always validate new CSP policies in `Report-Only` telemetry mode before switching to enforcement."
  },
  {
    id: "frontend-hard-089",
    number: 89,
    topic: "Advanced Security & Isolation",
    question: "How does Subresource Integrity (SRI) protect against compromised third-party CDNs?",
    answer: "SRI attaches a cryptographic hash (`integrity=\"sha384-...\"`) to `<script>` and `<link rel=\"stylesheet\">` tags. Before executing the downloaded file, the browser hashes its bytes and aborts execution if the hash doesn't match—neutralizing supply-chain attacks where a public CDN file is tampered with. Cross-origin SRI requires `crossorigin=\"anonymous\"` so CORS allows reading the response.",
    code: `<script
  src="https://cdn.example.com/lib-2.1.0.min.js"
  integrity="sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC"
  crossorigin="anonymous">
</script>`,
    language: "html",
    keyTakeaway: "Use `integrity=\"sha384-...\"` with `crossorigin=\"anonymous\"` on all third-party CDN scripts and stylesheets."
  },
  {
    id: "frontend-hard-090",
    number: 90,
    topic: "Advanced Security & Isolation",
    question: "What are Trusted Types, and how do they eliminate DOM-based XSS across large engineering teams?",
    answer: "Even with code reviews, a single developer calling `el.innerHTML = str` can reintroduce DOM XSS. Enabling `Content-Security-Policy: require-trusted-types-for 'script'` locks down all DOM XSS sinks (`innerHTML`, `outerHTML`, `eval`, `script.src`) in the browser engine so they reject raw strings and only accept `TrustedHTML` / `TrustedScriptURL` objects created by audited sanitization policies.",
    code: `// Browser blocks raw string: el.innerHTML = rawStr -> TypeError!
const policy = window.trustedTypes.createPolicy("safeHtml", {
  createHTML: (dirty) => DOMPurify.sanitize(dirty)
});
el.innerHTML = policy.createHTML(untrustedInput);`,
    language: "javascript",
    keyTakeaway: "Trusted Types convert DOM XSS prevention from manual discipline into a browser-enforced type check at every dangerous sink."
  },
  {
    id: "frontend-hard-091",
    number: 91,
    topic: "Advanced Security & Isolation",
    question: "How do Fetch Metadata request headers (`Sec-Fetch-Site`, `Sec-Fetch-Mode`, `Sec-Fetch-Dest`) defend against CSRF and XS-Leaks?",
    answer: "Modern browsers automatically attach unforgeable `Sec-Fetch-*` headers to requests (`Sec-Fetch-Site: cross-site | same-origin | same-site | none`). Servers can inspect `Sec-Fetch-Site === 'cross-site'` alongside `Sec-Fetch-Mode !== 'navigate'` to reject unauthorized cross-site API/form mutations and prevent third-party sites from embedding private JSON/images.",
    code: `// Express middleware Resource Isolation check
function blockCrossSiteSubrequests(req, res, next) {
  const site = req.get("Sec-Fetch-Site");
  const mode = req.get("Sec-Fetch-Mode");
  if (site === "cross-site" && mode !== "navigate") {
    return res.status(403).end();
  }
  next();
}`,
    language: "javascript",
    keyTakeaway: "Enforce server-side Resource Isolation Policies using browser-guaranteed `Sec-Fetch-Site` and `Sec-Fetch-Mode` headers."
  },
  {
    id: "frontend-hard-092",
    number: 92,
    topic: "Advanced Security & Isolation",
    question: "What does the `Permissions-Policy` HTTP header control?",
    answer: "`Permissions-Policy` lets an origin explicitly disable powerful browser APIs (camera, microphone, geolocation, payment, USB) across the main document and any embedded `<iframe>`s—limiting the blast radius if a third-party ad or analytics script gets compromised.",
    code: `Permissions-Policy: camera=(), microphone=(), geolocation=(self), payment=()`,
    language: "bash",
    keyTakeaway: "Lock down unused hardware/sensor APIs at the HTTP header boundary with `Permissions-Policy`."
  },
  {
    id: "frontend-hard-093",
    number: 93,
    topic: "Advanced Security & Isolation",
    question: "Why is combining `sandbox=\"allow-scripts allow-same-origin\"` on an `<iframe>` dangerous for untrusted content?",
    answer: "If an embedded `<iframe>` on the same origin (or with `srcdoc`) has BOTH `allow-scripts` AND `allow-same-origin`, the untrusted script inside the iframe can access `window.parent.document`, remove its own `sandbox` attribute, and steal parent cookies/DOM! For untrusted user HTML/previews, omit `allow-same-origin` (giving it a unique opaque origin) or host it on a completely separate sandbox domain.",
    code: `<!-- Safe for untrusted preview: unique opaque origin, no parent access -->
<iframe sandbox="allow-scripts" srcdoc="<p>User HTML preview</p>"></iframe>`,
    language: "html",
    keyTakeaway: "Never grant both `allow-scripts` and `allow-same-origin` to untrusted iframe content."
  },
  {
    id: "frontend-hard-094",
    number: 94,
    topic: "Advanced Security & Isolation",
    question: "What is the Backend-for-Frontend (BFF) authentication pattern, and why do high-security SPAs prefer it?",
    answer: "Instead of sending OAuth access/refresh tokens to browser JavaScript (where XSS could steal them), the BFF pattern keeps all OAuth tokens strictly on a lightweight server/proxy on your same domain. The browser holds only an opaque `HttpOnly; Secure; SameSite=Lax` session cookie, and the BFF attaches the real `Authorization: Bearer ...` header when forwarding requests to downstream APIs.",
    keyTakeaway: "The BFF pattern keeps OAuth tokens completely out of the browser runtime while authenticating requests via `HttpOnly` cookies."
  },
  {
    id: "frontend-hard-095",
    number: 95,
    topic: "Advanced Security & Isolation",
    question: "What are Cross-Site Leaks (XS-Leaks), and how do `COOP` and `CORP` help mitigate them?",
    answer: "XS-Leaks abuse subtle browser side channels (iframe frame counts, cache timing, error events, `window.opener` navigation) to infer private state on another origin (e.g. 'is the user logged in?' or 'did search `?q=secret` return 0 results?'). `Cross-Origin-Opener-Policy: same-origin` severs cross-origin `window.opener` handles, `Cross-Origin-Resource-Policy: same-origin` blocks cross-site embedding, and `SameSite` cookies stop credentialed cross-site probes.",
    keyTakeaway: "Pair `COOP`, `CORP`, `SameSite` cookies, and `Sec-Fetch-Site` checks to close cross-origin side-channel leaks."
  },
  {
    id: "frontend-hard-096",
    number: 96,
    topic: "Advanced Security & Isolation",
    question: "Why is `base-uri 'none'` (or `'self'`) an often-overlooked critical directive in CSP?",
    answer: "If an attacker injects `<base href=\"https://evil.com/\">` via HTML injection (even without `<script>`), every subsequent relative `<script src=\"/app.js\">` or `<form action=\"/login\">` on the page resolves to `https://evil.com/app.js`! Setting `base-uri 'none'` or `'self'` in CSP blocks base-tag hijacking completely.",
    keyTakeaway: "Always include `base-uri 'none'` or `'self'` in CSP to stop HTML `<base>` tag hijacking."
  },
  {
    id: "frontend-hard-097",
    number: 97,
    topic: "Design Systems & A11y at Scale",
    question: "Explain the three-tier Design Token architecture (Primitive -> Semantic -> Component) for multi-brand design systems.",
    answer: "1) Primitive/Core tokens define raw values (`--blue-600: #2563eb`). 2) Semantic/Alias tokens encode intent (`--bg-surface-primary`, `--text-danger`) pointing to primitives—swapped cleanly for Dark Mode or Brand B themes. 3) Component tokens (`--btn-primary-bg: var(--bg-action-primary)`) allow targeted overrides without breaking global semantic meaning.",
    code: `:root {
  --palette-blue-600: #2563eb;
  --color-action-primary: var(--palette-blue-600);
  --btn-bg-primary: var(--color-action-primary);
}`,
    language: "css",
    keyTakeaway: "Separating Primitive, Semantic, and Component tokens enables effortless dark mode and multi-brand theming."
  },
  {
    id: "frontend-hard-098",
    number: 98,
    topic: "Design Systems & A11y at Scale",
    question: "How do you implement user-selectable dark/light themes in SSR apps without a Flash of Incorrect Theme (FOUC)?",
    answer: "If theme preference lives in `localStorage`, waiting for client hydration flashes the wrong light background first. Inject a tiny synchronous inline `<script>` inside `<head>` (authorized via CSP nonce/hash) that reads `localStorage` / `matchMedia` and sets `data-theme` on `<html>` BEFORE the browser paints `<body>`—or persist the choice in a cookie read during SSR.",
    code: `<head>
  <script>
    const t = localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.dataset.theme = t;
  </script>
</head>`,
    language: "html",
    keyTakeaway: "Apply `data-theme` synchronously in `<head>` (or via SSR cookie) before first paint to prevent theme flash."
  },
  {
    id: "frontend-hard-099",
    number: 99,
    topic: "Design Systems & A11y at Scale",
    question: "Why do modern design systems separate Headless UI behavior primitives from styled UI components?",
    answer: "Complex widgets (Combobox, DatePicker, Dialog, Popover) have intricate keyboard navigation, focus trapping, ARIA state machines, and collision positioning. Headless primitives (Radix UI, React Aria, Ark UI) encapsulate all accessibility/interaction logic with zero styling opinions, letting teams apply Tailwind, CSS Modules, or custom brand tokens freely.",
    keyTakeaway: "Headless primitives centralize hard ARIA/keyboard behavior while leaving visual styling 100% flexible."
  },
  {
    id: "frontend-hard-100",
    number: 100,
    topic: "Design Systems & A11y at Scale",
    question: "How do CSS Cascade Layers (`@layer`) eliminate specificity wars in large design systems?",
    answer: "Declaring `@layer reset, tokens, base, components, utilities;` at the top of CSS defines an explicit priority hierarchy regardless of selector specificity or import order. Any rule inside `utilities` overrides `components`, even if a component selector had higher ID/class specificity, removing the need for `!important` overrides.",
    code: `@layer reset, base, components, utilities;

@layer components {
  .card .title { color: slategray; } /* Specificity (0,2,0) */
}
@layer utilities {
  .text-red { color: crimson; } /* Wins because utilities layer > components layer */
}`,
    language: "css",
    keyTakeaway: "Cascade `@layer`s enforce predictable precedence by architectural layer rather than selector specificity hacks."
  },
  {
    id: "frontend-hard-101",
    number: 101,
    topic: "Design Systems & A11y at Scale",
    question: "How do you style Web Component Shadow DOM libraries cleanly while keeping style encapsulation?",
    answer: "Shadow DOM blocks external class selectors from leaking in, but CSS Custom Properties (`--ds-color-accent`) pierce the shadow boundary naturally for theming, and `::part(button)` lets hosts style explicitly exposed sub-elements. Constructable Stylesheets (`new CSSStyleSheet()` + `adoptedStyleSheets`) share one parsed stylesheet in memory across thousands of component instances.",
    code: `const sheet = new CSSStyleSheet();
sheet.replaceSync(":host { display: inline-flex; } button { background: var(--btn-bg, #111); }");
// Inside Custom Element constructor:
shadow.adoptedStyleSheets = [sheet];`,
    language: "javascript",
    keyTakeaway: "Combine Constructable Stylesheets (`adoptedStyleSheets`), CSS variables, and `::part()` for scalable Shadow DOM design systems."
  },
  {
    id: "frontend-hard-102",
    number: 102,
    topic: "Design Systems & A11y at Scale",
    question: "Compare Roving `tabindex` versus `aria-activedescendant` for keyboard navigation in composite widgets.",
    answer: "In Roving `tabindex` (toolbars, tabs, radio groups), only the active item has `tabindex=\"0\"` while siblings have `tabindex=\"-1\"`; arrow keys move actual DOM focus. In `aria-activedescendant` (searchable comboboxes, virtualized grids), DOM focus stays on the input/container while `aria-activedescendant=\"option-4\"` tells screen readers which virtual option is highlighted—essential when typing must continue uninterrupted.",
    keyTakeaway: "Use roving `tabindex` for menus/tabs/toolbars and `aria-activedescendant` when focus must remain on a text input."
  },
  {
    id: "frontend-hard-103",
    number: 103,
    topic: "Design Systems & A11y at Scale",
    question: "How do you support Windows High Contrast / `forced-colors: active` mode in a design system?",
    answer: "In Forced Colors mode, the OS overrides all author `background-color` and `box-shadow` declarations with user-chosen high-contrast palette colors. Never rely solely on `box-shadow` for button boundaries or focus rings—use explicit `border`s (or `transparent` borders that become visible in forced colors) and CSS system colors (`Canvas`, `CanvasText`, `Highlight`) inside `@media (forced-colors: active)`.",
    code: `.card {
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  border: 1px solid transparent; /* Becomes visible automatically in Forced Colors mode */
}
@media (forced-colors: active) {
  .selected-item { border-color: Highlight; }
}`,
    language: "css",
    keyTakeaway: "Pair `box-shadow` with `border: 1px solid transparent` and test `@media (forced-colors: active)` so UI borders never vanish."
  },
  {
    id: "frontend-hard-104",
    number: 104,
    topic: "Design Systems & A11y at Scale",
    question: "How do design system teams ship breaking API changes safely across dozens of consuming apps?",
    answer: "Follow SemVer strictly: 1) Introduce new APIs additively while keeping old props deprecated with dev-mode console warnings (`console.warn` stripped in prod); 2) Provide automated AST codemods (e.g., via `jscodeshift`) to migrate JSX props/imports automatically across repos; and 3) Batch breaking removals into scheduled major releases with clear migration guides.",
    keyTakeaway: "Combine additive deprecations, dev-only warnings, and automated `jscodeshift` codemods for painless major upgrades."
  },
  {
    id: "frontend-hard-105",
    number: 105,
    topic: "Design Systems & A11y at Scale",
    question: "How do you automate design system & accessibility governance across an organization?",
    answer: "Enforce standards via automated CI gates rather than manual PR nitpicks: custom ESLint rules banning raw `<div onClick>` or unapproved internal imports, Stylelint rules disallowing hardcoded hex colors outside token variables, Storybook + `axe-core` + Chromatic visual tests per PR, and `exports` maps in `package.json` blocking private internal file imports.",
    code: `{
  "name": "@acme/design-system",
  "exports": {
    ".": "./dist/index.js",
    "./tokens.css": "./dist/tokens.css"
  }
}`,
    language: "json",
    keyTakeaway: "Bake design tokens, tree-shaking entrypoints, ESLint a11y rules, and visual/axe checks directly into CI pipelines."
  }
];

