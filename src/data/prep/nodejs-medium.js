export const QUESTIONS = [
  {
    id: "nodejs-medium-001",
    number: 1,
    topic: "EventEmitter & Events",
    question: "How does Node.js's `EventEmitter` work, and are emitted events processed synchronously or asynchronously?",
    answer: "`EventEmitter` (from `node:events`) implements the observer pattern: listeners register with `.on(event, fn)` and `.emit(event, ...args)` invokes every registered listener for that event **synchronously** in the exact order they were registered. Asynchronous behavior only happens if a listener itself schedules async work like `setImmediate()` or `Promise.then()`.",
    code: `import { EventEmitter } from "node:events";

const bus = new EventEmitter();
bus.on("order", (id) => console.log("1:", id));
bus.on("order", (id) => console.log("2:", id));

bus.emit("order", 42);
console.log("3: after emit");
// Logs: 1: 42, 2: 42, 3: after emit`,
    language: "javascript",
    keyTakeaway: "`emitter.emit()` calls all registered listeners synchronously in registration order."
  },
  {
    id: "nodejs-medium-002",
    number: 2,
    topic: "EventEmitter & Events",
    question: "What is the difference between `emitter.on()` and `emitter.once()`?",
    answer: "`emitter.on(event, fn)` keeps `fn` registered across every emission until explicitly removed. `emitter.once(event, fn)` wraps `fn` so it is automatically removed immediately before `fn` runs on the very first matching emission, guaranteeing it executes at most once.",
    code: `emitter.once("ready", () => {
  console.log("Initialized once");
});
emitter.emit("ready"); // Runs
emitter.emit("ready"); // Ignored`,
    language: "javascript",
    keyTakeaway: "`once()` auto-unsubscribes its listener right before invoking it on the first event."
  },
  {
    id: "nodejs-medium-003",
    number: 3,
    topic: "EventEmitter & Events",
    question: "What happens if an `EventEmitter` emits an `'error'` event with no `'error'` listener attached?",
    answer: "The `'error'` event is treated specially by `EventEmitter`. If `.emit('error', err)` is called and zero listeners are registered for `'error'`, Node.js throws the error as an uncaught exception, prints a stack trace, and crashes the process (unless caught by `process.on('uncaughtException')`). Always attach an `'error'` listener to streams, servers, and custom emitters.",
    code: `import { EventEmitter } from "node:events";

const emitter = new EventEmitter();
emitter.on("error", (err) => {
  console.error("Handled safely:", err.message);
});
emitter.emit("error", new Error("Connection dropped"));`,
    language: "javascript",
    keyTakeaway: "An unhandled `'error'` event on an `EventEmitter` crashes the Node.js process."
  },
  {
    id: "nodejs-medium-004",
    number: 4,
    topic: "EventEmitter & Events",
    question: "What causes `MaxListenersExceededWarning`, and how should you fix it?",
    answer: "By default, `EventEmitter` warns when more than 10 listeners are attached to the same event on a single emitter instance, because that usually indicates a listener memory leak (such as attaching a listener inside a per-request handler without removing it). Fix the leak by cleaning up listeners with `.off()`/`.removeListener()`, or if >10 listeners is truly intentional, call `emitter.setMaxListeners(n)`.",
    code: `function onRequest(socket, req) {
  const onAbort = () => cleanup();
  req.once("close", onAbort);
}
// Intentional >10 listeners on shared config bus:
configBus.setMaxListeners(25);`,
    language: "javascript",
    keyTakeaway: "Investigate `MaxListenersExceededWarning` as a likely memory leak before increasing `setMaxListeners()`."
  },
  {
    id: "nodejs-medium-005",
    number: 5,
    topic: "EventEmitter & Events",
    question: "How do `emitter.off()` / `removeListener()` fail if you pass an inline anonymous arrow function?",
    answer: "`removeListener(event, fn)` (aliased as `off()`) matches listeners by strict function reference identity. Passing a newly created inline arrow function `emitter.off('data', (x) => ...)` never matches the original callback. Store the listener function in a named reference or use `AbortSignal` support in `events.addAbortListener` / `on(emitter, event, { signal })`.",
    code: `const onTick = (n) => console.log(n);
emitter.on("tick", onTick);
// Later:
emitter.off("tick", onTick);`,
    language: "javascript",
    keyTakeaway: "Keep a reference to the exact listener function so `.off()` can unsubscribe it later."
  },
  {
    id: "nodejs-medium-006",
    number: 6,
    topic: "EventEmitter & Events",
    question: "How do `prependListener()` and `prependOnceListener()` affect execution order?",
    answer: "`on()` and `once()` append listeners to the end of the listener array. `prependListener()` and `prependOnceListener()` insert the listener at index `0` so it executes before all previously registered listeners for that event.",
    keyTakeaway: "Use `prependListener()` when a hook must run ahead of existing listeners."
  },
  {
    id: "nodejs-medium-007",
    number: 7,
    topic: "EventEmitter & Events",
    question: "How can you `await` a single `EventEmitter` event as a Promise using `events.once()`?",
    answer: "`once(emitter, eventName, { signal })` from `node:events` returns a Promise that resolves with an array of the emitted arguments on the next event, automatically rejects if an `'error'` event fires before that event, and supports cancellation via an `AbortSignal`.",
    code: `import { EventEmitter, once } from "node:events";

const server = new EventEmitter();
setTimeout(() => server.emit("ready", 3000), 50);

const [port] = await once(server, "ready", {
  signal: AbortSignal.timeout(1000)
});
console.log("Started on", port);`,
    language: "javascript",
    keyTakeaway: "`events.once()` converts a single event emission into a clean `Promise` with built-in `'error'` and `AbortSignal` handling."
  },
  {
    id: "nodejs-medium-008",
    number: 8,
    topic: "EventEmitter & Events",
    question: "How does `events.on()` turn an `EventEmitter` into an async iterator?",
    answer: "`on(emitter, eventName, { signal })` from `node:events` returns an `AsyncIterator` that yields arrays of emitted arguments across multiple events, letting you process an event stream with `for await...of` and clean up automatically when breaking out of the loop or aborting the signal.",
    code: `import { EventEmitter, on } from "node:events";

const ac = new AbortController();
const bus = new EventEmitter();

(async () => {
  for await (const [msg] of on(bus, "message", { signal: ac.signal })) {
    console.log("Received:", msg);
    if (msg === "stop") ac.abort();
  }
})().catch((err) => {
  if (err.name !== "AbortError") throw err;
});`,
    language: "javascript",
    keyTakeaway: "`events.on()` lets you consume recurring `EventEmitter` events with `for await...of` and `AbortController`."
  },
  {
    id: "nodejs-medium-009",
    number: 9,
    topic: "EventEmitter & Events",
    question: "What does `this` refer to inside an `EventEmitter` listener?",
    answer: "When a listener is defined as a regular `function`, `EventEmitter` binds `this` to the `EventEmitter` instance that emitted the event. When defined as an arrow function `() => {}`, `this` is lexically inherited from the surrounding scope instead.",
    code: `emitter.on("ping", function () {
  console.log(this === emitter); // true
});
emitter.on("ping", () => {
  console.log(this === emitter); // false (lexical 'this')
});`,
    language: "javascript",
    keyTakeaway: "Use a `function` expression if you need `this` bound to the emitter; arrow functions keep lexical `this`."
  },
  {
    id: "nodejs-medium-010",
    number: 10,
    topic: "EventEmitter & Events",
    question: "What problem does `{ captureRejections: true }` solve on `EventEmitter`?",
    answer: "Normally, if an `async` listener throws or returns a rejected `Promise`, `EventEmitter.emit()` ignores the returned Promise, triggering an `unhandledRejection`. Passing `{ captureRejections: true }` to `new EventEmitter({ captureRejections: true })` intercepts rejected Promises from listeners and routes them to the emitter's `'error'` event (or `[Symbol.for('nodejs.rejection')]`).",
    code: `import { EventEmitter } from "node:events";

const emitter = new EventEmitter({ captureRejections: true });
emitter.on("save", async () => {
  throw new Error("DB failure");
});
emitter.on("error", (err) => console.error("Captured:", err.message));

emitter.emit("save");`,
    language: "javascript",
    keyTakeaway: "`captureRejections: true` routes async listener rejections cleanly into the emitter's `'error'` handler."
  },
  {
    id: "nodejs-medium-011",
    number: 11,
    topic: "EventEmitter & Events",
    question: "What is `events.errorMonitor`, and why is it useful for logging?",
    answer: "Attaching a listener to `emitter.on(events.errorMonitor, fn)` lets you observe/log `'error'` events without swallowing them—meaning if no actual `'error'` listener is registered, Node still crashes as expected, preserving fail-fast semantics.",
    code: `import { EventEmitter, errorMonitor } from "node:events";

const ee = new EventEmitter();
ee.on(errorMonitor, (err) => metrics.increment("errors", err.code));`,
    language: "javascript",
    keyTakeaway: "`errorMonitor` lets observability hooks inspect `'error'` events without marking them as handled."
  },
  {
    id: "nodejs-medium-012",
    number: 12,
    topic: "EventEmitter & Events",
    question: "How do `EventTarget` / `CustomEvent` in Node.js compare to `EventEmitter`?",
    answer: "Node.js includes the Web-standard `EventTarget` and `Event`/`CustomEvent` globals (used by `AbortSignal`). Unlike `EventEmitter`, `EventTarget` accepts `{ once: true }` and `{ signal }`, wraps payloads in an `Event` object, does not give `'error'` events special crash semantics, and works identically in browsers.",
    keyTakeaway: "Use `EventTarget` for browser-portable Web APIs and `EventEmitter` for idiomatic Node streams and servers."
  },
  {
    id: "nodejs-medium-013",
    number: 13,
    topic: "EventEmitter & Events",
    question: "How do `emitter.listenerCount()` and `emitter.eventNames()` help detect listener leaks?",
    answer: "`emitter.listenerCount(eventName)` returns the number of listeners registered for a specific event, and `emitter.eventNames()` returns an array of all active event keys (strings and Symbols). Checking these in tests or health checks helps verify listeners are properly removed after requests finish.",
    keyTakeaway: "Assert `emitter.listenerCount()` stays bounded in tests to catch forgotten event subscriptions."
  },
  {
    id: "nodejs-medium-014",
    number: 14,
    topic: "EventEmitter & Events",
    question: "How should you design a custom service class that extends `EventEmitter`?",
    answer: "Extend `EventEmitter`, call `super()` in the constructor, avoid emitting events synchronously inside the constructor (since callers haven't attached listeners yet—or defer with `queueMicrotask`/`process.nextTick`), and document emitted event names and payloads.",
    code: `import { EventEmitter } from "node:events";

class JobQueue extends EventEmitter {
  enqueue(job) {
    this.emit("queued", job);
  }
}`,
    language: "javascript",
    keyTakeaway: "Extend `EventEmitter` and never emit events synchronously inside a constructor before callers can subscribe."
  },
  {
    id: "nodejs-medium-015",
    number: 15,
    topic: "EventEmitter & Events",
    question: "Why does `emitter.removeAllListeners()` without arguments risk breaking internal library behavior?",
    answer: "Calling `removeAllListeners()` with no event name wipes out **all** listeners, including internal `'error'`, `'close'`, or framework-attached listeners (like stream `pipe` handlers). Always specify the exact event name or remove only your own listener reference with `.off()`.",
    keyTakeaway: "Prefer `.off(event, specificFn)` over `removeAllListeners()` so you don't strip internal listeners."
  },
  {
    id: "nodejs-medium-016",
    number: 16,
    topic: "Streams & Pipelines",
    question: "What are the four fundamental types of streams in Node.js?",
    answer: "1. `Readable` — sources you read data from (e.g., `fs.createReadStream`, HTTP `req`). 2. `Writable` — destinations you write data to (e.g., `fs.createWriteStream`, HTTP `res`). 3. `Duplex` — independent readable and writable channels in one object (e.g., `net.Socket`). 4. `Transform` — a `Duplex` stream whose output is computed from its input (e.g., `zlib.createGzip`).",
    keyTakeaway: "Node streams are `Readable`, `Writable`, `Duplex` (two independent sides), and `Transform` (input transformed to output)."
  },
  {
    id: "nodejs-medium-017",
    number: 17,
    topic: "Streams & Pipelines",
    question: "Why should you stream a 2 GB file instead of calling `fs.readFile()`?",
    answer: "`fs.readFile()` buffers the entire 2 GB file into RAM before returning it, risking out-of-memory (OOM) crashes under concurrent requests. Streams read and process small chunks (typically 64 KiB) in constant memory and begin sending bytes to the client immediately, improving both memory footprint and Time to First Byte.",
    code: `import fs from "node:fs";
import http from "node:http";
import { pipeline } from "node:stream/promises";

http.createServer(async (req, res) => {
  await pipeline(fs.createReadStream("archive.tar.gz"), res);
});`,
    language: "javascript",
    keyTakeaway: "Streams keep memory usage constant regardless of file size and start delivering data immediately."
  },
  {
    id: "nodejs-medium-018",
    number: 18,
    topic: "Streams & Pipelines",
    question: "What is the difference between a `Readable` stream's flowing mode and paused mode?",
    answer: "In **paused mode** (the default), you explicitly pull chunks using `stream.read()`. In **flowing mode**, chunks are pushed as fast as the underlying resource provides them—triggered by attaching a `'data'` listener, calling `stream.resume()`, or calling `stream.pipe()`.",
    keyTakeaway: "Paused mode pulls chunks via `.read()`; flowing mode pushes chunks automatically via `'data'` or `.pipe()`."
  },
  {
    id: "nodejs-medium-019",
    number: 19,
    topic: "Streams & Pipelines",
    question: "How does `for await (const chunk of readable)` work on a `Readable` stream?",
    answer: "Node `Readable` streams implement `[Symbol.asyncIterator]`, allowing `for await...of` to consume chunks sequentially with built-in backpressure and automatic stream destruction if an error is thrown or you `break` out of the loop early.",
    code: `import fs from "node:fs";

let totalBytes = 0;
for await (const chunk of fs.createReadStream("large.log")) {
  totalBytes += chunk.length;
}
console.log("Bytes:", totalBytes);`,
    language: "javascript",
    keyTakeaway: "`for await...of` provides clean async consumption of `Readable` streams with automatic cleanup on `break` or error."
  },
  {
    id: "nodejs-medium-020",
    number: 20,
    topic: "Streams & Pipelines",
    question: "What does `objectMode: true` change in a Node.js stream?",
    answer: "Normally streams only accept `Buffer`, `Uint8Array`, or `string` chunks and measure `highWaterMark` in bytes (default 16 KiB). Setting `objectMode: true` lets the stream push and receive arbitrary JavaScript objects (e.g., parsed JSON records or DB rows), and `highWaterMark` counts number of objects (default 16) instead of bytes.",
    code: `import { Transform } from "node:stream";

const jsonParser = new Transform({
  readableObjectMode: true,
  transform(chunk, _enc, cb) {
    cb(null, JSON.parse(chunk.toString()));
  }
});`,
    language: "javascript",
    keyTakeaway: "`objectMode: true` switches stream chunks from raw bytes/strings to JavaScript objects."
  },
  {
    id: "nodejs-medium-021",
    number: 21,
    topic: "Streams & Pipelines",
    question: "What does the boolean return value of `writable.write(chunk)` mean, and how does `'drain'` work?",
    answer: "`writable.write()` returns `true` if the internal buffer is below `highWaterMark` and it is safe to keep writing, or `false` when the internal buffer is full (backpressure signal). When it returns `false`, producers should pause writing and wait for the `'drain'` event before resuming.",
    code: `function writeLines(stream, lines) {
  let i = 0;
  function write() {
    let ok = true;
    while (i < lines.length && ok) {
      ok = stream.write(lines[i++] + "\\n");
    }
    if (i < lines.length) stream.once("drain", write);
  }
  write();
}`,
    language: "javascript",
    keyTakeaway: "When `writable.write()` returns `false`, pause pushing and wait for the `'drain'` event."
  },
  {
    id: "nodejs-medium-022",
    number: 22,
    topic: "Streams & Pipelines",
    question: "What is the difference between `'end'`, `'finish'`, and `'close'` events on streams?",
    answer: "`'end'` fires on a `Readable` stream when there is no more data to read. `'finish'` fires on a `Writable` stream after `stream.end()` is called and all buffered writes have flushed to the underlying system. `'close'` fires on either stream when the underlying resource (e.g., file descriptor or socket) has been closed.",
    keyTakeaway: "`'end'` = Readable exhausted; `'finish'` = Writable flushed; `'close'` = underlying resource closed."
  },
  {
    id: "nodejs-medium-023",
    number: 23,
    topic: "Streams & Pipelines",
    question: "Why is `stream.pipeline()` strongly preferred over `readable.pipe(writable)` in production?",
    answer: "`a.pipe(b).pipe(c)` does **not** forward errors from `a` or `b` to `c`, and if the destination closes early (like an aborted HTTP response), upstream streams are not automatically destroyed—causing file descriptor and memory leaks. `stream.pipeline()` automatically propagates errors, destroys all streams in the chain on failure/abort, and works natively with `async/await` via `node:stream/promises`.",
    code: `import fs from "node:fs";
import zlib from "node:zlib";
import { pipeline } from "node:stream/promises";

await pipeline(
  fs.createReadStream("app.log"),
  zlib.createGzip(),
  fs.createWriteStream("app.log.gz")
);`,
    language: "javascript",
    keyTakeaway: "Always use `stream.pipeline()` instead of `.pipe()` to prevent leaked file descriptors and unhandled stream errors."
  },
  {
    id: "nodejs-medium-024",
    number: 24,
    topic: "Streams & Pipelines",
    question: "How do you implement a custom `Transform` stream, and what is `_flush()` for?",
    answer: "Subclass `Transform` (or pass `{ transform, flush }` to `new Transform()`) and implement `_transform(chunk, encoding, callback)`, calling `this.push(output)` and `callback()`. Implement `_flush(callback)` to emit any remaining buffered/summary data right before the stream signals `'end'`.",
    code: `import { Transform } from "node:stream";

class UpperCaseTransform extends Transform {
  _transform(chunk, _enc, cb) {
    cb(null, chunk.toString().toUpperCase());
  }
}`,
    language: "javascript",
    keyTakeaway: "`_transform` processes each incoming chunk, while `_flush` emits trailing data once input ends."
  },
  {
    id: "nodejs-medium-025",
    number: 25,
    topic: "Streams & Pipelines",
    question: "How do you create a custom `Readable` stream by implementing `_read()`?",
    answer: "Subclass `Readable` (or use `new Readable({ read(size) {...} })`) and call `this.push(chunk)` inside `_read()`. Push `null` when the data source is exhausted to signal EOF (`'end'`). `_read()` is called by Node only when the consumer is ready for more data.",
    code: `import { Readable } from "node:stream";

let n = 1;
const counterStream = new Readable({
  objectMode: true,
  read() {
    this.push(n <= 3 ? n++ : null);
  }
});`,
    language: "javascript",
    keyTakeaway: "In `_read()`, push chunks with `this.push(data)` and signal completion with `this.push(null)`."
  },
  {
    id: "nodejs-medium-026",
    number: 26,
    topic: "Streams & Pipelines",
    question: "What is a `PassThrough` stream used for?",
    answer: "`PassThrough` is a trivial `Transform` stream that forwards input bytes untouched to output. It is useful for inspecting/logging byte counts mid-pipeline, duplicating a stream into two destinations, or acting as a mock stream in unit tests.",
    code: `import { PassThrough } from "node:stream";

let bytes = 0;
const spy = new PassThrough();
spy.on("data", (chunk) => { bytes += chunk.length; });`,
    language: "javascript",
    keyTakeaway: "`PassThrough` lets you tap, count, or tee a stream pipeline without altering the payload."
  },
  {
    id: "nodejs-medium-027",
    number: 27,
    topic: "Streams & Pipelines",
    question: "How do you convert an array or async generator into a `Readable` stream?",
    answer: "Use `Readable.from(iterable, options)`. It accepts arrays, strings, or async generator functions (`async function* () { yield ... }`), handles backpressure automatically by only advancing the generator as downstream consumes chunks, and defaults to `objectMode: true`.",
    code: `import { Readable } from "node:stream";

async function* fetchPages() {
  for (let p = 1; p <= 3; p++) yield JSON.stringify({ page: p }) + "\\n";
}

const stream = Readable.from(fetchPages());`,
    language: "javascript",
    keyTakeaway: "`Readable.from()` wraps sync/async iterables into backpressure-aware Node streams."
  },
  {
    id: "nodejs-medium-028",
    number: 28,
    topic: "Streams & Pipelines",
    question: "What does `stream.finished()` (or `node:stream/promises` `finished()`) do?",
    answer: "`finished(stream)` reliably notifies you when a stream is no longer readable, writable, or has experienced an error or premature close—saving you from manually wiring `'end'`, `'finish'`, `'error'`, and `'close'` listeners.",
    code: `import { finished } from "node:stream/promises";

await finished(writeStream);
console.log("Stream fully closed or finished");`,
    language: "javascript",
    keyTakeaway: "`stream.finished()` provides a single callback/Promise for stream completion, error, or premature close."
  },
  {
    id: "nodejs-medium-029",
    number: 29,
    topic: "Streams & Pipelines",
    question: "How do you compress or decompress files on the fly with `node:zlib`?",
    answer: "`node:zlib` provides `Transform` streams such as `zlib.createGzip()`, `zlib.createGunzip()`, `zlib.createBrotliCompress()`, and `zlib.createDeflate()`. Compose them inside `pipeline()` between a read stream and write/HTTP response stream for streaming compression.",
    code: `import fs from "node:fs";
import zlib from "node:zlib";
import { pipeline } from "node:stream/promises";

await pipeline(
  fs.createReadStream("bundle.js"),
  zlib.createBrotliCompress(),
  fs.createWriteStream("bundle.js.br")
);`,
    language: "javascript",
    keyTakeaway: "`node:zlib` exposes streaming `Transform` compressors (`gzip`, `brotli`) that plug straight into `pipeline()`."
  },
  {
    id: "nodejs-medium-030",
    number: 30,
    topic: "Streams & Pipelines",
    question: "How do Web Streams (`ReadableStream`) interop with Node.js streams?",
    answer: "Node 18+ supports Web Streams (`ReadableStream`, `WritableStream`, `TransformStream`, e.g., on `fetch` `response.body`) alongside Node streams. Convert between them using `Readable.fromWeb(webStream)` and `Readable.toWeb(nodeStream)` (and similarly `Writable.fromWeb`/`toWeb` or `Duplex.fromWeb`).",
    code: `import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import fs from "node:fs";

const res = await fetch("https://example.com/data.csv");
await pipeline(Readable.fromWeb(res.body), fs.createWriteStream("data.csv"));`,
    language: "javascript",
    keyTakeaway: "Use `Readable.fromWeb()` / `toWeb()` to bridge `fetch()` Web Streams with Node `pipeline()` and `fs` streams."
  },
  {
    id: "nodejs-medium-031",
    number: 31,
    topic: "Streams & Pipelines",
    question: "What happens if you call `writable.end()` and then try to call `writable.write()`?",
    answer: "Calling `writable.write()` after `writable.end()` triggers an `ERR_STREAM_WRITE_AFTER_END` error (emitted on the stream and passed to the callback). To send a final chunk and close simultaneously, pass the chunk directly to `writable.end(finalChunk)`.",
    keyTakeaway: "Never call `write()` after `end()`; pass any final payload directly into `end(chunk)`."
  },
  {
    id: "nodejs-medium-032",
    number: 32,
    topic: "Streams & Pipelines",
    question: "How can you read a huge text file line-by-line without loading it into memory?",
    answer: "Pair `fs.createReadStream()` with `node:readline`'s `createInterface({ input, crlfDelay: Infinity })` and iterate over it with `for await (const line of rl)`. Setting `crlfDelay: Infinity` ensures `\\r\\n` across chunk boundaries is treated as one newline.",
    code: `import fs from "node:fs";
import readline from "node:readline";

const rl = readline.createInterface({
  input: fs.createReadStream("access.log"),
  crlfDelay: Infinity
});
for await (const line of rl) {
  if (line.includes(" 500 ")) console.log(line);
}`,
    language: "javascript",
    keyTakeaway: "Combine `fs.createReadStream` with `readline.createInterface` and `for await` for constant-memory line processing."
  },
  {
    id: "nodejs-medium-033",
    number: 33,
    topic: "Streams & Pipelines",
    question: "How do `readable.destroy()` and `writable.end()` differ?",
    answer: "`writable.end()` is a graceful completion that flushes pending buffered writes and emits `'finish'`. `stream.destroy(err)` is an immediate teardown that discards buffered data, releases underlying resources, emits `'error'` (if `err` is passed), and emits `'close'`.",
    keyTakeaway: "`end()` flushes gracefully; `destroy()` aborts immediately and tears down resources."
  },
  {
    id: "nodejs-medium-034",
    number: 34,
    topic: "Streams & Pipelines",
    question: "What does `{ end: false }` do in `readable.pipe(writable, { end: false })`?",
    answer: "By default, `pipe()` calls `writable.end()` as soon as `readable` emits `'end'`. Passing `{ end: false }` keeps `writable` open after `readable` finishes—useful when piping multiple sequential read streams into a single output file or HTTP response.",
    keyTakeaway: "Pass `{ end: false }` when merging multiple streams sequentially into one destination stream."
  },
  {
    id: "nodejs-medium-035",
    number: 35,
    topic: "Promises & Async Patterns",
    question: "How do you customize `util.promisify()` for a callback function that passes multiple result arguments?",
    answer: "Standard `util.promisify` resolves with only the first non-error argument (`cb(null, a, b)` resolves with `a`). By attaching `[util.promisify.custom]` to the function, you can return a custom Promise resolving with an object `{ a, b }` (used by built-ins like `child_process.exec` returning `{ stdout, stderr }`).",
    code: `import util from "node:util";

function legacyDiv(a, b, cb) {
  cb(null, Math.floor(a / b), a % b);
}
legacyDiv[util.promisify.custom] = (a, b) =>
  Promise.resolve({ quotient: Math.floor(a / b), remainder: a % b });

const divAsync = util.promisify(legacyDiv);`,
    language: "javascript",
    keyTakeaway: "Attach `[util.promisify.custom]` when a callback API returns multiple values or non-standard signatures."
  },
  {
    id: "nodejs-medium-036",
    number: 36,
    topic: "Promises & Async Patterns",
    question: "When should you choose `Promise.allSettled()` over `Promise.all()` in Node.js services?",
    answer: "`Promise.all()` fails fast—if one Promise rejects, the entire `Promise.all()` rejects immediately while the others keep running unawaited. `Promise.allSettled()` waits for all Promises to finish and returns `{ status: 'fulfilled', value }` or `{ status: 'rejected', reason }` for each, ideal for batch notifications, fan-out webhooks, or partial cache warmups.",
    code: `const results = await Promise.allSettled(
  userIds.map((id) => sendEmail(id))
);
const failed = results.filter((r) => r.status === "rejected");`,
    language: "javascript",
    keyTakeaway: "Use `Promise.allSettled()` for independent batch tasks where one failure should not discard other results."
  },
  {
    id: "nodejs-medium-037",
    number: 37,
    topic: "Promises & Async Patterns",
    question: "Why is `await` inside `Array.prototype.forEach()` a bug in Node.js?",
    answer: "`Array.prototype.forEach` is synchronous and ignores any Promise returned by its callback; it launches all async callbacks without awaiting them and returns `undefined` immediately. Use `for...of` for sequential async execution or `Promise.all(items.map(...))` for concurrent execution.",
    code: `// Bug: returns before writes finish!
// files.forEach(async (f) => await fs.unlink(f));

// Concurrent:
await Promise.all(files.map((f) => fs.unlink(f)));`,
    language: "javascript",
    keyTakeaway: "Never use `async` callbacks inside `.forEach()`; use `for...of` (sequential) or `Promise.all(arr.map(...))` (parallel)."
  },
  {
    id: "nodejs-medium-038",
    number: 38,
    topic: "Promises & Async Patterns",
    question: "How do you limit concurrency when processing thousands of async tasks in Node.js?",
    answer: "Running `Promise.all()` on 10,000 items simultaneously can exhaust DB connections, file descriptors (`EMFILE`), or rate limits. Instead, use a bounded worker pool (e.g., `p-limit` or N concurrent worker loops pulling from a shared queue/index) to cap in-flight Promises to a fixed concurrency like `10`.",
    code: `async function mapWithConcurrency(items, limit, fn) {
  const results = new Array(items.length);
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const cur = idx++;
      results[cur] = await fn(items[cur], cur);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}`,
    language: "javascript",
    keyTakeaway: "Bound Promise concurrency with a worker pool to avoid exhausting sockets, DB pools, or file descriptors."
  },
  {
    id: "nodejs-medium-039",
    number: 39,
    topic: "Promises & Async Patterns",
    question: "How do `timers/promises` work in Node.js?",
    answer: "`node:timers/promises` provides Promise-based `setTimeout(delay, value, { signal })`, `setImmediate()`, and `setInterval()` (an async iterator). Unlike wrapping `setTimeout` manually, `timers/promises` supports `AbortSignal` cancellation cleanly.",
    code: `import { setTimeout as delay } from "node:timers/promises";

const ac = new AbortController();
await delay(200, "done", { signal: ac.signal });`,
    language: "javascript",
    keyTakeaway: "Use `node:timers/promises` for cancellable `await delay(ms)` without boilerplate Promise wrappers."
  },
  {
    id: "nodejs-medium-040",
    number: 40,
    topic: "Promises & Async Patterns",
    question: "What happens in modern Node.js (15+) when a Promise rejects with no `.catch()` handler?",
    answer: "Starting in Node.js 15, the default `--unhandled-rejections` mode changed from warning to `throw`: an unhandled Promise rejection raises an uncaught exception and **terminates the process** with a non-zero exit code. Always handle rejections or attach `process.on('unhandledRejection')` only for logging/cleanup before exiting.",
    keyTakeaway: "Unhandled Promise rejections crash Node.js 15+ by default, preventing silent failure and corrupted state."
  },
  {
    id: "nodejs-medium-041",
    number: 41,
    topic: "Promises & Async Patterns",
    question: "What is the difference between `process.on('uncaughtException')` and `process.on('unhandledRejection')`?",
    answer: "`uncaughtException` fires when a synchronous throw (or unhandled `EventEmitter` `'error'`) escapes to the event loop; `unhandledRejection` fires when a Promise rejects without a rejection handler attached within the current turn of the event loop. Neither allows safely continuing normal serving indefinitely—log, clean up, and exit so a supervisor restarts a healthy process.",
    keyTakeaway: "Use global exception/rejection listeners only for emergency logging and graceful shutdown, not to keep running in an unknown state."
  },
  {
    id: "nodejs-medium-042",
    number: 42,
    topic: "Promises & Async Patterns",
    question: "What is `process.on('uncaughtExceptionMonitor')`?",
    answer: "Similar to `events.errorMonitor`, `uncaughtExceptionMonitor` fires when an `uncaughtException` occurs, allowing monitoring tools to record telemetry before Node's default crash-and-exit behavior runs—without changing exit behavior or swallowing the exception.",
    keyTakeaway: "Use `uncaughtExceptionMonitor` to observe fatal crashes without overriding Node's default termination."
  },
  {
    id: "nodejs-medium-043",
    number: 43,
    topic: "Promises & Async Patterns",
    question: "Why can't JavaScript constructors be `async`, and what is the idiomatic Node.js pattern for async initialization?",
    answer: "A constructor must synchronously return the new class instance (`this`), whereas an `async` function always returns a `Promise`. Instead, keep the constructor lightweight and expose a `static async create(...)` factory method that performs async setup (like connecting to a DB or loading config) before returning the ready instance.",
    code: `class DatabaseClient {
  #conn;
  constructor(conn) { this.#conn = conn; }
  static async create(url) {
    const conn = await connect(url);
    return new DatabaseClient(conn);
  }
}`,
    language: "javascript",
    keyTakeaway: "Use a `static async create()` factory method instead of attempting async work inside a constructor."
  },
  {
    id: "nodejs-medium-044",
    number: 44,
    topic: "Promises & Async Patterns",
    question: "Why is `return await expr` inside a `try/catch` block important, unlike outside `try/catch`?",
    answer: "Outside `try/catch`, `return promise` and `return await promise` behave nearly identically (though `return await` adds one microtask tick in older specs, modern V8 optimizes it and gives better async stack traces). **Inside** `try/catch`, omitting `await` (`return promise`) returns the pending Promise directly, so a rejection skips the `catch` block completely!",
    code: `async function safeFetch(url) {
  try {
    return await fetch(url); // 'await' ensures rejections hit 'catch'
  } catch (err) {
    console.error("Caught:", err);
    return null;
  }
}`,
    language: "javascript",
    keyTakeaway: "Always use `return await` inside `try/catch` so rejected Promises are caught locally."
  },
  {
    id: "nodejs-medium-045",
    number: 45,
    topic: "Promises & Async Patterns",
    question: "What does `util.types` provide that `typeof` or `instanceof` can get wrong?",
    answer: "`util.types` checks internal V8 type tags directly—working reliably across V8 realms/`vm` contexts where `instanceof` fails (because `Date` or `Uint8Array` from another realm has a different constructor). Examples include `util.types.isDate()`, `util.types.isPromise()`, and `util.types.isUint8Array()`.",
    code: `import { types } from "node:util";

console.log(types.isPromise(Promise.resolve(1))); // true
console.log(types.isUint8Array(Buffer.from("hi"))); // true`,
    language: "javascript",
    keyTakeaway: "`util.types` performs fast, cross-realm internal V8 type checks."
  },
  {
    id: "nodejs-medium-046",
    number: 46,
    topic: "Promises & Async Patterns",
    question: "How does `Promise.withResolvers()` (Node 22+) simplify deferred Promise creation?",
    answer: "`Promise.withResolvers()` returns `{ promise, resolve, reject }` directly without needing the verbose `let resolve, reject; const p = new Promise((res, rej) => { resolve = res; reject = rej; });` pattern—handy when bridging event-based APIs or timeouts.",
    code: `const { promise, resolve, reject } = Promise.withResolvers();
setTimeout(() => resolve("completed"), 100);
console.log(await promise);`,
    language: "javascript",
    keyTakeaway: "`Promise.withResolvers()` cleanly exposes `promise`, `resolve`, and `reject` in one destructurable object."
  },
  {
    id: "nodejs-medium-047",
    number: 47,
    topic: "Promises & Async Patterns",
    question: "How can an infinite Promise microtask chain starve Node.js's I/O and timer callbacks?",
    answer: "Because Node drains the entire microtask queue before advancing to the next event loop phase (Timers, Poll, Check), a recursive function that continually schedules `Promise.resolve().then(loop)` keeps refilling the microtask queue forever—blocking all incoming network requests and timers.",
    keyTakeaway: "Never use unbounded recursive `Promise.then()` or `queueMicrotask()` loops; yield to the event loop with `setImmediate()` if looping."
  },
  {
    id: "nodejs-medium-048",
    number: 48,
    topic: "Promises & Async Patterns",
    question: "How does `util.callbackify()` work and when is it needed?",
    answer: "`util.callbackify(asyncFn)` wraps an `async` (Promise-returning) function into a Node-style `(err, result)` callback function. It is the inverse of `util.promisify()`, useful when plugging modern `async` handlers into legacy callback-only frameworks or custom stream `_transform` methods.",
    keyTakeaway: "`util.callbackify` adapts Promise-returning functions for legacy error-first callback APIs."
  },
  {
    id: "nodejs-medium-049",
    number: 49,
    topic: "Promises & Async Patterns",
    question: "How do you cancel multiple `fs/promises` or `fetch` operations together with a single `AbortController`?",
    answer: "Pass the same `controller.signal` into every async call (`fs.readFile(path, { signal })`, `fetch(url, { signal })`, `delay(ms, null, { signal })`). Calling `controller.abort()` once cancels all pending operations simultaneously.",
    code: `import fs from "node:fs/promises";

const ac = new AbortController();
setTimeout(() => ac.abort(), 50);
await fs.readFile("huge.bin", { signal: ac.signal }); // Rejects with AbortError`,
    language: "javascript",
    keyTakeaway: "One `AbortSignal` can fan out cancellation to multiple independent I/O calls at once."
  },
  {
    id: "nodejs-medium-050",
    number: 50,
    topic: "HTTP Middleware & Express",
    question: "How does the middleware pipeline pattern `(req, res, next)` work in Express/Connect-style Node servers?",
    answer: "Middleware functions execute sequentially in the exact order they are registered via `app.use()` or route methods. Each middleware can inspect or mutate `req`/`res`, end the response (`res.send`/`res.json`), or pass control to the next middleware by calling `next()`—or jump straight to error middleware by calling `next(err)`.",
    code: `app.use((req, res, next) => {
  req.requestTime = Date.now();
  next();
});`,
    language: "javascript",
    keyTakeaway: "Middleware executes in registration order until a handler ends the response or calls `next(err)`."
  },
  {
    id: "nodejs-medium-051",
    number: 51,
    topic: "HTTP Middleware & Express",
    question: "What is the difference between `app.use('/api', fn)` and `app.all('/api', fn)` in Express?",
    answer: "`app.use('/api', fn)` matches any HTTP method on **prefix** paths (`/api`, `/api/users`, `/api/v1/items`) and strips `/api` from `req.url` inside `fn`. `app.all('/api', fn)` matches any HTTP method only on the **exact** path `/api` (unless a wildcard is used).",
    keyTakeaway: "`app.use` matches path prefixes for middleware; `app.all` matches exact route patterns across all HTTP methods."
  },
  {
    id: "nodejs-medium-052",
    number: 52,
    topic: "HTTP Middleware & Express",
    question: "What does `express.Router()` provide, and when do you need `{ mergeParams: true }`?",
    answer: "`express.Router()` creates a modular, mountable mini-application with its own middleware and routes (e.g., `app.use('/orgs/:orgId/members', membersRouter)`). By default, route params from the parent path (`orgId`) are hidden from the child router unless you pass `express.Router({ mergeParams: true })`.",
    code: `const membersRouter = express.Router({ mergeParams: true });
membersRouter.get("/", (req, res) => {
  res.json({ orgId: req.params.orgId });
});`,
    language: "javascript",
    keyTakeaway: "Enable `{ mergeParams: true }` on nested `express.Router` instances to access parent route parameters."
  },
  {
    id: "nodejs-medium-053",
    number: 53,
    topic: "HTTP Middleware & Express",
    question: "How do `req.params`, `req.query`, and `req.body` differ in Express?",
    answer: "`req.params` holds named URL path segments (e.g., `/users/:id` -> `req.params.id`). `req.query` holds parsed URL query string parameters (`?sort=asc` -> `req.query.sort`). `req.body` holds the parsed request payload (JSON, form data) populated by body-parsing middleware such as `express.json()`.",
    keyTakeaway: "`params` = path segments, `query` = URL query string, `body` = parsed payload via middleware."
  },
  {
    id: "nodejs-medium-054",
    number: 54,
    topic: "HTTP Middleware & Express",
    question: "How does `express.json()` work, and why should you configure its `limit` option?",
    answer: "`express.json()` reads the `req` stream when `Content-Type` matches `application/json`, parses it into `req.body`, and forwards parse errors (`SyntaxError` with status `400`) to error middleware. Its default limit is `100kb`; explicitly setting `limit` (e.g., `'1mb'` or smaller) protects the server from memory exhaustion attacks via giant JSON payloads.",
    code: `app.use(express.json({ limit: "256kb" }));`,
    language: "javascript",
    keyTakeaway: "Configure `express.json({ limit })` to bound payload sizes and defend against DoS memory spikes."
  },
  {
    id: "nodejs-medium-055",
    number: 55,
    topic: "HTTP Middleware & Express",
    question: "How does Express identify error-handling middleware, and where must it be registered?",
    answer: "Express identifies error-handling middleware strictly by function arity—it must accept **4 parameters**: `(err, req, res, next)` (`fn.length === 4`), even if `next` is unused. It must be registered **after** all routes and regular `app.use()` middleware so `next(err)` from any route flows down into it.",
    code: `app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  res.status(status).json({ error: err.message || "Internal Server Error" });
});`,
    language: "javascript",
    keyTakeaway: "Error middleware requires the exact 4-argument signature `(err, req, res, next)` and goes at the end of the stack."
  },
  {
    id: "nodejs-medium-056",
    number: 56,
    topic: "HTTP Middleware & Express",
    question: "Why did Express 4 fail to catch rejected `async` route handlers automatically, and how is it solved?",
    answer: "Express 4 only catches synchronous `throw`s inside route handlers; an `async` handler returns a rejected Promise that Express 4 ignores, hanging the request and crashing Node with an unhandled rejection. Solutions include wrapping handlers in an `asyncHandler` helper (`Promise.resolve(fn(req, res, next)).catch(next)`), using `express-async-errors`, or upgrading to Express 5 (which natively catches rejected Promises).",
    code: `const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

app.get("/users/:id", asyncHandler(async (req, res) => {
  const user = await db.findUser(req.params.id);
  res.json(user);
}));`,
    language: "javascript",
    keyTakeaway: "In Express 4, wrap `async` routes to forward rejections to `next(err)`; Express 5 handles this natively."
  },
  {
    id: "nodejs-medium-057",
    number: 57,
    topic: "HTTP Middleware & Express",
    question: "What causes `Error [ERR_HTTP_HEADERS_SENT]: Cannot set headers after they are sent to the client`?",
    answer: "It occurs when code attempts to send a response (`res.json()`, `res.send()`, `res.status()`, `res.setHeader()`) after headers and body have already been flushed—most commonly by calling `res.json(...)` inside an `if` branch without `return`, causing execution to fall through and send a second response.",
    code: `// Bug: missing 'return' before res.status(404)...
if (!user) return res.status(404).json({ error: "Not found" });
res.json(user);`,
    language: "javascript",
    keyTakeaway: "Always `return` when sending an early response so later code doesn't try to respond a second time."
  },
  {
    id: "nodejs-medium-058",
    number: 58,
    topic: "HTTP Middleware & Express",
    question: "What does `next('route')` do in Express?",
    answer: "Calling `next('route')` inside a route handler skips the remaining route callbacks attached to that specific route and passes control directly to the next matching route in the router stack. It only works inside `app.METHOD()` / `router.METHOD()` handlers, not `app.use()`.",
    keyTakeaway: "`next('route')` bypasses remaining callbacks for the current route and jumps to the next route definition."
  },
  {
    id: "nodejs-medium-059",
    number: 59,
    topic: "HTTP Middleware & Express",
    question: "How does CORS work in Node.js HTTP APIs, and what triggers a preflight `OPTIONS` request?",
    answer: "CORS is a browser security policy enforced via response headers like `Access-Control-Allow-Origin`, `Access-Control-Allow-Methods`, and `Access-Control-Allow-Headers`. Browsers send a preflight `OPTIONS` request before non-simple requests (e.g., `PUT`/`DELETE`, `Content-Type: application/json`, or `Authorization` headers), so the server must answer `OPTIONS` with `204` and the allowed CORS headers.",
    code: `import cors from "cors";

app.use(cors({
  origin: ["https://app.example.com"],
  credentials: true
}));`,
    language: "javascript",
    keyTakeaway: "Restrict `Access-Control-Allow-Origin` to trusted origins—never combine `*` with `credentials: true`."
  },
  {
    id: "nodejs-medium-060",
    number: 60,
    topic: "HTTP Middleware & Express",
    question: "Why should you enable `app.set('trust proxy', ...)` when running Node/Express behind Nginx, Cloudflare, or an AWS ALB?",
    answer: "Behind a reverse proxy, the direct TCP peer IP (`req.socket.remoteAddress`) is the proxy's internal IP, not the real client's IP. Enabling `trust proxy` (set to the exact hop count like `1` rather than `true` when possible) tells Express to read `X-Forwarded-For`, `X-Forwarded-Proto`, and `X-Forwarded-Host` so `req.ip`, `req.protocol`, and rate limiters work accurately.",
    code: `// Trust exactly 1 reverse proxy hop in front of Node:
app.set("trust proxy", 1);`,
    language: "javascript",
    keyTakeaway: "Set `trust proxy` to the exact number of trusted proxy hops so `req.ip` and rate limiting cannot be spoofed."
  },
  {
    id: "nodejs-medium-061",
    number: 61,
    topic: "HTTP Middleware & Express",
    question: "What is the difference between operational errors and programmer errors in a Node.js backend?",
    answer: "**Operational errors** are expected runtime failures outside your code's control (invalid user input, DB timeout, 404 resource missing, ECONNREFUSED)—handle them gracefully by returning a structured 4xx/5xx HTTP response or retrying. **Programmer errors** are bugs (`TypeError: Cannot read properties of undefined`)—log them and let the process restart cleanly rather than continuing with corrupted state.",
    code: `class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}`,
    language: "javascript",
    keyTakeaway: "Distinguish expected `isOperational` errors (return HTTP responses) from bugs (crash and restart cleanly)."
  },
  {
    id: "nodejs-medium-062",
    number: 62,
    topic: "HTTP Middleware & Express",
    question: "How do `res.json()`, `res.send()`, and `res.end()` differ in Express?",
    answer: "`res.json(data)` sets `Content-Type: application/json`, serializes `data` with `JSON.stringify` (handling `null`/primitives safely), and ends the response. `res.send(body)` auto-detects `string` (`text/html`), `Buffer` (`application/octet-stream`), or object/array (delegates to `res.json`) and generates an `ETag`. `res.end()` is the raw `node:http` method that sends no automatic headers or `ETag`.",
    keyTakeaway: "Use `res.json()` for JSON APIs, `res.sendStatus(204)` for empty responses, and `res.end()` for raw streaming."
  },
  {
    id: "nodejs-medium-063",
    number: 63,
    topic: "HTTP Middleware & Express",
    question: "How does HTTP compression middleware work, and why must it set `Vary: Accept-Encoding`?",
    answer: "Compression middleware checks the client's `Accept-Encoding` header (e.g., `gzip`, `br`) and pipes the response through `zlib` when the payload exceeds a size threshold. Setting `Vary: Accept-Encoding` instructs CDNs and shared caches not to serve a compressed response to a client that did not advertise support for that encoding.",
    keyTakeaway: "Always include `Vary: Accept-Encoding` on compressed responses; for high traffic, offload compression to Nginx/CDN."
  },
  {
    id: "nodejs-medium-064",
    number: 64,
    topic: "HTTP Middleware & Express",
    question: "What is mass assignment in Node/Express APIs, and how do you prevent it?",
    answer: "Mass assignment occurs when a handler passes `req.body` directly into a database insert/update (`User.create(req.body)`), allowing an attacker to inject restricted fields like `{ role: 'admin', isVerified: true }`. Prevent it by validating and whitelisting allowed fields with a schema validator (`zod`, `joi`, `ajv`) before touching the database.",
    code: `import { z } from "zod";

const UpdateProfileSchema = z.object({
  displayName: z.string().min(1).max(80),
  bio: z.string().max(300).optional()
});
const safeInput = UpdateProfileSchema.parse(req.body);`,
    language: "javascript",
    keyTakeaway: "Never pass raw `req.body` directly to ORM/DB mutations; strip unknown fields with a strict validation schema."
  },
  {
    id: "nodejs-medium-065",
    number: 65,
    topic: "HTTP Middleware & Express",
    question: "Why should multipart file uploads use streaming parsers (`busboy`/`multer` disk/S3) instead of buffering in RAM?",
    answer: "Multipart uploads (`multipart/form-data`) often carry large images, videos, or archives. Buffering multi-megabyte uploads in `Buffer`s inside memory quickly triggers V8/RSS OOM crashes under concurrent uploads. Streaming parsers like `busboy` pipe each file part directly to disk or object storage (`S3`) as chunks arrive.",
    keyTakeaway: "Stream multipart uploads straight to disk or cloud storage with `busboy` and enforce strict `fileSize` limits."
  },
  {
    id: "nodejs-medium-066",
    number: 66,
    topic: "HTTP Middleware & Express",
    question: "How does `express.static()` optimize static asset delivery?",
    answer: "`express.static(root, options)` serves files from a directory while blocking `..` traversal, automatically computing `ETag` and `Last-Modified` headers for `304 Not Modified` conditional requests, and setting `Cache-Control` via `maxAge`. In production, CDN/Nginx typically serves static files ahead of Node.",
    keyTakeaway: "`express.static` handles `ETag`, `Cache-Control`, and path traversal protection out of the box."
  },
  {
    id: "nodejs-medium-067",
    number: 67,
    topic: "HTTP Middleware & Express",
    question: "How do you implement rate limiting in a Node.js API across multiple server instances?",
    answer: "An in-memory `Map` rate limiter only tracks requests hitting a single Node process and resets on restart. For multi-instance deployments behind a load balancer, store sliding-window or token-bucket counters atomically in a shared datastore like Redis (e.g., `INCR` + `EXPIRE` or Lua scripts) and return `429 Too Many Requests` with a `Retry-After` header.",
    keyTakeaway: "Use a shared store like Redis for distributed rate limiting so limits apply consistently across all replicas."
  },
  {
    id: "nodejs-medium-068",
    number: 68,
    topic: "HTTP Middleware & Express",
    question: "What happens if an Express route handler modifies `req` and throws an error after starting to stream chunks with `res.write()`?",
    answer: "Once `res.write()` has flushed the `200 OK` status line and headers, error middleware cannot change the HTTP status code to `500` because headers are already sent. Check `if (res.headersSent) return next(err);` so Express's default error handler destroys the socket cleanly instead of throwing `ERR_HTTP_HEADERS_SENT`.",
    code: `app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  res.status(500).json({ error: "Server error" });
});`,
    language: "javascript",
    keyTakeaway: "Delegate to `next(err)` when `res.headersSent` is true so Express closes the broken stream cleanly."
  },
  {
    id: "nodejs-medium-069",
    number: 69,
    topic: "Crypto & Security",
    question: "Why should you never use `crypto.createHash('sha256')` to store user passwords?",
    answer: "Plain SHA-256 is designed to be extremely fast—modern GPUs can brute-force billions of SHA-256 guesses per second, and identical passwords produce identical digests without a per-user salt. Password storage requires a slow, memory-hard key derivation function with a unique random salt such as `crypto.scrypt` or `argon2`.",
    keyTakeaway: "Never use fast digests like SHA-256 for passwords; use salted memory-hard algorithms like `scrypt` or `argon2`."
  },
  {
    id: "nodejs-medium-070",
    number: 70,
    topic: "Crypto & Security",
    question: "How do you hash and verify a password securely using Node's built-in `crypto.scrypt`?",
    answer: "Generate a unique 16-byte random salt with `crypto.randomBytes(16)`, derive a 64-byte key asynchronously using `crypto.scrypt` (which runs on the libuv thread pool), and store `salt:hash`. During login, re-derive with the stored salt and compare buffers using `crypto.timingSafeEqual`.",
    code: `import crypto from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(crypto.scrypt);

async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const key = await scrypt(password, salt, 64);
  return \`\${salt}:\${key.toString("hex")}\`;
}

async function verifyPassword(password, stored) {
  const [salt, keyHex] = stored.split(":");
  const derived = await scrypt(password, salt, 64);
  return crypto.timingSafeEqual(Buffer.from(keyHex, "hex"), derived);
}`,
    language: "javascript",
    keyTakeaway: "Use `crypto.scrypt` with a random per-user salt and verify with `crypto.timingSafeEqual`."
  },
  {
    id: "nodejs-medium-071",
    number: 71,
    topic: "Crypto & Security",
    question: "What is `crypto.createHmac()`, and how is it used to verify webhook payloads?",
    answer: "HMAC (Hash-based Message Authentication Code) combines a secret key with a cryptographic hash (e.g., `sha256`) to verify both data integrity and authenticity. When receiving a webhook (such as Stripe or GitHub), compute the HMAC over the **raw** request body bytes with your shared secret and compare it to the signature header using `crypto.timingSafeEqual`.",
    code: `import crypto from "node:crypto";

function verifyWebhook(rawBody, signatureHex, secret) {
  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest();
  const actual = Buffer.from(signatureHex, "hex");
  return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
}`,
    language: "javascript",
    keyTakeaway: "Compute HMAC over raw request bytes and compare fixed-length buffers with `crypto.timingSafeEqual`."
  },
  {
    id: "nodejs-medium-072",
    number: 72,
    topic: "Crypto & Security",
    question: "Why does `crypto.timingSafeEqual(a, b)` throw if `a.length !== b.length`?",
    answer: "Constant-time comparison must take the same CPU cycles regardless of byte content. If two buffers have different lengths, you cannot iterate across both in fixed time without leaking length info—so `timingSafeEqual` requires identical byte lengths. Check lengths (or hash both inputs with SHA-256 first) before calling it.",
    keyTakeaway: "Ensure both buffers have identical byte lengths before passing them to `crypto.timingSafeEqual()`."
  },
  {
    id: "nodejs-medium-073",
    number: 73,
    topic: "Crypto & Security",
    question: "How do `crypto.randomBytes()`, `crypto.randomUUID()`, and `crypto.randomInt()` differ from `Math.random()`?",
    answer: "`Math.random()` is a fast, non-cryptographic PRNG whose output can be predicted from observed values—never use it for tokens, OTPs, or session IDs. `node:crypto`'s `randomBytes()`, `randomUUID()`, and `randomInt(min, max)` draw from the OS's CSPRNG (Cryptographically Secure Pseudo-Random Number Generator).",
    code: `import crypto from "node:crypto";

const sessionToken = crypto.randomBytes(32).toString("base64url");
const otp = crypto.randomInt(100000, 1000000); // 6-digit CSPRNG OTP
const id = crypto.randomUUID();`,
    language: "javascript",
    keyTakeaway: "Always use `node:crypto` CSPRNG functions (`randomBytes`, `randomInt`, `randomUUID`) for security tokens, never `Math.random()`."
  },
  {
    id: "nodejs-medium-074",
    number: 74,
    topic: "Crypto & Security",
    question: "How do you perform authenticated symmetric encryption in Node.js?",
    answer: "Use `aes-256-gcm` via `crypto.createCipheriv(algorithm, key, iv)` with a unique random 12-byte IV per encryption. GCM provides both confidentiality and tamper-detection via an authentication tag (`cipher.getAuthTag()`), which must be verified during decryption with `decipher.setAuthTag(tag)`.",
    code: `import crypto from "node:crypto";

function encrypt(plaintext, key32Bytes) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key32Bytes, iv);
  const ciphertext = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  return { iv, tag: cipher.getAuthTag(), ciphertext };
}`,
    language: "javascript",
    keyTakeaway: "Use `aes-256-gcm` with a fresh random IV per message and always verify the GCM auth tag on decryption."
  },
  {
    id: "nodejs-medium-075",
    number: 75,
    topic: "Crypto & Security",
    question: "Why was `crypto.createCipher()` removed from Node.js in favor of `crypto.createCipheriv()`?",
    answer: "`crypto.createCipher(alg, password)` used a weak legacy OpenSSL key-derivation function (`EVP_BytesToKey`) with MD5 and no salt, deriving the exact same key and IV every time—breaking semantic security. `createCipheriv()` forces callers to supply a strong key and explicit random IV.",
    keyTakeaway: "Use `createCipheriv` with a proper KDF key and random IV; `createCipher` was removed due to insecure key/IV derivation."
  },
  {
    id: "nodejs-medium-076",
    number: 76,
    topic: "Crypto & Security",
    question: "How do you prevent path traversal vulnerabilities when serving user-requested files?",
    answer: "Attackers send payloads like `../../etc/passwd` or URL-encoded `%2e%2e%2f` to escape the intended upload directory. Resolve both the base directory and the requested path with `path.resolve()`, ensure the resolved path begins with `baseDir + path.sep` (and optionally check `fs.realpath` against symlinks).",
    code: `import path from "node:path";

function safeResolve(baseDir, userInput) {
  const root = path.resolve(baseDir);
  const target = path.resolve(root, userInput);
  if (!target.startsWith(root + path.sep)) {
    throw new Error("Path traversal blocked");
  }
  return target;
}`,
    language: "javascript",
    keyTakeaway: "Resolve paths with `path.resolve()` and verify `target.startsWith(root + path.sep)` before reading files."
  },
  {
    id: "nodejs-medium-077",
    number: 77,
    topic: "Crypto & Security",
    question: "How do you spin up an HTTPS server in Node.js?",
    answer: "Use `https.createServer({ key, cert }, app)` from `node:https`, passing the TLS private key and certificate (and optionally `ca` chain) read from PEM files. In many production deployments, TLS is terminated at a load balancer/reverse proxy (Nginx/ALB), while internal traffic or mTLS uses `node:https` directly.",
    code: `import https from "node:https";
import fs from "node:fs";

const options = {
  key: fs.readFileSync("certs/server.key"),
  cert: fs.readFileSync("certs/server.crt")
};
https.createServer(options, (req, res) => res.end("Encrypted")).listen(443);`,
    language: "javascript",
    keyTakeaway: "`node:https` requires TLS `key` and `cert` PEM buffers; use `fs.readFileSync` once at startup."
  },
  {
    id: "nodejs-medium-078",
    number: 78,
    topic: "Crypto & Security",
    question: "What security headers does `helmet` set for Node/Express HTTP servers?",
    answer: "`helmet` configures defensive HTTP headers including `Content-Security-Policy` (mitigating XSS), `Strict-Transport-Security` (enforcing HTTPS), `X-Content-Type-Options: nosniff` (stopping MIME sniffing), `X-Frame-Options` / `frame-ancestors` (preventing clickjacking), and removes `X-Powered-By: Express`.",
    keyTakeaway: "Use `helmet` (and disable `x-powered-by`) to apply standard browser security headers automatically."
  },
  {
    id: "nodejs-medium-079",
    number: 79,
    topic: "Crypto & Security",
    question: "How do you mitigate NoSQL injection (e.g., MongoDB `$ne`/`$gt` operator injection) in Node.js?",
    answer: "If `req.body` contains `{ \"password\": { \"$ne\": \"\" } }` and is passed straight into `db.users.findOne({ email, password })`, the query matches any user. Prevent this by validating strict primitive types (`z.string()`) on all query/body fields and rejecting or stripping keys starting with `$` or `.`.",
    keyTakeaway: "Validate that user inputs are exact expected primitives (like `string`) so query objects cannot smuggle `$` operators."
  },
  {
    id: "nodejs-medium-080",
    number: 80,
    topic: "Crypto & Security",
    question: "How do you sign and verify asymmetric payloads (e.g., RSA or Ed25519) with `node:crypto`?",
    answer: "Use `crypto.generateKeyPairSync('ed25519')` (or RSA/ECDSA) to create keys, then `crypto.sign(null, data, privateKey)` and `crypto.verify(null, data, publicKey, signature)` for fast, compact digital signatures.",
    code: `import crypto from "node:crypto";

const { publicKey, privateKey } = crypto.generateKeyPairSync("ed25519");
const msg = Buffer.from("token-payload");
const sig = crypto.sign(null, msg, privateKey);
console.log(crypto.verify(null, msg, publicKey, sig)); // true`,
    language: "javascript",
    keyTakeaway: "`crypto.sign` and `crypto.verify` support modern Ed25519 and RSA/ECDSA asymmetric signatures natively."
  },
  {
    id: "nodejs-medium-081",
    number: 81,
    topic: "Crypto & Security",
    question: "What does `crypto.createHash()` return, and how can you hash a huge file without buffering it in RAM?",
    answer: "`crypto.createHash('sha256')` returns a `Transform`/`Hash` stream! You can pipe `fs.createReadStream()` into the hash object with `pipeline()` and call `.digest('hex')` afterward, computing checksums of multi-gigabyte files in constant memory.",
    code: `import crypto from "node:crypto";
import fs from "node:fs";
import { pipeline } from "node:stream/promises";

const hash = crypto.createHash("sha256");
await pipeline(fs.createReadStream("iso-image.bin"), hash);
console.log(hash.digest("hex"));`,
    language: "javascript",
    keyTakeaway: "`crypto.createHash()` is a Node stream, letting you hash huge files via `pipeline()` in constant memory."
  },
  {
    id: "nodejs-medium-082",
    number: 82,
    topic: "Crypto & Security",
    question: "Why should sensitive secrets in `process.env` never be serialized in error responses or logs?",
    answer: "Dumping `process.env` or full request headers (`Authorization`, `Cookie`, `x-api-key`) into error payloads or log aggregators leaks credentials to unauthorized viewers or client browsers. Redact sensitive keys explicitly in loggers and strip internal error details in production.",
    keyTakeaway: "Redact `authorization`, `cookie`, and secret env values in structured logs and omit stack traces in production HTTP errors."
  },
  {
    id: "nodejs-medium-083",
    number: 83,
    topic: "Child Processes",
    question: "What are the four main methods in `node:child_process`, and how do they differ?",
    answer: "`spawn(cmd, args)` launches a process and streams `stdout`/`stderr` continuously (best for large output or long-running commands). `exec(cmdStr)` spawns a shell, buffers output up to `maxBuffer`, and returns it in one callback. `execFile(file, args)` runs a binary directly without a shell and buffers output. `fork(modulePath)` is a specialized `spawn` for Node scripts with a built-in IPC channel.",
    keyTakeaway: "Use `spawn` for streaming/large output, `execFile` for safe small-output binaries, and `fork` for Node IPC workers."
  },
  {
    id: "nodejs-medium-084",
    number: 84,
    topic: "Child Processes",
    question: "Why is `exec()` dangerous with user input, and why is `execFile()` or `spawn()` without `shell: true` safer?",
    answer: "`exec('ls ' + userInput)` passes the command string to `/bin/sh` or `cmd.exe`, allowing shell metacharacters like `; rm -rf /` or `$(...)` to execute arbitrary commands (command injection). `execFile('ls', [userInput])` and `spawn('ls', [userInput])` execute the binary directly via `execvp` without invoking a shell, treating the argument purely as a literal string.",
    code: `import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
// Safe: userArg is passed directly to git, never parsed by a shell
const { stdout } = await execFileAsync("git", ["show", userCommitHash]);`,
    language: "javascript",
    keyTakeaway: "Never interpolate untrusted input into `exec()` or `{ shell: true }`; pass an argument array to `execFile()`/`spawn()`."
  },
  {
    id: "nodejs-medium-085",
    number: 85,
    topic: "Child Processes",
    question: "How does inter-process communication (IPC) work with `child_process.fork()`?",
    answer: "`fork()` spawns a new Node.js process with an open IPC channel between parent and child. Both sides can exchange JSON-serializable messages using `child.send(msg)` / `process.send(msg)` and listen with `.on('message', handler)`.",
    code: `// parent.js
import { fork } from "node:child_process";

const child = fork("./worker.js");
child.send({ task: "resize", file: "a.png" });
child.on("message", (res) => console.log("From child:", res));

// worker.js
process.on("message", (msg) => {
  process.send({ ok: true, file: msg.file });
});`,
    language: "javascript",
    keyTakeaway: "`fork()` sets up an automatic message-passing IPC channel between two Node.js processes."
  },
  {
    id: "nodejs-medium-086",
    number: 86,
    topic: "Child Processes",
    question: "What do the `stdio` options `'pipe'`, `'inherit'`, and `'ignore'` mean in `child_process.spawn()`?",
    answer: "`'pipe'` (default) creates streams on `child.stdin`, `child.stdout`, and `child.stderr` for the parent to read/write. `'inherit'` shares the parent's `stdin`/`stdout`/`stderr` directly (great for CLI wrappers preserving terminal colors). `'ignore'` discards stdio by attaching `/dev/null`.",
    code: `import { spawn } from "node:child_process";

const child = spawn("npm", ["test"], { stdio: "inherit" });`,
    language: "javascript",
    keyTakeaway: "Use `stdio: 'inherit'` when forwarding child output directly to the user's terminal, and `'pipe'` to capture it."
  },
  {
    id: "nodejs-medium-087",
    number: 87,
    topic: "Child Processes",
    question: "What is the difference between the `'exit'` and `'close'` events on a `ChildProcess`?",
    answer: "`'exit'` fires as soon as the child process itself terminates (giving `code` and `signal`), while its `stdio` streams might still be open or shared with grandchild processes. `'close'` fires later, once the process has exited **and** all of its `stdio` streams have finished flushing and closed.",
    keyTakeaway: "Listen for `'close'` if you need to be sure all `stdout`/`stderr` data has finished arriving before reading the final result."
  },
  {
    id: "nodejs-medium-088",
    number: 88,
    topic: "Child Processes",
    question: "Why does `exec()` / `execFile()` fail with `ERR_CHILD_PROCESS_STDIO_MAXBUFFER` on large output?",
    answer: "`exec()` and `execFile()` buffer all `stdout` and `stderr` in memory up to `maxBuffer` (default 1 MiB) before invoking the callback. Exceeding that limit kills the child and errors out. For commands producing large or unbounded output (like `tar`, `ffmpeg`, or log tailing), use `spawn()` and consume `child.stdout` as a stream.",
    keyTakeaway: "Switch from `exec()`/`execFile()` to `spawn()` whenever a subprocess can emit more than ~1 MiB of output."
  },
  {
    id: "nodejs-medium-089",
    number: 89,
    topic: "Child Processes",
    question: "How do `detached: true` and `child.unref()` create a background process that outlives the parent?",
    answer: "Setting `detached: true` makes the child the leader of a new process group/session. Setting `stdio: 'ignore'` (or redirecting to files) and calling `child.unref()` removes the child from the parent's event loop reference count so the parent can exit immediately while the child continues running independently.",
    code: `const child = spawn("node", ["daemon.js"], {
  detached: true,
  stdio: "ignore"
});
child.unref();`,
    language: "javascript",
    keyTakeaway: "Combine `detached: true`, `stdio: 'ignore'`, and `child.unref()` to let a child outlive its parent."
  },
  {
    id: "nodejs-medium-090",
    number: 90,
    topic: "Child Processes",
    question: "How do you cancel a hanging child process with a timeout or `AbortSignal`?",
    answer: "Pass `{ timeout: 5000 }` to `exec`/`execFile` or pass `{ signal: AbortSignal.timeout(5000) }` to `spawn`/`execFile`. When triggered, Node sends `SIGTERM` (configurable via `killSignal`) to terminate the subprocess.",
    code: `import { spawn } from "node:child_process";

const child = spawn("sleep", ["30"], {
  signal: AbortSignal.timeout(1000)
});
child.on("error", (err) => console.log(err.name)); // "AbortError"`,
    language: "javascript",
    keyTakeaway: "Pass `AbortSignal.timeout(ms)` to `spawn` or `execFile` to prevent runaway subprocesses."
  },
  {
    id: "nodejs-medium-091",
    number: 91,
    topic: "Child Processes",
    question: "Why should you pass a minimal sanitized `env` object when spawning untrusted or external binaries?",
    answer: "By default, `spawn`/`exec` inherits the parent's entire `process.env`—exposing database URLs, API keys, and JWT secrets to any child binary or plugin. Pass an explicit `env: { PATH: process.env.PATH }` when the child does not need application secrets.",
    keyTakeaway: "Pass a scoped `env` object to `spawn()` so child processes do not inherit sensitive server secrets."
  },
  {
    id: "nodejs-medium-092",
    number: 92,
    topic: "Child Processes",
    question: "When is `execFileSync()` / `spawnSync()` appropriate vs dangerous?",
    answer: "Synchronous child process methods freeze the Node.js event loop completely until the external command exits. They are fine in build scripts or CLI tools, but catastrophic inside an HTTP server.",
    keyTakeaway: "Never call `spawnSync` or `execSync` in server request paths; always use async `spawn`/`execFile`."
  },
  {
    id: "nodejs-medium-093",
    number: 93,
    topic: "Child Processes",
    question: "What happens when `child.kill('SIGTERM')` is called vs `child.kill('SIGKILL')`?",
    answer: "`SIGTERM` asks the child process to shut down gracefully (allowing it to close files and flush data), though a hung or ignoring process may stay alive. `SIGKILL` forces immediate OS kernel termination that cannot be caught or ignored, often used as a fallback timeout after `SIGTERM`.",
    keyTakeaway: "Send `SIGTERM` first for graceful cleanup, escalating to `SIGKILL` only if the child fails to exit."
  },
  {
    id: "nodejs-medium-094",
    number: 94,
    topic: "Child Processes",
    question: "Why should you use `fork()` instead of `spawn('node', ...)` when launching another Node.js module?",
    answer: "`fork()` automatically uses the exact same `process.execPath` Node binary, inherits/configures Node exec flags cleanly, and creates a built-in IPC channel (`send`/`'message'`) for structured communication without manually parsing `stdout` lines.",
    keyTakeaway: "`fork()` is purpose-built for spawning Node.js child processes with built-in IPC messaging."
  },
  {
    id: "nodejs-medium-095",
    number: 95,
    topic: "Config, Logging & Diagnostics",
    question: "Why should you validate environment variables at application startup ('fail fast')?",
    answer: "Discovering a missing `STRIPE_SECRET` or malformed `PORT` only when a user hits `/checkout` hours after deploy causes silent outages. Parsing and validating `process.env` at boot time with a schema (`zod` or `envalid`) crashes immediately with a clear error message during deployment rollouts.",
    code: `import { z } from "zod";

const EnvSchema = z.object({
  PORT: z.coerce.number().int().default(3000),
  DATABASE_URL: z.string().url()
});
export const env = EnvSchema.parse(process.env);`,
    language: "javascript",
    keyTakeaway: "Validate and coerce all `process.env` config once at startup so misconfigured deploys fail immediately."
  },
  {
    id: "nodejs-medium-096",
    number: 96,
    topic: "Config, Logging & Diagnostics",
    question: "Why do production Node.js apps use structured JSON loggers (`pino`) instead of `console.log()`?",
    answer: "Structured JSON logs (`{ level, time, reqId, msg }`) are machine-parseable by log aggregators (Datadog, ELK, CloudWatch) for filtering and alerting. Additionally, `console.log` can block synchronously when stdout is redirected to a file or pipe on some platforms, whereas loggers like `pino` buffer asynchronously with minimal CPU overhead.",
    code: `import pino from "pino";

const logger = pino({ level: process.env.LOG_LEVEL || "info" });
logger.info({ userId: 42, durationMs: 18 }, "Checkout completed");`,
    language: "javascript",
    keyTakeaway: "Use structured JSON logging (`pino`) for fast, queryable, low-overhead production telemetry."
  },
  {
    id: "nodejs-medium-097",
    number: 97,
    topic: "Config, Logging & Diagnostics",
    question: "What is the difference between a `/healthz` (liveness) and `/readyz` (readiness) endpoint in Node.js services?",
    answer: "A **liveness** probe (`/healthz`) checks whether the Node event loop is responsive and alive—if it fails, the orchestrator (Kubernetes) restarts the container. A **readiness** probe (`/readyz`) checks whether dependencies (PostgreSQL pool, Redis, migrations) are connected and the app is not shutting down—if it fails, the load balancer stops sending new traffic without killing the pod.",
    code: `app.get("/healthz", (_req, res) => res.status(200).json({ ok: true }));
app.get("/readyz", async (_req, res) => {
  const dbOk = await db.ping();
  res.status(dbOk && !isShuttingDown ? 200 : 503).json({ ready: dbOk });
});`,
    language: "javascript",
    keyTakeaway: "Keep `/healthz` lightweight (no downstream DB checks) and use `/readyz` to gate load-balancer traffic."
  },
  {
    id: "nodejs-medium-098",
    number: 98,
    topic: "Config, Logging & Diagnostics",
    question: "How does `http.Agent` connection pooling (`keepAlive`) improve outbound HTTP performance in Node.js?",
    answer: "Without `keepAlive`, every outbound HTTP request opens a fresh TCP connection (and TLS handshake), adding 50–150 ms of latency and risking ephemeral port exhaustion. Reusing TCP sockets via `new http.Agent({ keepAlive: true })` (enabled by default on Node 19+'s `http.globalAgent` and `undici`/`fetch`) eliminates repeated handshakes.",
    code: `import https from "node:https";

const agent = new https.Agent({ keepAlive: true, maxSockets: 50 });`,
    language: "javascript",
    keyTakeaway: "`keepAlive: true` reuses TCP/TLS connections across requests; Node 19+ enables it by default."
  },
  {
    id: "nodejs-medium-099",
    number: 99,
    topic: "Config, Logging & Diagnostics",
    question: "Why must you always consume or cancel the body of a Node `fetch()` `Response`, even when you only care about `res.status`?",
    answer: "Node's `fetch()` is backed by `undici`, which holds the underlying socket/stream open until the response body is read or explicitly canceled (`await res.body?.cancel()`). Ignoring `res.body` across many requests leaks memory and stalls connection pool slots.",
    code: `const res = await fetch("https://api.example.com/ping");
if (!res.ok) {
  await res.body?.cancel(); // Release socket back to pool
  throw new Error(\`Status \${res.status}\`);
}`,
    language: "javascript",
    keyTakeaway: "Always consume (`res.json()`/`text()`) or cancel (`res.body?.cancel()`) `fetch` response bodies to free pooled sockets."
  },
  {
    id: "nodejs-medium-100",
    number: 100,
    topic: "Config, Logging & Diagnostics",
    question: "How do correlation IDs (request IDs) help debug distributed Node.js microservices?",
    answer: "Generate or accept an `X-Request-Id` header on every incoming request, attach it to a request-scoped logger (or `AsyncLocalStorage`), and forward it on downstream HTTP/queue calls. Every log line across services shares the same ID, letting engineers trace one user request end-to-end.",
    keyTakeaway: "Propagate an `X-Request-Id` through logs and outbound requests to trace requests across services."
  },
  {
    id: "nodejs-medium-101",
    number: 101,
    topic: "Config, Logging & Diagnostics",
    question: "Why does the Node.js ecosystem favor 'let it crash' over swallowing `uncaughtException` and continuing?",
    answer: "When an unexpected synchronous exception escapes to `uncaughtException`, modules, closures, locks, or DB transactions may be left partially mutated in an inconsistent state. Attempting to keep serving traffic risks silent data corruption; best practice is to log, reject/stop new work, exit non-zero, and let PM2/systemd/Kubernetes restart a clean process.",
    keyTakeaway: "Treat `uncaughtException` as fatal: log, attempt brief cleanup, and exit so a process manager restarts cleanly."
  },
  {
    id: "nodejs-medium-102",
    number: 102,
    topic: "Config, Logging & Diagnostics",
    question: "How do you create temporary files safely in Node.js?",
    answer: "Use `fs.mkdtemp(path.join(os.tmpdir(), 'app-'))` to create a uniquely named temporary directory with `0700` permissions rather than hardcoding predictable filenames in `/tmp` (which exposes race conditions and symlink attacks), and remove it in a `finally` block.",
    code: `import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "job-"));
try {
  await fs.writeFile(path.join(tempDir, "data.txt"), "ok");
} finally {
  await fs.rm(tempDir, { recursive: true, force: true });
}`,
    language: "javascript",
    keyTakeaway: "Use `fs.mkdtemp()` inside `os.tmpdir()` with `try/finally` cleanup instead of predictable `/tmp` filenames."
  },
  {
    id: "nodejs-medium-103",
    number: 103,
    topic: "Config, Logging & Diagnostics",
    question: "What common pitfall happens when calling `new URL(req.url)` inside a Node HTTP handler?",
    answer: "`req.url` in an HTTP server is normally a relative path like `'/users?id=1'`, not a full URL—calling `new URL(req.url)` without a second `base` argument throws `ERR_INVALID_URL`. Always supply a base (e.g., `new URL(req.url, 'http://localhost')`) or use `URL.canParse()` (Node 18.17+).",
    keyTakeaway: "Always pass a base URL (`new URL(req.url, 'http://localhost')`) when parsing relative `req.url` strings."
  },
  {
    id: "nodejs-medium-104",
    number: 104,
    topic: "Config, Logging & Diagnostics",
    question: "Why does `console.log()` sometimes behave synchronously while other times asynchronously?",
    answer: "In Node.js, `process.stdout` writes synchronously when connected to a regular file or pipe on Windows, or to a terminal (TTY) on Linux/macOS (which can block on slow TTYs), and asynchronously when writing to pipes/sockets on Linux/macOS. This OS-dependent inconsistency is another reason production services prefer dedicated async logging libraries.",
    keyTakeaway: "`process.stdout` blocking behavior varies by OS and target (TTY vs pipe vs file), unlike explicit async loggers."
  },
  {
    id: "nodejs-medium-105",
    number: 105,
    topic: "Config, Logging & Diagnostics",
    question: "What does `util.deprecate()` do for Node.js library authors?",
    answer: "`util.deprecate(fn, msg, code)` wraps a legacy function so that the very first time it is called, Node emits a `DeprecationWarning` once to `stderr` (and integrates with `--throw-deprecation` or `--no-deprecation` CLI flags) without flooding logs on repeated calls.",
    code: `import util from "node:util";

export const oldFn = util.deprecate(
  () => "legacy",
  "oldFn() is deprecated; use newFn() instead",
  "DEP0001"
);`,
    language: "javascript",
    keyTakeaway: "`util.deprecate()` emits a single standardized `DeprecationWarning` with an optional code and flag support."
  },
  {
    id: "nodejs-medium-106",
    number: 106,
    topic: "Runtime & Architecture",
    question: "How does Node.js differ from traditional multi-threaded servers like Apache HTTP Server?",
    answer: "Traditional thread-per-request servers (like Apache's prefork/worker models) spawn or dedicate an OS thread per incoming connection, consuming megabytes of stack memory and context-switching overhead under high concurrency. Node.js handles thousands of concurrent I/O connections on a single event loop thread using non-blocking callbacks/Promises.",
    language: "javascript",
    keyTakeaway: "Node.js avoids per-connection OS thread memory overhead by multiplexing I/O on an event loop."
  },
  {
    id: "nodejs-medium-107",
    number: 107,
    topic: "Express & HTTP",
    question: "How do `res.send()` and `res.json()` differ in Express.js?",
    answer: "`res.send()` accepts strings, Buffers, objects, or arrays and sets `Content-Type` automatically (`text/html` for strings, `application/json` for objects). `res.json()` explicitly serializes any JS value (even `null`, booleans, or primitives) with `JSON.stringify` and forces `Content-Type: application/json`.",
    code: `app.get("/text", (_req, res) => res.send("Hello"));
app.get("/json", (_req, res) => res.json({ ok: true }));`,
    language: "javascript",
    keyTakeaway: "Use `res.json()` for REST APIs so primitives and `null` serialize strictly as `application/json`."
  },
  {
    id: "nodejs-medium-108",
    number: 108,
    topic: "Express & HTTP",
    question: "How do `express.static()`, `app.all()`, and template engines (EJS/Handlebars) work in Express?",
    answer: "`app.use(express.static('public'))` serves static assets directly from disk. `app.all('/secret', fn)` matches every HTTP method (`GET`, `POST`, `PUT`, etc.) for a path—often used for route-level auth middleware. `app.set('view engine', 'ejs')` renders server-side HTML templates with layouts and partials via `res.render()`.",
    code: `app.use(express.static("public"));
app.set("view engine", "ejs");
app.all("/admin/*", requireAdmin);`,
    language: "javascript",
    keyTakeaway: "Use `express.static` for public files, `app.all` for all-method path guards, and `view engine` for server templates."
  },
  {
    id: "nodejs-medium-109",
    number: 109,
    topic: "Database Integration",
    question: "How do you connect Node.js to MySQL safely using parameterized queries?",
    answer: "Use `mysql2/promise` with a connection pool (`mysql.createPool`) rather than a single global connection, and pass user inputs as `?` placeholders so the driver escapes parameters and blocks SQL injection.",
    code: `import mysql from "mysql2/promise";

const pool = mysql.createPool({ host: "localhost", user: "root", database: "app" });
const [rows] = await pool.execute("SELECT id, email FROM users WHERE id = ?", [userId]);`,
    language: "javascript",
    keyTakeaway: "Always use a MySQL connection pool and `?` parameterized placeholders—never string-concatenate user input."
  },
  {
    id: "nodejs-medium-110",
    number: 110,
    topic: "Auth & Middleware",
    question: "How does Passport.js implement authentication strategies in Express?",
    answer: "Passport.js decouples authentication mechanisms into pluggable strategies (`passport-local`, `passport-jwt`, `passport-google-oauth20`). A strategy verifies credentials and invokes `done(null, user)` on success or `done(null, false)` on failure, attaching the verified user to `req.user`.",
    code: `passport.use(new LocalStrategy(async (username, password, done) => {
  const user = await User.findOne({ username });
  if (!user || !(await verifyPassword(password, user.hash))) {
    return done(null, false);
  }
  return done(null, user);
}));`,
    language: "javascript",
    keyTakeaway: "Passport strategies normalize local, OAuth, and JWT verification behind a unified `done(err, user)` callback."
  },
  {
    id: "nodejs-medium-111",
    number: 111,
    topic: "Testing & Mocking",
    question: "How do you write unit tests and mock dependencies in Node.js using Mocha, Chai, Jest, or Sinon?",
    answer: "Test runners like Mocha, Jest, Vitest, or Node's built-in `node:test` organize assertions (`expect`/`assert`), while mocking tools like **Sinon** (`sinon.spy`, `sinon.stub`) or `vi.mock()` replace external DB/API calls so unit tests run fast and deterministically in isolation.",
    code: `import sinon from "sinon";
const stub = sinon.stub(emailService, "send").resolves(true);
await registerUser({ email: "a@b.com" });
sinon.assert.calledOnce(stub);
stub.restore();`,
    language: "javascript",
    keyTakeaway: "Stub external network/DB calls with Sinon or test-runner mocks so unit tests stay fast and isolated."
  },
  {
    id: "nodejs-medium-112",
    number: 112,
    topic: "Deployment & Ops",
    question: "What is PM2, and how does it manage Node.js applications in production?",
    answer: "PM2 is a production process manager for Node.js that keeps apps alive across crashes, enables multi-core cluster mode (`pm2 start app.js -i max`), supports zero-downtime `reload`, rotates logs, and exposes CPU/memory monitoring.",
    code: `npm install -g pm2
pm2 start server.js -i max --name api
pm2 reload api`,
    language: "bash",
    keyTakeaway: "PM2 automates process restarts, multi-core clustering (`-i max`), and zero-downtime reloads."
  },
  {
    id: "nodejs-medium-113",
    number: 113,
    topic: "Performance & Profiling",
    question: "How do tools like Clinic.js help diagnose Node.js bottlenecks?",
    answer: "Clinic.js (`clinic doctor`, `clinic flame`, `clinic bubbleprof`) runs your Node.js app under load and visualizes event-loop delay, GC pauses, active handles, and CPU flamegraphs—pinpointing whether slowdowns come from blocking JS, memory pressure, or async I/O stalls.",
    code: `npx clinic doctor -- node server.js`,
    language: "bash",
    keyTakeaway: "Use `clinic doctor` and `clinic flame` to separate event-loop CPU blocking from async I/O bottlenecks."
  },
  {
    id: "nodejs-medium-114",
    number: 114,
    topic: "Architecture",
    question: "What is a clean layered folder structure for a scalable Node.js + Express backend?",
    answer: "Separate HTTP transport from business logic and data access: `routes/` maps URLs to middleware, `controllers/` parses `req` and sends `res`, `services/` contains pure business rules, `models/` defines DB schemas/queries, and `middlewares/` handles auth, validation, and errors.",
    code: `src/
  routes/       # Express route definitions
  controllers/  # Request parsing & HTTP responses
  services/     # Business logic (framework-agnostic)
  models/       # DB schemas & queries
  middlewares/  # Auth, validation, error handler`,
    language: "bash",
    keyTakeaway: "Keep business logic in framework-agnostic `services/` so it stays testable and decoupled from Express `req`/`res`."
  },
  {
    id: "nodejs-medium-115",
    number: 115,
    topic: "Config & Security",
    question: "How do `dotenv` and Node's native `--env-file` flag load environment variables?",
    answer: "Historically Node projects called `require('dotenv').config()` to parse `.env` files into `process.env`. Since Node.js 20.6+, you can pass `node --env-file=.env server.js` natively without external dependencies—while still keeping `.env` out of Git and injecting real secrets via the host platform in production.",
    code: `node --env-file=.env src/server.js`,
    language: "bash",
    keyTakeaway: "Node 20.6+ loads `.env` natively via `--env-file=.env`; never commit `.env` secrets to version control."
  }
];
