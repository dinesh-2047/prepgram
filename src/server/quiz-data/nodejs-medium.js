export const MCQS = [
  {
    id: "nodejs-medium-mcq-001",
    number: 1,
    refQuestionId: "nodejs-medium-001",
    topic: "EventEmitter & Events",
    question: "What does the following `EventEmitter` snippet log?",
    code: `import { EventEmitter } from "node:events";

const ee = new EventEmitter();
ee.on("msg", () => console.log("A"));
ee.on("msg", () => console.log("B"));
ee.emit("msg");
console.log("C");`,
    language: "javascript",
    options: [
      "C, A, B",
      "B, A, C",
      "A, C, B",
      "A, B, C"
    ],
    correctIndex: 3,
    explanation: "`emitter.emit()` invokes all registered listeners synchronously in registration order before returning to `console.log('C')`."
  },
  {
    id: "nodejs-medium-mcq-002",
    number: 2,
    refQuestionId: "nodejs-medium-002",
    topic: "EventEmitter & Events",
    question: "How many times does the listener run if `emitter.once('save', fn)` is registered and `emitter.emit('save')` is called three times?",
    options: [
      "0 times",
      "2 times",
      "1 time",
      "3 times"
    ],
    correctIndex: 2,
    explanation: "`once()` automatically unregisters the listener immediately before invoking it on the first matching event."
  },
  {
    id: "nodejs-medium-mcq-003",
    number: 3,
    refQuestionId: "nodejs-medium-003",
    topic: "EventEmitter & Events",
    question: "What happens if an `EventEmitter` emits an `'error'` event and zero `'error'` listeners are attached?",
    options: [
      "Node throws the error as an uncaught exception, crashing the process if unhandled",
      "Node logs a warning and continues",
      "The event is silently ignored",
      "It triggers `unhandledRejection`"
    ],
    correctIndex: 0,
    explanation: "The `'error'` event is special in `EventEmitter`: emitting `'error'` with no listener throws an uncaught exception."
  },
  {
    id: "nodejs-medium-mcq-004",
    number: 4,
    refQuestionId: "nodejs-medium-004",
    topic: "EventEmitter & Events",
    question: "What is the default maximum number of listeners per event before Node emits `MaxListenersExceededWarning`?",
    options: [
      "5",
      "10",
      "50",
      "100"
    ],
    correctIndex: 1,
    explanation: "`EventEmitter` defaults to 10 listeners per event name (`EventEmitter.defaultMaxListeners === 10`) to help spot listener leaks early."
  },
  {
    id: "nodejs-medium-mcq-005",
    number: 5,
    refQuestionId: "nodejs-medium-005",
    topic: "EventEmitter & Events",
    question: "Why does `emitter.off('tick', () => console.log('x'))` fail to remove the listener added via `emitter.on('tick', () => console.log('x'))`?",
    options: [
      "`.off()` only removes `.once()` listeners",
      "`.off()` must be called inside `setImmediate`",
      "Arrow functions cannot be removed from an `EventEmitter`",
      "The two inline arrow functions are distinct function references"
    ],
    correctIndex: 3,
    explanation: "`removeListener`/`.off()` compares listeners by strict function reference (`===`). Store the function in a variable first."
  },
  {
    id: "nodejs-medium-mcq-006",
    number: 6,
    refQuestionId: "nodejs-medium-006",
    topic: "EventEmitter & Events",
    question: "Which method inserts a listener at the beginning of the listener array so it runs before previously attached listeners?",
    options: [
      "emitter.prependListener()",
      "emitter.first()",
      "emitter.unshiftListener()",
      "emitter.before()"
    ],
    correctIndex: 0,
    explanation: "`prependListener()` (and `prependOnceListener()`) adds the listener at the front of the listener queue."
  },
  {
    id: "nodejs-medium-mcq-007",
    number: 7,
    refQuestionId: "nodejs-medium-007",
    topic: "EventEmitter & Events",
    question: "What does `await once(emitter, 'ready')` from `node:events` resolve to?",
    options: [
      "Only the first emitted argument",
      "A boolean `true`",
      "An array containing all arguments passed to `emit('ready', ...)`",
      "The `emitter` instance"
    ],
    correctIndex: 2,
    explanation: "`events.once(emitter, event)` resolves with an array of all arguments passed to `emit()`, and rejects if `'error'` fires first."
  },
  {
    id: "nodejs-medium-mcq-008",
    number: 8,
    refQuestionId: "nodejs-medium-008",
    topic: "EventEmitter & Events",
    question: "Which helper turns recurring `EventEmitter` events into an `AsyncIterator` usable with `for await...of`?",
    options: [
      "events.stream()",
      "events.loop()",
      "events.each()",
      "events.on()"
    ],
    correctIndex: 3,
    explanation: "`on(emitter, eventName, { signal })` from `node:events` yields event argument arrays for `for await...of`."
  },
  {
    id: "nodejs-medium-mcq-009",
    number: 9,
    refQuestionId: "nodejs-medium-009",
    topic: "EventEmitter & Events",
    question: "What does the following code log?",
    code: `import { EventEmitter } from "node:events";

const ee = new EventEmitter();
ee.on("test", function () { console.log(this === ee); });
ee.on("test", () => { console.log(this === ee); });
ee.emit("test");`,
    language: "javascript",
    options: [
      "true, true",
      "true, false",
      "false, false",
      "false, true"
    ],
    correctIndex: 1,
    explanation: "Regular `function` listeners receive `this === ee` from `EventEmitter`; arrow functions capture lexical `this` instead."
  },
  {
    id: "nodejs-medium-mcq-010",
    number: 10,
    refQuestionId: "nodejs-medium-010",
    topic: "EventEmitter & Events",
    question: "What does `new EventEmitter({ captureRejections: true })` enable?",
    options: [
      "It retries failed listeners 3 times",
      "It converts all listeners into synchronous functions",
      "It routes rejected Promises returned by `async` listeners to the emitter's `'error'` event",
      "It disables `MaxListenersExceededWarning`"
    ],
    correctIndex: 2,
    explanation: "With `captureRejections: true`, rejected Promises from `async` listeners are caught and forwarded to `'error'` instead of causing `unhandledRejection`."
  },
  {
    id: "nodejs-medium-mcq-011",
    number: 11,
    refQuestionId: "nodejs-medium-011",
    topic: "EventEmitter & Events",
    question: "Why attach a listener to `events.errorMonitor` instead of `'error'` when building an observability logger?",
    options: [
      "`errorMonitor` catches `'error'` and prevents crashes",
      "`errorMonitor` runs in a background thread",
      "`errorMonitor` only logs warnings",
      "`errorMonitor` lets you observe `'error'` events without marking them as handled, preserving default crash behavior if no `'error'` handler exists"
    ],
    correctIndex: 3,
    explanation: "`errorMonitor` spies on `'error'` emissions without swallowing them."
  },
  {
    id: "nodejs-medium-mcq-012",
    number: 12,
    refQuestionId: "nodejs-medium-016",
    topic: "Streams & Pipelines",
    question: "Which Node.js stream type has independent readable and writable channels, such as a TCP `net.Socket`?",
    options: [
      "Duplex",
      "Writable",
      "Readable",
      "PassThrough"
    ],
    correctIndex: 0,
    explanation: "A `Duplex` stream implements both `Readable` and `Writable` independently (e.g., bidirectional TCP sockets)."
  },
  {
    id: "nodejs-medium-mcq-013",
    number: 13,
    refQuestionId: "nodejs-medium-017",
    topic: "Streams & Pipelines",
    question: "Why is streaming a 1 GB file with `fs.createReadStream()` superior to `await fs.readFile()` in an HTTP server?",
    options: [
      "`fs.readFile()` cannot read binary files",
      "Streaming keeps memory usage small and constant while sending initial bytes immediately",
      "`fs.createReadStream()` runs synchronously without `libuv`",
      "`fs.readFile()` deletes the file after reading"
    ],
    correctIndex: 1,
    explanation: "`readFile()` loads all 1 GB into memory at once; streams process small chunks in constant memory."
  },
  {
    id: "nodejs-medium-mcq-014",
    number: 14,
    refQuestionId: "nodejs-medium-018",
    topic: "Streams & Pipelines",
    question: "Which action switches a `Readable` stream from paused mode into flowing mode?",
    options: [
      "Calling `stream.read(0)`",
      "Attaching a `'data'` event listener or calling `stream.resume()`",
      "Calling `stream.destroy()`",
      "Checking `stream.readable`"
    ],
    correctIndex: 1,
    explanation: "Attaching a `'data'` listener, calling `.resume()`, or calling `.pipe()` switches a `Readable` stream into flowing mode."
  },
  {
    id: "nodejs-medium-mcq-015",
    number: 15,
    refQuestionId: "nodejs-medium-019",
    topic: "Streams & Pipelines",
    question: "What happens if you `break` early out of `for await (const chunk of readStream)`?",
    options: [
      "The `for await` loop closes/destroys the stream iterator cleanly",
      "The file descriptor leaks open forever",
      "It throws `ERR_STREAM_PREMATURE_CLOSE`",
      "It reads the entire file anyway in the background"
    ],
    correctIndex: 0,
    explanation: "Node's async iterator implementation on `Readable` destroys/cleans up the stream automatically when `break` or `throw` exits `for await`."
  },
  {
    id: "nodejs-medium-mcq-016",
    number: 16,
    refQuestionId: "nodejs-medium-020",
    topic: "Streams & Pipelines",
    question: "What does setting `{ objectMode: true }` on a stream allow?",
    options: [
      "Automatic JSON compression",
      "Disabling backpressure",
      "Sharing memory across worker threads",
      "Passing arbitrary JavaScript values/objects as chunks instead of only `Buffer`/`string`"
    ],
    correctIndex: 3,
    explanation: "`objectMode: true` lets streams push/receive JS objects and counts `highWaterMark` in object count rather than bytes."
  },
  {
    id: "nodejs-medium-mcq-017",
    number: 17,
    refQuestionId: "nodejs-medium-021",
    topic: "Streams & Pipelines",
    question: "What should a producer do when `writable.write(chunk)` returns `false`?",
    options: [
      "Throw an error because the write failed",
      "Call `writable.end()` immediately",
      "Pause pushing more data until the `'drain'` event fires",
      "Retry `writable.write(chunk)` in a tight `while` loop"
    ],
    correctIndex: 2,
    explanation: "`false` means the internal buffer reached `highWaterMark` (the chunk was still queued). Pause writing and wait for `'drain'`."
  },
  {
    id: "nodejs-medium-mcq-018",
    number: 18,
    refQuestionId: "nodejs-medium-022",
    topic: "Streams & Pipelines",
    question: "Which event fires on a `Writable` stream once `.end()` has been called and all buffered chunks have flushed?",
    options: [
      "'finish'",
      "'end'",
      "'drain'",
      "'complete'"
    ],
    correctIndex: 0,
    explanation: "`'end'` is emitted by `Readable` streams when exhausted; `'finish'` is emitted by `Writable` streams after `.end()` flushes."
  },
  {
    id: "nodejs-medium-mcq-019",
    number: 19,
    refQuestionId: "nodejs-medium-023",
    topic: "Streams & Pipelines",
    question: "Why is `stream.pipeline(a, b, c)` safer than `a.pipe(b).pipe(c)`?",
    options: [
      "`.pipe()` does not support backpressure",
      "`.pipe()` only works with `fs` streams",
      "`pipeline()` runs in a separate thread",
      "`pipeline()` automatically propagates errors and destroys all streams in the chain on failure or premature close"
    ],
    correctIndex: 3,
    explanation: "`.pipe()` neither forwards upstream/downstream errors nor destroys orphaned streams when one stream closes early; `pipeline()` handles both."
  },
  {
    id: "nodejs-medium-mcq-020",
    number: 20,
    refQuestionId: "nodejs-medium-024",
    topic: "Streams & Pipelines",
    question: "In a custom `Transform` stream, when is `_flush(callback)` invoked?",
    options: [
      "Before the very first chunk arrives",
      "Once all input chunks have been processed and right before `'end'` is emitted",
      "After every single chunk",
      "Only when an error occurs"
    ],
    correctIndex: 1,
    explanation: "`_flush()` runs once upstream ends so the transform can push any remaining buffered or summary data before closing."
  },
  {
    id: "nodejs-medium-mcq-021",
    number: 21,
    refQuestionId: "nodejs-medium-025",
    topic: "Streams & Pipelines",
    question: "Inside a custom `Readable`'s `_read()` method, how do you signal End-Of-File (`'end'`)?",
    options: [
      "this.push(null)",
      "this.end()",
      "this.close()",
      "return false"
    ],
    correctIndex: 0,
    explanation: "Pushing `null` (`this.push(null)`) tells the `Readable` stream that no more data will ever be produced."
  },
  {
    id: "nodejs-medium-mcq-022",
    number: 22,
    refQuestionId: "nodejs-medium-027",
    topic: "Streams & Pipelines",
    question: "Which method converts an async generator `async function* () { ... }` directly into a backpressure-aware `Readable` stream?",
    options: [
      "Readable.wrap()",
      "Readable.of()",
      "Readable.from()",
      "Readable.generate()"
    ],
    correctIndex: 2,
    explanation: "`Readable.from(iterable)` wraps arrays, iterables, and async generators into a Node `Readable` stream."
  },
  {
    id: "nodejs-medium-mcq-023",
    number: 23,
    refQuestionId: "nodejs-medium-030",
    topic: "Streams & Pipelines",
    question: "How do you convert `fetch()`'s Web `ReadableStream` (`res.body`) into a Node.js `Readable` for `pipeline()`?",
    options: [
      "new Readable(res.body)",
      "Readable.fromWeb(res.body)",
      "Buffer.from(res.body)",
      "res.body.toNode()"
    ],
    correctIndex: 1,
    explanation: "`Readable.fromWeb()` adapts a Web `ReadableStream` into a Node.js `Readable` stream."
  },
  {
    id: "nodejs-medium-mcq-024",
    number: 24,
    refQuestionId: "nodejs-medium-031",
    topic: "Streams & Pipelines",
    question: "What error occurs if you call `writeStream.write('more')` after calling `writeStream.end()`?",
    options: [
      "ERR_STREAM_ALREADY_FINISHED",
      "ERR_STREAM_UNPIPE",
      "EPIPE",
      "ERR_STREAM_WRITE_AFTER_END"
    ],
    correctIndex: 3,
    explanation: "Writing to a `Writable` after `.end()` has been called triggers `ERR_STREAM_WRITE_AFTER_END`."
  },
  {
    id: "nodejs-medium-mcq-025",
    number: 25,
    refQuestionId: "nodejs-medium-032",
    topic: "Streams & Pipelines",
    question: "Why pass `crlfDelay: Infinity` to `readline.createInterface()` when streaming files?",
    options: [
      "To ignore empty lines",
      "To buffer the entire file in memory first",
      "To recognize `\\r\\n` sequences split across chunks or delays as a single line break",
      "To disable UTF-8 decoding"
    ],
    correctIndex: 2,
    explanation: "`crlfDelay: Infinity` ensures all instances of `\\r\\n` in input files are treated as a single CRLF newline regardless of timing."
  },
  {
    id: "nodejs-medium-mcq-026",
    number: 26,
    refQuestionId: "nodejs-medium-035",
    topic: "Promises & Async Patterns",
    question: "How can a callback-based function return a custom object `{ a, b }` instead of a single value when wrapped by `util.promisify()`?",
    options: [
      "Attach a `[util.promisify.custom]` method onto `fn`",
      "Pass `{ multi: true }` to `util.promisify(fn, { multi: true })`",
      "Return an array from the callback",
      "It is not supported by `util.promisify`"
    ],
    correctIndex: 0,
    explanation: "Defining `fn[util.promisify.custom] = (...args) => new Promise(...)` overrides how `util.promisify(fn)` wraps `fn`."
  },
  {
    id: "nodejs-medium-mcq-027",
    number: 27,
    refQuestionId: "nodejs-medium-036",
    topic: "Promises & Async Patterns",
    question: "What does `Promise.allSettled([Promise.resolve(1), Promise.reject('err')])` resolve to?",
    options: [
      "It rejects immediately with `'err'`",
      "It resolves to `[1, undefined]`",
      "It resolves to `[1]`",
      "It resolves to `[{ status: 'fulfilled', value: 1 }, { status: 'rejected', reason: 'err' }]`"
    ],
    correctIndex: 3,
    explanation: "`Promise.allSettled()` waits for all Promises and returns status/value/reason descriptors without short-circuiting."
  },
  {
    id: "nodejs-medium-mcq-028",
    number: 28,
    refQuestionId: "nodejs-medium-037",
    topic: "Promises & Async Patterns",
    question: "What does this snippet log?",
    code: `const items = [1, 2];
items.forEach(async (n) => {
  await Promise.resolve();
  console.log(n);
});
console.log("done");`,
    language: "javascript",
    options: [
      "1, 2, done",
      "done, 1, 2",
      "1, done, 2",
      "Throws SyntaxError"
    ],
    correctIndex: 1,
    explanation: "`.forEach()` does not await async callbacks; it prints `'done'` synchronously before the microtasks log `1` and `2`."
  },
  {
    id: "nodejs-medium-mcq-029",
    number: 29,
    refQuestionId: "nodejs-medium-038",
    topic: "Promises & Async Patterns",
    question: "Why can calling `Promise.all(urls.map(fetch))` on 20,000 URLs fail in Node.js?",
    options: [
      "`Promise.all` has a hard limit of 1,000 items",
      "`Promise.all` runs sequentially and times out",
      "Unbounded concurrency can exhaust file descriptors (`EMFILE`), sockets, or overwhelm remote servers",
      "`Array.map` drops async return values"
    ],
    correctIndex: 2,
    explanation: "Launching tens of thousands of simultaneous sockets can hit OS file-descriptor limits and memory/connection saturation; bound concurrency instead."
  },
  {
    id: "nodejs-medium-mcq-030",
    number: 30,
    refQuestionId: "nodejs-medium-039",
    topic: "Promises & Async Patterns",
    question: "Which built-in module provides `await setTimeout(500, 'val', { signal })` natively?",
    options: [
      "node:timers/promises",
      "node:async/timers",
      "node:promises",
      "node:events/timers"
    ],
    correctIndex: 0,
    explanation: "`node:timers/promises` exports Promise-based `setTimeout`, `setImmediate`, and async-iterable `setInterval`."
  },
  {
    id: "nodejs-medium-mcq-031",
    number: 31,
    refQuestionId: "nodejs-medium-040",
    topic: "Promises & Async Patterns",
    question: "In Node.js 18/20/22 with default flags, what happens when a Promise rejects and has no `.catch()` or `try/catch` handler?",
    options: [
      "Node logs a `DeprecationWarning` and keeps running",
      "Node throws an uncaught error and terminates the process with a non-zero exit code",
      "Node ignores it silently",
      "Node automatically retries the Promise"
    ],
    correctIndex: 1,
    explanation: "Since Node 15, `--unhandled-rejections=throw` is the default, crashing the process on unhandled Promise rejections."
  },
  {
    id: "nodejs-medium-mcq-032",
    number: 32,
    refQuestionId: "nodejs-medium-042",
    topic: "Promises & Async Patterns",
    question: "Which `process` event lets APM/logging tools observe fatal crashes without overriding Node's default exit behavior?",
    options: [
      "process.on('errorMonitor')",
      "process.on('fatalSpy')",
      "process.on('crashWatcher')",
      "process.on('uncaughtExceptionMonitor')"
    ],
    correctIndex: 3,
    explanation: "`uncaughtExceptionMonitor` fires right before `uncaughtException` handling/crash without swallowing the fatal error."
  },
  {
    id: "nodejs-medium-mcq-033",
    number: 33,
    refQuestionId: "nodejs-medium-043",
    topic: "Promises & Async Patterns",
    question: "Why can't a JavaScript class constructor be declared `async constructor()`?",
    options: [
      "Constructors return the constructed instance (`this`), whereas `async` functions always return a `Promise`",
      "Classes do not support Promises",
      "ESM forbids `async` inside classes",
      "V8 only optimizes synchronous classes"
    ],
    correctIndex: 0,
    explanation: "A constructor must return the instance synchronously; use a `static async create()` factory method instead."
  },
  {
    id: "nodejs-medium-mcq-034",
    number: 34,
    refQuestionId: "nodejs-medium-044",
    topic: "Promises & Async Patterns",
    question: "What does the following `try/catch` function return when `failingTask()` rejects?",
    code: `async function run() {
  try {
    return failingTask(); // Note: no 'await'
  } catch (err) {
    return "fallback";
  }
}`,
    language: "javascript",
    options: [
      "Resolves to \"fallback\"",
      "Resolves to `undefined`",
      "Rejects with `failingTask()`'s error (bypasses `catch`)",
      "Throws a `SyntaxError`"
    ],
    correctIndex: 2,
    explanation: "Without `return await`, `run()` returns the pending Promise directly, exiting the `try` block before the rejection settles."
  },
  {
    id: "nodejs-medium-mcq-035",
    number: 35,
    refQuestionId: "nodejs-medium-045",
    topic: "Promises & Async Patterns",
    question: "Why does `util.types.isDate(val)` succeed where `val instanceof Date` can fail?",
    options: [
      "`instanceof` doesn't exist in ESM",
      "`instanceof Date` mutates the object",
      "`util.types.isDate` also parses ISO strings",
      "`util.types` inspects internal V8 type tags and works across different `vm` realms"
    ],
    correctIndex: 3,
    explanation: "Objects created in a separate `vm` context or iframe have a different `Date` constructor, breaking `instanceof` while `util.types` still identifies them."
  },
  {
    id: "nodejs-medium-mcq-036",
    number: 36,
    refQuestionId: "nodejs-medium-046",
    topic: "Promises & Async Patterns",
    question: "What does `Promise.withResolvers()` (Node 22+) return?",
    options: [
      "An object `{ promise, resolve, reject }`",
      "An array `[promise, resolve, reject]`",
      "A resolved Promise",
      "An `AbortController`"
    ],
    correctIndex: 0,
    explanation: "`Promise.withResolvers()` returns `{ promise, resolve, reject }` directly."
  },
  {
    id: "nodejs-medium-mcq-037",
    number: 37,
    refQuestionId: "nodejs-medium-047",
    topic: "Promises & Async Patterns",
    question: "What happens if a function recursively schedules `Promise.resolve().then(recurse)` indefinitely?",
    options: [
      "It yields smoothly to HTTP requests on every iteration",
      "It starves the event loop because the microtask queue drains completely before Poll/Timers can run",
      "Node caps microtasks at 100 per tick",
      "It throws `RangeError` immediately"
    ],
    correctIndex: 1,
    explanation: "Continuously enqueuing microtasks prevents the event loop from advancing to Timers or I/O Poll phases."
  },
  {
    id: "nodejs-medium-mcq-038",
    number: 38,
    refQuestionId: "nodejs-medium-050",
    topic: "HTTP Middleware & Express",
    question: "In Express, how does a regular middleware pass an error to the error-handling middleware?",
    options: [
      "Call `next('error')`",
      "Return `err` from the middleware",
      "Call `next(err)` with an Error/value argument",
      "Call `res.error(err)`"
    ],
    correctIndex: 2,
    explanation: "Calling `next(err)` (with any non-`'route'`/`'router'` truthy argument) skips remaining normal middlewares and invokes the 4-arg error handler."
  },
  {
    id: "nodejs-medium-mcq-039",
    number: 39,
    refQuestionId: "nodejs-medium-051",
    topic: "HTTP Middleware & Express",
    question: "What is the key matching difference between `app.use('/v1', fn)` and `app.all('/v1', fn)` in Express?",
    options: [
      "`app.use` only matches `GET`; `app.all` matches all methods",
      "`app.all` strips `/v1` from `req.url`",
      "`app.use` matches any path starting with `/v1` (prefix); `app.all` matches only the exact `/v1` path",
      "There is no difference"
    ],
    correctIndex: 2,
    explanation: "`app.use('/v1', fn)` is prefix-matched middleware (matching `/v1/users`), whereas `app.all('/v1', fn)` matches the exact `/v1` route."
  },
  {
    id: "nodejs-medium-mcq-040",
    number: 40,
    refQuestionId: "nodejs-medium-052",
    topic: "HTTP Middleware & Express",
    question: "When mounting a child `express.Router()` at `app.use('/teams/:teamId/tasks', taskRouter)`, what option must `taskRouter` set to read `req.params.teamId`?",
    options: [
      "{ inheritParams: true }",
      "{ mergeParams: true }",
      "{ strict: true }",
      "{ parentParams: true }"
    ],
    correctIndex: 1,
    explanation: "`express.Router({ mergeParams: true })` preserves route parameters captured by parent routers."
  },
  {
    id: "nodejs-medium-mcq-041",
    number: 41,
    refQuestionId: "nodejs-medium-053",
    topic: "HTTP Middleware & Express",
    question: "For a request to `GET /orders/99?currency=USD`, where are `99` and `'USD'` found in Express?",
    options: [
      "`req.params.id` and `req.query.currency` (given route `/orders/:id`)",
      "`req.query.id` and `req.params.currency`",
      "`req.body.id` and `req.headers.currency`",
      "`req.url.id` and `req.search.currency`"
    ],
    correctIndex: 0,
    explanation: "Named route segments (`:id`) populate `req.params`, while URL query parameters (`?currency=USD`) populate `req.query`."
  },
  {
    id: "nodejs-medium-mcq-042",
    number: 42,
    refQuestionId: "nodejs-medium-054",
    topic: "HTTP Middleware & Express",
    question: "Why should you pass `{ limit: '100kb' }` (or similar cap) to `express.json()`?",
    options: [
      "To speed up `JSON.stringify` on responses",
      "To compress responses automatically",
      "To limit query string length",
      "To prevent attackers from sending huge JSON bodies that exhaust memory or stall the event loop"
    ],
    correctIndex: 3,
    explanation: "Bounding request payload size prevents DoS attacks via oversized JSON parsing and memory allocation."
  },
  {
    id: "nodejs-medium-mcq-043",
    number: 43,
    refQuestionId: "nodejs-medium-055",
    topic: "HTTP Middleware & Express",
    question: "How does Express recognize an error-handling middleware function?",
    options: [
      "Its function name must be `errorHandler`",
      "It has exactly 4 parameters: `(err, req, res, next)`",
      "It is registered via `app.catch()`",
      "It is an `async` function"
    ],
    correctIndex: 1,
    explanation: "Express checks `fn.length === 4` (`(err, req, res, next)`) to identify error-handling middleware."
  },
  {
    id: "nodejs-medium-mcq-044",
    number: 44,
    refQuestionId: "nodejs-medium-056",
    topic: "HTTP Middleware & Express",
    question: "In Express 4, what happens if an `async` route handler throws an error without a wrapper or `try/catch`?",
    options: [
      "The returned Promise rejects unhandled, hanging the HTTP response and crashing Node",
      "Express 4 forwards it to `(err, req, res, next)` automatically",
      "Express returns `400 Bad Request`",
      "Express retries the handler"
    ],
    correctIndex: 0,
    explanation: "Express 4 ignores returned Promises from route handlers; wrap async handlers to `.catch(next)` or upgrade to Express 5."
  },
  {
    id: "nodejs-medium-mcq-045",
    number: 45,
    refQuestionId: "nodejs-medium-057",
    topic: "HTTP Middleware & Express",
    question: "What causes `ERR_HTTP_HEADERS_SENT` in this Express handler?",
    code: `app.get("/item", (req, res) => {
  if (!req.query.id) {
    res.status(400).json({ error: "Missing id" });
  }
  res.json({ id: req.query.id });
});`,
    language: "javascript",
    options: [
      "`req.query.id` cannot be read twice",
      "`res.status(400)` must be called after `res.json()`",
      "Missing `return` after `res.status(400).json(...)` causes `res.json()` to run a second time",
      "Express does not allow `json()` inside `if` blocks"
    ],
    correctIndex: 2,
    explanation: "Without `return`, the handler calls `res.json()` twice when `id` is missing, throwing `ERR_HTTP_HEADERS_SENT`."
  },
  {
    id: "nodejs-medium-mcq-046",
    number: 46,
    refQuestionId: "nodejs-medium-058",
    topic: "HTTP Middleware & Express",
    question: "What does calling `next('route')` inside an Express route callback do?",
    options: [
      "Triggers error-handling middleware with `'route'` as `err`",
      "Skips remaining callbacks on the current route and passes control to the next matching route",
      "Redirects the client to `'route'`",
      "Restarts the router"
    ],
    correctIndex: 1,
    explanation: "`next('route')` is a special signal in `app.METHOD`/`router.METHOD` handlers to jump to the next matching route."
  },
  {
    id: "nodejs-medium-mcq-047",
    number: 47,
    refQuestionId: "nodejs-medium-059",
    topic: "HTTP Middleware & Express",
    question: "Why is setting `Access-Control-Allow-Origin: *` alongside `Access-Control-Allow-Credentials: true` invalid in CORS?",
    options: [
      "CORS requires XML for credentials",
      "Wildcard `*` only works on HTTP `GET`",
      "Express throws a syntax error",
      "Browsers reject wildcard `*` origins when `credentials: true` is enabled; an explicit origin must be echoed"
    ],
    correctIndex: 3,
    explanation: "The Fetch/CORS spec forbids `*` with `credentials: true` to prevent arbitrary sites from making credentialed requests."
  },
  {
    id: "nodejs-medium-mcq-048",
    number: 48,
    refQuestionId: "nodejs-medium-060",
    topic: "HTTP Middleware & Express",
    question: "Why should `app.set('trust proxy', 1)` be preferred over `app.set('trust proxy', true)` behind a single load balancer?",
    options: [
      "`true` disables HTTPS",
      "`1` enables clustering",
      "`true` trusts arbitrary `X-Forwarded-For` headers from any client, allowing IP spoofing against rate limiters",
      "`true` only works on IPv6"
    ],
    correctIndex: 2,
    explanation: "Setting `trust proxy` to the exact hop count (`1`) prevents clients from spoofing `X-Forwarded-For` past your reverse proxy."
  },
  {
    id: "nodejs-medium-mcq-049",
    number: 49,
    refQuestionId: "nodejs-medium-061",
    topic: "HTTP Middleware & Express",
    question: "Which is an example of an **operational** error rather than a **programmer** error?",
    options: [
      "Upstream database connection timed out (`ETIMEDOUT`)",
      "Forgetting to pass `next` in a middleware",
      "`TypeError: Cannot read properties of undefined`",
      "Calling `JSON.parse()` on an `undefined` variable"
    ],
    correctIndex: 0,
    explanation: "Network/DB timeouts and invalid user input are operational runtime conditions; `TypeError` bugs are programmer errors."
  },
  {
    id: "nodejs-medium-mcq-050",
    number: 50,
    refQuestionId: "nodejs-medium-064",
    topic: "HTTP Middleware & Express",
    question: "What vulnerability occurs when passing `req.body` directly into `await User.update(req.body)` without field whitelisting?",
    options: [
      "Path traversal",
      "CSRF",
      "ReDoS",
      "Mass assignment (clients could inject fields like `role: 'admin'`)"
    ],
    correctIndex: 3,
    explanation: "Without schema validation/stripping, attackers can overwrite privileged database columns via extra keys in `req.body`."
  },
  {
    id: "nodejs-medium-mcq-051",
    number: 51,
    refQuestionId: "nodejs-medium-067",
    topic: "HTTP Middleware & Express",
    question: "Why does an in-memory `Map` rate limiter fail in a horizontally scaled Node.js cluster or Kubernetes Deployment?",
    options: [
      "`Map` keys expire every 5 seconds",
      "Each process/replica keeps its own isolated counter, allowing clients to multiply limits across replicas",
      "`Map` cannot store IP strings",
      "Express clears `Map`s on every request"
    ],
    correctIndex: 1,
    explanation: "Distributed rate limiting requires a shared atomic store (like Redis) across all Node instances."
  },
  {
    id: "nodejs-medium-mcq-052",
    number: 52,
    refQuestionId: "nodejs-medium-068",
    topic: "HTTP Middleware & Express",
    question: "What should Express error middleware check before calling `res.status(500).json(...)`?",
    options: [
      "if (res.headersSent) return next(err);",
      "if (req.aborted)",
      "if (err.stack)",
      "if (req.method === 'GET')"
    ],
    correctIndex: 0,
    explanation: "If response headers were already flushed (e.g., during streaming), delegate to `next(err)` instead of sending a new status code."
  },
  {
    id: "nodejs-medium-mcq-053",
    number: 53,
    refQuestionId: "nodejs-medium-069",
    topic: "Crypto & Security",
    question: "Why is `crypto.createHash('sha256')` unsuitable for storing user passwords?",
    options: [
      "SHA-256 is reversible",
      "SHA-256 is too slow for login",
      "SHA-256 is extremely fast on GPUs and lacks built-in salting/work-factor tuning; use `scrypt` or `argon2`",
      "SHA-256 only hashes ASCII letters"
    ],
    correctIndex: 2,
    explanation: "Password hashing requires slow, salted, memory-hard KDFs like `crypto.scrypt` or `argon2`, not fast checksums like SHA-256."
  },
  {
    id: "nodejs-medium-mcq-054",
    number: 54,
    refQuestionId: "nodejs-medium-070",
    topic: "Crypto & Security",
    question: "In Node's built-in `node:crypto` module, which function is designed for password hashing with a random salt?",
    options: [
      "crypto.createHash('md5')",
      "crypto.randomUUID()",
      "crypto.createHmac('sha1')",
      "crypto.scrypt()"
    ],
    correctIndex: 3,
    explanation: "`crypto.scrypt()` is a memory-hard password-based key derivation function built directly into Node.js."
  },
  {
    id: "nodejs-medium-mcq-055",
    number: 55,
    refQuestionId: "nodejs-medium-071",
    topic: "Crypto & Security",
    question: "When verifying a webhook signature using `crypto.createHmac('sha256', secret)`, what must you feed into `.update(...)`?",
    options: [
      "Re-serialized `JSON.stringify(req.body)`",
      "The exact raw request body bytes as received over the wire",
      "Only `req.headers`",
      "The URL pathname"
    ],
    correctIndex: 1,
    explanation: "Whitespace or key-ordering differences in `JSON.stringify(req.body)` invalidate the HMAC; always hash the exact raw body bytes."
  },
  {
    id: "nodejs-medium-mcq-056",
    number: 56,
    refQuestionId: "nodejs-medium-072",
    topic: "Crypto & Security",
    question: "What happens if you pass two `Buffer`s of different byte lengths to `crypto.timingSafeEqual(a, b)`?",
    options: [
      "It returns `false`",
      "It pads the shorter buffer with zeros",
      "It throws a `RangeError`",
      "It truncates the longer buffer"
    ],
    correctIndex: 2,
    explanation: "`crypto.timingSafeEqual` requires both buffers to have identical `byteLength` and throws a `RangeError` otherwise."
  },
  {
    id: "nodejs-medium-mcq-057",
    number: 57,
    refQuestionId: "nodejs-medium-073",
    topic: "Crypto & Security",
    question: "Which method generates a cryptographically secure random 6-digit OTP between `100000` and `999999`?",
    options: [
      "crypto.randomInt(100000, 1000000)",
      "Math.floor(Math.random() * 900000) + 100000",
      "crypto.randomBytes(6)",
      "crypto.randomUUID().slice(0, 6)"
    ],
    correctIndex: 0,
    explanation: "`crypto.randomInt(min, max)` (exclusive of `max`) uses a CSPRNG without modulo bias."
  },
  {
    id: "nodejs-medium-mcq-058",
    number: 58,
    refQuestionId: "nodejs-medium-074",
    topic: "Crypto & Security",
    question: "Why is `aes-256-gcm` preferred over `aes-256-cbc` for symmetric encryption in Node.js?",
    options: [
      "GCM does not require an IV",
      "GCM is authenticated encryption, detecting ciphertext tampering via an auth tag",
      "GCM uses a 64-bit key",
      "CBC is only for passwords"
    ],
    correctIndex: 1,
    explanation: "AES-GCM provides both confidentiality and integrity/authenticity verification via `getAuthTag()` / `setAuthTag()`."
  },
  {
    id: "nodejs-medium-mcq-059",
    number: 59,
    refQuestionId: "nodejs-medium-076",
    topic: "Crypto & Security",
    question: "How do you safely block `../../etc/passwd` path traversal when resolving `userFile` relative to `baseDir`?",
    options: [
      "Replace `'..'` once with `userFile.replace('..', '')`",
      "Use `path.join(baseDir, userFile)` without checking",
      "Check if `userFile.endsWith('.txt')`",
      "Resolve both paths with `path.resolve()` and verify `target.startsWith(root + path.sep)`"
    ],
    correctIndex: 3,
    explanation: "Single `.replace('..', '')` is bypassable (e.g. `....//`); canonicalize with `path.resolve()` and check the `root + path.sep` prefix."
  },
  {
    id: "nodejs-medium-mcq-060",
    number: 60,
    refQuestionId: "nodejs-medium-079",
    topic: "Crypto & Security",
    question: "How can an attacker exploit `{ \"email\": \"a@b.com\", \"password\": { \"$ne\": \"\" } }` in a Node/MongoDB login route?",
    options: [
      "NoSQL operator injection if `req.body.password` is not validated as a `string`",
      "XSS injection",
      "Buffer overflow",
      "DNS poisoning"
    ],
    correctIndex: 0,
    explanation: "Unvalidated JSON objects passed straight into DB query filters allow MongoDB `$ne`/`$gt` operator injection."
  },
  {
    id: "nodejs-medium-mcq-061",
    number: 61,
    refQuestionId: "nodejs-medium-081",
    topic: "Crypto & Security",
    question: "What does `crypto.createHash('sha256')` return so it can hash multi-gigabyte files via `pipeline()`?",
    options: [
      "A synchronous string",
      "A `Hash` stream (`Transform` stream)",
      "A `Worker` thread",
      "A `Promise`"
    ],
    correctIndex: 1,
    explanation: "`Hash` objects created by `crypto.createHash()` are Node streams, allowing `await pipeline(readStream, hash)`."
  },
  {
    id: "nodejs-medium-mcq-062",
    number: 62,
    refQuestionId: "nodejs-medium-083",
    topic: "Child Processes",
    question: "Which `node:child_process` method spawns another Node.js module with a built-in IPC message channel (`child.send()`)?",
    options: [
      "spawn()",
      "exec()",
      "fork()",
      "execFile()"
    ],
    correctIndex: 2,
    explanation: "`child_process.fork()` spawns a new Node.js process with an automatic IPC channel for `send()` and `'message'` events."
  },
  {
    id: "nodejs-medium-mcq-063",
    number: 63,
    refQuestionId: "nodejs-medium-084",
    topic: "Child Processes",
    question: "Why is `execFile('convert', [userArg])` much safer against command injection than `exec('convert ' + userArg)`?",
    options: [
      "`execFile` encrypts arguments",
      "`exec` cannot take arguments",
      "`execFile` automatically runs inside Docker",
      "`execFile` executes the binary directly without spawning a shell, so `;`, `&&`, and `$(...)` are not interpreted"
    ],
    correctIndex: 3,
    explanation: "`exec()` runs through `/bin/sh` / `cmd.exe`, enabling shell metacharacter injection; `execFile()` passes `argv` directly to the OS."
  },
  {
    id: "nodejs-medium-mcq-064",
    number: 64,
    refQuestionId: "nodejs-medium-086",
    topic: "Child Processes",
    question: "Which `stdio` option in `child_process.spawn()` lets the child process write directly to the parent's terminal (preserving TTY colors)?",
    options: [
      "'pipe'",
      "'ignore'",
      "'tty'",
      "'inherit'"
    ],
    correctIndex: 3,
    explanation: "`stdio: 'inherit'` shares the parent process's `stdin`, `stdout`, and `stderr` directly with the child."
  },
  {
    id: "nodejs-medium-mcq-065",
    number: 65,
    refQuestionId: "nodejs-medium-087",
    topic: "Child Processes",
    question: "How does the `'exit'` event differ from the `'close'` event on a `ChildProcess`?",
    options: [
      "`'exit'` fires only on errors; `'close'` fires on success",
      "`'close'` fires before the process exits",
      "`'exit'` fires when the process ends, while `'close'` fires only after its stdio streams have also closed",
      "They are identical aliases"
    ],
    correctIndex: 2,
    explanation: "Wait for `'close'` if you need certainty that all `stdout`/`stderr` streams have finished flushing and closed."
  },
  {
    id: "nodejs-medium-mcq-066",
    number: 66,
    refQuestionId: "nodejs-medium-088",
    topic: "Child Processes",
    question: "What causes `ERR_CHILD_PROCESS_STDIO_MAXBUFFER` when calling `exec()` or `execFile()`?",
    options: [
      "Too many child processes spawned at once",
      "The child wrote more output to `stdout`/`stderr` than the `maxBuffer` limit (default 1 MiB)",
      "The command string was longer than 256 characters",
      "`stdin` was closed too early"
    ],
    correctIndex: 1,
    explanation: "`exec` and `execFile` buffer output up to `maxBuffer` (1 MiB default). Switch to `spawn()` to stream large outputs."
  },
  {
    id: "nodejs-medium-mcq-067",
    number: 67,
    refQuestionId: "nodejs-medium-089",
    topic: "Child Processes",
    question: "Which combination lets a spawned child process continue running after the parent Node.js process exits?",
    options: [
      "{ detached: true, stdio: 'ignore' } + child.unref()",
      "{ daemon: true } + child.keepAlive()",
      "{ background: true } + process.exit()",
      "{ fork: true } + child.disconnect()"
    ],
    correctIndex: 0,
    explanation: "`detached: true`, disconnected stdio (`'ignore'` or file descriptors), and `child.unref()` decouple the child from the parent's lifecycle."
  },
  {
    id: "nodejs-medium-mcq-068",
    number: 68,
    refQuestionId: "nodejs-medium-092",
    topic: "Child Processes",
    question: "Why should `execFileSync()` never be called inside an Express request handler?",
    options: [
      "It doesn't return `stdout`",
      "It only runs on Linux",
      "It blocks the single Node.js event loop thread for all users until the external binary finishes",
      "It disables CORS"
    ],
    correctIndex: 2,
    explanation: "Synchronous subprocess methods stall the entire event loop until the child terminates."
  },
  {
    id: "nodejs-medium-mcq-069",
    number: 69,
    refQuestionId: "nodejs-medium-095",
    topic: "Config, Logging & Diagnostics",
    question: "Why validate `process.env` with a schema (e.g., `zod`) at application startup?",
    options: [
      "To encrypt environment variables on disk",
      "To fail fast on boot if required secrets are missing or malformed, rather than failing hours later at runtime",
      "To convert `process.env` into JSON files",
      "To reload `.env` on every request"
    ],
    correctIndex: 1,
    explanation: "Fail-fast startup validation prevents broken deployments from passing boot and crashing only when specific endpoints are hit."
  },
  {
    id: "nodejs-medium-mcq-070",
    number: 70,
    refQuestionId: "nodejs-medium-096",
    topic: "Config, Logging & Diagnostics",
    question: "Why do production Node.js services prefer structured JSON loggers like `pino` over `console.log()`?",
    options: [
      "`console.log()` cannot print objects",
      "`pino` automatically fixes errors",
      "`console.log()` crashes if `NODE_ENV=production`",
      "JSON logs are easily indexed/queried by log systems and `pino` minimizes main-thread serialization/I/O overhead"
    ],
    correctIndex: 3,
    explanation: "Structured JSON logs integrate cleanly with log aggregators and avoid `console.log`'s synchronous TTY/file stalls."
  },
  {
    id: "nodejs-medium-mcq-071",
    number: 71,
    refQuestionId: "nodejs-medium-097",
    topic: "Config, Logging & Diagnostics",
    question: "Why should a Kubernetes `/healthz` (liveness) endpoint NOT query the database?",
    options: [
      "Databases do not support `SELECT 1`",
      "Liveness probes only support `POST`",
      "A transient DB hiccup would cause Kubernetes to kill and restart healthy app pods in a crash loop; check DBs in `/readyz` instead",
      "HTTP 503 restarts the database"
    ],
    correctIndex: 2,
    explanation: "Keep `/healthz` strictly for process/event-loop liveness and put dependency checks in `/readyz` so pods are merely unrouted, not killed."
  },
  {
    id: "nodejs-medium-mcq-072",
    number: 72,
    refQuestionId: "nodejs-medium-098",
    topic: "Config, Logging & Diagnostics",
    question: "What performance benefit does `keepAlive: true` on `http.Agent` (and Node 19+ `globalAgent`) provide?",
    options: [
      "It reuses open TCP/TLS sockets across multiple outbound requests, skipping repeated handshakes",
      "It caches HTTP responses in RAM",
      "It doubles `UV_THREADPOOL_SIZE`",
      "It disables TLS verification"
    ],
    correctIndex: 0,
    explanation: "Connection pooling via `keepAlive: true` avoids repeated TCP 3-way and TLS handshakes for consecutive requests."
  },
  {
    id: "nodejs-medium-mcq-073",
    number: 73,
    refQuestionId: "nodejs-medium-099",
    topic: "Config, Logging & Diagnostics",
    question: "What can happen if you call `await fetch(url)` many times, inspect `res.status`, and never read or cancel `res.body`?",
    options: [
      "Nothing, Node discards it synchronously",
      "It converts `res.status` to `500`",
      "`fetch()` throws `ERR_UNCONSUMED_BODY`",
      "Underlying `undici` connections/streams remain open, leaking memory and stalling the connection pool"
    ],
    correctIndex: 3,
    explanation: "Always consume (`res.text()`/`json()`/`arrayBuffer()`) or cancel (`await res.body?.cancel()`) unused `fetch()` response bodies."
  },
  {
    id: "nodejs-medium-mcq-074",
    number: 74,
    refQuestionId: "nodejs-medium-101",
    topic: "Config, Logging & Diagnostics",
    question: "After an `uncaughtException` fires in a Node.js server, why is restarting the process recommended over continuing?",
    options: [
      "V8 disables JIT compilation after an exception",
      "Unhandled exceptions can leave shared closures, locks, or in-flight state half-mutated and corrupted",
      "Node stops listening on all ports automatically",
      "Express deletes all routes"
    ],
    correctIndex: 1,
    explanation: "Continuing after an unknown exception risks serving corrupt state; log, drain/exit, and let a process supervisor restart cleanly."
  },
  {
    id: "nodejs-medium-mcq-075",
    number: 75,
    refQuestionId: "nodejs-medium-102",
    topic: "Config, Logging & Diagnostics",
    question: "Which function creates a unique, securely permissioned temporary directory inside `os.tmpdir()`?",
    options: [
      "fs.mkdtemp(path.join(os.tmpdir(), 'prefix-'))",
      "fs.mkdirSync('/tmp/fixed')",
      "os.createTempFile()",
      "fs.tempDir()"
    ],
    correctIndex: 0,
    explanation: "`fs.mkdtemp()` generates an unpredictable unique directory with `0700` permissions, preventing symlink/race attacks."
  },
  {
    id: "nodejs-medium-mcq-076",
    number: 76,
    refQuestionId: "nodejs-medium-105",
    topic: "Config, Logging & Diagnostics",
    question: "What does `util.deprecate(fn, msg, code)` do when the wrapped function is called 100 times?",
    options: [
      "Throws an error on the 1st call",
      "Logs 100 warnings to `stdout`",
      "Logs the `DeprecationWarning` once on the first invocation",
      "Deletes `fn` after the 1st call"
    ],
    correctIndex: 2,
    explanation: "`util.deprecate` emits the warning once per process (per message/code) so logs aren't flooded."
  },
  {
    id: "nodejs-medium-mcq-077",
    number: 77,
    refQuestionId: "nodejs-medium-012",
    topic: "EventEmitter & Events",
    question: "How does Web-standard `EventTarget` differ from Node's `EventEmitter` when dispatching an `'error'` event with no listeners?",
    options: [
      "`EventTarget` crashes the process just like `EventEmitter`",
      "`EventTarget` does NOT treat `'error'` specially or crash the process",
      "`EventTarget` converts it to a Promise rejection",
      "`EventTarget` only works for HTTP"
    ],
    correctIndex: 1,
    explanation: "`EventTarget` treats `'error'` like any other event name without throwing an uncaught exception."
  },
  {
    id: "nodejs-medium-mcq-078",
    number: 78,
    refQuestionId: "nodejs-medium-013",
    topic: "EventEmitter & Events",
    question: "Which method returns how many listeners are currently registered for `'data'` on an emitter?",
    options: [
      "emitter.listenersLength('data')",
      "emitter.size('data')",
      "emitter.count('data')",
      "emitter.listenerCount('data')"
    ],
    correctIndex: 3,
    explanation: "`emitter.listenerCount(eventName)` returns the integer count of listeners subscribed to that event."
  },
  {
    id: "nodejs-medium-mcq-079",
    number: 79,
    refQuestionId: "nodejs-medium-026",
    topic: "Streams & Pipelines",
    question: "What is a `PassThrough` stream primarily used for?",
    options: [
      "Inspecting, counting, or duplicating chunks in a pipeline without modifying the data",
      "Compressing binary payloads",
      "Bypassing error handlers",
      "Parsing CSV into JSON"
    ],
    correctIndex: 0,
    explanation: "`PassThrough` forwards input straight to output unchanged, making it ideal for metrics, spying, and teeing streams."
  },
  {
    id: "nodejs-medium-mcq-080",
    number: 80,
    refQuestionId: "nodejs-medium-028",
    topic: "Streams & Pipelines",
    question: "Which `node:stream/promises` function resolves when a stream finishes, closes, or rejects on error/premature close?",
    options: [
      "done()",
      "completed()",
      "finished()",
      "closed()"
    ],
    correctIndex: 2,
    explanation: "`finished(stream)` cleanly unifies `'end'`, `'finish'`, `'close'`, and `'error'` into a single Promise."
  },
  {
    id: "nodejs-medium-mcq-081",
    number: 81,
    refQuestionId: "nodejs-medium-029",
    topic: "Streams & Pipelines",
    question: "Which `node:zlib` stream compresses data using the Brotli algorithm?",
    options: [
      "zlib.brotliSync()",
      "zlib.createGzip()",
      "zlib.createDeflate()",
      "zlib.createBrotliCompress()"
    ],
    correctIndex: 3,
    explanation: "`zlib.createBrotliCompress()` returns a `Transform` stream for streaming Brotli compression."
  },
  {
    id: "nodejs-medium-mcq-082",
    number: 82,
    refQuestionId: "nodejs-medium-033",
    topic: "Streams & Pipelines",
    question: "How does `stream.destroy()` differ from `writable.end()`?",
    options: [
      "`destroy()` flushes buffered data gently; `end()` aborts immediately",
      "`end()` flushes buffered writes gracefully; `destroy()` aborts immediately and releases underlying resources",
      "`destroy()` only works on `Readable` streams",
      "They are aliases"
    ],
    correctIndex: 1,
    explanation: "`end()` signals normal completion and flushes pending writes; `destroy(err)` aborts immediately and tears down resources."
  },
  {
    id: "nodejs-medium-mcq-083",
    number: 83,
    refQuestionId: "nodejs-medium-034",
    topic: "Streams & Pipelines",
    question: "When piping two sequential `Readable` streams into one `Writable` destination, what option keeps the destination open after the first source ends?",
    options: [
      "{ keepOpen: true }",
      "{ autoClose: false }",
      "{ end: false }",
      "{ persistent: true }"
    ],
    correctIndex: 2,
    explanation: "`src1.pipe(dest, { end: false })` prevents `dest.end()` from being called when `src1` finishes."
  },
  {
    id: "nodejs-medium-mcq-084",
    number: 84,
    refQuestionId: "nodejs-medium-048",
    topic: "Promises & Async Patterns",
    question: "What does `util.callbackify(asyncFn)` do?",
    options: [
      "Wraps an `async` / Promise-returning function into a Node error-first `(err, res)` callback function",
      "Converts a callback function into a Promise function",
      "Runs a callback synchronously",
      "Cancels pending callbacks"
    ],
    correctIndex: 0,
    explanation: "`util.callbackify()` is the inverse of `util.promisify()`, adapting async functions to error-first callback APIs."
  },
  {
    id: "nodejs-medium-mcq-085",
    number: 85,
    refQuestionId: "nodejs-medium-049",
    topic: "Promises & Async Patterns",
    question: "How can one `AbortController` cancel both an `fs.readFile()` call and a `fetch()` call simultaneously?",
    options: [
      "Call `Promise.cancelAll()`",
      "Pass `ac.signal` to both calls and invoke `ac.abort()`",
      "Call `process.abort()`",
      "Each API requires a separate `AbortController`"
    ],
    correctIndex: 1,
    explanation: "A single `AbortSignal` can be shared across multiple abort-aware Node APIs and canceled with one `.abort()` call."
  },
  {
    id: "nodejs-medium-mcq-086",
    number: 86,
    refQuestionId: "nodejs-medium-062",
    topic: "HTTP Middleware & Express",
    question: "Which Express method automatically serializes objects/arrays with `Content-Type: application/json`, including primitives like `null` or `true`?",
    options: [
      "res.end()",
      "res.write()",
      "res.json()",
      "res.type()"
    ],
    correctIndex: 2,
    explanation: "`res.json()` handles JSON serialization and sets `Content-Type: application/json` for any JSON-serializable value."
  },
  {
    id: "nodejs-medium-mcq-087",
    number: 87,
    refQuestionId: "nodejs-medium-063",
    topic: "HTTP Middleware & Express",
    question: "Which response header must HTTP compression middleware include so proxies/CDNs do not serve gzipped bodies to clients requesting uncompressed responses?",
    options: [
      "Cache-Control: no-store",
      "Transfer-Encoding: gzip",
      "Accept: */*",
      "Vary: Accept-Encoding"
    ],
    correctIndex: 3,
    explanation: "`Vary: Accept-Encoding` tells intermediate caches to key cached variants on the client's `Accept-Encoding` header."
  },
  {
    id: "nodejs-medium-mcq-088",
    number: 88,
    refQuestionId: "nodejs-medium-065",
    topic: "HTTP Middleware & Express",
    question: "Why use a streaming multipart parser (`busboy` / `multer` disk or S3 storage) instead of buffering uploads in memory?",
    options: [
      "Concurrent large file uploads buffered in RAM quickly exhaust memory and crash the process",
      "Browser `FormData` cannot be read in memory",
      "Streaming parsers skip TLS encryption",
      "`express.json()` parses multipart files anyway"
    ],
    correctIndex: 0,
    explanation: "Streaming multipart parts directly to disk or object storage keeps server RAM bounded under concurrent uploads."
  },
  {
    id: "nodejs-medium-mcq-089",
    number: 89,
    refQuestionId: "nodejs-medium-066",
    topic: "HTTP Middleware & Express",
    question: "Which caching mechanism does `express.static()` enable by default to support `304 Not Modified` responses?",
    options: [
      "`ETag` and `Last-Modified` conditional headers",
      "Redis caching",
      "Service Workers",
      "LocalStorage headers"
    ],
    correctIndex: 0,
    explanation: "`express.static` generates `ETag` and `Last-Modified` headers so browsers can validate cached assets with `304 Not Modified`."
  },
  {
    id: "nodejs-medium-mcq-090",
    number: 90,
    refQuestionId: "nodejs-medium-075",
    topic: "Crypto & Security",
    question: "Why was `crypto.createCipher()` removed from Node.js?",
    options: [
      "It was slower than `createCipheriv()`",
      "OpenSSL dropped AES support",
      "It only supported AES-128",
      "It used weak MD5 key derivation without salt or random IV, reusing keys/IVs dangerously"
    ],
    correctIndex: 3,
    explanation: "`createCipher()` derived keys/IVs unsafely from a password without salt; always use `createCipheriv()` with a strong key and random IV."
  },
  {
    id: "nodejs-medium-mcq-091",
    number: 91,
    refQuestionId: "nodejs-medium-078",
    topic: "Crypto & Security",
    question: "Which `helmet`-managed header instructs browsers never to MIME-sniff responses away from the declared `Content-Type`?",
    options: [
      "X-Frame-Options: DENY",
      "Strict-Transport-Security",
      "X-Content-Type-Options: nosniff",
      "Referrer-Policy"
    ],
    correctIndex: 2,
    explanation: "`X-Content-Type-Options: nosniff` prevents browsers from interpreting uploaded text/JSON files as executable HTML/JS."
  },
  {
    id: "nodejs-medium-mcq-092",
    number: 92,
    refQuestionId: "nodejs-medium-080",
    topic: "Crypto & Security",
    question: "Which modern EdDSA curve can Node's `crypto.generateKeyPairSync()` and `crypto.sign()` use natively?",
    options: [
      "des-ede3",
      "ed25519",
      "rc4",
      "md4"
    ],
    correctIndex: 1,
    explanation: "`node:crypto` natively supports fast modern Ed25519 keys via `generateKeyPairSync('ed25519')` and `crypto.sign`/`verify`."
  },
  {
    id: "nodejs-medium-mcq-093",
    number: 93,
    refQuestionId: "nodejs-medium-085",
    topic: "Child Processes",
    question: "Which method sends an IPC message from a `fork()`ed child script back to its parent Node.js process?",
    options: [
      "parent.emit()",
      "ipc.post()",
      "stdout.write()",
      "process.send()"
    ],
    correctIndex: 3,
    explanation: "Inside a `fork()`ed Node process, `process.send(message)` sends structured messages over the IPC channel to the parent."
  },
  {
    id: "nodejs-medium-mcq-094",
    number: 94,
    refQuestionId: "nodejs-medium-090",
    topic: "Child Processes",
    question: "How can you automatically terminate a `spawn()`ed subprocess if it runs longer than 5 seconds?",
    options: [
      "Set `maxBuffer: 5000`",
      "Call `process.setTimeout(5000)`",
      "Pass `{ signal: AbortSignal.timeout(5000) }` in `spawn` options",
      "Pass `detached: true`"
    ],
    correctIndex: 2,
    explanation: "`spawn(cmd, args, { signal: AbortSignal.timeout(5000) })` sends the kill signal automatically after 5 seconds."
  },
  {
    id: "nodejs-medium-mcq-095",
    number: 95,
    refQuestionId: "nodejs-medium-091",
    topic: "Child Processes",
    question: "Why pass an explicit minimal `env` object to `spawn()` when invoking external tools?",
    options: [
      "By default the child inherits the parent's entire `process.env`, exposing API keys and DB secrets",
      "Otherwise `spawn()` has no `PATH`",
      "`env` makes the child run faster",
      "It converts `stdout` to JSON"
    ],
    correctIndex: 0,
    explanation: "Scoping `env` enforces least privilege so external binaries don't inherit sensitive server secrets."
  },
  {
    id: "nodejs-medium-mcq-096",
    number: 96,
    refQuestionId: "nodejs-medium-093",
    topic: "Child Processes",
    question: "What is the key difference between `child.kill('SIGTERM')` and `child.kill('SIGKILL')`?",
    options: [
      "`SIGKILL` allows cleanup handlers; `SIGTERM` does not",
      "Both are identical in Node.js",
      "`SIGTERM` only works on Windows",
      "`SIGTERM` allows the child to catch the signal and shut down gracefully; `SIGKILL` terminates immediately and cannot be caught"
    ],
    correctIndex: 3,
    explanation: "`SIGTERM` requests graceful shutdown, whereas `SIGKILL` forces immediate kernel termination."
  },
  {
    id: "nodejs-medium-mcq-097",
    number: 97,
    refQuestionId: "nodejs-medium-094",
    topic: "Child Processes",
    question: "Why does `fork('./worker.js')` beat `spawn('node', ['./worker.js'])` for launching another Node.js worker script?",
    options: [
      "`fork` runs in the same V8 heap",
      "`fork` automatically uses `process.execPath` and sets up a built-in IPC messaging channel",
      "`fork` shares `require.cache` with the parent",
      "`spawn` cannot run `.js` files"
    ],
    correctIndex: 1,
    explanation: "`fork()` launches a Node process with the same binary and establishes an automatic IPC channel for `send()`/`'message'`."
  },
  {
    id: "nodejs-medium-mcq-098",
    number: 98,
    refQuestionId: "nodejs-medium-100",
    topic: "Config, Logging & Diagnostics",
    question: "What is the purpose of propagating an `X-Request-Id` correlation header across Node.js microservices?",
    options: [
      "To tie together all distributed log entries belonging to a single end-user request",
      "To authenticate JWT tokens",
      "To compress HTTP headers",
      "To bypass CORS preflights"
    ],
    correctIndex: 0,
    explanation: "Correlation IDs link logs and traces across services for end-to-end debugging of a single request."
  },
  {
    id: "nodejs-medium-mcq-099",
    number: 99,
    refQuestionId: "nodejs-medium-103",
    topic: "Config, Logging & Diagnostics",
    question: "What happens when `new URL(req.url)` is called inside an HTTP handler where `req.url` is `'/users?page=1'`?",
    options: [
      "It returns `{ pathname: '/users', search: '?page=1' }`",
      "It defaults host to `localhost` automatically",
      "It throws `TypeError [ERR_INVALID_URL]` because a base URL is missing",
      "It returns `null`"
    ],
    correctIndex: 2,
    explanation: "Relative URLs throw `ERR_INVALID_URL` unless you pass a base URL as the second argument: `new URL(req.url, 'http://localhost')`."
  },
  {
    id: "nodejs-medium-mcq-100",
    number: 100,
    refQuestionId: "nodejs-medium-014",
    topic: "EventEmitter & Events",
    question: "Why should a class extending `EventEmitter` avoid calling `this.emit('init')` synchronously inside its `constructor()`?",
    options: [
      "`this.emit` throws `ReferenceError` in constructors",
      "Callers cannot attach `.on('init', ...)` until after `new MyClass()` finishes constructing, so the event is missed",
      "`super()` runs asynchronously",
      "Listeners only work on static methods"
    ],
    correctIndex: 1,
    explanation: "No external listener can subscribe before the constructor returns; defer emission or emit from an explicit `.start()` method."
  }
];
