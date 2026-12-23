export const QUESTIONS = [
  {
    id: "html-css-basic-001",
    number: 1,
    topic: "Document Structure",
    question: "What is the purpose of `<!DOCTYPE html>` and what happens if you omit it?",
    answer: "`<!DOCTYPE html>` is a declaration—not an HTML tag—that instructs the browser to render the document in HTML5 Standards Mode. If you omit it (or place content/comments before it in older parsers), browsers fall back to Quirks Mode, emulating legacy non-standard box-model and layout bugs from IE5/Netscape 4.",
    code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Standards Mode</title>
  </head>
  <body></body>
</html>`,
    language: "html",
    keyTakeaway: "Always place `<!DOCTYPE html>` as the very first line to guarantee Standards Mode rendering."
  },
  {
    id: "html-css-basic-002",
    number: 2,
    topic: "Document Structure",
    question: "Why are the `lang` attribute on `<html>` and `<meta charset=\"UTF-8\">` critical?",
    answer: "The `lang` attribute (`lang=\"en\"`) tells screen readers which pronunciation rules to use, helps search engines index regional content, and enables browser translation prompts and CSS `:lang()` / `hyphens` behavior. `<meta charset=\"UTF-8\">` declares the character encoding within the first 1024 bytes so the browser parses multi-byte Unicode characters and symbols accurately without mojibake.",
    code: `<html lang="en">
  <head>
    <meta charset="UTF-8" />
  </head>
</html>`,
    language: "html",
    keyTakeaway: "Set `<html lang=\"...\">` for accessibility/i18n and `<meta charset=\"UTF-8\">` first inside `<head>`."
  },
  {
    id: "html-css-basic-003",
    number: 3,
    topic: "Document Structure",
    question: "What does `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">` do?",
    answer: "Mobile browsers default to rendering desktop-width virtual viewports (~980px) and zooming out unless told otherwise. Setting `width=device-width` matches the layout viewport width to the device's CSS pixel width, and `initial-scale=1.0` sets a 1:1 CSS-to-device-independent-pixel zoom ratio so responsive media queries behave accurately.",
    code: `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`,
    language: "html",
    keyTakeaway: "Never set `user-scalable=no` or `maximum-scale=1.0` on viewport meta—it blocks pinch-to-zoom for low-vision users."
  },
  {
    id: "html-css-basic-004",
    number: 4,
    topic: "Document Structure",
    question: "What is the difference between `<head>` and `<body>` in an HTML document?",
    answer: "`<head>` holds machine-readable document metadata—such as `<title>`, `<meta>`, `<link>`, `<base>`, and scripts/styles—that is not rendered directly inside the page canvas. `<body>` contains all visible and interactive content rendered in the browser viewport.",
    keyTakeaway: "Metadata belongs in `<head>`; user-facing content belongs in `<body>`."
  },
  {
    id: "html-css-basic-005",
    number: 5,
    topic: "Document Structure",
    question: "How do `defer` and `async` change how `<script>` tags load and execute?",
    answer: "A standard `<script>` in `<head>` blocks HTML parsing while fetching and executing. `async` downloads in parallel without blocking parsing, then pauses parsing immediately to execute as soon as downloaded (execution order is not guaranteed). `defer` also downloads in parallel without blocking parsing, and executes in document order right before `DOMContentLoaded`.",
    code: `<script src="analytics.js" async></script>
<script src="app.js" defer></script>`,
    language: "html",
    keyTakeaway: "Use `defer` for scripts that depend on the DOM or each other; use `async` for independent scripts like analytics."
  },
  {
    id: "html-css-basic-006",
    number: 6,
    topic: "Document Structure",
    question: "What are void elements in HTML5, and do they require a closing slash?",
    answer: "Void elements (such as `<img>`, `<input>`, `<br>`, `<hr>`, `<meta>`, `<link>`, `<source>`, `<wbr>`) cannot have child nodes or closing tags (`</img>` is invalid). In HTML5, a trailing slash (`<br />`) is optional and ignored by the HTML parser, though commonly kept in JSX/XML-friendly formatting.",
    code: `<img src="logo.png" alt="Brand logo" />
<hr />
<input type="email" required />`,
    language: "html",
    keyTakeaway: "Void elements cannot wrap children and never take a separate closing tag."
  },
  {
    id: "html-css-basic-007",
    number: 7,
    topic: "Document Structure",
    question: "What is the conceptual difference between block-level and inline HTML elements?",
    answer: "Block-level elements (`<div>`, `<p>`, `<h1>`, `<section>`) start on a new line, stretch to fill available container width, and accept top/bottom margins and explicit dimensions. Inline elements (`<span>`, `<a>`, `<strong>`, `<em>`) flow within a line of text, wrap across lines, ignore explicit `width`/`height`, and ignore vertical margins (`margin-top`/`margin-bottom`).",
    keyTakeaway: "In HTML5, elements are grouped by content categories (Flow, Phrasing), while visual block/inline layout is controlled by CSS `display`."
  },
  {
    id: "html-css-basic-008",
    number: 8,
    topic: "Document Structure",
    question: "What are HTML global attributes and `data-*` custom attributes?",
    answer: "Global attributes (`id`, `class`, `style`, `title`, `hidden`, `tabindex`, `lang`, `dir`) can be placed on any HTML element. Custom `data-*` attributes store private, page-specific data directly in HTML without non-standard attributes, accessible in JavaScript via `element.dataset` and in CSS via `attr()`.",
    code: `<button type="button" data-user-id="42" data-role="admin" hidden>
  Manage User
</button>`,
    language: "html",
    keyTakeaway: "Use `data-*` attributes for custom metadata rather than inventing non-standard attribute names."
  },
  {
    id: "html-css-basic-009",
    number: 9,
    topic: "Document Structure",
    question: "When and why do you use HTML character entities like `&lt;`, `&amp;`, and `&nbsp;`?",
    answer: "Character entities escape reserved HTML syntax characters so they render as literal text instead of markup—for example `&lt;` (`<`), `&gt;` (`>`), `&amp;` (`&`), and `&quot;` (`\"`). `&nbsp;` inserts a non-breaking space that prevents line wrapping between two words.",
    code: `<p>Use &lt;main&gt; &amp; &lt;footer&gt; for page&nbsp;landmarks.</p>`,
    language: "html",
    keyTakeaway: "Always escape `<` and `&` in literal text, and avoid using `&nbsp;` chains for layout spacing."
  },
  {
    id: "html-css-basic-010",
    number: 10,
    topic: "Document Structure",
    question: "How do HTML comments work and are they completely hidden from users?",
    answer: "HTML comments use `<!-- ... -->` syntax and are not rendered visually or read by screen readers. However, they remain in the raw HTML source and DOM tree, meaning anyone inspecting Page Source or DevTools can read them—and they still add bytes to the payload.",
    code: `<!-- Never store API keys, passwords, or internal TODO secrets here -->`,
    language: "html",
    keyTakeaway: "HTML comments are stripped from visual rendering, not from network responses or DevTools."
  },
  {
    id: "html-css-basic-011",
    number: 11,
    topic: "Document Structure",
    question: "What is the difference between absolute, root-relative, and document-relative URLs?",
    answer: "An absolute URL includes the full scheme and host (`https://example.com/img/a.png`). A root-relative URL starts with `/` (`'/img/a.png'`) and resolves from the domain root regardless of current path. A document-relative URL (`'img/a.png'` or `'../a.png'`) resolves relative to the current directory (or `<base href>` if set).",
    keyTakeaway: "Use root-relative paths (`/assets/...`) for internal site assets to avoid breakage across nested routes."
  },
  {
    id: "html-css-basic-012",
    number: 12,
    topic: "Document Structure",
    question: "Why should links with `target=\"_blank\"` include `rel=\"noopener noreferrer\"`?",
    answer: "Historically, opening a link in a new tab exposed `window.opener` to the destination page, allowing malicious sites to redirect the original tab (reverse tabnabbing) and share process resources. Modern browsers imply `noopener` by default on `target=\"_blank\"`, but explicitly adding `rel=\"noopener noreferrer\"` guarantees legacy safety and omits the `Referer` header when privacy is desired.",
    code: `<a href="https://external.example.com" target="_blank" rel="noopener noreferrer">
  Read Docs
</a>`,
    language: "html",
    keyTakeaway: "Pair `target=\"_blank\"` with `rel=\"noopener\"` (and `noreferrer` if you want to suppress the `Referer` header)."
  },
  {
    id: "html-css-basic-013",
    number: 13,
    topic: "Semantic HTML",
    question: "What is semantic HTML and what concrete benefits does it provide?",
    answer: "Semantic HTML uses elements whose tag names describe their meaning and role (`<header>`, `<nav>`, `<article>`, `<button>`) rather than generic containers (`<div>`, `<span>`). It gives screen readers built-in landmark navigation and keyboard interaction, improves search engine content understanding, and makes codebases self-documenting.",
    keyTakeaway: "Semantic tags give you accessibility, keyboard semantics, and clearer DOM structure for free."
  },
  {
    id: "html-css-basic-014",
    number: 14,
    topic: "Semantic HTML",
    question: "How do `<header>`, `<nav>`, `<main>`, and `<footer>` map to page landmarks?",
    answer: "`<header>` represents introductory content or navigation (when a direct child of `<body>`, it maps to the `banner` landmark). `<nav>` marks major navigation blocks. `<main>` holds the unique dominant content of the document (there should be only one visible `<main>` per page). `<footer>` holds closing metadata, copyright, or links (top-level maps to `contentinfo`).",
    code: `<body>
  <header><nav aria-label="Primary">...</nav></header>
  <main><h1>Dashboard</h1></main>
  <footer><p>&copy; 2026 Prepgram</p></footer>
</body>`,
    language: "html",
    keyTakeaway: "Use landmark tags so assistive technology users can jump directly to navigation, main content, or footer."
  },
  {
    id: "html-css-basic-015",
    number: 15,
    topic: "Semantic HTML",
    question: "When should you choose `<article>` vs `<section>` vs `<div>`?",
    answer: "`<article>` is for self-contained, independently distributable or reusable content (a blog post, product card, or comment). `<section>` groups thematically related content that usually has a heading. `<div>` has zero semantic meaning and should only be used as a styling or layout hook.",
    keyTakeaway: "Ask: 'Would this make sense syndicated in an RSS feed?' -> `<article>`. 'Is it a thematic chapter?' -> `<section>`. 'Just CSS layout?' -> `<div>`."
  },
  {
    id: "html-css-basic-016",
    number: 16,
    topic: "Semantic HTML",
    question: "What are the roles of `<aside>`, `<figure>`, and `<figcaption>`?",
    answer: "`<aside>` represents tangentially related content such as a sidebar, pull quote, or related-links box. `<figure>` wraps self-contained visual or code media (diagrams, photos, charts, code blocks) referenced from the main flow, while `<figcaption>` provides an accessible caption inside `<figure>`.",
    code: `<figure>
  <img src="box-model.svg" alt="CSS box model diagram showing margin, border, padding, and content" />
  <figcaption>Figure 1: Layers of the CSS Box Model.</figcaption>
</figure>`,
    language: "html",
    keyTakeaway: "Wrap captioned images or diagrams in `<figure>` + `<figcaption>` rather than plain `<div>` and `<p>`."
  },
  {
    id: "html-css-basic-017",
    number: 17,
    topic: "Semantic HTML",
    question: "Why should heading levels (`<h1>` through `<h6>`) follow a logical hierarchy?",
    answer: "Screen reader users frequently navigate pages by jumping from heading to heading, forming a mental outline of the document. Skipping levels (e.g., jumping from `<h1>` straight to `<h4>`) breaks that outline. Use one primary `<h1>` describing the page topic and nest `<h2>`–`<h6>` sequentially; never pick a heading tag solely for its default font size.",
    keyTakeaway: "Choose heading tags for document outline structure (`h1` -> `h2` -> `h3`), and style visual sizes with CSS."
  },
  {
    id: "html-css-basic-018",
    number: 18,
    topic: "Semantic HTML",
    question: "What is the semantic difference between `<strong>` vs `<b>` and `<em>` vs `<i>`?",
    answer: "`<strong>` indicates strong importance, seriousness, or urgency, whereas `<b>` merely draws visual attention (like keywords) without extra importance. `<em>` adds verbal stress emphasis that can change a sentence's meaning, whereas `<i>` represents an alternate voice, technical term, ship name, or idiomatic phrase.",
    code: `<p><strong>Warning:</strong> You <em>must</em> back up data before running <i lang="la">rm -rf</i>.</p>`,
    language: "html",
    keyTakeaway: "Use `<strong>` and `<em>` for semantic importance/emphasis; reserve `<b>` and `<i>` for stylistic offsets."
  },
  {
    id: "html-css-basic-019",
    number: 19,
    topic: "Semantic HTML",
    question: "How do `<mark>`, `<del>`, `<ins>`, and `<s>` differ semantically?",
    answer: "`<mark>` highlights text relevant to the user's current context (such as search matches). `<del>` represents text removed from a document edit, while `<ins>` represents newly inserted text. `<s>` renders strikethrough for content that is no longer accurate or relevant (like an old price), rather than a formal document deletion.",
    code: `<p>Price: <s>$99</s> $79</p>
<p>Updated clause: <del>7 days</del> <ins>14 days</ins>.</p>`,
    language: "html",
    keyTakeaway: "Use `<del>`/`<ins>` for tracked edits and `<s>` for outdated values like crossed-out prices."
  },
  {
    id: "html-css-basic-020",
    number: 20,
    topic: "Semantic HTML",
    question: "How should you mark up quotations and abbreviations using `<blockquote>`, `<q>`, `<cite>`, and `<abbr>`?",
    answer: "`<blockquote>` marks extended multi-line quotes (optionally with a `cite` URL attribute), while `<q>` marks short inline quotes and automatically adds quotation marks. `<cite>` names the title of a creative work (not a person's name alone). `<abbr title=\"...\">` expands abbreviations on hover and for assistive tools.",
    code: `<blockquote cite="https://www.w3.org/TR/html5/">
  <p>Semantic markup improves interoperability.</p>
</blockquote>
<p><abbr title="Cascading Style Sheets">CSS</abbr> controls presentation.</p>`,
    language: "html",
    keyTakeaway: "`<cite>` is for titles of works; `<abbr title=\"...\">` provides full expansions for acronyms."
  },
  {
    id: "html-css-basic-021",
    number: 21,
    topic: "Semantic HTML",
    question: "What are `<time>` and `<address>` used for in HTML5?",
    answer: "`<time datetime=\"...\">` pairs human-readable dates/times with an ISO 8601 machine-readable `datetime` value for search engines and calendars. `<address>` provides contact information (email, physical address, social handle) specifically for the nearest `<article>` or `<body>` author/owner—not arbitrary postal addresses.",
    code: `<p>Published on <time datetime="2026-04-15T09:00:00Z">April 15, 2026</time></p>
<address>
  Contact: <a href="mailto:support@prepgram.dev">support@prepgram.dev</a>
</address>`,
    language: "html",
    keyTakeaway: "`<address>` is for author/owner contact details, and `<time datetime=\"...\">` exposes machine-readable timestamps."
  },
  {
    id: "html-css-basic-022",
    number: 22,
    topic: "Semantic HTML",
    question: "How do `<details>` and `<summary>` create a native accordion without JavaScript?",
    answer: "`<details>` defines a disclosure widget that toggles open and closed when the user clicks its first child `<summary>` element. Adding the boolean `open` attribute starts it expanded, and the browser automatically handles keyboard focus, Enter/Space toggling, and `aria-expanded` state.",
    code: `<details>
  <summary>What is included in the Pro plan?</summary>
  <p>Unlimited mock interviews and custom study tracks.</p>
</details>`,
    language: "html",
    keyTakeaway: "`<details>` + `<summary>` delivers an accessible, zero-JS disclosure accordion out of the box."
  },
  {
    id: "html-css-basic-023",
    number: 23,
    topic: "Semantic HTML",
    question: "What is the native `<dialog>` element and how does `showModal()` differ from `show()`?",
    answer: "The `<dialog>` element represents a native dialog box or modal. Calling `dialog.show()` opens it non-modally inline without blocking the rest of the page. Calling `dialog.showModal()` places it in the browser's top layer with a `::backdrop` pseudo-element, makes background DOM inert, and closes on `Escape` automatically.",
    code: `<dialog id="confirm-dialog">
  <p>Delete this item?</p>
  <form method="dialog">
    <button value="cancel">Cancel</button>
    <button value="confirm">Delete</button>
  </form>
</dialog>`,
    language: "html",
    keyTakeaway: "Prefer native `<dialog>` with `showModal()` over custom modal `<div>` overlays for built-in top-layer and Escape handling."
  },
  {
    id: "html-css-basic-024",
    number: 24,
    topic: "Semantic HTML",
    question: "How do `<pre>`, `<code>`, `<kbd>`, and `<samp>` work together?",
    answer: "`<code>` marks inline or block computer code. `<pre>` preserves exact whitespace, indentation, and line breaks. Wrapping `<code>` inside `<pre>` displays formatted code blocks. `<kbd>` represents user keyboard/voice input, while `<samp>` represents sample program output.",
    code: `<pre><code>const sum = (a, b) => a + b;</code></pre>
<p>Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to see <samp>Saved!</samp>.</p>`,
    language: "html",
    keyTakeaway: "Combine `<pre><code>...</code></pre>` for multi-line code blocks so indentation is preserved."
  },
  {
    id: "html-css-basic-025",
    number: 25,
    topic: "Semantic HTML",
    question: "When should you use `<button>` vs `<a>`, and why shouldn't you use a clickable `<div>`?",
    answer: "Use `<a href=\"...\">` for navigation to a URL or page anchor; use `<button>` for triggering actions (submitting forms, opening modals, toggling UI). A clickable `<div>` lacks keyboard focusability, Enter/Space activation, and button role announcements unless you manually reimplement `tabindex`, `role`, and key handlers.",
    keyTakeaway: "Links navigate (`<a>`); buttons act (`<button>`). Never use `<div>` as a substitute for either."
  },
  {
    id: "html-css-basic-026",
    number: 26,
    topic: "Semantic HTML",
    question: "When should you use `<ul>`, `<ol>`, and `<dl>` lists?",
    answer: "Use `<ul>` (unordered list) when item order does not change meaning (such as nav links or feature bullets). Use `<ol>` (ordered list) when sequence matters (recipes, rankings), supporting `start`, `reversed`, and `type`. Use `<dl>` (description list) with `<dt>` terms and `<dd>` descriptions for key-value pairs, glossaries, or FAQs.",
    code: `<dl>
  <dt>LCP</dt>
  <dd>Largest Contentful Paint</dd>
</dl>`,
    language: "html",
    keyTakeaway: "`<ul>` for unordered sets, `<ol>` for ranked/sequential steps, and `<dl>` for term-definition pairs."
  },
  {
    id: "html-css-basic-027",
    number: 27,
    topic: "Forms & Inputs",
    question: "What do the `action`, `method`, and `enctype` attributes on `<form>` control?",
    answer: "`action` sets the destination URL receiving form data. `method` specifies the HTTP verb: `GET` appends form fields as URL query parameters (ideal for idempotent searches/bookmarks), while `POST` sends data in the HTTP request body (required for mutations and sensitive payloads). `enctype` defines encoding—`multipart/form-data` is mandatory when uploading files.",
    code: `<form action="/upload" method="POST" enctype="multipart/form-data">
  <input type="file" name="avatar" />
  <button type="submit">Upload</button>
</form>`,
    language: "html",
    keyTakeaway: "File uploads always require `method=\"POST\"` and `enctype=\"multipart/form-data\"`."
  },
  {
    id: "html-css-basic-028",
    number: 28,
    topic: "Forms & Inputs",
    question: "How do you properly associate a `<label>` with a form control, and why does it matter?",
    answer: "Explicitly link a `<label>` by matching its `for` attribute to the input's `id`, or implicitly wrap the input inside `<label>...</label>`. Proper association expands the clickable/tappable hit area (especially helpful for checkboxes and radios) and ensures screen readers announce the label when the field receives focus.",
    code: `<label for="user-email">Email Address</label>
<input id="user-email" name="email" type="email" required />`,
    language: "html",
    keyTakeaway: "Prefer explicit `for` + `id` pairing so labels work reliably with CSS layouts and assistive technology."
  },
  {
    id: "html-css-basic-029",
    number: 29,
    topic: "Forms & Inputs",
    question: "Why use semantic `<input>` types like `email`, `tel`, `url`, and `number` instead of `type=\"text\"`?",
    answer: "HTML5 input types provide built-in client-side validation (`email`, `url`, `number`), constrain input behavior (`number` spinners, `search` clear button), and display tailored virtual keyboards on mobile devices (such as `@` keys for `email` or numeric pads for `tel`). Unsupported types gracefully fall back to `type=\"text\"`.",
    keyTakeaway: "Specific input types improve mobile UX and deliver free baseline validation with zero JavaScript."
  },
  {
    id: "html-css-basic-030",
    number: 30,
    topic: "Forms & Inputs",
    question: "How do `date`, `range`, `color`, and `hidden` input types behave?",
    answer: "`type=\"date\"` renders a native date picker submitting ISO `YYYY-MM-DD`. `type=\"range\"` creates a slider constrained by `min`, `max`, and `step`. `type=\"color\"` opens an OS color picker returning `#rrggbb`. `type=\"hidden\"` submits non-visible data (like CSRF tokens or record IDs) without UI—though users can still tamper with it in DevTools.",
    keyTakeaway: "Never trust `type=\"hidden\"` values without server-side validation, since clients can edit any DOM attribute."
  },
  {
    id: "html-css-basic-031",
    number: 31,
    topic: "Forms & Inputs",
    question: "How do `<input type=\"checkbox\">` and `<input type=\"radio\">` differ in grouping and submission?",
    answer: "Checkboxes allow selecting zero, one, or multiple independent options; only checked checkboxes submit their `name=value` pair (defaulting to `on` if `value` is omitted). Radio buttons share the same `name` attribute to form a mutually exclusive group where only one option can be selected at a time.",
    code: `<input type="radio" id="plan-free" name="plan" value="free" checked />
<label for="plan-free">Free</label>
<input type="radio" id="plan-pro" name="plan" value="pro" />
<label for="plan-pro">Pro</label>`,
    language: "html",
    keyTakeaway: "Give radio buttons an identical `name` to enforce single selection, and always set explicit `value` attributes."
  },
  {
    id: "html-css-basic-032",
    number: 32,
    topic: "Forms & Inputs",
    question: "How do `<select>`, `<option>`, and `<optgroup>` organize dropdown choices?",
    answer: "`<select>` creates a dropdown (or multi-select list box with the `multiple` attribute). Each `<option>` defines a choice, submitting its `value` attribute (or its text content if `value` is omitted). `<optgroup label=\"...\">` visually and semantically groups related `<option>` items under a non-selectable heading.",
    code: `<label for="framework">Framework</label>
<select id="framework" name="framework">
  <optgroup label="React Ecosystem">
    <option value="next">Next.js</option>
    <option value="remix">Remix</option>
  </optgroup>
</select>`,
    language: "html",
    keyTakeaway: "Use `<optgroup>` to organize long `<select>` menus into scannable categories."
  },
  {
    id: "html-css-basic-033",
    number: 33,
    topic: "Forms & Inputs",
    question: "How does `<textarea>` differ from `<input type=\"text\">`?",
    answer: "`<input type=\"text\">` is a void element for single-line input whose initial value comes from the `value` attribute. `<textarea>` is a multi-line text control with an opening and closing tag whose initial value lives between `<textarea>...</textarea>`, sized by `rows`/`cols` or CSS and resizable via CSS `resize`.",
    code: `<label for="bio">Bio</label>
<textarea id="bio" name="bio" rows="4" maxlength="300">Frontend engineer</textarea>`,
    language: "html",
    keyTakeaway: "Set `<textarea>` default text as its inner content, never via a `value` attribute."
  },
  {
    id: "html-css-basic-034",
    number: 34,
    topic: "Forms & Inputs",
    question: "What is the purpose of `<fieldset>` and `<legend>`?",
    answer: "`<fieldset>` groups related form controls (such as a shipping address section or a radio group), while `<legend>` provides a collective caption for the group. Screen readers announce the `<legend>` alongside the individual field label, and adding `disabled` to `<fieldset>` disables all descendant controls inside it.",
    code: `<fieldset>
  <legend>Notification Preferences</legend>
  <label><input type="checkbox" name="email_opt" /> Email</label>
  <label><input type="checkbox" name="sms_opt" /> SMS</label>
</fieldset>`,
    language: "html",
    keyTakeaway: "Always wrap related radio/checkbox groups in `<fieldset>` + `<legend>` so assistive tech announces group context."
  },
  {
    id: "html-css-basic-035",
    number: 35,
    topic: "Forms & Inputs",
    question: "How does `<datalist>` provide native autocomplete suggestions?",
    answer: "`<datalist id=\"...\">` holds predefined `<option>` values and links to an `<input>` whose `list` attribute matches the datalist's `id`. Unlike `<select>`, `<datalist>` allows users to pick a suggested option or still type any arbitrary free-form value.",
    code: `<label for="browser">Browser</label>
<input id="browser" name="browser" list="browser-options" />
<datalist id="browser-options">
  <option value="Chrome"></option>
  <option value="Firefox"></option>
  <option value="Safari"></option>
</datalist>`,
    language: "html",
    keyTakeaway: "Use `<datalist>` when you want autocomplete suggestions without restricting custom user input."
  },
  {
    id: "html-css-basic-036",
    number: 36,
    topic: "Forms & Inputs",
    question: "What is the default `type` of a `<button>` inside a `<form>`, and why does it often cause bugs?",
    answer: "Inside a `<form>`, a `<button>` without a `type` attribute defaults to `type=\"submit\"`. Clicking an un-typed button intended to open a dropdown or toggle a password preview will accidentally submit the form and reload the page. Always specify `type=\"button\"` for non-submitting buttons.",
    code: `<form>
  <button type="button" onclick="togglePreview()">Preview</button>
  <button type="submit">Save</button>
</form>`,
    language: "html",
    keyTakeaway: "Always declare `type=\"button\"` on buttons inside forms unless they are explicitly meant to submit."
  },
  {
    id: "html-css-basic-037",
    number: 37,
    topic: "Forms & Inputs",
    question: "How does HTML5 native constraint validation work (`required`, `pattern`, `min`/`max`, `minlength`)?",
    answer: "Attributes like `required`, `minlength`, `maxlength`, `min`, `max`, `step`, and `pattern` (a regex anchored automatically to the full string) trigger native browser validation before submission and expose CSS `:valid`/`:invalid` states and the Constraint Validation API (`checkValidity()`). Server-side validation is still mandatory because client checks are easily bypassed.",
    code: `<input type="text" name="zip" pattern="[0-9]{5}" title="5-digit ZIP code" required />`,
    language: "html",
    keyTakeaway: "Use HTML5 validation for instant UX feedback, never as a replacement for server-side validation."
  },
  {
    id: "html-css-basic-038",
    number: 38,
    topic: "Forms & Inputs",
    question: "Why should `placeholder` never replace `<label>`?",
    answer: "`placeholder` disappears as soon as the user begins typing, hurting short-term memory and error review. Many screen readers skip placeholders or treat them inconsistently, and default placeholder contrast is often below WCAG 4.5:1 thresholds. Always provide a persistent visible `<label>` and reserve `placeholder` for short format examples.",
    keyTakeaway: "Placeholders are temporary input hints; `<label>` is permanent accessible identification."
  },
  {
    id: "html-css-basic-039",
    number: 39,
    topic: "Forms & Inputs",
    question: "What are the key differences between `disabled` and `readonly` on form inputs?",
    answer: "A `disabled` control cannot be edited, cannot receive keyboard focus via Tab, is skipped from form submission completely, and matches `:disabled`. A `readonly` control cannot be edited, *can* still receive focus and text selection, *is* included in form submission, and only applies to text-like inputs/textareas (not checkboxes or `<select>`).",
    keyTakeaway: "Need the value submitted and focusable? Use `readonly`. Want it excluded from Tab order and submission? Use `disabled`."
  },
  {
    id: "html-css-basic-040",
    number: 40,
    topic: "Forms & Inputs",
    question: "How do `autocomplete`, `novalidate`, and `formnovalidate` affect form behavior?",
    answer: "`autocomplete` accepts semantic tokens (`email`, `given-name`, `new-password`, `current-password`, `one-time-code`) so password managers and autofill populate fields accurately. `novalidate` on `<form>` disables native browser validation tooltips (useful when rendering custom validation UI), while `formnovalidate` on a specific submit button (like 'Save Draft') skips validation for that button only.",
    keyTakeaway: "Use `autocomplete` tokens to streamline checkout/auth flows and `formnovalidate` for 'Save Draft' actions."
  },
  {
    id: "html-css-basic-041",
    number: 41,
    topic: "Forms & Inputs",
    question: "When should you use `<progress>` vs `<meter>` vs `<output>`?",
    answer: "`<progress>` indicates task completion toward a goal (e.g., file upload at 70%, or indeterminate loading without `value`). `<meter>` represents a scalar measurement within a known range with thresholds (`low`, `high`, `optimum`—such as disk usage or password strength). `<output>` displays the calculated result of a form interaction.",
    code: `<progress value="70" max="100">70%</progress>
<meter min="0" max="100" low="30" high="80" optimum="20" value="85">85%</meter>`,
    language: "html",
    keyTakeaway: "`<progress>` is for dynamic task completion; `<meter>` is for static/gauged ranges like battery or disk space."
  },
  {
    id: "html-css-basic-042",
    number: 42,
    topic: "Forms & Inputs",
    question: "What do the `accept` and `multiple` attributes do on `<input type=\"file\">`?",
    answer: "`accept` hints to the OS file picker which MIME types or extensions to filter (e.g., `accept=\"image/*,.pdf\"`), improving UX—though users can still choose 'All Files', so server validation remains required. `multiple` allows selecting more than one file in a single picker dialog.",
    code: `<input type="file" name="docs" accept=".pdf,image/png,image/jpeg" multiple />`,
    language: "html",
    keyTakeaway: "`accept` filters the native file picker for convenience; always validate file types and sizes on the server."
  },
  {
    id: "html-css-basic-043",
    number: 43,
    topic: "Forms & Inputs",
    question: "What do `inputmode` and `enterkeyhint` do on mobile devices?",
    answer: "`inputmode` (`numeric`, `decimal`, `tel`, `email`, `search`) selects the soft keyboard layout without changing the input's `type` validation (ideal for OTP codes or credit cards with `type=\"text\" inputmode=\"numeric\"`). `enterkeyhint` customizes the mobile Enter key label (`search`, `send`, `next`, `done`).",
    code: `<input type="text" inputmode="numeric" pattern="[0-9]{6}" enterkeyhint="done" />`,
    language: "html",
    keyTakeaway: "Use `type=\"text\" inputmode=\"numeric\"` for digits like ZIP or OTP codes where `type=\"number\"` spinners aren't wanted."
  },
  {
    id: "html-css-basic-044",
    number: 44,
    topic: "Forms & Inputs",
    question: "Why should `autofocus` and positive `tabindex` values (`tabindex=\"1\"`) be used cautiously?",
    answer: "Overusing `autofocus` can disorient screen reader users by skipping page headings and announcements, and scrolls mobile viewports unexpectedly. Positive `tabindex` values (`> 0`) hijack natural DOM tab order, creating fragile, confusing keyboard traps. Stick to `tabindex=\"0\"` (natural order) or `tabindex=\"-1\"` (programmatic focus only).",
    keyTakeaway: "Avoid positive `tabindex` values—structure the DOM in logical reading order instead."
  },
  {
    id: "html-css-basic-045",
    number: 45,
    topic: "Tables & Media",
    question: "What is the proper semantic anatomy of an HTML `<table>`?",
    answer: "A well-structured data table includes `<caption>` (accessible title), `<thead>` (column header rows), `<tbody>` (main data rows, allowing multiple grouped sections), and optionally `<tfoot>` (summary/totals row). Browsers can repeat `<thead>` and `<tfoot>` across printed pages and scroll `<tbody>` independently.",
    code: `<table>
  <caption>Quarterly Revenue</caption>
  <thead>
    <tr><th scope="col">Quarter</th><th scope="col">Revenue</th></tr>
  </thead>
  <tbody>
    <tr><td>Q1</td><td>$120k</td></tr>
  </tbody>
</table>`,
    language: "html",
    keyTakeaway: "Tables are strictly for tabular data—never page layout—and should use `<caption>`, `<thead>`, and `<tbody>`."
  },
  {
    id: "html-css-basic-046",
    number: 46,
    topic: "Tables & Media",
    question: "Why is `scope=\"col\"` or `scope=\"row\"` important on `<th>` elements?",
    answer: "The `scope` attribute explicitly tells assistive technologies whether a header cell `<th>` labels an entire column (`scope=\"col\"`), row (`scope=\"row\"`), column group (`colgroup`), or row group (`rowgroup`). Without it, screen readers may struggle to announce the right header context when users navigate complex table cells.",
    keyTakeaway: "Always pair `<th>` headers with `scope=\"col\"` or `scope=\"row\"` for accessible data tables."
  },
  {
    id: "html-css-basic-047",
    number: 47,
    topic: "Tables & Media",
    question: "How do `colspan` and `rowspan` work in HTML tables?",
    answer: "`colspan=\"N\"` makes a `<td>` or `<th>` span horizontally across `N` columns, while `rowspan=\"N\"` makes it span vertically across `N` rows. Subsequent rows must omit the cells occupied by an active `rowspan` so the column grid stays aligned.",
    code: `<tr>
  <th scope="row" rowspan="2">Engineering</th>
  <td>Frontend</td>
</tr>
<tr>
  <td>Backend</td>
</tr>`,
    language: "html",
    keyTakeaway: "When a cell uses `rowspan` or `colspan`, reduce the cell count in the affected row/columns accordingly."
  },
  {
    id: "html-css-basic-048",
    number: 48,
    topic: "Tables & Media",
    question: "How should you write the `alt` attribute for informative vs decorative `<img>` elements?",
    answer: "For informative images, `alt` should concisely convey the image's meaning or function in context (avoiding redundant prefixes like 'Image of...'). For purely decorative images (borders, abstract flourishes), provide an empty `alt=\"\"` so screen readers skip them—never omit the `alt` attribute completely, or screen readers may read the raw filename.",
    code: `<!-- Informative -->
<img src="chart.png" alt="Sales rose 24% in Q3" />
<!-- Decorative -->
<img src="divider-swirl.svg" alt="" />`,
    language: "html",
    keyTakeaway: "Every `<img>` needs an `alt` attribute: descriptive text if meaningful, `alt=\"\"` if purely decorative."
  },
  {
    id: "html-css-basic-049",
    number: 49,
    topic: "Tables & Media",
    question: "Why should you include explicit `width` and `height` attributes on `<img>` tags even when CSS resizes them?",
    answer: "Modern browsers use the HTML `width` and `height` attributes to calculate the image's intrinsic aspect ratio before the image file finishes downloading. Combined with `img { max-width: 100%; height: auto; }`, the browser reserves exact vertical space during initial layout, preventing Cumulative Layout Shift (CLS).",
    code: `<img src="hero.jpg" alt="Mountain sunrise" width="1200" height="800" />`,
    language: "html",
    keyTakeaway: "Adding HTML `width` and `height` lets browsers reserve aspect-ratio space early and eliminates image CLS."
  },
  {
    id: "html-css-basic-050",
    number: 50,
    topic: "Tables & Media",
    question: "How does `loading=\"lazy\"` work on `<img>` and `<iframe>`, and when should you avoid it?",
    answer: "`loading=\"lazy\"` defers fetching off-screen images or iframes until the user scrolls near them, saving bandwidth and speeding up initial load. However, never apply `loading=\"lazy\"` to above-the-fold hero or LCP (Largest Contentful Paint) images, because deferring them delays discovery and hurts LCP performance.",
    keyTakeaway: "Use `loading=\"lazy\"` only for below-the-fold media; keep above-the-fold LCP images eager."
  },
  {
    id: "html-css-basic-051",
    number: 51,
    topic: "Tables & Media",
    question: "What attributes govern `<video>` playback behavior in modern browsers?",
    answer: "`controls` displays native play/volume/fullscreen controls. `poster` shows a placeholder image before playback. `loop` restarts playback automatically, and `playsinline` prevents iOS Safari from forcing fullscreen. Crucially, browsers block `autoplay` with sound—`muted` is required alongside `autoplay` for automatic playback.",
    code: `<video controls autoplay muted loop playsinline poster="preview.jpg" width="640" height="360">
  <source src="demo.webm" type="video/webm" />
  <source src="demo.mp4" type="video/mp4" />
</video>`,
    language: "html",
    keyTakeaway: "Autoplaying `<video>` in modern browsers requires `muted` (and `playsinline` on iOS)."
  },
  {
    id: "html-css-basic-052",
    number: 52,
    topic: "Tables & Media",
    question: "How do `<source>` and `<track>` enhance `<video>` and `<audio>` elements?",
    answer: "Multiple `<source>` tags let the browser pick the first format/codec it supports (e.g., WebM/AV1 before MP4/H.264). `<track>` attaches external WebVTT (`.vtt`) text tracks for accessibility—such as closed captions (`kind=\"captions\"`), translations (`kind=\"subtitles\"`), or audio descriptions.",
    code: `<video controls>
  <source src="talk.mp4" type="video/mp4" />
  <track src="captions-en.vtt" kind="captions" srclang="en" label="English" default />
</video>`,
    language: "html",
    keyTakeaway: "Provide `<track kind=\"captions\">` with WebVTT files so deaf and hard-of-hearing users can access video audio."
  },
  {
    id: "html-css-basic-053",
    number: 53,
    topic: "Tables & Media",
    question: "What do the `title` and `sandbox` attributes do on an `<iframe>`?",
    answer: "`title` gives an `<iframe>` an accessible name announced by screen readers so users know what embedded content it holds. `sandbox` restricts the embedded page's capabilities (blocking scripts, form submissions, popups, and same-origin access by default) unless specific tokens like `allow-scripts` are opted back in.",
    code: `<iframe
  src="https://widget.example.com"
  title="Interactive Mortgage Calculator"
  sandbox="allow-scripts"
  loading="lazy"
></iframe>`,
    language: "html",
    keyTakeaway: "Always give iframes a descriptive `title` for accessibility and `sandbox` untrusted third-party embeds."
  },
  {
    id: "html-css-basic-054",
    number: 54,
    topic: "Tables & Media",
    question: "What is the fundamental difference between `<svg>` and `<canvas>`?",
    answer: "`<svg>` is a resolution-independent vector format stored as DOM nodes (paths, circles, text) that can be styled with CSS, inspected, and made accessible via ARIA/title. `<canvas>` is a single bitmap drawing surface driven via imperative JavaScript APIs—faster for thousands of moving particles or pixel manipulation, but blurs on zoom unless DPI-scaled and has no internal DOM.",
    keyTakeaway: "Use `<svg>` for crisp icons, logos, and interactive charts; use `<canvas>` for high-frequency games, pixel filters, or massive particle scenes."
  },
  {
    id: "html-css-basic-055",
    number: 55,
    topic: "Tables & Media",
    question: "How do you declare a favicon and touch icons in HTML5?",
    answer: "Use `<link rel=\"icon\">` inside `<head>` pointing to SVG (supports dark mode via `@media (prefers-color-scheme: dark)`), PNG, or `.ico` files. Apple iOS home-screen icons use `<link rel=\"apple-touch-icon\">`.",
    code: `<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`,
    language: "html",
    keyTakeaway: "SVG favicons scale cleanly on high-DPI displays and can adapt to dark mode with embedded CSS media queries."
  },
  {
    id: "html-css-basic-056",
    number: 56,
    topic: "Tables & Media",
    question: "How do the `download` attribute and `mailto:` / `tel:` URI schemes work on `<a>`?",
    answer: "The `download` attribute prompts the browser to download a same-origin linked resource instead of navigating to it, optionally specifying a suggested filename (`download=\"report.pdf\"`). `mailto:` opens the user's email client, and `tel:` initiates a phone call on supported devices.",
    code: `<a href="/files/invoice-88.pdf" download="Invoice-88.pdf">Download PDF</a>
<a href="tel:+15550199">Call Support</a>`,
    language: "html",
    keyTakeaway: "The `download` attribute only works for same-origin URLs (or `blob:`/`data:` URLs); cross-origin downloads require a `Content-Disposition: attachment` header."
  },
  {
    id: "html-css-basic-057",
    number: 57,
    topic: "CSS Selectors & Cascade",
    question: "What are the three ways to add CSS to an HTML document, and which is preferred?",
    answer: "CSS can be added via external stylesheets (`<link rel=\"stylesheet\" href=\"...\">`), internal `<style>` blocks in `<head>`, or inline `style=\"...\"` attributes. External stylesheets are preferred because they separate structure from presentation, keep HTML clean, and can be cached across pages by the browser.",
    keyTakeaway: "Prefer external stylesheets for caching and maintainability; reserve inline `style` for dynamic JS values."
  },
  {
    id: "html-css-basic-058",
    number: 58,
    topic: "CSS Selectors & Cascade",
    question: "How do universal (`*`), type, class (`.`), and ID (`#`) selectors differ?",
    answer: "The universal selector (`*`) matches all elements (0 specificity). Type selectors (`p`, `h1`) match by tag name. Class selectors (`.card`) match any element with that class token and are reusable across the page. ID selectors (`#header`) target a unique `id` and carry high specificity, making overrides harder.",
    keyTakeaway: "Style primarily with classes for reusability and manageable specificity; reserve IDs for fragment links and JS/label hooks."
  },
  {
    id: "html-css-basic-059",
    number: 59,
    topic: "CSS Selectors & Cascade",
    question: "What is the difference between a selector list (`,`) and a descendant combinator (space)?",
    answer: "A selector list (`h1, h2`) applies the same ruleset independently to both `<h1>` and `<h2>` elements. A descendant combinator (`.card p`) targets `<p>` elements located anywhere inside an element with class `card`, at any nesting depth.",
    code: `/* Selector list: targets both h1 and h2 */
h1, h2 { font-family: Georgia, serif; }

/* Descendant combinator: p anywhere inside .card */
.card p { color: #334155; }`,
    language: "css",
    keyTakeaway: "Commas separate independent selectors; spaces match nested descendants."
  },
  {
    id: "html-css-basic-060",
    number: 60,
    topic: "CSS Selectors & Cascade",
    question: "Compare the child (`>`), next-sibling (`+`), and subsequent-sibling (`~`) combinators.",
    answer: "`A > B` matches `B` only if it is a *direct* child of `A`. `A + B` matches `B` only if it immediately follows `A` as its very next sibling sharing the same parent. `A ~ B` matches any `B` that follows `A` anywhere later among the same parent's children.",
    code: `.nav > li { display: inline-block; }
h2 + p { margin-top: 0.25rem; }
input:checked ~ .panel { display: block; }`,
    language: "css",
    keyTakeaway: "`>` restricts to direct children; `+` matches the immediately following sibling; `~` matches all following siblings."
  },
  {
    id: "html-css-basic-061",
    number: 61,
    topic: "CSS Selectors & Cascade",
    question: "How do CSS attribute selectors (`[attr]`, `^=`, `$=`, `*=`) match elements?",
    answer: "`[disabled]` matches presence of an attribute. `[type=\"email\"]` matches exact value. `[href^=\"https\"]` matches values starting with a prefix, `[href$=\".pdf\"]` matches values ending with a suffix, and `[class*=\"btn-\"]` matches substring anywhere in the value.",
    code: `a[href^="https://"]::after { content: " ↗"; }
a[href$=".pdf"] { font-weight: 600; }`,
    language: "css",
    keyTakeaway: "Use `^=` (starts with), `$=` (ends with), and `*=` (contains) to style links or inputs without extra classes."
  },
  {
    id: "html-css-basic-062",
    number: 62,
    topic: "CSS Selectors & Cascade",
    question: "What is the LVHA rule for link pseudo-classes (`:link`, `:visited`, `:hover`, `:active`)?",
    answer: "Because these pseudo-classes share equal specificity, later rules in source order override earlier ones. Ordering them `:link`, `:visited`, `:hover`, `:focus`, `:active` (LVHA / LVFHA) ensures `:hover` and `:active` still visually override `:link` and `:visited` instead of being masked by them.",
    code: `a:link { color: #1d4ed8; }
a:visited { color: #6d28d9; }
a:hover, a:focus { text-decoration: underline; }
a:active { color: #dc2626; }`,
    language: "css",
    keyTakeaway: "Order interactive link states as `:link` -> `:visited` -> `:hover`/`:focus` -> `:active` so active/hover styles aren't shadowed."
  },
  {
    id: "html-css-basic-063",
    number: 63,
    topic: "CSS Selectors & Cascade",
    question: "How does `:nth-child()` work, and how does it differ from `:first-child` and `:last-child`?",
    answer: "`:first-child` matches an element that is the first child of its parent (`:nth-child(1)`), and `:last-child` matches the last child. `:nth-child(an+b)` matches children at 1-based positions using integers, keywords (`odd`, `even`), or formulas like `3n+1` (1st, 4th, 7th...).",
    code: `tbody tr:nth-child(even) {
  background-color: #f8fafc;
}
li:first-child { margin-top: 0; }`,
    language: "css",
    keyTakeaway: "`:nth-child()` is 1-indexed and counts *all* sibling elements of the parent before filtering by the base selector."
  },
  {
    id: "html-css-basic-064",
    number: 64,
    topic: "CSS Selectors & Cascade",
    question: "What is the difference between pseudo-classes (`:`) and pseudo-elements (`::`)?",
    answer: "Pseudo-classes (`:hover`, `:focus`, `:nth-child()`) select existing DOM elements based on state or position. Pseudo-elements (`::before`, `::after`, `::first-line`, `::placeholder`) style a specific sub-part of an element or insert generated virtual boxes (`::before`/`::after` require a `content` property to render).",
    code: `.badge::before {
  content: "●";
  margin-right: 0.4rem;
  color: #16a34a;
}`,
    language: "css",
    keyTakeaway: "Single colon `:` = element state/position; double colon `::` = sub-part or generated virtual element."
  },
  {
    id: "html-css-basic-065",
    number: 65,
    topic: "CSS Selectors & Cascade",
    question: "Which CSS properties inherit by default, and what do `inherit`, `initial`, and `unset` do?",
    answer: "Typography and text properties (`color`, `font-family`, `font-size`, `line-height`, `text-align`) inherit from parent to child by default, whereas box-model and layout properties (`margin`, `padding`, `border`, `background`) do not. `inherit` forces inheritance from the parent; `initial` resets to the CSS spec default; `unset` acts like `inherit` for inherited properties and `initial` for non-inherited ones.",
    keyTakeaway: "Text styles inherit naturally; box-model properties do not unless explicitly set to `inherit`."
  },
  {
    id: "html-css-basic-066",
    number: 66,
    topic: "CSS Selectors & Cascade",
    question: "How is CSS specificity calculated?",
    answer: "Specificity is scored as a three-column tuple `(IDs, Classes/Attributes/Pseudo-classes, Types/Pseudo-elements)`—plus inline `style` attributes which beat all selector rules. Higher columns always win regardless of lower column counts (e.g., 1 ID `(1,0,0)` beats 20 classes `(0,20,0)`). Combinators (`>`, `+`, `~`) and `*` contribute `0` specificity.",
    code: `/* Specificity: (0, 1, 2) */
ul.menu > li a { color: navy; }

/* Specificity: (1, 0, 0) - wins over rule above */
#main-link { color: crimson; }`,
    language: "css",
    keyTakeaway: "Specificity compares `(ID, Class/Attr/Pseudo-class, Type/Pseudo-element)` left-to-right; columns never carry over."
  },
  {
    id: "html-css-basic-067",
    number: 67,
    topic: "CSS Selectors & Cascade",
    question: "In what order does the CSS Cascade resolve conflicting declarations?",
    answer: "The cascade resolves conflicts in order of: 1) Origin & importance (author `!important` > normal author > user-agent defaults, ignoring layers for basic level), 2) Specificity (higher specificity wins), and 3) Source order (if specificity is equal, the declaration appearing later in CSS wins—regardless of class order in the HTML `class=\"...\"` attribute).",
    keyTakeaway: "When two selectors have equal specificity, the order inside the CSS file—not the HTML `class` attribute—determines the winner."
  },
  {
    id: "html-css-basic-068",
    number: 68,
    topic: "CSS Selectors & Cascade",
    question: "What does `!important` do and why should it be used sparingly?",
    answer: "`!important` elevates a declaration above normal author rules and even inline styles, regardless of specificity. Overusing it breaks natural cascade overrides, forcing future developers into `!important` escalation wars and making component overrides difficult. Acceptable rare uses include single-purpose utility classes (like `.sr-only` or `.hidden`) or overriding third-party inline styles.",
    keyTakeaway: "Fix specificity issues by lowering selector weight or reordering CSS rather than reaching for `!important`."
  },
  {
    id: "html-css-basic-069",
    number: 69,
    topic: "CSS Selectors & Cascade",
    question: "What is the difference between a CSS Reset and Normalize.css?",
    answer: "A CSS Reset strips nearly all default browser styling (margins, paddings, heading sizes, list bullets) to zero so you build from a blank slate. Normalize.css (or modern Preflight/remedies) preserves useful semantic defaults while fixing cross-browser inconsistencies in elements like forms, buttons, and line heights.",
    keyTakeaway: "Resets wipe defaults to zero; Normalize harmonizes defaults across browsers."
  },
  {
    id: "html-css-basic-070",
    number: 70,
    topic: "CSS Selectors & Cascade",
    question: "Why is `<link rel=\"stylesheet\">` preferred over CSS `@import` for loading stylesheets?",
    answer: "Using `@import` inside a CSS file forces the browser to download, parse, and discover the imported URL sequentially after fetching the parent CSS, creating a network waterfall that delays First Contentful Paint. Multiple `<link>` tags in HTML `<head>` are discovered immediately by the browser's preload scanner and fetched in parallel.",
    keyTakeaway: "Load external stylesheets with `<link rel=\"stylesheet\">` in `<head>` so they download in parallel."
  },
  {
    id: "html-css-basic-071",
    number: 71,
    topic: "Box Model & Layout",
    question: "What are the four layers of the CSS Box Model from inside out?",
    answer: "From innermost to outermost: 1) Content (text/images sized by `width`/`height`), 2) Padding (transparent inner space inside the border; shows element background), 3) Border (visible/invisible edge wrapping padding), and 4) Margin (transparent outer spacing separating the element from neighbors).",
    keyTakeaway: "Remember inside-out: Content -> Padding -> Border -> Margin."
  },
  {
    id: "html-css-basic-072",
    number: 72,
    topic: "Box Model & Layout",
    question: "How does `box-sizing: border-box` differ from `box-sizing: content-box`?",
    answer: "In the default `content-box`, `width` and `height` apply only to the content box, so adding padding or borders expands the element's total rendered size. With `border-box`, declared `width` and `height` include content, padding, and border—making grid and percentage sizing predictable.",
    code: `*, *::before, *::after {
  box-sizing: border-box;
}
/* Total rendered width stays 300px even with padding and border */
.card { width: 300px; padding: 20px; border: 2px solid #cbd5e1; }`,
    language: "css",
    keyTakeaway: "Apply `box-sizing: border-box` globally so padding and borders never unexpectedly break fixed or percentage widths."
  },
  {
    id: "html-css-basic-073",
    number: 73,
    topic: "Box Model & Layout",
    question: "What is margin collapsing and when does it happen?",
    answer: "Margin collapsing occurs when two vertical margins in normal block flow meet and combine into a single margin equal to the larger of the two (rather than summing). It happens between adjacent sibling blocks, between a parent and its first/last child (when no border, padding, or inline content separates them), and on empty blocks. Margins never collapse horizontally, nor inside Flex or Grid containers.",
    code: `h2 { margin-bottom: 24px; }
p  { margin-top: 16px; }
/* Vertical gap between h2 and p is 24px, NOT 40px */`,
    language: "css",
    keyTakeaway: "Adjacent vertical block margins collapse to the larger value; horizontal, Flex, and Grid margins do not collapse."
  },
  {
    id: "html-css-basic-074",
    number: 74,
    topic: "Box Model & Layout",
    question: "Are negative values valid for both `margin` and `padding`?",
    answer: "Negative values are valid for `margin` (pulling an element closer to or overlapping a sibling or parent edge), whereas negative values for `padding` are invalid and ignored by CSS parsers.",
    keyTakeaway: "Margins can be negative; padding cannot."
  },
  {
    id: "html-css-basic-075",
    number: 75,
    topic: "Box Model & Layout",
    question: "What conditions are required for `margin: 0 auto` (or `margin-inline: auto`) to center an element horizontally?",
    answer: "The element must be block-level (or `display: block` / `flex` / `grid`), must have a constrained width narrower than its container (either an explicit `width`/`max-width` or intrinsic sizing like a flex item), and must not be floated or `position: absolute`/`fixed` without inset constraints.",
    code: `.container {
  max-width: 960px;
  margin-inline: auto;
}`,
    language: "css",
    keyTakeaway: "`margin: 0 auto` only centers horizontally when the element is block-level and narrower than its parent."
  },
  {
    id: "html-css-basic-076",
    number: 76,
    topic: "Box Model & Layout",
    question: "How do `display: block`, `display: inline`, and `display: inline-block` differ?",
    answer: "`block` starts a new line, fills parent width by default, and respects all margins, paddings, width, and height. `inline` flows on the same line, wraps across lines, ignores `width`/`height`, and ignores top/bottom margins. `inline-block` flows inline on the same line while still respecting `width`, `height`, and all four margins/paddings.",
    keyTakeaway: "`inline-block` combines inline horizontal flow with block box-model sizing."
  },
  {
    id: "html-css-basic-077",
    number: 77,
    topic: "Box Model & Layout",
    question: "Compare `display: none`, `visibility: hidden`, and `opacity: 0`.",
    answer: "`display: none` removes the element from visual layout and the accessibility tree (takes zero space, not focusable or clickable). `visibility: hidden` hides the element visually and from screen readers/pointer events, but keeps its layout space reserved. `opacity: 0` makes the element fully transparent while preserving layout space, pointer clicks, and keyboard focus.",
    keyTakeaway: "`display: none` removes space; `visibility: hidden` keeps space but hides from a11y/clicks; `opacity: 0` stays interactive."
  },
  {
    id: "html-css-basic-078",
    number: 78,
    topic: "Box Model & Layout",
    question: "How do `width`, `min-width`, and `max-width` interact when all three are set?",
    answer: "`width` specifies the preferred width, clamped by `min-width` and `max-width`. Specifically, `min-width` always wins if it conflicts with `max-width` (if `min-width: 400px` and `max-width: 300px`, the width resolves to `400px`). Using `width: 100%; max-width: 600px;` creates fluid responsive containers.",
    code: `.modal {
  width: 90%;
  min-width: 280px;
  max-width: 540px;
}`,
    language: "css",
    keyTakeaway: "Precedence order when values conflict: `min-width` > `max-width` > `width`."
  },
  {
    id: "html-css-basic-079",
    number: 79,
    topic: "Box Model & Layout",
    question: "What are the differences between `overflow: visible`, `hidden`, `scroll`, and `auto`?",
    answer: "`visible` (default) lets overflowing content spill outside the box. `hidden` clips overflowing content with no scrollbars (scroll still possible programmatically). `scroll` always renders scrollbars even when content fits. `auto` adds scrollbars only when content actually overflows.",
    keyTakeaway: "Prefer `overflow: auto` over `overflow: scroll` so unneeded scrollbars don't clutter UIs."
  },
  {
    id: "html-css-basic-080",
    number: 80,
    topic: "Box Model & Layout",
    question: "How does `position: relative` differ from `position: static`?",
    answer: "`position: static` is the default flow positioning where `top`, `right`, `bottom`, `left`, and `z-index` have no effect. `position: relative` keeps the element's original space reserved in normal document flow, lets you visually offset it with `top`/`left`/etc., enables `z-index`, and establishes a containing block for `position: absolute` children.",
    code: `.badge-wrapper {
  position: relative;
  display: inline-block;
}`,
    language: "css",
    keyTakeaway: "`position: relative` offsets visually without vacating its original flow space and anchors `position: absolute` descendants."
  },
  {
    id: "html-css-basic-081",
    number: 81,
    topic: "Box Model & Layout",
    question: "How does `position: absolute` determine its anchor container?",
    answer: "`position: absolute` removes the element from normal document flow (occupying zero flow space) and positions it relative to its nearest ancestor with a `position` other than `static` (or an ancestor with `transform`, `filter`, or `contain: layout`). If no such ancestor exists, it anchors to the initial containing block (the viewport).",
    code: `.card { position: relative; }
.card .close-btn {
  position: absolute;
  top: 12px;
  right: 12px;
}`,
    language: "css",
    keyTakeaway: "Absolute elements anchor to the closest non-`static` ancestor, falling back to the initial containing block."
  },
  {
    id: "html-css-basic-082",
    number: 82,
    topic: "Box Model & Layout",
    question: "How do `position: fixed` and `position: sticky` differ?",
    answer: "`position: fixed` removes the element from flow and pins it relative to the viewport so it stays put during scrolling (unless an ancestor has `transform`/`filter`). `position: sticky` behaves like `relative` in normal flow until scrolling crosses a threshold (`top: 0`), at which point it sticks within its nearest scrolling container until that container scrolls out of view.",
    code: `.sticky-header {
  position: sticky;
  top: 0;
  background: #ffffff;
}`,
    language: "css",
    keyTakeaway: "`sticky` requires at least one inset (`top`, `bottom`, etc.) and fails if an ancestor has `overflow: hidden`."
  },
  {
    id: "html-css-basic-083",
    number: 83,
    topic: "Box Model & Layout",
    question: "When does `z-index` take effect and when is it ignored?",
    answer: "`z-index` controls paint order along the Z-axis, but it is ignored on normal `position: static` elements. It only works on positioned elements (`relative`, `absolute`, `fixed`, `sticky`) or direct children of a `display: flex` or `display: grid` container.",
    keyTakeaway: "If `z-index` appears to do nothing, check that the element is positioned (not `static`) or is a flex/grid item."
  },
  {
    id: "html-css-basic-084",
    number: 84,
    topic: "Box Model & Layout",
    question: "What is the difference between `border` and `outline`?",
    answer: "`border` is part of the box model, takes up layout space (in `content-box` or inside `border-box`), and can differ per side (`border-top`). `outline` is drawn outside the border edge without affecting layout dimensions or reflowing siblings, applies uniformly around all sides, and is ideal for visible keyboard `:focus-visible` rings.",
    code: `button:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px;
}`,
    language: "css",
    keyTakeaway: "Use `outline` + `outline-offset` for accessible focus rings so elements don't shift layout when focused."
  },
  {
    id: "html-css-basic-085",
    number: 85,
    topic: "Box Model & Layout",
    question: "How is `box-shadow` syntax structured and what does `inset` do?",
    answer: "`box-shadow` accepts `offset-x offset-y blur-radius spread-radius color` (with `blur` and `spread` optional). Multiple shadows can be comma-separated. Adding the `inset` keyword renders the shadow inside the padding/border box rather than outside.",
    code: `.card {
  box-shadow: 0 4px 12px -2px rgba(15, 23, 42, 0.12);
}`,
    language: "css",
    keyTakeaway: "`box-shadow` never affects layout box dimensions and supports multiple comma-separated layers."
  },
  {
    id: "html-css-basic-086",
    number: 86,
    topic: "Box Model & Layout",
    question: "What does `float` do today, and why did layouts migrate away from it?",
    answer: "`float: left | right` pulls an element to one side of its container so inline text wraps around it—its intended editorial use case. Because floated children are removed from normal height calculation (causing parent containers to collapse without `clear` or clearfix hacks), modern UI layouts use Flexbox and CSS Grid instead.",
    keyTakeaway: "Use `float` only for wrapping text around images; use Flexbox and Grid for page and component layouts."
  },
  {
    id: "html-css-basic-087",
    number: 87,
    topic: "Colors, Units & Typography",
    question: "What are the main CSS color formats, and what does `currentColor` represent?",
    answer: "CSS supports hex (`#3b82f6`, `#3b82f680` with alpha), `rgb(59 130 246 / 0.5)`, `hsl(217 91% 60%)` (Hue, Saturation, Lightness—much easier to tweak programmatically), and named colors. `currentColor` dynamically evaluates to the element's computed `color` property, ideal for keeping SVG strokes/fills or borders synced with text color.",
    code: `.icon-btn {
  color: #0f172a;
  border: 1px solid currentColor;
}`,
    language: "css",
    keyTakeaway: "Use `currentColor` on borders or inline SVG `fill=\"currentColor\"` to inherit text color automatically."
  },
  {
    id: "html-css-basic-088",
    number: 88,
    topic: "Colors, Units & Typography",
    question: "How do absolute units (`px`) compare to relative units (`%`, `em`, `rem`)?",
    answer: "`px` is an absolute CSS reference pixel (independent of user font preferences when used for `font-size`). Relative units scale dynamically: `%` is relative to a parent property (width, font-size, etc.), `em` is relative to the element's own (or inherited) `font-size`, and `rem` is relative strictly to the root `<html>` `font-size`.",
    keyTakeaway: "Prefer `rem` for font sizes and spacing so UIs scale cleanly when users adjust browser default font size."
  },
  {
    id: "html-css-basic-089",
    number: 89,
    topic: "Colors, Units & Typography",
    question: "Why can nested `em` font sizes compound unexpectedly compared to `rem`?",
    answer: "When `font-size` uses `em`, each nested element multiplies against its parent's computed `font-size`. For example, two nested `.list` items with `font-size: 1.25em` resolve to `1.25 * 1.25 = 1.5625x`. `rem` ('root em') always references `<html>` (default `16px`), avoiding compounding—while `em` remains great for component-proportional padding or icons.",
    code: `html { font-size: 16px; }
.title { font-size: 1.5rem; }     /* Always 24px */
.btn   { font-size: 1rem; padding: 0.5em 1em; } /* Padding scales with button text */`,
    language: "css",
    keyTakeaway: "Use `rem` for `font-size` to avoid nesting multiplication; use `em` when padding/icons should scale with local font size."
  },
  {
    id: "html-css-basic-090",
    number: 90,
    topic: "Colors, Units & Typography",
    question: "What do `vw`, `vh`, `vmin`, and `vmax` measure?",
    answer: "`1vw` equals 1% of the viewport's width, and `1vh` equals 1% of the viewport's height. `vmin` is 1% of whichever dimension (width or height) is smaller, and `vmax` is 1% of whichever is larger. Note that `100vw` includes vertical scrollbar width on desktop OSes with classic scrollbars.",
    keyTakeaway: "Viewport units size elements relative to the browser window; watch out for `100vw` causing horizontal scrollbars when vertical scrollbars exist."
  },
  {
    id: "html-css-basic-091",
    number: 91,
    topic: "Colors, Units & Typography",
    question: "Why should `font-family` always declare a fallback stack ending in a generic family?",
    answer: "If a web font fails to download or isn't installed on the user's OS, the browser walks left-to-right through the comma-separated list until it finds an available typeface. Ending with a generic keyword (`sans-serif`, `serif`, `monospace`, `system-ui`) guarantees readable fallback styling instead of an arbitrary browser default.",
    code: `body {
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}`,
    language: "css",
    keyTakeaway: "Quote multi-word font names and always finish `font-family` with a generic family keyword."
  },
  {
    id: "html-css-basic-092",
    number: 92,
    topic: "Colors, Units & Typography",
    question: "Why is unitless `line-height` (e.g., `1.5`) preferred over `px` or `em` values?",
    answer: "A unitless `line-height: 1.5` inherits as a *multiplier*, so child headings or captions recalculate `1.5 * their own font-size`. By contrast, `line-height: 1.5em` or `24px` inherits the parent's *computed pixel value* (`24px`), causing large child headings to overlap vertically or small captions to look overly spaced.",
    code: `body {
  font-size: 1rem;
  line-height: 1.5; /* Inherited as ratio, scales safely for h1..small */
}`,
    language: "css",
    keyTakeaway: "Always use unitless `line-height` values (e.g. `1.5`) so child elements scale line spacing proportionally."
  },
  {
    id: "html-css-basic-093",
    number: 93,
    topic: "Colors, Units & Typography",
    question: "How do `white-space: nowrap`, `pre`, and `pre-wrap` control text wrapping?",
    answer: "`normal` collapses whitespace sequences and wraps lines at spaces. `nowrap` collapses whitespace but forbids line wrapping until `<br>`. `pre` preserves spaces and line breaks with no wrapping. `pre-wrap` preserves spaces and line breaks *while* still wrapping long lines inside container boundaries.",
    keyTakeaway: "Use `white-space: nowrap` for single-line pills/buttons and `pre-wrap` for user-formatted comments."
  },
  {
    id: "html-css-basic-094",
    number: 94,
    topic: "Colors, Units & Typography",
    question: "Which CSS properties are required together to truncate single-line text with an ellipsis (`...`)?",
    answer: "Single-line ellipsis truncation requires three properties working together: `white-space: nowrap` (prevent wrapping), `overflow: hidden` (clip overflow), and `text-overflow: ellipsis` (render `...`). On flex/grid items, you may also need `min-width: 0` so the item can shrink below its content width.",
    code: `.truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}`,
    language: "css",
    keyTakeaway: "`text-overflow: ellipsis` has no effect without `white-space: nowrap` and `overflow: hidden`."
  },
  {
    id: "html-css-basic-095",
    number: 95,
    topic: "Colors, Units & Typography",
    question: "How do `background-position`, `background-repeat`, and `background-color` work together?",
    answer: "`background-color` paints behind any `background-image` (acting as a fallback while images load or behind transparent areas). `background-repeat` controls tiling (`no-repeat`, `repeat-x`, `repeat-y`), and `background-position` anchors the image (e.g., `center`, `top right`, `50% 25%`).",
    code: `.hero-banner {
  background-color: #0f172a;
  background-image: url("/bg-grid.svg");
  background-repeat: no-repeat;
  background-position: center;
}`,
    language: "css",
    keyTakeaway: "Always pair a dark/light `background-image` with a matching fallback `background-color` for readable text before load."
  },
  {
    id: "html-css-basic-096",
    number: 96,
    topic: "Colors, Units & Typography",
    question: "Compare `cover` vs `contain` in `background-size` and `object-fit`.",
    answer: "`cover` scales the media proportionally until it completely covers the container box, cropping edges that exceed the aspect ratio. `contain` scales the media proportionally until the entire image fits visibly inside the container, potentially leaving empty letterbox space. `background-size` applies to CSS backgrounds; `object-fit` applies to replaced elements like `<img>` and `<video>`.",
    code: `.avatar {
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: 50%;
}`,
    language: "css",
    keyTakeaway: "Use `object-fit: cover` on `<img>` thumbnails/avatars to fill fixed boxes without stretching distortion."
  },
  {
    id: "html-css-basic-097",
    number: 97,
    topic: "Basic Flexbox",
    question: "What happens when you set `display: flex` on a container, and how does `inline-flex` differ?",
    answer: "Setting `display: flex` creates a block-level flex container and turns its direct children into flex items laid out along a main axis (default horizontal `row`) and a perpendicular cross axis. `display: inline-flex` creates the exact same internal flex layout, except the container itself behaves like an inline box sizing to its content.",
    keyTakeaway: "`display: flex` makes the outer container block-level; `inline-flex` makes the outer container flow inline."
  },
  {
    id: "html-css-basic-098",
    number: 98,
    topic: "Basic Flexbox",
    question: "How does `flex-direction` change the Flexbox main axis and cross axis?",
    answer: "By default (`flex-direction: row`), the main axis runs horizontally (left-to-right in LTR) and the cross axis runs vertically. Setting `flex-direction: column` rotates the axes: the main axis becomes vertical (top-to-bottom) and the cross axis becomes horizontal—meaning `justify-content` now aligns vertically and `align-items` aligns horizontally.",
    code: `.stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}`,
    language: "css",
    keyTakeaway: "`justify-content` always aligns along the main axis; `align-items` always aligns along the cross axis."
  },
  {
    id: "html-css-basic-099",
    number: 99,
    topic: "Basic Flexbox",
    question: "Compare `space-between`, `space-around`, and `space-evenly` in `justify-content`.",
    answer: "`space-between` places the first and last items flush against the container edges with equal gaps between items. `space-around` gives each item equal half-size margins on both sides, making outer edge gaps half the size of inner gaps. `space-evenly` makes every gap—including both outer edges—strictly identical.",
    keyTakeaway: "Flush outer edges -> `space-between`; equal gaps everywhere -> `space-evenly`."
  },
  {
    id: "html-css-basic-100",
    number: 100,
    topic: "Basic Flexbox",
    question: "How do `align-items` and `align-self` differ in Flexbox?",
    answer: "`align-items` is set on the flex *container* to define default cross-axis alignment for all children (`stretch` by default, `center`, `flex-start`, `flex-end`, `baseline`). `align-self` is set on an individual flex *item* to override the container's `align-items` value for that single item.",
    code: `.toolbar {
  display: flex;
  align-items: center;
}
.toolbar .help-link {
  align-self: flex-end;
}`,
    language: "css",
    keyTakeaway: "`align-items` sets container-wide cross-axis alignment; `align-self` overrides it on one specific child."
  },
  {
    id: "html-css-basic-101",
    number: 101,
    topic: "Basic Flexbox",
    question: "What do `flex-wrap` and `gap` do in Flexbox?",
    answer: "By default, `flex-wrap: nowrap` forces all flex items onto a single line (shrinking or overflowing them). Setting `flex-wrap: wrap` lets items wrap onto multiple flex lines when space runs out. `gap` (`row-gap` / `column-gap`) cleanly adds spacing *between* flex items without needing margin hacks on first/last children.",
    code: `.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 12px;
}`,
    language: "css",
    keyTakeaway: "Use `gap` in Flexbox instead of right/bottom margins to space wrapped items evenly without trailing edge space."
  },
  {
    id: "html-css-basic-102",
    number: 102,
    topic: "Basic Flexbox",
    question: "What do `flex-grow`, `flex-shrink`, and `flex-basis` control, and what is `flex: 1`?",
    answer: "`flex-basis` sets an item's initial main-axis size before free space is distributed (default `auto`). `flex-grow` defines how much remaining positive space the item absorbs (default `0`). `flex-shrink` defines how much the item shrinks when space is negative (default `1`). The shorthand `flex: 1` expands to `flex: 1 1 0%`, giving equal-width flexible columns.",
    code: `.sidebar { flex: 0 0 240px; }
.content { flex: 1; } /* Grows and shrinks from 0% basis */`,
    language: "css",
    keyTakeaway: "`flex: 1` sets `flex-grow: 1`, `flex-shrink: 1`, and `flex-basis: 0%` so items share space equally regardless of text length."
  },
  {
    id: "html-css-basic-103",
    number: 103,
    topic: "Basic Flexbox",
    question: "How do you center a child both vertically and horizontally inside a container using Flexbox?",
    answer: "Apply `display: flex`, `justify-content: center` (main axis), and `align-items: center` (cross axis) to the parent container—or alternatively just `display: flex` on the parent and `margin: auto` on the child.",
    code: `.center-box {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}`,
    language: "css",
    keyTakeaway: "`display: flex; justify-content: center; align-items: center;` is the cleanest classic centering pattern."
  },
  {
    id: "html-css-basic-104",
    number: 104,
    topic: "Basic Flexbox",
    question: "How does a mobile-first `@media` query strategy work?",
    answer: "In mobile-first CSS, base styles target narrow mobile viewports (usually single-column layouts) without any media query. Larger breakpoint enhancements are progressively layered on using `@media (min-width: ...)`, keeping mobile CSS lean and avoiding overriding complex desktop layouts back down.",
    code: `.grid { display: flex; flex-direction: column; gap: 16px; }

@media (min-width: 768px) {
  .grid { flex-direction: row; }
}`,
    language: "css",
    keyTakeaway: "Mobile-first uses un-wrapped base styles for small screens and `@media (min-width: ...)` to layer on larger layouts."
  },
  {
    id: "html-css-basic-105",
    number: 105,
    topic: "Basic Flexbox",
    question: "What do `cursor: pointer`, `pointer-events: none`, and `user-select: none` control?",
    answer: "`cursor: pointer` changes the mouse cursor to a hand icon on hover (conventionally for links/buttons). `pointer-events: none` makes an element transparent to mouse clicks and hover events so clicks pass through to elements underneath. `user-select: none` prevents users from highlighting text inside UI controls like drag handles or buttons.",
    keyTakeaway: "`pointer-events: none` lets clicks pass through decorative overlays, while `user-select: none` prevents accidental text highlighting."
  },
  {
    id: "html-css-basic-106",
    number: 106,
    topic: "Media & Fallbacks",
    question: "How do you handle broken images gracefully in HTML using the `onerror` attribute?",
    answer: "The `onerror` event attribute on `<img>` executes JavaScript if the image fails to load (404 or network error), letting you swap `src` to a reliable placeholder image. Always clear `this.onerror = null` inside the handler so a missing fallback image doesn't trigger an infinite error loop.",
    code: `<img
  src="/images/avatar.jpg"
  alt="User profile avatar"
  onerror="this.onerror=null; this.src='/images/placeholder.png';"
/>`,
    language: "html",
    keyTakeaway: "Use `onerror` with `this.onerror = null` to swap broken images cleanly without infinite fallback loops."
  },
  {
    id: "html-css-basic-107",
    number: 107,
    topic: "Forms & Inputs",
    question: "What are the HTML5 `<datalist>` and `<output>` elements used for?",
    answer: "`<datalist>` pairs with an `<input list=\"...\">` to provide native autocomplete suggestions while still allowing free-form user input (unlike `<select>`). `<output>` represents the live result of a calculation or user interaction inside a `<form>`.",
    code: `<form oninput="total.value = Number(qty.value) * 15">
  <input list="browsers" name="browser" placeholder="Pick browser" />
  <datalist id="browsers">
    <option value="Chrome" />
    <option value="Firefox" />
    <option value="Safari" />
  </datalist>
  <input id="qty" type="number" value="2" />
  <output name="total" for="qty">30</output>
</form>`,
    language: "html",
    keyTakeaway: "`<datalist>` adds native autocomplete hints to `<input>` without restricting custom values; `<output>` displays calculated form values."
  },
  {
    id: "html-css-basic-108",
    number: 108,
    topic: "Assets & Optimization",
    question: "What are CSS Sprites, and why were they created?",
    answer: "CSS Sprites combine multiple small icons or images into a single image sheet and display individual icons using `width`, `height`, and `background-position`. Historically, sprites dramatically reduced HTTP/1.1 round-trip requests; today SVG sprite sheets (`<svg><use href=\"#icon\"/></svg>`) are preferred for crisp scaling.",
    code: `.icon {
  width: 32px;
  height: 32px;
  background-image: url("sprites.png");
}
.icon-home { background-position: 0 0; }
.icon-mail { background-position: -32px 0; }`,
    language: "css",
    keyTakeaway: "CSS sprites pack multiple icons into one asset via `background-position` to reduce HTTP requests."
  },
  {
    id: "html-css-basic-109",
    number: 109,
    topic: "CSS Tooling",
    question: "What are CSS preprocessors like SASS and LESS, and what features do they add?",
    answer: "CSS preprocessors extend CSS with variables, nested selectors, mixins, functions, and partials that compile down to standard browser-readable CSS at build time. Modern CSS now natively supports custom properties (`--var`) and CSS nesting, reducing the need for heavy preprocessors.",
    code: `$primary-color: #2d4bff;

.button {
  background-color: $primary-color;
  color: #fff;
  &:hover {
    opacity: 0.9;
  }
}`,
    language: "css",
    keyTakeaway: "Preprocessors compile variables, nesting, and mixins into standard CSS—many of which now exist natively."
  },
  {
    id: "html-css-basic-110",
    number: 110,
    topic: "Browser Compatibility",
    question: "How do vendor prefixes, `@supports` feature queries, and polyfills handle cross-browser compatibility?",
    answer: "Vendor prefixes (`-webkit-`, `-moz-`) enable experimental browser implementations (usually added automatically by Autoprefixer). `@supports (display: grid)` conditionally applies CSS only when the browser supports that property/value. Polyfills are JavaScript fallbacks that emulate missing modern web APIs on older browsers.",
    code: `@supports (display: grid) {
  .layout {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
}`,
    language: "css",
    keyTakeaway: "Combine `@supports` progressive enhancement in CSS with build-time Autoprefixer instead of hand-writing vendor prefixes."
  },
  {
    id: "html-css-basic-111",
    number: 111,
    topic: "CSS Architecture",
    question: "What are the main pros and cons of using component/CSS frameworks like Bootstrap?",
    answer: "Bootstrap provides pre-built responsive grids, accessible UI components, and consistent utility classes that accelerate prototyping and internal admin tools. The tradeoff is extra CSS/JS payload if unused styles aren't tree-shaken and a recognizable default look unless heavily customized via Sass variables.",
    language: "html",
    keyTakeaway: "UI frameworks speed up standard layouts and components at the cost of bundle size and customization effort."
  }
];
