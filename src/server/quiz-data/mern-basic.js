export const MCQS = [
  {
    id: "mern-basic-mcq-001",
    number: 1,
    refQuestionId: "mern-basic-001",
    topic: "MongoDB Fundamentals",
    question: "Why does MongoDB store documents internally as BSON rather than plain text JSON?",
    options: [
      "BSON enforces strict relational foreign-key constraints across collections",
      "BSON supports extra data types like ObjectId and Date and enables faster binary traversal",
      "BSON automatically encrypts all document fields at rest using AES-256",
      "BSON restricts documents to a maximum of 64 fields per collection"
    ],
    correctIndex: 1,
    explanation: "BSON (Binary JSON) extends JSON with types such as ObjectId, Date, Int64, and Binary while allowing faster parsing and traversal."
  },
  {
    id: "mern-basic-mcq-002",
    number: 2,
    refQuestionId: "mern-basic-002",
    topic: "MongoDB Fundamentals",
    question: "In MongoDB, which relational database concept corresponds closest to a 'collection'?",
    options: [
      "A database row",
      "A primary key column",
      "A database table (without a rigid schema)",
      "A SQL join view"
    ],
    correctIndex: 2,
    explanation: "A MongoDB collection groups related documents much like a SQL table groups rows, except documents in a collection are schema-flexible."
  },
  {
    id: "mern-basic-mcq-003",
    number: 3,
    refQuestionId: "mern-basic-003",
    topic: "MongoDB Fundamentals",
    question: "What does the first 4 bytes of a standard 12-byte MongoDB `ObjectId` encode?",
    options: [
      "A random process identifier",
      "The collection's UTF-8 name hash",
      "An incrementing counter starting at 0",
      "A Unix timestamp in seconds"
    ],
    correctIndex: 3,
    explanation: "A 12-byte ObjectId starts with a 4-byte Unix timestamp (seconds), followed by 5 random bytes and a 3-byte incrementing counter."
  },
  {
    id: "mern-basic-mcq-004",
    number: 4,
    refQuestionId: "mern-basic-004",
    topic: "MongoDB Fundamentals",
    question: "What happens in `insertMany(docs, { ordered: false })` if the second document in a 5-document batch fails with a duplicate key error?",
    options: [
      "MongoDB stops immediately and rolls back the first document",
      "MongoDB skips the failing document and continues inserting the remaining valid documents",
      "MongoDB converts the insert into an upsert automatically",
      "MongoDB deletes the entire collection and throws a SyntaxError"
    ],
    correctIndex: 1,
    explanation: "Setting `ordered: false` allows MongoDB to continue inserting remaining valid documents instead of halting on the first write error."
  },
  {
    id: "mern-basic-mcq-005",
    number: 5,
    refQuestionId: "mern-basic-005",
    topic: "MongoDB Fundamentals",
    question: "What does this MongoDB query return?",
    code: `db.collection("users").findOne(
  { role: "admin" },
  { projection: { name: 1, email: 0 } }
)`,
    language: "javascript",
    options: [
      "An error, because inclusion (1) and exclusion (0) cannot be mixed except for _id",
      "Every user with only `name` and `_id` fields",
      "A cursor pointing to all admin users",
      "Only the `email` field excluded from all documents"
    ],
    correctIndex: 0,
    explanation: "MongoDB forbids mixing inclusion (`1`) and exclusion (`0`) in the same projection, with the sole exception of `_id: 0`."
  },
  {
    id: "mern-basic-mcq-006",
    number: 6,
    refQuestionId: "mern-basic-006",
    topic: "MongoDB Fundamentals",
    question: "Which MongoDB query matches products priced between 100 and 500 inclusive?",
    options: [
      "{ price: { $gt: 100, $lt: 500 } }",
      "{ price: { $in: [100, 500] } }",
      "{ price: { $gte: 100, $lte: 500 } }",
      "{ price: { $eq: [100, 500] } }"
    ],
    correctIndex: 2,
    explanation: "`$gte` (greater than or equal) and `$lte` (less than or equal) perform inclusive range matching."
  },
  {
    id: "mern-basic-mcq-007",
    number: 7,
    refQuestionId: "mern-basic-007",
    topic: "MongoDB Fundamentals",
    question: "When must you use explicit `$and` instead of comma-separated fields in a MongoDB query object?",
    options: [
      "Whenever you query more than two fields",
      "When combining multiple clauses that share the same object key, such as two `$or` conditions",
      "Whenever you use `findOne()` instead of `find()`",
      "Only when querying `_id` fields"
    ],
    correctIndex: 1,
    explanation: "JavaScript objects cannot have duplicate keys; explicit `$and: [...]` is needed when combining multiple `$or` expressions or constraints on the same key."
  },
  {
    id: "mern-basic-mcq-008",
    number: 8,
    refQuestionId: "mern-basic-008",
    topic: "MongoDB Fundamentals",
    question: "Which MongoDB update operator atomically increases a numeric field by a given amount?",
    options: [
      "$add",
      "$push",
      "$set",
      "$inc"
    ],
    correctIndex: 3,
    explanation: "`$inc` atomically increments (or decrements with negative numbers) numeric fields without read-modify-write race conditions."
  },
  {
    id: "mern-basic-mcq-009",
    number: 9,
    refQuestionId: "mern-basic-009",
    topic: "MongoDB Fundamentals",
    question: "How does `replaceOne()` differ from `updateOne()` in MongoDB?",
    options: [
      "`replaceOne()` updates only specified fields while preserving all other fields",
      "`replaceOne()` overwrites the entire document (except `_id`), removing omitted fields",
      "`replaceOne()` generates a new `_id` for the document",
      "`replaceOne()` modifies multiple matching documents at once"
    ],
    correctIndex: 1,
    explanation: "`replaceOne()` takes a full replacement document without update operators and replaces everything except the immutable `_id`."
  },
  {
    id: "mern-basic-mcq-010",
    number: 10,
    refQuestionId: "mern-basic-011",
    topic: "MongoDB Fundamentals",
    question: "What does passing `{ upsert: true }` alongside `$setOnInsert` do in `updateOne()`?",
    options: [
      "Deletes duplicate documents before updating",
      "Applies `$setOnInsert` fields only if no matching document exists and a new document is inserted",
      "Throws an error if the document already exists",
      "Forces an update on every document in the collection"
    ],
    correctIndex: 1,
    explanation: "With `upsert: true`, `$setOnInsert` initializes fields exclusively when MongoDB creates a brand-new document on a miss."
  },
  {
    id: "mern-basic-mcq-011",
    number: 11,
    refQuestionId: "mern-basic-012",
    topic: "MongoDB Fundamentals",
    question: "Which method returns an approximate total document count in O(1) time from collection metadata?",
    options: [
      "estimatedDocumentCount()",
      "countDocuments()",
      "distinct('_id').length",
      "find({}).size()"
    ],
    correctIndex: 0,
    explanation: "`estimatedDocumentCount()` reads collection metadata instantly without scanning documents or accepting a filter."
  },
  {
    id: "mern-basic-mcq-012",
    number: 12,
    refQuestionId: "mern-basic-013",
    topic: "MongoDB Fundamentals",
    question: "In what order does MongoDB execute `.limit(5).skip(10).sort({ createdAt: -1 })` on a cursor?",
    options: [
      "limit -> skip -> sort",
      "skip -> limit -> sort",
      "sort -> skip -> limit",
      "The exact order chained in JavaScript"
    ],
    correctIndex: 2,
    explanation: "Regardless of JavaScript method chaining order, MongoDB always applies `sort` first, then `skip`, then `limit`."
  },
  {
    id: "mern-basic-mcq-013",
    number: 13,
    refQuestionId: "mern-basic-014",
    topic: "MongoDB Fundamentals",
    question: "Why should unbounded one-to-many data (such as millions of log events or comments) be referenced rather than embedded in one document?",
    options: [
      "MongoDB cannot query fields inside embedded arrays",
      "Embedded arrays cannot contain ObjectIds",
      "A single MongoDB BSON document cannot exceed 16 MB",
      "Embedded documents cannot be updated with `$set`"
    ],
    correctIndex: 2,
    explanation: "MongoDB enforces a strict 16 MB maximum BSON document size, so unboundedly growing data must live in referenced documents."
  },
  {
    id: "mern-basic-mcq-014",
    number: 14,
    refQuestionId: "mern-basic-015",
    topic: "MongoDB Fundamentals",
    question: "Which operator adds `'mern'` to a `tags` array ONLY if `'mern'` is not already in the array?",
    options: [
      "$push",
      "$append",
      "$set",
      "$addToSet"
    ],
    correctIndex: 3,
    explanation: "`$addToSet` inserts an element into an array only if it does not already exist, preventing duplicates."
  },
  {
    id: "mern-basic-mcq-015",
    number: 15,
    refQuestionId: "mern-basic-017",
    topic: "MongoDB Fundamentals",
    question: "What does `$elemMatch` guarantee in the following MongoDB query?",
    code: `db.orders.find({
  items: { $elemMatch: { sku: "PEN", qty: { $gte: 5 } } }
})`,
    language: "javascript",
    options: [
      "One array element has `sku: 'PEN'` while a different element may have `qty >= 5`",
      "A single element inside `items` satisfies both `sku: 'PEN'` and `qty >= 5` simultaneously",
      "Every single element in `items` has `sku: 'PEN'`",
      "Only the first element of `items` is checked"
    ],
    correctIndex: 1,
    explanation: "`$elemMatch` ensures all specified conditions match the same single array element rather than across different elements."
  },
  {
    id: "mern-basic-mcq-016",
    number: 16,
    refQuestionId: "mern-basic-020",
    topic: "MongoDB Fundamentals",
    question: "What documents does `db.users.find({ deletedAt: null })` match in MongoDB?",
    options: [
      "Only documents that explicitly have `deletedAt: null`",
      "Only documents missing the `deletedAt` field",
      "Both documents with `deletedAt: null` AND documents missing the `deletedAt` field",
      "No documents, because `null` requires `$eq`"
    ],
    correctIndex: 2,
    explanation: "Equality matching `null` matches both explicit `null` values and documents where the field does not exist; use `$type: 'null'` to match only explicit nulls."
  },
  {
    id: "mern-basic-mcq-017",
    number: 17,
    refQuestionId: "mern-basic-021",
    topic: "MongoDB Fundamentals",
    question: "What option returns the modified document (after the update) from MongoDB's native `findOneAndUpdate()`?",
    options: [
      "{ returnDocument: 'after' }",
      "{ afterUpdate: true }",
      "{ projection: { updated: 1 } }",
      "{ upsert: true }"
    ],
    correctIndex: 0,
    explanation: "In the native MongoDB Node driver, `{ returnDocument: 'after' }` returns the post-update document instead of the pre-update snapshot."
  },
  {
    id: "mern-basic-mcq-018",
    number: 18,
    refQuestionId: "mern-basic-023",
    topic: "MongoDB Fundamentals",
    question: "Why is calling `ObjectId.isValid(str)` alone sometimes insufficient when validating a hex ID string?",
    options: [
      "`ObjectId.isValid()` is asynchronous and returns a Promise",
      "`ObjectId.isValid()` also returns `true` for any arbitrary 12-character string, not only 24-char hex strings",
      "`ObjectId.isValid()` throws a `BSONError` on invalid input instead of returning false",
      "`ObjectId.isValid()` only accepts uppercase hex characters"
    ],
    correctIndex: 1,
    explanation: "`ObjectId.isValid('hello1234567')` returns `true` because 12-byte strings are valid raw bytes; checking `new ObjectId(id).toString() === id` enforces 24-char hex."
  },
  {
    id: "mern-basic-mcq-019",
    number: 19,
    refQuestionId: "mern-basic-022",
    topic: "MongoDB Fundamentals",
    question: "What does `db.collection('products').distinct('category')` return?",
    options: [
      "A cursor of full product documents sorted by category",
      "The total count of categories as an integer",
      "An array of unique values found in the `category` field",
      "A new collection containing deduplicated products"
    ],
    correctIndex: 2,
    explanation: "`distinct()` returns an array of unique values for the specified field across matching documents."
  },
  {
    id: "mern-basic-mcq-020",
    number: 20,
    refQuestionId: "mern-basic-016",
    topic: "MongoDB Fundamentals",
    question: "Which syntax correctly queries a nested field `city` inside an embedded `address` subdocument?",
    options: [
      "{ address->city: 'Pune' }",
      "{ 'address.city': 'Pune' }",
      "{ address: { city: 'Pune' } } regardless of other address fields",
      "{ address[city]: 'Pune' }"
    ],
    correctIndex: 1,
    explanation: "Quoted dot notation (`'address.city'`) queries a nested property without requiring an exact full-subdocument object match."
  },
  {
    id: "mern-basic-mcq-021",
    number: 21,
    refQuestionId: "mern-basic-028",
    topic: "Express Basics",
    question: "Given the route below and a request to `GET /api/posts/99?draft=true`, what are `req.params.id` and `req.query.draft`?",
    code: `app.get("/api/posts/:id", (req, res) => {
  res.json({ id: req.params.id, draft: req.query.draft });
});`,
    language: "javascript",
    options: [
      "id: 99 (number), draft: true (boolean)",
      "id: '99' (string), draft: 'true' (string)",
      "id: undefined, draft: 'true'",
      "id: '99', draft: undefined"
    ],
    correctIndex: 1,
    explanation: "URL path parameters (`req.params`) and query strings (`req.query`) are parsed as strings by default in Express."
  },
  {
    id: "mern-basic-mcq-022",
    number: 22,
    refQuestionId: "mern-basic-029",
    topic: "Express Basics",
    question: "Why might `req.body` be `undefined` inside an Express `POST` route handler?",
    options: [
      "Express only populates `req.body` on `PUT` requests",
      "No body-parsing middleware like `app.use(express.json())` was registered before the route",
      "`req.body` is only available when `express.static()` is enabled",
      "The route forgot to call `next()`"
    ],
    correctIndex: 1,
    explanation: "Express leaves request streams unparsed until middleware such as `express.json()` parses the JSON payload into `req.body`."
  },
  {
    id: "mern-basic-mcq-023",
    number: 23,
    refQuestionId: "mern-basic-030",
    topic: "Express Basics",
    question: "What happens if an Express middleware modifies `req` and forgets both `next()` and `res.send()`/`res.json()`?",
    options: [
      "Express automatically calls `next()` after 100 ms",
      "Express returns a `204 No Content` response automatically",
      "The client request hangs indefinitely until it times out",
      "Express throws a synchronous `MiddlewareError`"
    ],
    correctIndex: 2,
    explanation: "Without calling `next()` or ending the response, Express never advances the pipeline and the HTTP request hangs."
  },
  {
    id: "mern-basic-mcq-024",
    number: 24,
    refQuestionId: "mern-basic-032",
    topic: "Express Basics",
    question: "Which HTTP status code is most appropriate when an Express `POST` endpoint successfully creates a new resource and returns it?",
    options: [
      "200 OK",
      "204 No Content",
      "201 Created",
      "302 Found"
    ],
    correctIndex: 2,
    explanation: "`201 Created` specifically indicates that the request succeeded and resulted in a new resource being created."
  },
  {
    id: "mern-basic-mcq-025",
    number: 25,
    refQuestionId: "mern-basic-034",
    topic: "Express Basics",
    question: "What happens when a client requests `GET /api/users/me` with the route order below?",
    code: `app.get("/api/users/:id", (req, res) => res.json({ route: "byId", id: req.params.id }));
app.get("/api/users/me", (req, res) => res.json({ route: "me" }));`,
    language: "javascript",
    options: [
      "Express matches `/api/users/me` because static routes have higher priority",
      "Express matches `/api/users/:id` with `req.params.id === 'me'`",
      "Express throws a route collision error on startup",
      "Express executes both handlers and merges the JSON"
    ],
    correctIndex: 1,
    explanation: "Express matches routes top-to-bottom in registration order, so `/api/users/:id` captures `'me'` before the second route is reached."
  },
  {
    id: "mern-basic-mcq-026",
    number: 26,
    refQuestionId: "mern-basic-036",
    topic: "Express Basics",
    question: "How does `app.use('/api', handler)` differ from `app.get('/api', handler)`?",
    options: [
      "`app.use('/api', ...)` matches all HTTP methods and any path prefixed with `/api`, while `app.get('/api', ...)` matches only GET `/api`",
      "`app.use()` only runs for `POST` and `PUT` requests",
      "`app.get()` matches all subpaths like `/api/users` automatically",
      "There is no difference; they are aliases"
    ],
    correctIndex: 0,
    explanation: "`app.use()` performs prefix matching across every HTTP method, whereas `app.get()` matches exact paths for GET requests only."
  },
  {
    id: "mern-basic-mcq-027",
    number: 27,
    refQuestionId: "mern-basic-038",
    topic: "Express Basics",
    question: "Which HTTP method is NOT idempotent according to HTTP semantics?",
    options: [
      "GET",
      "PUT",
      "DELETE",
      "POST"
    ],
    correctIndex: 3,
    explanation: "Repeating identical `POST` requests typically creates multiple resources or side effects, whereas `GET`, `PUT`, and `DELETE` are idempotent."
  },
  {
    id: "mern-basic-mcq-028",
    number: 28,
    refQuestionId: "mern-basic-039",
    topic: "Express Basics",
    question: "Why does a React app on `http://localhost:5173` calling `http://localhost:5000/api/todos` trigger a CORS error unless configured?",
    options: [
      "Express blocks all requests from Vite by default",
      "Different ports constitute different origins under the browser's Same-Origin Policy",
      "HTTP `localhost` is encrypted with different TLS certificates",
      "Node.js rejects requests missing a `User-Agent` header"
    ],
    correctIndex: 1,
    explanation: "An origin is protocol + host + port; differing ports (`5173` vs `5000`) require `Access-Control-Allow-Origin` headers from Express."
  },
  {
    id: "mern-basic-mcq-029",
    number: 29,
    refQuestionId: "mern-basic-041",
    topic: "Express Basics",
    question: "How does Express recognize that a middleware function is an error-handling middleware?",
    options: [
      "Its function name must be `errorHandler`",
      "It is registered with `app.error(...)` instead of `app.use(...)`",
      "It declares exactly four parameters: `(err, req, res, next)`",
      "It returns a rejected Promise"
    ],
    correctIndex: 2,
    explanation: "Express checks `fn.length === 4` (`(err, req, res, next)`) to distinguish error-handling middleware from normal middleware."
  },
  {
    id: "mern-basic-mcq-030",
    number: 30,
    refQuestionId: "mern-basic-042",
    topic: "Express Basics",
    question: "What error occurs in the route below when `!user` is true?",
    code: `app.get("/api/user", (req, res) => {
  const user = null;
  if (!user) {
    res.status(404).json({ error: "Not found" });
  }
  res.json(user);
});`,
    language: "javascript",
    options: [
      "ReferenceError: user is not defined",
      "ERR_HTTP_HEADERS_SENT: Cannot set headers after they are sent to the client",
      "SyntaxError: Unexpected end of JSON input",
      "404 is ignored and only `null` is sent"
    ],
    correctIndex: 1,
    explanation: "Missing `return` before `res.status(404).json(...)` lets execution fall through to `res.json(user)`, triggering `ERR_HTTP_HEADERS_SENT`."
  },
  {
    id: "mern-basic-mcq-031",
    number: 31,
    refQuestionId: "mern-basic-045",
    topic: "Express Basics",
    question: "In Express 4, what happens if an `async` route handler throws an error without a `try/catch` calling `next(err)`?",
    options: [
      "Express 4 automatically forwards it to the 4-argument error middleware",
      "It returns `400 Bad Request` automatically",
      "The rejected promise goes unhandled by Express 4 and the request hangs",
      "Express restarts the server gracefully"
    ],
    correctIndex: 2,
    explanation: "Express 4 ignores returned rejected promises from async handlers unless caught and passed to `next(err)`; Express 5 handles them natively."
  },
  {
    id: "mern-basic-mcq-032",
    number: 32,
    refQuestionId: "mern-basic-040",
    topic: "Express Basics",
    question: "Which Express method reads an incoming HTTP request header case-insensitively?",
    options: [
      "req.get('Authorization')",
      "res.get('Authorization')",
      "req.param('Authorization')",
      "req.headerVal('Authorization')"
    ],
    correctIndex: 0,
    explanation: "`req.get(headerName)` looks up request headers case-insensitively."
  },
  {
    id: "mern-basic-mcq-033",
    number: 33,
    refQuestionId: "mern-basic-046",
    topic: "Express Basics",
    question: "Why should you enable `app.set('trust proxy', 1)` when running Express behind Nginx or Render?",
    options: [
      "To enable HTTP/3 QUIC inside Node.js",
      "So `req.ip` and `req.secure` read `X-Forwarded-*` headers from the reverse proxy instead of the proxy's local IP",
      "To bypass CORS checks in production",
      "To cache static files inside Nginx memory"
    ],
    correctIndex: 1,
    explanation: "Enabling `trust proxy` instructs Express to trust `X-Forwarded-For` and `X-Forwarded-Proto` set by the upstream proxy."
  },
  {
    id: "mern-basic-mcq-034",
    number: 34,
    refQuestionId: "mern-basic-047",
    topic: "Express Basics",
    question: "Inside a router mounted via `app.use('/api/v1/items', itemsRouter)`, what is `req.url` vs `req.originalUrl` for `GET /api/v1/items/42`?",
    options: [
      "Both equal `/api/v1/items/42`",
      "`req.url` is `/42` and `req.originalUrl` is `/api/v1/items/42`",
      "`req.url` is `/api/v1/items/42` and `req.originalUrl` is `/42`",
      "`req.url` is `42` without a leading slash"
    ],
    correctIndex: 1,
    explanation: "`req.url` is rewritten relative to the current router mount path (`/42`), whereas `req.originalUrl` keeps the full incoming URL."
  },
  {
    id: "mern-basic-mcq-035",
    number: 35,
    refQuestionId: "mern-basic-050",
    topic: "Express Basics",
    question: "Why do MERN backends commonly define `app` in `app.js` and call `app.listen()` in `server.js`?",
    options: [
      "ES Modules forbid calling `app.listen()` in the same file as `express()`",
      "Integration tests (like Supertest) can import `app` directly without binding a port",
      "MongoDB requires `app.listen()` to run in a child process",
      "It doubles Node's event loop thread count"
    ],
    correctIndex: 1,
    explanation: "Separating `app` export from `listen()` allows Supertest and test runners to invoke routes cleanly without port conflicts."
  },
  {
    id: "mern-basic-mcq-036",
    number: 36,
    refQuestionId: "mern-basic-054",
    topic: "React Fundamentals",
    question: "Which JSX attribute replaces the HTML `for` attribute on a `<label>` element?",
    options: [
      "labelFor",
      "targetId",
      "htmlFor",
      "forInput"
    ],
    correctIndex: 2,
    explanation: "Because `for` is a reserved JavaScript keyword, JSX uses `htmlFor` on `<label>` elements."
  },
  {
    id: "mern-basic-mcq-037",
    number: 37,
    refQuestionId: "mern-basic-056",
    topic: "React Fundamentals",
    question: "What happens if you name a React component `userCard` (lowercase) and render `<userCard />` in JSX?",
    options: [
      "React renders it identically to `<UserCard />`",
      "JSX compiles it as a literal `'userCard'` HTML tag string instead of calling the function",
      "Vite refuses to bundle lowercase function names",
      "React automatically converts the first letter to uppercase"
    ],
    correctIndex: 1,
    explanation: "JSX treats lowercase tag names as built-in HTML/SVG element strings and PascalCase names as JavaScript component references."
  },
  {
    id: "mern-basic-mcq-038",
    number: 38,
    refQuestionId: "mern-basic-059",
    topic: "React Fundamentals",
    question: "What value does `count` display after clicking the button once?",
    code: `function Counter() {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount((prev) => prev + 1);
  };
  return <button onClick={handleClick}>{count}</button>;
}`,
    language: "jsx",
    options: [
      "1",
      "2",
      "3",
      "0"
    ],
    correctIndex: 1,
    explanation: "The first two calls both queue `0 + 1` (`1`), and the functional updater `prev => prev + 1` receives that queued `1` and sets `2`."
  },
  {
    id: "mern-basic-mcq-039",
    number: 39,
    refQuestionId: "mern-basic-060",
    topic: "React Fundamentals",
    question: "Why does `items.push(newItem); setItems(items);` fail to update the UI in React?",
    options: [
      "`Array.prototype.push` is disabled in React StrictMode",
      "React checks state changes with `Object.is()`, and mutating in place keeps the same array reference",
      "`setItems` only accepts strings or numbers",
      "Arrays must be stored in `useRef` instead of `useState`"
    ],
    correctIndex: 1,
    explanation: "Because `items` has the exact same object reference before and after `.push()`, React's `Object.is()` check skips re-rendering."
  },
  {
    id: "mern-basic-mcq-040",
    number: 40,
    refQuestionId: "mern-basic-062",
    topic: "React Fundamentals",
    question: "What does `{notifications.length && <Badge count={notifications.length} />}` render when `notifications` is `[]`?",
    options: [
      "Nothing at all",
      "The text `0` on the screen",
      "`<Badge count={0} />`",
      "A runtime TypeError"
    ],
    correctIndex: 1,
    explanation: "`0 && <Badge />` evaluates to the number `0`, which React renders as visible text; use `notifications.length > 0 && ...` instead."
  },
  {
    id: "mern-basic-mcq-041",
    number: 41,
    refQuestionId: "mern-basic-063",
    topic: "React Fundamentals",
    question: "Why is using the array `index` as a React `key` problematic when items can be deleted or reordered?",
    options: [
      "React throws a syntax error if `key` is a number",
      "Indices shift after deletions/reorders, causing React to pair existing component state with the wrong data item",
      "Array indices cannot be passed to `<li>` elements",
      "Using index keys disables `useEffect`"
    ],
    correctIndex: 1,
    explanation: "Because keys identify elements across renders, shifting indices misalign DOM elements and local input/component state with the wrong items."
  },
  {
    id: "mern-basic-mcq-042",
    number: 42,
    refQuestionId: "mern-basic-064",
    topic: "React Fundamentals",
    question: "Which property defines a 'controlled' `<input>` in React?",
    options: [
      "Passing `defaultValue` without `onChange`",
      "Binding `value` to React state and updating it via `onChange`",
      "Attaching a `useRef` to read `ref.current.value` on submit",
      "Setting `readOnly={true}` on the input"
    ],
    correctIndex: 1,
    explanation: "A controlled input derives its displayed `value` directly from React state and updates that state in `onChange`."
  },
  {
    id: "mern-basic-mcq-043",
    number: 43,
    refQuestionId: "mern-basic-065",
    topic: "React Fundamentals",
    question: "In a multi-field form handler `setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))`, what must each `<input>` define?",
    options: [
      "A unique `key` prop matching the state key",
      "A `name` attribute matching its corresponding key in the `form` state object",
      "A `data-field` attribute",
      "A separate `useRef`"
    ],
    correctIndex: 1,
    explanation: "Computed property `[e.target.name]` relies on each input's `name` attribute matching the corresponding state object key."
  },
  {
    id: "mern-basic-mcq-044",
    number: 44,
    refQuestionId: "mern-basic-068",
    topic: "React Fundamentals",
    question: "When does a `useEffect(fn)` with NO second argument (no dependency array) execute?",
    options: [
      "Only once on initial mount",
      "Never—React ignores effects without a dependency array",
      "After every single render (initial mount and every re-render)",
      "Only right before the component unmounts"
    ],
    correctIndex: 2,
    explanation: "Omitting the dependency array causes `useEffect` to run after every committed render; pass `[]` to run only on mount."
  },
  {
    id: "mern-basic-mcq-045",
    number: 45,
    refQuestionId: "mern-basic-069",
    topic: "React Fundamentals",
    question: "When does React invoke the cleanup function returned from `useEffect`?",
    options: [
      "Only when the browser tab closes",
      "Before re-running the effect for changed dependencies and when the component unmounts",
      "Immediately before the first render",
      "Only when an error is thrown inside the effect"
    ],
    correctIndex: 1,
    explanation: "React runs the previous effect's cleanup before executing the effect again on dependency changes and once on component unmount."
  },
  {
    id: "mern-basic-mcq-046",
    number: 46,
    refQuestionId: "mern-basic-070",
    topic: "React Fundamentals",
    question: "Why does a `useEffect(..., [])` log twice on mount locally in a Vite React app?",
    options: [
      "Express is sending two responses",
      "`<React.StrictMode>` intentionally mounts, cleans up, and remounts components in development to expose missing cleanups",
      "React 18+ always runs every effect twice in production and development",
      "`[]` means run twice per mount"
    ],
    correctIndex: 1,
    explanation: "StrictMode performs a mount -> cleanup -> remount stress check in development only; production builds run mount effects once."
  },
  {
    id: "mern-basic-mcq-047",
    number: 47,
    refQuestionId: "mern-basic-073",
    topic: "React Fundamentals",
    question: "When must you write `<React.Fragment key={id}>` instead of the shorthand `<>...</>`?",
    options: [
      "Whenever a Fragment contains more than two children",
      "Inside `.map()` loops when you need to pass a `key` prop to the Fragment",
      "Whenever you use Tailwind CSS classes",
      "In React 19, `<>` was removed"
    ],
    correctIndex: 1,
    explanation: "The `<>...</>` shorthand does not accept attributes or props, so keyed Fragments require `<Fragment key={...}>`."
  },
  {
    id: "mern-basic-mcq-048",
    number: 48,
    refQuestionId: "mern-basic-078",
    topic: "React Fundamentals",
    question: "What common bug exists in this `fetch` effect?",
    code: `useEffect(() => {
  fetch("/api/profile")
    .then((res) => res.json())
    .then(setProfile)
    .catch((err) => setError(err.message));
}, []);`,
    language: "jsx",
    options: [
      "`fetch` cannot be called inside `useEffect`",
      "`fetch` does not reject on HTTP `404` or `500` responses unless `if (!res.ok) throw ...` is checked",
      "`setProfile` cannot be passed directly to `.then()`",
      "Empty dependency array `[]` disables `.catch()`"
    ],
    correctIndex: 1,
    explanation: "`fetch()` only rejects on network failures; HTTP 4xx/5xx responses resolve normally with `res.ok === false`."
  },
  {
    id: "mern-basic-mcq-049",
    number: 49,
    refQuestionId: "mern-basic-079",
    topic: "React Fundamentals",
    question: "Why should you NOT write `useEffect(async () => { ... }, [])`?",
    options: [
      "JavaScript forbids `async` inside arrow functions",
      "An `async` function returns a Promise, whereas `useEffect` expects either `undefined` or a synchronous cleanup function",
      "`await` blocks the browser DOM permanently inside `useEffect`",
      "`async` functions cannot access React state"
    ],
    correctIndex: 1,
    explanation: "`useEffect` treats any non-undefined return value as a cleanup function, not a Promise; define an inner `async` function and call it instead."
  },
  {
    id: "mern-basic-mcq-050",
    number: 50,
    refQuestionId: "mern-basic-077",
    topic: "React Fundamentals",
    question: "Given `items` state in a shopping cart, what is the best way to compute `totalPrice`?",
    options: [
      "Create a second `useState(0)` and sync it inside `useEffect` whenever `items` changes",
      "Compute `const totalPrice = items.reduce(...)` directly during render",
      "Store `totalPrice` in `window.localStorage` on every render",
      "Ask Express to compute `items.length` via `POST /total`"
    ],
    correctIndex: 1,
    explanation: "Values derivable from existing props/state should be computed inline during render rather than duplicated into extra `useState` + `useEffect`."
  },
  {
    id: "mern-basic-mcq-051",
    number: 51,
    refQuestionId: "mern-basic-053",
    topic: "React Fundamentals",
    question: "How does React update the browser DOM when component state changes?",
    options: [
      "It builds a new Virtual DOM tree, diffs it against the previous tree, and applies minimal real DOM updates",
      "It wipes `document.body.innerHTML` and rebuilds the entire page from scratch",
      "It sends the JSX to Express to re-render on the server",
      "It mutates every DOM node synchronously on every keystroke without diffing"
    ],
    correctIndex: 0,
    explanation: "React diffs the updated Virtual DOM tree against the previous snapshot (reconciliation) and commits only the minimal DOM mutations."
  },
  {
    id: "mern-basic-mcq-052",
    number: 52,
    refQuestionId: "mern-basic-055",
    topic: "React Fundamentals",
    question: "Why can you write `{isLoggedIn ? <Dashboard /> : <Login />}` inside JSX curly braces, but NOT `{if (isLoggedIn) ...}`?",
    options: [
      "React blocks `if` keywords inside `.jsx` files completely",
      "JSX is compiled to JavaScript strictly in lowercase",
      "JSX curly braces only accept expressions that evaluate to a value, whereas `if` is a statement",
      "Ternaries execute asynchronously while `if` blocks the Virtual DOM"
    ],
    correctIndex: 2,
    explanation: "Expressions inside `{}` become arguments to JSX runtime calls, so statements like `if/else` or `for` cannot sit directly inside `{}`."
  },
  {
    id: "mern-basic-mcq-053",
    number: 53,
    refQuestionId: "mern-basic-057",
    topic: "React Fundamentals",
    question: "Which statement accurately describes `props` vs `state` in React?",
    options: [
      "Props are mutable by the child; state is read-only",
      "Both props and state trigger automatic Express API calls when updated",
      "State is passed down from parent components; props are created internally",
      "Props are read-only inputs passed from parent to child; state is internal mutable data owned by the component"
    ],
    correctIndex: 3,
    explanation: "Props flow one-way from parent to child and are immutable to the child, whereas state is internal to the component."
  },
  {
    id: "mern-basic-mcq-054",
    number: 54,
    refQuestionId: "mern-basic-058",
    topic: "React Fundamentals",
    question: "What will `<Card title=\"Notes\"><p>Hello</p></Card>` pass as `props.children` inside `Card`?",
    options: [
      "The `<p>Hello</p>` React element",
      "The string `'Notes'`",
      "An array containing both `title` and `<p>`",
      "`undefined` unless explicitly passed as a `children` attribute"
    ],
    correctIndex: 0,
    explanation: "Any JSX nested between a component's opening and closing tags is automatically provided as `props.children`."
  },
  {
    id: "mern-basic-mcq-055",
    number: 55,
    refQuestionId: "mern-basic-061",
    topic: "React Fundamentals",
    question: "In React 18+, what happens when two `setState` calls run inside a `setTimeout` or `fetch().then()` callback?",
    options: [
      "React renders twice—once per `setState` call",
      "React throws a warning about async state updates",
      "React automatically batches both updates into a single re-render",
      "Only the first `setState` call takes effect"
    ],
    correctIndex: 2,
    explanation: "React 18+ introduced automatic batching across Promises, timeouts, and native event handlers, coalescing updates into one render."
  },
  {
    id: "mern-basic-mcq-056",
    number: 56,
    refQuestionId: "mern-basic-066",
    topic: "React Fundamentals",
    question: "What happens if you omit `e.preventDefault()` inside a React `<form onSubmit={handleSubmit}>` handler?",
    options: [
      "React prevents form submission automatically in StrictMode",
      "Nothing happens; `onSubmit` won't fire at all",
      "The browser performs a full-page reload/navigation and resets React state",
      "Express rejects the request with `405 Method Not Allowed`"
    ],
    correctIndex: 2,
    explanation: "Native HTML form submission reloads/navigates the page unless `e.preventDefault()` cancels the browser default action."
  },
  {
    id: "mern-basic-mcq-057",
    number: 57,
    refQuestionId: "mern-basic-071",
    topic: "React Fundamentals",
    question: "Two sibling components `<FilterInput />` and `<UserTable />` need to share the same `searchText`. What is the idiomatic React solution?",
    options: [
      "Lift `searchText` state up to their closest common parent and pass value/callback props down",
      "Store `searchText` in a global `window.searchText` variable",
      "Mutate `UserTable`'s DOM directly from `FilterInput`",
      "Duplicate `useState` in both siblings and sync via `localStorage` polling"
    ],
    correctIndex: 0,
    explanation: "Lifting shared state to the nearest common parent preserves one-way data flow and keeps sibling components synchronized."
  },
  {
    id: "mern-basic-mcq-058",
    number: 58,
    refQuestionId: "mern-basic-072",
    topic: "React Fundamentals",
    question: "What is 'prop drilling' in a React component tree?",
    options: [
      "Validating prop types at runtime",
      "Calling `setState` inside a child component",
      "Passing props through multiple intermediate components that don't use them just to reach a deep child",
      "Spreading `{...props}` onto a native `<input>`"
    ],
    correctIndex: 2,
    explanation: "Prop drilling threads data through layers of intermediary components that have no direct use for those props."
  },
  {
    id: "mern-basic-mcq-059",
    number: 59,
    refQuestionId: "mern-basic-074",
    topic: "React Fundamentals",
    question: "Which inline `style` prop syntax is valid in JSX?",
    options: [
      "style=\"background-color: red; padding: 12px\"",
      "style={{ \"background-color\": \"red\", padding: \"12\" }}",
      "style=[backgroundColor: \"red\", padding: 12]",
      "style={{ backgroundColor: \"red\", padding: 12 }}"
    ],
    correctIndex: 3,
    explanation: "JSX `style` accepts a JavaScript object with camelCased CSS property names (`backgroundColor`) and numeric px or string values."
  },
  {
    id: "mern-basic-mcq-060",
    number: 60,
    refQuestionId: "mern-basic-075",
    topic: "React Fundamentals",
    question: "What is the recommended way to assign default prop values to a React functional component?",
    options: [
      "Using ES6 default parameter values when destructuring props in the function signature",
      "Attaching `MyComponent.defaultProps = { ... }`",
      "Mutating `props.variant = 'primary'` inside the component body",
      "Using `useEffect` to initialize missing props"
    ],
    correctIndex: 0,
    explanation: "ES6 destructuring defaults (`function Button({ size = 'md' })`) are standard JS and replace deprecated function `defaultProps`."
  },
  {
    id: "mern-basic-mcq-061",
    number: 61,
    refQuestionId: "mern-basic-076",
    topic: "React Fundamentals",
    question: "What does the following React component trigger?",
    code: `function BrokenCounter() {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(n + 1);
  }, [n]);
  return <p>{n}</p>;
}`,
    language: "jsx",
    options: [
      "It renders `1` once and stops",
      "It renders `0` forever without updating",
      "An infinite re-render loop because updating `n` re-triggers the effect depending on `n`",
      "A syntax error because `setN` cannot be inside `useEffect`"
    ],
    correctIndex: 2,
    explanation: "Updating `n` causes a re-render with a new `n`, which triggers the `[n]` effect again endlessly."
  },
  {
    id: "mern-basic-mcq-062",
    number: 62,
    refQuestionId: "mern-basic-067",
    topic: "React Fundamentals",
    question: "Why does React wrap native browser events in a `SyntheticEvent`?",
    options: [
      "To convert all events into WebSocket messages",
      "To guarantee only one click listener can exist per page",
      "To bypass browser `preventDefault()` behavior",
      "To provide a consistent cross-browser event API integrated with React's event delegation"
    ],
    correctIndex: 3,
    explanation: "`SyntheticEvent` normalizes event properties/methods across browsers and works seamlessly with React's root delegation."
  },
  {
    id: "mern-basic-mcq-063",
    number: 63,
    refQuestionId: "mern-basic-080",
    topic: "Node.js & REST Fundamentals",
    question: "Which two core technologies power Node.js's JavaScript execution and asynchronous non-blocking I/O?",
    options: [
      "V8 JavaScript engine and `libuv`",
      "SpiderMonkey and Apache HTTPd",
      "Deno Core and PostgreSQL",
      "WebKit and JVM threads"
    ],
    correctIndex: 0,
    explanation: "Node.js combines Google's V8 engine for JS execution with the `libuv` C library for the event loop and async I/O."
  },
  {
    id: "mern-basic-mcq-064",
    number: 64,
    refQuestionId: "mern-basic-081",
    topic: "Node.js & REST Fundamentals",
    question: "How do you enable standard ES Module (`import`/`export`) syntax for `.js` files in a Node.js project?",
    options: [
      "Run `npm run esm` once",
      "Pass `--commonjs=false` to Express",
      "Add `\"type\": \"module\"` in `package.json`",
      "Place all files inside a `/src` directory"
    ],
    correctIndex: 2,
    explanation: "Setting `\"type\": \"module\"` in `package.json` tells Node.js to treat `.js` files in that package scope as ES Modules."
  },
  {
    id: "mern-basic-mcq-065",
    number: 65,
    refQuestionId: "mern-basic-082",
    topic: "Node.js & REST Fundamentals",
    question: "What does `require('./math')` return when `math.js` contains the code below?",
    code: `// math.js (CommonJS)
exports = { add: (a, b) => a + b };`,
    language: "javascript",
    options: [
      "{ add: [Function: add] }",
      "An empty object `{}`, because reassigning `exports` breaks its link to `module.exports`",
      "`undefined`",
      "A `TypeError` at require time"
    ],
    correctIndex: 1,
    explanation: "CommonJS callers receive `module.exports`; reassigning the shorthand `exports` variable leaves `module.exports` as `{}`."
  },
  {
    id: "mern-basic-mcq-066",
    number: 66,
    refQuestionId: "mern-basic-083",
    topic: "Node.js & REST Fundamentals",
    question: "Which package belongs in `devDependencies` rather than `dependencies` for a MERN Express API?",
    options: [
      "`express`",
      "`mongoose`",
      "`jsonwebtoken`",
      "`vitest`"
    ],
    correctIndex: 3,
    explanation: "Test runners like `vitest`, linters, and build tools are only needed during development/CI and belong in `devDependencies`."
  },
  {
    id: "mern-basic-mcq-067",
    number: 67,
    refQuestionId: "mern-basic-084",
    topic: "Node.js & REST Fundamentals",
    question: "In `package.json`, which version range matches `\"express\": \"~4.19.2\"`?",
    options: [
      "`>=4.19.2 <4.20.0` (patch updates only)",
      "`>=4.19.2 <5.0.0` (minor and patch updates)",
      "Strictly `4.19.2` only",
      "`>=4.0.0 <5.0.0`"
    ],
    correctIndex: 0,
    explanation: "The tilde (`~`) permits patch-level updates (`4.19.x`), whereas caret (`^`) permits minor and patch updates within the major version."
  },
  {
    id: "mern-basic-mcq-068",
    number: 68,
    refQuestionId: "mern-basic-085",
    topic: "Node.js & REST Fundamentals",
    question: "Why is `npm ci` preferred over `npm install` inside CI/CD pipelines and Docker builds?",
    options: [
      "`npm ci` automatically upgrades all dependencies to their latest major versions",
      "`npm ci` skips installing `dependencies` and installs only `devDependencies`",
      "`npm ci` installs strictly from `package-lock.json` and fails if `package.json` and the lockfile are out of sync",
      "`npm ci` compiles JavaScript into native C++ binaries"
    ],
    correctIndex: 2,
    explanation: "`npm ci` guarantees deterministic, clean installations locked strictly to `package-lock.json`."
  },
  {
    id: "mern-basic-mcq-069",
    number: 69,
    refQuestionId: "mern-basic-086",
    topic: "Node.js & REST Fundamentals",
    question: "In Node 20.6+, how can you load variables from a `.env` file natively without installing `dotenv`?",
    options: [
      "`node --load-secrets server.js`",
      "`npm env-start server.js`",
      "`import '.env'` at line 1",
      "`node --env-file=.env server.js`"
    ],
    correctIndex: 3,
    explanation: "Node 20.6+ natively supports `--env-file=.env` to populate `process.env` before executing the entry script."
  },
  {
    id: "mern-basic-mcq-070",
    number: 70,
    refQuestionId: "mern-basic-087",
    topic: "Node.js & REST Fundamentals",
    question: "In a Node.js ES Module (`.mjs` or `\"type\": \"module\"`), what happens if you access `__dirname` directly without defining it?",
    options: [
      "ReferenceError: `__dirname` is not defined in ES module scope",
      "It returns `process.cwd()` automatically",
      "It returns `null`",
      "It returns the `file://` URL of the module"
    ],
    correctIndex: 0,
    explanation: "`__dirname` and `__filename` are CommonJS wrapper variables; ESM uses `import.meta.dirname` (Node 20.11+) or `fileURLToPath(import.meta.url)`."
  },
  {
    id: "mern-basic-mcq-071",
    number: 71,
    refQuestionId: "mern-basic-088",
    topic: "Node.js & REST Fundamentals",
    question: "What does `path.resolve('/app/src', '/public/logo.png')` evaluate to in Node.js (POSIX)?",
    options: [
      "`/app/src/public/logo.png`",
      "`app/src/public/logo.png`",
      "`/public/logo.png`",
      "`/app/public/logo.png`"
    ],
    correctIndex: 2,
    explanation: "`path.resolve()` resolves right-to-left and treats any segment beginning with `/` as an absolute root, resetting earlier segments."
  },
  {
    id: "mern-basic-mcq-072",
    number: 72,
    refQuestionId: "mern-basic-089",
    topic: "Node.js & REST Fundamentals",
    question: "Why should you avoid calling `fs.readFileSync()` inside an Express request handler?",
    options: [
      "`fs.readFileSync()` cannot read UTF-8 JSON files",
      "`fs.readFileSync()` automatically deletes the file after reading",
      "`fs.readFileSync()` blocks Node's single-threaded event loop, stalling all other concurrent requests",
      "`fs.readFileSync()` is deprecated in Node 20"
    ],
    correctIndex: 2,
    explanation: "Synchronous filesystem calls block the main JS thread until disk I/O finishes; use async `fs/promises` in request handlers."
  },
  {
    id: "mern-basic-mcq-073",
    number: 73,
    refQuestionId: "mern-basic-091",
    topic: "Node.js & REST Fundamentals",
    question: "When running `node seed.js --reset`, what is `process.argv[2]`?",
    options: [
      "`'--reset'`",
      "`'node'`",
      "`'seed.js'`",
      "`undefined`"
    ],
    correctIndex: 0,
    explanation: "`process.argv[0]` is the Node binary path, `[1]` is the script path, and user CLI arguments start at `process.argv[2]`."
  },
  {
    id: "mern-basic-mcq-074",
    number: 74,
    refQuestionId: "mern-basic-093",
    topic: "Node.js & REST Fundamentals",
    question: "What happens if an Express route runs a synchronous 3-second CPU loop (e.g., computing millions of hashes on the main thread)?",
    options: [
      "Node automatically moves the loop to a background thread",
      "Only that single user's request is delayed; other routes continue instantly",
      "The entire Node event loop freezes for 3 seconds, blocking all concurrent HTTP requests",
      "Express skips the loop and returns `503`"
    ],
    correctIndex: 2,
    explanation: "JavaScript runs on a single main thread per Node process, so CPU-heavy synchronous loops block every concurrent request."
  },
  {
    id: "mern-basic-mcq-075",
    number: 75,
    refQuestionId: "mern-basic-094",
    topic: "Node.js & REST Fundamentals",
    question: "What does `Buffer.from('hi', 'utf8').toString('base64')` do in Node.js?",
    options: [
      "Encrypts `'hi'` with AES-GCM",
      "Compresses `'hi'` with gzip",
      "Hashes `'hi'` with SHA-256",
      "Encodes the UTF-8 bytes of `'hi'` into a Base64 string (`'aGk='`)"
    ],
    correctIndex: 3,
    explanation: "`Buffer` provides built-in binary-to-text encodings such as `'base64'`, `'hex'`, and `'utf8'` (encoding is not encryption)."
  },
  {
    id: "mern-basic-mcq-076",
    number: 76,
    refQuestionId: "mern-basic-095",
    topic: "Node.js & REST Fundamentals",
    question: "What is the output of this Node.js snippet?",
    code: `const u = new URL("https://prepgram.dev/api/tracks?tier=basic&page=2");
console.log(u.searchParams.get("tier"), u.pathname);`,
    language: "javascript",
    options: [
      "`basic /api/tracks`",
      "`?tier=basic /tracks`",
      "`null /api/tracks?tier=basic`",
      "`basic https://prepgram.dev/api/tracks`"
    ],
    correctIndex: 0,
    explanation: "`URLSearchParams.get('tier')` returns `'basic'`, and `u.pathname` returns `'/api/tracks'` without the query string."
  },
  {
    id: "mern-basic-mcq-077",
    number: 77,
    refQuestionId: "mern-basic-096",
    topic: "Node.js & REST Fundamentals",
    question: "Which endpoint design best follows RESTful conventions for deleting order `42`?",
    options: [
      "`GET /api/deleteOrder?id=42`",
      "`POST /api/orders/delete/42`",
      "`DELETE /api/orders/42`",
      "`PUT /api/removeOrder/42`"
    ],
    correctIndex: 2,
    explanation: "REST models endpoints as plural resource nouns (`/api/orders/42`) and uses HTTP verbs (`DELETE`) to express the operation."
  },
  {
    id: "mern-basic-mcq-078",
    number: 78,
    refQuestionId: "mern-basic-097",
    topic: "Node.js & REST Fundamentals",
    question: "Which HTTP status code range indicates a client-side request error (bad input, unauthenticated, or not found)?",
    options: [
      "1xx",
      "2xx",
      "3xx",
      "4xx"
    ],
    correctIndex: 3,
    explanation: "`4xx` codes indicate client errors (`400`, `401`, `403`, `404`, `409`, `429`), while `5xx` indicates server-side failures."
  },
  {
    id: "mern-basic-mcq-079",
    number: 79,
    refQuestionId: "mern-basic-098",
    topic: "Node.js & REST Fundamentals",
    question: "What does `JSON.stringify({ a: 1, b: undefined, c: () => 2 })` return?",
    options: [
      `'{"a":1,"b":null,"c":null}'`,
      "Throws a `TypeError` because functions are not serializable",
      `'{"a":1}'`,
      `'{"a":1,"b":"undefined"}'`
    ],
    correctIndex: 2,
    explanation: "`JSON.stringify()` silently omits object properties whose values are `undefined`, functions, or Symbols."
  },
  {
    id: "mern-basic-mcq-080",
    number: 80,
    refQuestionId: "mern-basic-099",
    topic: "Node.js & REST Fundamentals",
    question: "Which built-in Node CLI flag restarts your server automatically on file changes without `nodemon`?",
    options: [
      "`node --watch server.js`",
      "`node --reload server.js`",
      "`node --hot server.js`",
      "`node --daemon server.js`"
    ],
    correctIndex: 0,
    explanation: "Node 18.11+ provides `--watch` natively to restart processes when watched modules change."
  },
  {
    id: "mern-basic-mcq-081",
    number: 81,
    refQuestionId: "mern-basic-101",
    topic: "Node.js & REST Fundamentals",
    question: "Which built-in Node.js function generates a standard v4 UUID with zero npm packages?",
    options: [
      "`Math.randomUUID()`",
      "`Buffer.uuid()`",
      "`crypto.randomUUID()` from `node:crypto`",
      "`os.machineUUID()`"
    ],
    correctIndex: 2,
    explanation: "`randomUUID()` in `node:crypto` generates cryptographically random RFC 4122 v4 UUID strings natively."
  },
  {
    id: "mern-basic-mcq-082",
    number: 82,
    refQuestionId: "mern-basic-102",
    topic: "Node.js & REST Fundamentals",
    question: "When does a browser automatically send an HTTP `OPTIONS` CORS preflight request before a React `fetch()` call?",
    options: [
      "Only on `GET` requests to the same origin",
      "Only when `http://` is used instead of `https://`",
      "Every time React renders a component",
      "On cross-origin requests using methods like `PUT`/`DELETE` or headers like `Authorization` or `Content-Type: application/json`"
    ],
    correctIndex: 3,
    explanation: "Non-simple cross-origin requests (such as `application/json`, `Authorization`, or `PUT`/`DELETE`) trigger an automatic `OPTIONS` preflight."
  },
  {
    id: "mern-basic-mcq-083",
    number: 83,
    refQuestionId: "mern-basic-103",
    topic: "Node.js & REST Fundamentals",
    question: "How does configuring `server.proxy: { '/api': 'http://localhost:5000' }` in `vite.config.js` eliminate local CORS errors?",
    options: [
      "Vite patches Chrome to disable the Same-Origin Policy globally",
      "Vite proxies `/api` requests server-side so the browser sends all requests to the same Vite origin",
      "Vite compiles Express routes directly into the browser bundle",
      "Vite converts all `POST` requests into simple `GET` requests"
    ],
    correctIndex: 1,
    explanation: "The browser talks solely to Vite's origin (`localhost:5173`), and Vite forwards `/api/*` to Express on the server side."
  },
  {
    id: "mern-basic-mcq-084",
    number: 84,
    refQuestionId: "mern-basic-010",
    topic: "MongoDB Fundamentals",
    question: "What happens if you execute `await db.collection('logs').deleteMany({})`?",
    options: [
      "It throws a `FilterRequiredError`",
      "It deletes only the oldest document",
      "It deletes every document in the `logs` collection",
      "It drops the entire database"
    ],
    correctIndex: 2,
    explanation: "An empty filter `{}` matches all documents, so `deleteMany({})` removes every document in the collection (while keeping the collection and indexes)."
  },
  {
    id: "mern-basic-mcq-085",
    number: 85,
    refQuestionId: "mern-basic-019",
    topic: "MongoDB Fundamentals",
    question: "Which statement about a MongoDB document's `_id` field is FALSE?",
    options: [
      "MongoDB automatically creates a unique index on `_id`",
      "You can update a document's `_id` in place using `$set: { _id: newId }`",
      "If omitted during `insertOne`, MongoDB generates an `ObjectId` automatically",
      "You may supply your own custom unique value (such as a string or UUID) as `_id`"
    ],
    correctIndex: 1,
    explanation: "`_id` is strictly immutable once inserted; attempting to `$set` `_id` raises a MongoDB write error."
  },
  {
    id: "mern-basic-mcq-086",
    number: 86,
    refQuestionId: "mern-basic-025",
    topic: "MongoDB Fundamentals",
    question: "Why would you use `collection.bulkWrite([...])` instead of awaiting 200 separate `updateOne()` calls in a loop?",
    options: [
      "`bulkWrite()` bypasses MongoDB authentication checks",
      "`bulkWrite()` automatically converts documents into SQL rows",
      "`bulkWrite()` sends mixed writes in a single network batch, dramatically reducing round-trip latency",
      "`bulkWrite()` runs inside the React frontend"
    ],
    correctIndex: 2,
    explanation: "`bulkWrite()` batches multiple inserts, updates, and deletes into one wire protocol request to MongoDB."
  },
  {
    id: "mern-basic-mcq-087",
    number: 87,
    refQuestionId: "mern-basic-031",
    topic: "Express Basics",
    question: "Which Express response call is best for a successful `DELETE /api/tasks/:id` endpoint that returns no body?",
    options: [
      "`res.status(204).end()`",
      "`res.status(201).json(null)`",
      "`res.status(404).send('Deleted')`",
      "`res.redirect('/deleted')`"
    ],
    correctIndex: 0,
    explanation: "`204 No Content` paired with `.end()` cleanly signals deletion success with an empty response body."
  },
  {
    id: "mern-basic-mcq-088",
    number: 88,
    refQuestionId: "mern-basic-033",
    topic: "Express Basics",
    question: "What does `app.use('/api/orders', ordersRouter)` accomplish in Express?",
    options: [
      "It runs `ordersRouter` only on `POST` requests",
      "It serves static files from an `/api/orders` directory",
      "It mounts a modular `express.Router()` instance so all its routes are prefixed with `/api/orders`",
      "It caches all order responses in memory"
    ],
    correctIndex: 2,
    explanation: "`express.Router()` isolates feature endpoints into separate modules mounted under a shared base prefix."
  },
  {
    id: "mern-basic-mcq-089",
    number: 89,
    refQuestionId: "mern-basic-035",
    topic: "Express Basics",
    question: "Why should you pass an absolute path (using `path.join` or `path.resolve`) to `express.static()`?",
    options: [
      "Relative paths break if the Node process is started from a different current working directory",
      "Express throws a TypeError for any relative path",
      "Relative paths expose `/etc/passwd` automatically",
      "Browsers require absolute OS paths in HTTP headers"
    ],
    correctIndex: 0,
    explanation: "Relative paths resolve against `process.cwd()`, which varies depending on where `node` is launched from."
  },
  {
    id: "mern-basic-mcq-090",
    number: 90,
    refQuestionId: "mern-basic-037",
    topic: "Express Basics",
    question: "When building a REST endpoint to change ONLY a user's `bio` field without sending all other profile fields, which HTTP method fits best?",
    options: [
      "GET",
      "DELETE",
      "PATCH",
      "OPTIONS"
    ],
    correctIndex: 2,
    explanation: "`PATCH` expresses partial resource updates, whereas `PUT` implies full resource replacement."
  },
  {
    id: "mern-basic-mcq-091",
    number: 91,
    refQuestionId: "mern-basic-043",
    topic: "Express Basics",
    question: "What requirement does `res.sendFile(filePath)` enforce when serving a file like React's `index.html`?",
    options: [
      "`filePath` must be an absolute path (or specify `{ root }`) and is typically resolved via `path.resolve()`",
      "`filePath` must be under 10 KB",
      "`filePath` must end in `.json`",
      "`res.sendFile()` requires `express.json()` first"
    ],
    correctIndex: 0,
    explanation: "`res.sendFile()` throws an error if given a relative path unless the `{ root }` option is explicitly passed."
  },
  {
    id: "mern-basic-mcq-092",
    number: 92,
    refQuestionId: "mern-basic-044",
    topic: "Express Basics",
    question: "What does `app.route('/api/posts').get(listPosts).post(requireAuth, createPost)` do?",
    options: [
      "Registers `GET` and `POST` handlers on `/api/posts`, running `requireAuth` only before `createPost`",
      "Runs `requireAuth` on both `GET` and `POST`",
      "Redirects `GET /api/posts` to `POST /api/posts`",
      "Only allows `GET` requests unless `POST` fails"
    ],
    correctIndex: 0,
    explanation: "`app.route()` chains HTTP methods on a single path, and middleware passed to `.post(...)` runs only for `POST`."
  },
  {
    id: "mern-basic-mcq-093",
    number: 93,
    refQuestionId: "mern-basic-048",
    topic: "Express Basics",
    question: "Where should an authentication middleware store the verified user object so downstream Express handlers can read it safely?",
    options: [
      "In a module-level `let currentUser` variable",
      "In `process.env.CURRENT_USER`",
      "On the request object (`req.user`) before calling `next()`",
      "Inside `express.static()`"
    ],
    correctIndex: 2,
    explanation: "Storing per-request state on `req` (or `res.locals`) keeps concurrent requests completely isolated; module globals cause cross-user data leaks."
  },
  {
    id: "mern-basic-mcq-094",
    number: 94,
    refQuestionId: "mern-basic-049",
    topic: "Express Basics",
    question: "How does `app.all('/api/secret', fn)` differ from `app.use('/api/secret', fn)`?",
    options: [
      "`app.all()` matches all HTTP methods on the exact `/api/secret` route pattern, while `app.use()` matches `/api/secret` and any subpaths",
      "`app.all()` only runs on `GET` and `POST`",
      "`app.use()` runs after error handlers",
      "`app.all()` runs only in production"
    ],
    correctIndex: 0,
    explanation: "`app.all()` applies to all HTTP verbs on an exact route match, whereas `app.use()` performs prefix matching."
  },
  {
    id: "mern-basic-mcq-095",
    number: 95,
    refQuestionId: "mern-basic-018",
    topic: "MongoDB Fundamentals",
    question: "What does the `mongodb+srv://` URI scheme tell the MongoDB Node.js driver to do?",
    options: [
      "Run MongoDB inside the browser via WebAssembly",
      "Disable TLS encryption automatically",
      "Query DNS SRV and TXT records to discover replica set hosts and connection defaults",
      "Connect only to a local `127.0.0.1` instance"
    ],
    correctIndex: 2,
    explanation: "`mongodb+srv://` performs DNS SRV/TXT lookups to resolve cluster member hosts and TLS defaults cleanly."
  },
  {
    id: "mern-basic-mcq-096",
    number: 96,
    refQuestionId: "mern-basic-024",
    topic: "MongoDB Fundamentals",
    question: "Which statement is true about schema enforcement in MongoDB?",
    options: [
      "MongoDB collections are schema-flexible by default, though native `$jsonSchema` rules or Mongoose schemas can enforce validation",
      "MongoDB forbids adding new fields to documents once a collection is created",
      "MongoDB requires running `ALTER TABLE` before inserting extra fields",
      "MongoDB ignores all types and stores every field as a string"
    ],
    correctIndex: 0,
    explanation: "MongoDB is schema-flexible by default while supporting native `$jsonSchema` rules and ODM schemas via Mongoose."
  },
  {
    id: "mern-basic-mcq-097",
    number: 97,
    refQuestionId: "mern-basic-090",
    topic: "Node.js & REST Fundamentals",
    question: "In Node's `http.createServer((req, res) => ...)`, what are `req` and `res`?",
    options: [
      "Plain JSON objects parsed by V8",
      "SQLite database handles",
      "React Virtual DOM elements",
      "Streams (`IncomingMessage` Readable stream and `ServerResponse` Writable stream)"
    ],
    correctIndex: 3,
    explanation: "Node HTTP `req` is a `Readable` stream and `res` is a `Writable` stream, which Express builds upon."
  },
  {
    id: "mern-basic-mcq-098",
    number: 98,
    refQuestionId: "mern-basic-100",
    topic: "Node.js & REST Fundamentals",
    question: "What is the primary benefit of running `npx create-vite@latest` instead of installing CLI scaffolding packages globally?",
    options: [
      "`npx` downloads and runs the package binary on demand (or from local `node_modules/.bin`) without polluting global installs",
      "`npx` automatically deploys the app to MongoDB Atlas",
      "`npx` skips `package.json` validation",
      "`npx` compiles JSX directly to machine code"
    ],
    correctIndex: 0,
    explanation: "`npx` executes local or temporary npm binaries cleanly without global version conflicts."
  },
  {
    id: "mern-basic-mcq-099",
    number: 99,
    refQuestionId: "mern-basic-104",
    topic: "Node.js & REST Fundamentals",
    question: "What does `app.use(express.urlencoded({ extended: true }))` parse into `req.body`?",
    options: [
      "Multipart binary file uploads",
      "GraphQL query strings",
      "URL-encoded HTML form submissions (supporting nested objects/arrays via `qs`)",
      "Raw XML documents"
    ],
    correctIndex: 2,
    explanation: "`express.urlencoded({ extended: true })` parses `application/x-www-form-urlencoded` form payloads into `req.body`."
  },
  {
    id: "mern-basic-mcq-100",
    number: 100,
    refQuestionId: "mern-basic-092",
    topic: "Node.js & REST Fundamentals",
    question: "Which global reference works identically across both Node.js and modern browsers?",
    options: [
      "`window`",
      "`document`",
      "`process`",
      "`globalThis`"
    ],
    correctIndex: 3,
    explanation: "`globalThis` is the standard ECMAScript global object across Node.js and browsers (`window` and `document` do not exist in Node)."
  }
];

