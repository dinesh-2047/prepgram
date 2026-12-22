export const MCQS = [
  {
    id: "mern-medium-mcq-001",
    number: 1,
    refQuestionId: "mern-medium-001",
    topic: "Mongoose & MongoDB Modeling",
    question: "What does `mongoose.model('User', userSchema)` return?",
    options: [
      "A raw MongoDB cursor",
      "A compiled Model constructor bound to the `users` collection for querying and persisting documents",
      "A validated JSON string of the schema",
      "An Express Router instance"
    ],
    correctIndex: 1,
    explanation: "`mongoose.model()` compiles a Schema into a Model constructor bound to the pluralized collection."
  },
  {
    id: "mern-medium-mcq-002",
    number: 2,
    refQuestionId: "mern-medium-002",
    topic: "Mongoose & MongoDB Modeling",
    question: "What happens if `req.body.role` is `'superadmin'` (not in `enum: ['user', 'admin']`) during this call?",
    code: `const updated = await User.findByIdAndUpdate(id, { $set: { role: req.body.role } }, { new: true });`,
    language: "javascript",
    options: [
      "Mongoose rejects the update with a `ValidationError`",
      "Mongoose silently strips `role` from `$set`",
      "Mongoose writes `'superadmin'` anyway because update queries skip schema validators unless `runValidators: true` is set",
      "MongoDB crashes with error code `11000`"
    ],
    correctIndex: 2,
    explanation: "Mongoose update methods skip schema validators by default; pass `{ runValidators: true }` to enforce `enum` and custom validators."
  },
  {
    id: "mern-medium-mcq-003",
    number: 3,
    refQuestionId: "mern-medium-003",
    topic: "Mongoose & MongoDB Modeling",
    question: "How does Mongoose execute `.populate('author', 'name')` under the hood?",
    options: [
      "It translates the query into a single server-side `$lookup` aggregation stage automatically",
      "It creates a SQL foreign-key join inside WiredTiger",
      "It executes a separate `$in` query against the `Author` collection and stitches documents together in Node.js memory",
      "It duplicates the `Author` document into MongoDB's oplog"
    ],
    correctIndex: 2,
    explanation: "Mongoose `.populate()` issues extra `$in` queries after the main query and merges referenced docs in application memory."
  },
  {
    id: "mern-medium-mcq-004",
    number: 4,
    refQuestionId: "mern-medium-004",
    topic: "Mongoose & MongoDB Modeling",
    question: "What trade-off do you accept when adding `.lean()` to a Mongoose `find()` query?",
    options: [
      "Queries skip MongoDB indexes",
      "You get much faster plain JS objects with lower memory, but lose `.save()`, getters, and unconfigured virtuals",
      "Schema `select: false` fields become exposed automatically",
      "`.lean()` returns BSON Buffers instead of objects"
    ],
    correctIndex: 1,
    explanation: "`.lean()` skips MongooseDocument hydration, making read-only routes much faster while omitting `.save()` and default virtuals."
  },
  {
    id: "mern-medium-mcq-005",
    number: 5,
    refQuestionId: "mern-medium-005",
    topic: "Mongoose & MongoDB Modeling",
    question: "Why might a virtual property like `fullName` be missing from `res.json(user)` in Express?",
    options: [
      "Virtuals only work with `.lean()` queries",
      "Virtuals are excluded from `toJSON()` by default unless `{ toJSON: { virtuals: true } }` is configured on the schema",
      "Express strips virtual properties automatically",
      "Virtuals require `select: true` in the query"
    ],
    correctIndex: 1,
    explanation: "Mongoose omits virtuals during `toJSON()`/`toObject()` serialization unless `virtuals: true` is explicitly enabled in schema options."
  },
  {
    id: "mern-medium-mcq-006",
    number: 6,
    refQuestionId: "mern-medium-006",
    topic: "Mongoose & MongoDB Modeling",
    question: "Which Mongoose operation will NOT trigger a `userSchema.pre('save', ...)` middleware hook?",
    options: [
      "`await user.save()`",
      "`await User.create({ email, passwordHash })`",
      "`await User.findByIdAndUpdate(id, { passwordHash: newPass })`",
      "Creating a `new User(...)` followed by `.save()`"
    ],
    correctIndex: 2,
    explanation: "`pre('save')` is document middleware; `findByIdAndUpdate` triggers `findOneAndUpdate` query middleware instead."
  },
  {
    id: "mern-medium-mcq-007",
    number: 7,
    refQuestionId: "mern-medium-007",
    topic: "Mongoose & MongoDB Modeling",
    question: "Given `passwordHash: { type: String, select: false }`, how do you retrieve `passwordHash` during login?",
    options: [
      "`User.findOne({ email }).select('+passwordHash')`",
      "`User.findOne({ email }).populate('passwordHash')`",
      "`User.findOne({ email }).lean({ virtuals: true })`",
      "`User.findOne({ email }, { passwordHash: 0 })`"
    ],
    correctIndex: 0,
    explanation: "Prefixing the path with `+` inside `.select('+passwordHash')` overrides `select: false` for that query."
  },
  {
    id: "mern-medium-mcq-008",
    number: 8,
    refQuestionId: "mern-medium-008",
    topic: "Mongoose & MongoDB Modeling",
    question: "What error does MongoDB throw when two users insert the same value into a field marked `unique: true` in Mongoose?",
    options: [
      "A Mongoose `ValidationError`",
      "A `CastError`",
      "A driver `MongoServerError` with `err.code === 11000`",
      "An `ERR_HTTP_HEADERS_SENT` error"
    ],
    correctIndex: 2,
    explanation: "`unique: true` builds a MongoDB unique index rather than a JS validator, raising Mongo error `11000` on duplicates."
  },
  {
    id: "mern-medium-mcq-009",
    number: 9,
    refQuestionId: "mern-medium-009",
    topic: "Mongoose & MongoDB Modeling",
    question: "When should you use `refPath` instead of a static `ref` on a Mongoose `ObjectId` field?",
    options: [
      "When a reference can point dynamically to documents in different collections based on another field's model name",
      "When referencing an external SQL database",
      "When you want `.populate()` to return plain arrays of IDs",
      "When storing embedded subdocuments"
    ],
    correctIndex: 0,
    explanation: "`refPath` enables polymorphic references by reading the target Model name from another field on the document."
  },
  {
    id: "mern-medium-mcq-010",
    number: 10,
    refQuestionId: "mern-medium-012",
    topic: "Mongoose & MongoDB Modeling",
    question: "Why is `await User.exists({ email })` faster than `await User.findOne({ email })` for checking email availability?",
    options: [
      "`exists()` checks an in-memory Bloom filter inside Express",
      "`exists()` automatically limits to 1, projects only `_id`, and skips full document hydration",
      "`exists()` bypasses MongoDB authentication",
      "`exists()` caches every email forever in Mongoose"
    ],
    correctIndex: 1,
    explanation: "`Model.exists()` projects `{ _id: 1 }`, applies `limit(1)`, and uses `lean()`, returning `{ _id }` or `null` with minimal overhead."
  },
  {
    id: "mern-medium-mcq-011",
    number: 11,
    refQuestionId: "mern-medium-014",
    topic: "Mongoose & MongoDB Modeling",
    question: "After mutating `user.settings.theme = 'dark'` on a `Schema.Types.Mixed` field, what must you call before `await user.save()`?",
    options: [
      "`user.setModified('settings')`",
      "`user.markModified('settings')`",
      "`user.validate()`",
      "`user.lean()`"
    ],
    correctIndex: 1,
    explanation: "Mongoose cannot auto-track deep mutations inside `Mixed` fields; `markModified('path')` flags the field for `$set` persistence."
  },
  {
    id: "mern-medium-mcq-012",
    number: 12,
    refQuestionId: "mern-medium-015",
    topic: "Mongoose & MongoDB Modeling",
    question: "Why should you avoid arrow functions when defining `schema.methods` or `schema.statics` in Mongoose?",
    options: [
      "Arrow functions cannot be `async`",
      "Arrow functions lexically bind `this`, preventing Mongoose from binding `this` to the document or Model",
      "Mongoose throws a SyntaxError if `=>` is used",
      "Arrow functions strip virtual fields"
    ],
    correctIndex: 1,
    explanation: "Regular `function` expressions are required so `this` binds dynamically to the document (`methods`) or Model (`statics`)."
  },
  {
    id: "mern-medium-mcq-013",
    number: 13,
    refQuestionId: "mern-medium-018",
    topic: "Mongoose & MongoDB Modeling",
    question: "What HTTP status code should your Express error handler return for a Mongoose `CastError` (e.g., `/api/users/invalid-id`)?",
    options: [
      "500 Internal Server Error",
      "403 Forbidden",
      "400 Bad Request",
      "502 Bad Gateway"
    ],
    correctIndex: 2,
    explanation: "A `CastError` indicates malformed client input (like an invalid ObjectId string), which maps cleanly to `400 Bad Request`."
  },
  {
    id: "mern-medium-mcq-014",
    number: 14,
    refQuestionId: "mern-medium-021",
    topic: "Mongoose & MongoDB Modeling",
    question: "What problem does Mongoose's virtual populate (`localField: '_id', foreignField: 'author'`) solve?",
    options: [
      "It enables querying child documents for a parent without storing a growing array of child IDs on the parent document",
      "It encrypts `_id` values in JSON responses",
      "It prevents `pre('save')` hooks from running",
      "It removes the need for indexes on `foreignField`"
    ],
    correctIndex: 0,
    explanation: "Virtual populate resolves reverse one-to-many relations on demand while keeping the parent document compact."
  },
  {
    id: "mern-medium-mcq-015",
    number: 15,
    refQuestionId: "mern-medium-025",
    topic: "Mongoose & MongoDB Modeling",
    question: "How does `Model.insertMany(docs)` behave differently from `Model.create(docs)` in Mongoose?",
    options: [
      "`insertMany` runs `pre('save')` hooks on every document individually",
      "`insertMany` sends a single batch insert to MongoDB and skips `pre('save')` middleware",
      "`insertMany` ignores schema validation completely",
      "`insertMany` can only insert one document at a time"
    ],
    correctIndex: 1,
    explanation: "`insertMany()` validates documents and sends a single bulk write without triggering per-document `save` hooks."
  },
  {
    id: "mern-medium-mcq-016",
    number: 16,
    refQuestionId: "mern-medium-027",
    topic: "Express Middleware & API Design",
    question: "Why do Express global error handlers distinguish operational errors (`AppError`) from unexpected programmer bugs?",
    options: [
      "To return safe, informative messages for expected `4xx` errors while hiding internal stack traces (`500`) in production",
      "To bypass `helmet()` headers on errors",
      "To restart MongoDB whenever a `404` occurs",
      "To convert all `500` errors into `200 OK`"
    ],
    correctIndex: 0,
    explanation: "Operational `AppError` messages are safe to expose to clients, whereas unexpected programmer bugs should log internally and return a generic `500`."
  },
  {
    id: "mern-medium-mcq-017",
    number: 17,
    refQuestionId: "mern-medium-028",
    topic: "Express Middleware & API Design",
    question: "What does this `catchAsync` helper accomplish in an Express 4 app?",
    code: `const catchAsync = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};`,
    language: "javascript",
    options: [
      "It caches HTTP GET responses in RAM",
      "It retries failed database queries three times automatically",
      "It forwards any rejected Promise from an async route handler to Express's `next(err)` error middleware",
      "It turns synchronous routes into worker threads"
    ],
    correctIndex: 2,
    explanation: "Wrapping async handlers with `.catch(next)` guarantees rejected promises reach the 4-argument Express error middleware."
  },
  {
    id: "mern-medium-mcq-018",
    number: 18,
    refQuestionId: "mern-medium-029",
    topic: "Express Middleware & API Design",
    question: "What happens if an Express CORS config sets BOTH `origin: '*'` and `credentials: true`?",
    options: [
      "Browsers reject the response because wildcard `*` is forbidden when `Access-Control-Allow-Credentials: true` is used",
      "Cookies are automatically converted to `localStorage`",
      "Express throws a startup error",
      "All origins gain admin access"
    ],
    correctIndex: 0,
    explanation: "The Fetch/CORS spec forbids `*` with `credentials: true`; Express must echo a validated explicit origin from an allowlist."
  },
  {
    id: "mern-medium-mcq-019",
    number: 19,
    refQuestionId: "mern-medium-030",
    topic: "Express Middleware & API Design",
    question: "Why does `express-rate-limit` with its default store fail to enforce strict global limits when running 4 Node containers behind a load balancer?",
    options: [
      "Its default `MemoryStore` is isolated per Node process, so each container counts requests independently",
      "It only counts `GET` requests",
      "Load balancers strip IP addresses completely",
      "`express-rate-limit` disables itself in `NODE_ENV=production`"
    ],
    correctIndex: 0,
    explanation: "Multi-instance Express deployments need a shared centralized store like Redis (`rate-limit-redis`) for consistent limits."
  },
  {
    id: "mern-medium-mcq-020",
    number: 20,
    refQuestionId: "mern-medium-031",
    topic: "Express Middleware & API Design",
    question: "In Zod request-validation middleware, why is assigning `req.body = result.data` a security best practice?",
    options: [
      "It encrypts `req.body` before Mongoose reads it",
      "It strips unrecognized keys (preventing mass assignment) and provides type-coerced fields",
      "It skips MongoDB schema validation",
      "It caches the payload for future requests"
    ],
    correctIndex: 1,
    explanation: "`result.data` from `z.object(...)` strips extra unexpected properties by default, neutralizing mass-assignment injection."
  },
  {
    id: "mern-medium-mcq-021",
    number: 21,
    refQuestionId: "mern-medium-034",
    topic: "Express Middleware & API Design",
    question: "Why should `multer` always be configured with `limits.fileSize` and a `fileFilter`?",
    options: [
      "To convert PNGs into WebP automatically",
      "To prevent oversized uploads from exhausting server RAM/disk and reject disallowed MIME types early",
      "Because Express refuses multipart requests without `limits`",
      "To store files directly inside MongoDB ObjectIds"
    ],
    correctIndex: 1,
    explanation: "Enforcing upload byte limits and MIME allowlists protects Node from DoS memory/disk exhaustion and malicious file uploads."
  },
  {
    id: "mern-medium-mcq-022",
    number: 22,
    refQuestionId: "mern-medium-036",
    topic: "Express Middleware & API Design",
    question: "Why must an Express Stripe webhook route use `express.raw({ type: 'application/json' })` BEFORE global `app.use(express.json())`?",
    options: [
      "Stripe webhooks send XML instead of JSON",
      "`express.json()` parses and discards the raw byte buffer needed to verify Stripe's cryptographic HMAC signature",
      "`express.raw()` automatically decodes JWTs",
      "Express cannot handle `POST` routes without `express.raw()`"
    ],
    correctIndex: 1,
    explanation: "Webhook HMAC signatures are calculated over exact raw wire bytes; parsed JSON cannot reliably reconstruct exact byte formatting."
  },
  {
    id: "mern-medium-mcq-023",
    number: 23,
    refQuestionId: "mern-medium-039",
    topic: "Express Middleware & API Design",
    question: "Which `Content-Type` header and cleanup listener are required for Server-Sent Events (SSE) in Express?",
    options: [
      "`application/json` and `res.on('finish')`",
      "`text/event-stream` and `req.on('close', ...)` to clear timers/subscriptions when the client disconnects",
      "`multipart/form-data` and `process.on('exit')`",
      "`application/octet-stream` and `app.on('error')`"
    ],
    correctIndex: 1,
    explanation: "SSE uses `Content-Type: text/event-stream` and cleans up interval/pub-sub listeners on `req.on('close')`."
  },
  {
    id: "mern-medium-mcq-024",
    number: 24,
    refQuestionId: "mern-medium-040",
    topic: "Express Middleware & API Design",
    question: "When hosting a React SPA and Express API on the same server, what happens if `app.get('*', sendIndexHtml)` is mounted BEFORE `app.use('/api', apiRouter)`?",
    options: [
      "Everything works identically",
      "All `/api/*` GET requests match `*` first and receive React's `index.html` instead of JSON",
      "Express throws a startup exception",
      "React Router intercepts Express POST routes"
    ],
    correctIndex: 1,
    explanation: "Because Express matches routes top-to-bottom, the SPA `index.html` wildcard fallback must always come *after* `/api` routes."
  },
  {
    id: "mern-medium-mcq-025",
    number: 25,
    refQuestionId: "mern-medium-044",
    topic: "Express Middleware & API Design",
    question: "Why is `Product.find(req.query).sort(req.query.sort)` dangerous in an Express API?",
    options: [
      "Mongoose does not support `.sort()` on strings",
      "Users can probe hidden fields, inject MongoDB operators (`$ne`/`$regex`), or trigger unindexed sorts",
      "`req.query` is always empty in Express",
      "It turns `GET` requests into writes"
    ],
    correctIndex: 1,
    explanation: "Passing raw `req.query` lets attackers probe internal fields or inject query operators; always whitelist allowed filter and sort keys."
  },
  {
    id: "mern-medium-mcq-026",
    number: 26,
    refQuestionId: "mern-medium-050",
    topic: "React Hooks & Intermediate Patterns",
    question: "What happens when `renderCount.current += 1` executes inside a component using `useRef(0)`?",
    options: [
      "The component immediately re-renders",
      "React throws a `Too many re-renders` error",
      "The value persists across renders without triggering a re-render",
      "The value resets to `0` on the next render"
    ],
    correctIndex: 2,
    explanation: "Mutating `ref.current` updates a persistent mutable container synchronously without scheduling a React re-render."
  },
  {
    id: "mern-medium-mcq-027",
    number: 27,
    refQuestionId: "mern-medium-051",
    topic: "React Hooks & Intermediate Patterns",
    question: "What is the purpose of `useImperativeHandle(ref, () => ({ open, close }))`?",
    options: [
      "To force synchronous DOM painting",
      "To customize and restrict the imperative API exposed to a parent's `ref` instead of leaking the raw DOM node",
      "To memoize expensive array computations",
      "To replace `useContext` across sibling components"
    ],
    correctIndex: 1,
    explanation: "`useImperativeHandle` defines the exact methods/properties a parent receives via `ref.current`."
  },
  {
    id: "mern-medium-mcq-028",
    number: 28,
    refQuestionId: "mern-medium-053",
    topic: "React Hooks & Intermediate Patterns",
    question: "Why does `<Child onSave={handleSave} />` STILL re-render when Parent re-renders, even though `handleSave` is wrapped in `useCallback`?",
    code: `function Parent() {
  const [n, setN] = useState(0);
  const handleSave = useCallback(() => console.log("saved"), []);
  return <><button onClick={() => setN(n + 1)}>{n}</button><Child onSave={handleSave} /></>;
}`,
    language: "jsx",
    options: [
      "`useCallback` creates a new function when `n` changes",
      "`Child` is not wrapped in `React.memo`, so React re-renders all children whenever `Parent` renders",
      "`useCallback` only works inside `useEffect`",
      "`onSave` must be passed as `children`"
    ],
    correctIndex: 1,
    explanation: "React re-renders child components by default on parent renders unless the child is wrapped in `React.memo` and all its props are unchanged."
  },
  {
    id: "mern-medium-mcq-029",
    number: 29,
    refQuestionId: "mern-medium-054",
    topic: "React Hooks & Intermediate Patterns",
    question: "What happens if an AuthProvider passes `value={{ user, login }}` (an inline object literal) without `useMemo`?",
    options: [
      "React automatically deep-compares `{ user, login }` so consumers never re-render needlessly",
      "Every render of `AuthProvider` creates a new object reference, forcing all Context consumers to re-render",
      "`useContext` throws a warning in StrictMode",
      "`login` becomes `undefined` in child components"
    ],
    correctIndex: 1,
    explanation: "Context uses `Object.is` reference equality on `value`; an unmemoized inline object creates a new reference on every Provider render."
  },
  {
    id: "mern-medium-mcq-030",
    number: 30,
    refQuestionId: "mern-medium-057",
    topic: "React Hooks & Intermediate Patterns",
    question: "How does `useLayoutEffect` differ in timing from `useEffect`?",
    options: [
      "`useLayoutEffect` runs before React updates the DOM",
      "`useLayoutEffect` runs synchronously after DOM mutations but *before* the browser paints, preventing layout flicker",
      "`useLayoutEffect` runs on the server during SSR",
      "`useLayoutEffect` only runs once per browser session"
    ],
    correctIndex: 1,
    explanation: "`useLayoutEffect` executes synchronously before browser paint so DOM measurements/repositioning don't cause visible flicker."
  },
  {
    id: "mern-medium-mcq-031",
    number: 31,
    refQuestionId: "mern-medium-059",
    topic: "React Hooks & Intermediate Patterns",
    question: "Which error will a React Error Boundary NOT catch?",
    options: [
      "A `TypeError` thrown inside a child component's render method",
      "An error thrown inside a `useMemo` callback during render",
      "An unhandled error thrown inside an `onClick` handler or an `async` `fetch` callback",
      "An error thrown in a child class component constructor"
    ],
    correctIndex: 2,
    explanation: "Error Boundaries catch render-phase/lifecycle errors in children, not imperative event handlers or asynchronous callbacks."
  },
  {
    id: "mern-medium-mcq-032",
    number: 32,
    refQuestionId: "mern-medium-060",
    topic: "React Hooks & Intermediate Patterns",
    question: "When a `<Modal>` uses `createPortal(..., document.body)` inside `<div onClick={handleParentClick}>`, what happens when a button inside the Modal is clicked?",
    options: [
      "Events cannot bubble out of portals to `handleParentClick`",
      "The click event still bubbles through the **React component tree** and triggers `handleParentClick`",
      "Only native `window` listeners receive the event",
      "React unmounts the portal immediately"
    ],
    correctIndex: 1,
    explanation: "Portals alter DOM placement (`document.body`), but React event bubbling follows the logical React component hierarchy."
  },
  {
    id: "mern-medium-mcq-033",
    number: 33,
    refQuestionId: "mern-medium-062",
    topic: "React Hooks & Intermediate Patterns",
    question: "How can `<UserForm key={userId} userId={userId} />` simplify switching between editing different users?",
    options: [
      "Changing `key` forces React to unmount the old instance and mount a fresh `UserForm` with clean initial state",
      "Changing `key` persists unsaved form drafts to `localStorage`",
      "Changing `key` skips re-rendering `UserForm`",
      "Changing `key` sends a `PUT` request automatically"
    ],
    correctIndex: 0,
    explanation: "A changing `key` gives the component a new identity, automatically resetting all internal `useState` values without `useEffect`."
  },
  {
    id: "mern-medium-mcq-034",
    number: 34,
    refQuestionId: "mern-medium-063",
    topic: "React Hooks & Intermediate Patterns",
    question: "What value does the heading display after 3 seconds in this component?",
    code: `function BrokenTimer() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setCount(count + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <h1>{count}</h1>;
}`,
    language: "jsx",
    options: [
      "3",
      "1 (stuck at 1 because the `[]` interval closure captured `count = 0`)",
      "0",
      "6"
    ],
    correctIndex: 1,
    explanation: "The `[]` effect captures `count = 0` once, so every tick calls `setCount(0 + 1)`; using `setCount(c => c + 1)` fixes the stale closure."
  },
  {
    id: "mern-medium-mcq-035",
    number: 35,
    refQuestionId: "mern-medium-064",
    topic: "React Hooks & Intermediate Patterns",
    question: "Why pass a function `useState(() => JSON.parse(localStorage.getItem('prefs')))` instead of calling `JSON.parse(...)` directly inside `useState(...)`?",
    options: [
      "React forbids calling `localStorage` without an arrow function",
      "Passing a lazy initializer function ensures `JSON.parse` runs only once on mount rather than on every re-render",
      "Direct calls return a Promise",
      "Lazy initializers automatically sync changes back to `localStorage`"
    ],
    correctIndex: 1,
    explanation: "React ignores `useState`'s initial argument after mount, yet an inline expression still executes on every render unless wrapped in a function."
  },
  {
    id: "mern-medium-mcq-036",
    number: 36,
    refQuestionId: "mern-medium-071",
    topic: "React Hooks & Intermediate Patterns",
    question: "What breaks if you place `if (!user) return null;` *above* a `useEffect(...)` call in a React component?",
    options: [
      "Nothing—React executes hooks asynchronously",
      "Hook call order changes between renders when `user` switches from `null` to an object, violating the Rules of Hooks and throwing a runtime error",
      "The `useEffect` runs on the server instead",
      "React skips rendering `null` and renders children anyway"
    ],
    correctIndex: 1,
    explanation: "React identifies hook state slots strictly by call order; conditional early returns before hooks shift indices and crash."
  },
  {
    id: "mern-medium-mcq-037",
    number: 37,
    refQuestionId: "mern-medium-076",
    topic: "Node.js Async & Streams",
    question: "What happens in Node.js if an `EventEmitter` emits `'error'` when zero `'error'` listeners are attached?",
    options: [
      "Node silently ignores the event",
      "Node logs a warning and continues running",
      "Node throws the error uncaught and crashes the process",
      "The event converts into `'close'` automatically"
    ],
    correctIndex: 2,
    explanation: "`'error'` is special on `EventEmitter`: emitting it without an attached `'error'` listener throws an uncaught exception."
  },
  {
    id: "mern-medium-mcq-038",
    number: 38,
    refQuestionId: "mern-medium-077",
    topic: "Node.js Async & Streams",
    question: "Why is `await pipeline(readStream, gzip, writeStream)` from `node:stream/promises` preferred over `readStream.pipe(gzip).pipe(writeStream)`?",
    options: [
      "`.pipe()` disables gzip compression",
      "`pipeline()` automatically propagates errors, destroys all streams on failure/abort, and works with `async/await`",
      "`.pipe()` is synchronous and blocks the event loop",
      "`pipeline()` bypasses OS file permissions"
    ],
    correctIndex: 1,
    explanation: "`.pipe()` does not propagate errors or clean up upstream streams on failure, causing silent leaks; `pipeline()` handles both."
  },
  {
    id: "mern-medium-mcq-039",
    number: 39,
    refQuestionId: "mern-medium-079",
    topic: "Node.js Async & Streams",
    question: "Which `Promise` combinator waits for ALL promises to finish (whether fulfilled or rejected) and returns status objects for each?",
    options: [
      "`Promise.all()`",
      "`Promise.race()`",
      "`Promise.any()`",
      "`Promise.allSettled()`"
    ],
    correctIndex: 3,
    explanation: "`Promise.allSettled()` never short-circuits on rejection and resolves with an array of `{ status: 'fulfilled'|'rejected', ... }` results."
  },
  {
    id: "mern-medium-mcq-040",
    number: 40,
    refQuestionId: "mern-medium-080",
    topic: "Node.js Async & Streams",
    question: "What is the exact console output order of this Node.js script?",
    code: `setTimeout(() => console.log("timeout"), 0);
Promise.resolve().then(() => console.log("promise"));
process.nextTick(() => console.log("nextTick"));
console.log("sync");`,
    language: "javascript",
    options: [
      "`sync` -> `timeout` -> `nextTick` -> `promise`",
      "`sync` -> `promise` -> `nextTick` -> `timeout`",
      "`sync` -> `nextTick` -> `promise` -> `timeout`",
      "`nextTick` -> `sync` -> `promise` -> `timeout`"
    ],
    correctIndex: 2,
    explanation: "Synchronous code runs first, then `process.nextTick` queue, then Promise microtasks, and finally the Timers macrotask phase."
  },
  {
    id: "mern-medium-mcq-041",
    number: 41,
    refQuestionId: "mern-medium-081",
    topic: "Node.js Async & Streams",
    question: "Why is `child_process.spawn('convert', [userFile, out])` safer and better for large outputs than `child_process.exec(...)`?",
    options: [
      "`spawn` runs inside the browser",
      "`spawn` avoids invoking a shell by default (mitigating command injection) and streams output instead of buffering up to `maxBuffer`",
      "`exec` cannot run on Linux",
      "`spawn` is synchronous"
    ],
    correctIndex: 1,
    explanation: "`spawn()` avoids shell interpolation when `shell: false` (default) and streams stdio without `maxBuffer` limits."
  },
  {
    id: "mern-medium-mcq-042",
    number: 42,
    refQuestionId: "mern-medium-082",
    topic: "Node.js Async & Streams",
    question: "What problem does `AsyncLocalStorage` solve in an Express backend?",
    options: [
      "Replacing MongoDB with in-memory browser `localStorage`",
      "Propagating per-request context (like `requestId` or `tenantId`) across `await` boundaries without passing `req` to every helper",
      "Caching static React assets in Node RAM",
      "Encrypting environment variables at rest"
    ],
    correctIndex: 1,
    explanation: "`AsyncLocalStorage` maintains isolated async-execution-scoped context so deep loggers and services can read `requestId` cleanly."
  },
  {
    id: "mern-medium-mcq-043",
    number: 43,
    refQuestionId: "mern-medium-085",
    topic: "Auth, Security & Pagination",
    question: "Why must you NEVER put a user's secret API key or password inside a standard JWT payload?",
    options: [
      "JWT payloads cannot hold strings",
      "Standard JWTs (`JWS`) are only Base64URL-encoded and signed, NOT encrypted—anyone holding the token can decode and read the payload",
      "Express deletes JWT claims longer than 16 bytes",
      "JWT signatures break if sensitive fields are present"
    ],
    correctIndex: 1,
    explanation: "Standard JWTs provide integrity via signing, not confidentiality; decoding Base64URL reveals all claims to anyone."
  },
  {
    id: "mern-medium-mcq-044",
    number: 44,
    refQuestionId: "mern-medium-086",
    topic: "Auth, Security & Pagination",
    question: "When should you prefer `RS256` over `HS256` for signing JWTs?",
    options: [
      "When an auth service signs tokens with a private key and separate downstream services verify them using only a public key",
      "When you want the JWT payload to be encrypted",
      "When you only have one Express server and want faster symmetric hashing",
      "When storing tokens in `localStorage`"
    ],
    correctIndex: 0,
    explanation: "Asymmetric `RS256` avoids distributing the signing secret to every microservice; verifiers only need the public key."
  },
  {
    id: "mern-medium-mcq-045",
    number: 45,
    refQuestionId: "mern-medium-087",
    topic: "Auth, Security & Pagination",
    question: "How does storing an access JWT in an `httpOnly` cookie compare to `localStorage`?",
    options: [
      "`httpOnly` cookies cannot be read by JavaScript (protecting against XSS theft), while `localStorage` is readable by any script on the page",
      "`localStorage` automatically sends tokens on cross-origin requests",
      "`httpOnly` cookies are immune to CSRF without `SameSite` or CSRF tokens",
      "`httpOnly` cookies can only store booleans"
    ],
    correctIndex: 0,
    explanation: "`httpOnly` keeps tokens inaccessible to `document.cookie` / XSS scripts, though cookie-based auth must still mitigate CSRF."
  },
  {
    id: "mern-medium-mcq-046",
    number: 46,
    refQuestionId: "mern-medium-088",
    topic: "Auth, Security & Pagination",
    question: "What happens if Express sets a cookie with `sameSite: 'none'` WITHOUT `secure: true`?",
    options: [
      "The cookie works over plain HTTP everywhere",
      "Modern browsers reject the cookie because `SameSite=None` requires the `Secure` (HTTPS) attribute",
      "The cookie automatically converts to `SameSite=Strict`",
      "Express throws a runtime `CookieError`"
    ],
    correctIndex: 1,
    explanation: "Browsers require `Secure` (HTTPS) whenever `SameSite=None` is specified."
  },
  {
    id: "mern-medium-mcq-047",
    number: 47,
    refQuestionId: "mern-medium-089",
    topic: "Auth, Security & Pagination",
    question: "Why is `bcrypt` or `argon2` required for password hashing instead of `crypto.createHash('sha256')`?",
    options: [
      "`SHA-256` cannot hash strings containing symbols",
      "`SHA-256` is designed to be ultra-fast and unsalted, allowing billions of brute-force guesses per second on GPUs",
      "`bcrypt` is reversible so admins can recover forgotten passwords",
      "`Node` removes `sha256` in production mode"
    ],
    correctIndex: 1,
    explanation: "`bcrypt` and `argon2` are intentionally slow, salted, and cost-tunable to resist GPU brute-force and rainbow tables."
  },
  {
    id: "mern-medium-mcq-048",
    number: 48,
    refQuestionId: "mern-medium-090",
    topic: "Auth, Security & Pagination",
    question: "An authenticated `'member'` user requests `DELETE /api/admin/users/5`, which requires `'admin'` role. Which status code should Express return?",
    options: [
      "401 Unauthorized",
      "403 Forbidden",
      "404 Not Found",
      "409 Conflict"
    ],
    correctIndex: 1,
    explanation: "`401` means missing/invalid authentication; `403 Forbidden` means the user is authenticated but lacks permission."
  },
  {
    id: "mern-medium-mcq-049",
    number: 49,
    refQuestionId: "mern-medium-091",
    topic: "Auth, Security & Pagination",
    question: "Why does cursor-based pagination (`{ _id: { $lt: cursor } }`) outperform offset pagination (`skip`/`limit`) on large feeds?",
    options: [
      "Cursor pagination avoids O(N) deep-skip scanning and prevents duplicate/skipped items when new posts arrive",
      "Cursor pagination returns every document in one array",
      "Offset pagination does not work with `.sort()`",
      "Cursor pagination requires no indexes"
    ],
    correctIndex: 0,
    explanation: "Cursor pagination seeks straight to the index boundary in O(log N) and stays stable even as new documents are inserted."
  },
  {
    id: "mern-medium-mcq-050",
    number: 50,
    refQuestionId: "mern-medium-092",
    topic: "Auth, Security & Pagination",
    question: "Why use `crypto.timingSafeEqual(bufA, bufB)` instead of `tokenA === tokenB` when verifying webhook HMACs?",
    options: [
      "`===` fails on strings longer than 64 characters",
      "`===` short-circuits on the first mismatched byte, leaking secrets via microsecond timing side-channels",
      "`timingSafeEqual()` automatically decodes Base64",
      "`===` is case-insensitive in Node.js"
    ],
    correctIndex: 1,
    explanation: "`timingSafeEqual()` compares every byte in constant time so attackers cannot infer matching prefixes via response timing."
  },
  {
    id: "mern-medium-mcq-051",
    number: 51,
    refQuestionId: "mern-medium-010",
    topic: "Mongoose & MongoDB Modeling",
    question: "How do Mongoose discriminators store polymorphic models (e.g., `ClickEvent` and `PurchaseEvent` extending `Event`) in MongoDB?",
    options: [
      "They store all subtypes inside the same MongoDB collection distinguished by a `__t` discriminator key",
      "They create a separate database per subtype",
      "They serialize subtypes as JSON strings inside a single field",
      "They disable schema validation for child fields"
    ],
    correctIndex: 0,
    explanation: "Discriminators share one underlying MongoDB collection while differentiating subtype schemas via the `__t` key."
  },
  {
    id: "mern-medium-mcq-052",
    number: 52,
    refQuestionId: "mern-medium-011",
    topic: "Mongoose & MongoDB Modeling",
    question: "What does Mongoose's `strictQuery: true` option do when querying `User.find({ unknownKey: 'abc' })`?",
    options: [
      "Throws a `StrictModeError` immediately",
      "Creates an index on `unknownKey`",
      "Strips `unknownKey` (not defined in the schema) from the query filter",
      "Renames `unknownKey` to `_id`"
    ],
    correctIndex: 2,
    explanation: "`strictQuery: true` strips filter paths that aren't defined in the schema instead of querying MongoDB for them."
  },
  {
    id: "mern-medium-mcq-053",
    number: 53,
    refQuestionId: "mern-medium-013",
    topic: "Mongoose & MongoDB Modeling",
    question: "What is an advantage of embedding an array of nested Mongoose `Schema`s vs plain object literals?",
    options: [
      "Plain object literals cannot hold strings",
      "Nested `Schema`s only work with `refPath`",
      "Nested `Schema`s do not count toward the 16 MB BSON limit",
      "Each subdocument gets its own `_id`, schema defaults, validators, and Mongoose subdoc helpers like `.id()`"
    ],
    correctIndex: 3,
    explanation: "Dedicated subdocument `Schema`s provide per-item `_id`s, validation, and array helper methods."
  },
  {
    id: "mern-medium-mcq-054",
    number: 54,
    refQuestionId: "mern-medium-016",
    topic: "Mongoose & MongoDB Modeling",
    question: "Where should you remove `__v` and `passwordHash` globally so `res.json(userDoc)` never leaks them?",
    options: [
      "Inside `schema.set('toJSON', { transform: ... })`",
      "Inside React's `useEffect` after fetching",
      "Inside `express.static()`",
      "Inside `package.json`"
    ],
    correctIndex: 0,
    explanation: "A schema-level `toJSON.transform` runs whenever Express serializes a hydrated Mongoose document via `res.json()`."
  },
  {
    id: "mern-medium-mcq-055",
    number: 55,
    refQuestionId: "mern-medium-017",
    topic: "Mongoose & MongoDB Modeling",
    question: "What happens if you try to change a field marked `{ immutable: true }` on an existing Mongoose document?",
    options: [
      "MongoDB deletes the document",
      "Mongoose throws a `ValidationError` and rolls back the collection",
      "Mongoose ignores the modification after initial document creation",
      "Mongoose duplicates the document with a new `_id`"
    ],
    correctIndex: 2,
    explanation: "`immutable: true` permits setting the value on creation and silently ignores subsequent update attempts."
  },
  {
    id: "mern-medium-mcq-056",
    number: 56,
    refQuestionId: "mern-medium-019",
    topic: "Mongoose & MongoDB Modeling",
    question: "When should `mongoose.connect()` be called in an Express application?",
    options: [
      "Inside every `GET` and `POST` route handler",
      "Inside a React `useEffect` hook",
      "Inside `express.json()` middleware",
      "Once at application startup so requests share the driver's persistent connection pool"
    ],
    correctIndex: 3,
    explanation: "Connecting once on startup lets all concurrent Express requests reuse the MongoDB driver's pooled TCP sockets."
  },
  {
    id: "mern-medium-mcq-057",
    number: 57,
    refQuestionId: "mern-medium-022",
    topic: "Mongoose & MongoDB Modeling",
    question: "When implementing soft deletes with a Mongoose `pre(/^find/, ...)` hook, which operation does that hook NOT cover?",
    options: [
      "`Model.aggregate([...])` pipelines, which must match `{ deletedAt: null }` explicitly (or use a `pre('aggregate')` hook)",
      "`Model.find()`",
      "`Model.findOne()`",
      "`Model.findById()`"
    ],
    correctIndex: 0,
    explanation: "`pre(/^find/)` only intercepts `find*` queries; aggregation pipelines require an explicit `$match` or `pre('aggregate')`."
  },
  {
    id: "mern-medium-mcq-058",
    number: 58,
    refQuestionId: "mern-medium-024",
    topic: "Mongoose & MongoDB Modeling",
    question: "How do you attach a chainable query predicate like `Post.find().published()` in Mongoose?",
    options: [
      "Using `postSchema.methods.published`",
      "Using `postSchema.virtual('published')`",
      "Using `postSchema.query.published = function () { return this.where(...); }`",
      "Using `postSchema.statics.published`"
    ],
    correctIndex: 2,
    explanation: "`schema.query` extends Mongoose's `Query` prototype with reusable chainable query helpers."
  },
  {
    id: "mern-medium-mcq-059",
    number: 59,
    refQuestionId: "mern-medium-032",
    topic: "Express Middleware & API Design",
    question: "Which security header does `helmet()` remove by default to hide framework fingerprinting?",
    options: [
      "`Content-Type`",
      "`Authorization`",
      "`Access-Control-Allow-Origin`",
      "`X-Powered-By: Express`"
    ],
    correctIndex: 3,
    explanation: "`helmet()` disables `X-Powered-By` alongside setting CSP, `nosniff`, HSTS, and clickjacking protections."
  },
  {
    id: "mern-medium-mcq-060",
    number: 60,
    refQuestionId: "mern-medium-033",
    topic: "Express Middleware & API Design",
    question: "Why might a production MERN deployment disable Express `compression()` middleware?",
    options: [
      "Because gzip/Brotli compression is often offloaded to Nginx/Cloudflare (saving Node CPU) or breaks SSE streaming",
      "Because browsers cannot decompress gzipped JSON",
      "Because `compression()` strips HTTP status codes",
      "Because `express.json()` already gzips responses"
    ],
    correctIndex: 0,
    explanation: "Reverse proxies and CDNs compress responses more efficiently than Node's JS thread, and buffering compression interferes with SSE."
  },
  {
    id: "mern-medium-mcq-061",
    number: 61,
    refQuestionId: "mern-medium-035",
    topic: "Express Middleware & API Design",
    question: "Where does `cookie-parser` expose an HMAC-signed cookie that passed integrity verification?",
    options: [
      "`req.headers.signedCookies`",
      "`res.locals.cookies`",
      "`req.signedCookies`",
      "`req.body.cookies`"
    ],
    correctIndex: 2,
    explanation: "When `cookieParser(secret)` is configured, valid signed cookies appear on `req.signedCookies` (tampered ones evaluate to `false`)."
  },
  {
    id: "mern-medium-mcq-062",
    number: 62,
    refQuestionId: "mern-medium-037",
    topic: "Express Middleware & API Design",
    question: "What HTTP status code does Express send automatically when a client's `If-None-Match` header matches the response's `ETag`?",
    options: [
      "`204 No Content`",
      "`301 Moved Permanently`",
      "`200 OK`",
      "`304 Not Modified`"
    ],
    correctIndex: 3,
    explanation: "Matching `If-None-Match` against Express's computed `ETag` triggers a `304 Not Modified` response with no body."
  },
  {
    id: "mern-medium-mcq-063",
    number: 63,
    refQuestionId: "mern-medium-038",
    topic: "Express Middleware & API Design",
    question: "What vulnerability exists in `await User.create(req.body)`?",
    options: [
      "Mass assignment: an attacker can inject protected fields like `{ role: 'admin', isVerified: true }`",
      "CORS preflight bypass",
      "Cross-Site Scripting in MongoDB",
      "Buffer overflow in `express.json()`"
    ],
    correctIndex: 0,
    explanation: "Passing raw `req.body` into `.create()` or `.findByIdAndUpdate()` allows attackers to set internal schema fields unless filtered."
  },
  {
    id: "mern-medium-mcq-064",
    number: 64,
    refQuestionId: "mern-medium-041",
    topic: "Express Middleware & API Design",
    question: "How does an `Idempotency-Key` header make `POST /api/payments` safe against network retries?",
    options: [
      "Express converts the `POST` into a `GET`",
      "MongoDB blocks duplicate IP addresses",
      "The server stores the key and cached response in Redis/DB so retried requests return the original result without double-charging",
      "The browser cancels any second `fetch()` automatically"
    ],
    correctIndex: 2,
    explanation: "Recording `Idempotency-Key` -> response lets Express replay the exact original outcome on client retries."
  },
  {
    id: "mern-medium-mcq-065",
    number: 65,
    refQuestionId: "mern-medium-043",
    topic: "Express Middleware & API Design",
    question: "Why is a structured JSON logger like `pino` preferred over `console.log` in production Express APIs?",
    options: [
      "`console.log` only works in development mode",
      "`pino` logs straight into MongoDB Atlas",
      "`pino` automatically masks passwords without configuration",
      "`pino` outputs low-overhead machine-parseable JSON with timestamps, latency, and request correlation IDs"
    ],
    correctIndex: 3,
    explanation: "Structured JSON logs are fast and directly indexable by log aggregators like Loki, Datadog, or CloudWatch."
  },
  {
    id: "mern-medium-mcq-066",
    number: 66,
    refQuestionId: "mern-medium-047",
    topic: "Express Middleware & API Design",
    question: "What is the risk of setting `app.use(express.json({ limit: '50mb' }))` globally on a public Express API?",
    options: [
      "Attackers can send huge JSON bodies to exhaust Node heap memory and CPU during `JSON.parse` (DoS)",
      "Express stops parsing `GET` query strings",
      "CORS fails for bodies larger than 1 MB",
      "MongoDB automatically drops collections over 50 MB"
    ],
    correctIndex: 0,
    explanation: "Keep global `express.json()` limits tight (e.g., `100kb`) and raise limits only on specific routes that genuinely require large payloads."
  },
  {
    id: "mern-medium-mcq-067",
    number: 67,
    refQuestionId: "mern-medium-052",
    topic: "React Hooks & Intermediate Patterns",
    question: "In which scenario is `useMemo` genuinely justified?",
    options: [
      "Wrapping `const fullName = first + ' ' + last` on every component",
      "Replacing `useState` for form inputs",
      "Filtering/sorting a huge dataset or preserving an object/array prop reference passed to a `React.memo` child",
      "Running `fetch()` side effects on mount"
    ],
    correctIndex: 2,
    explanation: "`useMemo` helps when computation is genuinely expensive or when referential stability prevents `React.memo` children or effects from re-running."
  },
  {
    id: "mern-medium-mcq-068",
    number: 68,
    refQuestionId: "mern-medium-055",
    topic: "React Hooks & Intermediate Patterns",
    question: "When is `useReducer` a better fit than `useState`?",
    options: [
      "For storing a single DOM node reference",
      "For avoiding JSX compilation",
      "For caching API responses across browser tabs",
      "When multiple coupled state fields transition together through explicit action types (`FETCH_START`, `FETCH_OK`, `FETCH_ERR`)"
    ],
    correctIndex: 3,
    explanation: "`useReducer` centralizes complex multi-field transitions in a pure, testable state machine."
  },
  {
    id: "mern-medium-mcq-069",
    number: 69,
    refQuestionId: "mern-medium-056",
    topic: "React Hooks & Intermediate Patterns",
    question: "If two components both call a custom hook `const debounced = useDebounce(text, 300)`, do they share the same `debounced` state?",
    options: [
      "No—each component gets its own completely isolated hook state and effects",
      "Yes—custom hooks create global singletons",
      "Yes—unless wrapped in `React.memo`",
      "Only if they share the same Context Provider"
    ],
    correctIndex: 0,
    explanation: "Custom hooks reuse stateful *logic*, not state itself; every calling component instance maintains separate hook state."
  },
  {
    id: "mern-medium-mcq-070",
    number: 70,
    refQuestionId: "mern-medium-058",
    topic: "React Hooks & Intermediate Patterns",
    question: "Why use `useId()` instead of `Math.random()` to generate `<label htmlFor={id}>` and `<input id={id}>` in a reusable component?",
    options: [
      "`Math.random()` is forbidden inside `.jsx` files",
      "`useId()` creates MongoDB ObjectIds",
      "`useId()` produces deterministic IDs consistent between SSR HTML and client hydration",
      "`useId()` validates input values automatically"
    ],
    correctIndex: 2,
    explanation: "`Math.random()` generates different IDs on server and client causing hydration mismatches; `useId()` is SSR-safe."
  },
  {
    id: "mern-medium-mcq-071",
    number: 71,
    refQuestionId: "mern-medium-061",
    topic: "React Hooks & Intermediate Patterns",
    question: "In optimistic UI updates, what must you do if the `POST` or `PATCH` API request rejects?",
    options: [
      "Reload the entire browser tab",
      "Leave the optimistic UI as-is until the user refreshes",
      "Ignore the error so the UI stays fast",
      "Roll back React state to the pre-mutation snapshot and notify the user"
    ],
    correctIndex: 3,
    explanation: "Always capture a snapshot before applying an optimistic update so errors restore accurate server state."
  },
  {
    id: "mern-medium-mcq-072",
    number: 72,
    refQuestionId: "mern-medium-065",
    topic: "React Hooks & Intermediate Patterns",
    question: "Which React hook is specifically designed to subscribe safely to non-React external stores like `window.matchMedia` or Redux without concurrent tearing?",
    options: [
      "`useSyncExternalStore`",
      "`useImperativeHandle`",
      "`useLayoutEffect`",
      "`useId`"
    ],
    correctIndex: 0,
    explanation: "`useSyncExternalStore(subscribe, getSnapshot)` reads external mutable stores safely even during concurrent rendering."
  },
  {
    id: "mern-medium-mcq-073",
    number: 73,
    refQuestionId: "mern-medium-066",
    topic: "React Hooks & Intermediate Patterns",
    question: "What does `<Navigate to='/login' replace />` inside a React Router `<ProtectedRoute />` do?",
    options: [
      "Pushes `/login` onto browser history so clicking Back returns to the protected page",
      "Replaces the current history entry with `/login` so clicking Back doesn't loop back into the guarded route",
      "Clears all `localStorage` keys",
      "Sends a `301` redirect to Express"
    ],
    correctIndex: 1,
    explanation: "`replace` swaps the protected route entry in browser history with `/login`, preventing an annoying Back-button redirect loop."
  },
  {
    id: "mern-medium-mcq-074",
    number: 74,
    refQuestionId: "mern-medium-067",
    topic: "React Hooks & Intermediate Patterns",
    question: "Which capability do TanStack Query / SWR provide out of the box that raw `useEffect` + `useState` fetching lacks?",
    options: [
      "Direct browser access to MongoDB without Express",
      "Automatic JSX compilation",
      "Request deduplication, response caching, background revalidation, and stale-while-revalidate updates",
      "Server-side JWT signing"
    ],
    correctIndex: 2,
    explanation: "Server-state libraries automate caching, deduplication, retries, race protection, and invalidation."
  },
  {
    id: "mern-medium-mcq-075",
    number: 75,
    refQuestionId: "mern-medium-068",
    topic: "React Hooks & Intermediate Patterns",
    question: "How does `AbortController` in `useEffect` cleanup prevent race conditions on rapid search typing?",
    options: [
      "It cancels the previous in-flight HTTP request before starting the newer one, preventing slow old responses from overwriting fresh results",
      "It pauses React's Virtual DOM until typing stops",
      "It rate-limits Express globally",
      "It caches all search responses in cookies"
    ],
    correctIndex: 0,
    explanation: "Calling `controller.abort()` in cleanup ensures superseded requests never call `setResults` out of order."
  },
  {
    id: "mern-medium-mcq-076",
    number: 76,
    refQuestionId: "mern-medium-069",
    topic: "React Hooks & Intermediate Patterns",
    question: "What is 'state colocation' in React performance optimization?",
    options: [
      "Storing all application state inside one top-level `App.jsx` component",
      "Duplicating parent state into `localStorage`",
      "Moving state down into the lowest component subtree that actually needs it so updates don't re-render unrelated siblings",
      "Converting all state into `useRef`"
    ],
    correctIndex: 2,
    explanation: "Keeping state close to where it's consumed minimizes the subtree affected by re-renders without needing `React.memo`."
  },
  {
    id: "mern-medium-mcq-077",
    number: 77,
    refQuestionId: "mern-medium-070",
    topic: "React Hooks & Intermediate Patterns",
    question: "When would you reach for `flushSync()` from `react-dom`?",
    options: [
      "To improve performance on every `onChange` input",
      "To synchronize state with MongoDB",
      "To force React to commit a DOM update immediately synchronously (e.g., before measuring scroll height)",
      "To replace `useEffect` cleanup"
    ],
    correctIndex: 2,
    explanation: "`flushSync()` bypasses automatic batching for rare cases requiring an immediate DOM read right after `setState`."
  },
  {
    id: "mern-medium-mcq-078",
    number: 78,
    refQuestionId: "mern-medium-072",
    topic: "React Hooks & Intermediate Patterns",
    question: "How does reading `new FormData(e.currentTarget)` inside `onSubmit` benefit large React forms?",
    options: [
      "It encrypts form fields before sending over HTTP",
      "It skips browser validation",
      "It validates Mongoose schemas automatically",
      "It avoids re-rendering the component on every keystroke by collecting named inputs once on submission"
    ],
    correctIndex: 3,
    explanation: "Uncontrolled forms with `FormData` avoid per-keystroke React state updates while extracting all named field values cleanly."
  },
  {
    id: "mern-medium-mcq-079",
    number: 79,
    refQuestionId: "mern-medium-074",
    topic: "React Hooks & Intermediate Patterns",
    question: "Why does reading `window.localStorage.getItem('token')` directly inside the body of an SSR-rendered component crash on the server?",
    options: [
      "`window` and `localStorage` are browser globals that do not exist in Node.js",
      "`localStorage` can only be read inside `useMemo`",
      "Tokens cannot be strings in Node.js",
      "React blocks `localStorage` in production builds"
    ],
    correctIndex: 0,
    explanation: "During SSR in Node.js, `window` is undefined; defer browser-only reads to `useEffect` or guard with `typeof window !== 'undefined'`."
  },
  {
    id: "mern-medium-mcq-080",
    number: 80,
    refQuestionId: "mern-medium-078",
    topic: "Node.js Async & Streams",
    question: "What is the security difference between `Buffer.alloc(1024)` and `Buffer.allocUnsafe(1024)` in Node.js?",
    options: [
      "`Buffer.alloc` zero-fills memory safely; `Buffer.allocUnsafe` is faster but may contain leftover sensitive data from prior memory allocations",
      "`Buffer.allocUnsafe` allocates memory on disk",
      "`Buffer.alloc` throws if size > 512 bytes",
      "They are identical aliases"
    ],
    correctIndex: 0,
    explanation: "`Buffer.alloc()` zeros every byte; `Buffer.allocUnsafe()` skips zeroing and should only be used when immediately overwritten completely."
  },
  {
    id: "mern-medium-mcq-081",
    number: 81,
    refQuestionId: "mern-medium-080",
    topic: "Node.js Async & Streams",
    question: "Inside a `fs.readFile()` callback (the Poll phase), which runs first: `setImmediate(fn)` or `setTimeout(fn, 0)`?",
    options: [
      "`setTimeout(fn, 0)` always runs first",
      "They run in random order",
      "`setImmediate(fn)` always runs first because the Check phase immediately follows the Poll phase",
      "Neither runs until the file descriptor closes"
    ],
    correctIndex: 2,
    explanation: "When scheduled inside an I/O callback (Poll phase), the event loop immediately advances to the Check phase (`setImmediate`) before looping back to Timers."
  },
  {
    id: "mern-medium-mcq-082",
    number: 82,
    refQuestionId: "mern-medium-083",
    topic: "Node.js Async & Streams",
    question: "What does `util.promisify(legacyFn)` expect about `legacyFn`?",
    options: [
      "It returns a Promise already",
      "It uses Express `(req, res, next)` parameters",
      "It follows Node's error-first `(err, result)` callback convention as its last argument",
      "It is a synchronous function"
    ],
    correctIndex: 2,
    explanation: "`util.promisify` wraps functions taking a final `(err, value)` callback into functions returning Promises."
  },
  {
    id: "mern-medium-mcq-083",
    number: 83,
    refQuestionId: "mern-medium-084",
    topic: "Node.js Async & Streams",
    question: "How do you prevent Node's built-in `fetch()` from hanging indefinitely on a slow upstream API?",
    options: [
      "Pass `{ signal: AbortSignal.timeout(5000) }` in the `fetch` options",
      "Wrap `fetch()` in `process.nextTick()`",
      "Pass `{ maxAge: 5000 }`",
      "Use `express.json({ limit: '5kb' })`"
    ],
    correctIndex: 0,
    explanation: "`AbortSignal.timeout(ms)` automatically aborts the `fetch()` request if it does not finish within the specified milliseconds."
  },
  {
    id: "mern-medium-mcq-084",
    number: 84,
    refQuestionId: "mern-medium-093",
    topic: "Auth, Security & Pagination",
    question: "In a secure password-reset flow, what should you store in MongoDB when emailing a reset token to the user?",
    options: [
      "Store the plaintext token in `localStorage`",
      "Store the user's new password before verification",
      "Store the **SHA-256 hash** of the reset token along with a short `expiresAt` timestamp",
      "Store the reset token inside the user's `_id`"
    ],
    correctIndex: 2,
    explanation: "Hashing the reset token in MongoDB ensures even a read-only database leak cannot be used to reset arbitrary accounts."
  },
  {
    id: "mern-medium-mcq-085",
    number: 85,
    refQuestionId: "mern-medium-094",
    topic: "Auth, Security & Pagination",
    question: "When should you choose WebSockets over Server-Sent Events (SSE) in a MERN app?",
    options: [
      "For simple one-way live notifications or AI text streaming",
      "For static file downloads",
      "For standard CRUD REST endpoints",
      "When you need low-latency **bidirectional** real-time communication (chat, collaborative editing, multiplayer state)"
    ],
    correctIndex: 3,
    explanation: "SSE handles server-to-client streams over HTTP simply; WebSockets provide full-duplex bidirectional channels."
  },
  {
    id: "mern-medium-mcq-086",
    number: 86,
    refQuestionId: "mern-medium-095",
    topic: "Auth, Security & Pagination",
    question: "Why validate `process.env` with Zod/Joi at server startup?",
    options: [
      "So missing secrets (like `JWT_SECRET` or `MONGODB_URI`) fail fast at boot instead of causing silent auth bugs or runtime crashes later",
      "So `.env` values get committed to Git safely",
      "So React can read `JWT_SECRET` from `process.env`",
      "So MongoDB skips index creation"
    ],
    correctIndex: 0,
    explanation: "Startup env validation guarantees misconfigured deployments crash immediately with clear diagnostics."
  },
  {
    id: "mern-medium-mcq-087",
    number: 87,
    refQuestionId: "mern-medium-096",
    topic: "Auth, Security & Pagination",
    question: "What is the best practice for storing and formatting timestamps across MongoDB, Express, and React?",
    options: [
      "Store server local time strings in MongoDB",
      "Convert dates to the user's timezone inside Express middleware",
      "Store and transmit timestamps in UTC (BSON Date / ISO-8601) and format into local time only in the React UI",
      "Store Unix timestamps as strings without timezone offsets"
    ],
    correctIndex: 2,
    explanation: "Keeping persistence and transport strictly UTC avoids timezone drift across servers and clients."
  },
  {
    id: "mern-medium-mcq-088",
    number: 88,
    refQuestionId: "mern-medium-097",
    topic: "Auth, Security & Pagination",
    question: "Why do production MERN apps use S3/Cloudinary **presigned URLs** for large user file uploads?",
    options: [
      "Express validates the auth and issues a short-lived upload URL so React uploads directly to object storage without saturating Node bandwidth/RAM",
      "Presigned URLs store files inside MongoDB's oplog",
      "Presigned URLs bypass CORS without configuration",
      "Presigned URLs compress videos inside React"
    ],
    correctIndex: 0,
    explanation: "Direct-to-storage uploads via presigned URLs keep heavy binary streams completely off your Express servers."
  },
  {
    id: "mern-medium-mcq-089",
    number: 89,
    refQuestionId: "mern-medium-098",
    topic: "Auth, Security & Pagination",
    question: "Which `Cache-Control` directive prevents shared proxies and browsers from caching private user JSON responses like `/api/me`?",
    options: [
      "`Cache-Control: public, max-age=3600`",
      "`Cache-Control: immutable`",
      "`Cache-Control: private, no-store`",
      "`Cache-Control: stale-while-revalidate=60`"
    ],
    correctIndex: 2,
    explanation: "`no-store` forbids caches from storing sensitive authenticated payloads on disk or in shared proxy memory."
  },
  {
    id: "mern-medium-mcq-090",
    number: 90,
    refQuestionId: "mern-medium-099",
    topic: "Auth, Security & Pagination",
    question: "Why should `POST /api/auth/login` return `'Invalid email or password'` for BOTH unknown emails and wrong passwords?",
    options: [
      "To save 10 bytes of JSON",
      "Because Mongoose cannot distinguish missing users from wrong passwords",
      "To prevent attackers from enumerating which email addresses are registered on the platform",
      "Because HTTP `401` forbids custom messages"
    ],
    correctIndex: 2,
    explanation: "Distinguishing `'Email not found'` vs `'Wrong password'` lets attackers harvest registered user email lists."
  },
  {
    id: "mern-medium-mcq-091",
    number: 91,
    refQuestionId: "mern-medium-100",
    topic: "Auth, Security & Pagination",
    question: "Why should you always pass `{ algorithms: ['HS256'] }` (or `['RS256']`) to `jwt.verify()`?",
    options: [
      "To encrypt the JWT payload",
      "To make JWT expiration optional",
      "To compress the signature",
      "To block algorithm-confusion attacks (such as `alg: 'none'` or symmetric-as-RSA-public-key forgery)"
    ],
    correctIndex: 3,
    explanation: "Pinning expected `algorithms` ensures `jwt.verify()` rejects tokens signed with unexpected or insecure algorithms."
  },
  {
    id: "mern-medium-mcq-092",
    number: 92,
    refQuestionId: "mern-medium-101",
    topic: "Auth, Security & Pagination",
    question: "What should a Node.js server do after catching an `uncaughtException`?",
    options: [
      "Log the error, attempt an orderly shutdown within a timeout, and exit (`process.exit(1)`) so the supervisor restarts a clean process",
      "Ignore it and keep serving requests forever",
      "Clear `require.cache` and continue",
      "Return `200 OK` on `/health`"
    ],
    correctIndex: 0,
    explanation: "An `uncaughtException` leaves the Node process in an undefined state; log, shut down safely, and let PM2/Kubernetes restart."
  },
  {
    id: "mern-medium-mcq-093",
    number: 93,
    refQuestionId: "mern-medium-102",
    topic: "Auth, Security & Pagination",
    question: "How does scoping a query as `Invoice.findOne({ _id: req.params.id, owner: req.user.id })` prevent IDOR/BOLA vulnerabilities?",
    options: [
      "It encrypts `req.params.id` in the URL",
      "It disables `ObjectId` casting",
      "It forces the database lookup to verify resource ownership so authenticated users cannot access another user's invoice by guessing IDs",
      "It rate-limits `Invoice` queries"
    ],
    correctIndex: 2,
    explanation: "Checking ownership inside the DB query guarantees users can only read or mutate documents belonging to them."
  },
  {
    id: "mern-medium-mcq-094",
    number: 94,
    refQuestionId: "mern-medium-103",
    topic: "Auth, Security & Pagination",
    question: "What is the benefit of validating `mongoose.isValidObjectId(req.params.id)` in route middleware before querying?",
    options: [
      "It verifies the document exists in MongoDB without a query",
      "It automatically populates referenced documents",
      "It avoids triggering a Mongoose `CastError` and immediately rejects malformed IDs with `400 Bad Request`",
      "It converts strings into numbers"
    ],
    correctIndex: 2,
    explanation: "Early `ObjectId` format validation rejects bad route params cleanly at the edge before hitting Mongoose."
  },
  {
    id: "mern-medium-mcq-095",
    number: 95,
    refQuestionId: "mern-medium-006",
    topic: "Mongoose & MongoDB Modeling",
    question: "Why check `if (!this.isModified('passwordHash')) return;` inside a Mongoose `pre('save')` password-hashing hook?",
    options: [
      "To avoid re-hashing an already-hashed password whenever unrelated fields like `name` or `lastLogin` are saved",
      "Because `bcrypt.hash` fails on strings longer than 20 characters",
      "Because `isModified` triggers `runValidators: true`",
      "To skip saving the document completely"
    ],
    correctIndex: 0,
    explanation: "Without `isModified('passwordHash')`, updating a user's profile name and calling `.save()` would double-hash their password and break login."
  },
  {
    id: "mern-medium-mcq-096",
    number: 96,
    refQuestionId: "mern-medium-023",
    topic: "Mongoose & MongoDB Modeling",
    question: "Which fields does `{ timestamps: true }` automatically add and maintain on a Mongoose schema?",
    options: [
      "`_id` and `__v`",
      "`deletedAt` and `archivedAt`",
      "`createdAt` and `updatedAt`",
      "`ttl` and `expiresAt`"
    ],
    correctIndex: 2,
    explanation: "`timestamps: true` automatically populates `createdAt` on creation and updates `updatedAt` on saves and update queries."
  },
  {
    id: "mern-medium-mcq-097",
    number: 97,
    refQuestionId: "mern-medium-046",
    topic: "Express Middleware & API Design",
    question: "Why move domain logic out of Express route callbacks into dedicated service functions?",
    options: [
      "Express forbids `async/await` inside controllers",
      "It prevents `express.json()` from running twice",
      "Services automatically create MongoDB indexes",
      "Pure service functions are decoupled from HTTP `req`/`res`, making them unit-testable and reusable across routes and background jobs"
    ],
    correctIndex: 3,
    explanation: "Separating HTTP transport (controllers) from business logic (services) dramatically improves maintainability and unit testing."
  },
  {
    id: "mern-medium-mcq-098",
    number: 98,
    refQuestionId: "mern-medium-075",
    topic: "React Hooks & Intermediate Patterns",
    question: "Where should a side effect like submitting an order (`POST /api/orders`) when clicking 'Place Order' live?",
    options: [
      "Directly inside the button's `onClick` / form's `onSubmit` event handler (or mutation hook), NOT inside `useEffect`",
      "Inside `useEffect` triggered by a `shouldSubmit` boolean state",
      "Inside `useMemo`",
      "Inside `React.memo`"
    ],
    correctIndex: 0,
    explanation: "User-triggered mutations belong directly in event handlers rather than indirect `useEffect` boolean flags."
  },
  {
    id: "mern-medium-mcq-099",
    number: 99,
    refQuestionId: "mern-medium-042",
    topic: "Express Middleware & API Design",
    question: "What is the primary purpose of prefixing Express endpoints with `/api/v1`?",
    options: [
      "To force Express 5 compatibility",
      "To speed up MongoDB queries",
      "To enable running `/api/v1` and `/api/v2` side-by-side when introducing breaking payload changes without breaking existing clients",
      "To bypass CORS preflight checks"
    ],
    correctIndex: 2,
    explanation: "URI versioning lets newer breaking contract versions coexist with legacy endpoints during client migrations."
  },
  {
    id: "mern-medium-mcq-100",
    number: 100,
    refQuestionId: "mern-medium-105",
    topic: "Auth, Security & Pagination",
    question: "How does a standardized JSON error envelope (`{ error: { code, message, details } }`) benefit a React frontend?",
    options: [
      "It allows React to skip `res.ok` checks",
      "It removes the need for Error Boundaries",
      "It allows a single shared API client/interceptor to parse and display backend validation or auth errors consistently across every screen",
      "It encrypts error messages in transit"
    ],
    correctIndex: 2,
    explanation: "Consistent API response/error envelopes let the React client centralize error parsing, toast alerts, and form-field error mapping."
  }
];

