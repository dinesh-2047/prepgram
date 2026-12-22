export const QUESTIONS = [
  {
    id: "backend-basic-001",
    number: 1,
    topic: "HTTP & REST APIs",
    question: "What are the main parts of an HTTP request and an HTTP response?",
    answer: "An HTTP request consists of a request line (HTTP method, request target/path, and protocol version), headers (metadata like `Host`, `Content-Type`, and `Authorization`), an optional blank line, and an optional message body. An HTTP response consists of a status line (protocol version, numeric status code, and reason phrase), response headers (like `Content-Type`, `Cache-Control`, and `Set-Cookie`), and an optional response body.",
    code: `POST /api/v1/orders HTTP/1.1
Host: api.example.com
Content-Type: application/json
Authorization: Bearer eyJhbGciOi...

{"itemId": 42, "quantity": 2}`,
    language: "bash",
    keyTakeaway: "Every HTTP message has a start line, key-value headers, and an optional body separated by a blank line."
  },
  {
    id: "backend-basic-002",
    number: 2,
    topic: "HTTP & REST APIs",
    question: "What is the difference between safe and idempotent HTTP methods?",
    answer: "A safe HTTP method does not modify server state (read-only), such as `GET`, `HEAD`, and `OPTIONS`. An idempotent HTTP method produces the same server state whether executed once or multiple times in a row—`GET`, `HEAD`, `OPTIONS`, `PUT`, and `DELETE` are idempotent, whereas `POST` and `PATCH` (generally) are not. Note that safe methods are always idempotent, while idempotent methods are not necessarily safe (`PUT` and `DELETE` mutate state).",
    keyTakeaway: "Safe means read-only; idempotent means repeating the exact request yields the same final server state."
  },
  {
    id: "backend-basic-003",
    number: 3,
    topic: "HTTP & REST APIs",
    question: "How do `PUT` and `PATCH` differ when updating a resource?",
    answer: "`PUT` replaces the entire target resource with the representation sent in the request body—omitted optional fields are typically reset or cleared, and `PUT` is idempotent. `PATCH` applies a partial modification to an existing resource, updating only the fields provided in the payload. Because `PATCH` can express relative operations (like incrementing a counter), `PATCH` is not guaranteed to be idempotent unless designed that way.",
    code: `// PUT replaces the entire user profile
await fetch("/api/users/7", {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Ada", role: "admin", bio: "" })
});

// PATCH updates only the specified field(s)
await fetch("/api/users/7", {
  method: "PATCH",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ role: "editor" })
});`,
    language: "javascript",
    keyTakeaway: "Use `PUT` for full, idempotent resource replacement and `PATCH` for partial updates."
  },
  {
    id: "backend-basic-004",
    number: 4,
    topic: "HTTP & REST APIs",
    question: "Why is `POST` not considered idempotent by default, and what happens if a client retries a `POST` request?",
    answer: "`POST` typically submits data to create a new subordinate resource or trigger a non-repeatable action (like charging a card). Retrying an identical `POST` after a network timeout can create duplicate records or double charges because the server treats each request as a new operation. To safely retry `POST` calls, APIs use client-generated idempotency keys.",
    keyTakeaway: "Retrying `POST` without an idempotency mechanism risks duplicate creations or side effects."
  },
  {
    id: "backend-basic-005",
    number: 5,
    topic: "HTTP & REST APIs",
    question: "What are the HTTP `HEAD` and `OPTIONS` methods used for?",
    answer: "`HEAD` behaves identically to `GET` except the server must return only headers and no response body—useful for checking resource existence, `Content-Length`, or `Last-Modified` before downloading. `OPTIONS` queries the communication options supported for a target resource or server, most commonly used by browsers for CORS preflight requests.",
    code: `curl -I https://api.example.com/reports/annual.pdf
# Sends HEAD request to inspect Content-Length and ETag without downloading the PDF`,
    language: "bash",
    keyTakeaway: "`HEAD` fetches metadata without the payload; `OPTIONS` discovers allowed methods and CORS policies."
  },
  {
    id: "backend-basic-006",
    number: 6,
    topic: "HTTP & REST APIs",
    question: "What does statelessness mean in REST architecture, and why does it matter for scaling?",
    answer: "Statelessness means every client request must contain all information the server needs to understand and process it, without relying on stored session context from earlier requests on that specific server process. Because any server instance can handle any request independently, you can horizontally scale behind a load balancer without sticky sessions and recover seamlessly if an instance restarts.",
    keyTakeaway: "Stateless requests carry full context (like auth tokens), enabling trivial horizontal scaling behind load balancers."
  },
  {
    id: "backend-basic-007",
    number: 7,
    topic: "HTTP & REST APIs",
    question: "When should you use path parameters vs query parameters vs the request body?",
    answer: "Use path parameters to identify a specific resource or hierarchy (e.g., `/users/42/orders`). Use query parameters for optional filtering, sorting, searching, and pagination on a collection (e.g., `/orders?status=paid&limit=20`). Use the request body for creating or updating resource representations (`POST`, `PUT`, `PATCH`), keeping sensitive data out of URLs and server access logs.",
    code: `// Path param: resource ID | Query params: filter & pagination
app.get("/api/users/:userId/orders", (req, res) => {
  const { userId } = req.params;
  const { status = "all", limit = "20" } = req.query;
  res.json({ userId, status, limit: Number(limit) });
});`,
    language: "javascript",
    keyTakeaway: "Path parameters identify resources, query parameters refine or paginate collections, and bodies carry payload state."
  },
  {
    id: "backend-basic-008",
    number: 8,
    topic: "HTTP & REST APIs",
    question: "What are the best practices for naming RESTful endpoints?",
    answer: "Use plural nouns for resource collections (`/users`, `/invoices`) rather than verbs (`/getUsers`, `/createInvoice`), letting HTTP methods express the action. Use lowercase kebab-case for multi-word paths (`/payment-methods`), nest sub-resources shallowly (`/users/12/addresses`), and avoid trailing slashes or file extensions in API paths.",
    keyTakeaway: "Model REST URLs around plural noun resources and let HTTP verbs (`GET`, `POST`, `PUT`, `DELETE`) express the operation."
  },
  {
    id: "backend-basic-009",
    number: 9,
    topic: "HTTP & REST APIs",
    question: "What is the difference between a URI, a URL, and a URN?",
    answer: "A URI (Uniform Resource Identifier) is the overarching standard for identifying any resource. A URL (Uniform Resource Locator) is a URI that specifies both the resource's identity and how to locate/access it (including scheme and host, like `https://api.example.com/users`). A URN (Uniform Resource Name) identifies a resource by name within a namespace without specifying its network location (like `urn:isbn:0451450523`).",
    keyTakeaway: "All URLs and URNs are URIs: URLs tell you where and how to fetch a resource, while URNs only name it."
  },
  {
    id: "backend-basic-010",
    number: 10,
    topic: "HTTP & REST APIs",
    question: "Why should `GET` requests never have side effects or rely on a request body?",
    answer: "`GET` is defined as safe and cacheable by HTTP proxies, CDNs, and browsers, which may prefetch, cache, or automatically retry `GET` requests. Putting state-changing actions in `GET` (like `/orders/delete?id=5`) can cause accidental data loss from link crawlers or prefetchers. Additionally, many HTTP clients, proxies, and CDNs strip or reject `GET` request bodies.",
    keyTakeaway: "Keep `GET` strictly read-only and pass parameters in the URL path or query string, never in a body."
  },
  {
    id: "backend-basic-011",
    number: 11,
    topic: "HTTP & REST APIs",
    question: "What is HTTP Keep-Alive (persistent connections) and why does it improve backend performance?",
    answer: "HTTP Keep-Alive allows a client and server to reuse the same underlying TCP (and TLS) connection for multiple sequential HTTP requests and responses instead of opening and closing a new connection per request. Reusing connections eliminates repeated TCP three-way handshakes and TLS negotiation overhead, reducing latency and avoiding ephemeral port exhaustion.",
    keyTakeaway: "Persistent HTTP connections amortize TCP/TLS handshake costs across many requests."
  },
  {
    id: "backend-basic-012",
    number: 12,
    topic: "HTTP & REST APIs",
    question: "What are the key differences between HTTP/1.1 and HTTP/2 for backend APIs?",
    answer: "HTTP/1.1 processes requests sequentially per TCP connection (causing head-of-line blocking at the HTTP layer and requiring multiple parallel connections) and uses plain-text headers. HTTP/2 introduces binary framing, multiplexing many concurrent streams over a single TCP connection, HPACK header compression, and stream prioritization, significantly reducing connection overhead and latency for APIs and microservices.",
    keyTakeaway: "HTTP/2 multiplexes concurrent requests over a single TCP connection with binary framing and header compression."
  },
  {
    id: "backend-basic-013",
    number: 13,
    topic: "HTTP & REST APIs",
    question: "What is a CORS preflight request and when does a browser send it?",
    answer: "A CORS preflight is an automatic `OPTIONS` request sent by a browser before certain cross-origin requests to verify the server permits the actual method and headers. Browsers trigger a preflight whenever a request is not a 'simple request'—for example, when using `PUT`/`DELETE`, sending `Content-Type: application/json`, or attaching custom headers like `Authorization`.",
    code: `// Express CORS headers handling preflight
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "https://app.example.com");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});`,
    language: "javascript",
    keyTakeaway: "Non-simple cross-origin browser requests trigger an `OPTIONS` preflight check before the real request is sent."
  },
  {
    id: "backend-basic-014",
    number: 14,
    topic: "HTTP & REST APIs",
    question: "Is CORS enforced by the backend server or the browser, and does CORS protect an API from `curl` or Postman?",
    answer: "CORS is enforced exclusively by web browsers to uphold the Same-Origin Policy. The backend merely sends `Access-Control-Allow-*` response headers declaring which origins are allowed. Non-browser clients like `curl`, Postman, or server-side scripts ignore CORS headers completely—so CORS is never a substitute for authentication or authorization.",
    keyTakeaway: "CORS is a browser-enforced policy; server-side authentication is still mandatory because non-browser clients ignore CORS."
  },
  {
    id: "backend-basic-015",
    number: 15,
    topic: "HTTP & REST APIs",
    question: "How does `DELETE` behave with respect to idempotency, and should repeating a `DELETE` return `204` or `404`?",
    answer: "`DELETE` is idempotent because the resulting server state—the resource no longer exists—is identical whether the request runs once or ten times. Depending on API conventions, a repeated `DELETE` can return `404 Not Found` (indicating it no longer exists) or `204 No Content` (idempotent success); both are valid, provided the state change does not happen twice and clients know what to expect.",
    keyTakeaway: "`DELETE` is idempotent in server state; returning `404` or `204` on repeat calls is a documented API convention choice."
  },
  {
    id: "backend-basic-016",
    number: 16,
    topic: "HTTP & REST APIs",
    question: "What are the six architectural constraints of REST?",
    answer: "Roy Fielding defined six constraints for REST: (1) Client-Server separation, (2) Statelessness, (3) Cacheability (responses declare if they can be cached), (4) Uniform Interface (resource identification, manipulation via representations, self-descriptive messages, HATEOAS), (5) Layered System (proxies/gateways invisible to clients), and (6) Code-on-Demand (optional executable scripts).",
    keyTakeaway: "REST is defined by uniform interfaces, statelessness, cacheability, layered architecture, and client-server separation."
  },
  {
    id: "backend-basic-017",
    number: 17,
    topic: "HTTP & REST APIs",
    question: "How should non-CRUD actions (like `approve`, `cancel`, or `send-reset-email`) be modeled in a REST API?",
    answer: "Where possible, model state transitions as `PATCH` updates to a resource status (e.g., `PATCH /orders/42` with `{\"status\": \"cancelled\"}`) or as creating a sub-resource (`POST /orders/42/cancellations`). When an action does not map cleanly to a resource state (like triggering a password reset email), a clear controller-style `POST` endpoint such as `POST /auth/password-resets` is idiomatic and practical.",
    keyTakeaway: "Prefer state patches or action sub-resources for workflows, and use `POST` controller endpoints for side-effect actions."
  },
  {
    id: "backend-basic-018",
    number: 18,
    topic: "HTTP & REST APIs",
    question: "What is the purpose of the `Host` header in HTTP/1.1?",
    answer: "The `Host` header specifies the domain name (and optional port) of the server being requested and is mandatory in all HTTP/1.1 requests. It enables virtual hosting, allowing a single IP address and load balancer to route traffic to many different domains and backend services based on the requested hostname.",
    keyTakeaway: "`Host` is required in HTTP/1.1 so one server or proxy IP can host and route multiple domains."
  },
  {
    id: "backend-basic-019",
    number: 19,
    topic: "HTTP Status Codes & Headers",
    question: "When should an API return `200 OK`, `201 Created`, or `204 No Content`?",
    answer: "Return `200 OK` when a request succeeds and includes a response body (such as `GET` results or an updated entity). Return `201 Created` when a `POST` (or `PUT`) creates a new resource, ideally paired with a `Location` header pointing to the new URI and the created resource in the body. Return `204 No Content` when an operation succeeds (like `DELETE` or a status `PATCH`) and deliberately sends an empty body.",
    code: `app.post("/api/articles", async (req, res) => {
  const article = await createArticle(req.body);
  res
    .status(201)
    .location(\`/api/articles/\${article.id}\`)
    .json(article);
});`,
    language: "javascript",
    keyTakeaway: "Use `200` for standard success with a body, `201` with `Location` for newly created resources, and `204` for empty-body success."
  },
  {
    id: "backend-basic-020",
    number: 20,
    topic: "HTTP Status Codes & Headers",
    question: "What is the difference between `301`, `302`, `307`, and `308` redirect status codes?",
    answer: "`301` (Moved Permanently) and `302` (Found / temporary) historically allow browsers to rewrite a `POST` request into a `GET` upon redirect. `308` (Permanent Redirect) and `307` (Temporary Redirect) strictly preserve the original HTTP method and request body when redirecting, making `307`/`308` essential when redirecting `POST`, `PUT`, or `DELETE` API endpoints.",
    keyTakeaway: "`307` and `308` guarantee the original HTTP method and body are preserved across redirects, unlike `302` and `301`."
  },
  {
    id: "backend-basic-021",
    number: 21,
    topic: "HTTP Status Codes & Headers",
    question: "When should an API return `400 Bad Request` vs `422 Unprocessable Content`?",
    answer: "`400 Bad Request` indicates the request is syntactically malformed or cannot be parsed by the server (e.g., invalid JSON syntax, missing required headers, or unreadable query parameters). `422 Unprocessable Content` (formerly Unprocessable Entity) means the JSON syntax is valid, but semantic validation failed (e.g., an invalid email format, negative price, or violated business rule).",
    code: `// 400: Malformed JSON body caught by body parser
// 422: Valid JSON, invalid business/field values
if (!req.body.email.includes("@")) {
  return res.status(422).json({
    error: "ValidationError",
    details: [{ field: "email", message: "Must be a valid email address" }]
  });
}`,
    language: "javascript",
    keyTakeaway: "Use `400` for malformed syntax/framing and `422` when the payload parses cleanly but fails validation rules."
  },
  {
    id: "backend-basic-022",
    number: 22,
    topic: "HTTP Status Codes & Headers",
    question: "What is the exact difference between `401 Unauthorized` and `403 Forbidden`?",
    answer: "`401 Unauthorized` actually means *unauthenticated*: the client did not provide valid credentials (missing, expired, or invalid token/cookie) and can authenticate to retry. `403 Forbidden` means the server authenticated who the client is, but that identity lacks permission to access the requested resource or perform the action.",
    keyTakeaway: "`401` means 'who are you?' (unauthenticated); `403` means 'I know who you are, and you lack permission.'"
  },
  {
    id: "backend-basic-023",
    number: 23,
    topic: "HTTP Status Codes & Headers",
    question: "How do `404 Not Found` and `410 Gone` differ, and when is `404` intentionally returned instead of `403`?",
    answer: "`404 Not Found` indicates the resource does not currently exist (or its existence is hidden), whereas `410 Gone` explicitly tells clients the resource existed previously and was permanently removed (useful for deprecated API versions or deleted public links). APIs also often return `404` instead of `403` for private resources belonging to another user to prevent resource-ID enumeration.",
    keyTakeaway: "`410` signals permanent intentional removal; returning `404` instead of `403` hides whether a private ID exists."
  },
  {
    id: "backend-basic-024",
    number: 24,
    topic: "HTTP Status Codes & Headers",
    question: "When should you return `405 Method Not Allowed` vs `415 Unsupported Media Type`?",
    answer: "Return `405 Method Not Allowed` when the route exists, but the client used an unsupported HTTP verb (for example, sending `DELETE /api/health` when only `GET` is supported), accompanied by an `Allow` header listing valid methods. Return `415 Unsupported Media Type` when the endpoint does not accept the payload format specified in `Content-Type` (e.g., sending `text/plain` or `application/xml` to a JSON-only endpoint).",
    code: `// Reject unsupported HTTP verb with Allow header
app.all("/api/health", (req, res, next) => {
  if (req.method !== "GET") {
    return res.status(405).set("Allow", "GET").json({ error: "Method Not Allowed" });
  }
  next();
});`,
    language: "javascript",
    keyTakeaway: "`405` rejects an unsupported HTTP method for an existing path; `415` rejects an unsupported request `Content-Type`."
  },
  {
    id: "backend-basic-025",
    number: 25,
    topic: "HTTP Status Codes & Headers",
    question: "When is `409 Conflict` appropriate in a backend API?",
    answer: "`409 Conflict` indicates the request could not be completed due to a conflict with the current state of the target resource. Common examples include registering an email address that already exists, trying to ship an order that has already been cancelled, or failing an optimistic concurrency check (`ETag` / `If-Match` version mismatch).",
    keyTakeaway: "Use `409 Conflict` for duplicate unique constraints, invalid state transitions, and optimistic locking collisions."
  },
  {
    id: "backend-basic-026",
    number: 26,
    topic: "HTTP Status Codes & Headers",
    question: "What does `429 Too Many Requests` signify, and which header should accompany it?",
    answer: "`429 Too Many Requests` tells the client it has exceeded the server's rate limit within a given window. Best practice is to include a `Retry-After` header (specifying seconds to wait or an HTTP date) along with `RateLimit-*` headers so well-behaved clients can back off automatically instead of hammering the server.",
    code: `res.setHeader("Retry-After", "30");
res.status(429).json({
  error: "RateLimitExceeded",
  message: "Too many requests. Retry after 30 seconds."
});`,
    language: "javascript",
    keyTakeaway: "Pair `429` responses with `Retry-After` so clients know exactly when to retry."
  },
  {
    id: "backend-basic-027",
    number: 27,
    topic: "HTTP Status Codes & Headers",
    question: "How do `500`, `502`, `503`, and `504` server errors differ?",
    answer: "`500 Internal Server Error` is a generic unhandled server failure inside the application. `502 Bad Gateway` means a reverse proxy or gateway received an invalid/corrupted response (or crashed connection) from an upstream service. `503 Service Unavailable` means the server is temporarily overloaded or down for maintenance. `504 Gateway Timeout` means an upstream service failed to respond before the proxy's timeout elapsed.",
    keyTakeaway: "`500` is an app crash/bug, `502` is a bad upstream response, `503` is overload/maintenance, and `504` is an upstream timeout."
  },
  {
    id: "backend-basic-028",
    number: 28,
    topic: "HTTP Status Codes & Headers",
    question: "How does HTTP content negotiation work using `Content-Type` and `Accept` headers?",
    answer: "The `Content-Type` header describes the media type of the body actually being sent (in a request or response), such as `application/json; charset=utf-8`. The `Accept` request header tells the server which media types the client prefers in the response (e.g., `Accept: application/json, text/csv;q=0.8`). If the server cannot produce any acceptable format, it returns `406 Not Acceptable`.",
    code: `app.get("/api/report", (req, res) => {
  if (req.accepts("text/csv")) {
    res.type("text/csv").send("id,total\\n1,99\\n");
  } else if (req.accepts("application/json")) {
    res.json([{ id: 1, total: 99 }]);
  } else {
    res.status(406).send("Not Acceptable");
  }
});`,
    language: "javascript",
    keyTakeaway: "`Content-Type` labels the body format being transmitted; `Accept` requests the preferred response format."
  },
  {
    id: "backend-basic-029",
    number: 29,
    topic: "HTTP Status Codes & Headers",
    question: "What is an `ETag` and how does conditional `GET` (`If-None-Match`) save bandwidth?",
    answer: "An `ETag` (Entity Tag) is a response header containing an opaque version identifier (often a content hash or version number) for a resource representation. On subsequent requests, the client sends `If-None-Match: <etag>`. If the resource hasn't changed, the server replies with `304 Not Modified` and an empty body, saving bandwidth and serialization time.",
    code: `app.get("/api/config", (req, res) => {
  const etag = '"v14-9f8a2c"';
  if (req.headers["if-none-match"] === etag) {
    return res.status(304).end();
  }
  res.setHeader("ETag", etag);
  res.json({ featureFlags: { darkMode: true } });
});`,
    language: "javascript",
    keyTakeaway: "`ETag` + `If-None-Match` enables `304 Not Modified` responses that skip re-transmitting unchanged payloads."
  },
  {
    id: "backend-basic-030",
    number: 30,
    topic: "HTTP Status Codes & Headers",
    question: "What do `Cache-Control: no-store`, `no-cache`, and `max-age` mean?",
    answer: "`no-store` forbids browsers and proxies from storing any copy of the response on disk or memory—required for sensitive data like banking pages or tokens. `no-cache` allows storing a cached copy, but forces revalidation with the origin server (`If-None-Match`/`If-Modified-Since`) before using it. `max-age=3600` allows clients and shared caches to reuse the response for 3,600 seconds without contacting the origin.",
    code: `// Sensitive auth responses: never cache anywhere
res.setHeader("Cache-Control", "no-store");

// Public catalog data: cache at CDN/browser for 5 minutes
res.setHeader("Cache-Control", "public, max-age=300");`,
    language: "javascript",
    keyTakeaway: "`no-store` disables caching completely, `no-cache` requires revalidation, and `max-age` sets freshness lifetime in seconds."
  },
  {
    id: "backend-basic-031",
    number: 31,
    topic: "HTTP Status Codes & Headers",
    question: "What is the `Authorization` header format for Bearer tokens vs Basic auth?",
    answer: "The standard HTTP `Authorization` header carries `<scheme> <credentials>`. For Bearer tokens (like JWTs or OAuth access tokens), it uses `Authorization: Bearer <token>`. For HTTP Basic authentication, it uses `Authorization: Basic <base64(username:password)>`—note that Base64 is encoding, not encryption, so Basic auth must only be sent over HTTPS.",
    code: `const auth = req.headers.authorization || "";
const [scheme, token] = auth.split(" ");
if (scheme !== "Bearer" || !token) {
  return res.status(401).json({ error: "Missing Bearer token" });
}`,
    language: "javascript",
    keyTakeaway: "Use `Authorization: Bearer <token>` for token auth; Basic auth merely Base64-encodes credentials and requires TLS."
  },
  {
    id: "backend-basic-032",
    number: 32,
    topic: "HTTP Status Codes & Headers",
    question: "Why is `202 Accepted` useful in backend APIs?",
    answer: "`202 Accepted` signals that the request was received and validated, but processing will happen asynchronously (for example, generating a large PDF export, transcoding video, or running a batch job). Typically, the response includes a job ID or status polling URL so the client can check progress without holding an HTTP connection open for minutes.",
    code: `app.post("/api/exports", async (req, res) => {
  const job = await enqueueExportJob(req.body);
  res.status(202).json({
    jobId: job.id,
    statusUrl: \`/api/jobs/\${job.id}\`
  });
});`,
    language: "javascript",
    keyTakeaway: "Return `202 Accepted` with a status URL when work is queued asynchronously rather than completed inline."
  },
  {
    id: "backend-basic-033",
    number: 33,
    topic: "HTTP Status Codes & Headers",
    question: "What is the purpose of correlation / request ID headers like `X-Request-Id`?",
    answer: "A request ID (or correlation ID) is a unique identifier attached at the API gateway or incoming middleware and echoed in the response headers and every log line for that request. When a user reports an error or a call spans multiple backend services, engineers can filter logs by that single ID to trace the exact request lifecycle.",
    code: `import crypto from "node:crypto";

app.use((req, res, next) => {
  req.id = req.headers["x-request-id"] || crypto.randomUUID();
  res.setHeader("X-Request-Id", req.id);
  next();
});`,
    language: "javascript",
    keyTakeaway: "Propagating a unique request ID across logs and response headers makes debugging production failures fast."
  },
  {
    id: "backend-basic-034",
    number: 34,
    topic: "JSON & Serialization",
    question: "Which data types are valid in JSON, and what common JavaScript values are NOT valid JSON?",
    answer: "JSON supports six types: strings (double-quoted), numbers (finite decimal numbers—no `NaN` or `Infinity`), booleans (`true`/`false`), `null`, objects, and arrays. JavaScript values like `undefined`, functions, `Symbol`, `BigInt`, `NaN`, `Infinity`, trailing commas, and comments are invalid in JSON. `JSON.stringify` omits `undefined`/function properties and throws on `BigInt` or circular references.",
    code: `const payload = {
  id: 1,
  note: undefined,    // dropped by JSON.stringify
  total: NaN,         // serialized as null
  createdAt: new Date("2026-01-01T00:00:00Z") // serialized via toISOString()
};
console.log(JSON.stringify(payload));
// {"id":1,"total":null,"createdAt":"2026-01-01T00:00:00.000Z"}`,
    language: "javascript",
    keyTakeaway: "JSON supports only strings, finite numbers, booleans, null, arrays, and objects; `undefined`, `BigInt`, and comments are invalid."
  },
  {
    id: "backend-basic-035",
    number: 35,
    topic: "JSON & Serialization",
    question: "Why should 64-bit database IDs or monetary amounts avoid plain JSON numbers in JavaScript clients?",
    answer: "JavaScript represents all standard numbers as IEEE-754 double-precision floats, whose safe integer limit is `Number.MAX_SAFE_INTEGER` (`2^53 - 1`, or `9,007,199,254,740,991`). Larger 64-bit integers (like Snowflake IDs) silently lose precision when parsed by `JSON.parse()`, and floating-point decimals like `0.1 + 0.2` cause rounding bugs in currency. Use strings for large IDs and integer minor units (e.g., cents) or decimal strings for money.",
    code: `{
  "orderId": "7391826450192837465",
  "amountCents": 1999,
  "currency": "USD"
}`,
    language: "json",
    keyTakeaway: "Serialize 64-bit IDs as strings and represent money as integer minor units (cents) or decimal strings."
  },
  {
    id: "backend-basic-036",
    number: 36,
    topic: "JSON & Serialization",
    question: "How do `application/json`, `application/x-www-form-urlencoded`, and `multipart/form-data` differ?",
    answer: "`application/json` sends structured nested objects and typed primitives as UTF-8 JSON text—ideal for modern APIs. `application/x-www-form-urlencoded` encodes flat key-value pairs as URL-escaped strings (`name=Ada&role=admin`), suitable for simple HTML forms. `multipart/form-data` splits the body into boundary-delimited parts, enabling efficient streaming of binary file uploads alongside metadata fields.",
    keyTakeaway: "Use `application/json` for API payloads, `x-www-form-urlencoded` for simple forms, and `multipart/form-data` for file uploads."
  },
  {
    id: "backend-basic-037",
    number: 37,
    topic: "JSON & Serialization",
    question: "Why should backend APIs enforce request body size limits?",
    answer: "Without a body size limit, an attacker or buggy client can send a multi-gigabyte JSON payload that exhausts server RAM during parsing and triggers an out-of-memory (OOM) crash (a Denial of Service vector). Setting a strict limit (such as `100kb` for standard JSON endpoints) and returning `413 Payload Too Large` protects memory and event-loop responsiveness.",
    code: `import express from "express";
const app = express();

// Reject JSON payloads larger than 100 KB with 413
app.use(express.json({ limit: "100kb" }));`,
    language: "javascript",
    keyTakeaway: "Cap JSON body size (e.g., `100kb`) to prevent memory exhaustion and parsing DoS attacks."
  },
  {
    id: "backend-basic-038",
    number: 38,
    topic: "JSON & Serialization",
    question: "How should dates and timestamps be formatted in JSON APIs?",
    answer: "Store and transmit timestamps in UTC using ISO 8601 format with an explicit timezone suffix (`2026-05-14T09:30:00Z`), or as Unix epoch milliseconds when compact integers are needed. Always convert to local timezones only at the presentation layer, avoiding ambiguous formats like `05/04/2026` or local strings without offsets.",
    code: `{
  "eventId": "evt_104",
  "occurredAt": "2026-05-14T09:30:00Z"
}`,
    language: "json",
    keyTakeaway: "Standardize backend timestamps on UTC ISO 8601 strings (`...Z`) and localize only in the UI."
  },
  {
    id: "backend-basic-039",
    number: 39,
    topic: "JSON & Serialization",
    question: "What happens when `JSON.parse()` receives untrusted input without error handling in Node.js?",
    answer: "`JSON.parse()` throws a synchronous `SyntaxError` if the string is invalid JSON. If called inside a route handler without a `try/catch` or framework error middleware, it can return a raw `500` stack trace or crash the process if unhandled. Always wrap manual `JSON.parse` calls in `try/catch` and return `400 Bad Request` on invalid client input.",
    code: `function safeJsonParse(raw) {
  try {
    return { ok: true, value: JSON.parse(raw) };
  } catch {
    return { ok: false, error: "Invalid JSON syntax" };
  }
}`,
    language: "javascript",
    keyTakeaway: "Always guard `JSON.parse()` with `try/catch` on untrusted input and return `400` on syntax errors."
  },
  {
    id: "backend-basic-040",
    number: 40,
    topic: "JSON & Serialization",
    question: "Why does HTTP response compression (`gzip` or `br`) matter, and how is it negotiated?",
    answer: "JSON and text payloads are highly compressible, often shrinking by 70–85% with `gzip` or Brotli (`br`). The client advertises supported algorithms via `Accept-Encoding: gzip, br`, and the server or reverse proxy compresses the response body and sets `Content-Encoding: br` (or `gzip`) plus `Vary: Accept-Encoding` so caches store compressed and uncompressed variants separately.",
    keyTakeaway: "Enable `gzip`/`br` compression via `Accept-Encoding` negotiation to cut JSON bandwidth and latency."
  },
  {
    id: "backend-basic-041",
    number: 41,
    topic: "JSON & Serialization",
    question: "In a `PATCH` endpoint, what is the difference between a field being `null` vs being omitted (`undefined`)?",
    answer: "In partial updates, omitting a key (`{}`) means 'leave the existing stored value untouched,' whereas explicitly sending `null` (`{\"nickname\": null}`) means 'clear/remove this field's value.' Backend code should check `Object.hasOwn(body, \"nickname\")` (or use schemas distinguishing `optional` vs `nullable`) rather than truthy checks that accidentally skip `null`, `0`, or `false`.",
    code: `const updates = {};
if (Object.hasOwn(req.body, "bio")) {
  // Applies both string values AND explicit null to clear bio
  updates.bio = req.body.bio;
}`,
    language: "javascript",
    keyTakeaway: "In `PATCH`, omitted means 'keep current value' while `null` means 'clear value'—check key presence, not truthiness."
  },
  {
    id: "backend-basic-042",
    number: 42,
    topic: "JSON & Serialization",
    question: "Why is Base64 encoding used for binary data in JSON, and what is its size penalty?",
    answer: "JSON is a UTF-8 text format and cannot directly embed raw arbitrary bytes. Base64 converts binary bytes into a safe 64-character ASCII subset so small binary blobs (like cryptographic signatures, small thumbnails, or encrypted payloads) can live inside JSON fields. However, Base64 inflates payload size by ~33% (4 output chars per 3 input bytes), so large files should use multipart uploads or pre-signed object-storage URLs.",
    keyTakeaway: "Base64 makes binary bytes JSON-safe at a ~33% size overhead; use object storage or multipart for large files."
  },
  {
    id: "backend-basic-043",
    number: 43,
    topic: "JSON & Serialization",
    question: "What is NDJSON (Newline-Delimited JSON) and when is it better than a single JSON array?",
    answer: "NDJSON writes one complete JSON object per line separated by `\\n`. Unlike a giant JSON array (`[{...}, {...}]`), which often forces clients and servers to buffer or parse the whole document at once, NDJSON can be streamed, processed, and logged line-by-line with constant memory—making it ideal for structured logs, bulk exports, and streaming AI/event responses.",
    code: `{"id":1,"status":"ok"}
{"id":2,"status":"ok"}
{"id":3,"status":"failed"}`,
    language: "json",
    keyTakeaway: "NDJSON allows streaming and parsing large record sets one line at a time with minimal memory."
  },
  {
    id: "backend-basic-044",
    number: 44,
    topic: "JSON & Serialization",
    question: "Should JSON APIs return a top-level array or wrap lists in an envelope object?",
    answer: "Wrapping collection responses in a top-level object like `{ \"data\": [...], \"pagination\": { ... } }` is generally preferred over a bare top-level array `[...]`. An envelope object lets you add metadata (`total`, `nextCursor`, `meta`) later without breaking existing clients, and avoids legacy JSON array hijacking issues.",
    code: `{
  "data": [
    { "id": "usr_1", "name": "Ada" },
    { "id": "usr_2", "name": "Linus" }
  ],
  "pagination": {
    "nextCursor": "usr_2",
    "hasMore": true
  }
}`,
    language: "json",
    keyTakeaway: "Wrap list responses in a `{ data, pagination }` object so you can evolve metadata without breaking clients."
  },
  {
    id: "backend-basic-045",
    number: 45,
    topic: "JSON & Serialization",
    question: "What is URL encoding (percent-encoding), and why do query strings break without it?",
    answer: "URL encoding replaces reserved or unsafe characters (like spaces, `&`, `=`, `?`, `#`, and non-ASCII characters) with `%` followed by two hexadecimal digits (e.g., space becomes `%20` or `+` in form queries). Without encoding, a query value containing `&` or `#` would prematurely split parameters or truncate the query string at the fragment.",
    code: `const q = "node.js & express";
const url = \`/api/search?q=\${encodeURIComponent(q)}\`;
// "/api/search?q=node.js%20%26%20express"`,
    language: "javascript",
    keyTakeaway: "Always encode dynamic query parameter values with `encodeURIComponent` (or `URLSearchParams`) to avoid delimiter collisions."
  },
  {
    id: "backend-basic-046",
    number: 46,
    topic: "Databases & SQL Basics",
    question: "What are the core differences between SQL (relational) and NoSQL (non-relational) databases?",
    answer: "SQL databases (PostgreSQL, MySQL) store data in structured tables with predefined schemas, enforce relationships via foreign keys, support complex `JOIN` queries, and provide strong ACID transactions. NoSQL databases (MongoDB, DynamoDB, Redis) use flexible schemas—document, key-value, wide-column, or graph models—optimized for horizontal scaling, denormalized access patterns, and high write throughput.",
    keyTakeaway: "Choose SQL for structured relational data and ACID integrity; choose NoSQL for flexible schemas and specific high-scale access patterns."
  },
  {
    id: "backend-basic-047",
    number: 47,
    topic: "Databases & SQL Basics",
    question: "What is a Primary Key, and how do auto-increment integers compare to UUIDs?",
    answer: "A primary key uniquely identifies each row in a table (`UNIQUE` + `NOT NULL`). Auto-increment integers (`1, 2, 3`) are compact (4–8 bytes), fast for B-tree inserts, and human-readable, but expose record counts/IDs and collide across distributed shards. UUIDv4/UUIDv7 can be generated safely on clients or multiple nodes without coordination, though random UUIDv4 causes B-tree index fragmentation (solved by time-ordered UUIDv7).",
    keyTakeaway: "Auto-increment IDs are small and sequential; UUIDv7 gives distributed uniqueness without random B-tree fragmentation."
  },
  {
    id: "backend-basic-048",
    number: 48,
    topic: "Databases & SQL Basics",
    question: "What is a Foreign Key, and what do `ON DELETE CASCADE`, `RESTRICT`, and `SET NULL` do?",
    answer: "A foreign key is a column (or set of columns) referencing a primary/unique key in another table to enforce referential integrity—preventing orphan child rows. When the parent row is deleted: `RESTRICT` (default in most DBs) blocks the delete if children exist; `CASCADE` automatically deletes all referencing child rows; `SET NULL` clears the child's foreign key column to `NULL`.",
    code: `-- Conceptual PostgreSQL constraint behavior
CREATE TABLE orders (
  id BIGINT PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT
);`,
    language: "bash",
    keyTakeaway: "Foreign keys guarantee referential integrity; pick `RESTRICT`, `CASCADE`, or `SET NULL` carefully to prevent unintended data loss."
  },
  {
    id: "backend-basic-049",
    number: 49,
    topic: "Databases & SQL Basics",
    question: "How do you model a Many-to-Many relationship in a relational database?",
    answer: "Relational databases cannot directly store a list of foreign keys cleanly in a column, so a many-to-many relationship (like `students` and `courses`, or `users` and `roles`) is modeled using a third junction (bridge/join) table. The junction table holds foreign keys to both tables, usually with a composite primary key `(user_id, role_id)` to prevent duplicate links and store edge attributes like `assigned_at`.",
    keyTakeaway: "Model many-to-many relationships with a junction table containing foreign keys to both parent tables."
  },
  {
    id: "backend-basic-050",
    number: 50,
    topic: "Databases & SQL Basics",
    question: "What is database normalization (1NF, 2NF, 3NF) and when might you denormalize?",
    answer: "Normalization organizes tables to eliminate redundant data and update anomalies: 1NF requires atomic column values (no repeating groups/arrays); 2NF removes partial dependencies on a composite key; 3NF removes transitive dependencies between non-key columns. You intentionally denormalize (duplicate read fields like storing `order_item_price` or cached counts) to avoid expensive joins on hot read paths or preserve historical snapshots.",
    keyTakeaway: "Normalize to prevent update anomalies and duplication; denormalize selectively for read speed or historical snapshots."
  },
  {
    id: "backend-basic-051",
    number: 51,
    topic: "Databases & SQL Basics",
    question: "What is the difference between `INNER JOIN` and `LEFT JOIN` in SQL?",
    answer: "`INNER JOIN` returns only rows that have matching values in both tables. `LEFT JOIN` (or `LEFT OUTER JOIN`) returns every row from the left table, along with matching rows from the right table—filling right-table columns with `NULL` whenever no match exists (useful for queries like 'find all users and their order count, including users with zero orders').",
    keyTakeaway: "`INNER JOIN` drops unmatched rows; `LEFT JOIN` keeps all left-table rows with `NULL` for missing right matches."
  },
  {
    id: "backend-basic-052",
    number: 52,
    topic: "Databases & SQL Basics",
    question: "How do `WHERE` and `HAVING` differ in SQL queries?",
    answer: "`WHERE` filters individual rows *before* grouping and aggregation (`GROUP BY`), so it cannot reference aggregate functions like `COUNT(*)` or `SUM(amount)`. `HAVING` filters groups *after* `GROUP BY` and aggregate calculations have run. Filtering early with `WHERE` is faster because fewer rows enter the aggregation step.",
    code: `-- Filter active orders first (WHERE), then keep customers with > 3 orders (HAVING)
psql -c "SELECT user_id, COUNT(*) AS total FROM orders WHERE status = 'paid' GROUP BY user_id HAVING COUNT(*) > 3;"`,
    language: "bash",
    keyTakeaway: "`WHERE` filters raw rows before aggregation; `HAVING` filters aggregated groups after `GROUP BY`."
  },
  {
    id: "backend-basic-053",
    number: 53,
    topic: "Databases & SQL Basics",
    question: "Why does `column = NULL` fail in SQL, and how should you check for `NULL`?",
    answer: "In SQL, `NULL` represents an unknown or missing value, not a concrete value, so SQL uses three-valued logic (`TRUE`, `FALSE`, `UNKNOWN`). Comparing anything with `= NULL` or `!= NULL` evaluates to `UNKNOWN` (falsy in `WHERE`). Always use `IS NULL` or `IS NOT NULL` (or `IS DISTINCT FROM` when comparing nullable columns).",
    code: `-- Wrong: returns 0 rows
-- SELECT id FROM users WHERE deleted_at = NULL;
-- Correct:
psql -c "SELECT id FROM users WHERE deleted_at IS NULL;"`,
    language: "bash",
    keyTakeaway: "Never use `= NULL` in SQL; always use `IS NULL` or `IS NOT NULL`."
  },
  {
    id: "backend-basic-054",
    number: 54,
    topic: "Databases & SQL Basics",
    question: "What is the difference between `DELETE`, `TRUNCATE`, and `DROP` in SQL?",
    answer: "`DELETE` removes selected rows (or all rows without `WHERE`), logs every row deletion, fires `ON DELETE` triggers, and can be filtered and rolled back easily. `TRUNCATE` rapidly deallocates all data pages in a table without scanning individual rows (usually resetting auto-increment sequences). `DROP TABLE` completely removes the table's data, schema, indexes, and constraints from the database.",
    keyTakeaway: "`DELETE` removes rows selectively, `TRUNCATE` wipes all rows rapidly, and `DROP` deletes the table structure itself."
  },
  {
    id: "backend-basic-055",
    number: 55,
    topic: "Databases & SQL Basics",
    question: "What is the difference between `COUNT(*)`, `COUNT(column)`, and `COUNT(DISTINCT column)`?",
    answer: "`COUNT(*)` counts every row in the result or group, including rows with `NULL` values. `COUNT(column)` counts only rows where that specific column is `NOT NULL`. `COUNT(DISTINCT column)` counts the number of unique non-null values in that column.",
    keyTakeaway: "`COUNT(*)` counts all rows including nulls; `COUNT(col)` ignores `NULL`s; `COUNT(DISTINCT col)` counts unique non-null values."
  },
  {
    id: "backend-basic-056",
    number: 56,
    topic: "Databases & SQL Basics",
    question: "What common column constraints do relational databases enforce (`NOT NULL`, `UNIQUE`, `CHECK`, `DEFAULT`)?",
    answer: "`NOT NULL` forbids missing values in a column. `UNIQUE` ensures no two non-null rows share the same value (enforced via a unique index). `CHECK` validates a boolean condition on each row (e.g., `price >= 0`). `DEFAULT` supplies a fallback value when an `INSERT` omits that column (such as `created_at DEFAULT NOW()`).",
    keyTakeaway: "Enforce invariants like `NOT NULL`, `UNIQUE`, and `CHECK` inside the database—not just in application code."
  },
  {
    id: "backend-basic-057",
    number: 57,
    topic: "Databases & SQL Basics",
    question: "How does a One-to-One relationship get modeled in SQL, and why would you split a table 1:1?",
    answer: "A 1:1 relationship places a foreign key on the child table with a `UNIQUE` constraint (or reuses the parent's primary key as both primary key and foreign key). Engineers split tables 1:1 to isolate large rarely-read blobs (like `user_avatars`), separate sensitive columns (like `user_credentials`), or keep optional module fields clean without wide sparse tables.",
    keyTakeaway: "Enforce 1:1 links with a `UNIQUE` foreign key; split tables 1:1 to isolate sensitive or heavy optional columns."
  },
  {
    id: "backend-basic-058",
    number: 58,
    topic: "Databases & SQL Basics",
    question: "What does ACID stand for in database systems?",
    answer: "ACID stands for Atomicity (all operations in a transaction succeed together or roll back completely), Consistency (transactions move the database from one valid state satisfying all constraints to another), Isolation (concurrent transactions do not corrupt each other's intermediate state), and Durability (once committed, data survives crashes and power loss via write-ahead logs).",
    keyTakeaway: "ACID guarantees all-or-nothing execution, constraint validity, concurrency safety, and crash-safe persistence."
  },
  {
    id: "backend-basic-059",
    number: 59,
    topic: "Databases & SQL Basics",
    question: "When should you use an ORM (like Prisma/Sequelize) vs raw SQL or a query builder (like Knex)?",
    answer: "ORMs accelerate standard CRUD development with type-safe models, relation mapping, and migration tooling. However, ORMs can generate inefficient queries or hide N+1 patterns on complex reports. Query builders and raw SQL give exact control over joins, CTEs, window functions, and index hints—many production backends use an ORM/query builder for CRUD and raw SQL for performance-critical paths.",
    code: `// Parameterized raw SQL via pg driver for full control
const { rows } = await pool.query(
  "SELECT id, email FROM users WHERE role = $1 ORDER BY created_at DESC LIMIT $2",
  ["admin", 25]
);`,
    language: "javascript",
    keyTakeaway: "ORMs speed up standard CRUD; raw SQL or query builders shine for complex reporting and tuned hot queries."
  },
  {
    id: "backend-basic-060",
    number: 60,
    topic: "Databases & SQL Basics",
    question: "How do document databases (like MongoDB) model relationships: embedding vs referencing?",
    answer: "In document databases, embedding nests related sub-documents directly inside a parent document (ideal for bounded 1:1 or 1:few data read together, like an order's line items). Referencing stores an ID pointing to another collection (ideal for 1:many unbounded lists like user comments, many:many links, or entities updated independently).",
    code: `{
  "_id": "ord_901",
  "userId": "usr_42",
  "items": [
    { "sku": "KB-01", "qty": 1, "priceCents": 7900 }
  ]
}`,
    language: "json",
    keyTakeaway: "Embed bounded sub-data read together; reference unbounded or independently updated collections."
  },
  {
    id: "backend-basic-061",
    number: 61,
    topic: "Databases & SQL Basics",
    question: "What is an `UPSERT` operation (`INSERT ... ON CONFLICT DO UPDATE`), and why is it useful?",
    answer: "An upsert atomically inserts a new row if no key conflict exists, or updates the existing row if a unique/primary key already matches. Doing a `SELECT` followed by `INSERT`/`UPDATE` in app code suffers from race conditions under concurrency; database-native upsert (`ON CONFLICT` in Postgres, `ON DUPLICATE KEY UPDATE` in MySQL) makes it atomic and safe.",
    code: `await pool.query(
  \`INSERT INTO daily_metrics (day, visits)
   VALUES ($1, 1)
   ON CONFLICT (day)
   DO UPDATE SET visits = daily_metrics.visits + 1\`,
  ["2026-05-14"]
);`,
    language: "javascript",
    keyTakeaway: "Use database-native upserts to atomically insert-or-update without check-then-act race conditions."
  },
  {
    id: "backend-basic-062",
    number: 62,
    topic: "Databases & SQL Basics",
    question: "Why is `SELECT *` discouraged in production backend queries?",
    answer: "`SELECT *` fetches unnecessary columns (including large text/JSON blobs), wastes network bandwidth and memory, prevents covering index optimizations (`Index Only Scan`), and breaks fragile callers if columns are added, reordered, or dropped. Always select the explicit columns your endpoint actually uses.",
    code: `-- Fetch only needed columns to save I/O and enable covering index scans
psql -c "SELECT id, email, role FROM users WHERE org_id = 42;"`,
    language: "bash",
    keyTakeaway: "List explicit columns in `SELECT` to save bandwidth, enable covering indexes, and avoid schema-change surprises."
  },
  {
    id: "backend-basic-063",
    number: 63,
    topic: "CRUD, Pagination & Filtering",
    question: "How does offset-based pagination (`LIMIT` / `OFFSET`) work, and why does it slow down on deep pages?",
    answer: "Offset pagination uses `?page=50&limit=20` (translating to `LIMIT 20 OFFSET 980`). While simple and supporting arbitrary page jumps, the database must still scan and discard all 980 skipped rows before returning 20—making deep pages progressively slower. It also suffers from duplicate or skipped rows if items are inserted or deleted while a user pages through.",
    code: `const page = Math.max(1, Number(req.query.page) || 1);
const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
const offset = (page - 1) * limit;

const { rows } = await pool.query(
  "SELECT id, title FROM posts ORDER BY created_at DESC LIMIT $1 OFFSET $2",
  [limit, offset]
);`,
    language: "javascript",
    keyTakeaway: "Offset pagination is simple for small datasets, but degrades linearly with page depth and drifts under concurrent writes."
  },
  {
    id: "backend-basic-064",
    number: 64,
    topic: "CRUD, Pagination & Filtering",
    question: "How does cursor-based (keyset) pagination solve deep pagination and drift issues?",
    answer: "Cursor pagination passes an opaque token representing the last seen sort key (e.g., `created_at` + `id`) and queries `WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 20`. Because an index seeks directly to the cursor position, performance stays constant `O(log N)` regardless of depth, and new inserts don't cause duplicate items across pages.",
    code: `// Keyset pagination using (created_at, id) tie-breaker
const { rows } = await pool.query(
  \`SELECT id, title, created_at FROM posts
   WHERE ($1::timestamptz IS NULL OR (created_at, id) < ($1, $2))
   ORDER BY created_at DESC, id DESC
   LIMIT $3\`,
  [cursorDate, cursorId, limit + 1]
);
const hasMore = rows.length > limit;
const items = hasMore ? rows.slice(0, limit) : rows;`,
    language: "javascript",
    keyTakeaway: "Keyset (cursor) pagination uses indexed `WHERE` comparisons for constant-time deep paging without duplicate drift."
  },
  {
    id: "backend-basic-065",
    number: 65,
    topic: "CRUD, Pagination & Filtering",
    question: "Why should API endpoints always enforce a maximum `limit` on paginated queries?",
    answer: "If an endpoint blindly trusts `?limit=10000000`, a client can force the database and API server to serialize millions of rows into memory at once, degrading latency for all users or crashing the server with OOM. Always clamp `limit` to a safe default and hard maximum (e.g., default `20`, max `100`).",
    keyTakeaway: "Always clamp pagination `limit` on the server (e.g., max `100`) to prevent accidental or malicious full-table dumps."
  },
  {
    id: "backend-basic-066",
    number: 66,
    topic: "CRUD, Pagination & Filtering",
    question: "How do you safely implement dynamic `ORDER BY` sorting from query parameters?",
    answer: "SQL parameters (`$1`) cannot bind column names or sort directions (`ASC`/`DESC`), so interpolating `req.query.sort` directly into SQL creates a critical SQL injection vulnerability. Always validate user-supplied sort keys against an explicit allowlist map linking safe API names to known SQL columns and directions.",
    code: `const SORT_MAP = {
  newest: "created_at DESC",
  oldest: "created_at ASC",
  price_asc: "price_cents ASC",
  price_desc: "price_cents DESC"
};
const orderBy = SORT_MAP[req.query.sort] ?? SORT_MAP.newest;`,
    language: "javascript",
    keyTakeaway: "Never interpolate `req.query.sort` into SQL; map query values through an explicit server-side allowlist."
  },
  {
    id: "backend-basic-067",
    number: 67,
    topic: "CRUD, Pagination & Filtering",
    question: "What are soft deletes (`deleted_at`) vs hard deletes, and what trade-offs do soft deletes introduce?",
    answer: "A hard delete runs `DELETE FROM` and permanently removes the row. A soft delete sets a timestamp like `deleted_at = NOW()` (or `is_deleted = true`) and filters deleted rows out of normal queries. Soft deletes simplify audit trails, undo features, and foreign-key preservation, but complicate `UNIQUE` constraints (needing partial indexes `WHERE deleted_at IS NULL`), bloat table size, and require careful compliance handling for GDPR erasure requests.",
    keyTakeaway: "Soft deletes aid recovery and auditing, but require filtered queries, partial unique indexes, and real purge flows for privacy compliance."
  },
  {
    id: "backend-basic-068",
    number: 68,
    topic: "CRUD, Pagination & Filtering",
    question: "How should REST APIs structure consistent error responses (such as RFC 7807 / RFC 9457 Problem Details)?",
    answer: "Clients need predictable, machine-readable errors rather than ad-hoc strings. RFC 9457 (Problem Details for HTTP APIs) standardizes fields like `type`, `title`, `status`, `detail`, `instance`, plus optional extension fields like `errors` for field-level validation issues. Never expose raw database errors or stack traces in production error bodies.",
    code: `{
  "type": "https://api.example.com/errors/validation",
  "title": "Validation Failed",
  "status": 422,
  "detail": "One or more request fields failed validation.",
  "errors": [
    { "field": "quantity", "message": "Must be at least 1" }
  ]
}`,
    language: "json",
    keyTakeaway: "Return structured error JSON with stable codes and field details, hiding internal stack traces in production."
  },
  {
    id: "backend-basic-069",
    number: 69,
    topic: "CRUD, Pagination & Filtering",
    question: "What is sparse fieldsets / field projection (e.g., `?fields=id,name,email`), and why should you allowlist fields?",
    answer: "Field projection lets clients request only the attributes they need, reducing payload size and database serialization overhead. You must validate requested field names against an allowlist of safe public attributes so callers cannot ask for internal or sensitive columns like `password_hash` or trigger SQL errors.",
    code: `const PUBLIC_FIELDS = new Set(["id", "name", "email", "created_at"]);
const requested = String(req.query.fields || "id,name")
  .split(",")
  .filter((f) => PUBLIC_FIELDS.has(f));
const columns = requested.length ? requested.join(", ") : "id, name";`,
    language: "javascript",
    keyTakeaway: "Validate `?fields=` queries against an explicit public column allowlist to prevent data leaks and SQL errors."
  },
  {
    id: "backend-basic-070",
    number: 70,
    topic: "CRUD, Pagination & Filtering",
    question: "How should an API handle unknown routes (404) vs unhandled exceptions (500) in Express/Node?",
    answer: "Place a catch-all 404 middleware *after* all valid route definitions so unmatched paths return a clean JSON `404` instead of HTML. Place a 4-argument error-handling middleware `(err, req, res, next)` last so thrown or forwarded errors are logged centrally and converted into safe JSON `500` (or explicit HTTP error) responses.",
    code: `// 1. Catch-all 404 after all routes
app.use((req, res) => {
  res.status(404).json({ error: "NotFound", path: req.originalUrl });
});

// 2. Centralized error handler (4 parameters)
app.use((err, req, res, _next) => {
  console.error({ requestId: req.id, err: err.message });
  res.status(err.status || 500).json({ error: err.publicMessage || "Internal server error" });
});`,
    language: "javascript",
    keyTakeaway: "Register a trailing 404 handler after routes and a 4-arg centralized error handler at the very end."
  },
  {
    id: "backend-basic-071",
    number: 71,
    topic: "CRUD, Pagination & Filtering",
    question: "Why is `LIMIT N + 1` a useful trick in cursor pagination?",
    answer: "To know whether a `nextCursor` / `hasMore` page exists without running an expensive separate `SELECT COUNT(*)` query, fetch `limit + 1` rows from the database. If the database returns `limit + 1` rows, you know at least one more page exists (`hasMore = true`), drop the extra `(N+1)`th row before returning the array, and compute the cursor from the `N`th row.",
    keyTakeaway: "Fetching `limit + 1` rows determines `hasMore` accurately without an extra `COUNT(*)` query."
  },
  {
    id: "backend-basic-072",
    number: 72,
    topic: "CRUD, Pagination & Filtering",
    question: "What happens if an Express `async` route throws an error in Express 4 vs Express 5?",
    answer: "In Express 4, rejected promises inside `async (req, res)` handlers are NOT automatically caught by Express's error middleware—unless wrapped in a helper or `try/catch` calling `next(err)`, the request hangs until timeout or crashes with an unhandled rejection. Express 5 automatically forwards rejected promises from `async` handlers to the centralized error middleware.",
    code: `// Express 4 safe async wrapper
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

app.get("/api/users/:id", asyncHandler(async (req, res) => {
  const user = await findUserOrThrow(req.params.id);
  res.json(user);
}));`,
    language: "javascript",
    keyTakeaway: "In Express 4, wrap async route handlers to pass rejections to `next(err)`; Express 5 handles this natively."
  },
  {
    id: "backend-basic-073",
    number: 73,
    topic: "CRUD, Pagination & Filtering",
    question: "How should mass assignment vulnerabilities be prevented in `POST` and `PUT`/`PATCH` CRUD endpoints?",
    answer: "Mass assignment happens when code passes `req.body` straight into an ORM `create(req.body)` or `update(req.body)`, letting a malicious user inject privileged fields like `role: \"admin\"`, `isVerified: true`, or `balance: 99999`. Always pick only explicitly permitted fields (or parse through a strict validation schema that strips unknown keys) before persisting.",
    code: `// Safe explicit field extraction prevents mass assignment
const { name, bio } = req.body;
await db.users.update({
  where: { id: req.user.id },
  data: { name, bio } // role/isAdmin cannot be overwritten
});`,
    language: "javascript",
    keyTakeaway: "Never pass raw `req.body` directly to database writes; explicitly whitelist allowed fields."
  },
  {
    id: "backend-basic-074",
    number: 74,
    topic: "CRUD, Pagination & Filtering",
    question: "Why should text search filters avoid leading-wildcard `LIKE '%term%'` queries on large tables?",
    answer: "A standard B-tree index can accelerate prefix searches (`LIKE 'term%'`), but a leading wildcard (`LIKE '%term%'`) forces a full sequential scan of every row in the table, causing high CPU and I/O under load. For substring or full-text search at scale, use PostgreSQL GIN trigram/full-text indexes (`tsvector`) or a dedicated search engine like Elasticsearch/Meilisearch.",
    keyTakeaway: "Leading `%` in `LIKE '%term%'` bypasses standard B-tree indexes; use full-text or trigram indexes for search."
  },
  {
    id: "backend-basic-075",
    number: 75,
    topic: "CRUD, Pagination & Filtering",
    question: "How should a REST API validate path parameters like numeric IDs or UUIDs before hitting the database?",
    answer: "Validate path parameter formats at the route boundary (e.g., regex/UUID check or positive integer parsing) before issuing a DB query. Passing an invalid string like `/users/abc` into a Postgres `INTEGER` or `UUID` column throws a low-level database syntax error (`22P02`) instead of a clean `400` or `404`.",
    code: `const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

app.get("/api/users/:id", (req, res, next) => {
  if (!UUID_RE.test(req.params.id)) {
    return res.status(400).json({ error: "Invalid user ID format" });
  }
  next();
});`,
    language: "javascript",
    keyTakeaway: "Validate ID syntax before querying the DB so bad URLs return clean `400` responses instead of DB driver errors."
  },
  {
    id: "backend-basic-076",
    number: 76,
    topic: "CRUD, Pagination & Filtering",
    question: "What are the main strategies for versioning a REST API?",
    answer: "The three common strategies are URI path versioning (`/api/v1/users`), custom header versioning (`X-API-Version: 2`), and media-type/Accept header versioning (`Accept: application/vnd.example.v2+json`). URI path versioning is the most visible, debuggable, and cache-friendly across browsers and proxies, while minor additive changes (adding optional response fields) should remain backwards-compatible without bumping the version.",
    keyTakeaway: "Use URI path versioning (`/v1/...`) for breaking changes and keep additive field changes backwards-compatible."
  },
  {
    id: "backend-basic-077",
    number: 77,
    topic: "Config, Secrets & Operations",
    question: "Why should configuration and secrets live in environment variables rather than source code?",
    answer: "Following the Twelve-Factor App methodology, storing config (`DATABASE_URL`, `STRIPE_SECRET_KEY`, `PORT`) in environment variables decouples code from deployment environments so the exact same artifact runs in staging and production. Hardcoding secrets in source code leaks credentials to anyone with repo access and leaves them permanently in Git history even after deletion.",
    keyTakeaway: "Never hardcode secrets in source files; inject environment-specific config and credentials via environment variables."
  },
  {
    id: "backend-basic-078",
    number: 78,
    topic: "Config, Secrets & Operations",
    question: "How should `.env` files be managed in a team repository?",
    answer: "Add `.env` (and `.env.local`) to `.gitignore` so real developer or production secrets are never committed. Commit a sanitized `.env.example` file listing every required variable name with placeholder values and comments so new developers and CI pipelines know what configuration the app expects.",
    code: `# .env.example (safe to commit)
PORT=3000
NODE_ENV=development
DATABASE_URL=postgres://user:pass@localhost:5432/app_dev
JWT_SECRET=replace-with-32-byte-random-secret`,
    language: "bash",
    keyTakeaway: "Gitignore `.env` files with real secrets and commit a documented `.env.example` template."
  },
  {
    id: "backend-basic-079",
    number: 79,
    topic: "Config, Secrets & Operations",
    question: "Why should a backend application validate all required environment variables at startup ('fail fast')?",
    answer: "If `STRIPE_API_KEY` or `JWT_SECRET` is missing, discovering it only when a user hits `/checkout` causes mysterious runtime `500` errors in production. Validating every required env var on boot (before listening on a port) ensures misconfigured deployments fail immediately during rollout so orchestrators catch the bad release before routing live traffic.",
    code: `const REQUIRED_VARS = ["DATABASE_URL", "JWT_SECRET", "PORT"];
for (const key of REQUIRED_VARS) {
  if (!process.env[key]) {
    console.error(\`Fatal: missing required env var \${key}\`);
    process.exit(1);
  }
}`,
    language: "javascript",
    keyTakeaway: "Validate all required environment variables at startup and exit non-zero immediately if any are missing."
  },
  {
    id: "backend-basic-080",
    number: 80,
    topic: "Config, Secrets & Operations",
    question: "What is the difference between binding a server to `127.0.0.1` vs `0.0.0.0`?",
    answer: "`127.0.0.1` (loopback) only accepts connections originating from the same machine/container—great for local dev tools or databases hidden behind a local proxy, but unreachable from outside a Docker container. `0.0.0.0` binds to all available IPv4 network interfaces on the host/container, allowing reverse proxies, load balancers, and container networks to reach the service.",
    keyTakeaway: "Bind containerized services to `0.0.0.0` so external proxies/orchestrators can connect; use `127.0.0.1` for local-only access."
  },
  {
    id: "backend-basic-081",
    number: 81,
    topic: "Config, Secrets & Operations",
    question: "What does `NODE_ENV=production` change in Node.js/Express backends?",
    answer: "Setting `NODE_ENV=production` signals frameworks and libraries to switch into production mode: Express caches compiled view templates, strips verbose stack traces from default error responses, and reduces debug overhead, while many libraries disable verbose dev warnings or dev-only assertions. Note that `NODE_ENV` must be set explicitly on servers—Node does not set it automatically.",
    keyTakeaway: "Always set `NODE_ENV=production` in deployed environments to enable caching and suppress stack-trace leaks."
  },
  {
    id: "backend-basic-082",
    number: 82,
    topic: "Config, Secrets & Operations",
    question: "Why should backend logs write to `stdout`/`stderr` rather than local rotating files inside a container?",
    answer: "In modern containerized and cloud environments (Docker, Kubernetes, PaaS), container filesystems are ephemeral and lost when pods restart or scale down. Writing structured logs to `stdout` (normal events) and `stderr` (errors) lets the platform runtime collect, ship, index, and rotate logs centrally without filling container disk space.",
    keyTakeaway: "Treat logs as event streams written to `stdout`/`stderr` so the infrastructure handles collection and retention."
  },
  {
    id: "backend-basic-083",
    number: 83,
    topic: "Config, Secrets & Operations",
    question: "What sensitive data must NEVER appear in backend logs?",
    answer: "Never log plaintext passwords, API keys, JWTs, session cookies, `Authorization` headers, credit card numbers (PAN/CVV), or full government IDs. Log aggregators are widely accessible internally and rarely encrypted to credential-vault standards, so redacting sensitive keys in your logger prevents accidental credential breaches.",
    code: `function redactHeaders(headers) {
  const copy = { ...headers };
  if (copy.authorization) copy.authorization = "[REDACTED]";
  if (copy.cookie) copy.cookie = "[REDACTED]";
  return copy;
}`,
    language: "javascript",
    keyTakeaway: "Scrub passwords, tokens, cookies, and PII from logs before printing or shipping them."
  },
  {
    id: "backend-basic-084",
    number: 84,
    topic: "Config, Secrets & Operations",
    question: "What are log levels (`debug`, `info`, `warn`, `error`) and how should they be used?",
    answer: "`debug` captures granular diagnostics enabled temporarily during troubleshooting. `info` records normal lifecycle milestones (server started, job completed, request summary). `warn` flags unexpected but recoverable situations (retrying a flaky call, approaching rate limits, deprecated endpoint used). `error` records failed operations requiring investigation (unhandled exceptions, DB outage).",
    keyTakeaway: "Use appropriate log levels so production stays readable at `info` while `warn` and `error` drive alerts."
  },
  {
    id: "backend-basic-085",
    number: 85,
    topic: "Config, Secrets & Operations",
    question: "What is a `/health` endpoint, and what is the difference between liveness and readiness?",
    answer: "A health endpoint reports service status to load balancers and orchestrators. Liveness (`/health/live`) confirms the process is running and its event loop isn't deadlocked—failing it triggers a container restart. Readiness (`/health/ready`) verifies critical dependencies (like the database pool) are reachable—failing it removes the instance from load-balancer rotation without needlessly restarting it.",
    code: `app.get("/health/ready", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).json({ status: "ok", db: "up" });
  } catch {
    res.status(503).json({ status: "degraded", db: "down" });
  }
});`,
    language: "javascript",
    keyTakeaway: "Liveness checks if the process is alive; readiness checks if the instance can serve traffic safely."
  },
  {
    id: "backend-basic-086",
    number: 86,
    topic: "Config, Secrets & Operations",
    question: "What is graceful shutdown on `SIGTERM` / `SIGINT`, and why is it necessary during deployments?",
    answer: "When an orchestrator deploys new code or scales down, it sends `SIGTERM` before forcefully killing the process (`SIGKILL`). Graceful shutdown stops accepting new connections (`server.close()`), waits for in-flight HTTP requests to finish, closes database and queue pools cleanly, and then exits—preventing dropped user requests and corrupted transactions during rolling deploys.",
    code: `async function shutdown(signal) {
  console.log(\`Received \${signal}, closing server...\`);
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));`,
    language: "javascript",
    keyTakeaway: "Handle `SIGTERM` to stop new requests, drain active ones, close DB pools, and exit cleanly."
  },
  {
    id: "backend-basic-087",
    number: 87,
    topic: "Config, Secrets & Operations",
    question: "Why should `package-lock.json` (or `pnpm-lock.yaml`) always be committed for backend applications?",
    answer: "While `package.json` allows semver ranges (like `^4.18.2`), the lockfile pins exact resolved versions and cryptographic integrity hashes of every direct and transitive dependency. Committing the lockfile ensures CI, teammates, and production servers install identical dependency trees—preventing 'works on my machine' bugs and surprise breaking transitive updates.",
    keyTakeaway: "Commit lockfiles and run `npm ci` in CI/production for reproducible, deterministic builds."
  },
  {
    id: "backend-basic-088",
    number: 88,
    topic: "Config, Secrets & Operations",
    question: "Why is storing uploaded user files on a backend server's local disk an anti-pattern in production?",
    answer: "Local server disks are not shared across multiple horizontal instances behind a load balancer—a file uploaded to Server A returns `404` when the next request hits Server B—and container restarts wipe ephemeral disks. Instead, store user uploads in shared object storage (like AWS S3, GCS, or Cloudflare R2) and save only the object key/URL in the database.",
    keyTakeaway: "Keep application servers stateless; store uploaded files in shared object storage (S3/R2), not local server disk."
  },
  {
    id: "backend-basic-089",
    number: 89,
    topic: "Config, Secrets & Operations",
    question: "What is a reverse proxy (like Nginx or Caddy), and what roles does it play in front of a Node.js backend?",
    answer: "A reverse proxy sits between clients and backend application servers. It terminates HTTPS/TLS certificates, serves static assets efficiently, compresses responses (`gzip`/`br`), buffers slow clients so Node doesn't hold sockets open unnecessarily, enforces basic request limits, and load-balances traffic across multiple backend instances.",
    keyTakeaway: "Reverse proxies offload TLS termination, compression, buffering, and load balancing from application servers."
  },
  {
    id: "backend-basic-090",
    number: 90,
    topic: "Config, Secrets & Operations",
    question: "What happens if an application runs CPU-intensive synchronous work on the Node.js main thread?",
    answer: "Node.js executes JavaScript on a single-threaded event loop. Synchronous CPU-heavy tasks (like hashing huge buffers synchronously, parsing giant JSON, or tight loops) block the event loop—preventing Node from accepting new connections, answering health checks, or resolving I/O callbacks for any other user until the task finishes. Offload heavy CPU work to `worker_threads` or background queues.",
    keyTakeaway: "Blocking the single Node.js event loop stalls all concurrent requests; keep heavy CPU work off the main thread."
  },
  {
    id: "backend-basic-091",
    number: 91,
    topic: "Auth & Security Basics",
    question: "What is the difference between Authentication (AuthN) and Authorization (AuthZ)?",
    answer: "Authentication verifies *who* the user or service is (e.g., validating a password, passkey, API key, or JWT signature). Authorization determines *what* that authenticated identity is allowed to do (e.g., checking whether user 42 owns order 99 or has the `admin` role). Authentication always precedes authorization.",
    keyTakeaway: "Authentication proves identity (`401` if missing/invalid); authorization verifies permissions (`403` if denied)."
  },
  {
    id: "backend-basic-092",
    number: 92,
    topic: "Auth & Security Basics",
    question: "How do hashing, encryption, and encoding differ?",
    answer: "Encoding (Base64, URL-encoding) transforms data into another format for safe transport and is trivially reversible with no key. Encryption (AES, RSA) scrambles data using a secret key so authorized parties with the key can decrypt it back. Hashing (SHA-256, bcrypt, Argon2) is a one-way mathematical function producing a fixed-size digest—passwords must always be hashed, never encrypted or merely encoded.",
    keyTakeaway: "Encoding is for format safety, encryption is reversible with a key, and hashing is one-way for verification."
  },
  {
    id: "backend-basic-093",
    number: 93,
    topic: "Auth & Security Basics",
    question: "Why are fast cryptographic hashes like MD5 or SHA-256 unsafe for storing user passwords?",
    answer: "MD5 and SHA-256 are designed to be ultra-fast (billions of hashes per second on modern GPUs). If a database leaks, attackers can brute-force weak or medium passwords in seconds and use precomputed rainbow tables (for unsalted hashes). Passwords require intentionally slow, memory-hard, salted password-hashing algorithms like Argon2id or bcrypt.",
    keyTakeaway: "Never use fast hashes like SHA-256 for passwords; use slow, salted algorithms like Argon2id or bcrypt."
  },
  {
    id: "backend-basic-094",
    number: 94,
    topic: "Auth & Security Basics",
    question: "What is a cryptographic salt, and how does it defeat rainbow tables?",
    answer: "A salt is a unique, cryptographically random string generated per user and stored alongside the password hash (typically embedded directly in the output string of bcrypt/Argon2). Even if two users pick the exact same password, their salts produce completely different hashes—making precomputed rainbow tables useless and forcing attackers to crack each password individually.",
    keyTakeaway: "A unique per-password salt ensures identical passwords produce different hashes, defeating precomputed rainbow tables."
  },
  {
    id: "backend-basic-095",
    number: 95,
    topic: "Auth & Security Basics",
    question: "How does `bcrypt` work, and why is `Argon2id` often preferred in new systems?",
    answer: "`bcrypt` is a Blowfish-based password hash with a configurable cost factor (`2^cost` rounds, commonly `10`–`12`) and an automatic 128-bit salt, though it truncates passwords at 72 bytes and uses minimal RAM. `Argon2id` (winner of the Password Hashing Competition) is both time-hard AND memory-hard, making GPU/ASIC brute-force attacks dramatically more expensive while avoiding bcrypt's 72-byte limit.",
    code: `import bcrypt from "bcrypt";

// Hash on signup (cost factor 12)
const hash = await bcrypt.hash(plainPassword, 12);
// Verify on login
const isValid = await bcrypt.compare(submittedPassword, hash);`,
    language: "javascript",
    keyTakeaway: "Use `Argon2id` (preferred) or `bcrypt` with an appropriate work factor to resist GPU cracking."
  },
  {
    id: "backend-basic-096",
    number: 96,
    topic: "Auth & Security Basics",
    question: "Why should secret tokens or HMAC signatures be compared with constant-time comparison (`crypto.timingSafeEqual`)?",
    answer: "Standard `===` string comparison stops and returns `false` on the very first mismatched byte. Over thousands of requests, subtle response-time differences can leak secrets byte-by-byte via a timing attack. `crypto.timingSafeEqual` compares equal-length buffers in constant time regardless of where a mismatch occurs.",
    code: `import crypto from "node:crypto";

function verifySecret(provided, expected) {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}`,
    language: "javascript",
    keyTakeaway: "Use `crypto.timingSafeEqual` when comparing API keys, webhook signatures, or reset tokens to prevent timing attacks."
  },
  {
    id: "backend-basic-097",
    number: 97,
    topic: "Auth & Security Basics",
    question: "What do the `HttpOnly`, `Secure`, and `SameSite` cookie flags protect against?",
    answer: "`HttpOnly` prevents client-side JavaScript (`document.cookie`) from reading the cookie, protecting session tokens if an XSS vulnerability occurs. `Secure` instructs browsers to send the cookie only over encrypted HTTPS connections. `SameSite` (`Lax` or `Strict`) restricts sending cookies on cross-site requests, providing strong defense against Cross-Site Request Forgery (CSRF).",
    code: `res.cookie("sid", sessionId, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000
});`,
    language: "javascript",
    keyTakeaway: "Always set `HttpOnly`, `Secure`, and `SameSite` on authentication cookies to mitigate XSS theft and CSRF."
  },
  {
    id: "backend-basic-098",
    number: 98,
    topic: "Auth & Security Basics",
    question: "What is SQL Injection and how do parameterized queries prevent it completely?",
    answer: "SQL Injection happens when untrusted user input is concatenated directly into a SQL string, allowing attackers to break out of data context and alter the SQL command itself (e.g., `' OR '1'='1`). Parameterized queries (prepared statements) send the SQL template and parameter values separately to the database engine, guaranteeing parameters are treated strictly as data—never executable SQL syntax.",
    code: `// VULNERABLE: string interpolation
// await pool.query(\`SELECT * FROM users WHERE email = '\${email}'\`);

// SAFE: parameterized query
const { rows } = await pool.query(
  "SELECT id, email FROM users WHERE email = $1",
  [email]
);`,
    language: "javascript",
    keyTakeaway: "Always use parameterized queries (`$1` / `?`) for user values so data can never become executable SQL."
  },
  {
    id: "backend-basic-099",
    number: 99,
    topic: "Auth & Security Basics",
    question: "Why must login endpoints return generic error messages like 'Invalid email or password'?",
    answer: "Returning 'No account found with that email' vs 'Wrong password' lets attackers perform account enumeration—discovering which emails are registered on your service to target them with credential stuffing or phishing. Always return the exact same status (`401`) and message for both cases, and ideally perform a dummy password hash check when the user isn't found to equalize timing.",
    keyTakeaway: "Avoid user enumeration on login and password-reset endpoints by returning uniform, generic responses."
  },
  {
    id: "backend-basic-100",
    number: 100,
    topic: "Auth & Security Basics",
    question: "What is broken object-level authorization (BOLA / IDOR) and how do you prevent it?",
    answer: "BOLA (formerly IDOR—Insecure Direct Object Reference) occurs when an authenticated user changes a resource ID in the URL (e.g., `/api/invoices/105` instead of `104`) and reads or modifies another user's record because the server only checked if they were logged in. Always scope queries and ownership checks to `req.user.id` (e.g., `WHERE id = $1 AND owner_id = $2`).",
    code: `// Enforce ownership directly in the query
const { rows } = await pool.query(
  "SELECT id, amount_cents FROM invoices WHERE id = $1 AND user_id = $2",
  [req.params.id, req.user.id]
);
if (!rows[0]) return res.status(404).json({ error: "Invoice not found" });`,
    language: "javascript",
    keyTakeaway: "Check resource ownership against the authenticated user on every object-level endpoint—never trust the URL ID alone."
  },
  {
    id: "backend-basic-101",
    number: 101,
    topic: "Auth & Security Basics",
    question: "Why is `Access-Control-Allow-Origin: *` incompatible with `Access-Control-Allow-Credentials: true`?",
    answer: "By browser specification, if a server sets `Access-Control-Allow-Credentials: true` (allowing cookies or `Authorization` headers on cross-origin requests), it is forbidden to use the wildcard `*` for `Access-Control-Allow-Origin` because any malicious site could then make credentialed calls on the user's behalf. You must dynamically echo only validated origins from an explicit allowlist.",
    keyTakeaway: "Credentialed CORS requests require an explicit origin allowlist—browsers reject wildcard `*` with credentials."
  },
  {
    id: "backend-basic-102",
    number: 102,
    topic: "Auth & Security Basics",
    question: "What is the Principle of Least Privilege for database credentials?",
    answer: "The application's runtime database user should only have the minimum permissions needed (`SELECT`, `INSERT`, `UPDATE`, `DELETE` on application tables)—not `SUPERUSER`, `DROP TABLE`, or `CREATE ROLE`. Use a separate privileged user strictly for CI/CD schema migrations so an application bug or SQL injection cannot wipe tables or read system secrets.",
    keyTakeaway: "Run production app servers with a non-admin DB role restricted to DML, reserving DDL rights for migrations."
  },
  {
    id: "backend-basic-103",
    number: 103,
    topic: "Auth & Security Basics",
    question: "Why should password reset tokens and API keys be generated using `crypto.randomBytes` instead of `Math.random()`?",
    answer: "`Math.random()` uses a non-cryptographic PRNG whose internal state can often be predicted from observed outputs, making generated tokens guessable. `crypto.randomBytes(32)` (or `crypto.randomUUID()`) draws from the OS cryptographically secure random number generator (CSPRNG), producing unpredictable tokens resistant to brute-force or prediction attacks.",
    code: `import crypto from "node:crypto";

// 256-bit cryptographically random token (64 hex chars)
const rawToken = crypto.randomBytes(32).toString("hex");
// Store only its SHA-256 hash in the database
const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");`,
    language: "javascript",
    keyTakeaway: "Always generate security tokens with `crypto.randomBytes` and store only a hash of high-entropy reset/API tokens."
  },
  {
    id: "backend-basic-104",
    number: 104,
    topic: "Auth & Security Basics",
    question: "What is HSTS (`Strict-Transport-Security`) and why do backends send it?",
    answer: "HSTS is an HTTP response header (`Strict-Transport-Security: max-age=31536000; includeSubDomains`) that instructs browsers to automatically upgrade all future requests for that domain to HTTPS before even hitting the network—preventing SSL-stripping downgrade attacks and insecure initial HTTP redirects.",
    keyTakeaway: "Send HSTS over HTTPS so browsers refuse plain HTTP connections and block downgrade attacks."
  },
  {
    id: "backend-basic-105",
    number: 105,
    topic: "Auth & Security Basics",
    question: "Why is rate limiting essential on authentication endpoints like `/login` and `/forgot-password`?",
    answer: "Without rate limiting, attackers can run automated credential-stuffing or brute-force attacks against `/login` or abuse `/forgot-password` and `/otp` endpoints to spam users' inboxes and burn SMS/email quotas. Per-IP and per-account rate limits (plus exponential backoff or CAPTCHA challenges after repeated failures) protect both user accounts and infrastructure cost.",
    keyTakeaway: "Always enforce strict per-IP and per-account rate limits on login, OTP, and password-reset endpoints."
  }
];
