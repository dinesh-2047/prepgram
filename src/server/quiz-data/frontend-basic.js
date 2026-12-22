export const MCQS = [
  {
    id: "frontend-basic-mcq-001",
    number: 1,
    refQuestionId: "frontend-basic-001",
    topic: "Browser & Rendering",
    question: "In a modern multi-process browser, which process typically executes JavaScript and builds the DOM for a tab?",
    options: [
      "The Browser process",
      "The Renderer process",
      "The GPU process",
      "The Network process"
    ],
    correctIndex: 1,
    explanation: "Each tab or site instance runs inside a sandboxed Renderer process responsible for HTML/CSS parsing, layout, and JavaScript execution."
  },
  {
    id: "frontend-basic-mcq-002",
    number: 2,
    refQuestionId: "frontend-basic-002",
    topic: "Browser & Rendering",
    question: "Why does a long-running synchronous JavaScript loop freeze button clicks and animations in a web page?",
    options: [
      "Because JavaScript runs inside the GPU process",
      "Because the Network process pauses all timers during loops",
      "Because JavaScript, style/layout calculation, painting, and input handling share the single main thread",
      "Because browsers disable DOM events whenever a `for` loop executes"
    ],
    correctIndex: 2,
    explanation: "JavaScript execution and rendering share the Renderer's single main thread, so blocking JS prevents input handling and frame painting."
  },
  {
    id: "frontend-basic-mcq-003",
    number: 3,
    refQuestionId: "frontend-basic-003",
    topic: "Browser & Rendering",
    question: "Which object belongs to the Browser Object Model (BOM) rather than the Document Object Model (DOM)?",
    options: [
      "document.querySelector",
      "document.body",
      "document.createElement",
      "window.history"
    ],
    correctIndex: 3,
    explanation: "`window.history`, `window.location`, and `navigator` are BOM interfaces exposing browser environment features outside the HTML document tree."
  },
  {
    id: "frontend-basic-mcq-004",
    number: 4,
    refQuestionId: "frontend-basic-004",
    topic: "Browser & Rendering",
    question: "What is the correct sequence when a browser parses incoming HTML into the DOM?",
    options: [
      "Bytes -> Characters -> Tokens -> Nodes -> DOM tree",
      "Tokens -> Bytes -> Render Tree -> Nodes -> DOM tree",
      "Bytes -> CSSOM -> Tokens -> DOM tree -> Characters",
      "Characters -> Layout -> Tokens -> Nodes -> DOM tree"
    ],
    correctIndex: 0,
    explanation: "The HTML parser decodes bytes into characters, tokenizes tags, converts tokens into Node objects, and links them into the DOM tree."
  },
  {
    id: "frontend-basic-mcq-005",
    number: 5,
    refQuestionId: "frontend-basic-005",
    topic: "Browser & Rendering",
    question: "When will this `<link>` stylesheet NOT block initial page rendering?",
    code: `<link rel="stylesheet" href="/print.css" media="print" />`,
    language: "html",
    options: [
      "It always blocks rendering on every device",
      "When the page is displayed normally on a screen rather than printed",
      "Only when placed inside `<body>`",
      "Only if the CSS file is smaller than 10 KB"
    ],
    correctIndex: 1,
    explanation: "A stylesheet with a non-matching `media` query (such as `media=\"print\"` on a screen) still downloads at low priority without blocking initial render."
  },
  {
    id: "frontend-basic-mcq-006",
    number: 6,
    refQuestionId: "frontend-basic-006",
    topic: "Browser & Rendering",
    question: "Which element is STILL included in the browser's Render Tree?",
    options: [
      "A `<div style=\"display: none\">` element",
      "A `<meta name=\"description\">` tag inside `<head>`",
      "A `<div style=\"visibility: hidden\">` element",
      "A `<script defer>` tag"
    ],
    correctIndex: 2,
    explanation: "`visibility: hidden` keeps the element in the Render Tree because it still reserves layout space; `display: none` and `<head>` metadata are excluded."
  },
  {
    id: "frontend-basic-mcq-007",
    number: 7,
    refQuestionId: "frontend-basic-007",
    topic: "Browser & Rendering",
    question: "How do `<script async>` and `<script defer>` differ when downloading two scripts `a.js` and `b.js`?",
    options: [
      "`async` preserves document order, while `defer` runs in download-completion order",
      "`defer` blocks HTML parsing during download, while `async` does not",
      "`async` waits until `window.load`, while `defer` runs before parsing finishes",
      "`defer` preserves document order after HTML parsing completes, while `async` runs immediately as soon as each file finishes downloading"
    ],
    correctIndex: 3,
    explanation: "`defer` downloads in parallel and executes strictly in document order after HTML parsing; `async` executes immediately upon download in unpredictable order."
  },
  {
    id: "frontend-basic-mcq-008",
    number: 8,
    refQuestionId: "frontend-basic-008",
    topic: "Browser & Rendering",
    question: "Which statement is TRUE about `<script type=\"module\" src=\"/app.js\"></script>`?",
    options: [
      "It is deferred by default and executes in strict mode with module-level scope",
      "It blocks HTML parsing until fetched and executed",
      "All top-level variables inside it are attached to `window` automatically",
      "It bypasses CORS checks when loaded from another origin"
    ],
    correctIndex: 0,
    explanation: "Module scripts load like `defer` scripts by default, run in strict mode, isolate top-level bindings, and require CORS headers cross-origin."
  },
  {
    id: "frontend-basic-mcq-009",
    number: 9,
    refQuestionId: "frontend-basic-009",
    topic: "Browser & Rendering",
    question: "Which event fires first on a page that contains several large high-resolution `<img>` tags?",
    options: [
      "window `load`",
      "document `DOMContentLoaded`",
      "They always fire at the exact same timestamp",
      "window `beforeunload`"
    ],
    correctIndex: 1,
    explanation: "`DOMContentLoaded` fires as soon as HTML parsing and deferred scripts complete, without waiting for images or stylesheets required by `window.load`."
  },
  {
    id: "frontend-basic-mcq-010",
    number: 10,
    refQuestionId: "frontend-basic-010",
    topic: "Browser & Rendering",
    question: "What happens on a mobile phone if a responsive page omits `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`?",
    options: [
      "The browser throws a CSS syntax error and stops painting",
      "Media queries ignore `min-width` rules and only apply `max-width` rules",
      "The mobile browser renders at a wide ~980px desktop layout viewport and scales the page down",
      "Flexbox and CSS Grid automatically revert to `display: block`"
    ],
    correctIndex: 2,
    explanation: "Without the viewport meta tag, mobile browsers emulate a wide desktop layout viewport (~980px) and zoom out, making text tiny and breaking mobile breakpoints."
  },
  {
    id: "frontend-basic-mcq-011",
    number: 11,
    refQuestionId: "frontend-basic-011",
    topic: "Browser & Rendering",
    question: "What mode does a browser enter if `<!DOCTYPE html>` is omitted from the top of an HTML file?",
    options: [
      "Strict Module Mode",
      "Accelerated GPU Mode",
      "Shadow DOM Mode",
      "Quirks Mode"
    ],
    correctIndex: 3,
    explanation: "Omitting `<!DOCTYPE html>` triggers Quirks Mode, emulating legacy 1990s box-model and layout quirks."
  },
  {
    id: "frontend-basic-mcq-012",
    number: 12,
    refQuestionId: "frontend-basic-013",
    topic: "HTTP & Networking",
    question: "In an HTTPS page load, which step occurs immediately AFTER resolving the domain name via DNS?",
    options: [
      "Establishing the TCP connection (and TLS handshake)",
      "Building the CSSOM tree",
      "Executing `<script defer>` tags",
      "Firing `DOMContentLoaded`"
    ],
    correctIndex: 0,
    explanation: "Once DNS resolves the server's IP address, the browser opens the TCP connection and completes the TLS handshake before sending the HTTP request."
  },
  {
    id: "frontend-basic-mcq-013",
    number: 13,
    refQuestionId: "frontend-basic-014",
    topic: "HTTP & Networking",
    question: "How does HTTP/3 improve upon HTTP/2 on lossy mobile networks?",
    options: [
      "HTTP/3 embeds all images directly into HTML automatically",
      "HTTP/3 runs over QUIC (UDP) so one dropped packet no longer stalls unrelated multiplexed streams",
      "HTTP/3 removes TLS encryption to save CPU cycles",
      "HTTP/3 opens 20 separate TCP connections per origin"
    ],
    correctIndex: 1,
    explanation: "HTTP/2 multiplexes over a single TCP connection (suffering TCP head-of-line blocking on packet loss); HTTP/3 uses QUIC over UDP with independent stream recovery."
  },
  {
    id: "frontend-basic-mcq-014",
    number: 14,
    refQuestionId: "frontend-basic-015",
    topic: "HTTP & Networking",
    question: "Which HTTP method is BOTH safe (read-only) and idempotent?",
    options: [
      "POST",
      "PATCH",
      "GET",
      "DELETE"
    ],
    correctIndex: 2,
    explanation: "`GET` is both safe (does not mutate server state) and idempotent; `DELETE` and `PUT` are idempotent but not safe."
  },
  {
    id: "frontend-basic-mcq-015",
    number: 15,
    refQuestionId: "frontend-basic-016",
    topic: "HTTP & Networking",
    question: "A user is signed in with a valid JWT, yet tries to open an admin-only endpoint. Which HTTP status code should the server return?",
    options: [
      "401 Unauthorized",
      "304 Not Modified",
      "400 Bad Request",
      "403 Forbidden"
    ],
    correctIndex: 3,
    explanation: "`401` indicates missing or invalid authentication; `403 Forbidden` indicates the user's identity is known, but they lack authorization."
  },
  {
    id: "frontend-basic-mcq-016",
    number: 16,
    refQuestionId: "frontend-basic-017",
    topic: "HTTP & Networking",
    question: "In an HTTP POST request sending JSON to an API, what does the `Content-Type: application/json` request header specify?",
    options: [
      "The media format of the request body being sent by the client",
      "The CORS origins allowed by the browser",
      "The cache lifetime of the response in seconds",
      "The compression algorithm used by the TLS socket"
    ],
    correctIndex: 0,
    explanation: "`Content-Type` identifies the format of the payload body being transmitted; `Accept` indicates the format the client wishes to receive."
  },
  {
    id: "frontend-basic-mcq-017",
    number: 17,
    refQuestionId: "frontend-basic-019",
    topic: "HTTP & Networking",
    question: "Compared to `https://app.example.com:443/home`, which URL is considered SAME-ORIGIN?",
    options: [
      "http://app.example.com/home",
      "https://app.example.com/dashboard?tab=1",
      "https://api.example.com/users",
      "https://app.example.com:8443/home"
    ],
    correctIndex: 1,
    explanation: "Origin is `(scheme, host, port)`. `https://app.example.com/dashboard?tab=1` uses the same scheme (`https`), host (`app.example.com`), and default HTTPS port (`443`)."
  },
  {
    id: "frontend-basic-mcq-018",
    number: 18,
    refQuestionId: "frontend-basic-020",
    topic: "HTTP & Networking",
    question: "Why does an API call work in `curl` or Postman yet fail with a CORS error in Chrome?",
    options: [
      "`curl` automatically rewrites HTTPS certificates to bypass servers",
      "Browsers convert all cross-origin GET requests into DELETE requests",
      "CORS is enforced by web browsers under the Same-Origin Policy, whereas CLI tools like `curl` do not enforce browser SOP",
      "Postman caches `Access-Control-Allow-Origin: *` globally"
    ],
    correctIndex: 2,
    explanation: "CORS restrictions are browser-enforced safeguards; non-browser HTTP clients ignore `Access-Control-Allow-*` checks."
  },
  {
    id: "frontend-basic-mcq-019",
    number: 19,
    refQuestionId: "frontend-basic-021",
    topic: "HTTP & Networking",
    question: "Which cross-origin `fetch()` call triggers a CORS preflight (`OPTIONS`) request?",
    code: `// Target: https://api.other-domain.com/items`,
    language: "javascript",
    options: [
      "`fetch(url)` with no custom headers",
      "`fetch(url, { method: 'HEAD' })`",
      "`fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: 'hi' })`",
      "`fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer x' }, body: '{}' })`"
    ],
    correctIndex: 3,
    explanation: "`Content-Type: application/json` and custom headers like `Authorization` are not CORS-safelisted, triggering an `OPTIONS` preflight."
  },
  {
    id: "frontend-basic-mcq-020",
    number: 20,
    refQuestionId: "frontend-basic-022",
    topic: "HTTP & Networking",
    question: "What happens if a server responds with `Access-Control-Allow-Origin: *` AND `Access-Control-Allow-Credentials: true` to a `fetch(..., { credentials: 'include' })` request?",
    options: [
      "The browser rejects the response because wildcard `*` cannot be combined with credentialed CORS requests",
      "The browser sends the cookies and logs a deprecation warning only",
      "The browser strips `HttpOnly` from the cookies",
      "The browser retries the request without TLS"
    ],
    correctIndex: 0,
    explanation: "When `credentials: 'include'` is used, `Access-Control-Allow-Origin` must echo the exact origin rather than `*`."
  },
  {
    id: "frontend-basic-mcq-021",
    number: 21,
    refQuestionId: "frontend-basic-023",
    topic: "HTTP & Networking",
    question: "What is 'mixed content' in a frontend application?",
    options: [
      "Serving both JSON and HTML from the same Express server",
      "An HTTPS page loading subresources such as scripts, images, or XHR calls over unencrypted `http://`",
      "Combining CSS Grid and Flexbox inside one layout",
      "Mixing ES Modules and CommonJS in `node_modules`"
    ],
    correctIndex: 1,
    explanation: "Mixed content occurs when a secure HTTPS document loads insecure `http://` resources, which browsers block or flag as insecure."
  },
  {
    id: "frontend-basic-mcq-022",
    number: 22,
    refQuestionId: "frontend-basic-025",
    topic: "HTTP & Networking",
    question: "How does a `301` redirect differ from a `302` redirect?",
    options: [
      "`301` is only for images, while `302` is for HTML",
      "`301` clears all browser cookies before redirecting",
      "`301` signals a permanent move cached aggressively by browsers and search engines, while `302` is temporary",
      "`302` prevents TLS encryption on the target URL"
    ],
    correctIndex: 2,
    explanation: "`301 Moved Permanently` is cached by browsers and transfers SEO signals; `302 Found` signals a temporary redirect."
  },
  {
    id: "frontend-basic-mcq-023",
    number: 23,
    refQuestionId: "frontend-basic-026",
    topic: "Client Storage & Cookies",
    question: "Which client-side storage mechanism is automatically cleared when the user closes that specific browser tab, without affecting other open tabs?",
    options: [
      "`localStorage`",
      "Persistent cookies with `Max-Age=86400`",
      "IndexedDB",
      "`sessionStorage`"
    ],
    correctIndex: 3,
    explanation: "`sessionStorage` is scoped strictly to a single tab/top-level browsing context and cleared when that tab closes."
  },
  {
    id: "frontend-basic-mcq-024",
    number: 24,
    refQuestionId: "frontend-basic-027",
    topic: "Client Storage & Cookies",
    question: "What does the following code log to the console?",
    code: `localStorage.setItem("user", { name: "Ada" });
console.log(localStorage.getItem("user"));`,
    language: "javascript",
    options: [
      "\"[object Object]\"",
      "\"{\\\"name\\\":\\\"Ada\\\"}\"",
      "null",
      "Throws a TypeError"
    ],
    correctIndex: 0,
    explanation: "`localStorage` coerces values to strings, turning an unserialized plain object into `\"[object Object]\"`; use `JSON.stringify` first."
  },
  {
    id: "frontend-basic-mcq-025",
    number: 25,
    refQuestionId: "frontend-basic-028",
    topic: "Client Storage & Cookies",
    question: "When Tab A updates `localStorage.setItem('theme', 'dark')`, where does the `storage` event fire?",
    options: [
      "Only in Tab A",
      "In all OTHER open tabs on the same origin, but NOT in Tab A",
      "In every open browser tab across all domains",
      "It does not fire unless `sessionStorage` is also modified"
    ],
    correctIndex: 1,
    explanation: "The `window` `storage` event notifies other tabs/windows of the same origin, excluding the originating tab itself."
  },
  {
    id: "frontend-basic-mcq-026",
    number: 26,
    refQuestionId: "frontend-basic-029",
    topic: "Client Storage & Cookies",
    question: "Which cookie attribute prevents client-side JavaScript (`document.cookie`) from reading the cookie?",
    options: [
      "`SameSite=Lax`",
      "`Secure`",
      "`HttpOnly`",
      "`Path=/`"
    ],
    correctIndex: 2,
    explanation: "`HttpOnly` blocks JavaScript access via `document.cookie`, helping protect session tokens from XSS exfiltration."
  },
  {
    id: "frontend-basic-mcq-027",
    number: 27,
    refQuestionId: "frontend-basic-031",
    topic: "Client Storage & Cookies",
    question: "Why is IndexedDB preferred over `localStorage` for storing 80 MB of offline records and image blobs?",
    options: [
      "IndexedDB automatically syncs across devices without a backend",
      "IndexedDB sends records automatically on every HTTP header",
      "`localStorage` cannot store ASCII text",
      "IndexedDB is asynchronous, supports binary Blobs and indexes, and has far higher storage quotas than `localStorage`'s ~5–10 MB string limit"
    ],
    correctIndex: 3,
    explanation: "IndexedDB handles large structured/binary data asynchronously without blocking the main thread or hitting `localStorage`'s small string cap."
  },
  {
    id: "frontend-basic-mcq-028",
    number: 28,
    refQuestionId: "frontend-basic-032",
    topic: "Client Storage & Cookies",
    question: "Under `SameSite=Lax`, when is a cookie attached to a cross-site request?",
    options: [
      "On safe top-level navigations, such as a user clicking a normal `<a href>` link to your site",
      "On cross-site `POST` form submissions and background `fetch()` calls",
      "Never under any circumstances",
      "Only when `Secure` is omitted"
    ],
    correctIndex: 0,
    explanation: "`SameSite=Lax` blocks cookies on cross-site subrequests and POSTs while allowing them on safe top-level GET navigations."
  },
  {
    id: "frontend-basic-mcq-029",
    number: 29,
    refQuestionId: "frontend-basic-034",
    topic: "Client Storage & Cookies",
    question: "What is a major advantage of storing search filters (`?category=shoes&sort=asc`) in the URL instead of `localStorage`?",
    options: [
      "URLs have unlimited 50 MB storage capacity",
      "The filtered view becomes shareable via links, bookmarkable, and works with Back/Forward buttons",
      "URL parameters are encrypted automatically by the browser",
      "URL parameters prevent CORS preflight checks"
    ],
    correctIndex: 1,
    explanation: "URL query parameters preserve application state across link sharing, bookmarks, and browser history navigation."
  },
  {
    id: "frontend-basic-mcq-030",
    number: 30,
    refQuestionId: "frontend-basic-037",
    topic: "DOM & Events",
    question: "What does this snippet output?",
    code: `<div class="item">A</div>
<script>
  const staticItems = document.querySelectorAll(".item");
  const liveItems = document.getElementsByClassName("item");
  const d = document.createElement("div");
  d.className = "item";
  document.body.appendChild(d);
  console.log(staticItems.length, liveItems.length);
</script>`,
    language: "html",
    options: [
      "`2 2`",
      "`1 1`",
      "`1 2`",
      "`2 1`"
    ],
    correctIndex: 2,
    explanation: "`querySelectorAll` returns a static `NodeList` (stays 1), while `getElementsByClassName` returns a live `HTMLCollection` (updates to 2)."
  },
  {
    id: "frontend-basic-mcq-031",
    number: 31,
    refQuestionId: "frontend-basic-038",
    topic: "DOM & Events",
    question: "Which DOM property safely renders untrusted user text without parsing HTML tags or triggering layout recalculation?",
    options: [
      "`innerHTML`",
      "`outerHTML`",
      "`insertAdjacentHTML`",
      "`textContent`"
    ],
    correctIndex: 3,
    explanation: "`textContent` inserts raw text safely without HTML parsing (no XSS) and without forcing layout like `innerText`."
  },
  {
    id: "frontend-basic-mcq-032",
    number: 32,
    refQuestionId: "frontend-basic-039",
    topic: "DOM & Events",
    question: "Why use `DocumentFragment` when creating 200 list items in JavaScript?",
    options: [
      "It builds all 200 nodes offscreen so appending the fragment performs a single live DOM insertion",
      "It executes DOM insertions on a background Web Worker",
      "It automatically serializes nodes into `localStorage`",
      "It bypasses CSS specificity rules"
    ],
    correctIndex: 0,
    explanation: "`DocumentFragment` groups newly created nodes in memory and inserts them into the live DOM tree in one batch."
  },
  {
    id: "frontend-basic-mcq-033",
    number: 33,
    refQuestionId: "frontend-basic-040",
    topic: "DOM & Events",
    question: "What is logged when clicking `<button id=\"btn\">Go</button>` inside `<div id=\"box\">`?",
    code: `box.addEventListener("click", () => console.log("A"), { capture: true });
btn.addEventListener("click", () => console.log("B"));
box.addEventListener("click", () => console.log("C"));`,
    language: "javascript",
    options: [
      "`B`, `C`, `A`",
      "`A`, `B`, `C`",
      "`C`, `B`, `A`",
      "`B`, `A`, `C`"
    ],
    correctIndex: 1,
    explanation: "Events travel down in the capture phase (`A`), hit the target (`B`), and bubble back up (`C`)."
  },
  {
    id: "frontend-basic-mcq-034",
    number: 34,
    refQuestionId: "frontend-basic-041",
    topic: "DOM & Events",
    question: "What makes the Event Delegation pattern effective for a dynamic list of 1,000 rows?",
    options: [
      "It converts all click events into keyboard events",
      "It prevents events from reaching `document`",
      "A single listener on the parent container handles all existing and future child items via bubbling",
      "It runs click callbacks inside `requestIdleCallback`"
    ],
    correctIndex: 2,
    explanation: "Attaching one listener to the parent container leverages event bubbling, cutting memory use and supporting dynamically added children."
  },
  {
    id: "frontend-basic-mcq-035",
    number: 35,
    refQuestionId: "frontend-basic-042",
    topic: "DOM & Events",
    question: "Inside a delegated click listener attached to `<ul id=\"menu\">`, a user clicks a `<span>` inside an `<li>`. What are `event.target` and `event.currentTarget`?",
    options: [
      "Both equal `<ul id=\"menu\">`",
      "`target` is `<ul>`; `currentTarget` is `<span>`",
      "Both equal `<li>`",
      "`target` is `<span>`; `currentTarget` is `<ul id=\"menu\">`"
    ],
    correctIndex: 3,
    explanation: "`event.target` is the deepest element clicked (`<span>`), whereas `event.currentTarget` is the element holding the listener (`<ul>`)."
  },
  {
    id: "frontend-basic-mcq-036",
    number: 36,
    refQuestionId: "frontend-basic-043",
    topic: "DOM & Events",
    question: "If a click listener on a `<form>`'s `<button type=\"submit\">` calls ONLY `event.stopPropagation()`, what happens?",
    options: [
      "The event stops bubbling to parent elements, but the browser still performs the default form submission",
      "Form submission is cancelled and bubbling continues",
      "Both form submission and bubbling are cancelled",
      "All sibling listeners on the same button are immediately deleted"
    ],
    correctIndex: 0,
    explanation: "`stopPropagation()` only halts DOM bubbling/capturing; `preventDefault()` is required to cancel the browser's default submit action."
  },
  {
    id: "frontend-basic-mcq-037",
    number: 37,
    refQuestionId: "frontend-basic-044",
    topic: "DOM & Events",
    question: "Why pass `{ passive: true }` to `touchstart` or `wheel` event listeners?",
    options: [
      "To automatically debounce the callback by 100ms",
      "To promise the browser `preventDefault()` won't be called, letting scrolling start immediately on the compositor thread",
      "To run the event listener on a Web Worker",
      "To stop events from bubbling to `window`"
    ],
    correctIndex: 1,
    explanation: "Passive listeners let the browser begin scrolling immediately without waiting to see if JS cancels the scroll."
  },
  {
    id: "frontend-basic-mcq-038",
    number: 38,
    refQuestionId: "frontend-basic-045",
    topic: "DOM & Events",
    question: "How is `<div id=\"card\" data-user-role=\"admin\"></div>` accessed in JS via `dataset`?",
    options: [
      "`card.dataset['user-role']`",
      "`card.dataset.user_role`",
      "`card.dataset.userRole`",
      "`card.dataset.role`"
    ],
    correctIndex: 2,
    explanation: "HTML `data-*` kebab-case names automatically convert to camelCase properties on `element.dataset` (`userRole`)."
  },
  {
    id: "frontend-basic-mcq-039",
    number: 39,
    refQuestionId: "frontend-basic-046",
    topic: "DOM & Events",
    question: "What coordinate space do the `top` and `left` properties of `element.getBoundingClientRect()` use?",
    options: [
      "Relative to the top-left of the entire HTML document",
      "Relative to the user's physical monitor resolution",
      "Relative to the element's parent `<div>`",
      "Relative to the current browser viewport"
    ],
    correctIndex: 3,
    explanation: "`getBoundingClientRect()` returns coordinates relative to the visible viewport, accounting for current scroll position and CSS transforms."
  },
  {
    id: "frontend-basic-mcq-040",
    number: 40,
    refQuestionId: "frontend-basic-048",
    topic: "DOM & Events",
    question: "On an `<input type=\"text\">`, how does the `input` event differ from the `change` event?",
    options: [
      "`input` fires immediately on every keystroke/edit, whereas `change` fires after the value is committed on blur/Enter",
      "`change` fires on every keystroke, whereas `input` fires only on form submit",
      "`input` only works on `<textarea>`",
      "They are aliases that fire identically on every keystroke"
    ],
    correctIndex: 0,
    explanation: "Use `input` for real-time updates as the user types; `change` on text inputs waits until the field loses focus after modification."
  },
  {
    id: "frontend-basic-mcq-041",
    number: 41,
    refQuestionId: "frontend-basic-050",
    topic: "Responsive Design & CSS",
    question: "Which media query pattern aligns with a mobile-first CSS architecture?",
    options: [
      "Desktop styles as defaults, overridden by `@media (max-width: 768px)`",
      "Small-screen styles as defaults, progressively enhanced via `@media (min-width: 768px)`",
      "Fixed `px` widths everywhere with `zoom: 0.5` on phones",
      "Separate HTML files served per screen width"
    ],
    correctIndex: 1,
    explanation: "Mobile-first starts with narrow-screen rules as the baseline and adds multi-column enhancements via `min-width` queries."
  },
  {
    id: "frontend-basic-mcq-042",
    number: 42,
    refQuestionId: "frontend-basic-051",
    topic: "Responsive Design & CSS",
    question: "With `box-sizing: border-box`, what is the total rendered width of this element?",
    code: `.box {
  box-sizing: border-box;
  width: 200px;
  padding: 20px;
  border: 5px solid black;
}`,
    language: "css",
    options: [
      "250px",
      "245px",
      "200px",
      "150px"
    ],
    correctIndex: 2,
    explanation: "Under `border-box`, padding and borders are included inside the declared `200px` width rather than added outside."
  },
  {
    id: "frontend-basic-mcq-043",
    number: 43,
    refQuestionId: "frontend-basic-052",
    topic: "Responsive Design & CSS",
    question: "Why is `rem` generally preferred over `px` for body text and UI spacing?",
    options: [
      "`rem` always equals 10px across every browser",
      "`rem` ignores `<html>` font-size completely",
      "`rem` renders faster on the GPU than `px`",
      "`rem` scales proportionally with the root `<html>` font size, respecting user browser accessibility font-size settings"
    ],
    correctIndex: 3,
    explanation: "Because `rem` references the root `<html>` font size, users who increase their browser's default font size get properly scaled typography."
  },
  {
    id: "frontend-basic-mcq-044",
    number: 44,
    refQuestionId: "frontend-basic-053",
    topic: "Responsive Design & CSS",
    question: "What does `font-size: clamp(1rem, 2.5vw, 2rem);` achieve?",
    options: [
      "Scales font size smoothly with viewport width while guaranteeing it never shrinks below `1rem` or grows above `2rem`",
      "Alternates between `1rem`, `2.5vw`, and `2rem` every second",
      "Forces all browsers to lock the font size to `2.5vw`",
      "Applies `1rem` on Safari and `2rem` on Chrome"
    ],
    correctIndex: 0,
    explanation: "`clamp(min, preferred, max)` bounds fluid viewport scaling between safe minimum and maximum sizes."
  },
  {
    id: "frontend-basic-mcq-045",
    number: 45,
    refQuestionId: "frontend-basic-054",
    topic: "Responsive Design & CSS",
    question: "What does `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))` accomplish without media queries?",
    options: [
      "Fixes the grid permanently to 240 columns",
      "Automatically fits as many >=240px columns per row as available space allows and wraps cleanly on smaller screens",
      "Forces every row to stack vertically on desktop",
      "Disables CSS `gap` inside the grid"
    ],
    correctIndex: 1,
    explanation: "`repeat(auto-fit, minmax(240px, 1fr))` creates an intrinsically responsive grid that wraps columns automatically as container width changes."
  },
  {
    id: "frontend-basic-mcq-046",
    number: 46,
    refQuestionId: "frontend-basic-055",
    topic: "Responsive Design & CSS",
    question: "When should you use `<picture>` instead of `<img srcset>` alone?",
    options: [
      "Whenever an image needs an `alt` attribute",
      "Only for animated GIFs",
      "When you need art direction (different crops per breakpoint) or explicit next-gen format fallbacks like AVIF/WebP",
      "Whenever `loading=\"lazy\"` is enabled"
    ],
    correctIndex: 2,
    explanation: "`<picture>` lets you pair `<source>` elements by `media` query (art direction) or `type` (AVIF/WebP fallback)."
  },
  {
    id: "frontend-basic-mcq-047",
    number: 47,
    refQuestionId: "frontend-basic-056",
    topic: "Responsive Design & CSS",
    question: "Which CSS selector has the HIGHEST specificity?",
    options: [
      "`div.card > ul li a.active`",
      "`.header .nav .link:hover`",
      "`*`",
      "`#main-nav .link`"
    ],
    correctIndex: 3,
    explanation: "`#main-nav .link` has specificity `(1, 1, 0)` (one ID), beating any number of classes/elements `(0, X, Y)`."
  },
  {
    id: "frontend-basic-mcq-048",
    number: 48,
    refQuestionId: "frontend-basic-057",
    topic: "Responsive Design & CSS",
    question: "What is a key runtime capability of CSS Custom Properties (`--accent`) that Sass `$accent` variables lack?",
    options: [
      "CSS Custom Properties cascade through the DOM and can be dynamically updated via media queries, classes, or JavaScript at runtime",
      "CSS Custom Properties are stripped out before the browser downloads the file",
      "CSS Custom Properties automatically compile TypeScript",
      "CSS Custom Properties work in IE6 without polyfills"
    ],
    correctIndex: 0,
    explanation: "Unlike build-time Sass variables, CSS custom properties are live DOM-cascading values that update dynamically for themes and JS."
  },
  {
    id: "frontend-basic-mcq-049",
    number: 49,
    refQuestionId: "frontend-basic-058",
    topic: "Responsive Design & CSS",
    question: "Relative to what box is an element with `position: absolute` positioned?",
    options: [
      "Always relative to `<body>`",
      "Its nearest ancestor with a non-`static` `position` (such as `relative`, `absolute`, `fixed`, or `sticky`)",
      "Always relative to the browser viewport",
      "Its immediate parent `<div>` even if `position: static`"
    ],
    correctIndex: 1,
    explanation: "`position: absolute` positions relative to the nearest positioned ancestor (or the initial containing block if none exists)."
  },
  {
    id: "frontend-basic-mcq-050",
    number: 50,
    refQuestionId: "frontend-basic-060",
    topic: "Responsive Design & CSS",
    question: "Why use `margin-inline-start: 1rem` instead of `margin-left: 1rem`?",
    options: [
      "It doubles the margin on mobile screens",
      "It prevents margin collapsing vertically",
      "It automatically flips to the right edge when the page switches to an RTL language like Arabic or Hebrew",
      "It promotes the element to a GPU layer"
    ],
    correctIndex: 2,
    explanation: "Logical properties align with the document's inline writing direction (`ltr` vs `rtl`), simplifying internationalization."
  },
  {
    id: "frontend-basic-mcq-051",
    number: 51,
    refQuestionId: "frontend-basic-062",
    topic: "Responsive Design & CSS",
    question: "How does `object-fit: cover` behave on an `<img>` whose aspect ratio differs from its fixed container?",
    options: [
      "It stretches the image asymmetrically to fit",
      "It shrinks the image inside the box leaving blank letterbox bars",
      "It converts the image into an inline SVG",
      "It preserves aspect ratio while filling the container completely and cropping any excess edges"
    ],
    correctIndex: 3,
    explanation: "`object-fit: cover` fills the entire box cleanly without distortion by cropping overflowing edges; `contain` letterboxes instead."
  },
  {
    id: "frontend-basic-mcq-052",
    number: 52,
    refQuestionId: "frontend-basic-063",
    topic: "Semantic HTML & Accessibility",
    question: "Why should a page wrap its primary content inside `<main>` instead of `<div class=\"main\">`?",
    options: [
      "Screen readers and assistive tech expose `<main>` as a landmark shortcut so users can jump straight to primary content",
      "`<main>` automatically centers content with Flexbox",
      "`<main>` makes child images lazy-load automatically",
      "`<div>` tags are deprecated in HTML5"
    ],
    correctIndex: 0,
    explanation: "Semantic HTML landmark elements (`<main>`, `<nav>`, `<header>`, `<footer>`) create navigation regions for screen reader users."
  },
  {
    id: "frontend-basic-mcq-053",
    number: 53,
    refQuestionId: "frontend-basic-064",
    topic: "Semantic HTML & Accessibility",
    question: "Which HTML element should trigger an in-page action like opening a modal or deleting a draft?",
    options: [
      "`<a href=\"#\">`",
      "`<button type=\"button\">`",
      "`<div onclick=\"...\">`",
      "`<span role=\"text\">`"
    ],
    correctIndex: 1,
    explanation: "`<button type=\"button\">` provides native keyboard focus, `Enter`/`Space` activation, and button semantics; use `<a href>` for URL navigation."
  },
  {
    id: "frontend-basic-mcq-054",
    number: 54,
    refQuestionId: "frontend-basic-065",
    topic: "Semantic HTML & Accessibility",
    question: "Which `<label>` markup correctly associates the label with the input?",
    options: [
      "`<label name=\"email\">Email</label><input id=\"email\" />`",
      "`<label class=\"email\">Email</label><input name=\"email\" />`",
      "`<label for=\"email\">Email</label><input id=\"email\" />`",
      "`<span>Email</span><input aria-placeholder=\"email\" />`"
    ],
    correctIndex: 2,
    explanation: "The `<label for=\"...\">` attribute must match the form control's `id` attribute (or wrap the control directly)."
  },
  {
    id: "frontend-basic-mcq-055",
    number: 55,
    refQuestionId: "frontend-basic-066",
    topic: "Semantic HTML & Accessibility",
    question: "How should `alt` be written on a purely decorative background flourish `<img src=\"/swirl.svg\">`?",
    options: [
      "Omit the `alt` attribute completely",
      "Set `alt=\"decorative swirl image\"`",
      "Set `alt=\"/swirl.svg\"`",
      "Set `alt=\"\"` (empty string)"
    ],
    correctIndex: 3,
    explanation: "An empty `alt=\"\"` tells screen readers to skip decorative images cleanly; omitting `alt` causes them to announce the filename."
  },
  {
    id: "frontend-basic-mcq-056",
    number: 56,
    refQuestionId: "frontend-basic-067",
    topic: "Semantic HTML & Accessibility",
    question: "Why should developers avoid jumping straight from `<h1>` to `<h4>` simply because `<h4>` looks visually smaller?",
    options: [
      "Screen reader users navigate by heading level hierarchy, and skipped levels break the logical document outline",
      "Browsers refuse to apply CSS classes to `<h4>` unless `<h3>` exists",
      "`<h4>` cannot be styled with `font-size` in CSS",
      "HTML parsers convert orphaned `<h4>` tags into `<p>`"
    ],
    correctIndex: 0,
    explanation: "Maintain sequential heading levels (`<h1>` -> `<h2>` -> `<h3>`) for semantic structure and style visual sizes with CSS."
  },
  {
    id: "frontend-basic-mcq-057",
    number: 57,
    refQuestionId: "frontend-basic-069",
    topic: "Semantic HTML & Accessibility",
    question: "Why is `:focus-visible` preferred over writing `*:focus { outline: none; }`?",
    options: [
      "`:focus-visible` removes focus outlines for keyboard users too",
      "`:focus-visible` shows a clear focus ring during keyboard navigation while hiding it on casual mouse clicks",
      "`:focus-visible` automatically submits forms on `Tab`",
      "`:focus-visible` only applies to `<input>` elements"
    ],
    correctIndex: 1,
    explanation: "Removing `:focus` outlines blinds keyboard users; `:focus-visible` preserves clear keyboard focus rings without distracting mouse clicks."
  },
  {
    id: "frontend-basic-mcq-058",
    number: 58,
    refQuestionId: "frontend-basic-070",
    topic: "Semantic HTML & Accessibility",
    question: "What does `tabindex=\"-1\"` allow on a heading or error banner?",
    options: [
      "It inserts the element at the very start of the `Tab` order",
      "It disables CSS hover styles",
      "It allows JavaScript to call `.focus()` on the element without adding it to the `Tab` key sequence",
      "It hides the element from screen readers"
    ],
    correctIndex: 2,
    explanation: "`tabindex=\"-1\"` makes an element programmatically focusable via `.focus()` while keeping it out of the natural `Tab` sequence."
  },
  {
    id: "frontend-basic-mcq-059",
    number: 59,
    refQuestionId: "frontend-basic-071",
    topic: "Semantic HTML & Accessibility",
    question: "What is the First Rule of ARIA?",
    options: [
      "Every `<button>` must also include `role=\"button\"`",
      "Always add `aria-hidden=\"true\"` to `<main>`",
      "ARIA attributes automatically add keyboard event listeners",
      "Use a native HTML element with built-in semantics/behavior whenever available instead of adding ARIA to a `<div>`"
    ],
    correctIndex: 3,
    explanation: "Native HTML elements already include keyboard interactions and accessibility roles; ARIA is for custom controls when no native element suffices."
  },
  {
    id: "frontend-basic-mcq-060",
    number: 60,
    refQuestionId: "frontend-basic-072",
    topic: "Semantic HTML & Accessibility",
    question: "Under WCAG 2.1 Level AA, what is the minimum color contrast ratio required for normal body text?",
    options: [
      "4.5:1",
      "2.0:1",
      "3.0:1",
      "7.0:1"
    ],
    correctIndex: 0,
    explanation: "WCAG AA requires at least 4.5:1 for normal text and 3:1 for large text and UI components (7:1 is Level AAA)."
  },
  {
    id: "frontend-basic-mcq-061",
    number: 61,
    refQuestionId: "frontend-basic-073",
    topic: "Semantic HTML & Accessibility",
    question: "Who benefits most from a 'Skip to main content' link at the top of `<body>`?",
    options: [
      "Search engine bots that ignore CSS",
      "Keyboard-only and switch-device users bypassing repeated header navigation links on every page",
      "Users running ad blockers",
      "Developers debugging CSS Grid"
    ],
    correctIndex: 1,
    explanation: "A skip link becomes visible on `Tab` focus so keyboard users can jump straight past long header menus into `#main`."
  },
  {
    id: "frontend-basic-mcq-062",
    number: 62,
    refQuestionId: "frontend-basic-074",
    topic: "Semantic HTML & Accessibility",
    question: "What happens automatically when you open a native `<dialog>` using `dialog.showModal()`?",
    options: [
      "It stays trapped inside its parent's `overflow: hidden` container",
      "It disables all keyboard input including `Escape`",
      "It renders in the browser's top layer, dims via `::backdrop`, makes background content inert, and closes on `Escape`",
      "It converts into an `<iframe>`"
    ],
    correctIndex: 2,
    explanation: "`showModal()` leverages the native top layer, `::backdrop`, `Escape`-to-close, and automatic background inertness."
  },
  {
    id: "frontend-basic-mcq-063",
    number: 63,
    refQuestionId: "frontend-basic-075",
    topic: "Assets & Media Optimization",
    question: "Which asset format scales infinitely to 4K/Retina displays without pixelation for logos and UI icons?",
    options: [
      "JPEG",
      "PNG",
      "WebP",
      "SVG"
    ],
    correctIndex: 3,
    explanation: "SVG is a vector XML format describing mathematical paths, staying razor-sharp at every zoom level and pixel density."
  },
  {
    id: "frontend-basic-mcq-064",
    number: 64,
    refQuestionId: "frontend-basic-076",
    topic: "Assets & Media Optimization",
    question: "Which raster format generally achieves the smallest file sizes (~50% smaller than JPEG) while supporting transparency and HDR?",
    options: [
      "AVIF",
      "BMP",
      "PNG-24",
      "GIF"
    ],
    correctIndex: 0,
    explanation: "AVIF (AV1 Image File Format) provides state-of-the-art lossy/lossless compression and alpha transparency at roughly half the size of JPEG."
  },
  {
    id: "frontend-basic-mcq-065",
    number: 65,
    refQuestionId: "frontend-basic-077",
    topic: "Assets & Media Optimization",
    question: "What is a major reason to inline a small `<svg>` icon directly in HTML rather than loading it via `<img src=\"icon.svg\">`?",
    options: [
      "Inlined SVGs are cached separately across pages",
      "Inlined SVG paths can be styled dynamically with CSS properties like `fill: currentColor` and transitions",
      "`<img>` cannot render SVG files in modern browsers",
      "Inlined SVGs reduce HTML document byte size"
    ],
    correctIndex: 1,
    explanation: "An `<svg>` inside HTML participates in the DOM and CSS cascade (`currentColor`), whereas `<img src=\"...svg\">` isolates internal SVG paths from page CSS."
  },
  {
    id: "frontend-basic-mcq-066",
    number: 66,
    refQuestionId: "frontend-basic-078",
    topic: "Assets & Media Optimization",
    question: "Where is adding `loading=\"lazy\"` on an `<img>` a performance MISTAKE?",
    options: [
      "On product thumbnails three screens below the fold",
      "On footer partner logos",
      "On the primary above-the-fold hero banner image (the LCP element)",
      "On user avatars inside a collapsed accordion"
    ],
    correctIndex: 2,
    explanation: "Lazy-loading the above-the-fold hero image delays its download until layout runs, worsening Largest Contentful Paint (LCP)."
  },
  {
    id: "frontend-basic-mcq-067",
    number: 67,
    refQuestionId: "frontend-basic-079",
    topic: "Assets & Media Optimization",
    question: "Why should responsive `<img>` elements still include HTML `width` and `height` attributes alongside `max-width: 100%; height: auto;`?",
    options: [
      "To force the browser to ignore CSS media queries",
      "To prevent WebP conversion",
      "To disable browser image caching",
      "So the browser calculates the intrinsic aspect ratio and reserves exact layout space before the image loads"
    ],
    correctIndex: 3,
    explanation: "HTML `width`/`height` attributes let browsers compute `aspect-ratio` immediately, preventing layout shifts while image bytes download."
  },
  {
    id: "frontend-basic-mcq-068",
    number: 68,
    refQuestionId: "frontend-basic-080",
    topic: "Assets & Media Optimization",
    question: "Which attribute hints to the browser's network scheduler to prioritize downloading an above-the-fold hero image early?",
    code: `<img src="/hero.avif" alt="New collection" fetchpriority="high" />`,
    language: "html",
    options: [
      "`fetchpriority=\"high\"`",
      "`loading=\"lazy\"`",
      "`decoding=\"sync\"`",
      "`referrerpolicy=\"no-referrer\"`"
    ],
    correctIndex: 0,
    explanation: "`fetchpriority=\"high\"` boosts the network download priority of critical LCP images ahead of lower-priority assets."
  },
  {
    id: "frontend-basic-mcq-069",
    number: 69,
    refQuestionId: "frontend-basic-081",
    topic: "Assets & Media Optimization",
    question: "What does `font-display: swap;` instruct the browser to do while a WOFF2 web font is still downloading?",
    options: [
      "Hide all text invisibly for up to 3 seconds (FOIT)",
      "Render text immediately using a fallback system font, then swap to the web font once ready",
      "Convert all text into SVG outlines",
      "Block HTML parsing until the font finishes downloading"
    ],
    correctIndex: 1,
    explanation: "`font-display: swap` prevents invisible text (FOIT) by displaying fallback text right away and swapping once the web font loads."
  },
  {
    id: "frontend-basic-mcq-070",
    number: 70,
    refQuestionId: "frontend-basic-083",
    topic: "Assets & Media Optimization",
    question: "Which `<video>` attribute prevents the browser from eagerly downloading megabytes of video before the user presses Play?",
    options: [
      "`autoplay`",
      "`loop`",
      "`preload=\"metadata\"` (or `preload=\"none\"`)",
      "`playsinline`"
    ],
    correctIndex: 2,
    explanation: "`preload=\"metadata\"` fetches only dimensions/duration metadata rather than buffering large video segments upfront."
  },
  {
    id: "frontend-basic-mcq-071",
    number: 71,
    refQuestionId: "frontend-basic-085",
    topic: "Assets & Media Optimization",
    question: "How does `<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>` improve load time?",
    options: [
      "It downloads every font weight on that domain immediately",
      "It caches the entire site offline in Service Worker storage",
      "It disables TLS certificate verification",
      "It performs DNS, TCP, and TLS setup early before specific font URLs are discovered in CSS"
    ],
    correctIndex: 3,
    explanation: "`preconnect` warms up DNS + TCP + TLS handshakes to a critical third-party origin in advance."
  },
  {
    id: "frontend-basic-mcq-072",
    number: 72,
    refQuestionId: "frontend-basic-086",
    topic: "Tooling, Git & Bundling",
    question: "Where should `eslint`, `prettier`, and `vitest` be listed in a frontend app's `package.json`?",
    options: [
      "`devDependencies`",
      "`dependencies`",
      "`peerDependencies`",
      "`optionalDependencies`"
    ],
    correctIndex: 0,
    explanation: "Build, lint, formatting, and test tools are only needed during development/CI and belong in `devDependencies`."
  },
  {
    id: "frontend-basic-mcq-073",
    number: 73,
    refQuestionId: "frontend-basic-087",
    topic: "Tooling, Git & Bundling",
    question: "In `package.json`, which version range matches `\"zod\": \"^3.22.0\"`?",
    options: [
      "Only `3.22.0` exact",
      "`>=3.22.0 <4.0.0` (allows minor and patch updates)",
      "`>=3.22.0 <3.23.0` (allows patch updates only)",
      "Any version including `4.0.0`"
    ],
    correctIndex: 1,
    explanation: "Caret (`^`) permits non-breaking minor and patch upgrades within the same major version (`3.x.x`), while tilde (`~`) restricts to patch upgrades."
  },
  {
    id: "frontend-basic-mcq-074",
    number: 74,
    refQuestionId: "frontend-basic-088",
    topic: "Tooling, Git & Bundling",
    question: "Why should CI pipelines run `npm ci` instead of `npm install`?",
    options: [
      "`npm ci` automatically upgrades all packages to their latest major versions",
      "`npm ci` deletes `package-lock.json` before building",
      "`npm ci` installs exact versions strictly from `package-lock.json` and fails if `package.json` disagrees with the lockfile",
      "`npm ci` skips installing `devDependencies`"
    ],
    correctIndex: 2,
    explanation: "`npm ci` guarantees clean, deterministic, lockfile-exact installs in CI and errors out if the lockfile is stale."
  },
  {
    id: "frontend-basic-mcq-075",
    number: 75,
    refQuestionId: "frontend-basic-090",
    topic: "Tooling, Git & Bundling",
    question: "Which tool is responsible for adding missing runtime methods like `Array.prototype.at` in older browsers, as opposed to syntax conversion?",
    options: [
      "A CSS minifier",
      "A code formatter like Prettier",
      "A DNS resolver",
      "A polyfill (such as `core-js`)"
    ],
    correctIndex: 3,
    explanation: "Transpilers (Babel/SWC) convert newer syntax; polyfills implement missing runtime standard library APIs."
  },
  {
    id: "frontend-basic-mcq-076",
    number: 76,
    refQuestionId: "frontend-basic-091",
    topic: "Tooling, Git & Bundling",
    question: "What is the best practice for production JavaScript Source Maps (`.map`)?",
    options: [
      "Generate them in CI, upload them privately to your error tracker (e.g. Sentry), and omit them from public CDN hosting",
      "Disable source maps completely so production stack traces remain unreadable",
      "Inline source maps as base64 strings inside every public production bundle",
      "Commit `.map` files into `src/`"
    ],
    correctIndex: 0,
    explanation: "Uploading hidden `.map` files privately to your observability platform decodes minified stack traces without exposing source code publicly."
  },
  {
    id: "frontend-basic-mcq-077",
    number: 77,
    refQuestionId: "frontend-basic-092",
    topic: "Tooling, Git & Bundling",
    question: "Why can bundlers tree-shake ES Modules (`import`/`export`) much more reliably than CommonJS (`require`)?",
    options: [
      "ES Modules compress better with PNG",
      "ES Module imports and exports are static and analyzable at build time before code runs",
      "CommonJS files cannot contain functions",
      "ES Modules automatically run inside Service Workers"
    ],
    correctIndex: 1,
    explanation: "Static `import`/`export` syntax allows bundlers to build an exact dependency graph of used symbols without executing code."
  },
  {
    id: "frontend-basic-mcq-078",
    number: 78,
    refQuestionId: "frontend-basic-093",
    topic: "Tooling, Git & Bundling",
    question: "What is the primary distinction between ESLint and Prettier?",
    options: [
      "Prettier transpiles JSX while ESLint bundles CSS",
      "ESLint formats indentation only while Prettier detects unused variables",
      "ESLint analyzes ASTs for bugs and code-quality rules, while Prettier enforces consistent code formatting",
      "They are identical tools with different CLI flags"
    ],
    correctIndex: 2,
    explanation: "ESLint catches semantic/logic issues and rule violations; Prettier handles opinionated whitespace, wrapping, and quote formatting."
  },
  {
    id: "frontend-basic-mcq-079",
    number: 79,
    refQuestionId: "frontend-basic-094",
    topic: "Tooling, Git & Bundling",
    question: "A developer puts a private Stripe secret key in `VITE_STRIPE_SECRET=sk_live_...` and uses it in a React component. What happens?",
    options: [
      "Vite encrypts the secret key automatically at runtime",
      "The key stays hidden on the build server",
      "Browsers strip `VITE_` variables before executing JS",
      "The secret key is inlined directly into public client JS bundles where anyone can read it in DevTools"
    ],
    correctIndex: 3,
    explanation: "Client-prefixed env vars (`VITE_*`, `NEXT_PUBLIC_*`) are baked into browser JS bundles as plain strings; never store secrets there."
  },
  {
    id: "frontend-basic-mcq-080",
    number: 80,
    refQuestionId: "frontend-basic-095",
    topic: "Tooling, Git & Bundling",
    question: "How does Vite achieve ultra-fast dev server startup compared to legacy bundle-everything dev servers?",
    options: [
      "It serves unbundled native ES modules directly to the browser on demand and pre-bundles dependencies with esbuild",
      "It skips JavaScript parsing and executes TypeScript natively in the browser",
      "It compiles the entire app into WebAssembly before serving",
      "It runs only in headless Firefox"
    ],
    correctIndex: 0,
    explanation: "Vite serves source modules over native ESM on demand, avoiding full-app bundling on dev startup."
  },
  {
    id: "frontend-basic-mcq-081",
    number: 81,
    refQuestionId: "frontend-basic-096",
    topic: "Tooling, Git & Bundling",
    question: "What does 'tree shaking' remove from a production JavaScript bundle?",
    options: [
      "CSS custom properties",
      "Unused ES module exports that are never referenced by the application",
      "All `console.warn` statements automatically",
      "HTML `alt` attributes"
    ],
    correctIndex: 1,
    explanation: "Tree shaking performs dead-code elimination on unused ES module exports."
  },
  {
    id: "frontend-basic-mcq-082",
    number: 82,
    refQuestionId: "frontend-basic-097",
    topic: "Tooling, Git & Bundling",
    question: "How do minification and Brotli/Gzip compression complement each other?",
    options: [
      "Brotli renames local JS variables while minification encrypts TLS",
      "If Brotli is enabled, minification has zero benefit",
      "Minification strips whitespace/comments and shortens identifiers at build time; Brotli/Gzip further compresses the HTTP transfer bytes",
      "Minification only works on PNG files"
    ],
    correctIndex: 2,
    explanation: "Minification shrinks source AST/parse size; HTTP compression (Brotli/Gzip) compresses the resulting text over the wire."
  },
  {
    id: "frontend-basic-mcq-083",
    number: 83,
    refQuestionId: "frontend-basic-098",
    topic: "Tooling, Git & Bundling",
    question: "When should you avoid running `git rebase`?",
    options: [
      "On your private local feature branch before opening a PR",
      "When pulling `origin/main` into an unpushed topic branch",
      "When squashing local WIP commits prior to review",
      "On commits already pushed to a shared branch that teammates have based work on"
    ],
    correctIndex: 3,
    explanation: "Rebasing rewrites commit hashes; rewriting shared branch history forces teammates into painful divergent merges."
  },
  {
    id: "frontend-basic-mcq-084",
    number: 84,
    refQuestionId: "frontend-basic-099",
    topic: "Tooling, Git & Bundling",
    question: "Which file SHOULD normally be committed to Git rather than listed in `.gitignore`?",
    options: [
      "`package-lock.json`",
      "`node_modules/`",
      "`.env.local`",
      "`dist/`"
    ],
    correctIndex: 0,
    explanation: "Commit `package-lock.json` so all developers and CI runners install identical dependency trees; ignore `node_modules/`, `dist/`, and `.env.local`."
  },
  {
    id: "frontend-basic-mcq-085",
    number: 85,
    refQuestionId: "frontend-basic-100",
    topic: "Tooling, Git & Bundling",
    question: "What advantage does `npx eslint src/` have over installing `eslint` globally with `npm i -g eslint`?",
    options: [
      "`npx` bypasses `.eslintrc` configuration rules",
      "`npx` runs the project's exact pinned version from `node_modules/.bin` without global version mismatches",
      "`npx` automatically fixes all TypeScript errors",
      "`npx` compiles ESLint into WebAssembly"
    ],
    correctIndex: 1,
    explanation: "`npx` executes local project binaries first, avoiding global CLI version drift across team members."
  },
  {
    id: "frontend-basic-mcq-086",
    number: 86,
    refQuestionId: "frontend-basic-101",
    topic: "Tooling, Git & Bundling",
    question: "Which configuration tells Babel, SWC, and Autoprefixer which browser versions your bundle must support?",
    options: [
      "`.gitignore`",
      "`robots.txt`",
      "`browserslist` (`.browserslistrc` or in `package.json`)",
      "`manifest.json`"
    ],
    correctIndex: 2,
    explanation: "`browserslist` defines target browser support queries consumed consistently by CSS prefixers and JS transpilers."
  },
  {
    id: "frontend-basic-mcq-087",
    number: 87,
    refQuestionId: "frontend-basic-103",
    topic: "Tooling, Git & Bundling",
    question: "What problem do npm/pnpm workspaces solve in a frontend monorepo?",
    options: [
      "They automatically convert React components into Vue",
      "They eliminate the need for `git` commits",
      "They run production databases inside the browser",
      "They link shared internal packages locally across multiple apps without publishing to npm first"
    ],
    correctIndex: 3,
    explanation: "Monorepo workspaces wire local internal packages together so apps consume live changes atomically."
  },
  {
    id: "frontend-basic-mcq-088",
    number: 88,
    refQuestionId: "frontend-basic-104",
    topic: "Tooling, Git & Bundling",
    question: "Why do bundlers generate output filenames like `bundle.4e91c0.js`?",
    options: [
      "Content-hashed filenames allow long-term browser/CDN caching while automatically busting the cache whenever code changes",
      "Browsers refuse to load JS files without numbers in the filename",
      "To encrypt the JavaScript source code",
      "To make source maps unnecessary"
    ],
    correctIndex: 0,
    explanation: "Any code edit produces a brand-new filename hash, forcing browsers to fetch the update while keeping unchanged chunks cached."
  },
  {
    id: "frontend-basic-mcq-089",
    number: 89,
    refQuestionId: "frontend-basic-012",
    topic: "Browser & Rendering",
    question: "Which Chrome DevTools panel shows whether a CSS rule was overridden by a higher-specificity selector and displays the Computed box model?",
    options: [
      "Application",
      "Elements",
      "Network",
      "Memory"
    ],
    correctIndex: 1,
    explanation: "The Elements panel's Styles and Computed tabs inspect matched selectors, cascade overrides, and box-model dimensions."
  },
  {
    id: "frontend-basic-mcq-090",
    number: 90,
    refQuestionId: "frontend-basic-018",
    topic: "HTTP & Networking",
    question: "When designing a REST API call to fetch page 2 of active users (`status=active`), where do those parameters belong?",
    options: [
      "Inside a `GET` request JSON body",
      "Inside custom `Cookie` headers",
      "As URL query parameters (`GET /api/users?status=active&page=2`)",
      "Inside the URL hash fragment (`#page=2`)"
    ],
    correctIndex: 2,
    explanation: "Filtering and pagination on `GET` requests belong in URL query parameters; `GET` bodies are discouraged/unsupported and `#hash` fragments aren't sent to servers."
  },
  {
    id: "frontend-basic-mcq-091",
    number: 91,
    refQuestionId: "frontend-basic-024",
    topic: "HTTP & Networking",
    question: "What is the primary latency benefit of serving static frontend assets through a CDN?",
    options: [
      "CDNs rewrite synchronous JavaScript to be asynchronous",
      "CDNs double the CPU clock speed of the user's phone",
      "CDNs remove the need for DNS lookups",
      "CDNs serve cached assets from edge servers physically close to each user, reducing network RTT"
    ],
    correctIndex: 3,
    explanation: "Geographically distributed CDN edge PoPs minimize physical distance and round-trip latency between client and cached assets."
  },
  {
    id: "frontend-basic-mcq-092",
    number: 92,
    refQuestionId: "frontend-basic-030",
    topic: "Client Storage & Cookies",
    question: "Why is storing a long-lived auth token in `localStorage` riskier against XSS than using an `HttpOnly` cookie?",
    options: [
      "Any injected XSS script can execute `localStorage.getItem(...)` and steal the token, whereas `HttpOnly` cookies cannot be read by JS",
      "`localStorage` broadcasts its contents in plain text over DNS",
      "`localStorage` automatically expires every 60 seconds",
      "`HttpOnly` cookies cannot be sent over HTTPS"
    ],
    correctIndex: 0,
    explanation: "`HttpOnly` makes cookies invisible to JavaScript, preventing direct token theft via XSS."
  },
  {
    id: "frontend-basic-mcq-093",
    number: 93,
    refQuestionId: "frontend-basic-035",
    topic: "Client Storage & Cookies",
    question: "What happens to a cookie set without either `Expires` or `Max-Age`?",
    options: [
      "The browser rejects the cookie immediately",
      "It becomes a session cookie deleted when the browser session ends",
      "It persists permanently for 10 years",
      "It automatically becomes `HttpOnly`"
    ],
    correctIndex: 1,
    explanation: "Without `Expires` or `Max-Age`, browsers treat the cookie as a session cookie."
  },
  {
    id: "frontend-basic-mcq-094",
    number: 94,
    refQuestionId: "frontend-basic-047",
    topic: "DOM & Events",
    question: "What does `new FormData(formElement)` require on `<input>` controls in order to include their values?",
    options: [
      "A `data-form` attribute",
      "A `placeholder` attribute",
      "A `name` attribute",
      "An inline `onchange` handler"
    ],
    correctIndex: 2,
    explanation: "`FormData` keys every successful form control by its HTML `name` attribute."
  },
  {
    id: "frontend-basic-mcq-095",
    number: 95,
    refQuestionId: "frontend-basic-049",
    topic: "DOM & Events",
    question: "When dispatching `new CustomEvent('cart:add', { detail: { id: 7 } })`, where do listeners read `{ id: 7 }` and does it bubble by default?",
    options: [
      "`event.payload`; yes, it bubbles by default",
      "`event.data`; yes, it bubbles by default",
      "`event.target.dataset`; no",
      "`event.detail`; no, `bubbles: true` must be set explicitly"
    ],
    correctIndex: 3,
    explanation: "`CustomEvent` stores payload in `event.detail` and defaults to `bubbles: false` unless `{ bubbles: true }` is passed."
  },
  {
    id: "frontend-basic-mcq-096",
    number: 96,
    refQuestionId: "frontend-basic-059",
    topic: "Responsive Design & CSS",
    question: "Which CSS media query respects users who experience motion sickness from parallax or sliding animations?",
    options: [
      "`@media (prefers-reduced-motion: reduce)`",
      "`@media (prefers-color-scheme: dark)`",
      "`@media (pointer: fine)`",
      "`@media (orientation: portrait)`"
    ],
    correctIndex: 0,
    explanation: "`@media (prefers-reduced-motion: reduce)` detects the user's OS setting to minimize non-essential motion."
  },
  {
    id: "frontend-basic-mcq-097",
    number: 97,
    refQuestionId: "frontend-basic-061",
    topic: "Responsive Design & CSS",
    question: "Why is CSS `gap` preferred over `margin-right` on Flexbox/Grid items?",
    options: [
      "`gap` automatically adds outer padding around the parent container",
      "`gap` applies spacing strictly between adjacent items without leaving extra trailing margin on outer edges",
      "`margin-right` does not work inside Flexbox",
      "`gap` forces items onto a single line"
    ],
    correctIndex: 1,
    explanation: "`gap` inserts gutters solely between tracks/items, eliminating `:last-child` margin reset hacks."
  },
  {
    id: "frontend-basic-mcq-098",
    number: 98,
    refQuestionId: "frontend-basic-068",
    topic: "Semantic HTML & Accessibility",
    question: "Why is setting `<input type=\"email\">` helpful on mobile devices even when you also validate in JS?",
    options: [
      "It encrypts the email before submission",
      "It prevents the user from pasting text",
      "It hints mobile keyboards to display the `@` and `.` keys alongside native format validation",
      "It automatically prevents XSS in backend databases"
    ],
    correctIndex: 2,
    explanation: "Semantic input types (`email`, `tel`, `url`, `number`) trigger optimized virtual keyboards and native browser constraint checks."
  },
  {
    id: "frontend-basic-mcq-099",
    number: 99,
    refQuestionId: "frontend-basic-082",
    topic: "Assets & Media Optimization",
    question: "What advantage do inline/component SVG icons have over traditional icon fonts?",
    options: [
      "Icon fonts cannot be cached by HTTP",
      "SVGs load all 500 icons in one blocking font file",
      "Icon fonts support multi-color gradients easily",
      "SVGs tree-shake per icon, render crisply without font anti-aliasing quirks, and support multi-color fills"
    ],
    correctIndex: 3,
    explanation: "SVG icons avoid missing-glyph boxes, scale sharply, support multi-color styling, and import only the icons actually used."
  },
  {
    id: "frontend-basic-mcq-100",
    number: 100,
    refQuestionId: "frontend-basic-089",
    topic: "Tooling, Git & Bundling",
    question: "What is the primary output of a frontend bundler like Vite/Rollup/webpack during a production build?",
    options: [
      "Optimized, dependency-resolved, minified, content-hashed static asset chunks ready for deployment",
      "A live PostgreSQL database schema",
      "An uncompiled `node_modules` folder for the browser",
      "A browser extension binary"
    ],
    correctIndex: 0,
    explanation: "Production bundlers trace imports, transform/tree-shake modules, minify code, and emit content-hashed chunks."
  }
];

