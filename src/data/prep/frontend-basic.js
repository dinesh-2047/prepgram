export const QUESTIONS = [
  {
    id: "frontend-basic-001",
    number: 1,
    topic: "Browser & Rendering",
    question: "What are the main processes in a modern multi-process browser architecture?",
    answer: "Modern browsers like Chromium separate work into isolated OS processes for stability and security. The Browser process manages the UI (address bar, tabs, bookmarks) and coordinates storage; each tab or origin typically gets its own sandboxed Renderer process running the JS engine and layout engine; the Network process handles HTTP/DNS/TLS; and the GPU process composites layers onto the screen.",
    keyTakeaway: "Multi-process isolation prevents a crash or exploit in one tab from taking down the entire browser."
  },
  {
    id: "frontend-basic-002",
    number: 2,
    topic: "Browser & Rendering",
    question: "What work runs on the browser's main thread inside a Renderer process?",
    answer: "The main thread handles HTML parsing, CSS parsing, style calculation, layout (geometry), painting, and all JavaScript execution (except Web Workers). Because JavaScript and rendering share this single thread, long-running JS tasks block user input and frame rendering, causing jank.",
    keyTakeaway: "JS execution, DOM updates, style calculation, layout, and paint all share the single main thread."
  },
  {
    id: "frontend-basic-003",
    number: 3,
    topic: "Browser & Rendering",
    question: "What is the difference between the DOM and the BOM?",
    answer: "The DOM (Document Object Model) represents the parsed HTML page as a tree of nodes accessed via `document`, allowing scripts to read and mutate page content. The BOM (Browser Object Model) exposes browser-level APIs outside the document itself via `window`, including `navigator`, `location`, `history`, `screen`, and timers like `setTimeout`.",
    code: `// DOM: interacting with the HTML document tree
const title = document.querySelector("h1");
title.textContent = "Welcome";

// BOM: interacting with the browser environment
console.log(window.location.href);
console.log(navigator.userAgent);`,
    language: "javascript",
    keyTakeaway: "The DOM models the document (`document`), while the BOM models the browser window and environment (`window`)."
  },
  {
    id: "frontend-basic-004",
    number: 4,
    topic: "Browser & Rendering",
    question: "How does a browser convert raw HTML bytes into the DOM tree?",
    answer: "The browser decodes raw bytes into characters using the character encoding (such as UTF-8), tokenizes the characters into start/end tags and text tokens, converts tokens into DOM Node objects, and builds the hierarchical DOM tree by tracking open elements on a stack.",
    keyTakeaway: "HTML goes through bytes -> characters -> tokens -> nodes -> DOM tree."
  },
  {
    id: "frontend-basic-005",
    number: 5,
    topic: "Browser & Rendering",
    question: "Why is CSS considered render-blocking by default?",
    answer: "The browser will not paint pixels to the screen until it finishes downloading and parsing all stylesheets in the `<head>` into the CSSOM. Rendering without CSS would cause a Flash of Unstyled Content (FOUC) and force expensive re-layouts once styles arrive.",
    code: `<!-- Render-blocking: browser waits before first paint -->
<link rel="stylesheet" href="/styles/main.css" />

<!-- Only blocks rendering when media query matches -->
<link rel="stylesheet" href="/styles/print.css" media="print" />`,
    language: "html",
    keyTakeaway: "Browsers wait for CSSOM construction before painting to avoid FOUC; non-matching `media` queries make a stylesheet non-blocking."
  },
  {
    id: "frontend-basic-006",
    number: 6,
    topic: "Browser & Rendering",
    question: "What is the Render Tree, and which elements are excluded from it?",
    answer: "The Render Tree combines the DOM and CSSOM and contains only the nodes required to visually render the page. Elements with `display: none` and non-visual tags like `<head>`, `<meta>`, and `<script>` are omitted completely, whereas elements with `visibility: hidden` or `opacity: 0` remain in the Render Tree because they still occupy layout space.",
    code: `.hidden-removed {
  display: none;       /* Excluded from Render Tree */
}
.invisible-space {
  visibility: hidden;  /* Included in Render Tree, occupies space */
}`,
    language: "css",
    keyTakeaway: "`display: none` removes nodes from the Render Tree; `visibility: hidden` keeps them in layout."
  },
  {
    id: "frontend-basic-007",
    number: 7,
    topic: "Browser & Rendering",
    question: "How do `<script>`, `<script async>`, and `<script defer>` differ during HTML parsing?",
    answer: "A standard `<script>` halts HTML parsing immediately while the script downloads and executes. `<script async>` downloads in parallel with HTML parsing and executes as soon as it finishes, pausing parsing at an unpredictable time (order is not guaranteed). `<script defer>` downloads in parallel and executes in document order after HTML parsing completes, right before `DOMContentLoaded`.",
    code: `<script src="blocking.js"></script>
<script async src="analytics.js"></script>
<script defer src="app.js"></script>`,
    language: "html",
    keyTakeaway: "Use `defer` for application scripts that depend on the DOM or order; use `async` for independent scripts like analytics."
  },
  {
    id: "frontend-basic-008",
    number: 8,
    topic: "Browser & Rendering",
    question: "What special behaviors does `<script type=\"module\">` have compared to a classic script?",
    answer: "ES module scripts are deferred by default (they do not block HTML parsing and execute in order before `DOMContentLoaded`), always run in strict mode, have module-level scope instead of polluting `window`, and require CORS headers when loaded cross-origin.",
    code: `<script type="module" src="/src/main.js"></script>
<!-- Inline modules are also deferred relative to the DOM -->
<script type="module">
  import { init } from "/src/init.js";
  init();
</script>`,
    language: "html",
    keyTakeaway: "`type=\"module\"` gives you `defer`-like loading, strict mode, isolated scope, and native `import`/`export`."
  },
  {
    id: "frontend-basic-009",
    number: 9,
    topic: "Browser & Rendering",
    question: "What is the difference between the `DOMContentLoaded` and `load` events?",
    answer: "`DOMContentLoaded` fires on `document` as soon as the HTML is completely parsed and deferred scripts have executed, without waiting for images, stylesheets, or subframes. `window`'s `load` event fires only after every subresource (images, CSS, iframes, fonts) has finished loading.",
    code: `document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM is ready for querying");
});

window.addEventListener("load", () => {
  console.log("All images and external assets finished loading");
});`,
    language: "javascript",
    keyTakeaway: "Use `DOMContentLoaded` to initialize UI logic early; `load` waits for all external media and stylesheets."
  },
  {
    id: "frontend-basic-010",
    number: 10,
    topic: "Browser & Rendering",
    question: "Why is `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">` essential for responsive sites?",
    answer: "Without a viewport meta tag, mobile browsers simulate a wide desktop viewport (typically 980px) and shrink the entire page down to fit the phone screen, breaking responsive breakpoints and making text tiny. Setting `width=device-width` matches CSS pixels to the device's logical width.",
    code: `<meta name="viewport" content="width=device-width, initial-scale=1" />`,
    language: "html",
    keyTakeaway: "The viewport meta tag tells mobile browsers to use device-width CSS pixels instead of zooming out from a ~980px desktop canvas."
  },
  {
    id: "frontend-basic-011",
    number: 11,
    topic: "Browser & Rendering",
    question: "What is the purpose of `<!DOCTYPE html>`, and what happens if you omit it?",
    answer: "`<!DOCTYPE html>` instructs the browser to render the page in Standards Mode following modern HTML and CSS specifications. Omitting it triggers Quirks Mode, where the browser emulates legacy 1990s box-model and layout bugs for backward compatibility.",
    code: `<!DOCTYPE html>
<html lang="en">
  <head><title>Standards Mode</title></head>
  <body></body>
</html>`,
    language: "html",
    keyTakeaway: "Always put `<!DOCTYPE html>` on line 1 to prevent Quirks Mode layout inconsistencies."
  },
  {
    id: "frontend-basic-012",
    number: 12,
    topic: "Browser & Rendering",
    question: "Which Browser DevTools panels are most useful for diagnosing basic frontend issues?",
    answer: "The Elements panel inspects live DOM nodes and computed CSS cascade rules; Console shows runtime logs and uncaught errors; Network records HTTP requests, status codes, headers, and waterfall timings; Sources sets JS breakpoints; and Application inspects `localStorage`, cookies, and session storage.",
    keyTakeaway: "Use Elements for CSS/DOM, Network for API/asset timings, Console/Sources for JS debugging, and Application for storage."
  },
  {
    id: "frontend-basic-013",
    number: 13,
    topic: "HTTP & Networking",
    question: "What happens step by step when a user enters a URL and presses Enter?",
    answer: "The browser parses the URL, checks caches, resolves the domain name to an IP via DNS, opens a TCP connection (3-way handshake), negotiates TLS encryption for HTTPS, sends an HTTP request, receives the HTTP response, and then parses HTML/CSS/JS to render the page.",
    keyTakeaway: "URL navigation flows through Cache check -> DNS -> TCP -> TLS -> HTTP Request/Response -> Parsing & Rendering."
  },
  {
    id: "frontend-basic-014",
    number: 14,
    topic: "HTTP & Networking",
    question: "How do HTTP/1.1, HTTP/2, and HTTP/3 differ for frontend loading performance?",
    answer: "HTTP/1.1 allows one active request per TCP connection, forcing browsers to open ~6 parallel connections per origin and encouraging domain sharding. HTTP/2 introduces binary framing, header compression (HPACK), and multiplexing many streams over one TCP connection. HTTP/3 runs over QUIC (UDP) to eliminate TCP-level head-of-line blocking when packets drop.",
    keyTakeaway: "HTTP/2 multiplexes requests over a single connection; HTTP/3 uses QUIC to avoid TCP packet-loss stalls."
  },
  {
    id: "frontend-basic-015",
    number: 15,
    topic: "HTTP & Networking",
    question: "What makes an HTTP method 'safe' or 'idempotent', and how do PUT, PATCH, and POST compare?",
    answer: "A safe method (`GET`, `HEAD`, `OPTIONS`) does not modify server state. An idempotent method (`GET`, `PUT`, `DELETE`) produces the same server state whether called once or multiple times. `POST` creates or triggers non-idempotent actions; `PUT` replaces a target resource entirely; `PATCH` applies a partial update.",
    keyTakeaway: "`GET` is safe and idempotent; `PUT` and `DELETE` are idempotent; `POST` (and typically `PATCH`) are not guaranteed to be idempotent."
  },
  {
    id: "frontend-basic-016",
    number: 16,
    topic: "HTTP & Networking",
    question: "What do HTTP status code categories 2xx, 3xx, 4xx, and 5xx signify, and how do 401 and 403 differ?",
    answer: "2xx indicates success (`200 OK`, `201 Created`, `204 No Content`); 3xx indicates redirection or cache validation (`301` permanent, `302` temporary, `304 Not Modified`); 4xx indicates client errors; and 5xx indicates server failures (`500`, `502`, `503`). `401 Unauthorized` means missing or invalid authentication credentials, whereas `403 Forbidden` means the user is authenticated but lacks permission.",
    keyTakeaway: "`401` means unauthenticated (who are you?); `403` means unauthorized (I know who you are, but you cannot access this)."
  },
  {
    id: "frontend-basic-017",
    number: 17,
    topic: "HTTP & Networking",
    question: "What roles do `Content-Type` and `Accept` headers play in an HTTP transaction?",
    answer: "`Content-Type` tells the recipient the media type of the request or response body (for example `application/json; charset=utf-8`), so parsers decode it accurately. `Accept` is sent by the client to negotiate which response formats it prefers (such as `application/json`).",
    code: `await fetch("/api/profile", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json"
  },
  body: JSON.stringify({ name: "Priya" })
});`,
    language: "javascript",
    keyTakeaway: "`Content-Type` describes the payload being sent; `Accept` declares the format the client wants back."
  },
  {
    id: "frontend-basic-018",
    number: 18,
    topic: "HTTP & Networking",
    question: "When should an API request use path parameters, query parameters, or a request body?",
    answer: "Path parameters (`/users/42`) identify a specific resource. Query parameters (`?role=admin&page=2`) filter, sort, or paginate a collection and are visible in URLs and browser history. A request body carries structured or sensitive data for `POST`/`PUT`/`PATCH` mutations because `GET` requests should not have bodies.",
    keyTakeaway: "Use path params for resource identity, query params for filtering/sorting, and request bodies for mutation payloads."
  },
  {
    id: "frontend-basic-019",
    number: 19,
    topic: "HTTP & Networking",
    question: "What defines an 'origin' under the Same-Origin Policy (SOP)?",
    answer: "An origin is the exact combination of three parts: scheme (protocol), host (domain), and port. Two URLs share the same origin only if all three match identically. Changing `http` to `https`, `app.example.com` to `api.example.com`, or `:3000` to `:8080` makes them cross-origin.",
    code: `// Base: https://example.com:443/app
// https://example.com/api       -> Same origin (default HTTPS port is 443)
// http://example.com/api        -> Cross-origin (scheme differs)
// https://api.example.com/api   -> Cross-origin (subdomain differs)
// https://example.com:8443/api  -> Cross-origin (port differs)`,
    language: "javascript",
    keyTakeaway: "Same origin requires identical scheme, host, and port."
  },
  {
    id: "frontend-basic-020",
    number: 20,
    topic: "HTTP & Networking",
    question: "What is CORS, and why do CORS errors happen in browsers but not in Postman or `curl`?",
    answer: "CORS (Cross-Origin Resource Sharing) is a browser-enforced relaxation of the Same-Origin Policy. By default, browsers block frontend JS from reading responses from another origin unless the server returns explicit `Access-Control-Allow-*` headers. Non-browser tools like `curl` and Postman do not enforce browser Same-Origin Policy.",
    keyTakeaway: "CORS is a browser security check controlled by server response headers; tools like `curl` ignore it."
  },
  {
    id: "frontend-basic-021",
    number: 21,
    topic: "HTTP & Networking",
    question: "When does a browser send a CORS preflight (`OPTIONS`) request?",
    answer: "Browsers send an automatic `OPTIONS` preflight request before cross-origin requests that are not 'simple'—for example, `PUT`/`DELETE` methods, custom headers like `Authorization`, or `Content-Type: application/json`. The server must approve the method and headers via `Access-Control-Allow-Methods` and `Access-Control-Allow-Headers` before the actual request runs.",
    code: `// Triggers a preflight OPTIONS request because of Content-Type & Authorization
fetch("https://api.example.com/orders", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer token123"
  },
  body: JSON.stringify({ item: "book" })
});`,
    language: "javascript",
    keyTakeaway: "Non-simple methods or headers like `Authorization` and `application/json` trigger an `OPTIONS` preflight check."
  },
  {
    id: "frontend-basic-022",
    number: 22,
    topic: "HTTP & Networking",
    question: "What is required to send cookies or credentials on a cross-origin `fetch()` request?",
    answer: "On the client, `fetch` must pass `credentials: \"include\"`. On the server, the response must include `Access-Control-Allow-Credentials: true` AND `Access-Control-Allow-Origin` must specify the exact requesting origin—browsers reject wildcard `*` when credentials are included.",
    code: `// Client
fetch("https://api.example.com/me", {
  credentials: "include"
});

// Required Server Response Headers:
// Access-Control-Allow-Origin: https://app.example.com
// Access-Control-Allow-Credentials: true`,
    language: "javascript",
    keyTakeaway: "Credentialed CORS requires `credentials: \"include\"`, `Access-Control-Allow-Credentials: true`, and an explicit origin (never `*`)."
  },
  {
    id: "frontend-basic-023",
    number: 23,
    topic: "HTTP & Networking",
    question: "Why is HTTPS important for modern frontend features, and what is mixed content?",
    answer: "HTTPS encrypts traffic via TLS, preventing eavesdropping and tampering, and is required by browsers to unlock powerful APIs like Service Workers, Geolocation, Clipboard, and Web Crypto. Mixed content occurs when an HTTPS page loads subresources (scripts, images, XHR) over unencrypted `http://`, which browsers block or warn against.",
    keyTakeaway: "HTTPS is mandatory for secure transport and modern Web APIs; avoid `http://` subresources on HTTPS pages."
  },
  {
    id: "frontend-basic-024",
    number: 24,
    topic: "HTTP & Networking",
    question: "How does a Content Delivery Network (CDN) speed up frontend delivery?",
    answer: "A CDN caches static assets (HTML, JS bundles, CSS, images, fonts) on geographically distributed edge servers close to users. Serving files from a nearby edge node dramatically reduces network round-trip latency (TTFB) and offloads traffic from the origin server.",
    keyTakeaway: "CDNs reduce latency by serving cached static assets from edge locations physically close to the user."
  },
  {
    id: "frontend-basic-025",
    number: 25,
    topic: "HTTP & Networking",
    question: "What is the difference between a `301 Moved Permanently` and a `302 Found` redirect?",
    answer: "`301` signals a permanent URL move, so browsers cache the redirect aggressively and search engines transfer SEO ranking to the new URL. `302` signals a temporary redirect, meaning clients and search engines should keep requesting the original URL in the future.",
    keyTakeaway: "Use `301` for permanent canonical URL changes (cached by browsers) and `302` for temporary redirects."
  },
  {
    id: "frontend-basic-026",
    number: 26,
    topic: "Client Storage & Cookies",
    question: "Compare `localStorage`, `sessionStorage`, and HTTP Cookies.",
    answer: "`localStorage` (~5–10 MB per origin) persists across browser restarts and is shared across all tabs of the same origin. `sessionStorage` (~5–10 MB) is isolated to a single tab and cleared when the tab closes. Cookies (~4 KB each) can expire via `Max-Age`/`Expires`, can be marked `HttpOnly`, and are automatically attached to matching HTTP requests.",
    keyTakeaway: "Use `localStorage` for persistent preferences, `sessionStorage` for per-tab state, and cookies for server-readable auth/session data."
  },
  {
    id: "frontend-basic-027",
    number: 27,
    topic: "Client Storage & Cookies",
    question: "What are the pitfalls of storing objects in `localStorage`?",
    answer: "`localStorage` only stores UTF-16 strings synchronously on the main thread. Writing an object directly coerces it to `\"[object Object]\"`, so you must serialize with `JSON.stringify` and wrap `JSON.parse` in `try/catch` to handle corrupted data, missing keys, or `QuotaExceededError` in restricted storage environments.",
    code: `function savePrefs(prefs) {
  try {
    localStorage.setItem("prefs", JSON.stringify(prefs));
  } catch (err) {
    console.warn("Storage unavailable or quota exceeded", err);
  }
}

function loadPrefs() {
  try {
    return JSON.parse(localStorage.getItem("prefs")) ?? {};
  } catch {
    return {};
  }
}`,
    language: "javascript",
    keyTakeaway: "Always serialize with JSON and guard `localStorage` calls with `try/catch` for parse errors and quota exceptions."
  },
  {
    id: "frontend-basic-028",
    number: 28,
    topic: "Client Storage & Cookies",
    question: "How can two browser tabs on the same origin detect changes made to `localStorage`?",
    answer: "When one tab updates or removes a `localStorage` key, the browser fires a `storage` event on `window` in all OTHER open tabs of the same origin (not the tab that made the change). The event object exposes `key`, `oldValue`, `newValue`, and `url`.",
    code: `window.addEventListener("storage", (event) => {
  if (event.key === "theme") {
    document.documentElement.dataset.theme = event.newValue || "light";
  }
});`,
    language: "javascript",
    keyTakeaway: "The `storage` event synchronizes `localStorage` mutations across other open tabs of the same origin."
  },
  {
    id: "frontend-basic-029",
    number: 29,
    topic: "Client Storage & Cookies",
    question: "What do the `HttpOnly`, `Secure`, and `SameSite` cookie attributes control?",
    answer: "`HttpOnly` prevents client-side JavaScript (`document.cookie`) from reading the cookie, mitigating token theft via XSS. `Secure` ensures the cookie is sent only over HTTPS. `SameSite` (`Strict`, `Lax`, or `None`) restricts whether cookies are sent on cross-site requests, defending against CSRF.",
    code: `Set-Cookie: sid=abc123; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=86400`,
    language: "bash",
    keyTakeaway: "Session cookies should always set `HttpOnly`, `Secure`, and an appropriate `SameSite` policy."
  },
  {
    id: "frontend-basic-030",
    number: 30,
    topic: "Client Storage & Cookies",
    question: "Why is storing authentication JWTs in `localStorage` discouraged compared to `HttpOnly` cookies?",
    answer: "Any third-party script or XSS vulnerability on the page can execute `localStorage.getItem('token')` and exfiltrate the JWT to an attacker's server. An `HttpOnly` cookie is completely inaccessible to `document.cookie` and JavaScript, limiting exposure if XSS occurs (though you still must defend against CSRF).",
    keyTakeaway: "`localStorage` is readable by any JS running on the origin; `HttpOnly` cookies shield session tokens from XSS script access."
  },
  {
    id: "frontend-basic-031",
    number: 31,
    topic: "Client Storage & Cookies",
    question: "When should you choose IndexedDB over `localStorage`?",
    answer: "Choose IndexedDB when storing large datasets (tens or hundreds of megabytes), structured objects, Blobs/Files, or data requiring indexed queries. Unlike `localStorage`'s 5–10 MB string-only synchronous API that blocks the main thread, IndexedDB is asynchronous and transactional.",
    keyTakeaway: "IndexedDB handles large, structured, or binary data asynchronously without blocking the main thread."
  },
  {
    id: "frontend-basic-032",
    number: 32,
    topic: "Client Storage & Cookies",
    question: "What is the difference between `SameSite=Strict`, `SameSite=Lax`, and `SameSite=None` on cookies?",
    answer: "`SameSite=Strict` never sends the cookie on cross-site requests, even when following a link. `SameSite=Lax` (the modern browser default) withholds cookies on cross-site subrequests/POSTs but sends them on safe top-level navigations like clicking an external link. `SameSite=None` sends cookies in all cross-site contexts and requires `Secure`.",
    keyTakeaway: "`SameSite=Lax` protects mutations from CSRF while preserving logged-in navigation when clicking external links."
  },
  {
    id: "frontend-basic-033",
    number: 33,
    topic: "Client Storage & Cookies",
    question: "How does Incognito / Private Browsing affect client-side storage?",
    answer: "In private browsing, browsers create a fresh, ephemeral storage partition isolated from the user's normal profile. `localStorage`, `sessionStorage`, IndexedDB, and cookies work during the session (often with tighter quotas) and are wiped once all private windows close.",
    keyTakeaway: "Private mode starts with empty storage and discards all stored site data when the private session ends."
  },
  {
    id: "frontend-basic-034",
    number: 34,
    topic: "Client Storage & Cookies",
    question: "Why might storing UI filter/search state in URL query parameters be better than `localStorage`?",
    answer: "URL query parameters (`?sort=price&page=3`) make application state bookmarkable, shareable via links, and compatible with the browser's Back and Forward buttons. `localStorage` is local to one browser profile and invisible in shared links.",
    code: `const params = new URLSearchParams(window.location.search);
params.set("category", "laptops");
params.set("page", "2");
history.replaceState(null, "", \`?\${params.toString()}\`);`,
    language: "javascript",
    keyTakeaway: "URL query parameters preserve shareability, deep-linking, and browser history navigation."
  },
  {
    id: "frontend-basic-035",
    number: 35,
    topic: "Client Storage & Cookies",
    question: "What happens if a cookie omits both `Expires` and `Max-Age`?",
    answer: "It becomes a session cookie, meaning the browser deletes it when the browser process shuts down (though note that some browsers with 'Continue where you left off' tab-restore settings may preserve session cookies across restarts).",
    keyTakeaway: "Cookies without `Expires` or `Max-Age` are session cookies tied to the browser session lifetime."
  },
  {
    id: "frontend-basic-036",
    number: 36,
    topic: "Client Storage & Cookies",
    question: "How do third-party cookies differ from first-party cookies, and why are browsers restricting them?",
    answer: "First-party cookies are set by the domain shown in the address bar, whereas third-party cookies are set by external domains embedded via iframes, ads, or tracking pixels. Browsers block or partition third-party cookies to prevent cross-site user tracking without consent.",
    keyTakeaway: "Third-party cookies originate from embedded cross-site domains and are increasingly blocked by browsers for privacy."
  },
  {
    id: "frontend-basic-037",
    number: 37,
    topic: "DOM & Events",
    question: "What is the difference between `querySelectorAll` and `getElementsByClassName`?",
    answer: "`querySelectorAll` accepts any CSS selector and returns a static `NodeList` snapshot (with `.forEach()` support) that does not change if matching DOM elements are added later. `getElementsByClassName` returns a live `HTMLCollection` that automatically updates whenever the DOM mutates.",
    code: `const staticList = document.querySelectorAll(".card"); // Static NodeList
const liveList = document.getElementsByClassName("card"); // Live HTMLCollection

const el = document.createElement("div");
el.className = "card";
document.body.appendChild(el);

console.log(staticList.length); // Unchanged
console.log(liveList.length);   // Incremented by 1`,
    language: "javascript",
    keyTakeaway: "`querySelectorAll` returns a static `NodeList`; `getElementsBy*` returns a live `HTMLCollection`."
  },
  {
    id: "frontend-basic-038",
    number: 38,
    topic: "DOM & Events",
    question: "How do `textContent`, `innerText`, and `innerHTML` differ?",
    answer: "`textContent` returns all raw text inside a node quickly without parsing HTML or triggering layout. `innerText` respects CSS visibility/styling (ignoring `display: none` text) and triggers a layout calculation. `innerHTML` parses HTML markup strings, which creates XSS vulnerabilities if given untrusted input.",
    code: `const box = document.querySelector("#msg");
// Safe for user-supplied strings:
box.textContent = userInput;
// Unsafe if userInput contains <img src=x onerror=alert(1)>:
// box.innerHTML = userInput;`,
    language: "javascript",
    keyTakeaway: "Prefer `textContent` for plain text (fast and XSS-safe); avoid `innerHTML` with untrusted strings."
  },
  {
    id: "frontend-basic-039",
    number: 39,
    topic: "DOM & Events",
    question: "Why use `DocumentFragment` when inserting many newly created DOM elements?",
    answer: "Appending 500 elements one by one directly into the live DOM can trigger repeated style recalculations and layout work. Building nodes inside a lightweight `DocumentFragment` and appending the fragment once performs a single DOM insertion.",
    code: `const fragment = document.createDocumentFragment();
for (let i = 0; i < 100; i++) {
  const li = document.createElement("li");
  li.textContent = \`Item \${i + 1}\`;
  fragment.appendChild(li);
}
document.querySelector("ul").appendChild(fragment);`,
    language: "javascript",
    keyTakeaway: "`DocumentFragment` batches offscreen DOM construction into a single live DOM insertion."
  },
  {
    id: "frontend-basic-040",
    number: 40,
    topic: "DOM & Events",
    question: "Explain the three phases of DOM event propagation.",
    answer: "When an event occurs, it travels in three phases: 1) Capturing phase (from `window` down through ancestors toward the target), 2) Target phase (at the element where the event originated), and 3) Bubbling phase (back up from the target to `window`). Listeners default to the bubbling phase unless `{ capture: true }` is passed.",
    code: `parent.addEventListener("click", () => console.log("1. Capture"), { capture: true });
parent.addEventListener("click", () => console.log("2. Bubble"));`,
    language: "javascript",
    keyTakeaway: "DOM events flow down during capture, hit the target, and bubble back up unless stopped."
  },
  {
    id: "frontend-basic-041",
    number: 41,
    topic: "DOM & Events",
    question: "What is event delegation, and why is it useful?",
    answer: "Event delegation attaches a single listener to a common parent container instead of attaching individual listeners to dozens or thousands of child elements. Because events bubble, the parent inspects `event.target.closest(selector)` to identify the clicked item, saving memory and automatically handling dynamically added children.",
    code: `document.querySelector("#todo-list").addEventListener("click", (e) => {
  const deleteBtn = e.target.closest("[data-action='delete']");
  if (!deleteBtn) return;
  deleteBtn.closest("li").remove();
});`,
    language: "javascript",
    keyTakeaway: "Event delegation reduces listener memory overhead and works automatically for dynamically inserted child nodes."
  },
  {
    id: "frontend-basic-042",
    number: 42,
    topic: "DOM & Events",
    question: "What is the difference between `event.target` and `event.currentTarget`?",
    answer: "`event.target` is the deepest DOM element that originally triggered the event (such as an `<i>` icon inside a `<button>`). `event.currentTarget` is the element to which the executing event listener is actually attached.",
    code: `button.addEventListener("click", (e) => {
  console.log(e.target);        // Could be <span> inside <button>
  console.log(e.currentTarget); // Always <button>
});`,
    language: "javascript",
    keyTakeaway: "`target` is where the event started; `currentTarget` is where the listener is bound."
  },
  {
    id: "frontend-basic-043",
    number: 43,
    topic: "DOM & Events",
    question: "Compare `event.preventDefault()`, `event.stopPropagation()`, and `event.stopImmediatePropagation()`.",
    answer: "`preventDefault()` cancels the browser's built-in action (such as form submission or link navigation) without stopping bubbling. `stopPropagation()` stops the event from bubbling/capturing to parent/child listeners. `stopImmediatePropagation()` stops propagation AND prevents any remaining listeners on the same element from running.",
    keyTakeaway: "`preventDefault()` cancels default browser behavior; `stopPropagation()` halts DOM traversal."
  },
  {
    id: "frontend-basic-044",
    number: 44,
    topic: "DOM & Events",
    question: "What do passive event listeners (`{ passive: true }`) improve?",
    answer: "For `touchstart`, `touchmove`, and `wheel` events, the browser normally waits for JS handlers to finish before scrolling in case `preventDefault()` is called. Passing `{ passive: true }` promises the browser you will never call `preventDefault()`, allowing smooth scrolling immediately on the compositor thread.",
    code: `window.addEventListener("touchstart", onTouch, { passive: true });`,
    language: "javascript",
    keyTakeaway: "`{ passive: true }` eliminates scroll-start delays by guaranteeing the handler will not call `preventDefault()`."
  },
  {
    id: "frontend-basic-045",
    number: 45,
    topic: "DOM & Events",
    question: "How do `data-*` attributes and `element.dataset` work?",
    answer: "Custom `data-*` HTML attributes store non-visual metadata on DOM elements without inventing non-standard attributes. In JavaScript, `element.dataset` exposes them as camelCased properties (`data-user-id` becomes `el.dataset.userId`).",
    code: `<button id="buy" data-product-id="42" data-currency="USD">Buy</button>
<script>
  const btn = document.getElementById("buy");
  console.log(btn.dataset.productId); // "42"
</script>`,
    language: "html",
    keyTakeaway: "Kebab-case `data-*` attributes map to camelCase keys on `element.dataset`."
  },
  {
    id: "frontend-basic-046",
    number: 46,
    topic: "DOM & Events",
    question: "What does `element.getBoundingClientRect()` return?",
    answer: "It returns a `DOMRect` object containing an element's rendered size (`width`, `height`) and its position (`top`, `right`, `bottom`, `left`, `x`, `y`) relative to the current browser viewport (not the full document), taking CSS transforms into account.",
    code: `const rect = card.getBoundingClientRect();
const isInViewport = rect.top >= 0 && rect.bottom <= window.innerHeight;`,
    language: "javascript",
    keyTakeaway: "`getBoundingClientRect()` gives viewport-relative coordinates and dimensions of an element."
  },
  {
    id: "frontend-basic-047",
    number: 47,
    topic: "DOM & Events",
    question: "How does the `FormData` API simplify reading HTML form values?",
    answer: "Passing a `<form>` element to `new FormData(form)` automatically collects all named inputs (`name` attribute), checkboxes, selects, and file uploads into an iterable key-value collection without manually querying every input field.",
    code: `form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.currentTarget));
  console.log(data);
});`,
    language: "javascript",
    keyTakeaway: "`new FormData(form)` extracts all named form fields cleanly and supports multipart file uploads."
  },
  {
    id: "frontend-basic-048",
    number: 48,
    topic: "DOM & Events",
    question: "What is the difference between the `input` and `change` events on form fields?",
    answer: "The `input` event fires synchronously on every keystroke, paste, or value change immediately. The `change` event on text inputs fires only after the user commits the value and the input loses focus (blur), though on `<select>` or `<input type=\"checkbox\">` it fires immediately upon selection.",
    keyTakeaway: "Use `input` for real-time search/validation as the user types, and `change` for committed field changes."
  },
  {
    id: "frontend-basic-049",
    number: 49,
    topic: "DOM & Events",
    question: "How do you dispatch a custom DOM event with payload data?",
    answer: "Create an instance of `CustomEvent` with an event name and options `{ detail: payload, bubbles: true }`, then call `element.dispatchEvent(event)`. Listeners read the payload via `event.detail`.",
    code: `el.dispatchEvent(new CustomEvent("cart:updated", {
  detail: { count: 3 },
  bubbles: true
}));

document.addEventListener("cart:updated", (e) => {
  console.log("Cart items:", e.detail.count);
});`,
    language: "javascript",
    keyTakeaway: "`CustomEvent` carries structured payloads in `event.detail` and bubbles only if `bubbles: true` is set."
  },
  {
    id: "frontend-basic-050",
    number: 50,
    topic: "Responsive Design & CSS",
    question: "What is the mobile-first approach in responsive CSS?",
    answer: "Mobile-first writes base CSS rules for narrow screens by default (single-column layout, smaller assets) and progressively enhances layouts for larger viewports using `@media (min-width: ...)` queries. This usually results in leaner CSS and fewer overrides on mobile devices.",
    code: `.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}`,
    language: "css",
    keyTakeaway: "Mobile-first styles small screens as the baseline and scales up with `min-width` media queries."
  },
  {
    id: "frontend-basic-051",
    number: 51,
    topic: "Responsive Design & CSS",
    question: "Why do most CSS resets include `box-sizing: border-box`?",
    answer: "Under the default `content-box`, setting `width: 300px` plus `padding: 20px` and `border: 2px` makes the element 344px wide, often breaking grid and percentage layouts. `border-box` includes padding and border inside the declared `width` and `height`.",
    code: `*, *::before, *::after {
  box-sizing: border-box;
}`,
    language: "css",
    keyTakeaway: "`box-sizing: border-box` keeps declared widths predictable by absorbing padding and borders inside `width`."
  },
  {
    id: "frontend-basic-052",
    number: 52,
    topic: "Responsive Design & CSS",
    question: "How do `px`, `em`, `rem`, and `dvh` units differ?",
    answer: "`px` is an absolute CSS pixel that ignores user root font-size settings. `em` scales relative to the current element's font size (or parent's for `font-size`, which can compound). `rem` scales strictly from the root `<html>` font size (typically 16px), making spacing and typography consistent and accessible. `dvh` adapts dynamically as mobile browser toolbars expand/collapse, unlike static `vh`.",
    keyTakeaway: "Prefer `rem` for typography/spacing so user browser font-size preferences work, and `dvh` for full-height mobile sections."
  },
  {
    id: "frontend-basic-053",
    number: 53,
    topic: "Responsive Design & CSS",
    question: "How does CSS `clamp()` enable fluid typography without media queries?",
    answer: "`clamp(min, preferred, max)` clamps a dynamic value between a minimum and maximum bound. Using a viewport unit plus `rem` as the preferred value smoothly scales headings across screen sizes while preserving user zoom accessibility.",
    code: `h1 {
  font-size: clamp(1.5rem, 1rem + 2.5vw, 3rem);
}`,
    language: "css",
    keyTakeaway: "Combine `rem` and `vw` inside `clamp()` for smooth fluid typography that respects browser zoom."
  },
  {
    id: "frontend-basic-054",
    number: 54,
    topic: "Responsive Design & CSS",
    question: "When should you choose Flexbox over CSS Grid?",
    answer: "Flexbox excels at one-dimensional layouts along a single row or column where content size drives item wrapping and alignment (like navbars, toolbars, or button groups). CSS Grid excels at two-dimensional layouts controlling both rows and columns simultaneously (like page shells, dashboards, and card matrices).",
    code: `.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
}`,
    language: "css",
    keyTakeaway: "Use Flexbox for 1D content-driven alignment and CSS Grid for 2D track-based layouts."
  },
  {
    id: "frontend-basic-055",
    number: 55,
    topic: "Responsive Design & CSS",
    question: "How do `srcset` and `<picture>` solve responsive images differently?",
    answer: "`<img srcset sizes>` lets the browser pick the optimal image resolution/width for the viewport and device pixel ratio (DPR) when the visual crop is the same. `<picture>` with `<source>` tags is for art direction (serving differently cropped images per breakpoint) or format switching (AVIF -> WebP -> JPEG fallback).",
    code: `<picture>
  <source srcset="/hero.avif" type="image/avif" />
  <source srcset="/hero.webp" type="image/webp" />
  <img
    src="/hero-800.jpg"
    srcset="/hero-400.jpg 400w, /hero-800.jpg 800w, /hero-1600.jpg 1600w"
    sizes="(max-width: 600px) 100vw, 800px"
    alt="Mountain sunrise"
  />
</picture>`,
    language: "html",
    keyTakeaway: "Use `srcset`/`sizes` for resolution switching and `<picture>` for art direction or modern format fallbacks."
  },
  {
    id: "frontend-basic-056",
    number: 56,
    topic: "Responsive Design & CSS",
    question: "How is CSS specificity calculated when multiple selectors match the same element?",
    answer: "Specificity is scored as a three-column tuple `(IDs, Classes/Attributes/Pseudo-classes, Elements/Pseudo-elements)`. Inline `style` attributes override author stylesheet selectors, while universal `*` and combinators (`>`, `+`, `~`) add zero specificity. When specificity ties, the rule declared later in source order wins.",
    code: `#nav .link:hover  /* (1, 2, 0) - wins */
.nav .item a.link /* (0, 3, 1) */
ul li a           /* (0, 0, 3) */`,
    language: "css",
    keyTakeaway: "Specificity compares `(IDs, Classes/Attrs/Pseudo-classes, Elements)` left to right before falling back to source order."
  },
  {
    id: "frontend-basic-057",
    number: 57,
    topic: "Responsive Design & CSS",
    question: "How do CSS Custom Properties (variables) differ from Sass/Less variables?",
    answer: "Sass variables are compiled away statically at build time. CSS Custom Properties (`--primary`) live in the browser at runtime, cascade and inherit down the DOM tree, can be scoped inside media queries or dark-mode classes, and can be read or updated dynamically via JavaScript.",
    code: `:root {
  --bg: #ffffff;
  --fg: #111827;
}
[data-theme="dark"] {
  --bg: #0f172a;
  --fg: #f8fafc;
}
body {
  background: var(--bg);
  color: var(--fg);
}`,
    language: "css",
    keyTakeaway: "CSS Custom Properties cascade at runtime, enabling instant theming and JS interoperability."
  },
  {
    id: "frontend-basic-058",
    number: 58,
    topic: "Responsive Design & CSS",
    question: "Compare `position: relative`, `absolute`, `fixed`, and `sticky`, and explain stacking contexts.",
    answer: "`relative` offsets an element visually from its normal flow position without removing its space. `absolute` removes it from flow and positions it relative to its nearest positioned ancestor (not `static`). `fixed` positions relative to the viewport. `sticky` behaves like `relative` until a scroll threshold, then sticks within its scrolling container. `z-index` only orders siblings within the same stacking context (created by `position` + `z-index`, `opacity < 1`, or `transform`).",
    keyTakeaway: "`absolute` anchors to the nearest positioned ancestor, and `z-index` is always scoped to its parent stacking context."
  },
  {
    id: "frontend-basic-059",
    number: 59,
    topic: "Responsive Design & CSS",
    question: "What are `prefers-reduced-motion` and `prefers-color-scheme` media queries used for?",
    answer: "`prefers-color-scheme` detects whether the user's OS is set to `light` or `dark` mode so the site matches system preferences automatically. `prefers-reduced-motion: reduce` respects users with vestibular disorders by disabling or toning down parallax, bouncing, and sweeping animations.",
    code: `@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}`,
    language: "css",
    keyTakeaway: "Honor OS-level `prefers-color-scheme` and `prefers-reduced-motion` preferences for comfort and accessibility."
  },
  {
    id: "frontend-basic-060",
    number: 60,
    topic: "Responsive Design & CSS",
    question: "Why are CSS logical properties like `margin-inline` and `padding-block` preferred over `margin-left`?",
    answer: "Physical properties (`left`, `right`, `top`, `bottom`) break when a site switches to right-to-left (RTL) languages like Arabic or vertical writing modes. Logical properties (`inline-start`, `inline-end`, `block-start`, `margin-inline`) adapt automatically to the document's `dir` and `writing-mode`.",
    code: `.badge {
  padding-block: 0.25rem;
  padding-inline: 0.75rem;
  margin-inline-start: 0.5rem;
}`,
    language: "css",
    keyTakeaway: "Logical properties align spacing and borders with writing direction, simplifying RTL localization."
  },
  {
    id: "frontend-basic-061",
    number: 61,
    topic: "Responsive Design & CSS",
    question: "What is the purpose of CSS `gap` in Flexbox and Grid compared to using margins?",
    answer: "The `gap` property (`row-gap` and `column-gap`) adds spacing strictly BETWEEN adjacent flex or grid items without adding trailing space on outer edges, avoiding `:last-child` margin hacks or collapsing margin surprises.",
    keyTakeaway: "`gap` applies clean spacing solely between siblings in both Flexbox and Grid."
  },
  {
    id: "frontend-basic-062",
    number: 62,
    topic: "Responsive Design & CSS",
    question: "How does `object-fit: cover` differ from `object-fit: contain` on images?",
    answer: "`object-fit: cover` scales the image to completely fill its container box while preserving aspect ratio, cropping overflowing edges. `object-fit: contain` scales the image so the entire image stays visible inside the container without cropping, potentially leaving letterbox space.",
    code: `.avatar {
  width: 64px;
  height: 64px;
  border-radius: 9999px;
  object-fit: cover;
}`,
    language: "css",
    keyTakeaway: "`cover` fills the box and crops excess; `contain` shows the full image without distortion."
  },
  {
    id: "frontend-basic-063",
    number: 63,
    topic: "Semantic HTML & Accessibility",
    question: "Why should pages use semantic landmark elements (`<header>`, `<nav>`, `<main>`, `<footer>`) instead of `<div>` tags?",
    answer: "Semantic landmarks convey page structure to screen readers and assistive technologies, enabling keyboard users to jump directly to `<main>` content or `<nav>` menus. They also improve SEO clarity and code maintainability without needing extra ARIA roles.",
    code: `<body>
  <header><nav aria-label="Primary">...</nav></header>
  <main id="content">
    <article>...</article>
  </main>
  <footer>...</footer>
</body>`,
    language: "html",
    keyTakeaway: "Semantic landmarks provide built-in navigation hooks for screen readers and search engines."
  },
  {
    id: "frontend-basic-064",
    number: 64,
    topic: "Semantic HTML & Accessibility",
    question: "Why is `<div onclick=\"...\">` an anti-pattern compared to `<button>` or `<a>`?",
    answer: "A `<div>` is not keyboard-focusable (`Tab`), does not activate on `Enter` or `Space`, and announces no interactive role to screen readers. Use `<button type=\"button\">` for in-page actions and `<a href=\"...\">` for navigation to a URL.",
    keyTakeaway: "Use `<button>` for actions and `<a href>` for navigation; never fake interactive controls with bare `<div>`s."
  },
  {
    id: "frontend-basic-065",
    number: 65,
    topic: "Semantic HTML & Accessibility",
    question: "How do you properly associate a `<label>` with a form control, and why does it matter?",
    answer: "Connect them explicitly via `<label for=\"email\">` matching `<input id=\"email\">`, or wrap the input inside `<label>`. Proper association makes screen readers announce the label when the input receives focus and expands the clickable/tappable hit area to the label text itself.",
    code: `<label for="user-email">Work Email</label>
<input id="user-email" name="email" type="email" required />`,
    language: "html",
    keyTakeaway: "Explicit `<label for>` pairing improves both screen reader announcements and click/touch target usability."
  },
  {
    id: "frontend-basic-066",
    number: 66,
    topic: "Semantic HTML & Accessibility",
    question: "When should an `<img>` have descriptive `alt` text versus an empty `alt=\"\"`?",
    answer: "Informative images that convey meaning must have concise `alt` text describing the content or function (e.g., `alt=\"Download PDF\"` for an icon button). Purely decorative images (flourishes, background textures) should use `alt=\"\"` so screen readers skip them—never omit `alt` completely, or screen readers may read the raw file URL.",
    code: `<!-- Informative -->
<img src="/chart.png" alt="Q4 revenue grew 24% year-over-year" />

<!-- Decorative -->
<img src="/divider-wave.svg" alt="" />`,
    language: "html",
    keyTakeaway: "Use descriptive `alt` for meaningful images, `alt=\"\"` for decorative ones, and never omit the `alt` attribute."
  },
  {
    id: "frontend-basic-067",
    number: 67,
    topic: "Semantic HTML & Accessibility",
    question: "Why does maintaining a logical heading hierarchy (`<h1>` to `<h6>`) matter?",
    answer: "Screen reader users rely heavily on headings as an outline to skim and jump between sections. Using one clear `<h1>` for the main topic and nesting `<h2>`–`<h6>` sequentially without skipping levels (or picking heading tags purely for font size) preserves a coherent document outline.",
    keyTakeaway: "Structure headings sequentially by document hierarchy (`<h1>` -> `<h2>` -> `<h3>`), and style visual size with CSS."
  },
  {
    id: "frontend-basic-068",
    number: 68,
    topic: "Semantic HTML & Accessibility",
    question: "What native HTML5 form validation attributes are available out of the box?",
    answer: "HTML5 provides `required`, `type=\"email\"`/`url`/`number`, `min`/`max`, `minlength`/`maxlength`, and regex `pattern`, paired with CSS pseudo-classes `:valid`, `:invalid`, and `:user-invalid`. Native validation works even before JS loads, though server-side validation is still mandatory.",
    code: `<input
  type="text"
  name="username"
  required
  minlength="3"
  maxlength="20"
  pattern="[a-zA-Z0-9_]+"
/>`,
    language: "html",
    keyTakeaway: "Native HTML attributes give instant browser validation and virtual keyboard hints (e.g. `type=\"email\"`) for free."
  },
  {
    id: "frontend-basic-069",
    number: 69,
    topic: "Semantic HTML & Accessibility",
    question: "Why should you use `:focus-visible` instead of setting `outline: none` on `:focus`?",
    answer: "Removing `outline: none` leaves keyboard-only users completely blind to which button or link currently has focus. `:focus-visible` applies a clear focus ring when navigating by keyboard (`Tab`) while hiding the ring on casual mouse clicks, satisfying both aesthetics and accessibility.",
    code: `button:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px;
}`,
    language: "css",
    keyTakeaway: "Never strip focus outlines globally; style `:focus-visible` with high-contrast indicators."
  },
  {
    id: "frontend-basic-070",
    number: 70,
    topic: "Semantic HTML & Accessibility",
    question: "How do `tabindex=\"0\"`, `tabindex=\"-1\"`, and positive `tabindex` values behave?",
    answer: "`tabindex=\"0\"` inserts a non-interactive element into the natural DOM tab order. `tabindex=\"-1\"` keeps an element out of the `Tab` sequence while allowing programmatic `.focus()` (great for modals or error summaries). Positive values (`tabindex=\"1\"`) hijack natural tab order and are strongly discouraged.",
    keyTakeaway: "Only use `tabindex=\"0\"` or `tabindex=\"-1\"`; avoid positive `tabindex` values."
  },
  {
    id: "frontend-basic-071",
    number: 71,
    topic: "Semantic HTML & Accessibility",
    question: "What is the First Rule of ARIA, and what do `aria-expanded` and `aria-hidden` do?",
    answer: "The First Rule of ARIA is: if a native HTML element (`<button>`, `<select>`, `<dialog>`) already provides the semantics and keyboard behavior you need, use it instead of adding ARIA to a `<div>`. `aria-expanded=\"true|false\"` communicates whether a toggleable panel/menu is open, and `aria-hidden=\"true\"` hides purely visual elements (like decorative icons) from the accessibility tree.",
    code: `<button type="button" aria-expanded="false" aria-controls="faq-1">
  <svg aria-hidden="true">...</svg>
  Shipping Policy
</button>`,
    language: "html",
    keyTakeaway: "Prefer native HTML over ARIA; use `aria-hidden=\"true\"` on decorative icons and `aria-expanded` on disclosure toggles."
  },
  {
    id: "frontend-basic-072",
    number: 72,
    topic: "Semantic HTML & Accessibility",
    question: "What are the WCAG AA minimum color contrast ratios, and why shouldn't color be the sole indicator?",
    answer: "WCAG 2.1 Level AA requires at least a 4.5:1 contrast ratio for normal text and 3:1 for large text (18pt or 14pt bold) and UI boundaries/icons. Additionally, errors or statuses must not rely on color alone (e.g., red border) because color-blind users need text messages or icons too.",
    keyTakeaway: "Target >= 4.5:1 contrast for body text and always pair color cues with icons or text labels."
  },
  {
    id: "frontend-basic-073",
    number: 73,
    topic: "Semantic HTML & Accessibility",
    question: "What is a 'Skip to main content' link and how is it implemented?",
    answer: "A skip link is the very first focusable `<a>` in `<body>` pointing to `#main`. It stays visually hidden offscreen until a keyboard user presses `Tab`, allowing them to bypass dozens of header navigation links in one keystroke.",
    code: `<a class="skip-link" href="#main-content">Skip to main content</a>
<style>
  .skip-link {
    position: absolute;
    left: -9999px;
  }
  .skip-link:focus {
    left: 1rem;
    top: 1rem;
    z-index: 1000;
  }
</style>`,
    language: "html",
    keyTakeaway: "Skip links save keyboard and switch-device users from tabbing through repeated navigation headers on every page."
  },
  {
    id: "frontend-basic-074",
    number: 74,
    topic: "Semantic HTML & Accessibility",
    question: "What built-in accessibility features does the native HTML `<dialog>` element provide?",
    answer: "Opening a `<dialog>` via `dialog.showModal()` places it in the browser's top layer above all `z-index` contexts, renders a `::backdrop` pseudo-element, makes background content inert, handles the `Escape` key to close automatically, and manages initial focus.",
    code: `<dialog id="confirm-modal">
  <p>Delete this item?</p>
  <button id="close-btn">Cancel</button>
</dialog>
<script>
  const modal = document.getElementById("confirm-modal");
  // modal.showModal(); // Opens as accessible modal dialog
</script>`,
    language: "html",
    keyTakeaway: "`dialog.showModal()` provides top-layer stacking, `Escape` closing, and background inertness natively."
  },
  {
    id: "frontend-basic-075",
    number: 75,
    topic: "Assets & Media Optimization",
    question: "What is the fundamental difference between raster images and vector (SVG) graphics?",
    answer: "Raster images (JPEG, PNG, WebP, AVIF) store a fixed grid of pixels that blur when scaled up beyond their native resolution, making them suited for photographs. Vector graphics (SVG) describe shapes mathematically with XML paths, scaling crisply at any DPI for logos, icons, and diagrams.",
    keyTakeaway: "Use SVG for crisp resolution-independent icons/logos and raster formats for photos and complex scenes."
  },
  {
    id: "frontend-basic-076",
    number: 76,
    topic: "Assets & Media Optimization",
    question: "Compare JPEG, PNG, WebP, and AVIF image formats.",
    answer: "JPEG offers lossy compression without transparency for legacy photos. PNG offers lossless compression with alpha transparency at larger file sizes. WebP supports both lossy/lossless and alpha with ~25–35% smaller files than JPEG/PNG. AVIF achieves even higher compression (~50% smaller than JPEG) with HDR/alpha support, though encoding is slower.",
    keyTakeaway: "Serve AVIF or WebP with `<picture>` fallbacks to cut image payload sizes dramatically while keeping transparency."
  },
  {
    id: "frontend-basic-077",
    number: 77,
    topic: "Assets & Media Optimization",
    question: "When should you inline an `<svg>` in HTML versus referencing it in `<img src=\"icon.svg\">`?",
    answer: "Inline `<svg>` lets CSS style `fill`/`stroke` via `currentColor` and animate individual paths, at the cost of inflating HTML size and bypassing image caching. `<img src=\"icon.svg\">` is cacheable by the browser and isolated from executing scripts inside the SVG.",
    keyTakeaway: "Inline small icons that need CSS color/hover styling; use `<img>` for larger static illustrations that benefit from HTTP caching."
  },
  {
    id: "frontend-basic-078",
    number: 78,
    topic: "Assets & Media Optimization",
    question: "How does `loading=\"lazy\"` work on images, and where should you NEVER use it?",
    answer: "`loading=\"lazy\"` defers downloading offscreen images until the user scrolls near them, saving bandwidth. Never put `loading=\"lazy\"` on above-the-fold hero or LCP images because it delays their discovery and hurts Largest Contentful Paint.",
    code: `<!-- Above-the-fold hero: load eagerly with high priority -->
<img src="/hero.webp" alt="Product showcase" fetchpriority="high" />

<!-- Below-the-fold gallery: defer until scrolled near -->
<img src="/gallery-8.webp" alt="Detail view" loading="lazy" />`,
    language: "html",
    keyTakeaway: "Use `loading=\"lazy\"` below the fold, and keep above-the-fold hero images eager."
  },
  {
    id: "frontend-basic-079",
    number: 79,
    topic: "Assets & Media Optimization",
    question: "Why should you always include `width` and `height` attributes on `<img>` tags?",
    answer: "Providing explicit `width` and `height` HTML attributes allows the browser to compute the image's intrinsic aspect ratio before the image file downloads, reserving exact layout space when combined with CSS `max-width: 100%; height: auto;` and preventing Cumulative Layout Shift (CLS).",
    code: `<img src="/photo.webp" width="800" height="600" style="max-width: 100%; height: auto;" alt="Team" />`,
    language: "html",
    keyTakeaway: "HTML `width`/`height` attributes let browsers reserve aspect-ratio space before image bytes arrive, eliminating layout jump."
  },
  {
    id: "frontend-basic-080",
    number: 80,
    topic: "Assets & Media Optimization",
    question: "What do `decoding=\"async\"` and `fetchpriority=\"high\"` do on `<img>` elements?",
    answer: "`decoding=\"async\"` hints that the browser can decode the image off the main critical path without blocking other content rendering. `fetchpriority=\"high\"` tells the browser's network scheduler to boost the download priority of a critical LCP image above competing lower-priority scripts or thumbnails.",
    keyTakeaway: "Use `fetchpriority=\"high\"` on your LCP hero image and `decoding=\"async\"` on non-critical images."
  },
  {
    id: "frontend-basic-081",
    number: 81,
    topic: "Assets & Media Optimization",
    question: "Why is `WOFF2` the preferred web font format, and what does `font-display: swap` do?",
    answer: "WOFF2 uses Brotli compression and is supported by all modern browsers, producing files ~30% smaller than WOFF and much smaller than TTF/OTF. `font-display: swap` instructs the browser to immediately show fallback system text (FOUT) instead of hiding text invisibly (FOIT) while the web font downloads.",
    code: `@font-face {
  font-family: "Inter";
  src: url("/fonts/inter-var.woff2") format("woff2");
  font-display: swap;
}`,
    language: "css",
    keyTakeaway: "Ship `WOFF2` fonts with `font-display: swap` so text stays readable immediately during load."
  },
  {
    id: "frontend-basic-082",
    number: 82,
    topic: "Assets & Media Optimization",
    question: "Why have SVG icons largely replaced icon fonts (like legacy Font Awesome glyphs)?",
    answer: "Icon fonts load an entire glyph sheet even if you use 5 icons, suffer from anti-aliasing blurriness, fail into ugly missing-box characters if the font fails or is overridden by user dyslexia fonts, and support only one color. SVG icons scale sharply, tree-shake per icon, and support multi-color fills.",
    keyTakeaway: "SVGs beat icon fonts in tree-shaking, sharpness, multi-color styling, and accessibility reliability."
  },
  {
    id: "frontend-basic-083",
    number: 83,
    topic: "Assets & Media Optimization",
    question: "What attributes optimize an HTML5 `<video>` element for web performance?",
    answer: "Set `preload=\"metadata\"` (or `none`) instead of `auto` so large video files aren't downloaded unnecessarily, supply a `poster` image for instant visual preview, offer WebM/MP4 `<source>` options, and include `muted playsinline` if using `autoplay` (required by browsers).",
    code: `<video controls preload="metadata" poster="/demo-thumb.webp" width="1280" height="720">
  <source src="/demo.webm" type="video/webm" />
  <source src="/demo.mp4" type="video/mp4" />
</video>`,
    language: "html",
    keyTakeaway: "Use `preload=\"metadata\"` and a `poster` image to avoid downloading megabytes of video before user interaction."
  },
  {
    id: "frontend-basic-084",
    number: 84,
    topic: "Assets & Media Optimization",
    question: "What is the role of `manifest.webmanifest` (`manifest.json`) in a web application?",
    answer: "The Web App Manifest is a JSON file that tells browsers how the web app should look and behave when installed as a PWA or shortcut—defining `name`, `short_name`, `icons`, `start_url`, `display` (`standalone`), and `theme_color`.",
    code: `{
  "name": "Prepgram Studio",
  "short_name": "Prepgram",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#0f172a",
  "icons": [{ "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" }]
}`,
    language: "json",
    keyTakeaway: "The Web App Manifest supplies app metadata, home-screen icons, and standalone display settings."
  },
  {
    id: "frontend-basic-085",
    number: 85,
    topic: "Assets & Media Optimization",
    question: "What is the difference between `<link rel=\"preconnect\">` and `<link rel=\"preload\">`?",
    answer: "`preconnect` warms up the network connection (DNS lookup + TCP + TLS handshake) to an external origin (e.g. a font or API CDN) before the specific asset URL is even known. `preload` tells the browser to immediately fetch a specific high-priority resource needed for the current page (like a critical font or hero image).",
    code: `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin />`,
    language: "html",
    keyTakeaway: "`preconnect` establishes early origin connections; `preload` fetches a known critical file immediately."
  },
  {
    id: "frontend-basic-086",
    number: 86,
    topic: "Tooling, Git & Bundling",
    question: "How do `dependencies`, `devDependencies`, and `peerDependencies` differ in `package.json`?",
    answer: "`dependencies` are runtime packages required by the application in production (like `react` or `zod`). `devDependencies` are only used during development/build/testing (like `vite`, `eslint`, `vitest`). `peerDependencies` declare host packages a library expects the consuming app to provide (such as a plugin requiring `react@^18 || ^19`) to avoid duplicate instances.",
    keyTakeaway: "Put build/test tools in `devDependencies`, runtime libraries in `dependencies`, and shared host frameworks in `peerDependencies`."
  },
  {
    id: "frontend-basic-087",
    number: 87,
    topic: "Tooling, Git & Bundling",
    question: "In Semantic Versioning (SemVer), what do `MAJOR.MINOR.PATCH`, `^`, and `~` mean?",
    answer: "`MAJOR` signals breaking API changes, `MINOR` adds backward-compatible features, and `PATCH` delivers backward-compatible bug fixes. `^1.4.2` (caret) permits minor and patch updates (`>=1.4.2 <2.0.0`), while `~1.4.2` (tilde) permits only patch updates (`>=1.4.2 <1.5.0`).",
    code: `"dependencies": {
  "react": "^19.0.0",
  "date-fns": "~3.6.0"
}`,
    language: "json",
    keyTakeaway: "`^` allows minor + patch upgrades within the same major version; `~` restricts upgrades to patch versions."
  },
  {
    id: "frontend-basic-088",
    number: 88,
    topic: "Tooling, Git & Bundling",
    question: "Why should lockfiles (`package-lock.json`, `pnpm-lock.yaml`) be committed, and how does `npm ci` differ from `npm install`?",
    answer: "Lockfiles pin the exact resolved versions and integrity hashes of every direct and transitive dependency so every developer and CI runner gets identical builds. `npm ci` strictly installs exact versions from the lockfile, deletes `node_modules` first, and fails if `package.json` and the lockfile are out of sync—making it faster and safer for CI.",
    keyTakeaway: "Always commit lockfiles for reproducible builds, and run `npm ci` in CI pipelines."
  },
  {
    id: "frontend-basic-089",
    number: 89,
    topic: "Tooling, Git & Bundling",
    question: "What core tasks does a frontend module bundler (Vite, webpack, Rollup, Rspack) perform?",
    answer: "A bundler starts from entry files, builds a dependency graph across JS/CSS/asset imports, transforms syntax (JSX/TS/Sass), eliminates unused exports (tree shaking), splits code into chunks, minifies output, and emits content-hashed production files.",
    keyTakeaway: "Bundlers trace the import graph, transform modules, optimize/tree-shake code, and emit production chunks."
  },
  {
    id: "frontend-basic-090",
    number: 90,
    topic: "Tooling, Git & Bundling",
    question: "What is the difference between transpiling and polyfilling?",
    answer: "Transpiling (via Babel, SWC, or TypeScript) converts newer language syntax (like optional chaining `a?.b`, JSX, or TypeScript types) into older JS syntax supported by target browsers. Polyfilling (via `core-js`) adds missing runtime APIs or methods (like `Array.prototype.at` or `structuredClone`) that did not exist in older JS engines.",
    keyTakeaway: "Transpilers rewrite new syntax; polyfills implement missing standard runtime APIs."
  },
  {
    id: "frontend-basic-091",
    number: 91,
    topic: "Tooling, Git & Bundling",
    question: "What are Source Maps (`.map` files), and why should you be careful deploying them publicly?",
    answer: "Source maps link compiled/minified production JavaScript back to the original readable source lines and filenames, enabling meaningful stack traces and DevTools breakpoints. Publishing `.map` files directly on public CDNs exposes your full unminified source code; instead, upload source maps privately to error trackers like Sentry during CI.",
    keyTakeaway: "Source maps decode minified production errors back to original source, so keep them private in error-monitoring tools."
  },
  {
    id: "frontend-basic-092",
    number: 92,
    topic: "Tooling, Git & Bundling",
    question: "How do ES Modules (`import`/`export`) differ from CommonJS (`require`/`module.exports`)?",
    answer: "ES Modules are the standard JavaScript module system with static `import`/`export` bindings analyzed before execution—enabling native browser loading and tree shaking. CommonJS is Node's older synchronous `require()` system where dependencies can be computed dynamically at runtime, making dead-code elimination much harder.",
    code: `// ES Module (static, tree-shakeable)
import { debounce } from "./utils.js";
export const version = "1.0";

// CommonJS (dynamic, Node legacy)
const { debounce } = require("./utils");
module.exports = { version: "1.0" };`,
    language: "javascript",
    keyTakeaway: "ESM uses static `import`/`export` statements that work natively in browsers and unlock tree shaking."
  },
  {
    id: "frontend-basic-093",
    number: 93,
    topic: "Tooling, Git & Bundling",
    question: "How do ESLint and Prettier complement each other in a frontend project?",
    answer: "ESLint analyzes code ASTs to catch potential bugs, unused variables, React hook rule violations, and accessibility mistakes. Prettier is an opinionated code formatter concerned purely with consistent indentation, quotes, line wrapping, and spacing. Teams run Prettier for formatting and ESLint (with `eslint-config-prettier` to disable conflicting style rules) for code quality.",
    keyTakeaway: "ESLint guards code correctness and best practices; Prettier enforces uniform formatting."
  },
  {
    id: "frontend-basic-094",
    number: 94,
    topic: "Tooling, Git & Bundling",
    question: "Why do frameworks prefix client-exposed environment variables with `NEXT_PUBLIC_` or `VITE_`?",
    answer: "Any environment variable bundled into browser JavaScript is publicly visible in the downloaded JS files via DevTools. Prefixes like `NEXT_PUBLIC_` or `VITE_` act as an explicit opt-in safeguard so server-only secrets (like `DATABASE_URL` or private API keys) are never accidentally inlined into client bundles.",
    keyTakeaway: "Never put secrets in `VITE_*` or `NEXT_PUBLIC_*` variables—anything sent to the browser is public."
  },
  {
    id: "frontend-basic-095",
    number: 95,
    topic: "Tooling, Git & Bundling",
    question: "What is Hot Module Replacement (HMR), and why is Vite's dev server so fast?",
    answer: "HMR swaps modified modules in the running browser without a full page reload, preserving UI state like open modals or form inputs. Vite achieves near-instant startup in development by serving native ES modules directly to the browser on demand instead of rebundling the entire app upfront.",
    keyTakeaway: "HMR updates modules live without losing state, and Vite serves unbundled native ESM in dev for instant startup."
  },
  {
    id: "frontend-basic-096",
    number: 96,
    topic: "Tooling, Git & Bundling",
    question: "What is tree shaking in frontend bundling?",
    answer: "Tree shaking is dead-code elimination performed by bundlers at build time. Because ES module `import` and `export` declarations are statically analyzable, the bundler drops exported functions or constants from libraries (e.g. `lodash-es`) that your application never imports.",
    keyTakeaway: "Tree shaking strips unused ES module exports from production bundles to shrink download size."
  },
  {
    id: "frontend-basic-097",
    number: 97,
    topic: "Tooling, Git & Bundling",
    question: "How do minification and Gzip/Brotli compression work together?",
    answer: "Minification (via Terser/esbuild/Lightning CSS) strips whitespace, comments, and shortens local variable names at build time, reducing code size and parse time. Gzip or Brotli then compresses the resulting text payload over HTTP (or pre-compresses static files), often cutting transfer size by another 60–80%.",
    keyTakeaway: "Minify source code at build time and serve assets with Brotli or Gzip HTTP compression."
  },
  {
    id: "frontend-basic-098",
    number: 98,
    topic: "Tooling, Git & Bundling",
    question: "When should a developer use `git merge` versus `git rebase`?",
    answer: "`git merge` combines two branches by creating a merge commit, preserving exact chronological history without rewriting commits—ideal for shared branches. `git rebase` replays your feature branch commits cleanly on top of the latest `main`, creating a linear history; never rebase commits already pushed to a shared branch.",
    code: `# Update local feature branch cleanly on top of main
git fetch origin
git rebase origin/main`,
    language: "bash",
    keyTakeaway: "Use `rebase` to keep private feature branches linear; use `merge` on shared branches to avoid rewriting history."
  },
  {
    id: "frontend-basic-099",
    number: 99,
    topic: "Tooling, Git & Bundling",
    question: "Which frontend files belong in `.gitignore` and why?",
    answer: "Generated, machine-specific, or sensitive files should be ignored: `node_modules/` (thousands of reproducible dependency files), build outputs (`dist/`, `.next/`, `build/`), local secret files (`.env.local`), and OS/editor artifacts (`.DS_Store`, `.vscode/` user settings).",
    code: `node_modules/
dist/
.next/
.env*.local
.DS_Store`,
    language: "bash",
    keyTakeaway: "Ignore `node_modules`, build artifacts, and local `.env` secret files while committing `package-lock.json`."
  },
  {
    id: "frontend-basic-100",
    number: 100,
    topic: "Tooling, Git & Bundling",
    question: "What does `npx` do, and why is it preferred over installing CLI tools globally?",
    answer: "`npx` executes binaries from your local `node_modules/.bin` or downloads and runs a one-off package temporarily without polluting global system packages. This ensures everyone on a team runs the exact project-pinned CLI version.",
    code: `npx eslint src/
npx create-next-app@latest`,
    language: "bash",
    keyTakeaway: "`npx` runs local project binaries or temporary CLIs without global version conflicts."
  },
  {
    id: "frontend-basic-101",
    number: 101,
    topic: "Tooling, Git & Bundling",
    question: "What is `browserslist`, and how do frontend tools use it?",
    answer: "`browserslist` is a shared configuration (in `package.json` or `.browserslistrc`) specifying which browser versions your app supports (such as `> 0.5%, last 2 versions, not dead`). Tools like Autoprefixer, Babel, SWC, and PostCSS read it to decide which vendor prefixes, syntax transforms, and polyfills to emit.",
    code: `{
  "browserslist": [
    "> 0.5%",
    "last 2 versions",
    "not dead"
  ]
}`,
    language: "json",
    keyTakeaway: "`browserslist` serves as the single source of truth for CSS prefixing and JS transpilation targets."
  },
  {
    id: "frontend-basic-102",
    number: 102,
    topic: "Tooling, Git & Bundling",
    question: "How does static site hosting differ from hosting a server-rendered Node.js frontend?",
    answer: "Static hosting (like CDN buckets for Vite SPAs or static Next.js exports) serves pre-built HTML/CSS/JS files directly from edge caches with minimal cost and zero server runtime. A Node.js SSR server runs JavaScript per request to render personalized HTML dynamically, requiring compute hosting and server scaling.",
    keyTakeaway: "Static hosting serves pre-built files from CDNs; SSR requires a live server or edge runtime per request."
  },
  {
    id: "frontend-basic-103",
    number: 103,
    topic: "Tooling, Git & Bundling",
    question: "What is a frontend monorepo, and what problem do workspaces solve?",
    answer: "A monorepo stores multiple related apps (e.g., `apps/web`, `apps/admin`) and shared internal packages (`packages/ui`, `packages/utils`) in one Git repository. npm/pnpm/Yarn workspaces link internal packages locally without publishing to npm, allowing atomic cross-package PRs and consistent dependency versions.",
    keyTakeaway: "Monorepo workspaces let multiple apps share UI/utility packages locally with atomic commits."
  },
  {
    id: "frontend-basic-104",
    number: 104,
    topic: "Tooling, Git & Bundling",
    question: "Why do production bundlers emit filenames containing hashes like `main.8f3a9c.js`?",
    answer: "Content hashing derives the filename hash from the file's contents. If the code does not change, the hash stays identical so browsers/CDNs reuse the cached file indefinitely; when code changes, the hash changes, automatically busting caches for users on the next HTML load.",
    keyTakeaway: "Content-hashed filenames allow aggressive long-term caching while guaranteeing instant cache busting on new deploys."
  },
  {
    id: "frontend-basic-105",
    number: 105,
    topic: "Tooling, Git & Bundling",
    question: "How can you debug a failing API call or broken layout using Browser DevTools?",
    answer: "For API bugs, open the Network tab, filter by Fetch/XHR, and inspect the exact request URL, status code, request payload, response body, and CORS/auth headers. For layout bugs, inspect the element in the Elements panel, check the Computed box model and overridden strike-through rules, and toggle CSS properties live.",
    keyTakeaway: "Use Network Fetch/XHR inspection for API payloads/headers and Elements Computed styles for CSS layout debugging."
  }
];

