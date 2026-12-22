export const MCQS = [
  {
    id: "backend-basic-mcq-001",
    number: 1,
    refQuestionId: "backend-basic-001",
    topic: "HTTP & REST APIs",
    question: "In an HTTP/1.1 request message, what separates the headers from the optional request body?",
    options: [
      "A semicolon delimiter",
      "An empty blank line (CRLF)",
      "A JSON boundary token",
      "The `Content-Length` trailer"
    ],
    correctIndex: 1,
    explanation: "HTTP messages separate the header section from the optional message body with a single blank line (`\\r\\n\\r\\n`)."
  },
  {
    id: "backend-basic-mcq-002",
    number: 2,
    refQuestionId: "backend-basic-002",
    topic: "HTTP & REST APIs",
    question: "Which set contains ONLY HTTP methods that are idempotent (assuming standard REST semantics)?",
    options: [
      "GET, POST, PUT",
      "GET, PATCH, DELETE",
      "GET, PUT, DELETE",
      "POST, PUT, PATCH"
    ],
    correctIndex: 2,
    explanation: "`GET`, `PUT`, and `DELETE` are idempotent—repeating the exact request produces the same server state. `POST` and general `PATCH` are not guaranteed idempotent."
  },
  {
    id: "backend-basic-mcq-003",
    number: 3,
    refQuestionId: "backend-basic-003",
    topic: "HTTP & REST APIs",
    question: "A client sends the following `PUT` request to update user 7, who previously had `{ name: \"Ada\", role: \"admin\", bio: \"Compiler pioneer\" }`. Under standard `PUT` semantics, what happens to `bio`?",
    code: `await fetch("/api/users/7", {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Ada Lovelace", role: "admin" })
});`,
    language: "javascript",
    options: [
      "`bio` is preserved automatically as \"Compiler pioneer\"",
      "The server throws `405 Method Not Allowed`",
      "`PUT` fails unless `If-Match` is also provided",
      "`bio` is cleared/reset to default or null because `PUT` replaces the full representation"
    ],
    correctIndex: 3,
    explanation: "`PUT` replaces the entire target resource representation; omitted fields are reset or cleared, unlike `PATCH` which performs partial updates."
  },
  {
    id: "backend-basic-mcq-004",
    number: 4,
    refQuestionId: "backend-basic-004",
    topic: "HTTP & REST APIs",
    question: "Why is automatically retrying a timed-out `POST /api/payments` request unsafe by default?",
    options: [
      "`POST` is not idempotent, so a retry can create duplicate records or double-charge the user",
      "`POST` responses cannot carry HTTP error codes",
      "Browsers rewrite retried `POST` calls into `DELETE`",
      "`POST` requests bypass TLS encryption on retry"
    ],
    correctIndex: 0,
    explanation: "Because `POST` is non-idempotent, if the first request actually succeeded on the server before the network timeout, retrying without an idempotency key executes the mutation twice."
  },
  {
    id: "backend-basic-mcq-005",
    number: 5,
    refQuestionId: "backend-basic-005",
    topic: "HTTP & REST APIs",
    question: "What does running `curl -I https://api.example.com/archive.zip` return?",
    code: `curl -I https://api.example.com/archive.zip`,
    language: "bash",
    options: [
      "The first 1 KB of the ZIP file",
      "HTTP status line and response headers only, with no body (`HEAD` request)",
      "A list of supported CORS origins (`OPTIONS` request)",
      "An MD5 checksum computed by `curl`"
    ],
    correctIndex: 1,
    explanation: "`curl -I` sends a `HEAD` request, which returns identical headers (`Content-Length`, `ETag`, `Content-Type`) to `GET` without downloading the body."
  },
  {
    id: "backend-basic-mcq-006",
    number: 6,
    refQuestionId: "backend-basic-006",
    topic: "HTTP & REST APIs",
    question: "How does REST statelessness make horizontal scaling behind a load balancer straightforward?",
    options: [
      "It forces all clients to connect over WebSockets",
      "It keeps all database state inside client cookies",
      "Any backend instance can process any request without sticky sessions because each request carries full context",
      "It eliminates the need for a database"
    ],
    correctIndex: 2,
    explanation: "Because servers store no per-client session state in local process memory, load balancers can route consecutive requests to any healthy server instance."
  },
  {
    id: "backend-basic-mcq-007",
    number: 7,
    refQuestionId: "backend-basic-007",
    topic: "HTTP & REST APIs",
    question: "In this Express route, what are `req.params.userId` and `req.query.status` for `GET /api/users/42/orders?status=paid`?",
    code: `app.get("/api/users/:userId/orders", (req, res) => {
  res.json({ id: req.params.userId, status: req.query.status });
});`,
    language: "javascript",
    options: [
      "`42` (number) and `\"paid\"`",
      "`\"orders\"` and `\"42\"`",
      "`undefined` and `\"paid\"`",
      "`\"42\"` (string) and `\"paid\"`"
    ],
    correctIndex: 3,
    explanation: "Express parses both route parameters (`req.params.userId`) and query parameters (`req.query.status`) as strings (`\"42\"` and `\"paid\"`)."
  },
  {
    id: "backend-basic-mcq-008",
    number: 8,
    refQuestionId: "backend-basic-008",
    topic: "HTTP & REST APIs",
    question: "Which endpoint design best follows RESTful naming conventions for deleting a specific invoice?",
    options: [
      "`DELETE /api/v1/invoices/89`",
      "`GET /api/v1/deleteInvoice?id=89`",
      "`POST /api/v1/invoices/89/remove`",
      "`DELETE /api/v1/InvoiceList/89/`"
    ],
    correctIndex: 0,
    explanation: "RESTful endpoints use lowercase plural noun resources (`/invoices/{id}`) and let the HTTP method (`DELETE`) express the action."
  },
  {
    id: "backend-basic-mcq-009",
    number: 9,
    refQuestionId: "backend-basic-010",
    topic: "HTTP & REST APIs",
    question: "Why is `GET /orders/42/cancel` an anti-pattern?",
    options: [
      "`GET` requests cannot return `200 OK` JSON",
      "Proxies, browsers, and link prefetchers assume `GET` is safe and may trigger or cache the cancellation accidentally",
      "`GET` URLs cannot exceed 16 characters",
      "Load balancers block `GET` requests with path parameters"
    ],
    correctIndex: 1,
    explanation: "`GET` is defined as safe/read-only; crawlers, browser prefetching, and HTTP caches can invoke `GET` URLs automatically, causing unintended mutations."
  },
  {
    id: "backend-basic-mcq-010",
    number: 10,
    refQuestionId: "backend-basic-012",
    topic: "HTTP & REST APIs",
    question: "What key advantage does HTTP/2 bring over HTTP/1.1 for backend APIs?",
    options: [
      "It removes TLS encryption overhead",
      "It replaces JSON with XML automatically",
      "It multiplexes many concurrent requests over a single TCP connection with binary framing and header compression",
      "It runs over UDP by default"
    ],
    correctIndex: 2,
    explanation: "HTTP/2 uses binary framing, HPACK header compression, and stream multiplexing to handle multiple concurrent requests over one TCP connection without HTTP-level head-of-line blocking."
  },
  {
    id: "backend-basic-mcq-011",
    number: 11,
    refQuestionId: "backend-basic-013",
    topic: "HTTP & REST APIs",
    question: "Which cross-origin browser request triggers a CORS `OPTIONS` preflight check?",
    options: [
      "A `GET` request with no custom headers",
      "A `POST` request with `Content-Type: text/plain`",
      "A `HEAD` request with default browser headers",
      "A `POST` request with `Content-Type: application/json` and an `Authorization` header"
    ],
    correctIndex: 3,
    explanation: "Sending `Content-Type: application/json` or custom headers like `Authorization` makes a cross-origin request non-simple, prompting the browser to send an `OPTIONS` preflight first."
  },
  {
    id: "backend-basic-mcq-012",
    number: 12,
    refQuestionId: "backend-basic-014",
    topic: "HTTP & REST APIs",
    question: "If your backend sets no CORS headers at all, can an attacker still call your API using `curl` or a Python script?",
    options: [
      "Yes—CORS is enforced only by web browsers, not by `curl` or server-side scripts",
      "No—the TCP stack drops non-browser connections without CORS headers",
      "Only if the API uses HTTP/2",
      "Only for `GET` requests, never `POST`"
    ],
    correctIndex: 0,
    explanation: "CORS headers only instruct web browsers under the Same-Origin Policy; CLI tools and backend scripts ignore CORS completely, so authentication is still essential."
  },
  {
    id: "backend-basic-mcq-013",
    number: 13,
    refQuestionId: "backend-basic-019",
    topic: "HTTP Status Codes & Headers",
    question: "What status code and header best follow REST standards when `POST /api/projects` creates a new project?",
    code: `res
  .status(___)
  .location(\`/api/projects/\${project.id}\`)
  .json(project);`,
    language: "javascript",
    options: [
      "`200` with `Content-Location`",
      "`201` (`Created`) with `Location` pointing to the new resource URI",
      "`204` (`No Content`) with the JSON body",
      "`202` (`Accepted`) when created synchronously"
    ],
    correctIndex: 1,
    explanation: "`201 Created` paired with a `Location` header pointing to the newly created resource URI is the standard REST convention for synchronous resource creation."
  },
  {
    id: "backend-basic-mcq-014",
    number: 14,
    refQuestionId: "backend-basic-020",
    topic: "HTTP Status Codes & Headers",
    question: "Which redirect status code guarantees that a client will NOT change a `POST` request into a `GET` when following a permanent redirect?",
    options: [
      "`301 Moved Permanently`",
      "`302 Found`",
      "`308 Permanent Redirect`",
      "`304 Not Modified`"
    ],
    correctIndex: 2,
    explanation: "`308` (and `307` for temporary redirects) strictly prohibit changing the original HTTP method and body during redirection, unlike `301` and `302`."
  },
  {
    id: "backend-basic-mcq-015",
    number: 15,
    refQuestionId: "backend-basic-021",
    topic: "HTTP Status Codes & Headers",
    question: "A client sends valid JSON `{\"age\": -5}` to `POST /api/users`. Which status code most accurately reflects a semantic validation failure?",
    options: [
      "`401 Unauthorized`",
      "`409 Conflict`",
      "`500 Internal Server Error`",
      "`422 Unprocessable Content`"
    ],
    correctIndex: 3,
    explanation: "`400` typically signals malformed syntax (unparseable JSON), whereas `422 Unprocessable Content` indicates valid syntax that failed semantic/field validation rules."
  },
  {
    id: "backend-basic-mcq-016",
    number: 16,
    refQuestionId: "backend-basic-022",
    topic: "HTTP Status Codes & Headers",
    question: "A logged-in user with role `viewer` tries to call `DELETE /api/users/10`, which requires role `admin`. Which status code should the server return?",
    options: [
      "`403 Forbidden`",
      "`401 Unauthorized`",
      "`405 Method Not Allowed`",
      "`400 Bad Request`"
    ],
    correctIndex: 0,
    explanation: "`401` means unauthenticated (missing or invalid credentials). When the user's identity is known (`viewer`) but lacks permission, return `403 Forbidden`."
  },
  {
    id: "backend-basic-mcq-017",
    number: 17,
    refQuestionId: "backend-basic-025",
    topic: "HTTP Status Codes & Headers",
    question: "A user attempts to sign up with an email address that already exists in a `UNIQUE` column. Which HTTP status code is most appropriate?",
    options: [
      "`404 Not Found`",
      "`409 Conflict`",
      "`415 Unsupported Media Type`",
      "`503 Service Unavailable`"
    ],
    correctIndex: 1,
    explanation: "`409 Conflict` signals that the request conflicts with the current state of the target resource (such as a duplicate unique email or version mismatch)."
  },
  {
    id: "backend-basic-mcq-018",
    number: 18,
    refQuestionId: "backend-basic-026",
    topic: "HTTP Status Codes & Headers",
    question: "Which header should accompany a `429 Too Many Requests` response to tell clients how long to wait before retrying?",
    options: [
      "`ETag`",
      "`Location`",
      "`Retry-After`",
      "`Accept-Encoding`"
    ],
    correctIndex: 2,
    explanation: "`Retry-After` informs clients (in seconds or an HTTP date) when they may resume sending requests."
  },
  {
    id: "backend-basic-mcq-019",
    number: 19,
    refQuestionId: "backend-basic-027",
    topic: "HTTP Status Codes & Headers",
    question: "Nginx sits in front of a Node.js API. The Node service hangs for 65 seconds and Nginx times out at 60 seconds. What status code does Nginx return to the client?",
    options: [
      "`500 Internal Server Error`",
      "`502 Bad Gateway`",
      "`503 Service Unavailable`",
      "`504 Gateway Timeout`"
    ],
    correctIndex: 3,
    explanation: "`504 Gateway Timeout` means a proxy/gateway did not receive a timely response from the upstream backend server."
  },
  {
    id: "backend-basic-mcq-020",
    number: 20,
    refQuestionId: "backend-basic-028",
    topic: "HTTP Status Codes & Headers",
    question: "In HTTP content negotiation, which request header tells the server what response formats the client prefers?",
    options: [
      "`Accept`",
      "`Content-Type`",
      "`Host`",
      "`Content-Encoding`"
    ],
    correctIndex: 0,
    explanation: "`Accept` states the media types the client wants in the response; `Content-Type` declares the format of the body actually sent."
  },
  {
    id: "backend-basic-mcq-021",
    number: 21,
    refQuestionId: "backend-basic-029",
    topic: "HTTP Status Codes & Headers",
    question: "What does this Express handler return when the client sends `If-None-Match: \"v14-9f8a2c\"`?",
    code: `app.get("/api/config", (req, res) => {
  const etag = '"v14-9f8a2c"';
  if (req.headers["if-none-match"] === etag) {
    return res.status(304).end();
  }
  res.setHeader("ETag", etag);
  res.json({ featureFlags: { darkMode: true } });
});`,
    language: "javascript",
    options: [
      "`200 OK` with the JSON body",
      "`304 Not Modified` with an empty body",
      "`412 Precondition Failed`",
      "`204 No Content` with `ETag`"
    ],
    correctIndex: 1,
    explanation: "When the client's `If-None-Match` matches the resource's current `ETag`, returning `304 Not Modified` with no body tells the client its cached copy is still fresh."
  },
  {
    id: "backend-basic-mcq-022",
    number: 22,
    refQuestionId: "backend-basic-030",
    topic: "HTTP Status Codes & Headers",
    question: "Which `Cache-Control` directive forbids browsers and intermediate proxies from storing any copy of a sensitive API response?",
    options: [
      "`Cache-Control: no-cache`",
      "`Cache-Control: max-age=0`",
      "`Cache-Control: no-store`",
      "`Cache-Control: must-revalidate`"
    ],
    correctIndex: 2,
    explanation: "`no-cache` permits storing a copy as long as it revalidates before use; `no-store` forbids caching or persisting the response anywhere."
  },
  {
    id: "backend-basic-mcq-023",
    number: 23,
    refQuestionId: "backend-basic-032",
    topic: "HTTP Status Codes & Headers",
    question: "An endpoint queues a 3-minute video transcoding job in the background and immediately returns a `jobId` and polling URL. Which status code fits best?",
    options: [
      "`201 Created`",
      "`204 No Content`",
      "`200 OK`",
      "`202 Accepted`"
    ],
    correctIndex: 3,
    explanation: "`202 Accepted` indicates the request has been accepted for asynchronous processing that has not yet completed."
  },
  {
    id: "backend-basic-mcq-024",
    number: 24,
    refQuestionId: "backend-basic-034",
    topic: "JSON & Serialization",
    question: "What is the exact output of `JSON.stringify` on this JavaScript object?",
    code: `const obj = {
  id: 10,
  note: undefined,
  count: NaN,
  ok: true
};
console.log(JSON.stringify(obj));`,
    language: "javascript",
    options: [
      "`{\"id\":10,\"count\":null,\"ok\":true}`",
      "`{\"id\":10,\"note\":null,\"count\":NaN,\"ok\":true}`",
      "Throws a `TypeError` on `NaN`",
      "`{\"id\":10,\"ok\":true}`"
    ],
    correctIndex: 0,
    explanation: "`JSON.stringify` omits properties with `undefined` values completely and serializes `NaN` (and `Infinity`) as `null`."
  },
  {
    id: "backend-basic-mcq-025",
    number: 25,
    refQuestionId: "backend-basic-035",
    topic: "JSON & Serialization",
    question: "Why do APIs like Twitter/Discord serialize 64-bit integer IDs as JSON strings rather than JSON numbers?",
    options: [
      "JSON does not allow numbers longer than 10 digits",
      "JavaScript `Number` loses precision above `Number.MAX_SAFE_INTEGER` (`2^53 - 1`), corrupting 64-bit IDs during `JSON.parse()`",
      "SQL databases cannot store 64-bit integers",
      "String comparisons are faster in CPUs than integer comparisons"
    ],
    correctIndex: 1,
    explanation: "Standard JSON parsers in JS convert numbers into IEEE-754 floats, rounding 64-bit integers larger than `9,007,199,254,740,991`."
  },
  {
    id: "backend-basic-mcq-026",
    number: 26,
    refQuestionId: "backend-basic-036",
    topic: "JSON & Serialization",
    question: "Which `Content-Type` is standard for streaming binary file uploads alongside form fields in HTTP?",
    options: [
      "`application/json`",
      "`application/x-www-form-urlencoded`",
      "`multipart/form-data`",
      "`text/plain`"
    ],
    correctIndex: 2,
    explanation: "`multipart/form-data` splits payloads using boundary markers so binary files stream without Base64 inflation alongside text fields."
  },
  {
    id: "backend-basic-mcq-027",
    number: 27,
    refQuestionId: "backend-basic-037",
    topic: "JSON & Serialization",
    question: "What risk does leaving `express.json()` without a body size limit expose, and what status code should oversized payloads return?",
    options: [
      "SQL injection; returns `403`",
      "CORS failures; returns `405`",
      "DNS poisoning; returns `502`",
      "Memory exhaustion / OOM DoS attacks; returns `413 Payload Too Large`"
    ],
    correctIndex: 3,
    explanation: "Unbounded JSON parsing allows giant payloads to exhaust server RAM; enforcing a `limit` rejects oversized bodies with `413`."
  },
  {
    id: "backend-basic-mcq-028",
    number: 28,
    refQuestionId: "backend-basic-041",
    topic: "JSON & Serialization",
    question: "A `PATCH /api/users/5` endpoint receives `{ \"bio\": null }` vs `{}`. What bug exists in the snippet below?",
    code: `const updates = {};
if (req.body.bio) {
  updates.bio = req.body.bio;
}`,
    language: "javascript",
    options: [
      "Both `null` and `\"\"` are falsy, so callers can never clear `bio` via `PATCH`",
      "`req.body.bio` throws if `bio` is omitted",
      "`updates.bio` converts `null` into `\"null\"`",
      "`if (req.body.bio)` mutates `req.body`"
    ],
    correctIndex: 0,
    explanation: "Truthy checks skip explicit `null`, `\"\"`, `0`, and `false`. Use `Object.hasOwn(req.body, \"bio\")` to distinguish omitted fields from explicit clears."
  },
  {
    id: "backend-basic-mcq-029",
    number: 29,
    refQuestionId: "backend-basic-042",
    topic: "JSON & Serialization",
    question: "Approximately how much size overhead does Base64 encoding add when embedding binary data inside JSON?",
    options: [
      "0% (same size)",
      "~33% larger (4 ASCII characters per 3 binary bytes)",
      "~100% larger (double size)",
      "~10% smaller due to ASCII packing"
    ],
    correctIndex: 1,
    explanation: "Base64 encodes every 3 bytes (24 bits) into 4 6-bit ASCII characters, increasing payload size by ~33%."
  },
  {
    id: "backend-basic-mcq-030",
    number: 30,
    refQuestionId: "backend-basic-045",
    topic: "JSON & Serialization",
    question: "What happens if a client builds `/api/search?q=R&D` without URL-encoding `&`?",
    options: [
      "The server receives `req.query.q === \"R&D\"` automatically",
      "The browser throws a `SyntaxError` before sending",
      "The query parser splits at `&`, seeing `q = \"R\"` and a separate flag `D = \"\"`",
      "The server rejects the request with `415`"
    ],
    correctIndex: 2,
    explanation: "Unencoded `&` acts as a query parameter delimiter; `encodeURIComponent(\"R&D\")` produces `R%26D` so it stays intact."
  },
  {
    id: "backend-basic-mcq-031",
    number: 31,
    refQuestionId: "backend-basic-047",
    topic: "Databases & SQL Basics",
    question: "Why can random UUIDv4 primary keys hurt B-Tree insert performance at large scale compared to auto-increment integers or UUIDv7?",
    options: [
      "UUIDv4 values are not guaranteed unique",
      "SQL databases cannot index string or UUID columns",
      "UUIDv4 requires a `JOIN` on every insert",
      "Random UUIDv4 values scatter inserts across random B-Tree pages, causing page splits and poor buffer cache locality"
    ],
    correctIndex: 3,
    explanation: "Sequential IDs and time-ordered UUIDv7 append cleanly at the right edge of the B-Tree, whereas random UUIDv4 scatters writes across the entire index."
  },
  {
    id: "backend-basic-mcq-032",
    number: 32,
    refQuestionId: "backend-basic-048",
    topic: "Databases & SQL Basics",
    question: "In this schema, what happens if you execute `DELETE FROM users WHERE id = 5;` while user 5 still has rows in `orders`?",
    code: `CREATE TABLE orders (
  id BIGINT PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT
);`,
    language: "bash",
    options: [
      "The database rejects the `DELETE` with a foreign-key constraint violation error",
      "All of user 5's orders are automatically deleted",
      "All of user 5's orders have `user_id` set to `NULL`",
      "User 5 is deleted and `orders.user_id` becomes dangling"
    ],
    correctIndex: 0,
    explanation: "`ON DELETE RESTRICT` prevents deleting a parent row while any referencing child rows exist."
  },
  {
    id: "backend-basic-mcq-033",
    number: 33,
    refQuestionId: "backend-basic-049",
    topic: "Databases & SQL Basics",
    question: "How is a Many-to-Many relationship between `users` and `teams` properly modeled in a relational database?",
    options: [
      "Store a comma-separated list of `team_ids` in a `TEXT` column on `users`",
      "Create a junction table `team_members(user_id, team_id)` with foreign keys to both tables",
      "Add `user_id` directly to `teams` as a `UNIQUE` column",
      "Use `LEFT JOIN` without foreign keys"
    ],
    correctIndex: 1,
    explanation: "A junction/join table with foreign keys to both parent tables models M:N cleanly in 1NF and allows composite uniqueness and edge metadata."
  },
  {
    id: "backend-basic-mcq-034",
    number: 34,
    refQuestionId: "backend-basic-051",
    topic: "Databases & SQL Basics",
    question: "You want a list of ALL customers and their total order count, including customers with `0` orders. Which join should you use?",
    options: [
      "`customers INNER JOIN orders`",
      "`customers CROSS JOIN orders`",
      "`customers LEFT JOIN orders`",
      "`orders LEFT JOIN customers`"
    ],
    correctIndex: 2,
    explanation: "`customers LEFT JOIN orders` retains every customer even when they have no matching row in `orders` (pairing `COUNT(orders.id)` to get `0`)."
  },
  {
    id: "backend-basic-mcq-035",
    number: 35,
    refQuestionId: "backend-basic-052",
    topic: "Databases & SQL Basics",
    question: "Why does `SELECT user_id, COUNT(*) FROM orders WHERE COUNT(*) > 3 GROUP BY user_id;` fail in SQL?",
    options: [
      "`COUNT(*)` cannot be used with `GROUP BY`",
      "`user_id` must appear inside `SUM()`",
      "`GROUP BY` must come before `FROM`",
      "`WHERE` filters rows *before* grouping and cannot evaluate aggregate functions; `HAVING` must be used instead"
    ],
    correctIndex: 3,
    explanation: "`WHERE` executes prior to `GROUP BY`; post-aggregation group filters belong in `HAVING`."
  },
  {
    id: "backend-basic-mcq-036",
    number: 36,
    refQuestionId: "backend-basic-053",
    topic: "Databases & SQL Basics",
    question: "What rows does `SELECT * FROM users WHERE deleted_at = NULL;` return in standard SQL?",
    options: [
      "Zero rows, because `= NULL` evaluates to `UNKNOWN` under SQL three-valued logic",
      "All rows where `deleted_at` is missing",
      "All rows in the `users` table",
      "Throws a syntax error in PostgreSQL"
    ],
    correctIndex: 0,
    explanation: "In SQL, comparing any value to `NULL` with `=` returns `UNKNOWN` (falsy in `WHERE`). Always use `WHERE deleted_at IS NULL`."
  },
  {
    id: "backend-basic-mcq-037",
    number: 37,
    refQuestionId: "backend-basic-054",
    topic: "Databases & SQL Basics",
    question: "Which SQL command quickly removes all rows from a large table without scanning row-by-row, while keeping the table schema and indexes intact?",
    options: [
      "`DROP TABLE events;`",
      "`TRUNCATE TABLE events;`",
      "`DELETE FROM events;`",
      "`ALTER TABLE events RESET;`"
    ],
    correctIndex: 1,
    explanation: "`TRUNCATE` rapidly deallocates table data pages while preserving the schema/columns/indexes, whereas `DELETE` logs each row and `DROP` removes the table definition."
  },
  {
    id: "backend-basic-mcq-038",
    number: 38,
    refQuestionId: "backend-basic-055",
    topic: "Databases & SQL Basics",
    question: "A `reviews` table has 5 rows: ratings are `[5, 4, NULL, 5, NULL]`. What do `COUNT(*)` and `COUNT(rating)` return?",
    options: [
      "`5` and `5`",
      "`3` and `3`",
      "`5` and `3`",
      "`5` and `2`"
    ],
    correctIndex: 2,
    explanation: "`COUNT(*)` counts all 5 rows regardless of nulls, while `COUNT(rating)` counts only the 3 non-null `rating` values."
  },
  {
    id: "backend-basic-mcq-039",
    number: 39,
    refQuestionId: "backend-basic-058",
    topic: "Databases & SQL Basics",
    question: "In ACID databases, what does **Atomicity** guarantee?",
    options: [
      "Queries run in parallel across CPU cores",
      "Data is encrypted at rest",
      "Reads never see stale replicas",
      "Either every statement in the transaction commits together, or none take effect on failure/rollback"
    ],
    correctIndex: 3,
    explanation: "Atomicity is the 'all-or-nothing' guarantee: partial transaction failures are completely rolled back."
  },
  {
    id: "backend-basic-mcq-040",
    number: 40,
    refQuestionId: "backend-basic-061",
    topic: "Databases & SQL Basics",
    question: "Why is `INSERT INTO ... ON CONFLICT DO UPDATE` safer than running `SELECT` followed by `INSERT` or `UPDATE` in JavaScript?",
    options: [
      "Database-native upsert is atomic, preventing duplicate-key race conditions under concurrent requests",
      "JavaScript cannot run two sequential SQL queries",
      "`SELECT` locks the entire database forever",
      "`ON CONFLICT` bypasses `NOT NULL` constraints"
    ],
    correctIndex: 0,
    explanation: "Two concurrent requests doing `SELECT` (both see missing) -> `INSERT` will collide on the unique constraint; `ON CONFLICT` resolves it atomically in one statement."
  },
  {
    id: "backend-basic-mcq-041",
    number: 41,
    refQuestionId: "backend-basic-063",
    topic: "CRUD, Pagination & Filtering",
    question: "Why does `SELECT id, title FROM posts ORDER BY id LIMIT 20 OFFSET 1000000;` degrade in performance?",
    options: [
      "`OFFSET` disables `ORDER BY`",
      "The database must still walk and discard 1,000,000 rows before returning 20",
      "SQL limits `OFFSET` to 65,535",
      "`LIMIT` forces a full table lock"
    ],
    correctIndex: 1,
    explanation: "With large `OFFSET`, the engine still fetches and skips all preceding rows; cursor/keyset pagination seeks directly via `WHERE id > $cursor`."
  },
  {
    id: "backend-basic-mcq-042",
    number: 42,
    refQuestionId: "backend-basic-064",
    topic: "CRUD, Pagination & Filtering",
    question: "In this cursor pagination snippet, why does the query fetch `limit + 1` rows?",
    code: `const { rows } = await pool.query(
  "SELECT id, title FROM posts WHERE id < $1 ORDER BY id DESC LIMIT $2",
  [cursorId, limit + 1]
);
const hasMore = rows.length > limit;
const items = hasMore ? rows.slice(0, limit) : rows;`,
    language: "javascript",
    options: [
      "To skip the header row returned by PostgreSQL",
      "To avoid needing an index on `id`",
      "To determine `hasMore` accurately without running a separate `SELECT COUNT(*)` query",
      "Because `slice(0, limit)` is faster than `LIMIT`"
    ],
    correctIndex: 2,
    explanation: "Fetching one extra row (`limit + 1`) proves whether another page exists (`rows.length > limit`) in a single query."
  },
  {
    id: "backend-basic-mcq-043",
    number: 43,
    refQuestionId: "backend-basic-066",
    topic: "CRUD, Pagination & Filtering",
    question: "Why is this Express sorting implementation critically vulnerable, and how should it be fixed?",
    code: `app.get("/api/products", async (req, res) => {
  const sort = req.query.sort || "created_at DESC";
  const { rows } = await pool.query(\`SELECT id, name FROM products ORDER BY \${sort} LIMIT 20\`);
  res.json(rows);
});`,
    language: "javascript",
    options: [
      "It returns `404` if `req.query.sort` is missing",
      "`ORDER BY` cannot sort by `created_at`",
      "`pool.query` does not support `LIMIT 20`",
      "It enables SQL injection via `req.query.sort`; map `sort` through an explicit server-side allowlist object"
    ],
    correctIndex: 3,
    explanation: "Interpolating `req.query.sort` directly into SQL allows SQL injection because identifiers cannot be bound via `$1`. Map user keys against a hardcoded allowlist."
  },
  {
    id: "backend-basic-mcq-044",
    number: 44,
    refQuestionId: "backend-basic-067",
    topic: "CRUD, Pagination & Filtering",
    question: "What common bug arises when adding soft deletes (`deleted_at`) to a `users` table that has `UNIQUE (email)`?",
    options: [
      "A soft-deleted user's email blocks a brand-new signup with that same email unless you use a partial unique index `WHERE deleted_at IS NULL`",
      "`deleted_at` cannot store timestamps in SQL",
      "Foreign keys stop working on tables with timestamps",
      "`SELECT *` hides `deleted_at` automatically"
    ],
    correctIndex: 0,
    explanation: "A standard `UNIQUE (email)` constraint still includes soft-deleted rows; a partial unique index (`WHERE deleted_at IS NULL`) enforces uniqueness only among active records."
  },
  {
    id: "backend-basic-mcq-045",
    number: 45,
    refQuestionId: "backend-basic-072",
    topic: "CRUD, Pagination & Filtering",
    question: "In Express 4, what happens when `findUserOrThrow` rejects inside this `async` route handler?",
    code: `app.get("/api/users/:id", async (req, res) => {
  const user = await findUserOrThrow(req.params.id);
  res.json(user);
});`,
    language: "javascript",
    options: [
      "Express 4 automatically forwards it to the 4-arg error middleware",
      "Express 4 ignores the returned promise, causing an unhandled rejection and hanging the request until timeout",
      "Express 4 returns `404` automatically",
      "Express 4 converts it into `204 No Content`"
    ],
    correctIndex: 1,
    explanation: "Express 4 does not catch rejected promises from `async` route handlers automatically—you must wrap with `try/catch` + `next(err)` (or upgrade to Express 5)."
  },
  {
    id: "backend-basic-mcq-046",
    number: 46,
    refQuestionId: "backend-basic-073",
    topic: "CRUD, Pagination & Filtering",
    question: "What vulnerability does this Express signup handler contain?",
    code: `app.post("/api/users", async (req, res) => {
  const user = await UserModel.create(req.body);
  res.status(201).json(user);
});`,
    language: "javascript",
    options: [
      "Path traversal",
      "Timing attack",
      "Mass assignment—an attacker can pass `{\"role\": \"admin\", \"isVerified\": true}` in `req.body`",
      "Buffer overflow"
    ],
    correctIndex: 2,
    explanation: "Passing raw `req.body` into an ORM `create()` lets callers set privileged columns (`role`, `balance`, `isAdmin`). Always pick/whitelist allowed fields."
  },
  {
    id: "backend-basic-mcq-047",
    number: 47,
    refQuestionId: "backend-basic-074",
    topic: "CRUD, Pagination & Filtering",
    question: "Why is `WHERE name LIKE '%widget%'` slow on a million-row table even with a B-Tree index on `name`?",
    options: [
      "SQL `LIKE` only works on `INTEGER` columns",
      "B-Tree indexes are disabled for `WHERE` clauses",
      "`%` triggers a transaction deadlock",
      "A leading wildcard `%` prevents B-Tree prefix lookups, forcing a full sequential table scan"
    ],
    correctIndex: 3,
    explanation: "B-Trees sort from the start of the string, so `'widget%'` uses the index while `'%widget%'` requires scanning every row (use trigram/GIN or full-text search instead)."
  },
  {
    id: "backend-basic-mcq-048",
    number: 48,
    refQuestionId: "backend-basic-078",
    topic: "Config, Secrets & Operations",
    question: "Which file pair follows best practice for `.env` management in a Git repository?",
    options: [
      "Ignore `.env` in `.gitignore`, and commit `.env.example` with placeholder values",
      "Commit `.env` for dev/staging and ignore only `.env.prod`",
      "Hardcode dev credentials in `config.js` and override only `PORT`",
      "Store `.env` inside `public/` so frontend and backend share it"
    ],
    correctIndex: 0,
    explanation: "Real `.env` files must never enter Git history; committing `.env.example` documents required keys safely."
  },
  {
    id: "backend-basic-mcq-049",
    number: 49,
    refQuestionId: "backend-basic-079",
    topic: "Config, Secrets & Operations",
    question: "Why do production backends validate required environment variables at startup before calling `app.listen()`?",
    options: [
      "To compress `process.env` into faster V8 integers",
      "To fail fast during deployment rollout instead of crashing later on live user requests",
      "Because Node.js deletes `process.env` after `app.listen()`",
      "To expose missing secrets in `GET /health`"
    ],
    correctIndex: 1,
    explanation: "Failing fast on boot prevents misconfigured containers from passing startup and serving `500` errors to real users."
  },
  {
    id: "backend-basic-mcq-050",
    number: 50,
    refQuestionId: "backend-basic-080",
    topic: "Config, Secrets & Operations",
    question: "A Node.js API inside a Docker container listens on `127.0.0.1:3000`. Why can't the host or load balancer reach it?",
    options: [
      "Docker blocks port `3000` by default",
      "Node.js cannot listen on IPv4 addresses",
      "`127.0.0.1` only accepts loopback connections from inside the container itself; bind to `0.0.0.0`",
      "`127.0.0.1` requires HTTPS"
    ],
    correctIndex: 2,
    explanation: "Binding to `127.0.0.1` restricts traffic to the container's own loopback interface; binding to `0.0.0.0` accepts external/bridge network traffic."
  },
  {
    id: "backend-basic-mcq-051",
    number: 51,
    refQuestionId: "backend-basic-081",
    topic: "Config, Secrets & Operations",
    question: "What effect does setting `NODE_ENV=production` have on an Express backend?",
    options: [
      "It enables HTTPS automatically without certificates",
      "It allocates 4x more worker threads automatically",
      "It sets `process.env.PORT` to `80`",
      "It enables view/template caching and suppresses verbose error stack traces in responses"
    ],
    correctIndex: 3,
    explanation: "With `NODE_ENV=production`, Express caches compiled views and omits detailed stack traces from default error outputs."
  },
  {
    id: "backend-basic-mcq-052",
    number: 52,
    refQuestionId: "backend-basic-082",
    topic: "Config, Secrets & Operations",
    question: "Why should containerized backend services log to `stdout`/`stderr` instead of local log files inside the container?",
    options: [
      "Container filesystems are ephemeral and unshared; platform log drivers collect and ship `stdout`/`stderr` centrally",
      "`fs.appendFile` is synchronous and blocked in Docker",
      "`stdout` automatically encrypts PII",
      "Linux containers limit local files to 1 MB"
    ],
    correctIndex: 0,
    explanation: "Writing logs as event streams to `stdout`/`stderr` lets Kubernetes/Docker/cloud runtimes aggregate and persist logs off-container."
  },
  {
    id: "backend-basic-mcq-053",
    number: 53,
    refQuestionId: "backend-basic-083",
    topic: "Config, Secrets & Operations",
    question: "Which field MUST be redacted before writing HTTP request metadata to application logs?",
    options: [
      "`req.method` and `req.path`",
      "`req.headers.authorization` and `req.headers.cookie`",
      "`res.statusCode`",
      "`X-Request-Id`"
    ],
    correctIndex: 1,
    explanation: "`Authorization` headers (Bearer tokens/Basic creds) and `Cookie` headers contain live credentials that must never leak into log storage."
  },
  {
    id: "backend-basic-mcq-054",
    number: 54,
    refQuestionId: "backend-basic-085",
    topic: "Config, Secrets & Operations",
    question: "When this readiness endpoint catches a database failure, what status code does it return so the load balancer stops sending traffic?",
    code: `app.get("/health/ready", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).json({ status: "ok" });
  } catch {
    res.status(503).json({ status: "degraded" });
  }
});`,
    language: "javascript",
    options: [
      "`200` with `status: \"degraded\"`",
      "`404 Not Found`",
      "`503 Service Unavailable`",
      "`500 Internal Server Error`"
    ],
    correctIndex: 2,
    explanation: "Returning `503 Service Unavailable` signals orchestrators/load balancers that the instance is unhealthy and should be removed from traffic rotation."
  },
  {
    id: "backend-basic-mcq-055",
    number: 55,
    refQuestionId: "backend-basic-086",
    topic: "Config, Secrets & Operations",
    question: "What is the primary goal of handling `SIGTERM` in a Node.js backend?",
    options: [
      "To restart the server automatically in an infinite loop",
      "To clear Redis cache keys on shutdown",
      "To ignore shutdown requests during high traffic",
      "To stop accepting new connections, finish in-flight requests, close DB pools cleanly, and exit"
    ],
    correctIndex: 3,
    explanation: "Graceful shutdown on `SIGTERM` prevents dropped in-flight HTTP responses and leaked database connections during rolling deployments."
  },
  {
    id: "backend-basic-mcq-056",
    number: 56,
    refQuestionId: "backend-basic-088",
    topic: "Config, Secrets & Operations",
    question: "Why is saving user-uploaded avatars to `./uploads/` on a cloud backend container's local disk problematic?",
    options: [
      "Other load-balanced instances cannot see the file, and container restarts/redeploys wipe ephemeral disks",
      "Node.js `fs` module cannot write binary image files",
      "Browsers refuse to load images served over HTTPS",
      "Express strips `multipart/form-data` images automatically"
    ],
    correctIndex: 0,
    explanation: "Stateless app containers have isolated, ephemeral filesystems; user uploads belong in shared object storage like S3, GCS, or R2."
  },
  {
    id: "backend-basic-mcq-057",
    number: 57,
    refQuestionId: "backend-basic-090",
    topic: "Config, Secrets & Operations",
    question: "What happens if an Express route runs a synchronous 3-second CPU loop on the main thread?",
    options: [
      "Only that single user waits 3 seconds while other requests proceed normally",
      "The entire Node.js event loop freezes for 3 seconds, stalling all concurrent users and health checks",
      "Node.js automatically moves the loop into a worker thread",
      "The V8 garbage collector kills that single request"
    ],
    correctIndex: 1,
    explanation: "Node.js runs JavaScript on a single event-loop thread, so blocking synchronous CPU work stalls every concurrent connection."
  },
  {
    id: "backend-basic-mcq-058",
    number: 58,
    refQuestionId: "backend-basic-091",
    topic: "Auth & Security Basics",
    question: "Which pairing correctly matches Authentication vs Authorization?",
    options: [
      "Authentication -> RBAC permissions; Authorization -> Password verification",
      "Authentication -> `403`; Authorization -> `401`",
      "Authentication -> Verifying identity (`401`); Authorization -> Checking permissions (`403`)",
      "Authentication -> TLS certificates only; Authorization -> CORS headers"
    ],
    correctIndex: 2,
    explanation: "Authentication verifies *who* the caller is (`401` if invalid/missing); Authorization verifies *what* they may access (`403` if denied)."
  },
  {
    id: "backend-basic-mcq-059",
    number: 59,
    refQuestionId: "backend-basic-092",
    topic: "Auth & Security Basics",
    question: "Which transformation is intentionally ONE-WAY and appropriate for storing user passwords?",
    options: [
      "Base64 encoding",
      "AES-256 symmetric encryption",
      "URL percent-encoding",
      "Salted slow cryptographic hashing (Argon2id / bcrypt)"
    ],
    correctIndex: 3,
    explanation: "Passwords must be one-way hashed with slow, salted algorithms (`Argon2id` or `bcrypt`), never encrypted or encoded."
  },
  {
    id: "backend-basic-mcq-060",
    number: 60,
    refQuestionId: "backend-basic-093",
    topic: "Auth & Security Basics",
    question: "Why is `crypto.createHash('sha256').update(password).digest('hex')` considered insecure for password storage?",
    options: [
      "SHA-256 is so fast on GPUs (billions/sec) that leaked password databases can be brute-forced rapidly",
      "SHA-256 outputs are reversible",
      "SHA-256 only hashes the first 8 characters",
      "SHA-256 is deprecated for verifying webhook signatures too"
    ],
    correctIndex: 0,
    explanation: "General-purpose hashes like SHA-256 are built for speed, making offline GPU brute-forcing trivial compared to memory-hard/work-factor hashes like Argon2id or bcrypt."
  },
  {
    id: "backend-basic-mcq-061",
    number: 61,
    refQuestionId: "backend-basic-094",
    topic: "Auth & Security Basics",
    question: "How does a unique per-user salt protect hashed passwords if the `users` table leaks?",
    options: [
      "It encrypts the database disk volume",
      "Identical passwords produce completely different hashes, invalidating precomputed rainbow tables",
      "It makes password comparison run in `O(1)` time",
      "It hides the user's email address"
    ],
    correctIndex: 1,
    explanation: "Unique random salts ensure two users with the same password get distinct hashes, forcing attackers to brute-force each hash separately."
  },
  {
    id: "backend-basic-mcq-062",
    number: 62,
    refQuestionId: "backend-basic-095",
    topic: "Auth & Security Basics",
    question: "What advantage does `Argon2id` have over `bcrypt` for password hashing in new backends?",
    options: [
      "`Argon2id` runs faster on GPUs",
      "`Argon2id` does not require a salt",
      "`Argon2id` is both CPU-hard and memory-hard (resisting GPU/ASIC cracking) and has no 72-byte password truncation limit",
      "`Argon2id` hashes are reversible for password recovery"
    ],
    correctIndex: 2,
    explanation: "Argon2id configures memory cost, time cost, and parallelism—making parallel GPU/ASIC cracking far costlier while supporting arbitrary password lengths."
  },
  {
    id: "backend-basic-mcq-063",
    number: 63,
    refQuestionId: "backend-basic-096",
    topic: "Auth & Security Basics",
    question: "Why does `verifySecret` use `crypto.timingSafeEqual` instead of `provided === expected`?",
    code: `function verifySecret(provided, expected) {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}`,
    language: "javascript",
    options: [
      "`===` cannot compare strings longer than 32 bytes",
      "`===` throws an exception on non-ASCII bytes",
      "`timingSafeEqual` hashes both inputs automatically",
      "`===` short-circuits on the first mismatched byte, leaking secret bytes via timing side-channel measurements"
    ],
    correctIndex: 3,
    explanation: "Constant-time buffer comparison prevents attackers from inferring matching prefix bytes through statistical response timing."
  },
  {
    id: "backend-basic-mcq-064",
    number: 64,
    refQuestionId: "backend-basic-097",
    topic: "Auth & Security Basics",
    question: "Which cookie attribute blocks client-side `document.cookie` JavaScript from reading a session cookie?",
    options: [
      "`HttpOnly`",
      "`Secure`",
      "`SameSite=Lax`",
      "`Path=/`"
    ],
    correctIndex: 0,
    explanation: "`HttpOnly` makes the cookie inaccessible to `document.cookie`, protecting it from XSS script exfiltration."
  },
  {
    id: "backend-basic-mcq-065",
    number: 65,
    refQuestionId: "backend-basic-098",
    topic: "Auth & Security Basics",
    question: "Why do parameterized queries (`$1`, `?`) eliminate SQL injection completely?",
    code: `const { rows } = await pool.query(
  "SELECT id, email FROM users WHERE email = $1",
  [userInput]
);`,
    language: "javascript",
    options: [
      "The Node driver strips single quotes from `userInput`",
      "The SQL structure and parameter values are transmitted separately so `userInput` is always treated as literal data, never SQL syntax",
      "`$1` automatically encrypts the query string",
      "PostgreSQL disables `WHERE` clauses on parameterized calls"
    ],
    correctIndex: 1,
    explanation: "Prepared/parameterized queries bind values outside the SQL parser's syntax tree, making syntax breakout impossible."
  },
  {
    id: "backend-basic-mcq-066",
    number: 66,
    refQuestionId: "backend-basic-099",
    topic: "Auth & Security Basics",
    question: "Why should `POST /auth/login` return the same generic `'Invalid email or password'` message for both an unknown email and a wrong password?",
    options: [
      "To reduce JSON payload size",
      "Because HTTP `401` only allows one message string",
      "To prevent user account enumeration (attackers discovering which emails are registered)",
      "To avoid hashing the password on failed logins"
    ],
    correctIndex: 2,
    explanation: "Distinguishing 'email not found' from 'wrong password' lets attackers harvest valid registered user accounts."
  },
  {
    id: "backend-basic-mcq-067",
    number: 67,
    refQuestionId: "backend-basic-100",
    topic: "Auth & Security Basics",
    question: "User A is logged in (`req.user.id = 10`) and sends `GET /api/invoices/99`, where invoice `99` belongs to User B (`user_id = 20`). If the server returns invoice 99, what vulnerability is this?",
    code: `app.get("/api/invoices/:id", requireAuth, async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM invoices WHERE id = $1", [req.params.id]);
  res.json(rows[0]);
});`,
    language: "javascript",
    options: [
      "SQL Injection",
      "CSRF (Cross-Site Request Forgery)",
      "CORS Misconfiguration",
      "BOLA / IDOR (Broken Object-Level Authorization)"
    ],
    correctIndex: 3,
    explanation: "Checking authentication without verifying object ownership (`AND user_id = $2`) exposes BOLA/IDOR vulnerabilities."
  },
  {
    id: "backend-basic-mcq-068",
    number: 68,
    refQuestionId: "backend-basic-101",
    topic: "Auth & Security Basics",
    question: "What happens in a browser when a backend responds with both `Access-Control-Allow-Origin: *` AND `Access-Control-Allow-Credentials: true`?",
    options: [
      "The browser blocks the response because the CORS spec forbids wildcard `*` with credentialed requests",
      "The browser sends cookies to any origin safely",
      "The browser strips the response body but keeps cookies",
      "The backend automatically converts `*` into the request's `Origin`"
    ],
    correctIndex: 0,
    explanation: "Credentialed CORS responses must echo a specific validated origin, never `*`."
  },
  {
    id: "backend-basic-mcq-069",
    number: 69,
    refQuestionId: "backend-basic-102",
    topic: "Auth & Security Basics",
    question: "Following the Principle of Least Privilege, which database permissions should the runtime web server's DB account hold?",
    options: [
      "Full `SUPERUSER` privileges for convenience",
      "Only DML (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) on application tables—reserving DDL (`ALTER`/`DROP`) for a separate migration user",
      "Read-only `SELECT` permissions only",
      "`CREATE DATABASE` and `DROP TABLE` in production"
    ],
    correctIndex: 1,
    explanation: "Separating the runtime DML role from the privileged CI migration role limits blast radius if the app tier is compromised."
  },
  {
    id: "backend-basic-mcq-070",
    number: 70,
    refQuestionId: "backend-basic-103",
    topic: "Auth & Security Basics",
    question: "Why should password-reset tokens be generated with `crypto.randomBytes(32)` and stored hashed in the database?",
    options: [
      "`Math.random()` cannot produce strings",
      "`crypto.randomBytes` compresses tokens automatically",
      "`crypto.randomBytes` is cryptographically unpredictable, and hashing the stored token protects active reset links if the DB leaks",
      "Databases cannot index raw hex tokens"
    ],
    correctIndex: 2,
    explanation: "CSPRNG tokens prevent prediction, and storing only a SHA-256 hash means a leaked read-only DB snapshot cannot hijack pending reset links."
  },
  {
    id: "backend-basic-mcq-071",
    number: 71,
    refQuestionId: "backend-basic-009",
    topic: "HTTP & REST APIs",
    question: "Which identifier is a URN rather than a URL?",
    options: [
      "`https://api.example.com/books/123`",
      "`http://localhost:3000/health`",
      "`ws://socket.example.com/feed`",
      "`urn:isbn:9780134757599`"
    ],
    correctIndex: 3,
    explanation: "A URN (`urn:...`) uniquely names a resource within a namespace without specifying how or where to access it over a network."
  },
  {
    id: "backend-basic-mcq-072",
    number: 72,
    refQuestionId: "backend-basic-011",
    topic: "HTTP & REST APIs",
    question: "How does HTTP Keep-Alive improve backend throughput and latency?",
    options: [
      "It reuses an existing TCP/TLS connection across multiple sequential HTTP requests instead of re-handshaking every call",
      "It caches every `GET` response in Redis",
      "It runs JavaScript across multiple CPU cores",
      "It skips `Content-Type` validation"
    ],
    correctIndex: 0,
    explanation: "Persistent connections eliminate repeated TCP 3-way handshakes and TLS negotiation round-trips."
  },
  {
    id: "backend-basic-mcq-073",
    number: 73,
    refQuestionId: "backend-basic-015",
    topic: "HTTP & REST APIs",
    question: "Why is `DELETE /api/items/42` still considered idempotent even if the first call returns `204` and the second returns `404`?",
    options: [
      "Because `404` is classified as a `2xx` code",
      "Because idempotency refers to the resulting *server state* (item 42 does not exist), not identical status codes",
      "Because `DELETE` does not modify server state",
      "Because browsers ignore `404` on `DELETE`"
    ],
    correctIndex: 1,
    explanation: "Idempotency guarantees the final server state is identical after 1 or N identical calls; returning `204` or `404` on repeat deletes is both valid."
  },
  {
    id: "backend-basic-mcq-074",
    number: 74,
    refQuestionId: "backend-basic-017",
    topic: "HTTP & REST APIs",
    question: "Which endpoint design is best for a non-CRUD action like triggering a password reset email?",
    options: [
      "`GET /auth/reset-password?email=ada@example.com`",
      "`DELETE /auth/password`",
      "`POST /auth/password-resets`",
      "`HEAD /auth/reset`"
    ],
    correctIndex: 2,
    explanation: "Password reset triggers side effects (token creation + email send), so modeling it as `POST /auth/password-resets` is idiomatic and safe from `GET` prefetchers."
  },
  {
    id: "backend-basic-mcq-075",
    number: 75,
    refQuestionId: "backend-basic-024",
    topic: "HTTP Status Codes & Headers",
    question: "A route `/api/health` only implements `GET`. A client sends `POST /api/health`. Which status code and header should the server return?",
    options: [
      "`404 Not Found` with `Location`",
      "`415 Unsupported Media Type`",
      "`400 Bad Request`",
      "`405 Method Not Allowed` with `Allow: GET`"
    ],
    correctIndex: 3,
    explanation: "`405 Method Not Allowed` indicates the path exists but does not support the requested HTTP method, paired with `Allow` listing valid methods."
  },
  {
    id: "backend-basic-mcq-076",
    number: 76,
    refQuestionId: "backend-basic-023",
    topic: "HTTP Status Codes & Headers",
    question: "Why do security-conscious APIs often return `404 Not Found` instead of `403 Forbidden` when User A requests User B's private record ID?",
    options: [
      "To avoid confirming whether that record ID exists at all (preventing enumeration)",
      "Because `403` breaks JSON parsing in browsers",
      "Because `404` caches permanently",
      "To trigger an automatic browser login prompt"
    ],
    correctIndex: 0,
    explanation: "Returning `403` reveals that the ID exists and belongs to someone else; returning `404` hides existence from unauthorized callers."
  },
  {
    id: "backend-basic-mcq-077",
    number: 77,
    refQuestionId: "backend-basic-031",
    topic: "HTTP Status Codes & Headers",
    question: "Why must HTTP Basic Authentication (`Authorization: Basic <base64>`) NEVER be used over plain unencrypted HTTP?",
    options: [
      "Base64 only works over HTTP/2",
      "Base64 is trivial two-way encoding, not encryption, so anyone on the network can decode the username and password",
      "Browsers reject `Basic` auth headers on port 80",
      "HTTP proxies strip `Basic` headers unless TLS is active"
    ],
    correctIndex: 1,
    explanation: "Anyone sniffing plain HTTP can instantly Base64-decode `Basic` credentials back into `username:password`."
  },
  {
    id: "backend-basic-mcq-078",
    number: 78,
    refQuestionId: "backend-basic-033",
    topic: "HTTP Status Codes & Headers",
    question: "What is the main operational benefit of attaching `X-Request-Id` to incoming requests and echoing it in logs and responses?",
    options: [
      "It prevents SQL injection in query strings",
      "It replaces JWT authentication",
      "Engineers can trace every log line for a single failing user request end-to-end",
      "It enables HTTP response compression"
    ],
    correctIndex: 2,
    explanation: "Correlation/request IDs tie together logs across middleware, DB queries, and client error reports."
  },
  {
    id: "backend-basic-mcq-079",
    number: 79,
    refQuestionId: "backend-basic-038",
    topic: "JSON & Serialization",
    question: "Which timestamp format is best practice for storing and returning dates in JSON APIs?",
    options: [
      "`05/14/2026 02:30 PM`",
      "`May 14, 2026 (EST)`",
      "`14-05-2026` without time",
      "`2026-05-14T14:30:00Z` (ISO 8601 UTC)"
    ],
    correctIndex: 3,
    explanation: "UTC ISO 8601 with the `Z` suffix is unambiguous, lexicographically sortable, and natively parsed across languages."
  },
  {
    id: "backend-basic-mcq-080",
    number: 80,
    refQuestionId: "backend-basic-039",
    topic: "JSON & Serialization",
    question: "What does `safeJsonParse('{\"ok\": true, }')` return?",
    code: `function safeJsonParse(raw) {
  try {
    return { ok: true, value: JSON.parse(raw) };
  } catch {
    return { ok: false, error: "Invalid JSON" };
  }
}`,
    language: "javascript",
    options: [
      "`{ ok: false, error: \"Invalid JSON\" }` because trailing commas are invalid in JSON",
      "`{ ok: true, value: { ok: true } }`",
      "`null`",
      "Throws an uncaught `SyntaxError`"
    ],
    correctIndex: 0,
    explanation: "Trailing commas are illegal in standard JSON, so `JSON.parse` throws a `SyntaxError` caught by the `catch` block."
  },
  {
    id: "backend-basic-mcq-081",
    number: 81,
    refQuestionId: "backend-basic-040",
    topic: "JSON & Serialization",
    question: "When a server compresses a JSON response with Brotli (`Content-Encoding: br`), which header tells CDNs/caches to keep compressed and uncompressed copies separate?",
    options: [
      "`ETag`",
      "`Vary: Accept-Encoding`",
      "`Accept: application/json`",
      "`Location`"
    ],
    correctIndex: 1,
    explanation: "`Vary: Accept-Encoding` prevents a CDN from serving a Brotli-compressed cached body to a client that does not support Brotli."
  },
  {
    id: "backend-basic-mcq-082",
    number: 82,
    refQuestionId: "backend-basic-043",
    topic: "JSON & Serialization",
    question: "Why is NDJSON (Newline-Delimited JSON) preferred over a single giant JSON array for streaming 1 million log records?",
    options: [
      "NDJSON supports JavaScript comments",
      "NDJSON uses binary Protobuf headers",
      "Each line is an independent JSON object that can be streamed and parsed incrementally in constant memory",
      "NDJSON automatically compresses numbers"
    ],
    correctIndex: 2,
    explanation: "Standard JSON arrays must generally be buffered/parsed cleanly as one document, whereas NDJSON streams line-by-line."
  },
  {
    id: "backend-basic-mcq-083",
    number: 83,
    refQuestionId: "backend-basic-044",
    topic: "JSON & Serialization",
    question: "Why do most production REST APIs return `{ \"data\": [...], \"pagination\": {...} }` instead of a bare top-level array `[...]`?",
    options: [
      "`JSON.parse` cannot parse top-level arrays",
      "HTTP `200` forbids array bodies",
      "Browsers strip top-level arrays during CORS",
      "An envelope object lets you add pagination/meta fields later without breaking existing clients"
    ],
    correctIndex: 3,
    explanation: "Top-level objects are extensible—adding `pagination` or `meta` keys later stays backwards-compatible."
  },
  {
    id: "backend-basic-mcq-084",
    number: 84,
    refQuestionId: "backend-basic-046",
    topic: "Databases & SQL Basics",
    question: "For a double-entry financial ledger requiring strict ACID invariants, foreign keys, and multi-row atomic transactions, which database type fits best?",
    options: [
      "A relational SQL database (e.g., PostgreSQL)",
      "An unindexed key-value cache",
      "A local JSON file",
      "An eventually consistent document store without transactions"
    ],
    correctIndex: 0,
    explanation: "Financial ledgers demand strict ACID guarantees, relational integrity, and multi-row transactional consistency—core strengths of SQL RDBMSs."
  },
  {
    id: "backend-basic-mcq-085",
    number: 85,
    refQuestionId: "backend-basic-050",
    topic: "Databases & SQL Basics",
    question: "Why is storing `unit_price_cents` on `order_items` (denormalizing from `products.price_cents`) considered good practice?",
    options: [
      "Because SQL foreign keys forbid referencing numeric columns",
      "It preserves the historical price paid at checkout even if the product's catalog price changes later",
      "To violate 1NF intentionally",
      "Because joins are impossible between `orders` and `products`"
    ],
    correctIndex: 1,
    explanation: "Orders need an immutable historical snapshot of the price at purchase time, which is a classic valid reason to duplicate/snapshot data."
  },
  {
    id: "backend-basic-mcq-086",
    number: 86,
    refQuestionId: "backend-basic-056",
    topic: "Databases & SQL Basics",
    question: "Which SQL constraint ensures `quantity` in an `order_items` table can never be stored as zero or negative?",
    options: [
      "`UNIQUE (quantity)`",
      "`FOREIGN KEY (quantity)`",
      "`CHECK (quantity > 0)`",
      "`DEFAULT 1`"
    ],
    correctIndex: 2,
    explanation: "A `CHECK` constraint enforces boolean domain invariants directly in the database engine on every insert/update."
  },
  {
    id: "backend-basic-mcq-087",
    number: 87,
    refQuestionId: "backend-basic-060",
    topic: "Databases & SQL Basics",
    question: "In MongoDB, when is **referencing** (`authorId`) preferred over **embedding** sub-documents inside a parent document?",
    options: [
      "When the sub-data is always 1:1 and read together",
      "When the sub-array has at most 2 small fields",
      "When MongoDB disables `$lookup`",
      "When the child list can grow unboundedly (e.g., millions of comments/logs) and risks exceeding the 16 MB document limit"
    ],
    correctIndex: 3,
    explanation: "Unbounded arrays inside a document cause document growth/moves and hit MongoDB's 16 MB BSON limit; reference them in a separate collection."
  },
  {
    id: "backend-basic-mcq-088",
    number: 88,
    refQuestionId: "backend-basic-062",
    topic: "Databases & SQL Basics",
    question: "Why should production SQL queries list explicit column names instead of `SELECT *`?",
    options: [
      "To avoid fetching large unused columns, allow covering index scans, and prevent schema-change surprises",
      "`SELECT *` bypasses `WHERE` filters",
      "`SELECT *` disables primary keys",
      "Parameterized queries reject `SELECT *`"
    ],
    correctIndex: 0,
    explanation: "Selecting only required columns minimizes I/O, network serialization, and memory while enabling Index-Only Scans."
  },
  {
    id: "backend-basic-mcq-089",
    number: 89,
    refQuestionId: "backend-basic-065",
    topic: "CRUD, Pagination & Filtering",
    question: "What happens if `GET /api/orders?limit=9999999` is passed to an endpoint that doesn't clamp `limit`?",
    options: [
      "PostgreSQL automatically clamps `LIMIT` to 100",
      "The API tries to load and serialize millions of rows into RAM at once, risking high latency or OOM crash",
      "Express rejects numbers above 1,000 automatically",
      "The browser converts it to cursor pagination"
    ],
    correctIndex: 1,
    explanation: "Always enforce a server-side ceiling (e.g., `Math.min(100, limit)`) to protect database and Node memory."
  },
  {
    id: "backend-basic-mcq-090",
    number: 90,
    refQuestionId: "backend-basic-068",
    topic: "CRUD, Pagination & Filtering",
    question: "What should a production API NEVER include inside a `500 Internal Server Error` JSON response?",
    options: [
      "A correlation/request ID",
      "A generic error title and status code",
      "Raw database error messages, SQL queries, or stack traces",
      "A link to error documentation"
    ],
    correctIndex: 2,
    explanation: "Exposing stack traces, table names, or SQL snippets leaks internal architecture to attackers; log them internally and return a safe message + `requestId`."
  },
  {
    id: "backend-basic-mcq-091",
    number: 91,
    refQuestionId: "backend-basic-069",
    topic: "CRUD, Pagination & Filtering",
    question: "If an API supports sparse fieldsets (`?fields=id,name`), why must requested fields be filtered through a `PUBLIC_FIELDS` allowlist?",
    code: `const PUBLIC_FIELDS = new Set(["id", "name", "avatarUrl"]);
const cols = String(req.query.fields || "id,name")
  .split(",")
  .filter((f) => PUBLIC_FIELDS.has(f));`,
    language: "javascript",
    options: [
      "To convert camelCase into snake_case",
      "Because `Set.has` is faster than SQL",
      "To enforce `204 No Content`",
      "To prevent callers from selecting sensitive columns like `password_hash` or injecting arbitrary SQL"
    ],
    correctIndex: 3,
    explanation: "Allowlisting prevents both SQL injection through column names and unauthorized disclosure of internal columns."
  },
  {
    id: "backend-basic-mcq-092",
    number: 92,
    refQuestionId: "backend-basic-070",
    topic: "CRUD, Pagination & Filtering",
    question: "Where must Express's 4-argument error-handling middleware `(err, req, res, next)` be registered?",
    options: [
      "After all routes and the 404 catch-all middleware",
      "Before `express.json()` at the very top of the file",
      "Inside each `GET` route callback",
      "Before CORS middleware only"
    ],
    correctIndex: 0,
    explanation: "Express routes errors downward through middleware in registration order, so the 4-arg error handler must come last."
  },
  {
    id: "backend-basic-mcq-093",
    number: 93,
    refQuestionId: "backend-basic-075",
    topic: "CRUD, Pagination & Filtering",
    question: "Why is validating a `:id` path parameter format (e.g., UUID regex) before querying PostgreSQL good practice?",
    options: [
      "PostgreSQL cannot index UUID columns",
      "It turns malformed URLs like `/users/not-a-uuid` into clean `400` responses instead of throwing DB syntax errors (`22P02`)",
      "It avoids TLS handshakes",
      "It bypasses authentication middleware"
    ],
    correctIndex: 1,
    explanation: "Catching invalid ID syntax at the route boundary yields crisp `400` client errors and avoids noisy database exceptions."
  },
  {
    id: "backend-basic-mcq-094",
    number: 94,
    refQuestionId: "backend-basic-076",
    topic: "CRUD, Pagination & Filtering",
    question: "Which API change is generally backwards-compatible and does NOT require bumping `/v1` to `/v2`?",
    options: [
      "Renaming an existing required response field from `userName` to `username`",
      "Changing a field type from string to array",
      "Adding a new optional property to a JSON response object",
      "Deleting an existing endpoint"
    ],
    correctIndex: 2,
    explanation: "Adding new optional fields to responses (and optional parameters to requests) is additive and non-breaking for tolerant readers."
  },
  {
    id: "backend-basic-mcq-095",
    number: 95,
    refQuestionId: "backend-basic-077",
    topic: "Config, Secrets & Operations",
    question: "You accidentally committed a Stripe live secret key to Git and pushed, then deleted it in a second commit. Is the secret safe?",
    options: [
      "Yes, because the latest commit removed it",
      "Yes, if the repository uses `.gitignore`",
      "Yes, as long as `NODE_ENV=production` is set",
      "No—the secret remains in Git commit history and must be rotated/revoked immediately"
    ],
    correctIndex: 3,
    explanation: "Deleting a secret in a follow-up commit leaves it visible in prior Git commits; always revoke/rotate leaked keys immediately."
  },
  {
    id: "backend-basic-mcq-096",
    number: 96,
    refQuestionId: "backend-basic-084",
    topic: "Config, Secrets & Operations",
    question: "Which log level is most appropriate when an external API call fails once on a transient timeout, retries automatically, and succeeds?",
    options: [
      "`warn`",
      "`fatal`",
      "`debug`",
      "`trace`"
    ],
    correctIndex: 0,
    explanation: "`warn` signals an unexpected recoverable anomaly worth tracking without triggering an `error` page for a recovered call."
  },
  {
    id: "backend-basic-mcq-097",
    number: 97,
    refQuestionId: "backend-basic-087",
    topic: "Config, Secrets & Operations",
    question: "Which `npm` command should CI/CD pipelines run so exact dependency versions from `package-lock.json` are installed deterministically?",
    code: `# Run in CI/Docker builds`,
    language: "bash",
    options: [
      "`npm update`",
      "`npm ci`",
      "`npm install --force`",
      "`npm audit fix`"
    ],
    correctIndex: 1,
    explanation: "`npm ci` installs directly from `package-lock.json`, fails if `package.json` and the lockfile are out of sync, and never mutates the lockfile."
  },
  {
    id: "backend-basic-mcq-098",
    number: 98,
    refQuestionId: "backend-basic-089",
    topic: "Config, Secrets & Operations",
    question: "Which responsibility is typically handled by a reverse proxy (like Nginx/Caddy) sitting in front of Node.js?",
    options: [
      "Running SQL migrations",
      "Hashing user passwords with Argon2",
      "TLS/HTTPS termination, gzip/Brotli compression, and buffering slow client connections",
      "Executing React Server Components"
    ],
    correctIndex: 2,
    explanation: "Reverse proxies offload TLS termination, compression, static caching, and slow-client buffering from the Node.js application process."
  },
  {
    id: "backend-basic-mcq-099",
    number: 99,
    refQuestionId: "backend-basic-104",
    topic: "Auth & Security Basics",
    question: "What does the `Strict-Transport-Security` (HSTS) response header instruct a browser to do?",
    options: [
      "Disable all cookies on the domain",
      "Allow wildcard CORS origins",
      "Validate JWT signatures inside the browser",
      "Automatically upgrade all future requests for that domain to HTTPS, blocking plain HTTP"
    ],
    correctIndex: 3,
    explanation: "HSTS tells browsers to enforce HTTPS directly for `max-age` seconds, preventing initial plain-HTTP downgrade/SSL-stripping attacks."
  },
  {
    id: "backend-basic-mcq-100",
    number: 100,
    refQuestionId: "backend-basic-105",
    topic: "Auth & Security Basics",
    question: "Why is rate limiting strictly necessary on `POST /auth/forgot-password` even though it doesn't return sensitive data?",
    options: [
      "To stop attackers from flooding users' inboxes or exhausting paid email/SMS provider quotas",
      "Because `POST` requests cannot use HTTPS without rate limits",
      "To satisfy HTTP `204` rules",
      "Because SQL databases cannot run `SELECT` queries concurrently"
    ],
    correctIndex: 0,
    explanation: "Unthrottled reset/OTP endpoints let attackers mail-bomb victims and rack up massive SMS/email bills."
  }
];
