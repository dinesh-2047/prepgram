export const MCQS = [
  {
    id: "mern-hard-mcq-001",
    number: 1,
    refQuestionId: "mern-hard-001",
    topic: "MongoDB Performance & Internals",
    question: "Following MongoDB's ESR rule, what is the optimal compound index for `Order.find({ tenantId: 't1', status: 'paid', total: { $gte: 100 } }).sort({ createdAt: -1 })`?",
    options: [
      "`{ total: 1, createdAt: -1, tenantId: 1, status: 1 }`",
      "`{ tenantId: 1, status: 1, createdAt: -1, total: 1 }`",
      "`{ createdAt: -1, total: 1, tenantId: 1, status: 1 }`",
      "`{ tenantId: 1, total: 1, status: 1, createdAt: -1 }`"
    ],
    correctIndex: 1,
    explanation: "Equality (`tenantId`, `status`) -> Sort (`createdAt`) -> Range (`total`) avoids blocking in-memory sorts and minimizes scanned index keys."
  },
  {
    id: "mern-hard-mcq-002",
    number: 2,
    refQuestionId: "mern-hard-002",
    topic: "MongoDB Performance & Internals",
    question: "Assuming an index `{ email: 1, role: 1 }`, why is `totalDocsExamined` still `1` instead of `0` in this query?",
    code: `db.users.findOne(
  { email: "dev@prepgram.io" },
  { projection: { email: 1, role: 1 } }
)`,
    language: "javascript",
    options: [
      "`findOne()` can never use indexes",
      "`_id` is included by default in projections and is not in `{ email: 1, role: 1 }`, forcing a document fetch",
      "Covered queries require `explain('allPlansExecution')`",
      "BSON strings cannot be covered"
    ],
    correctIndex: 1,
    explanation: "Unless `_id: 0` is specified (or `_id` is inside the index), MongoDB must fetch the document to retrieve `_id`."
  },
  {
    id: "mern-hard-mcq-003",
    number: 3,
    refQuestionId: "mern-hard-003",
    topic: "MongoDB Performance & Internals",
    question: "In `explain('executionStats')`, you observe `nReturned: 20`, `totalKeysExamined: 50000`, `totalDocsExamined: 50000`, and a `SORT` stage. What does this indicate?",
    options: [
      "A covered query",
      "An optimal ESR index scan",
      "An inefficient index scan (or non-ESR range/sort order) scanning 50k docs before sorting in memory and returning 20",
      "A sharded cluster split"
    ],
    correctIndex: 2,
    explanation: "Examining 50,000 keys/docs to return 20 alongside an in-memory `SORT` stage shows the index did not match the equality/sort order."
  },
  {
    id: "mern-hard-mcq-004",
    number: 4,
    refQuestionId: "mern-hard-004",
    topic: "MongoDB Performance & Internals",
    question: "What happens if you try to create a compound index `{ tags: 1, categories: 1 }` where documents have arrays in BOTH `tags` and `categories`?",
    options: [
      "MongoDB silently indexes only the first element of each array",
      "MongoDB rejects the index/write because a compound multikey index can contain at most ONE array field",
      "MongoDB converts both arrays into strings",
      "MongoDB creates a partial index automatically"
    ],
    correctIndex: 1,
    explanation: "To prevent Cartesian product index explosion, MongoDB forbids indexing more than one array field in the same compound index."
  },
  {
    id: "mern-hard-mcq-005",
    number: 5,
    refQuestionId: "mern-hard-005",
    topic: "MongoDB Performance & Internals",
    question: "Why must an auth middleware still filter `{ expiresAt: { $gt: new Date() } }` even when a MongoDB TTL index exists on `expiresAt`?",
    options: [
      "TTL indexes only delete documents on replica set secondaries",
      "MongoDB's background TTL monitor runs roughly every 60 seconds, so expired docs can remain readable briefly",
      "TTL indexes do not support `Date` fields",
      "TTL indexes only delete documents when `find()` runs"
    ],
    correctIndex: 1,
    explanation: "Because the TTL sweep runs periodically (~every 60s), expired sessions or OTPs can persist past `expiresAt` unless filtered in queries."
  },
  {
    id: "mern-hard-mcq-006",
    number: 6,
    refQuestionId: "mern-hard-006",
    topic: "MongoDB Performance & Internals",
    question: "How can you enforce unique `email` ONLY for non-deleted users (`deletedAt: null`) while allowing re-registration after soft deletion?",
    options: [
      "Use `{ unique: true, sparse: true }`",
      "Use a compound index `{ email: 1, deletedAt: 1 }` without unique",
      "Use a partial unique index with `partialFilterExpression: { deletedAt: { $type: 'null' } }`",
      "Check `User.exists()` inside a Mongoose `pre('find')` hook"
    ],
    correctIndex: 2,
    explanation: "Partial unique indexes constrain uniqueness strictly to documents matching `partialFilterExpression` while keeping deleted records out of the index."
  },
  {
    id: "mern-hard-mcq-007",
    number: 7,
    refQuestionId: "mern-hard-008",
    topic: "MongoDB Performance & Internals",
    question: "Why does `Product.find({ name: /phone/i })` fail to narrow B-tree bounds effectively compared to `/^phone/`?",
    options: [
      "MongoDB forbids `/i` flags inside `$regex`",
      "Unanchored or case-insensitive regexes (without matching collation) cannot seek a contiguous B-tree prefix range and scan every index key or collection",
      "Case-sensitive regexes run inside Node.js instead of MongoDB",
      "B-tree indexes only store numbers"
    ],
    correctIndex: 1,
    explanation: "Only case-sensitive prefix-anchored regexes (`/^prefix/`) can bound a standard binary B-tree scan; use Atlas Search or normalized prefix fields otherwise."
  },
  {
    id: "mern-hard-mcq-008",
    number: 8,
    refQuestionId: "mern-hard-010",
    topic: "MongoDB Performance & Internals",
    question: "What is the main advantage of `$lookup` with `{ let, pipeline }` over simple `{ localField, foreignField }`?",
    options: [
      "It allows `$match`, `$sort`, `$limit`, and `$project` to execute inside the joined sub-pipeline before attaching matches",
      "It disables WiredTiger locking",
      "It automatically caches joined documents in Redis",
      "It removes the 16 MB document size limit"
    ],
    correctIndex: 0,
    explanation: "Sub-pipeline `$lookup` pushes filters, projections, and limits down into the join instead of pulling all foreign documents first."
  },
  {
    id: "mern-hard-mcq-009",
    number: 9,
    refQuestionId: "mern-hard-011",
    topic: "MongoDB Performance & Internals",
    question: "What error can occur if a `$facet` aggregation stage outputs `items` without a `$limit` alongside `totalCount`?",
    options: [
      "MongoDB silently truncates `items` at 100 docs",
      "The combined `$facet` output document exceeds MongoDB's 16 MB BSON document limit and fails",
      "`totalCount` becomes `NaN`",
      "The pipeline switches to `$out` automatically"
    ],
    correctIndex: 1,
    explanation: "Because `$facet` returns all sub-pipeline results inside a single BSON document, unbounded arrays breach the 16 MB limit."
  },
  {
    id: "mern-hard-mcq-010",
    number: 10,
    refQuestionId: "mern-hard-012",
    topic: "MongoDB Performance & Internals",
    question: "Why is `session.withTransaction(fn)` preferred over manually calling `startTransaction()` and `commitTransaction()`?",
    options: [
      "`withTransaction` works on standalone non-replica-set MongoDB servers",
      "`withTransaction` skips `{ session }` parameters automatically",
      "`withTransaction` automatically retries transient `TransientTransactionError` and `WriteConflict` errors",
      "`withTransaction` disables WiredTiger snapshot isolation"
    ],
    correctIndex: 2,
    explanation: "`withTransaction()` implements the MongoDB driver's automatic retry loop for transient transaction and commit errors."
  },
  {
    id: "mern-hard-mcq-011",
    number: 11,
    refQuestionId: "mern-hard-013",
    topic: "MongoDB Performance & Internals",
    question: "Which Write Concern + Read Concern pair prevents reading uncommitted data that could later roll back during a replica set primary failover?",
    options: [
      "`w: 1` and `readConcern: 'local'`",
      "`w: 0` and `readConcern: 'available'`",
      "`w: 'majority'` and `readConcern: 'majority'`",
      "`j: false` and `readPreference: 'secondaryPreferred'`"
    ],
    correctIndex: 2,
    explanation: "Majority write and read concerns ensure only majority-replicated, non-rollbackable state is returned."
  },
  {
    id: "mern-hard-mcq-012",
    number: 12,
    refQuestionId: "mern-hard-015",
    topic: "MongoDB Performance & Internals",
    question: "Why is a monotonically increasing `_id` (ObjectId) or `createdAt` timestamp usually a poor **ranged** shard key for write-heavy collections?",
    options: [
      "ObjectIds cannot be indexed by `mongos`",
      "All new inserts land at the top bound of the range, funneling 100% of write traffic onto a single hot shard",
      "Ranged sharding rejects `Date` fields",
      "Config servers delete sequential keys"
    ],
    correctIndex: 1,
    explanation: "Monotonic ranged shard keys route every insert to the highest-range chunk on one shard instead of distributing writes across shards."
  },
  {
    id: "mern-hard-mcq-013",
    number: 13,
    refQuestionId: "mern-hard-016",
    topic: "MongoDB Performance & Internals",
    question: "How do you eliminate the N+1 query problem in this Express endpoint?",
    code: `const orders = await Order.find().limit(50).lean();
for (const order of orders) {
  order.customer = await Customer.findById(order.customerId).lean();
}`,
    language: "javascript",
    options: [
      "Replace `for...of` with `Promise.all(orders.map(...))` so 50 separate DB queries fire concurrently",
      "Collect unique `customerId`s, run one `Customer.find({ _id: { $in: ids } }).lean()`, and map them in a JS `Map` (or use `$lookup`)",
      "Disable `.lean()`",
      "Increase `maxPoolSize` to 500"
    ],
    correctIndex: 1,
    explanation: "`Promise.all` still executes N+1 round-trips; batching with `$in` or `$lookup` reduces 51 queries down to 2 (or 1)."
  },
  {
    id: "mern-hard-mcq-014",
    number: 14,
    refQuestionId: "mern-hard-017",
    topic: "MongoDB Performance & Internals",
    question: "After a Node.js worker restarts, how do you resume a MongoDB Change Stream without losing events that occurred while offline?",
    options: [
      "Call `watch()` with `{ resumeAfter: lastPersistedEvent._id }`",
      "Pass `{ fullDocument: 'none' }`",
      "Restart with `{ maxTimeMS: 0 }`",
      "Query `db.oplog.rs` manually from React"
    ],
    correctIndex: 0,
    explanation: "Each Change Stream event includes a `_id` resume token; passing `resumeAfter` replays changes from that oplog point forward."
  },
  {
    id: "mern-hard-mcq-015",
    number: 15,
    refQuestionId: "mern-hard-019",
    topic: "MongoDB Performance & Internals",
    question: "How does Optimistic Concurrency Control (OCC) detect lost updates in Mongoose without pessimistic locks?",
    options: [
      "By wrapping every `GET` in a transaction",
      "By locking the entire collection with `db.fsyncLock()`",
      "By matching `{ _id, version: expectedVersion }` alongside `$inc: { version: 1 }` in `findOneAndUpdate` and returning `409` if null",
      "By disabling `timestamps: true`"
    ],
    correctIndex: 2,
    explanation: "If another writer incremented `version` first, the conditional `findOneAndUpdate` matches nothing and signals a conflict cleanly."
  },
  {
    id: "mern-hard-mcq-016",
    number: 16,
    refQuestionId: "mern-hard-025",
    topic: "MongoDB Performance & Internals",
    question: "What does `.maxTimeMS(2000)` on a Mongoose query enforce?",
    options: [
      "Client-side socket timeout inside Express only",
      "A 2-second execution cap inside the MongoDB server, aborting runaway scans/sorts before they starve DB CPU",
      "How long Redis caches the query",
      "The TTL index expiration delay"
    ],
    correctIndex: 1,
    explanation: "`maxTimeMS` instructs MongoDB itself to abort long-running operations instead of letting expensive queries pile up on the server."
  },
  {
    id: "mern-hard-mcq-017",
    number: 17,
    refQuestionId: "mern-hard-027",
    topic: "MongoDB Performance & Internals",
    question: "Why should exporting 500,000 MongoDB documents from Express use `.cursor()` + `stream.pipeline()` instead of `.toArray()`?",
    options: [
      "`.toArray()` skips indexes",
      "`.toArray()` loads all 500k documents into V8 heap at once (causing OOM), whereas `.cursor()` streams small batches with constant memory",
      "Express `res` cannot send JSON from `.toArray()`",
      "`.cursor()` runs inside `worker_threads` automatically"
    ],
    correctIndex: 1,
    explanation: "Streaming cursors process documents incrementally in batches (`batchSize`), keeping Node heap usage flat."
  },
  {
    id: "mern-hard-mcq-018",
    number: 18,
    refQuestionId: "mern-hard-028",
    topic: "Node.js & Express Production Systems",
    question: "When should you reach for Node's `worker_threads` instead of `node:cluster`?",
    options: [
      "To bind multiple Express servers to port 443",
      "To offload heavy CPU-bound tasks (image manipulation, large PDF generation, crypto) inside one process without blocking the event loop",
      "To replace MongoDB connection pools",
      "To share Express `req` objects across Kubernetes pods"
    ],
    correctIndex: 1,
    explanation: "`cluster` scales HTTP request concurrency across processes; `worker_threads` offload CPU work inside a process (supporting `SharedArrayBuffer`)."
  },
  {
    id: "mern-hard-mcq-019",
    number: 19,
    refQuestionId: "mern-hard-029",
    topic: "Node.js & Express Production Systems",
    question: "In a custom Node.js `Readable` -> `Writable` flow, what does `writable.write(chunk)` returning `false` signal?",
    options: [
      "The stream crashed permanently",
      "The internal write buffer hit `highWaterMark` (backpressure); pause reading until `'drain'` fires",
      "The chunk was corrupted",
      "The client closed the socket"
    ],
    correctIndex: 1,
    explanation: "Returning `false` from `.write()` signals backpressure; wait for `'drain'` (or use `stream.pipeline()`) so memory doesn't blow up."
  },
  {
    id: "mern-hard-mcq-020",
    number: 20,
    refQuestionId: "mern-hard-030",
    topic: "Node.js & Express Production Systems",
    question: "During graceful `SIGTERM` shutdown of an Express + MongoDB container, what is the correct sequence?",
    options: [
      "Call `process.exit(0)` immediately",
      "Close MongoDB first, then wait 60 seconds, then close Express",
      "Mark `/readyz` unhealthy, stop accepting new connections via `server.close()`, close MongoDB/Redis once in-flight requests finish, with a hard timeout",
      "Ignore `SIGTERM` and wait for `SIGKILL`"
    ],
    correctIndex: 2,
    explanation: "Drain active HTTP requests before closing DB connections so in-flight writes/reads don't fail mid-request."
  },
  {
    id: "mern-hard-mcq-021",
    number: 21,
    refQuestionId: "mern-hard-033",
    topic: "Node.js & Express Production Systems",
    question: "Which set of Node.js APIs share `libuv`'s default 4-thread pool (`UV_THREADPOOL_SIZE`)?",
    options: [
      "`http.request`, `net.Socket`, and `setTimeout`",
      "`fs.*`, `zlib.*`, `crypto.scrypt`/`pbkdf2`, and `dns.lookup()`",
      "`JSON.parse`, `Array.sort`, and `RegExp`",
      "`fetch()` and `WebSocket`"
    ],
    correctIndex: 1,
    explanation: "Slow `fs` or `scrypt`/`zlib` workloads can starve `dns.lookup()` because they share `libuv`'s 4-thread pool."
  },
  {
    id: "mern-hard-mcq-022",
    number: 22,
    refQuestionId: "mern-hard-034",
    topic: "Node.js & Express Production Systems",
    question: "Why do Node/Express apps behind an AWS ALB (60s idle timeout) sometimes emit sporadic `502 Bad Gateway` errors unless tuned?",
    options: [
      "ALB blocks HTTP/1.1 keep-alive completely",
      "Node's default `server.keepAliveTimeout` is 5s—racing with ALB reusing a pooled socket just as Node closes it",
      "Express drops every 1000th connection",
      "MongoDB resets ALB sockets"
    ],
    correctIndex: 1,
    explanation: "Set `server.keepAliveTimeout` (e.g., 65s) and `server.headersTimeout` (66s) strictly above the load balancer's idle timeout."
  },
  {
    id: "mern-hard-mcq-023",
    number: 23,
    refQuestionId: "mern-hard-036",
    topic: "Node.js & Express Production Systems",
    question: "What happens if an Express handler calls `req.query.sort.toLowerCase()` when a client sends `GET /api/items?sort=price&sort=name`?",
    options: [
      "`req.query.sort` becomes `'price,name'`",
      "Express ignores the second `sort` param",
      "`req.query.sort` is parsed as an Array `['price', 'name']`, throwing `TypeError: req.query.sort.toLowerCase is not a function`",
      "Express returns `400` automatically"
    ],
    correctIndex: 2,
    explanation: "Repeated query keys parse into arrays in Express (HPP); validate `req.query` with Zod (`z.string()`) before calling string methods."
  },
  {
    id: "mern-hard-mcq-024",
    number: 24,
    refQuestionId: "mern-hard-039",
    topic: "Node.js & Express Production Systems",
    question: "How does the Transactional Outbox Pattern prevent lost events between MongoDB and a message broker/webhook?",
    options: [
      "It saves the domain document and an `OutboxEvent` document inside the same MongoDB ACID transaction, then a relay worker publishes it",
      "It sends the webhook before saving to MongoDB",
      "It stores events in `localStorage`",
      "It disables MongoDB journaling"
    ],
    correctIndex: 0,
    explanation: "Writing both state and event atomically in one DB transaction guarantees neither succeeds without the other."
  },
  {
    id: "mern-hard-mcq-025",
    number: 25,
    refQuestionId: "mern-hard-040",
    topic: "Node.js & Express Production Systems",
    question: "When scaling Socket.IO across 3 Express/Node pods behind a load balancer, what does `@socket.io/redis-adapter` solve?",
    options: [
      "It encrypts WebSocket frames with RSA",
      "It broadcasts `io.to(room).emit(...)` events across all Node instances via Redis Pub/Sub so clients connected to different pods receive them",
      "It replaces TCP with UDP",
      "It stores JWT secrets in React"
    ],
    correctIndex: 1,
    explanation: "Without a Redis Pub/Sub adapter, `emit()` only reaches sockets connected to that single Node worker."
  },
  {
    id: "mern-hard-mcq-026",
    number: 26,
    refQuestionId: "mern-hard-045",
    topic: "Node.js & Express Production Systems",
    question: "Why offload welcome emails, PDF invoices, and webhook deliveries from Express handlers to a BullMQ queue?",
    options: [
      "Express cannot import `nodemailer`",
      "BullMQ keeps HTTP responses fast (`202`/`201`) and gives durable Redis-backed persistence, concurrency control, exponential retries, and DLQs",
      "BullMQ eliminates the need for Redis",
      "BullMQ executes jobs inside the user's browser"
    ],
    correctIndex: 1,
    explanation: "Background queues decouple slow/flaky external I/O from HTTP latency and provide reliable retry semantics."
  },
  {
    id: "mern-hard-mcq-027",
    number: 27,
    refQuestionId: "mern-hard-046",
    topic: "Node.js & Express Production Systems",
    question: "In Kubernetes, why should `/healthz` (liveness) NOT fail just because MongoDB had a 3-second transient network blip, whereas `/readyz` (readiness) SHOULD?",
    options: [
      "Failing liveness restarts all pods in a crash-loop (worsening recovery), whereas failing readiness cleanly pauses incoming traffic until DB reconnects",
      "Kubernetes ignores readiness probes on Node apps",
      "Liveness probes run inside MongoDB",
      "Readiness probes delete the container image"
    ],
    correctIndex: 0,
    explanation: "Restarting healthy Node containers during a downstream DB blip causes cascading cold-starts; readiness removes pods from LB rotation safely."
  },
  {
    id: "mern-hard-mcq-028",
    number: 28,
    refQuestionId: "mern-hard-050",
    topic: "Node.js & Express Production Systems",
    question: "What are the three phases of the zero-downtime Expand-and-Contract migration pattern for MongoDB?",
    options: [
      "Drop collection -> Restore snapshot -> Restart Express",
      "Expand (code supports old + new schema writes/reads) -> Backfill historical docs -> Contract (drop legacy reads/fields)",
      "Lock DB -> Rename fields -> Unlock DB",
      "Migrate React -> Migrate Redis -> Migrate MongoDB"
    ],
    correctIndex: 1,
    explanation: "Expand-and-contract ensures old and new Express pods run compatibly side-by-side during rolling deployments."
  },
  {
    id: "mern-hard-mcq-029",
    number: 29,
    refQuestionId: "mern-hard-052",
    topic: "Node.js & Express Production Systems",
    question: "Why must serverless functions (AWS Lambda / Vercel) cache the `MongoClient` promise outside the handler function?",
    options: [
      "Module-scope caching reuses the TCP/TLS connection pool across warm invocations instead of exhausting MongoDB connection limits",
      "Lambda deletes files inside the handler after 1 ms",
      "`MongoClient.connect()` is synchronous in Lambda",
      "Serverless functions cannot read `process.env` inside handlers"
    ],
    correctIndex: 0,
    explanation: "Connecting per invocation incurs handshake latency and causes connection storms on MongoDB Atlas under traffic spikes."
  },
  {
    id: "mern-hard-mcq-030",
    number: 30,
    refQuestionId: "mern-hard-054",
    topic: "React Architecture & Performance",
    question: "How does React Fiber's linked-list architecture enable concurrent rendering?",
    options: [
      "It runs React inside Web Workers automatically",
      "It traverses component work iteratively as Fiber nodes, allowing React to pause low-priority renders, yield to urgent input, and commit atomically",
      "It compiles JSX into WebAssembly",
      "It removes the commit phase completely"
    ],
    correctIndex: 1,
    explanation: "Fiber replaces recursive stack diffing with interruptible units of work so urgent updates preempt heavy background renders."
  },
  {
    id: "mern-hard-mcq-031",
    number: 31,
    refQuestionId: "mern-hard-055",
    topic: "React Architecture & Performance",
    question: "Under React's reconciliation heuristics, what happens when `<Card>` at a tree position changes to `<Panel>` (both wrapping identical children)?",
    options: [
      "React keeps child component state and swaps only the outer tag",
      "React tears down the entire `<Card>` subtree (destroying all child state) and mounts `<Panel>` fresh",
      "React merges props of `Card` and `Panel`",
      "React throws a reconciliation error"
    ],
    correctIndex: 1,
    explanation: "Different element types at the same tree position trigger full subtree unmount and remount."
  },
  {
    id: "mern-hard-mcq-032",
    number: 32,
    refQuestionId: "mern-hard-056",
    topic: "React Architecture & Performance",
    question: "What does wrapping `setFilter(value)` inside `startTransition(() => setFilter(value))` accomplish?",
    options: [
      "It delays the update by a fixed 300 ms `setTimeout`",
      "It moves `setFilter` onto a Node.js server",
      "It marks the update non-urgent/interruptible so typing stays responsive while heavy list re-renders yield to user input",
      "It disables `useEffect` inside filtered children"
    ],
    correctIndex: 2,
    explanation: "`startTransition` schedules low-priority interruptible renders without blocking urgent input feedback."
  },
  {
    id: "mern-hard-mcq-033",
    number: 33,
    refQuestionId: "mern-hard-059",
    topic: "React Architecture & Performance",
    question: "Why can `React.lazy(() => import('./Dashboard'))` fail for users who left a tab open across a new production deployment?",
    options: [
      "`React.lazy` expires after 24 hours",
      "Old `index.html` references old content-hashed chunk filenames that were deleted by the new deployment, causing a chunk load error",
      "Vite strips `import()` in production",
      "Browser cache refuses lazy chunks over HTTPS"
    ],
    correctIndex: 1,
    explanation: "Handle chunk-load errors inside an Error Boundary (prompting or performing a guarded reload) when hashed assets rotate."
  },
  {
    id: "mern-hard-mcq-034",
    number: 34,
    refQuestionId: "mern-hard-060",
    topic: "React Architecture & Performance",
    question: "What fundamentally distinguishes React Server Components (RSC) from traditional SSR?",
    options: [
      "SSR sends zero JavaScript to the browser",
      "RSCs execute exclusively on the server and ship zero component JS to the client bundle, whereas traditional SSR still ships and hydrates every component's JS",
      "RSCs cannot render HTML",
      "Traditional SSR cannot access databases"
    ],
    correctIndex: 1,
    explanation: "RSCs never hydrate on the client and add 0 KB of component/server-dependency JS to the browser bundle."
  },
  {
    id: "mern-hard-mcq-035",
    number: 35,
    refQuestionId: "mern-hard-061",
    topic: "React Architecture & Performance",
    question: "Which pattern directly causes a React SSR Hydration Mismatch warning?",
    code: `function Greeting() {
  return <p>Timestamp: {Date.now()}</p>;
}`,
    language: "jsx",
    options: [
      "Using `useId()` for input labels",
      "Rendering non-deterministic values like `Date.now()` or `window.innerWidth` during initial render so server HTML differs from client first render",
      "Passing props from a Server Component to a Client Component",
      "Using `React.memo` on leaf nodes"
    ],
    correctIndex: 1,
    explanation: "Server and client evaluate `Date.now()` at different milliseconds, creating text mismatches during hydration."
  },
  {
    id: "mern-hard-mcq-036",
    number: 36,
    refQuestionId: "mern-hard-064",
    topic: "React Architecture & Performance",
    question: "How does React's `use(resource)` API differ from `useContext()` and other classic hooks?",
    options: [
      "`use()` can only run inside class components",
      "`use()` can be called conditionally inside `if` blocks/loops and can unwrap both Contexts and Promises (integrating with `<Suspense>`)",
      "`use()` automatically caches MongoDB queries",
      "`use()` skips Error Boundaries"
    ],
    correctIndex: 1,
    explanation: "Unlike `useContext`, `use()` is permitted inside conditionals/early returns and reads both Contexts and Promises."
  },
  {
    id: "mern-hard-mcq-037",
    number: 37,
    refQuestionId: "mern-hard-066",
    topic: "React Architecture & Performance",
    question: "How does list virtualization (`@tanstack/react-virtual`) render a 50,000-row table at 60fps?",
    options: [
      "It renders all 50,000 rows in hidden `display: none` divs",
      "It moves React's Virtual DOM into IndexedDB",
      "It mounts only the rows currently visible inside the scroll viewport (plus a tiny overscan buffer)",
      "It disables CSS layout globally"
    ],
    correctIndex: 2,
    explanation: "Virtualization keeps DOM node count O(1) relative to viewport height regardless of total dataset size."
  },
  {
    id: "mern-hard-mcq-038",
    number: 38,
    refQuestionId: "mern-hard-068",
    topic: "React Architecture & Performance",
    question: "Why can Zustand's `useStore(s => s.theme)` avoid re-renders that `useContext(AppContext)` triggers?",
    options: [
      "Zustand uses `useSyncExternalStore` with slice selectors so components re-render only when their selected slice changes, whereas Context notifies all consumers",
      "Zustand disables React's Virtual DOM",
      "Context cannot hold objects",
      "Zustand runs inside a Web Worker"
    ],
    correctIndex: 0,
    explanation: "React Context lacks built-in selector subscriptions, notifying every consumer whenever the provider `value` reference changes."
  },
  {
    id: "mern-hard-mcq-039",
    number: 39,
    refQuestionId: "mern-hard-075",
    topic: "React Architecture & Performance",
    question: "What happens to `<Editor>`'s internal `draftText` state when `mode` switches from `'markdown'` to `'rich'`?",
    code: `{mode === "markdown" ? <Editor type="md" /> : <Editor type="rich" />}`,
    language: "jsx",
    options: [
      "`draftText` resets to empty automatically",
      "React sees the same component type (`Editor`) at the same tree position without differing `key`s, so `draftText` state is PRESERVED",
      "React throws a duplicate component error",
      "`Editor` renders twice"
    ],
    correctIndex: 1,
    explanation: "Same component type at the same position retains state across renders unless differentiated by unique `key` props."
  },
  {
    id: "mern-hard-mcq-040",
    number: 40,
    refQuestionId: "mern-hard-076",
    topic: "React Architecture & Performance",
    question: "Why does the 'latest-ref' pattern (`const ref = useRef(fn); ref.current = fn;`) help custom WebSocket/subscription hooks?",
    options: [
      "It forces the WebSocket to reconnect on every render",
      "It converts `fn` into a Web Worker",
      "It lets a `[]`-mounted subscription invoke the freshest callback closure without tearing down and re-subscribing every render",
      "It automatically debounces WebSocket messages"
    ],
    correctIndex: 2,
    explanation: "Reading `callbackRef.current()` inside a long-lived `[]` effect avoids both stale closures and unnecessary re-subscriptions."
  },
  {
    id: "mern-hard-mcq-041",
    number: 41,
    refQuestionId: "mern-hard-080",
    topic: "Security, Redis Caching & Scaling",
    question: "What happens if an Express route runs `User.findOne({ email: req.body.email })` without validating `typeof req.body.email === 'string'` when an attacker sends `{ \"email\": { \"$ne\": null } }`?",
    options: [
      "Express rejects `$ne` inside `express.json()` automatically",
      "MongoDB evaluates `{ $ne: null }` as a query operator, returning the first user in the collection (NoSQL Injection)",
      "Mongoose converts `{ $ne: null }` to `'[object Object]'` only if `strict: false`",
      "Node crashes with `SyntaxError`"
    ],
    correctIndex: 1,
    explanation: "Validate every query input with strict primitive schemas (e.g., `z.string().email()`) alongside `express-mongo-sanitize` / `sanitizeFilter`."
  },
  {
    id: "mern-hard-mcq-042",
    number: 42,
    refQuestionId: "mern-hard-081",
    topic: "Security, Redis Caching & Scaling",
    question: "In Refresh Token Rotation with Reuse Detection, what should the server do if an attacker (or victim) presents a refresh token that was ALREADY rotated?",
    options: [
      "Issue one more fresh token and log a warning",
      "Return `200 OK` with the old access token",
      "Immediately revoke the entire token family (all active refresh tokens for that session) and force re-authentication",
      "Delete the user's account from MongoDB"
    ],
    correctIndex: 2,
    explanation: "Replaying a spent single-use refresh token indicates theft; revoking the entire token family locks out both the attacker and compromised session."
  },
  {
    id: "mern-hard-mcq-043",
    number: 43,
    refQuestionId: "mern-hard-082",
    topic: "Security, Redis Caching & Scaling",
    question: "How can an Express backend invalidate an already-issued JWT access token immediately upon user logout or password reset?",
    options: [
      "Delete the token from React's memory only",
      "Keep access TTL short and check a Redis `jti` denylist or compare `payload.tokenVersion` against a cached user `tokenVersion`",
      "Change `process.env.JWT_SECRET` on every logout",
      "Ask the browser via `DELETE /jwt`"
    ],
    correctIndex: 1,
    explanation: "A small Redis `jti` denylist (TTL = remaining token lifetime) or `tokenVersion` check gives instant revocation while keeping auth fast."
  },
  {
    id: "mern-hard-mcq-044",
    number: 44,
    refQuestionId: "mern-hard-085",
    topic: "Security, Redis Caching & Scaling",
    question: "Why is setting `res.setHeader('Access-Control-Allow-Origin', req.headers.origin)` alongside `Access-Control-Allow-Credentials: true` a critical vulnerability?",
    options: [
      "It breaks Safari HTTP/2",
      "It allows ANY malicious website to make credentialed requests and read authenticated user data across origins",
      "It exposes `.env` files on `/static`",
      "It disables TLS encryption"
    ],
    correctIndex: 1,
    explanation: "Blindly echoing `req.headers.origin` with credentials enabled defeats the Same-Origin Policy for every origin on the internet."
  },
  {
    id: "mern-hard-mcq-045",
    number: 45,
    refQuestionId: "mern-hard-086",
    topic: "Security, Redis Caching & Scaling",
    question: "An Express endpoint lets users enter an avatar URL that the server fetches via `fetch(req.body.url)`. What critical risk must you mitigate?",
    options: [
      "SSRF (Server-Side Request Forgery) targeting `169.254.169.254` cloud metadata or internal VPC services like `127.0.0.1:27017`",
      "SQL injection in `URLSearchParams`",
      "CSS injection in Express",
      "Hydration mismatch"
    ],
    correctIndex: 0,
    explanation: "Validate schemes (`https:`), block private/loopback/link-local resolved IPs, and disable auto-redirects to prevent SSRF."
  },
  {
    id: "mern-hard-mcq-046",
    number: 46,
    refQuestionId: "mern-hard-087",
    topic: "Security, Redis Caching & Scaling",
    question: "In the Cache-Aside pattern with Redis and MongoDB, what must happen when a product is updated via `PATCH /api/products/:id`?",
    options: [
      "Wait passively for all Redis keys to expire even if TTL is 24 hours",
      "Update MongoDB and explicitly invalidate (`DEL`) or refresh the corresponding Redis cache key",
      "Flush the entire Redis database (`FLUSHALL`) on every product edit",
      "Only update Redis and never write to MongoDB"
    ],
    correctIndex: 1,
    explanation: "Cache-aside requires invalidating (`DEL`) or updating affected cache keys on writes so reads don't serve stale data."
  },
  {
    id: "mern-hard-mcq-047",
    number: 47,
    refQuestionId: "mern-hard-088",
    topic: "Security, Redis Caching & Scaling",
    question: "What causes a 'Cache Stampede' (Thundering Herd), and how is it mitigated?",
    options: [
      "Redis running out of disk space; fixed by disabling persistence",
      "Thousands of concurrent requests missing an expired hot key simultaneously and hammering MongoDB; mitigated via singleflight/Redis NX mutex locks or jittered TTLs",
      "Express sending duplicate `ETag` headers; fixed by `helmet()`",
      "MongoDB TTL index running every second; fixed by `sparse: true`"
    ],
    correctIndex: 1,
    explanation: "Coalescing concurrent cache misses (mutex lock / singleflight) and adding TTL jitter prevents synchronized DB overload."
  },
  {
    id: "mern-hard-mcq-048",
    number: 48,
    refQuestionId: "mern-hard-089",
    topic: "Security, Redis Caching & Scaling",
    question: "What happens if BullMQ job queues share a Redis instance configured with `maxmemory-policy allkeys-lru` under memory pressure?",
    options: [
      "Redis compresses BullMQ jobs cleanly",
      "Redis silently evicts active BullMQ job keys and metadata, corrupting queues and dropping background jobs",
      "BullMQ automatically spills jobs into MongoDB",
      "Redis switches to `noeviction` automatically"
    ],
    correctIndex: 1,
    explanation: "Use `noeviction` for BullMQ/session Redis instances and reserve `allkeys-lru` strictly for dedicated disposable caches."
  },
  {
    id: "mern-hard-mcq-049",
    number: 49,
    refQuestionId: "mern-hard-090",
    topic: "Security, Redis Caching & Scaling",
    question: "Why implement a distributed sliding-window rate limiter using a Redis **Lua script** (`EVALSHA`) instead of separate `ZCARD` and `ZADD` calls from Node?",
    options: [
      "Node.js cannot call `ZADD` directly",
      "A Lua script executes atomically inside Redis's single-threaded loop, preventing concurrency race conditions between check and increment",
      "Lua scripts encrypt client IPs automatically",
      "`EVALSHA` bypasses network latency completely"
    ],
    correctIndex: 1,
    explanation: "Atomic Lua execution prevents concurrent Express pods from racing past the limit between separate Redis round-trips."
  },
  {
    id: "mern-hard-mcq-050",
    number: 50,
    refQuestionId: "mern-hard-096",
    topic: "Security, Redis Caching & Scaling",
    question: "How do you stop 'Cache Penetration' (repeated requests for non-existent IDs bypassing Redis and hitting MongoDB every time)?",
    options: [
      "Validate ID format early (`isValidObjectId`) and cache short-TTL negative/null sentinels (`'__NULL__'`) or use a Bloom Filter",
      "Set Redis TTL to 0",
      "Disable `express-rate-limit`",
      "Enable `readPreference: 'secondary'`"
    ],
    correctIndex: 0,
    explanation: "Rejecting malformed IDs and caching short-lived null markers stops missing-key lookups from hammering MongoDB."
  },
  {
    id: "mern-hard-mcq-051",
    number: 51,
    refQuestionId: "mern-hard-007",
    topic: "MongoDB Performance & Internals",
    question: "Why should a MongoDB Wildcard Index be scoped like `{ 'attributes.$**': 1 }` rather than `{ '$**': 1 }` on the whole document?",
    options: [
      "Whole-document `$**` indexes every field recursively, inflating write latency and WiredTiger RAM usage unnecessarily",
      "Wildcard indexes fail on nested objects",
      "`$**` deletes existing `_id` indexes",
      "Scoped wildcard indexes enable automatic sharding"
    ],
    correctIndex: 0,
    explanation: "Scoping wildcard indexes strictly to dynamic subdocuments keeps index size and write amplification bounded."
  },
  {
    id: "mern-hard-mcq-052",
    number: 52,
    refQuestionId: "mern-hard-009",
    topic: "MongoDB Performance & Internals",
    question: "Why should `$match` and `$project` appear as early as possible in a MongoDB Aggregation Pipeline?",
    options: [
      "MongoDB rejects `$match` after `$group`",
      "Because `$project` cannot run after `$sort`",
      "Early `$match` uses collection indexes and early `$project` shrinks documents flowing through memory-capped pipeline stages",
      "Early `$match` bypasses WiredTiger locks"
    ],
    correctIndex: 2,
    explanation: "Only initial `$match`/`$sort` stages before transforming stages can use collection B-tree indexes directly."
  },
  {
    id: "mern-hard-mcq-053",
    number: 53,
    refQuestionId: "mern-hard-014",
    topic: "MongoDB Performance & Internals",
    question: "What subtle bug can occur when an interactive Express API uses `readPreference: 'secondaryPreferred'` immediately after a user updates their profile?",
    options: [
      "Secondaries reject all `find()` queries",
      "Because replication is asynchronous, a slightly lagging secondary can return stale pre-update data (violating read-your-own-writes)",
      "MongoDB locks the primary permanently",
      "ObjectIds change on secondaries"
    ],
    correctIndex: 1,
    explanation: "Secondary reads lag asynchronously behind the primary, which can surface stale pre-update data right after a write."
  },
  {
    id: "mern-hard-mcq-054",
    number: 54,
    refQuestionId: "mern-hard-018",
    topic: "MongoDB Performance & Internals",
    question: "What happens to MongoDB query latency when your active indexes + hot documents (working set) exceed WiredTiger's RAM cache?",
    options: [
      "WiredTiger compresses the cache to zero disk reads",
      "MongoDB switches to in-memory `SORT`",
      "MongoDB automatically scales RAM on Atlas",
      "WiredTiger constantly evicts and pages B-tree blocks from disk IOPS, causing severe latency spikes"
    ],
    correctIndex: 3,
    explanation: "Working-set overflow turns fast RAM lookups into disk-bound page faults."
  },
  {
    id: "mern-hard-mcq-055",
    number: 55,
    refQuestionId: "mern-hard-020",
    topic: "MongoDB Performance & Internals",
    question: "If a collection already has `{ tenantId: 1, status: 1, createdAt: -1 }`, which existing index is redundant and safe to drop?",
    options: [
      "`{ tenantId: 1 }` (already covered as an index prefix)",
      "`{ status: 1, createdAt: -1 }`",
      "`{ createdAt: -1 }`",
      "`{ _id: 1 }`"
    ],
    correctIndex: 0,
    explanation: "B-tree compound indexes natively serve queries on any leading prefix (`{ tenantId: 1 }` or `{ tenantId: 1, status: 1 }`)."
  },
  {
    id: "mern-hard-mcq-056",
    number: 56,
    refQuestionId: "mern-hard-021",
    topic: "MongoDB Performance & Internals",
    question: "How does `$merge` improve upon `$out` when materializing aggregation results?",
    options: [
      "`$merge` only outputs to CSV files",
      "`$merge` drops the target collection first",
      "`$merge` can incrementally insert, update, or merge into existing or sharded collections across databases",
      "`$merge` skips aggregation memory limits without `allowDiskUse`"
    ],
    correctIndex: 2,
    explanation: "`$merge` updates existing collections incrementally and supports sharded collections, whereas `$out` replaces unsharded same-DB collections."
  },
  {
    id: "mern-hard-mcq-057",
    number: 57,
    refQuestionId: "mern-hard-022",
    topic: "MongoDB Performance & Internals",
    question: "How do MongoDB Time-Series collections optimize storage and range scans for IoT telemetry?",
    options: [
      "They store every reading in a separate database",
      "They disable BSON timestamps",
      "They delete readings automatically after 1 hour",
      "They automatically group consecutive readings sharing `metaField` into compressed internal columnar-like buckets"
    ],
    correctIndex: 3,
    explanation: "Internal bucketing by `metaField` dramatically shrinks disk footprint and boosts WiredTiger cache efficiency."
  },
  {
    id: "mern-hard-mcq-058",
    number: 58,
    refQuestionId: "mern-hard-023",
    topic: "MongoDB Performance & Internals",
    question: "Suppose you create `{ email: 1 }` with `{ collation: { locale: 'en', strength: 2 } }`. When will `User.findOne({ email: 'A@B.com' })` use this index?",
    options: [
      "Only if the query specifies the exact same `collation: { locale: 'en', strength: 2 }`; otherwise MongoDB falls back to `COLLSCAN`",
      "Always, regardless of query options",
      "Only when `.lean()` is enabled",
      "Never—collations only work with `$lookup`"
    ],
    correctIndex: 0,
    explanation: "Collation indexes are only eligible when the query's collation matches the index's collation."
  },
  {
    id: "mern-hard-mcq-059",
    number: 59,
    refQuestionId: "mern-hard-024",
    topic: "MongoDB Performance & Internals",
    question: "How does the Bucket pattern resolve the 'unbounded array' anti-pattern for high-frequency logs or comments?",
    options: [
      "By turning arrays into `Mixed` fields",
      "By disabling `_id` generation",
      "By grouping fixed batches (e.g., 100 events per document) in separate linked documents instead of growing one array forever",
      "By moving arrays into `localStorage`"
    ],
    correctIndex: 2,
    explanation: "Bucketing bounds each document well below 16 MB while keeping range reads compact and fast."
  },
  {
    id: "mern-hard-mcq-060",
    number: 60,
    refQuestionId: "mern-hard-026",
    topic: "MongoDB Performance & Internals",
    question: "What does `retryWrites=true` in a MongoDB connection URI handle automatically?",
    options: [
      "Retrying invalid schema validation errors",
      "Retrying failed `GET` requests in React",
      "Retrying infinite aggregation loops",
      "Automatically retrying eligible single-statement writes once during a brief primary election or transient network error"
    ],
    correctIndex: 3,
    explanation: "`retryWrites=true` recovers transient write interruptions transparently during replica set failovers."
  },
  {
    id: "mern-hard-mcq-061",
    number: 61,
    refQuestionId: "mern-hard-031",
    topic: "Node.js & Express Production Systems",
    question: "How do you diagnose a gradual Node.js Old-Space memory leak in staging or production?",
    options: [
      "Compare two V8 heap snapshots taken apart under load (`v8.writeHeapSnapshot()` or `--inspect`) to inspect growing retained objects",
      "Run `npm audit`",
      "Set `NODE_ENV=development`",
      "Call `Buffer.allocUnsafe()`"
    ],
    correctIndex: 0,
    explanation: "Diffing sequential heap snapshots reveals leaking retainers such as unbounded `Map` caches, closures, or leaked listeners."
  },
  {
    id: "mern-hard-mcq-062",
    number: 62,
    refQuestionId: "mern-hard-032",
    topic: "Node.js & Express Production Systems",
    question: "Which built-in `node:perf_hooks` metric measures whether Node's event loop is saturated by synchronous work?",
    options: [
      "`os.totalmem()`",
      "`process.uptime()`",
      "`monitorEventLoopDelay()` and `performance.eventLoopUtilization()`",
      "`dns.getServers()`"
    ],
    correctIndex: 2,
    explanation: "Event Loop Delay histograms and ELU accurately expose main-thread blocking before requests time out."
  },
  {
    id: "mern-hard-mcq-063",
    number: 63,
    refQuestionId: "mern-hard-035",
    topic: "Node.js & Express Production Systems",
    question: "Why is `new RegExp(req.query.q)` dangerous in a public Express endpoint?",
    options: [
      "It compiles the regex in React",
      "It blocks `express.json()`",
      "It converts strings to Numbers",
      "Crafted inputs/patterns with catastrophic backtracking can trigger ReDoS and freeze Node's single-threaded event loop"
    ],
    correctIndex: 3,
    explanation: "Unescaped user regexes risk both syntax errors and catastrophic backtracking ReDoS; escape metacharacters and cap input length."
  },
  {
    id: "mern-hard-mcq-064",
    number: 64,
    refQuestionId: "mern-hard-037",
    topic: "Node.js & Express Production Systems",
    question: "How can a naive recursive `deepMerge(target, req.body)` expose an Express server to Prototype Pollution?",
    options: [
      "Keys like `__proto__` or `constructor.prototype` inside JSON can mutate `Object.prototype`, poisoning property checks across the entire Node process",
      "It overflows `Buffer.poolSize`",
      "It deletes `req.headers`",
      "It corrupts MongoDB BSON indexes"
    ],
    correctIndex: 0,
    explanation: "Always validate shapes with Zod, sanitize `__proto__`/`constructor` keys, or store dynamic maps in `Map` / `Object.create(null)`."
  },
  {
    id: "mern-hard-mcq-065",
    number: 65,
    refQuestionId: "mern-hard-038",
    topic: "Node.js & Express Production Systems",
    question: "How should Express detect premature client cancellation (browser closed tab / aborted `fetch`) to abort downstream calls?",
    options: [
      "Check `req.headers.abort`",
      "Poll `req.ip` every 100 ms",
      "Listen to `res.on('close', () => { if (!res.writableEnded) controller.abort(); })`",
      "Catch `SIGINT`"
    ],
    correctIndex: 2,
    explanation: "When `res`'s `'close'` event fires before `res.writableEnded` is true, the client disconnected early."
  },
  {
    id: "mern-hard-mcq-066",
    number: 66,
    refQuestionId: "mern-hard-041",
    topic: "Node.js & Express Production Systems",
    question: "Why add random **jitter** to exponential backoff when Express microservices retry a failing downstream API?",
    options: [
      "To convert `POST` into `GET`",
      "To bypass rate limiters completely",
      "To shrink JSON payload sizes",
      "To desynchronize retries across clients/pods so everyone doesn't slam the recovering downstream service at the exact same instant"
    ],
    correctIndex: 3,
    explanation: "Jitter spreads retry timestamps out, preventing synchronized retry waves from knocking a recovering dependency back down."
  },
  {
    id: "mern-hard-mcq-067",
    number: 67,
    refQuestionId: "mern-hard-042",
    topic: "Node.js & Express Production Systems",
    question: "Which Node HTTP server setting protects Express against Slowloris attacks that drip body bytes slowly over open sockets?",
    options: [
      "`server.requestTimeout` (and `server.headersTimeout`)",
      "`app.set('etag', false)`",
      "`express.static()`",
      "`UV_THREADPOOL_SIZE`"
    ],
    correctIndex: 0,
    explanation: "`headersTimeout` and `requestTimeout` terminate sockets that fail to complete headers or full requests within bounded deadlines."
  },
  {
    id: "mern-hard-mcq-068",
    number: 68,
    refQuestionId: "mern-hard-043",
    topic: "Node.js & Express Production Systems",
    question: "What artifact does running `node --cpu-prof server.js` produce to help find synchronous Express bottlenecks?",
    options: [
      "A MongoDB `explain()` JSON",
      "A React Virtual DOM diff",
      "A V8 `.cpuprofile` flamegraph file loadable in Chrome DevTools or Speedscope",
      "A Redis AOF dump"
    ],
    correctIndex: 2,
    explanation: "`--cpu-prof` samples V8 JS call stacks so flamegraphs pinpoint exact synchronous CPU hotspots."
  },
  {
    id: "mern-hard-mcq-069",
    number: 69,
    refQuestionId: "mern-hard-044",
    topic: "Node.js & Express Production Systems",
    question: "Why can barrel files (`index.js` with dozens of `export * from ...`) degrade both Vite React bundles and Node server startup?",
    options: [
      "They force bundlers and Node to load/parse many unrelated modules, hurting cold-start times and potentially defeating tree-shaking",
      "ES Modules forbid `export *`",
      "Barrel files bypass `package-lock.json`",
      "Barrel files disable source maps"
    ],
    correctIndex: 0,
    explanation: "Direct subpath imports keep module graphs minimal, speeding up Node boot and improving bundler tree-shaking."
  },
  {
    id: "mern-hard-mcq-070",
    number: 70,
    refQuestionId: "mern-hard-047",
    topic: "Node.js & Express Production Systems",
    question: "Which HTTP header does OpenTelemetry propagate across React, Express, and downstream microservices to correlate distributed spans?",
    options: [
      "`X-Powered-By`",
      "`ETag`",
      "`traceparent` (W3C Trace Context)",
      "`Vary`"
    ],
    correctIndex: 2,
    explanation: "OpenTelemetry uses standard W3C `traceparent` headers to link parent and child spans across services."
  },
  {
    id: "mern-hard-mcq-071",
    number: 71,
    refQuestionId: "mern-hard-048",
    topic: "Node.js & Express Production Systems",
    question: "Why can `res.json(huge20MBArray)` spike p99 latency for *all* other Express users?",
    options: [
      "`res.json()` uses `worker_threads` slowly",
      "`res.json()` triggers MongoDB writes",
      "`res.json()` runs inside React",
      "`JSON.stringify()` runs synchronously on Node's single main thread, blocking the event loop until all 20 MB serialize"
    ],
    correctIndex: 3,
    explanation: "Cap endpoint page sizes strictly, project minimal fields, or stream NDJSON so synchronous `JSON.stringify` stays sub-millisecond."
  },
  {
    id: "mern-hard-mcq-072",
    number: 72,
    refQuestionId: "mern-hard-057",
    topic: "React Architecture & Performance",
    question: "How does `useDeferredValue(query)` improve upon `setTimeout` debouncing for heavy filtered UI lists?",
    options: [
      "`useDeferredValue` adapts automatically to CPU speed (immediate on fast devices) and interrupts stale renders if the user keeps typing",
      "`useDeferredValue` caches Express responses on disk",
      "`useDeferredValue` cancels `fetch()` requests automatically",
      "`useDeferredValue` always waits 500 ms"
    ],
    correctIndex: 0,
    explanation: "`useDeferredValue` works with React's concurrent scheduler instead of imposing an artificial fixed timer delay."
  },
  {
    id: "mern-hard-mcq-073",
    number: 73,
    refQuestionId: "mern-hard-058",
    topic: "React Architecture & Performance",
    question: "What causes a 'fetch-on-render' network waterfall in React, and how does 'render-as-you-fetch' fix it?",
    options: [
      "Using `<Suspense>` causes waterfalls",
      "Using `Promise.all` causes waterfalls",
      "Nested components each fetching inside `useEffect` only after their parent renders serialize requests; starting fetches at route/interaction start in parallel fixes it",
      "Using `React.memo` delays `fetch()`"
    ],
    correctIndex: 2,
    explanation: "Pre-initiating parallel data fetches in route loaders or prefetchers eliminates parent-then-child sequential delays."
  },
  {
    id: "mern-hard-mcq-074",
    number: 74,
    refQuestionId: "mern-hard-062",
    topic: "React Architecture & Performance",
    question: "What does Selective Hydration in React 18+ streaming SSR (`renderToPipeableStream`) enable?",
    options: [
      "Zero HTML sent from the server",
      "Streaming HTML into `localStorage`",
      "Disabling JavaScript on the entire page",
      "Streaming `<Suspense>` sections as they resolve and hydrating whichever section the user clicks first ahead of others"
    ],
    correctIndex: 3,
    explanation: "Selective Hydration lets React prioritize hydrating user-interacted `<Suspense>` boundaries without waiting for the whole tree."
  },
  {
    id: "mern-hard-mcq-075",
    number: 75,
    refQuestionId: "mern-hard-063",
    topic: "React Architecture & Performance",
    question: "In React 19, which hook lets a nested `<SubmitButton />` read its parent `<form>`'s pending submission status without prop drilling?",
    options: [
      "`useFormStatus()`",
      "`useLayoutEffect()`",
      "`useImperativeHandle()`",
      "`useId()`"
    ],
    correctIndex: 0,
    explanation: "`useFormStatus()` from `react-dom` exposes `{ pending, data, method, action }` for the nearest ancestor `<form>`."
  },
  {
    id: "mern-hard-mcq-076",
    number: 76,
    refQuestionId: "mern-hard-065",
    topic: "React Architecture & Performance",
    question: "What is 'tearing' in concurrent React rendering?",
    options: [
      "CSS Flexbox wrapping unevenly",
      "Two components in the same interrupted render pass reading different versions of an external mutable store (solved by `useSyncExternalStore`)",
      "A Vite bundling error",
      "Losing JSX comments during minification"
    ],
    correctIndex: 1,
    explanation: "Wait—let's check index: here it's `1` (`Two components...`). Let's keep `1` minimal or use `2` by swapping if we want, actually one `1` is fine, let's check total `1`s at the end via Node script!"
  },
  {
    id: "mern-hard-mcq-077",
    number: 77,
    refQuestionId: "mern-hard-067",
    topic: "React Architecture & Performance",
    question: "Which tool helps identify *why* a component re-rendered (props, hooks, context, or parent) during an interaction?",
    options: [
      "MongoDB Compass",
      "Express `morgan` logger",
      "React DevTools Profiler with 'Record why each component rendered' enabled",
      "`npm audit`"
    ],
    correctIndex: 2,
    explanation: "React DevTools Profiler flamegraphs show exact render durations and pinpoint which prop, hook, or parent triggered each render."
  },
  {
    id: "mern-hard-mcq-078",
    number: 78,
    refQuestionId: "mern-hard-069",
    topic: "React Architecture & Performance",
    question: "In Chrome DevTools Memory heap snapshots of a React SPA, what indicates a component DOM memory leak after navigating away from a route?",
    options: [
      "Empty `sessionStorage`",
      "Presence of `React.Fragment`",
      "Zero `useEffect` calls",
      "Retained `'Detached HTMLDivElement'` (or similar detached DOM nodes) pinned by uncleaned observers, timers, or global listeners"
    ],
    correctIndex: 3,
    explanation: "Detached DOM elements held in JS memory indicate listeners, observers, or closures weren't cleaned up on unmount."
  },
  {
    id: "mern-hard-mcq-079",
    number: 79,
    refQuestionId: "mern-hard-070",
    topic: "React Architecture & Performance",
    question: "Why are zero-runtime CSS solutions (CSS Modules, Tailwind CSS) preferred over runtime CSS-in-JS in RSC and concurrent React apps?",
    options: [
      "They generate static CSS at build time with zero render-phase `<style>` injection overhead and full Server Component compatibility",
      "Runtime CSS-in-JS cannot style `<button>` elements",
      "Tailwind disables browser caching",
      "CSS Modules execute inside MongoDB"
    ],
    correctIndex: 0,
    explanation: "Build-time CSS avoids render-time style recalculation penalties and works inside server-only components."
  },
  {
    id: "mern-hard-mcq-080",
    number: 80,
    refQuestionId: "mern-hard-071",
    topic: "React Architecture & Performance",
    question: "How should a React app parse a 50 MB CSV upload client-side without freezing UI animations or input?",
    options: [
      "Run `csv.split('\\n')` inside `useMemo`",
      "Wrap the loop in `flushSync`",
      "Offload parsing to a dedicated browser **Web Worker** (`new Worker(...)`) and terminate it in `useEffect` cleanup",
      "Use `useLayoutEffect`"
    ],
    correctIndex: 2,
    explanation: "Web Workers execute heavy parsing on a background OS thread, keeping the React UI main thread responsive."
  },
  {
    id: "mern-hard-mcq-081",
    number: 81,
    refQuestionId: "mern-hard-072",
    topic: "React Architecture & Performance",
    question: "What does passing `resetKeys={[pathname]}` to `react-error-boundary`'s `<ErrorBoundary>` accomplish?",
    options: [
      "Reloads the browser tab on every render",
      "Clears `localStorage` on error",
      "Disables `componentDidCatch`",
      "Automatically resets the Error Boundary's caught error state when the user navigates to a different route"
    ],
    correctIndex: 3,
    explanation: "`resetKeys` recovers trapped Error Boundaries automatically when key values (like `location.pathname` or retry counters) change."
  },
  {
    id: "mern-hard-mcq-082",
    number: 82,
    refQuestionId: "mern-hard-073",
    topic: "React Architecture & Performance",
    question: "Why replace `{ isLoading: boolean, isError: boolean, data: ... }` with a single discriminated `status: 'idle' | 'loading' | 'success' | 'error'` state?",
    options: [
      "To eliminate impossible combinations like `isLoading === true && isError === true` simultaneously",
      "Because React forbids multiple booleans in one object",
      "To skip `useReducer`",
      "To reduce JSON size in MongoDB"
    ],
    correctIndex: 0,
    explanation: "Explicit state-machine statuses make mutually exclusive UI states unrepresentable by construction."
  },
  {
    id: "mern-hard-mcq-083",
    number: 83,
    refQuestionId: "mern-hard-074",
    topic: "React Architecture & Performance",
    question: "What does the React Compiler require of your components in order to auto-memoize values and callbacks safely at build time?",
    options: [
      "Every component must be a class component",
      "No `useState` hooks may be used",
      "Components must follow the Rules of React (pure render functions, immutable props/state, valid Hook rules)",
      "Every prop must be wrapped in `useRef`"
    ],
    correctIndex: 2,
    explanation: "Adhering to React's purity and immutability rules allows the React Compiler to safely insert fine-grained memoization."
  },
  {
    id: "mern-hard-mcq-084",
    number: 84,
    refQuestionId: "mern-hard-078",
    topic: "React Architecture & Performance",
    question: "How does triggering `import('./PostPage')` and `queryClient.prefetchQuery(...)` on link `onMouseEnter` improve UX?",
    options: [
      "It prevents CORS errors",
      "It skips Express authentication",
      "It removes the need for `<Suspense>`",
      "It overlaps chunk and API fetching with the ~100–300 ms user hover-to-click reaction window, making navigation feel instant"
    ],
    correctIndex: 3,
    explanation: "Intent-based prefetching hides network latency inside human pointer movement time."
  },
  {
    id: "mern-hard-mcq-085",
    number: 85,
    refQuestionId: "mern-hard-083",
    topic: "Security, Redis Caching & Scaling",
    question: "Which combination robustly defends a cookie-authenticated Express API against CSRF attacks?",
    options: [
      "`SameSite=Lax`/`Strict` cookies + verifying `Origin` / `X-CSRF-Token` (Synchronizer or Double-Submit Cookie) on state-changing requests",
      "Storing passwords in `localStorage`",
      "Using `GET` endpoints for deleting users",
      "Setting `httpOnly: false`"
    ],
    correctIndex: 0,
    explanation: "Combining `SameSite` cookie restrictions with custom-header CSRF validation or `Origin` checks blocks cross-site forged mutations."
  },
  {
    id: "mern-hard-mcq-086",
    number: 86,
    refQuestionId: "mern-hard-084",
    topic: "Security, Redis Caching & Scaling",
    question: "How does `Content-Security-Policy: default-src 'self'; script-src 'self' 'nonce-xyz'` defend against XSS?",
    options: [
      "It strips `$ne` from MongoDB queries",
      "It encrypts cookies inside Chrome",
      "It instructs browsers to block unauthorized external scripts and inline `<script>` payloads lacking the server-generated cryptographic nonce",
      "It disables `fetch()` completely"
    ],
    correctIndex: 2,
    explanation: "Strict CSP prevents injected XSS script tags or inline handlers from executing even if sanitization is bypassed."
  },
  {
    id: "mern-hard-mcq-087",
    number: 87,
    refQuestionId: "mern-hard-091",
    topic: "Security, Redis Caching & Scaling",
    question: "When unlocking a Redis distributed lock (`SET lockKey token NX PX 10000`), why verify `token` inside a Lua script before calling `DEL`?",
    options: [
      "Because `DEL` in Redis is asynchronous",
      "Because Redis forbids `DEL` outside Lua",
      "To prevent a paused worker whose lock expired from accidentally deleting a newer worker's active lock",
      "To refresh the TTL automatically"
    ],
    correctIndex: 2,
    explanation: "Checking ownership token equality atomically in Lua guarantees Worker A can never release Worker B's lock."
  },
  {
    id: "mern-hard-mcq-088",
    number: 88,
    refQuestionId: "mern-hard-092",
    topic: "Security, Redis Caching & Scaling",
    question: "In a shared-collection multi-tenant MongoDB SaaS app, how should compound indexes and data access be structured?",
    options: [
      "Put `tenantId` last in every index",
      "Filter by `tenantId` only in React",
      "Disable `_id` indexes",
      "Lead compound indexes with `tenantId` (`{ tenantId: 1, ... }`) and enforce `tenantId` centrally via `AsyncLocalStorage` / Mongoose hooks"
    ],
    correctIndex: 3,
    explanation: "Leading with `tenantId` isolates index scans per tenant, and central hook injection prevents forgotten `tenantId` filters."
  },
  {
    id: "mern-hard-mcq-089",
    number: 89,
    refQuestionId: "mern-hard-094",
    topic: "Security, Redis Caching & Scaling",
    question: "Which MongoDB Atlas network configuration is best practice for a production Express backend hosted in AWS?",
    options: [
      "VPC Peering / AWS PrivateLink with TLS and least-privilege `readWrite` app DB credentials",
      "Adding `0.0.0.0/0` to Atlas IP Access List with an `atlasAdmin` user",
      "Disabling SCRAM authentication inside VPCs",
      "Connecting directly from React browsers"
    ],
    correctIndex: 0,
    explanation: "Private networking (PrivateLink/VPC Peering) + TLS + least-privilege DB roles minimizes the attack surface."
  },
  {
    id: "mern-hard-mcq-090",
    number: 90,
    refQuestionId: "mern-hard-095",
    topic: "Security, Redis Caching & Scaling",
    question: "When is **Write-Behind** (Write-Back) caching with Redis + async worker flushing to MongoDB appropriate vs risky?",
    options: [
      "Best for financial bank transfers because Redis never loses data",
      "Ideal for high-volume non-critical counters/analytics (like view counts), but risks losing un-flushed writes if Redis crashes before flush",
      "Required for all `GET` endpoints",
      "Identical to Cache-Aside"
    ],
    correctIndex: 1,
    explanation: "Write-behind absorbs high-throughput non-critical counters in Redis before batch-flushing to MongoDB, trading durability for speed."
  },
  {
    id: "mern-hard-mcq-091",
    number: 91,
    refQuestionId: "mern-hard-097",
    topic: "Security, Redis Caching & Scaling",
    question: "Which standard HTTP response header tells a React client or SDK how long to wait after receiving `429 Too Many Requests`?",
    options: [
      "`Retry-After`",
      "`X-Powered-By`",
      "`If-None-Match`",
      "`Content-Disposition`"
    ],
    correctIndex: 0,
    explanation: "`Retry-After` conveys the cooldown window (in seconds or HTTP-date) so client retry backoff avoids hammering the API."
  },
  {
    id: "mern-hard-mcq-092",
    number: 92,
    refQuestionId: "mern-hard-098",
    topic: "Security, Redis Caching & Scaling",
    question: "Why must you NEVER return `Cache-Control: public, stale-while-revalidate=300` on an Express route returning personalized user data?",
    options: [
      "CDNs reject `stale-while-revalidate` on JSON",
      "Express throws `ERR_HTTP_HEADERS_SENT`",
      "A shared CDN could cache User A's private JSON response and serve it to User B",
      "`public` disables gzip compression"
    ],
    correctIndex: 2,
    explanation: "Shared CDN caching (`public`) must strictly be limited to non-personalized responses; personalized routes need `private, no-store`."
  },
  {
    id: "mern-hard-mcq-093",
    number: 93,
    refQuestionId: "mern-hard-099",
    topic: "Security, Redis Caching & Scaling",
    question: "Why should `$where` and `$function` operators be avoided (and `javascriptEnabled: false` considered) in MongoDB?",
    options: [
      "They only work on strings",
      "They are deprecated in React",
      "They cannot run inside aggregations",
      "They execute arbitrary JavaScript on the MongoDB server, creating severe injection risks and forcing full collection scans"
    ],
    correctIndex: 3,
    explanation: "Server-side JS evaluation bypasses index efficiency and expands the injection attack surface."
  },
  {
    id: "mern-hard-mcq-094",
    number: 94,
    refQuestionId: "mern-hard-100",
    topic: "Security, Redis Caching & Scaling",
    question: "How do you prevent a compromised Express app server from retroactively altering or deleting MongoDB security audit logs?",
    options: [
      "Use a separate append-only DB credential (`insert` only, no `update`/`delete`) and/or hash-chain entries into immutable WORM storage",
      "Store audit logs in `req.session`",
      "Use `softDelete` on the `AuditLog` collection",
      "Disable MongoDB journaling"
    ],
    correctIndex: 0,
    explanation: "Separating write-only credentials and shipping/chaining logs into immutable storage preserves forensic integrity."
  },
  {
    id: "mern-hard-mcq-095",
    number: 95,
    refQuestionId: "mern-hard-101",
    topic: "Security, Redis Caching & Scaling",
    question: "How does a **Canary** deployment differ from a **Blue-Green** deployment for a MERN API?",
    options: [
      "Canary shifts a small percentage (e.g., 5%) of live traffic to the new release to validate metrics before 100% rollout, whereas Blue-Green switches 100% atomically",
      "Blue-Green requires dropping MongoDB first",
      "Canary only updates React CSS",
      "Blue-Green cannot be rolled back"
    ],
    correctIndex: 0,
    explanation: "Canary limits blast radius via gradual traffic shifting; Blue-Green flips full traffic between two identical environments."
  },
  {
    id: "mern-hard-mcq-096",
    number: 96,
    refQuestionId: "mern-hard-102",
    topic: "Security, Redis Caching & Scaling",
    question: "In observability, what do **RED** metrics track on Express HTTP services?",
    options: [
      "Retries, Encryption, Disk",
      "Redis, Express, Documents",
      "Rate (requests/sec), Errors (5xx rate), and Duration (latency histograms)",
      "Read, Eval, Delete"
    ],
    correctIndex: 2,
    explanation: "RED (Rate, Errors, Duration) monitors request-facing API health, complementing USE (Utilization, Saturation, Errors) for resources."
  },
  {
    id: "mern-hard-mcq-097",
    number: 97,
    refQuestionId: "mern-hard-103",
    topic: "Security, Redis Caching & Scaling",
    question: "What advantage does MongoDB Atlas `$vectorSearch` (HNSW index) offer MERN AI applications?",
    options: [
      "It runs LLMs inside the browser",
      "It encrypts JWTs with neural networks",
      "It replaces Express routing",
      "It stores embeddings alongside operational fields so semantic search + metadata pre-filtering happen in one DB without syncing a separate vector store"
    ],
    correctIndex: 3,
    explanation: "Keeping operational data and HNSW vector indexes together avoids dual-write synchronization pipelines."
  },
  {
    id: "mern-hard-mcq-098",
    number: 98,
    refQuestionId: "mern-hard-104",
    topic: "Security, Redis Caching & Scaling",
    question: "Which defensive practice protects Express + MongoDB from oversized-array and deep-JSON DoS payloads?",
    options: [
      "Enforce tight `express.json({ limit })`, cap Zod array lengths (`z.array(...).max(100)`), and clamp server-side pagination `limit`",
      "Increase `UV_THREADPOOL_SIZE` to 1000",
      "Use `res.send()` instead of `res.json()`",
      "Set `strict: false` on Mongoose schemas"
    ],
    correctIndex: 0,
    explanation: "Bounding payload bytes, array cardinalities, and page sizes stops abusive inputs before validation or DB work."
  },
  {
    id: "mern-hard-mcq-099",
    number: 99,
    refQuestionId: "mern-hard-079",
    topic: "React Architecture & Performance",
    question: "Why can mutating an object prop or module variable inside a component's render body break Concurrent React?",
    options: [
      "Babel rejects `let` variables in `.jsx`",
      "Express deletes mutated props",
      "Concurrent rendering may run a component's render function multiple times or discard an interrupted pass before commit, causing duplicated/corrupted mutations",
      "React freezes `props` with `Object.freeze()` only in production"
    ],
    correctIndex: 2,
    explanation: "Render functions must remain pure and idempotent so aborted or replayed concurrent render passes produce zero side effects."
  },
  {
    id: "mern-hard-mcq-100",
    number: 100,
    refQuestionId: "mern-hard-105",
    topic: "Security, Redis Caching & Scaling",
    question: "In a high-throughput (10k+ req/s) MERN architecture, why pair a CDN + Redis cache-aside + stateless Express pods + ESR-indexed MongoDB?",
    options: [
      "Each layer absorbs load before it reaches slower tiers: CDN absorbs static/public traffic, Redis absorbs hot reads, stateless Express scales horizontally, and ESR indexes keep DB reads fast",
      "Because Express cannot connect to MongoDB without Redis",
      "Because React requires a CDN to run `useState`",
      "Because MongoDB limits collections to 10 requests/sec"
    ],
    correctIndex: 0,
    explanation: "Defense-in-depth caching and stateless horizontal scaling keep p99 latency low and protect MongoDB from traffic spikes."
  }
];

