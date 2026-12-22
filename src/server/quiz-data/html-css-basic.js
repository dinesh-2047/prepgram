export const MCQS = [
  {
    id: "html-css-basic-mcq-001",
    number: 1,
    refQuestionId: "html-css-basic-001",
    topic: "Document Structure",
    question: "What happens in modern browsers if `<!DOCTYPE html>` is omitted from the top of an HTML page?",
    options: [
      "The browser refuses to parse the page and shows an XML syntax error",
      "The browser enters Quirks Mode and emulates legacy layout bugs",
      "CSS external stylesheets are ignored completely",
      "JavaScript `defer` scripts execute synchronously"
    ],
    correctIndex: 1,
    explanation: "Without `<!DOCTYPE html>`, browsers fall back to Quirks Mode to preserve backwards compatibility with 1990s box-model and layout quirks."
  },
  {
    id: "html-css-basic-mcq-002",
    number: 2,
    refQuestionId: "html-css-basic-002",
    topic: "Document Structure",
    question: "Where should `<meta charset=\"UTF-8\">` be placed inside an HTML document?",
    options: [
      "At the end of `<body>` right before `</body>`",
      "Inside `<header>` above `<nav>`",
      "Near the very top of `<head>` within the first 1024 bytes",
      "Immediately before `<!DOCTYPE html>`"
    ],
    correctIndex: 2,
    explanation: "Placing `<meta charset=\"UTF-8\">` first inside `<head>` ensures the HTML parser detects UTF-8 encoding within the first 1024 bytes."
  },
  {
    id: "html-css-basic-mcq-003",
    number: 3,
    refQuestionId: "html-css-basic-003",
    topic: "Document Structure",
    question: "Why is setting `user-scalable=no` or `maximum-scale=1.0` inside `<meta name=\"viewport\">` discouraged?",
    options: [
      "It breaks `position: sticky` on desktop Chrome",
      "It disables CSS Grid `fr` units on tablets",
      "It prevents `<script defer>` from downloading",
      "It blocks pinch-to-zoom for users with low vision"
    ],
    correctIndex: 3,
    explanation: "Preventing zoom violates WCAG accessibility guidelines because low-vision users rely on pinch-to-zoom to read small text."
  },
  {
    id: "html-css-basic-mcq-004",
    number: 4,
    refQuestionId: "html-css-basic-004",
    topic: "Document Structure",
    question: "Which element is valid inside `<head>` rather than `<body>`?",
    options: [
      "`<base href=\"https://example.com/\">`",
      "`<main>`",
      "`<article>`",
      "`<figcaption>`"
    ],
    correctIndex: 0,
    explanation: "`<base>` is a metadata element placed inside `<head>` to specify the base URL or target for relative URLs in the document."
  },
  {
    id: "html-css-basic-mcq-005",
    number: 5,
    refQuestionId: "html-css-basic-005",
    topic: "Document Structure",
    question: "Two scripts `a.js` and `b.js` are loaded in `<head>` as shown. What is guaranteed?",
    code: `<script src="a.js" defer></script>
<script src="b.js" defer></script>`,
    language: "html",
    options: [
      "`a.js` and `b.js` block HTML parsing while downloading",
      "Whichever downloads first executes first",
      "Both download in parallel and execute in order (`a.js` then `b.js`) after HTML parsing",
      "Neither script has access to the parsed DOM"
    ],
    correctIndex: 2,
    explanation: "`defer` downloads scripts asynchronously in parallel without blocking parsing, then executes them in document order right before `DOMContentLoaded`."
  },
  {
    id: "html-css-basic-mcq-006",
    number: 6,
    refQuestionId: "html-css-basic-006",
    topic: "Document Structure",
    question: "Which group contains ONLY HTML5 void (empty) elements?",
    options: [
      "`<img>`, `<input>`, `<br>`, `<hr>`",
      "`<img>`, `<p>`, `<meta>`, `<link>`",
      "`<textarea>`, `<input>`, `<wbr>`, `<source>`",
      "`<br>`, `<hr>`, `<span>`, `<meta>`"
    ],
    correctIndex: 0,
    explanation: "`<img>`, `<input>`, `<br>`, and `<hr>` are all void elements that cannot wrap child nodes or have closing tags. `<p>`, `<textarea>`, and `<span>` are normal elements."
  },
  {
    id: "html-css-basic-mcq-007",
    number: 7,
    refQuestionId: "html-css-basic-007",
    topic: "Document Structure",
    question: "By default, which CSS properties are ignored on a `<span>` (`display: inline`) element?",
    options: [
      "`color` and `background-color`",
      "`width`, `height`, `margin-top`, and `margin-bottom`",
      "`padding-left` and `padding-right`",
      "`font-size` and `letter-spacing`"
    ],
    correctIndex: 1,
    explanation: "Non-replaced inline elements ignore explicit `width`, `height`, and vertical margins (`margin-top`/`margin-bottom`)."
  },
  {
    id: "html-css-basic-mcq-008",
    number: 8,
    refQuestionId: "html-css-basic-008",
    topic: "Document Structure",
    question: "How is the HTML attribute `data-user-role=\"editor\"` accessed in JavaScript via `dataset`?",
    options: [
      "`el.dataset['user-role']`",
      "`el.dataset.user_role`",
      "`el.dataset.userRole`",
      "`el.dataset.dataUserRole`"
    ],
    correctIndex: 2,
    explanation: "Hyphenated `data-*` attributes strip the `data-` prefix and convert kebab-case to camelCase on `element.dataset` (`userRole`)."
  },
  {
    id: "html-css-basic-mcq-009",
    number: 9,
    refQuestionId: "html-css-basic-009",
    topic: "Document Structure",
    question: "Which HTML character entity prevents browsers from wrapping a line between two words?",
    options: [
      "`&amp;`",
      "`&lt;`",
      "`&shy;`",
      "`&nbsp;`"
    ],
    correctIndex: 3,
    explanation: "`&nbsp;` is a non-breaking space that glues adjacent words together on the same line (`&shy;` is a soft hyphen allowing breaks)."
  },
  {
    id: "html-css-basic-mcq-010",
    number: 10,
    refQuestionId: "html-css-basic-011",
    topic: "Document Structure",
    question: "When a user visits `https://site.com/blog/post-1`, what URL does `href=\"/images/logo.png\"` resolve to?",
    options: [
      "`https://site.com/images/logo.png`",
      "`https://site.com/blog/images/logo.png`",
      "`https://site.com/blog/post-1/images/logo.png`",
      "A broken URL unless `<base>` is defined"
    ],
    correctIndex: 0,
    explanation: "A leading `/` makes `/images/logo.png` root-relative, resolving directly from the origin root `https://site.com`."
  },
  {
    id: "html-css-basic-mcq-011",
    number: 11,
    refQuestionId: "html-css-basic-012",
    topic: "Document Structure",
    question: "What security risk does `rel=\"noopener\"` mitigate on `<a target=\"_blank\">` links?",
    options: [
      "SQL injection on query strings",
      "Reverse tabnabbing via `window.opener` access",
      "Cross-Site Request Forgery on `<form>` submissions",
      "CSS injection into inline stylesheets"
    ],
    correctIndex: 1,
    explanation: "`rel=\"noopener\"` prevents the newly opened tab from accessing `window.opener` to redirect the originating tab."
  },
  {
    id: "html-css-basic-mcq-012",
    number: 12,
    refQuestionId: "html-css-basic-014",
    topic: "Semantic HTML",
    question: "How many visible `<main>` elements should a standard HTML5 document contain?",
    options: [
      "One per `<section>`",
      "Two—one for the sidebar and one for the body",
      "Exactly one visible `<main>` containing the page's dominant content",
      "Zero, because `<main>` was deprecated in HTML5.2"
    ],
    correctIndex: 2,
    explanation: "A document should only have one visible `<main>` landmark wrapping its unique primary content (others must have `hidden`)."
  },
  {
    id: "html-css-basic-mcq-013",
    number: 13,
    refQuestionId: "html-css-basic-015",
    topic: "Semantic HTML",
    question: "Which semantic element best wraps a standalone blog post or reusable product card that could make sense syndicated on its own?",
    options: [
      "`<div>`",
      "`<span>`",
      "`<aside>`",
      "`<article>`"
    ],
    correctIndex: 3,
    explanation: "`<article>` represents self-contained, independently distributable content like blog posts, forum comments, or news cards."
  },
  {
    id: "html-css-basic-mcq-014",
    number: 14,
    refQuestionId: "html-css-basic-016",
    topic: "Semantic HTML",
    question: "Which pair of elements semantically associates a diagram or code snippet with a visible caption?",
    options: [
      "`<figure>` and `<figcaption>`",
      "`<aside>` and `<summary>`",
      "`<picture>` and `<legend>`",
      "`<section>` and `<label>`"
    ],
    correctIndex: 0,
    explanation: "`<figure>` wraps self-contained visual/code content and `<figcaption>` provides its semantic caption."
  },
  {
    id: "html-css-basic-mcq-015",
    number: 15,
    refQuestionId: "html-css-basic-017",
    topic: "Semantic HTML",
    question: "Why is jumping directly from `<h1>` to `<h4>` purely for smaller visual text an anti-pattern?",
    options: [
      "Browsers refuse to render `<h4>` without an `<h3>` parent",
      "Screen reader users rely on sequential heading levels (`h1`->`h2`->`h3`) to navigate page outlines",
      "`<h4>` cannot be styled with CSS `font-size`",
      "Search engines ignore any text inside `<h4>` tags"
    ],
    correctIndex: 1,
    explanation: "Skipped heading levels confuse assistive technology users navigating by document outline; use logical heading order and adjust visual size in CSS."
  },
  {
    id: "html-css-basic-mcq-016",
    number: 16,
    refQuestionId: "html-css-basic-018",
    topic: "Semantic HTML",
    question: "Which HTML tag indicates verbal stress emphasis that can alter the meaning of a sentence?",
    options: [
      "`<i>`",
      "`<b>`",
      "`<em>`",
      "`<mark>`"
    ],
    correctIndex: 2,
    explanation: "`<em>` carries semantic stress emphasis, whereas `<i>` represents an alternate voice, technical term, or idiomatic phrase."
  },
  {
    id: "html-css-basic-mcq-017",
    number: 17,
    refQuestionId: "html-css-basic-019",
    topic: "Semantic HTML",
    question: "Which element is semantically correct for showing a crossed-out old product price (`$99`) next to a sale price?",
    options: [
      "`<del>`",
      "`<mark>`",
      "`<em>`",
      "`<s>`"
    ],
    correctIndex: 3,
    explanation: "`<s>` indicates content that is no longer accurate or relevant (like an old price), while `<del>` represents formal document deletions/edits."
  },
  {
    id: "html-css-basic-mcq-018",
    number: 18,
    refQuestionId: "html-css-basic-020",
    topic: "Semantic HTML",
    question: "In HTML5, what is the `<cite>` element intended to mark up?",
    options: [
      "The title of a creative work (book, paper, film, website)",
      "Only a person's full name",
      "A multi-paragraph indented quotation",
      "A keyboard shortcut combination"
    ],
    correctIndex: 0,
    explanation: "HTML5 defines `<cite>` specifically as the title of a creative work, whereas `<blockquote>` and `<q>` mark quotations."
  },
  {
    id: "html-css-basic-mcq-019",
    number: 19,
    refQuestionId: "html-css-basic-021",
    topic: "Semantic HTML",
    question: "What is the intended semantic purpose of the `<address>` element?",
    options: [
      "Any street address listed inside a store directory table",
      "Contact details for the author or owner of the nearest `<article>` or `<body>`",
      "Only physical postal mailing addresses (never emails)",
      "Styling monospace shipping labels"
    ],
    correctIndex: 1,
    explanation: "`<address>` supplies contact information (email, URL, phone, or physical address) specifically for the document or article author/owner."
  },
  {
    id: "html-css-basic-mcq-020",
    number: 20,
    refQuestionId: "html-css-basic-022",
    topic: "Semantic HTML",
    question: "What does adding the `open` boolean attribute to `<details>` do?",
    code: `<details open>
  <summary>FAQ Item</summary>
  <p>Answer content</p>
</details>`,
    language: "html",
    options: [
      "Disables toggling so the panel stays permanently locked",
      "Moves the `<details>` widget into the browser Top Layer",
      "Renders the disclosure widget expanded by default on load",
      "Submits the parent form automatically"
    ],
    correctIndex: 2,
    explanation: "The `open` attribute starts `<details>` in its expanded state while still allowing the user to toggle it closed."
  },
  {
    id: "html-css-basic-mcq-021",
    number: 21,
    refQuestionId: "html-css-basic-023",
    topic: "Semantic HTML",
    question: "What behavior do you get automatically when opening a `<dialog>` using `dialog.showModal()` instead of `dialog.show()`?",
    options: [
      "It renders inline without a `::backdrop`",
      "It disables all CSS animations inside the modal",
      "It automatically posts form data to `/api/dialog`",
      "It opens in the top layer with a `::backdrop`, makes background content inert, and closes on Escape"
    ],
    correctIndex: 3,
    explanation: "`showModal()` promotes `<dialog>` to the top layer with a `::backdrop`, blocks interaction outside the dialog, and handles Escape dismissal."
  },
  {
    id: "html-css-basic-mcq-022",
    number: 22,
    refQuestionId: "html-css-basic-025",
    topic: "Semantic HTML",
    question: "Why is `<button type=\"button\">` strongly preferred over `<div onclick=\"...\">` for an interactive trigger?",
    options: [
      "`<button>` provides native Tab focus, Enter/Space activation, and button role semantics",
      "`<div>` cannot accept CSS `cursor: pointer`",
      "`<button>` automatically prevents XSS attacks",
      "`<div>` cannot hold child `<span>` icons"
    ],
    correctIndex: 0,
    explanation: "Native `<button>` elements are keyboard-focusable, trigger on Enter/Space, and expose the `button` role to assistive tech automatically."
  },
  {
    id: "html-css-basic-mcq-023",
    number: 23,
    refQuestionId: "html-css-basic-026",
    topic: "Semantic HTML",
    question: "Which HTML list structure pairs `<dt>` terms with `<dd>` descriptions?",
    options: [
      "`<ul>`",
      "`<dl>`",
      "`<ol>`",
      "`<datalist>`"
    ],
    correctIndex: 1,
    explanation: "`<dl>` (description list) groups `<dt>` (description term) and `<dd>` (description details) pairs."
  },
  {
    id: "html-css-basic-mcq-024",
    number: 24,
    refQuestionId: "html-css-basic-027",
    topic: "Forms & Inputs",
    question: "Which `<form>` `enctype` is required when uploading a file via `<input type=\"file\">`?",
    options: [
      "`application/x-www-form-urlencoded`",
      "`text/plain`",
      "`multipart/form-data`",
      "`application/json`"
    ],
    correctIndex: 2,
    explanation: "File uploads require `method=\"POST\"` and `enctype=\"multipart/form-data\"` so binary file bytes are encoded properly."
  },
  {
    id: "html-css-basic-mcq-025",
    number: 25,
    refQuestionId: "html-css-basic-028",
    topic: "Forms & Inputs",
    question: "In the snippet below, what attribute links the `<label>` explicitly to the `<input>`?",
    code: `<label for="city-input">City</label>
<input id="city-input" name="city" type="text" />`,
    language: "html",
    options: [
      "`name=\"city\"`",
      "`type=\"text\"`",
      "`id` matched to `name`",
      "`for=\"city-input\"` matching `id=\"city-input\"`"
    ],
    correctIndex: 3,
    explanation: "The `<label>` `for` attribute must match the target form control's `id` attribute (not its `name`)."
  },
  {
    id: "html-css-basic-mcq-026",
    number: 26,
    refQuestionId: "html-css-basic-029",
    topic: "Forms & Inputs",
    question: "What happens if a legacy browser does not recognize an HTML5 `<input>` type such as `type=\"color\"` or `type=\"date\"`?",
    options: [
      "It gracefully falls back to rendering `type=\"text\"`",
      "It hides the `<input>` element completely",
      "It throws a JavaScript `SyntaxError`",
      "It prevents the entire `<form>` from submitting"
    ],
    correctIndex: 0,
    explanation: "HTML5 input types are designed for progressive enhancement: unrecognized `type` values default to `type=\"text\"`."
  },
  {
    id: "html-css-basic-mcq-027",
    number: 27,
    refQuestionId: "html-css-basic-031",
    topic: "Forms & Inputs",
    question: "How do you make a group of `<input type=\"radio\">` controls mutually exclusive so selecting one deselects the others?",
    options: [
      "Give all of them the same `id` attribute",
      "Give all of them the exact same `name` attribute",
      "Wrap each radio in its own `<form>`",
      "Give all of them the exact same `value` attribute"
    ],
    correctIndex: 1,
    explanation: "Radio buttons sharing an identical `name` inside a form belong to the same mutually exclusive group (`id` must stay unique per input)."
  },
  {
    id: "html-css-basic-mcq-028",
    number: 28,
    refQuestionId: "html-css-basic-032",
    topic: "Forms & Inputs",
    question: "In `<select>`, what value gets submitted for `<option>United States</option>` if no `value` attribute is present?",
    options: [
      "`undefined`",
      "An empty string `\"\"`",
      "`\"United States\"` (its text content)",
      "`\"on\"`"
    ],
    correctIndex: 2,
    explanation: "When `<option>` omits a `value` attribute, the browser submits its text content (`\"United States\"`)."
  },
  {
    id: "html-css-basic-mcq-029",
    number: 29,
    refQuestionId: "html-css-basic-033",
    topic: "Forms & Inputs",
    question: "Why does `<textarea value=\"Hello\"></textarea>` render an empty text box in HTML?",
    options: [
      "`<textarea>` requires `defaultValue` in HTML",
      "`value` is only valid when `rows=\"1\"`",
      "`<textarea>` only accepts numeric values",
      "`<textarea>` sets its initial value via inner text between its opening and closing tags, not a `value` attribute"
    ],
    correctIndex: 3,
    explanation: "Unlike `<input>`, HTML `<textarea>` takes initial text as child content (`<textarea>Hello</textarea>`)."
  },
  {
    id: "html-css-basic-mcq-030",
    number: 30,
    refQuestionId: "html-css-basic-034",
    topic: "Forms & Inputs",
    question: "What happens if you add the `disabled` attribute directly to a `<fieldset>` element?",
    options: [
      "All descendant form controls inside that `<fieldset>` (except inside `<legend>`) become disabled",
      "Only the `<legend>` becomes unclickable",
      "Nothing—`disabled` is invalid on `<fieldset>`",
      "The `<fieldset>` becomes hidden (`display: none`)"
    ],
    correctIndex: 0,
    explanation: "Adding `disabled` to `<fieldset>` disables all nested inputs, selects, and buttons at once (excluding controls placed inside `<legend>`)."
  },
  {
    id: "html-css-basic-mcq-031",
    number: 31,
    refQuestionId: "html-css-basic-035",
    topic: "Forms & Inputs",
    question: "How does `<datalist>` differ from `<select>` for user input?",
    options: [
      "`<datalist>` only works with `type=\"number\"`",
      "`<datalist>` offers autocomplete suggestions while still allowing arbitrary custom text",
      "`<datalist>` automatically sends an AJAX request on every keystroke",
      "`<datalist>` forbids typing and forces picking from fixed choices"
    ],
    correctIndex: 1,
    explanation: "`<datalist>` linked via `<input list=\"...\">` displays suggested `<option>` values without restricting free-form entry."
  },
  {
    id: "html-css-basic-mcq-032",
    number: 32,
    refQuestionId: "html-css-basic-036",
    topic: "Forms & Inputs",
    question: "What happens when a user clicks `<button>Toggle</button>` placed inside a `<form>`?",
    code: `<form action="/checkout" method="POST">
  <input name="coupon" />
  <button>Apply Preview</button>
</form>`,
    language: "html",
    options: [
      "Nothing happens unless an `onclick` listener is attached",
      "It clears all form inputs like `type=\"reset\"`",
      "It submits the form because `<button>` defaults to `type=\"submit\"` inside `<form>`",
      "It focuses the nearest `<input>`"
    ],
    correctIndex: 2,
    explanation: "A `<button>` without an explicit `type` defaults to `type=\"submit\"`. Use `type=\"button\"` for non-submitting UI buttons."
  },
  {
    id: "html-css-basic-mcq-033",
    number: 33,
    refQuestionId: "html-css-basic-039",
    topic: "Forms & Inputs",
    question: "Which statement accurately contrasts `disabled` and `readonly` form inputs?",
    options: [
      "`disabled` inputs are submitted with the form; `readonly` inputs are excluded",
      "`readonly` inputs cannot receive Tab focus; `disabled` inputs can",
      "`disabled` works on `<input>` only; `readonly` works on `<select>` and checkboxes",
      "`readonly` inputs stay focusable and are submitted with the form; `disabled` inputs are skipped from focus and submission"
    ],
    correctIndex: 3,
    explanation: "`readonly` prevents editing while preserving Tab focus and form submission; `disabled` removes the field from both Tab order and form submission."
  },
  {
    id: "html-css-basic-mcq-034",
    number: 34,
    refQuestionId: "html-css-basic-040",
    topic: "Forms & Inputs",
    question: "How can a 'Save Draft' submit button inside a form bypass HTML5 `required` validation while 'Publish' enforces it?",
    options: [
      "Add `formnovalidate` to the 'Save Draft' `<button type=\"submit\">`",
      "Add `novalidate` to the 'Save Draft' button's `name`",
      "Add `readonly` to the `<form>` tag",
      "Wrap the 'Save Draft' button in `<fieldset disabled>`"
    ],
    correctIndex: 0,
    explanation: "`formnovalidate` on a specific submit button skips constraint validation only when that button triggers submission."
  },
  {
    id: "html-css-basic-mcq-035",
    number: 35,
    refQuestionId: "html-css-basic-041",
    topic: "Forms & Inputs",
    question: "Which HTML5 element is semantically intended for static scalar measurements with `low`, `high`, and `optimum` thresholds (like disk usage)?",
    options: [
      "`<progress>`",
      "`<meter>`",
      "`<output>`",
      "`<range>`"
    ],
    correctIndex: 1,
    explanation: "`<meter>` models scalar measurements within a known range and thresholds, while `<progress>` tracks completion progress of a task."
  },
  {
    id: "html-css-basic-mcq-036",
    number: 36,
    refQuestionId: "html-css-basic-043",
    topic: "Forms & Inputs",
    question: "Why might you use `<input type=\"text\" inputmode=\"numeric\">` instead of `<input type=\"number\">` for a 6-digit OTP or ZIP code?",
    options: [
      "`type=\"number\"` does not work inside `<form>` tags",
      "`inputmode=\"numeric\"` encrypts the input before submission",
      "`type=\"number\"` strips leading zeros (like `02139`) and renders unwanted increment spinners",
      "`inputmode=\"numeric\"` automatically forces desktop browsers to reject letters"
    ],
    correctIndex: 2,
    explanation: "Numeric identifiers like ZIP or OTP codes need leading zeros preserved and shouldn't show +/- steppers; `inputmode=\"numeric\"` triggers the mobile digit pad cleanly."
  },
  {
    id: "html-css-basic-mcq-037",
    number: 37,
    refQuestionId: "html-css-basic-044",
    topic: "Forms & Inputs",
    question: "What does `tabindex=\"-1\"` do on an element?",
    options: [
      "Disables all click and hover events on the element",
      "Places the element first in keyboard Tab order",
      "Hides the element from screen readers",
      "Removes the element from sequential Tab navigation while still allowing `.focus()` via JavaScript"
    ],
    correctIndex: 3,
    explanation: "`tabindex=\"-1\"` excludes an element from the Tab key cycle while keeping it programmatically focusable via `element.focus()`."
  },
  {
    id: "html-css-basic-mcq-038",
    number: 38,
    refQuestionId: "html-css-basic-046",
    topic: "Tables & Media",
    question: "Which attribute on `<th>` clarifies for screen readers whether a header labels a column or a row?",
    options: [
      "`scope=\"col\"` or `scope=\"row\"`",
      "`axis=\"x\"` or `axis=\"y\"`",
      "`dir=\"col\"` or `dir=\"row\"`",
      "`span=\"col\"` or `span=\"row\"`"
    ],
    correctIndex: 0,
    explanation: "`scope=\"col\"` and `scope=\"row\"` explicitly associate table header cells with their respective columns or rows."
  },
  {
    id: "html-css-basic-mcq-039",
    number: 39,
    refQuestionId: "html-css-basic-048",
    topic: "Tables & Media",
    question: "What is the accessible best practice for a purely decorative `<img>` icon?",
    options: [
      "Omit the `alt` attribute completely",
      "Set an empty `alt=\"\"` attribute",
      "Set `alt=\"decorative image\"`",
      "Set `title=\"icon\"` instead of `alt`"
    ],
    correctIndex: 1,
    explanation: "An empty `alt=\"\"` tells screen readers to skip the decorative image cleanly; omitting `alt` entirely causes screen readers to read the filename."
  },
  {
    id: "html-css-basic-mcq-040",
    number: 40,
    refQuestionId: "html-css-basic-049",
    topic: "Tables & Media",
    question: "Why should `<img>` keep HTML `width` and `height` attributes even when CSS sets `width: 100%; height: auto;`?",
    options: [
      "HTML `width`/`height` compress the image file automatically",
      "Browsers ignore CSS `max-width` without them",
      "The browser calculates the aspect ratio early to reserve layout space and prevent CLS",
      "`loading=\"lazy\"` throws an error without HTML `width` and `height`"
    ],
    correctIndex: 2,
    explanation: "Browsers derive an intrinsic aspect ratio from the HTML `width` and `height` attributes before image download finishes, preventing Cumulative Layout Shift."
  },
  {
    id: "html-css-basic-mcq-041",
    number: 41,
    refQuestionId: "html-css-basic-050",
    topic: "Tables & Media",
    question: "When should you avoid adding `loading=\"lazy\"` to an `<img>`?",
    options: [
      "On images inside a `<figure>` tag",
      "On images below the fold in a long blog post",
      "On images inside an `<iframe>`",
      "On above-the-fold hero / Largest Contentful Paint (LCP) images"
    ],
    correctIndex: 3,
    explanation: "Lazy-loading above-the-fold hero images delays fetching until layout completes, directly harming Largest Contentful Paint (LCP)."
  },
  {
    id: "html-css-basic-mcq-042",
    number: 42,
    refQuestionId: "html-css-basic-051",
    topic: "Tables & Media",
    question: "Why does `<video autoplay>` often fail to play automatically unless another attribute is added?",
    options: [
      "Modern browsers block unmuted autoplay; adding `muted` is required",
      "Autoplay requires `controls=\"false\"`",
      "`autoplay` only works with `.webm` files, never `.mp4`",
      "Autoplay requires `poster` to be omitted"
    ],
    correctIndex: 0,
    explanation: "Browsers block autoplaying videos with audio to protect users; pairing `autoplay` with `muted` (and `playsinline` for iOS) allows automatic playback."
  },
  {
    id: "html-css-basic-mcq-043",
    number: 43,
    refQuestionId: "html-css-basic-052",
    topic: "Tables & Media",
    question: "Which element attaches WebVTT closed captions to an HTML5 `<video>`?",
    options: [
      "`<caption src=\"...\">`",
      "`<track kind=\"captions\" src=\"...\">`",
      "`<source type=\"text/vtt\">`",
      "`<subtitle src=\"...\">`"
    ],
    correctIndex: 1,
    explanation: "`<track kind=\"captions\" src=\"captions.vtt\" srclang=\"en\">` attaches timed WebVTT captions or subtitles to `<video>` and `<audio>`."
  },
  {
    id: "html-css-basic-mcq-044",
    number: 44,
    refQuestionId: "html-css-basic-053",
    topic: "Tables & Media",
    question: "What does adding an empty `sandbox` attribute (`<iframe sandbox src=\"...\">`) do?",
    options: [
      "Enables full same-origin localStorage access inside the iframe",
      "Applies CSS isolation only, without affecting scripts",
      "Enforces maximum restrictions—blocking scripts, form submissions, popups, and same-origin access",
      "Forces the iframe to render as a static image"
    ],
    correctIndex: 2,
    explanation: "`sandbox` with no tokens locks down the iframe completely unless specific tokens like `allow-scripts` or `allow-forms` are explicitly granted."
  },
  {
    id: "html-css-basic-mcq-045",
    number: 45,
    refQuestionId: "html-css-basic-054",
    topic: "Tables & Media",
    question: "Which statement accurately compares `<svg>` and `<canvas>`?",
    options: [
      "`<canvas>` elements are DOM nodes stylable with CSS; `<svg>` has no DOM tree",
      "`<svg>` blurs when zoomed in; `<canvas>` is infinitely crisp at any zoom",
      "`<canvas>` is declarative HTML; `<svg>` can only be drawn with JavaScript",
      "`<svg>` is vector-based and DOM-accessible; `<canvas>` is a pixel bitmap drawn via JavaScript"
    ],
    correctIndex: 3,
    explanation: "`<svg>` creates resolution-independent vector DOM nodes stylable via CSS, whereas `<canvas>` paints immediate-mode pixels on a single bitmap."
  },
  {
    id: "html-css-basic-mcq-046",
    number: 46,
    refQuestionId: "html-css-basic-056",
    topic: "Tables & Media",
    question: "When does `<a href=\"https://other-site.com/doc.pdf\" download>` fail to trigger a download?",
    options: [
      "On cross-origin URLs without a `Content-Disposition: attachment` response header",
      "Whenever the filename ends in `.pdf`",
      "Whenever the link is placed inside `<main>`",
      "On HTTPS sites with valid certificates"
    ],
    correctIndex: 0,
    explanation: "For security, browsers ignore the HTML `download` attribute on cross-origin URLs unless the server sends `Content-Disposition: attachment`."
  },
  {
    id: "html-css-basic-mcq-047",
    number: 47,
    refQuestionId: "html-css-basic-058",
    topic: "CSS Selectors & Cascade",
    question: "What is the specificity of the universal selector `*`?",
    options: [
      "`(0, 0, 1)`",
      "`(0, 0, 0)`",
      "`(0, 1, 0)`",
      "`(1, 0, 0)`"
    ],
    correctIndex: 1,
    explanation: "The universal selector `*` (along with combinators ` `, `>`, `+`, `~`) contributes zero specificity `(0, 0, 0)`."
  },
  {
    id: "html-css-basic-mcq-048",
    number: 48,
    refQuestionId: "html-css-basic-060",
    topic: "CSS Selectors & Cascade",
    question: "Which `<p>` elements receive `color: red` from the CSS rule `h2 + p { color: red; }`?",
    code: `<section>
  <h2>Title</h2>
  <p>Paragraph 1</p>
  <p>Paragraph 2</p>
</section>`,
    language: "html",
    options: [
      "Both Paragraph 1 and Paragraph 2",
      "Only Paragraph 2",
      "Only Paragraph 1 (the immediately following sibling)",
      "Neither, because `<h2>` and `<p>` are inside `<section>`"
    ],
    correctIndex: 2,
    explanation: "`+` is the next-sibling combinator, matching only the single `<p>` immediately following `<h2>`."
  },
  {
    id: "html-css-basic-mcq-049",
    number: 49,
    refQuestionId: "html-css-basic-060",
    topic: "CSS Selectors & Cascade",
    question: "How does `.menu > li` differ from `.menu li`?",
    options: [
      "`.menu > li` matches `<li>` at any nesting depth inside `.menu`",
      "`.menu > li` has higher specificity than `.menu li`",
      "`.menu li` matches only the first `<li>` child",
      "`.menu > li` matches only direct `<li>` children of `.menu`, skipping nested sub-lists"
    ],
    correctIndex: 3,
    explanation: "The child combinator `>` restricts matching to direct children, whereas a space matches any descendant at any depth (both have specificity `(0, 1, 1)`)."
  },
  {
    id: "html-css-basic-mcq-050",
    number: 50,
    refQuestionId: "html-css-basic-061",
    topic: "CSS Selectors & Cascade",
    question: "Which selector matches all `<a>` tags whose `href` ends with `.pdf`?",
    options: [
      "`a[href$=\".pdf\"]`",
      "`a[href^=\".pdf\"]`",
      "`a[href|=\".pdf\"]`",
      "`a[href~\".pdf\"]`"
    ],
    correctIndex: 0,
    explanation: "`$=` matches attribute values ending with a suffix (`^=` matches prefix, `*=` matches any substring)."
  },
  {
    id: "html-css-basic-mcq-051",
    number: 51,
    refQuestionId: "html-css-basic-062",
    topic: "CSS Selectors & Cascade",
    question: "Why does `a:hover` fail to change color in this CSS snippet?",
    code: `a:hover { color: red; }
a:visited { color: purple; }`,
    language: "css",
    options: [
      "`:hover` is invalid on `<a>` tags",
      "`:visited` appears *after* `:hover` with equal specificity, overriding it on visited links",
      "`:visited` always has higher specificity than `:hover`",
      "Browser security blocks changing `color` on `:hover`"
    ],
    correctIndex: 1,
    explanation: "LVHA order (`:link`, `:visited`, `:hover`, `:active`) ensures `:hover` appears after `:visited` so equal-specificity source order lets hover win."
  },
  {
    id: "html-css-basic-mcq-052",
    number: 52,
    refQuestionId: "html-css-basic-063",
    topic: "CSS Selectors & Cascade",
    question: "In the HTML below, which element matches `p:nth-child(2)`?",
    code: `<div>
  <h2>Heading</h2>
  <p>First p</p>
  <p>Second p</p>
</div>`,
    language: "html",
    options: [
      "`<h2>Heading</h2>`",
      "`<p>Second p</p>`",
      "`<p>First p</p>`",
      "None of them"
    ],
    correctIndex: 2,
    explanation: "`:nth-child(2)` checks the 2nd child among *all* sibling elements in `<div>`: `<h2>` is child 1, so `<p>First p</p>` is child 2 and matches `p`."
  },
  {
    id: "html-css-basic-mcq-053",
    number: 53,
    refQuestionId: "html-css-basic-064",
    topic: "CSS Selectors & Cascade",
    question: "Why does `.tag::before { color: red; }` fail to display anything without another property?",
    options: [
      "`::before` requires `display: block`",
      "`::before` only works on `<span>` elements",
      "`::before` requires `position: absolute`",
      "`::before` requires a `content` property (even `content: \"\"`) to generate a box"
    ],
    correctIndex: 3,
    explanation: "If `content` is omitted or set to `none`, `::before` and `::after` pseudo-elements are not generated at all."
  },
  {
    id: "html-css-basic-mcq-054",
    number: 54,
    refQuestionId: "html-css-basic-065",
    topic: "CSS Selectors & Cascade",
    question: "Which CSS property inherits automatically from parent to child by default?",
    options: [
      "`color`",
      "`border`",
      "`padding`",
      "`margin`"
    ],
    correctIndex: 0,
    explanation: "Text/font properties (`color`, `font-family`, `line-height`) inherit automatically, while box-model properties (`margin`, `padding`, `border`) do not."
  },
  {
    id: "html-css-basic-mcq-055",
    number: 55,
    refQuestionId: "html-css-basic-066",
    topic: "CSS Selectors & Cascade",
    question: "Which selector has the HIGHEST specificity?",
    options: [
      "`ul.nav > li.item a.active`",
      "`#main-nav a`",
      "`body div section p span`",
      "`[data-active=\"true\"]:hover::before`"
    ],
    correctIndex: 1,
    explanation: "`#main-nav a` has specificity `(1, 0, 1)`. Any selector with at least 1 ID beats any number of classes, attributes, or tags."
  },
  {
    id: "html-css-basic-mcq-056",
    number: 56,
    refQuestionId: "html-css-basic-067",
    topic: "CSS Selectors & Cascade",
    question: "What color will the `<p>` render in the example below?",
    code: `<style>
  .alpha { color: blue; }
  .beta  { color: green; }
</style>
<p class="beta alpha">Hello</p>`,
    language: "html",
    options: [
      "Blue, because `alpha` is last in the HTML `class` attribute",
      "Default black, because conflicting classes cancel out",
      "Green, because `.beta` appears later in the CSS stylesheet with equal specificity",
      "Blue, because `alpha` comes alphabetically before `beta`"
    ],
    correctIndex: 2,
    explanation: "HTML `class` attribute token order is ignored; equal-specificity CSS rules resolve by source order inside the stylesheet, so `.beta` (green) wins."
  },
  {
    id: "html-css-basic-mcq-057",
    number: 57,
    refQuestionId: "html-css-basic-068",
    topic: "CSS Selectors & Cascade",
    question: "What overrides an inline `style=\"color: red;\"` attribute?",
    options: [
      "An ID selector `#title { color: blue; }`",
      "A rule placed later in an external `<link>` stylesheet",
      "A class rule with 10 chained classes",
      "A CSS rule using `!important` (e.g., `.text { color: blue !important; }`)"
    ],
    correctIndex: 3,
    explanation: "Normal inline `style` attributes beat IDs and normal author rules, but an author `!important` declaration overrides normal inline styles."
  },
  {
    id: "html-css-basic-mcq-058",
    number: 58,
    refQuestionId: "html-css-basic-070",
    topic: "CSS Selectors & Cascade",
    question: "Why is linking multiple stylesheets with `<link>` in `<head>` faster than `@import` inside a CSS file?",
    options: [
      "`<link>` tags are discovered by the HTML preload scanner and downloaded in parallel; `@import` creates sequential waterfalls",
      "`@import` disables browser HTTP caching",
      "`<link>` compresses CSS files automatically",
      "`@import` cannot load external CDN URLs"
    ],
    correctIndex: 0,
    explanation: "`@import` forces the browser to fetch and parse the parent CSS before discovering and requesting imported stylesheets sequentially."
  },
  {
    id: "html-css-basic-mcq-059",
    number: 59,
    refQuestionId: "html-css-basic-072",
    topic: "Box Model & Layout",
    question: "What is the total rendered width of `.box` in this CSS?",
    code: `.box {
  box-sizing: content-box;
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  margin: 10px;
}`,
    language: "css",
    options: [
      "`200px`",
      "`250px`",
      "`270px`",
      "`225px`"
    ],
    correctIndex: 1,
    explanation: "In `content-box`, rendered border-box width = `width (200) + left/right padding (40) + left/right border (10) = 250px` (margins lie outside the box)."
  },
  {
    id: "html-css-basic-mcq-060",
    number: 60,
    refQuestionId: "html-css-basic-072",
    topic: "Box Model & Layout",
    question: "If you change `.box` above to `box-sizing: border-box` with `width: 200px; padding: 20px; border: 5px solid black;`, what is the *content* area width?",
    options: [
      "`200px`",
      "`175px`",
      "`150px`",
      "`250px`"
    ],
    correctIndex: 2,
    explanation: "With `border-box`, `200px` includes border and padding, so content width shrinks to `200 - 40 (padding) - 10 (border) = 150px`."
  },
  {
    id: "html-css-basic-mcq-061",
    number: 61,
    refQuestionId: "html-css-basic-073",
    topic: "Box Model & Layout",
    question: "What is the vertical distance between these two stacked block paragraphs?",
    code: `p.first  { margin-bottom: 30px; }
p.second { margin-top: 20px; }`,
    language: "css",
    options: [
      "`50px`",
      "`25px`",
      "`10px`",
      "`30px`"
    ],
    correctIndex: 3,
    explanation: "Adjacent vertical block margins collapse to the larger of the two margins (`max(30px, 20px) = 30px`)."
  },
  {
    id: "html-css-basic-mcq-062",
    number: 62,
    refQuestionId: "html-css-basic-073",
    topic: "Box Model & Layout",
    question: "In which situation do adjacent margins NEVER collapse?",
    options: [
      "Horizontal margins (`margin-left`/`margin-right`) or margins inside Flex/Grid containers",
      "Two `<p>` elements stacked inside a normal `<div>`",
      "A `<p>` and an `<h2>` with `display: block`",
      "An empty block element with no border or padding"
    ],
    correctIndex: 0,
    explanation: "Horizontal margins never collapse, and flex/grid items never collapse their margins with siblings or containers."
  },
  {
    id: "html-css-basic-mcq-063",
    number: 63,
    refQuestionId: "html-css-basic-074",
    topic: "Box Model & Layout",
    question: "What happens when a developer writes `padding: -12px;` in CSS?",
    options: [
      "It shrinks the content box inward by 12px",
      "It is invalid and completely ignored by the CSS parser",
      "It acts identically to `margin: -12px`",
      "It clips overflow like `overflow: hidden`"
    ],
    correctIndex: 1,
    explanation: "Negative values are valid for `margin`, but strictly invalid for `padding`."
  },
  {
    id: "html-css-basic-mcq-064",
    number: 64,
    refQuestionId: "html-css-basic-075",
    topic: "Box Model & Layout",
    question: "Why does `margin: 0 auto;` fail to horizontally center a `<button>` or `<span>` by default?",
    options: [
      "`auto` margins only work on `<div>` tags",
      "`margin: 0 auto` requires `position: relative`",
      "`<span>` is `display: inline` and `<button>` is `inline-block`, whereas horizontal `margin: auto` requires a block-level box with constrained width",
      "`auto` margins only center vertically in normal flow"
    ],
    correctIndex: 2,
    explanation: "`margin: 0 auto` only distributes horizontal free space on block-level boxes (`display: block`) narrower than their parent."
  },
  {
    id: "html-css-basic-mcq-065",
    number: 65,
    refQuestionId: "html-css-basic-076",
    topic: "Box Model & Layout",
    question: "Which `display` value flows horizontally on a text line like `inline` while still obeying `width`, `height`, and `margin-top`?",
    options: [
      "`display: inline`",
      "`display: block`",
      "`display: contents`",
      "`display: inline-block`"
    ],
    correctIndex: 3,
    explanation: "`inline-block` sits inline with surrounding text/siblings while keeping full block box-model sizing."
  },
  {
    id: "html-css-basic-mcq-066",
    number: 66,
    refQuestionId: "html-css-basic-077",
    topic: "Box Model & Layout",
    question: "Which CSS declaration hides an element visually while STILL keeping its layout space reserved AND allowing click events and Tab focus?",
    options: [
      "`opacity: 0`",
      "`display: none`",
      "`visibility: hidden`",
      "`hidden` HTML attribute"
    ],
    correctIndex: 0,
    explanation: "`opacity: 0` renders an element completely transparent while preserving its box geometry, clickability, and focusability."
  },
  {
    id: "html-css-basic-mcq-067",
    number: 67,
    refQuestionId: "html-css-basic-078",
    topic: "Box Model & Layout",
    question: "What is the computed width of `.box` in this conflicting rule?",
    code: `.box {
  width: 350px;
  max-width: 300px;
  min-width: 400px;
}`,
    language: "css",
    options: [
      "`300px`",
      "`400px`",
      "`350px`",
      "`0px`"
    ],
    correctIndex: 1,
    explanation: "In CSS sizing precedence, `min-width` overrides both `width` and `max-width` when `min-width > max-width`, yielding `400px`."
  },
  {
    id: "html-css-basic-mcq-068",
    number: 68,
    refQuestionId: "html-css-basic-079",
    topic: "Box Model & Layout",
    question: "How does `overflow: auto` differ from `overflow: scroll`?",
    options: [
      "`overflow: auto` hides scrollbars permanently even when overflowing",
      "`overflow: scroll` only works vertically",
      "`overflow: auto` shows scrollbars only when content actually overflows; `scroll` always reserves/renders scrollbar tracks",
      "They behave identically on all operating systems"
    ],
    correctIndex: 2,
    explanation: "`overflow: auto` avoids displaying idle scrollbar tracks when content fits cleanly inside the container."
  },
  {
    id: "html-css-basic-mcq-069",
    number: 69,
    refQuestionId: "html-css-basic-080",
    topic: "Box Model & Layout",
    question: "When an element has `position: relative; top: 20px;`, what happens to the layout position of the sibling element directly below it?",
    options: [
      "The sibling shifts down by 20px",
      "The sibling shifts up by 20px",
      "The sibling collapses to `0px` height",
      "The sibling stays in its exact original place because `position: relative` keeps the element's original flow space"
    ],
    correctIndex: 3,
    explanation: "`position: relative` offsets the element visually without removing or shifting its reserved slot in normal document flow."
  },
  {
    id: "html-css-basic-mcq-070",
    number: 70,
    refQuestionId: "html-css-basic-081",
    topic: "Box Model & Layout",
    question: "Where does `.badge` position itself in this markup?",
    code: `<div class="page">
  <div class="card" style="position: relative;">
    <span class="badge" style="position: absolute; top: 0; right: 0;">New</span>
  </div>
</div>`,
    language: "html",
    options: [
      "Top-right corner of `.card`",
      "Top-right corner of `.page`",
      "Top-right corner of the browser viewport",
      "Inline at the end of `.card` text"
    ],
    correctIndex: 0,
    explanation: "`position: absolute` anchors to the nearest ancestor with non-`static` positioning—here `.card` (`position: relative`)."
  },
  {
    id: "html-css-basic-mcq-071",
    number: 71,
    refQuestionId: "html-css-basic-082",
    topic: "Box Model & Layout",
    question: "Which property is REQUIRED on a `position: sticky` element for it to stick during scrolling?",
    options: [
      "`z-index: 10`",
      "At least one inset offset such as `top: 0` or `bottom: 0`",
      "`display: block` on `<body>`",
      "`width: 100vw`"
    ],
    correctIndex: 1,
    explanation: "Without an inset threshold (`top`, `bottom`, `left`, or `right`), `position: sticky` behaves identically to `position: relative`."
  },
  {
    id: "html-css-basic-mcq-072",
    number: 72,
    refQuestionId: "html-css-basic-083",
    topic: "Box Model & Layout",
    question: "Why does `z-index: 100` have NO effect on a normal `<div class=\"box\">` with default `position`?",
    options: [
      "`z-index` values cannot exceed `99`",
      "`z-index` only applies to `<span>` elements",
      "`z-index` is ignored on `position: static` elements (unless they are flex or grid items)",
      "`z-index` requires `background-color` to be set"
    ],
    correctIndex: 2,
    explanation: "`z-index` only operates on positioned elements (`relative`, `absolute`, `fixed`, `sticky`) or direct Flex/Grid children."
  },
  {
    id: "html-css-basic-mcq-073",
    number: 73,
    refQuestionId: "html-css-basic-084",
    topic: "Box Model & Layout",
    question: "Why is `outline` preferred over `border` when styling keyboard `:focus-visible` rings on buttons?",
    options: [
      "`border` cannot be colored blue",
      "`outline` inherits automatically to child spans",
      "`border` does not work with `:focus-visible`",
      "`outline` draws outside the box without changing box dimensions or causing neighboring elements to shift"
    ],
    correctIndex: 3,
    explanation: "Adding a thicker `border` on focus changes layout size unless compensated; `outline` never affects box layout geometry."
  },
  {
    id: "html-css-basic-mcq-074",
    number: 74,
    refQuestionId: "html-css-basic-085",
    topic: "Box Model & Layout",
    question: "In `box-shadow: 0 8px 16px -4px rgba(0, 0, 0, 0.2);`, what does `-4px` control?",
    options: [
      "Spread radius (shrinking the shadow size before blur)",
      "Vertical offset",
      "Horizontal offset",
      "Blur radius"
    ],
    correctIndex: 0,
    explanation: "The four length values in `box-shadow` are `offset-x`, `offset-y`, `blur-radius`, and `spread-radius`."
  },
  {
    id: "html-css-basic-mcq-075",
    number: 75,
    refQuestionId: "html-css-basic-086",
    topic: "Box Model & Layout",
    question: "What happens to a parent `<div>` with `height: auto` if all of its children are `float: left` without clearing?",
    options: [
      "The parent stretches to twice the children's height",
      "The parent's height collapses to `0px` because floats are removed from normal flow height calculation",
      "The parent turns into `display: flex` automatically",
      "The children become invisible"
    ],
    correctIndex: 1,
    explanation: "Floated elements do not contribute to a normal-flow parent's height unless contained (e.g., via `display: flow-root` or clearfix)."
  },
  {
    id: "html-css-basic-mcq-076",
    number: 76,
    refQuestionId: "html-css-basic-087",
    topic: "Colors, Units & Typography",
    question: "What does `border: 2px solid currentColor;` resolve to if the element has `color: #0f766e;`?",
    options: [
      "A transparent border",
      "A solid black border",
      "A `2px solid #0f766e` border matching the element's text color",
      "A syntax error because `currentColor` only works for `fill`"
    ],
    correctIndex: 2,
    explanation: "`currentColor` evaluates dynamically to the element's computed `color` property."
  },
  {
    id: "html-css-basic-mcq-077",
    number: 77,
    refQuestionId: "html-css-basic-087",
    topic: "Colors, Units & Typography",
    question: "In `hsl(210, 80%, 50%)`, what do the three numbers represent?",
    options: [
      "Height, Saturation, Luminance",
      "Hex, Shadow, Level",
      "Hue, Scale, Lightness",
      "Hue (degrees), Saturation (%), Lightness (%)"
    ],
    correctIndex: 3,
    explanation: "`hsl()` stands for Hue (0–360°), Saturation (0–100%), and Lightness (0–100%)."
  },
  {
    id: "html-css-basic-mcq-078",
    number: 78,
    refQuestionId: "html-css-basic-089",
    topic: "Colors, Units & Typography",
    question: "Given the CSS and HTML below, what is the computed `font-size` of the innermost `<span>`?",
    code: `<style>
  html { font-size: 16px; }
  .box { font-size: 1.5em; }
  .rem-text { font-size: 2rem; }
</style>
<div class="box">
  <span class="rem-text">Hello</span>
</div>`,
    language: "html",
    options: [
      "`32px` (because `rem` always references root `<html>` `font-size`)",
      "`48px` (16px * 1.5 * 2)",
      "`24px`",
      "`16px`"
    ],
    correctIndex: 0,
    explanation: "`rem` always scales relative to the root `<html>` `font-size` (`16px * 2 = 32px`), completely ignoring `.box`'s `1.5em`."
  },
  {
    id: "html-css-basic-mcq-079",
    number: 79,
    refQuestionId: "html-css-basic-089",
    topic: "Colors, Units & Typography",
    question: "If `.nested { font-size: 1.5em; }` is nested two levels deep inside `<html style=\"font-size: 16px\">`, what is the inner element's `font-size`?",
    code: `<div class="nested">
  <div class="nested">Inner</div>
</div>`,
    language: "html",
    options: [
      "`24px`",
      "`36px` (`16 * 1.5 * 1.5`)",
      "`48px`",
      "`16px`"
    ],
    correctIndex: 1,
    explanation: "`em` compounds when nested for `font-size`: outer `.nested` is `24px`, inner `.nested` computes `1.5 * 24px = 36px`."
  },
  {
    id: "html-css-basic-mcq-080",
    number: 80,
    refQuestionId: "html-css-basic-090",
    topic: "Colors, Units & Typography",
    question: "On a `1200px × 800px` viewport, what pixel length does `10vmin` equal?",
    options: [
      "`120px`",
      "`100px`",
      "`80px`",
      "`10px`"
    ],
    correctIndex: 2,
    explanation: "`vmin` is 1% of the smaller viewport dimension (`min(1200, 800) = 800`), so `10vmin = 10% of 800 = 80px`."
  },
  {
    id: "html-css-basic-mcq-081",
    number: 81,
    refQuestionId: "html-css-basic-091",
    topic: "Colors, Units & Typography",
    question: "Why should a CSS `font-family` list end with a generic keyword like `sans-serif` or `serif`?",
    options: [
      "It enables bold font weights",
      "It prevents `line-height` from inheriting",
      "It reduces `.woff2` file download size",
      "It provides a guaranteed OS fallback typeface if custom or named fonts fail to load"
    ],
    correctIndex: 3,
    explanation: "Generic family keywords (`sans-serif`, `serif`, `monospace`, `system-ui`) ensure a predictable fallback if earlier fonts are missing."
  },
  {
    id: "html-css-basic-mcq-082",
    number: 82,
    refQuestionId: "html-css-basic-092",
    topic: "Colors, Units & Typography",
    question: "What is the computed `line-height` in pixels of `.heading` in this CSS?",
    code: `body { font-size: 16px; line-height: 1.5; }
.heading { font-size: 32px; }`,
    language: "css",
    options: [
      "`48px` (unitless `1.5` inherits as a ratio and multiplies `32px`)",
      "`24px` (locked to `body`'s computed pixel line-height)",
      "`32px`",
      "`1.5px`"
    ],
    correctIndex: 0,
    explanation: "Unitless `line-height` inherits as a scaling factor (`1.5 * 32px = 48px`), preventing cramped lines on headings."
  },
  {
    id: "html-css-basic-mcq-083",
    number: 83,
    refQuestionId: "html-css-basic-093",
    topic: "Colors, Units & Typography",
    question: "Which `white-space` value preserves author spaces and line breaks WHILE still wrapping overly long lines inside a narrow box?",
    options: [
      "`white-space: nowrap`",
      "`white-space: pre-wrap`",
      "`white-space: pre`",
      "`white-space: normal`"
    ],
    correctIndex: 1,
    explanation: "`pre-wrap` keeps intentional whitespace and newlines while allowing automatic line wrapping at container edges."
  },
  {
    id: "html-css-basic-mcq-084",
    number: 84,
    refQuestionId: "html-css-basic-094",
    topic: "Colors, Units & Typography",
    question: "Which trio of CSS properties works together to display single-line text truncation with `...`?",
    options: [
      "`text-wrap: nowrap; clip: hidden; text-overflow: ellipsis;`",
      "`word-break: keep-all; display: inline; text-overflow: ellipsis;`",
      "`white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`",
      "`overflow: clip; line-clamp: 1; white-space: pre;`"
    ],
    correctIndex: 2,
    explanation: "`text-overflow: ellipsis` requires both `white-space: nowrap` (stay on one line) and `overflow: hidden` (clip overflow)."
  },
  {
    id: "html-css-basic-mcq-085",
    number: 85,
    refQuestionId: "html-css-basic-096",
    topic: "Colors, Units & Typography",
    question: "How does `object-fit: cover` render an `<img>` inside a fixed `100px × 100px` square?",
    options: [
      "It stretches or squashes the image unevenly to fit `100×100`",
      "It shrinks the image with blank letterbox bars so 100% of the image is visible",
      "It tiles the image like `background-repeat`",
      "It scales the image proportionally to fill the entire `100×100` box, cropping overhanging edges"
    ],
    correctIndex: 3,
    explanation: "`object-fit: cover` preserves aspect ratio and completely fills the box, cropping any overflow; `contain` keeps the whole image visible with letterbox gaps."
  },
  {
    id: "html-css-basic-mcq-086",
    number: 86,
    refQuestionId: "html-css-basic-097",
    topic: "Basic Flexbox",
    question: "How does `display: inline-flex` differ from `display: flex`?",
    options: [
      "The container behaves like an inline box sizing to its content externally, while laying out children as flex items internally",
      "Children align vertically instead of horizontally",
      "`gap` is disabled in `inline-flex`",
      "Children lose the ability to use `flex-grow`"
    ],
    correctIndex: 0,
    explanation: "`inline-flex` creates an inline-level flex container externally, whereas `display: flex` creates a block-level container."
  },
  {
    id: "html-css-basic-mcq-087",
    number: 87,
    refQuestionId: "html-css-basic-098",
    topic: "Basic Flexbox",
    question: "When `flex-direction: column` is set on a container, which property centers its children **horizontally**?",
    code: `.stack {
  display: flex;
  flex-direction: column;
  /* Which property centers horizontally? */
}`,
    language: "css",
    options: [
      "`justify-content: center;`",
      "`align-items: center;`",
      "`flex-wrap: center;`",
      "`vertical-align: middle;`"
    ],
    correctIndex: 1,
    explanation: "In `flex-direction: column`, the main axis runs vertically (`justify-content`) and the cross axis runs horizontally (`align-items`)."
  },
  {
    id: "html-css-basic-mcq-088",
    number: 88,
    refQuestionId: "html-css-basic-099",
    topic: "Basic Flexbox",
    question: "Which `justify-content` value makes the outer edge gaps and all inner gaps between flex items strictly equal?",
    options: [
      "`space-between`",
      "`space-around`",
      "`space-evenly`",
      "`center`"
    ],
    correctIndex: 2,
    explanation: "`space-evenly` assigns identical spacing between edges and every pair of adjacent items (unlike `space-around`, whose outer gaps are half size)."
  },
  {
    id: "html-css-basic-mcq-089",
    number: 89,
    refQuestionId: "html-css-basic-100",
    topic: "Basic Flexbox",
    question: "What is the default value of `align-items` on a newly created `display: flex` container?",
    options: [
      "`flex-start`",
      "`center`",
      "`baseline`",
      "`stretch`"
    ],
    correctIndex: 3,
    explanation: "By default, `align-items` is `stretch`, causing flex items without an explicit cross-axis size to stretch to the container's cross-axis height."
  },
  {
    id: "html-css-basic-mcq-090",
    number: 90,
    refQuestionId: "html-css-basic-100",
    topic: "Basic Flexbox",
    question: "Which property overrides `align-items` on just ONE specific flex child?",
    options: [
      "`align-self`",
      "`justify-self`",
      "`flex-align`",
      "`place-self-inline`"
    ],
    correctIndex: 0,
    explanation: "`align-self` is set on an individual flex item to override the container's `align-items` setting."
  },
  {
    id: "html-css-basic-mcq-091",
    number: 91,
    refQuestionId: "html-css-basic-101",
    topic: "Basic Flexbox",
    question: "What happens by default when total flex item widths exceed the flex container width if `flex-wrap` is NOT set?",
    options: [
      "Items automatically wrap onto a second line",
      "Items stay on a single line (`nowrap`) and shrink via `flex-shrink: 1` (or overflow)",
      "The container converts to `display: grid`",
      "Hidden items are omitted from the DOM"
    ],
    correctIndex: 1,
    explanation: "Flex containers default to `flex-wrap: nowrap`, keeping all items on one line unless `flex-wrap: wrap` is explicitly set."
  },
  {
    id: "html-css-basic-mcq-092",
    number: 92,
    refQuestionId: "html-css-basic-102",
    topic: "Basic Flexbox",
    question: "In CSS Flexbox, what does the shorthand `flex: 1;` expand to?",
    options: [
      "`flex: 1 0 auto;`",
      "`flex: 1 1 auto;`",
      "`flex: 1 1 0%;`",
      "`flex: 0 1 100%;`"
    ],
    correctIndex: 2,
    explanation: "`flex: 1` sets `flex-grow: 1`, `flex-shrink: 1`, and `flex-basis: 0%` so items share space equally regardless of intrinsic content length."
  },
  {
    id: "html-css-basic-mcq-093",
    number: 93,
    refQuestionId: "html-css-basic-102",
    topic: "Basic Flexbox",
    question: "In a `600px` flex row with two items—Item A (`flex: 1`) and Item B (`flex: 2`)—and zero gap, what width does Item B receive?",
    code: `.row { display: flex; width: 600px; }
.a   { flex: 1; }
.b   { flex: 2; }`,
    language: "css",
    options: [
      "`200px`",
      "`300px`",
      "`450px`",
      "`400px`"
    ],
    correctIndex: 3,
    explanation: "With `flex-basis: 0%`, all `600px` is free space split in a `1 : 2` ratio (`1/3` = `200px`, `2/3` = `400px`)."
  },
  {
    id: "html-css-basic-mcq-094",
    number: 94,
    refQuestionId: "html-css-basic-103",
    topic: "Basic Flexbox",
    question: "Which pair of container properties centers a child both horizontally and vertically in a `row` Flexbox container?",
    options: [
      "`justify-content: center; align-items: center;`",
      "`justify-items: center; align-content: center;`",
      "`text-align: center; vertical-align: middle;`",
      "`flex-wrap: center; flex-align: center;`"
    ],
    correctIndex: 0,
    explanation: "`justify-content: center` centers along the main axis and `align-items: center` centers along the cross axis."
  },
  {
    id: "html-css-basic-mcq-095",
    number: 95,
    refQuestionId: "html-css-basic-104",
    topic: "Basic Flexbox",
    question: "Which media query pattern aligns with a mobile-first CSS architecture?",
    options: [
      "Desktop styles as base, overriding downward with `@media (max-width: 767px)`",
      "Small-screen styles as base, layering enhancements upward with `@media (min-width: 768px)`",
      "Using `@media print` for phones",
      "Wrapping all mobile styles inside `@media (min-width: 0px)`"
    ],
    correctIndex: 1,
    explanation: "Mobile-first writes un-wrapped base rules for small viewports and progressively adds complexity via `min-width` media queries."
  },
  {
    id: "html-css-basic-mcq-096",
    number: 96,
    refQuestionId: "html-css-basic-105",
    topic: "Basic Flexbox",
    question: "What effect does `pointer-events: none` have on an overlay `<div>`?",
    options: [
      "It removes the element from screen readers",
      "It disables keyboard `Tab` focus on child links",
      "Clicks and hover events pass right through the overlay to elements behind it",
      "It hides the mouse cursor everywhere on the page"
    ],
    correctIndex: 2,
    explanation: "`pointer-events: none` makes an element non-targetable by mouse/pointer clicks so events hit underlying elements."
  },
  {
    id: "html-css-basic-mcq-097",
    number: 97,
    refQuestionId: "html-css-basic-059",
    topic: "CSS Selectors & Cascade",
    question: "In `.card h3, p { color: navy; }`, which `<p>` elements get `color: navy`?",
    code: `.card h3, p { color: navy; }`,
    language: "css",
    options: [
      "Only `<p>` elements inside `.card`",
      "Only `<p>` elements immediately after `<h3>`",
      "No `<p>` elements because `.card` is missing before `p`",
      "ALL `<p>` elements anywhere on the page, because commas separate independent selectors"
    ],
    correctIndex: 3,
    explanation: "In a selector list, each comma-separated selector stands alone; `.card h3, p` targets `.card h3` and every `p` on the page."
  },
  {
    id: "html-css-basic-mcq-098",
    number: 98,
    refQuestionId: "html-css-basic-038",
    topic: "Forms & Inputs",
    question: "Why shouldn't you omit `<label>` and rely only on an input's `placeholder`?",
    options: [
      "Placeholders vanish once typing starts, often fail contrast checks, and aren't reliable accessible names",
      "Placeholders prevent HTML5 form submission",
      "Placeholders cannot be styled with CSS",
      "Placeholders submit as the input's default value if left blank"
    ],
    correctIndex: 0,
    explanation: "Placeholders disappear as soon as users type and do not substitute for a persistent visible `<label>`."
  },
  {
    id: "html-css-basic-mcq-099",
    number: 99,
    refQuestionId: "html-css-basic-047",
    topic: "Tables & Media",
    question: "In an HTML `<table>`, what does `<td colspan=\"3\">Total</td>` do?",
    options: [
      "Splits the cell into 3 vertical sub-columns",
      "Merges the cell horizontally across 3 columns",
      "Repeats the cell in 3 consecutive rows",
      "Adds 3px of cell spacing"
    ],
    correctIndex: 1,
    explanation: "`colspan=\"3\"` stretches a single table cell horizontally across three table columns (`rowspan` spans vertically across rows)."
  },
  {
    id: "html-css-basic-mcq-100",
    number: 100,
    refQuestionId: "html-css-basic-095",
    topic: "Colors, Units & Typography",
    question: "Which CSS property positions an icon image at the right center of a button background?",
    options: [
      "`background-align: right center;`",
      "`object-position: right center;`",
      "`background-position: right center;`",
      "`background-origin: right center;`"
    ],
    correctIndex: 2,
    explanation: "`background-position` controls the x/y placement of a CSS `background-image` (`object-position` is for `<img>`/`<video>`)."
  }
];
