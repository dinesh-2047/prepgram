export const QUESTIONS = [
  {
    id: "nodejs-hard-001",
    number: 1,
    topic: "Event Loop & libuv",
    question: "What are the 6 phases of the `libuv` event loop in exact execution order?",
    answer: "Each tick of the `libuv` event loop runs through 6 phases in order: 1. **Timers** (`setTimeout` / `setInterval` expired callbacks), 2. **Pending Callbacks** (deferred system/TCP error callbacks like `ECONNREFUSED`), 3. **Idle, Prepare** (internal libuv housekeeping), 4. **Poll** (retrieves new I/O events, runs I/O callbacks, and blocks here when waiting), 5. **Check** (`setImmediate` callbacks), 6. **Close Callbacks** (`socket.on('close')`, `stream.destroy()` cleanup).",
    keyTakeaway: "Memorize the exact libuv order: Timers -> Pending Callbacks -> Idle/Prepare -> Poll -> Check -> Close Callbacks."
  },
  {
    id: "nodejs-hard-002",
    number: 2,
    topic: "Event Loop & libuv",
    question: "How do `process.nextTick()` and Promise microtasks interact with the 6 `libuv` event loop phases?",
    answer: "Neither `process.nextTick()` nor the Promise microtask queue (`Promise.then`, `queueMicrotask`) is one of the 6 `libuv` phases. Instead, since Node 11+, Node drains **both** queues immediately after every individual callback inside any phase (and after initial script execution): first the entire `process.nextTick` queue, then the entire microtask queue, before moving on to the next callback or phase.",
    code: `setTimeout(() => {
  console.log("timer 1");
  Promise.resolve().then(() => console.log("promise in timer 1"));
  process.nextTick(() => console.log("nextTick in timer 1"));
}, 0);
setTimeout(() => console.log("timer 2"), 0);
// Output: timer 1 -> nextTick in timer 1 -> promise in timer 1 -> timer 2`,
    language: "javascript",
    keyTakeaway: "`nextTick` drains first, then Promise microtasks, right after each callback before the next macrotask runs."
  },
  {
    id: "nodejs-hard-003",
    number: 3,
    topic: "Event Loop & libuv",
    question: "Why is `setTimeout(fn, 0)` vs `setImmediate(fn)` order non-deterministic at the top level, yet deterministic inside an I/O callback?",
    answer: "At top level, Node clamps `setTimeout(fn, 0)` to `1 ms` internally. If process startup reaches the Timers phase in <1 ms, Timers has nothing ready yet and the loop moves to Poll -> Check (`setImmediate` runs first); if startup takes >=1 ms, `setTimeout` runs first. Inside an `fs.readFile` callback, you are already in the **Poll** phase, so the very next phase is always **Check** (`setImmediate`), making `setImmediate` always fire before `setTimeout(..., 0)`.",
    code: `import fs from "node:fs";

fs.readFile(import.meta.filename, () => {
  setTimeout(() => console.log("timeout"), 0);
  setImmediate(() => console.log("immediate"));
});
// Always logs: "immediate" then "timeout"`,
    language: "javascript",
    keyTakeaway: "Inside I/O callbacks (Poll phase), `setImmediate` always executes before `setTimeout(fn, 0)` because Check follows Poll."
  },
  {
    id: "nodejs-hard-004",
    number: 4,
    topic: "Event Loop & libuv",
    question: "How does the Poll phase determine how long to block waiting for I/O?",
    answer: "If the Poll queue is non-empty, `libuv` executes callbacks synchronously until the queue drains or a hard system limit is hit. If the Poll queue is empty: if `setImmediate` scripts are scheduled, Poll ends immediately and moves to Check; otherwise, Poll blocks waiting for OS I/O events up to the earliest expiring timer threshold, then wraps around to Timers.",
    keyTakeaway: "The Poll phase is where Node blocks for I/O—unless `setImmediate` is queued or the nearest timer is about to expire."
  },
  {
    id: "nodejs-hard-005",
    number: 5,
    topic: "Event Loop & libuv",
    question: "Why can recursive `process.nextTick()` starve I/O and timers, whereas recursive `setImmediate()` does not?",
    answer: "Because Node drains the **entire** `process.nextTick` queue before allowing the event loop to advance to Poll or Timers, a function that schedules itself via `process.nextTick()` creates an infinite loop within the current turn and starves all I/O. Recursive `setImmediate()` schedules the next call for the **next** Check phase, letting Poll process incoming I/O in between.",
    code: `// Safe cooperative yielding (allows I/O between steps):
function processChunked(items, i = 0) {
  if (i >= items.length) return;
  doWork(items[i]);
  setImmediate(() => processChunked(items, i + 1));
}`,
    language: "javascript",
    keyTakeaway: "Use `setImmediate()` to yield long loops to I/O; recursive `process.nextTick()` starves the event loop."
  },
  {
    id: "nodejs-hard-006",
    number: 6,
    topic: "Event Loop & libuv",
    question: "What is `UV_THREADPOOL_SIZE`, what is its default and maximum, and which Node APIs use it?",
    answer: "`UV_THREADPOOL_SIZE` controls the number of background worker threads in `libuv`'s thread pool (default `4`, maximum `1024`). It is used for APIs lacking portable non-blocking OS syscalls: all async `node:fs` operations, `dns.lookup()`, `crypto.pbkdf2`/`scrypt`/`randomBytes` (async), and `zlib` compression. Network I/O (`net`, `http`, `https`, `dns.resolve`) does **not** use the thread pool.",
    code: `UV_THREADPOOL_SIZE=16 node server.js`,
    language: "bash",
    keyTakeaway: "Increase `UV_THREADPOOL_SIZE` (up to 1024, set before first pool use) for heavy `fs`, `crypto`, `zlib`, or `dns.lookup` workloads."
  },
  {
    id: "nodejs-hard-007",
    number: 7,
    topic: "Event Loop & libuv",
    question: "Why can `dns.lookup()` bottleneck an entire Node.js server under load, while `dns.resolve4()` does not?",
    answer: "`dns.lookup()` calls libc's synchronous `getaddrinfo()` inside the `libuv` thread pool (default 4 threads). Under high outbound traffic or slow DNS timeouts, 4 slow `dns.lookup` calls saturate the entire `libuv` thread pool, stalling unrelated `fs.readFile` and `crypto.scrypt` calls too. `dns.resolve4()` uses `c-ares` non-blocking UDP sockets directly on the event loop without touching the thread pool.",
    code: `import dns from "node:dns/promises";

// Uses libuv thread pool (4 threads by default):
await dns.lookup("api.example.com");

// Uses c-ares non-blocking UDP on the event loop directly:
await dns.resolve4("api.example.com");`,
    language: "javascript",
    keyTakeaway: "Slow `dns.lookup()` calls can exhaust the shared `libuv` thread pool and stall `fs` and `crypto`."
  },
  {
    id: "nodejs-hard-008",
    number: 8,
    topic: "Event Loop & libuv",
    question: "How does `libuv` achieve non-blocking network I/O on Linux, macOS, and Windows without one thread per socket?",
    answer: "`libuv` delegates TCP/UDP socket readiness to kernel-level I/O multiplexing facilities: `epoll` on Linux, `kqueue` on macOS/BSD, and I/O Completion Ports (`IOCP`) on Windows. Thousands of open sockets are registered with the kernel, which notifies `libuv` in `O(ready)` only when sockets actually become readable or writable.",
    keyTakeaway: "Network sockets scale to tens of thousands of connections via OS kernel multiplexing (`epoll`/`kqueue`/`IOCP`), not thread-pool threads."
  },
  {
    id: "nodejs-hard-009",
    number: 9,
    topic: "Event Loop & libuv",
    question: "Why does `UV_THREADPOOL_SIZE` sometimes seem ignored if set inside JavaScript via `process.env.UV_THREADPOOL_SIZE = 16`?",
    answer: "`libuv` initializes its thread pool once when the first thread-pool task runs (often during ESM loading or startup `fs`/`crypto` calls). Setting `process.env.UV_THREADPOOL_SIZE` after that point has no effect. Always set `UV_THREADPOOL_SIZE` in the shell/container environment before launching `node`, or as the very first line before imports.",
    keyTakeaway: "Configure `UV_THREADPOOL_SIZE` in the process environment before `node` starts so `libuv` sizes the pool at initialization."
  },
  {
    id: "nodejs-hard-010",
    number: 10,
    topic: "Event Loop & libuv",
    question: "What does `performance.eventLoopUtilization()` measure, and why is it better than CPU % alone for Node saturation?",
    answer: "`performance.eventLoopUtilization()` (from `node:perf_hooks`) returns `{ idle, active, utilization }` measuring the ratio of time the event loop spent actively executing JS/callbacks versus idling in `libuv` Poll. An ELU approaching `0.8–1.0` proves the single JS thread is saturated even on an 8-core machine where OS CPU usage shows only `12.5%`.",
    code: `import { performance } from "node:perf_hooks";

let prev = performance.eventLoopUtilization();
setInterval(() => {
  const diff = performance.eventLoopUtilization(prev);
  prev = performance.eventLoopUtilization();
  console.log("ELU:", diff.utilization.toFixed(2));
}, 5000).unref();`,
    language: "javascript",
    keyTakeaway: "Event Loop Utilization (`ELU`) accurately detects single-thread saturation that aggregate multi-core CPU metrics hide."
  },
  {
    id: "nodejs-hard-011",
    number: 11,
    topic: "Event Loop & libuv",
    question: "How do you measure event loop lag/delay percentiles in production with `monitorEventLoopDelay()`?",
    answer: "`monitorEventLoopDelay({ resolution })` from `node:perf_hooks` attaches a high-resolution histogram inside C++ that measures how late a scheduled timer fires compared to its target delay. Inspecting `.percentile(99)` or `.max` (in nanoseconds) reveals synchronous JS stalls, heavy GC pauses, or ReDoS freezes.",
    code: `import { monitorEventLoopDelay } from "node:perf_hooks";

const h = monitorEventLoopDelay({ resolution: 20 });
h.enable();
setInterval(() => {
  console.log(\`p99 lag: \${(h.percentile(99) / 1e6).toFixed(2)} ms\`);
  h.reset();
}, 10_000).unref();`,
    language: "javascript",
    keyTakeaway: "`monitorEventLoopDelay` tracks p99 event loop lag in nanoseconds to surface synchronous blocking and GC pauses."
  },
  {
    id: "nodejs-hard-012",
    number: 12,
    topic: "Event Loop & libuv",
    question: "What is the difference between `process.on('beforeExit')` and `process.on('exit')`?",
    answer: "`'beforeExit'` fires when Node empties its event loop and has no additional work scheduled—so listeners **can** still schedule async work (e.g., flushing analytics) to keep the process alive. `'exit'` fires right before the process terminates immediately after the loop stops (or on `process.exit()`), so listeners **must** run synchronously only; async calls inside `'exit'` are ignored.",
    code: `process.on("beforeExit", async () => {
  await flushMetricsOnce(); // Allowed here
});
process.on("exit", (code) => {
  console.log("Synchronous exit code:", code);
});`,
    language: "javascript",
    keyTakeaway: "Async cleanup works in `'beforeExit'` (not triggered by `process.exit()`); `'exit'` allows only synchronous code."
  },
  {
    id: "nodejs-hard-013",
    number: 13,
    topic: "Event Loop & libuv",
    question: "What happens if you pass a delay larger than `2147483647` ms (~24.8 days) to `setTimeout()`?",
    answer: "Node.js stores timer delays internally as a 32-bit signed integer. Any timeout exceeding `2,147,483,647` ms overflows (`TimeoutOverflowWarning`) and falls back to `1 ms`, causing the callback to fire immediately instead of weeks later.",
    keyTakeaway: "`setTimeout` delays are capped at a 32-bit signed max (`~24.8 days`); larger values overflow to `1 ms`."
  },
  {
    id: "nodejs-hard-014",
    number: 14,
    topic: "Event Loop & libuv",
    question: "How does `process.getActiveResourcesInfo()` help debug why a Node.js process refuses to exit?",
    answer: "When a script or test suite hangs after finishing work, `process.getActiveResourcesInfo()` (Node 17.3+) returns an array of resource types currently keeping the event loop alive (e.g., `['Timeout', 'TCPSocketWrap', 'FSReqCallback']`), pinpointing leaked timers, DB sockets, or open servers.",
    code: `console.log("Active handles:", process.getActiveResourcesInfo());`,
    language: "javascript",
    keyTakeaway: "Use `process.getActiveResourcesInfo()` to identify leaked timers or sockets keeping the event loop alive."
  },
  {
    id: "nodejs-hard-015",
    number: 15,
    topic: "Event Loop & libuv",
    question: "In what exact order do `setImmediate`, `setTimeout(0)`, `process.nextTick`, and `Promise.resolve().then` run in a top-level script?",
    answer: "After synchronous code finishes, Node drains `process.nextTick` first, then Promise microtasks, before entering the event loop phases where `setTimeout(0)` (Timers) and `setImmediate` (Check) run (with `setTimeout(0)` vs `setImmediate` order dependent on the 1 ms timer threshold).",
    code: `setImmediate(() => console.log("D: immediate"));
setTimeout(() => console.log("C: timeout"), 0);
Promise.resolve().then(() => console.log("B: promise"));
process.nextTick(() => console.log("A: nextTick"));
// Always prints A, then B, before C and D`,
    language: "javascript",
    keyTakeaway: "Synchronous -> `nextTick` -> Promise microtasks -> event loop phases (Timers / Poll / Check)."
  },
  {
    id: "nodejs-hard-016",
    number: 16,
    topic: "Event Loop & libuv",
    question: "Why is `process.nextTick()` discouraged in new userland code compared to `queueMicrotask()`?",
    answer: "The Node.js team recommends `queueMicrotask()` for standard microtask scheduling because it is cross-platform (Web standard) and integrates predictably with the JS microtask queue, whereas `process.nextTick()` is Node-specific, runs ahead of Promise microtasks, and is much easier to misuse into starving I/O. Keep `nextTick` mainly for library internals ensuring event emitters fire after constructors.",
    keyTakeaway: "Prefer standard `queueMicrotask()` over `process.nextTick()` unless you specifically need Node's pre-microtask timing."
  },
  {
    id: "nodejs-hard-017",
    number: 17,
    topic: "Event Loop & libuv",
    question: "How does `libuv` optimize scheduling many `setTimeout` timers with identical delays?",
    answer: "Node groups timers with the same duration into linked-list buckets inside a min-heap (or timing-wheel-like structure keyed by expiration timestamp) rather than creating an independent OS/libuv handle for every `setTimeout` call, keeping millions of HTTP request timeouts lightweight.",
    keyTakeaway: "Node coalesces JS timers by duration into shared `libuv` timer structures to avoid per-timer OS handle overhead."
  },
  {
    id: "nodejs-hard-018",
    number: 18,
    topic: "Event Loop & libuv",
    question: "What runs in the `Pending Callbacks` and `Close Callbacks` phases of `libuv`?",
    answer: "**Pending Callbacks** executes I/O callbacks deferred to the next loop iteration by the OS, such as certain TCP errors (`ECONNREFUSED` on some Unix kernels). **Close Callbacks** runs cleanup callbacks when handles close abruptly via `socket.destroy()` or `stream.destroy()`, emitting `'close'` events.",
    keyTakeaway: "Pending Callbacks handles deferred OS error callbacks; Close Callbacks runs `'close'` events for destroyed handles."
  },
  {
    id: "nodejs-hard-019",
    number: 19,
    topic: "Advanced Streams & Backpressure",
    question: "Explain stream backpressure mechanics in Node.js from producer to consumer.",
    answer: "Backpressure prevents a fast producer (e.g., reading from fast NVMe disk) from overwhelming a slow consumer (e.g., writing to a throttled TCP client) and exhausting RAM. When the `Writable`'s internal buffer reaches `highWaterMark`, `.write()` returns `false`. The producer (or `pipeline()`) pauses reading from the `Readable` until the `Writable` flushes to the OS and emits `'drain'`, at which point reading resumes.",
    keyTakeaway: "Backpressure propagates `write() === false` upstream to pause the `Readable` until `'drain'` fires."
  },
  {
    id: "nodejs-hard-020",
    number: 20,
    topic: "Advanced Streams & Backpressure",
    question: "What are the default `highWaterMark` values for standard streams, `objectMode` streams, and `fs.createReadStream`?",
    answer: "Standard byte streams (`Readable`, `Writable`, `Transform`) default to `16 KiB` (`16384` bytes; note Node 22 raised some stream defaults to `64 KiB` in `getDefaultHighWaterMark()`). `objectMode: true` streams default to `16` objects. `fs.createReadStream()` defaults to `64 KiB` (`65536` bytes) for better disk read throughput.",
    code: `import { getDefaultHighWaterMark } from "node:stream";

console.log("Byte HWM:", getDefaultHighWaterMark(false));
console.log("Object HWM:", getDefaultHighWaterMark(true));`,
    language: "javascript",
    keyTakeaway: "Tune `highWaterMark` to trade memory footprint against syscall batching efficiency; check `getDefaultHighWaterMark()`."
  },
  {
    id: "nodejs-hard-021",
    number: 21,
    topic: "Advanced Streams & Backpressure",
    question: "What happens internally if you ignore `writable.write(chunk)` returning `false` and keep calling `.write()` in a loop?",
    answer: "Node does **not** throw or block—it continues buffering every chunk in the `Writable`'s internal linked list in JavaScript/native heap (`writable.writableLength` grows unboundedly), rapidly driving up RSS memory until the process crashes with Out-Of-Memory (OOM).",
    keyTakeaway: "`highWaterMark` is a soft threshold, not a hard cap; ignoring `write() === false` leads directly to OOM."
  },
  {
    id: "nodejs-hard-022",
    number: 22,
    topic: "Advanced Streams & Backpressure",
    question: "How do `writable.cork()` and `writable.uncork()` improve throughput on TCP or file streams?",
    answer: "`writable.cork()` forces the stream to buffer all subsequent `.write()` calls in memory instead of immediately issuing a kernel `write()` syscall per small chunk. Calling `writable.uncork()` (paired in equal count, often scheduled via `process.nextTick`) flushes the batched data together in a single `writev` syscall, reducing syscall overhead and TCP packet fragmentation.",
    code: `socket.cork();
socket.write(headerBuf);
socket.write(bodyBuf);
process.nextTick(() => socket.uncork());`,
    language: "javascript",
    keyTakeaway: "Use `cork()`/`uncork()` (and `_writev`) to coalesce multiple small writes into a single OS `writev` syscall."
  },
  {
    id: "nodejs-hard-023",
    number: 23,
    topic: "Advanced Streams & Backpressure",
    question: "How do you implement `_writev` on a custom `Writable` stream to process batched chunks?",
    answer: "When a `Writable` is corked (or writes arrive faster than `_write` completes), Node queues them. Implementing `_writev(chunks, callback)` receives an array of `{ chunk, encoding }` objects so your stream can execute one bulk DB insert or single `writev` network call instead of N separate calls.",
    code: `import { Writable } from "node:stream";

const bulkWriter = new Writable({
  objectMode: true,
  write(record, _enc, cb) { insertMany([record]).then(() => cb(), cb); },
  writev(items, cb) {
    insertMany(items.map((i) => i.chunk)).then(() => cb(), cb);
  }
});`,
    language: "javascript",
    keyTakeaway: "Implement `_writev` on custom `Writable` streams to turn bursty writes into efficient bulk operations."
  },
  {
    id: "nodejs-hard-024",
    number: 24,
    topic: "Advanced Streams & Backpressure",
    question: "How do you handle TCP/file chunk boundaries when parsing newline-delimited JSON (NDJSON) in a `Transform` stream?",
    answer: "Never assume one `chunk` equals one line. Maintain a `remainder` string (or `StringDecoder` + buffer) across `_transform` calls, prepend `remainder` to the new chunk, split by `'\\n'`, keep the last incomplete element in `remainder`, push complete parsed lines, and process any final `remainder` inside `_flush`.",
    code: `import { Transform } from "node:stream";

class NdjsonParser extends Transform {
  #tail = "";
  constructor() { super({ readableObjectMode: true }); }
  _transform(chunk, _enc, cb) {
    const lines = (this.#tail + chunk.toString("utf8")).split("\\n");
    this.#tail = lines.pop() ?? "";
    for (const line of lines) if (line) this.push(JSON.parse(line));
    cb();
  }
  _flush(cb) {
    if (this.#tail) this.push(JSON.parse(this.#tail));
    cb();
  }
}`,
    language: "javascript",
    keyTakeaway: "Buffer incomplete trailing bytes across `_transform` chunks and emit the final leftover in `_flush`."
  },
  {
    id: "nodejs-hard-025",
    number: 25,
    topic: "Advanced Streams & Backpressure",
    question: "What does `stream.compose()` do, and how can `pipeline()` use `AsyncGenerator` functions?",
    answer: "`stream.compose(...streams)` combines multiple `Transform` streams (or async generator functions `(source) => async function*`) into a single `Duplex` stream with unified error propagation and cleanup. Similarly, `pipeline()` directly accepts async generators as transforms!",
    code: `import { pipeline } from "node:stream/promises";
import { Readable } from "node:stream";

await pipeline(
  Readable.from(["a", "b", "c"]),
  async function* (source) {
    for await (const ch of source) yield ch.toUpperCase();
  },
  async (source) => {
    for await (const out of source) console.log(out);
  }
);`,
    language: "javascript",
    keyTakeaway: "Async generators plug straight into `stream.pipeline()` and `stream.compose()` with automatic backpressure."
  },
  {
    id: "nodejs-hard-026",
    number: 26,
    topic: "Advanced Streams & Backpressure",
    question: "How does `AbortSignal` work with `stream.pipeline()`?",
    answer: "Passing `{ signal }` as the final options argument to `stream.pipeline(..., { signal })` registers an abort listener. If the signal aborts mid-transfer (e.g., client disconnect or timeout), `pipeline()` destroys all streams in the pipeline with `AbortError` and rejects cleanly without leaving orphaned file handles.",
    code: `import { pipeline } from "node:stream/promises";

await pipeline(readStream, gzip, writeStream, {
  signal: AbortSignal.timeout(10_000)
});`,
    language: "javascript",
    keyTakeaway: "Pass `{ signal }` to `stream.pipeline()` to tear down all chained streams cleanly on timeout or cancellation."
  },
  {
    id: "nodejs-hard-027",
    number: 27,
    topic: "Advanced Streams & Backpressure",
    question: "What is the purpose of the `_construct(callback)` lifecycle method in custom Node.js streams?",
    answer: "`_construct(callback)` runs asynchronously right after the stream constructor returns and delays all `_read`, `_write`, and `_final` calls until `callback(err)` completes. It replaces fragile constructor-time async initialization (like opening a file descriptor or DB cursor) cleanly.",
    code: `import { Writable } from "node:stream";

class DbStream extends Writable {
  _construct(cb) {
    openPool().then((pool) => { this.pool = pool; cb(); }, cb);
  }
}`,
    language: "javascript",
    keyTakeaway: "Use `_construct(cb)` in custom streams to perform async resource initialization before `_read`/`_write` run."
  },
  {
    id: "nodejs-hard-028",
    number: 28,
    topic: "Advanced Streams & Backpressure",
    question: "Why can `autoDestroy: true` (the default since Node 14) and `emitClose: true` prevent resource leaks?",
    answer: "With `autoDestroy: true`, a stream automatically calls `stream.destroy()` on itself once it finishes (`'end'`/`'finish'`) or errors, ensuring `_destroy()` frees underlying file descriptors or sockets. `emitClose: true` guarantees `'close'` is always emitted after destruction even in custom streams.",
    keyTakeaway: "Keep `autoDestroy: true` and implement `_destroy()` in custom streams so native resources always get released."
  },
  {
    id: "nodejs-hard-029",
    number: 29,
    topic: "Advanced Streams & Backpressure",
    question: "What is `Duplex.from()` and how does it simplify building a `Duplex` from separate `Readable` and `Writable` streams?",
    answer: "`Duplex.from({ readable, writable })` (or `Duplex.from(asyncGen)`) wraps an independent pair of `Readable` and `Writable` streams (or Web streams/iterables) into a single Node `Duplex` interface while forwarding destruction and backpressure across both halves.",
    code: `import { Duplex, Readable, Writable } from "node:stream";

const duplex = Duplex.from({
  readable: Readable.from(["hello"]),
  writable: new Writable({ write(chunk, _e, cb) { cb(); } })
});`,
    language: "javascript",
    keyTakeaway: "`Duplex.from({ readable, writable })` composes separate input/output endpoints into one `Duplex` stream."
  },
  {
    id: "nodejs-hard-030",
    number: 30,
    topic: "Advanced Streams & Backpressure",
    question: "Why might `stream.pause()` not immediately stop `'data'` events?",
    answer: "Calling `readable.pause()` stops the underlying resource from pushing *new* chunks once the current synchronous turn or already-buffered chunks drain, or if an async source already queued a chunk in flight. Downstream transforms must tolerate a small number of buffered chunks already in transit.",
    keyTakeaway: "`pause()` halts further pulling, but chunks already queued in buffers or in flight may still arrive briefly."
  },
  {
    id: "nodejs-hard-031",
    number: 31,
    topic: "Advanced Streams & Backpressure",
    question: "How does `socket.setNoDelay(true)` relate to stream latency and Nagle's algorithm?",
    answer: "TCP's Nagle's algorithm buffers small outbound packets until previous packets are ACKed, adding up to ~40–200 ms latency when combined with Delayed ACK. Calling `socket.setNoDelay(true)` disables Nagle's algorithm so `socket.write()` sends small packets immediately—crucial for low-latency RPC, WebSockets, and `http` (Node enables `noDelay` by default on HTTP sockets).",
    code: `import net from "node:net";

const server = net.createServer((socket) => {
  socket.setNoDelay(true); // Flush small RPC frames immediately
});`,
    language: "javascript",
    keyTakeaway: "Disable Nagle's algorithm via `socket.setNoDelay(true)` for low-latency streaming protocols over raw TCP."
  },
  {
    id: "nodejs-hard-032",
    number: 32,
    topic: "Advanced Streams & Backpressure",
    question: "How does `stream.finished()` differ from listening to `'end'` or `'finish'` directly on an HTTP `ServerResponse`?",
    answer: "If a client abruptly closes the TCP connection mid-download, `res` emits `'close'` (with `res.writableFinished === false`) and **never** emits `'finish'`. `stream.finished(res)` handles both normal completion (`'finish'`) and premature socket termination (`'close'`/`'error'`), rejecting on premature close so you can abort upstream DB/file streams.",
    code: `import { finished } from "node:stream/promises";

finished(res).catch((err) => {
  if (err.code === "ERR_STREAM_PREMATURE_CLOSE") upstream.destroy();
});`,
    language: "javascript",
    keyTakeaway: "Use `stream.finished()` (or `pipeline()`) on HTTP responses to catch premature client disconnects cleanly."
  },
  {
    id: "nodejs-hard-033",
    number: 33,
    topic: "Advanced Streams & Backpressure",
    question: "How does Web Streams' `TransformStream` / `WritableStreamDefaultWriter` express backpressure compared to Node streams?",
    answer: "Instead of returning a boolean from `.write()` plus `'drain'`, Web Streams expose `writer.desiredSize` (which drops to `<= 0` when full) and `await writer.ready`, a Promise that resolves once the internal queue drains below `highWaterMark`.",
    code: `const writer = webWritable.getWriter();
await writer.ready; // Waits for backpressure to clear
await writer.write(chunk);`,
    language: "javascript",
    keyTakeaway: "Web Streams signal backpressure via `await writer.ready` and `writer.desiredSize` instead of `write() === false` + `'drain'`."
  },
  {
    id: "nodejs-hard-034",
    number: 34,
    topic: "Cluster & Worker Threads",
    question: "How does the `node:cluster` module scale a Node.js server across multiple CPU cores?",
    answer: "`node:cluster` spawns multiple OS worker processes (via `child_process.fork()` under the hood) that all share the same listening server port (`80`/`3000`). The primary process binds the port (or manages listeners) and distributes incoming connections across N workers—typically `os.availableParallelism()` (Node 18.14+, container-aware CPU count).",
    code: `import cluster from "node:cluster";
import os from "node:os";
import http from "node:http";

if (cluster.isPrimary) {
  for (let i = 0; i < os.availableParallelism(); i++) cluster.fork();
} else {
  http.createServer((_req, res) => res.end(\`Worker \${process.pid}\`)).listen(3000);
}`,
    language: "javascript",
    keyTakeaway: "`node:cluster` runs one independent Node.js process per CPU core sharing a single listening port."
  },
  {
    id: "nodejs-hard-035",
    number: 35,
    topic: "Cluster & Worker Threads",
    question: "How does `cluster` distribute incoming TCP connections across workers on Linux/macOS vs Windows?",
    answer: "On Linux and macOS, Node defaults to **round-robin** (`cluster.SCHED_RR`): the primary process accepts all incoming TCP sockets and passes the file descriptors over IPC to workers in rotation for even load balancing. On Windows, Node defaults to `cluster.SCHED_NONE`, letting the OS kernel schedule across shared socket handles (which can be less balanced).",
    keyTakeaway: "`cluster` uses primary-managed round-robin scheduling on POSIX (`SCHED_RR`) and OS scheduling on Windows (`SCHED_NONE`)."
  },
  {
    id: "nodejs-hard-036",
    number: 36,
    topic: "Cluster & Worker Threads",
    question: "Why do stateful features like WebSockets (Socket.IO) or in-memory sessions break under `node:cluster`?",
    answer: "Each `cluster` worker is a completely separate OS process with its own V8 heap—workers cannot share JavaScript `Map`s or session state in memory. Furthermore, round-robin connection distribution can route HTTP long-polling or reconnects to a different worker. Fix this with external shared state (Redis pub/sub + session store) and sticky sessions if using polling fallbacks.",
    keyTakeaway: "Cluster workers do not share memory; externalize sessions and pub/sub state (e.g., Redis) across workers."
  },
  {
    id: "nodejs-hard-037",
    number: 37,
    topic: "Cluster & Worker Threads",
    question: "How does `node:worker_threads` differ architecturally from `node:cluster` and `child_process`?",
    answer: "`cluster` and `child_process` launch **separate OS processes** with separate memory spaces and communicate via IPC serialization. `worker_threads` runs multiple **OS threads inside the same process**, each with its own V8 isolate and event loop, capable of zero-copy `ArrayBuffer` transfers and shared memory via `SharedArrayBuffer`.",
    keyTakeaway: "Use `worker_threads` for CPU-bound JS/Wasm computation inside one process; use `cluster` (or container replicas) for scaling HTTP I/O across cores."
  },
  {
    id: "nodejs-hard-038",
    number: 38,
    topic: "Cluster & Worker Threads",
    question: "Why is spawning a `new Worker()` per incoming HTTP request an antipattern, and what should you do instead?",
    answer: "Creating a new `Worker` spins up a brand-new V8 isolate, parses modules, and initializes an event loop—costing tens of milliseconds and ~10–30 MB of RAM each, which will OOM under traffic spikes. Instead, maintain a fixed-size **Worker Pool** (sized near `os.availableParallelism()`) with a bounded task queue (e.g., `piscina`).",
    keyTakeaway: "Reuse a bounded Worker Thread pool rather than spawning a fresh `Worker` per request."
  },
  {
    id: "nodejs-hard-039",
    number: 39,
    topic: "Cluster & Worker Threads",
    question: "How do you avoid copying large binary payloads when passing data to a `Worker` thread?",
    answer: "By default, `worker.postMessage(data)` uses the Structured Clone algorithm to deep-copy `data`. Passing an `ArrayBuffer` (or `TypedArray.buffer`) in the second `transferList` argument transfers ownership in O(1) zero-copy time—the sender's buffer immediately becomes detached (byteLength 0) so only one thread owns it.",
    code: `import { Worker } from "node:worker_threads";

const buf = new Uint8Array(1024 * 1024);
const worker = new Worker("./hash-worker.js");
worker.postMessage(buf, [buf.buffer]); // Zero-copy ownership transfer!`,
    language: "javascript",
    keyTakeaway: "Pass `ArrayBuffer`s in `postMessage(msg, [buf.buffer])` `transferList` for O(1) zero-copy transfers."
  },
  {
    id: "nodejs-hard-040",
    number: 40,
    topic: "Cluster & Worker Threads",
    question: "How do `SharedArrayBuffer` and `Atomics` enable lock-free shared memory between `worker_threads`?",
    answer: "`SharedArrayBuffer` allocates a raw memory buffer visible to multiple workers simultaneously without copying or transferring. Because concurrent writes cause data races, the global `Atomics` object provides atomic read-modify-write operations (`Atomics.add`, `Atomics.compareExchange`) and thread sleep/wakeup primitives (`Atomics.wait`, `Atomics.notify`).",
    code: `const sab = new SharedArrayBuffer(4);
const view = new Int32Array(sab);
// Safe concurrent increment across threads:
Atomics.add(view, 0, 1);`,
    language: "javascript",
    keyTakeaway: "Pair `SharedArrayBuffer` with `Atomics` operations for race-free shared counters or ring buffers across threads."
  },
  {
    id: "nodejs-hard-041",
    number: 41,
    topic: "Cluster & Worker Threads",
    question: "Why must you never call `Atomics.wait()` on the main Node.js event loop thread?",
    answer: "`Atomics.wait()` synchronously blocks the calling thread until `Atomics.notify()` is invoked or a timeout expires. Calling it on a Worker thread is fine, but calling it on the main browser/Node event loop blocks everything (or throws in browsers); use `Atomics.waitAsync()` if the main thread needs to wait non-blockingly.",
    code: `// Safe on main event loop thread:
const { async, value } = Atomics.waitAsync(int32View, 0, 0);
if (async) await value;`,
    language: "javascript",
    keyTakeaway: "Use `Atomics.wait()` only inside `Worker` threads; use `Atomics.waitAsync()` on the main event loop."
  },
  {
    id: "nodejs-hard-042",
    number: 42,
    topic: "Cluster & Worker Threads",
    question: "How do `MessageChannel` and `MessagePort` let two `Worker` threads talk directly without routing through the main thread?",
    answer: "Create `const { port1, port2 } = new MessageChannel()` on the main thread, transfer `port1` to Worker A and `port2` to Worker B via `postMessage(..., [port])`. Once transferred, Worker A and Worker B exchange messages directly over the channel without waking the main thread.",
    code: `import { MessageChannel, Worker } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
workerA.postMessage({ port: port1 }, [port1]);
workerB.postMessage({ port: port: port2 }, [port2]);`,
    language: "javascript",
    keyTakeaway: "Transfer `MessageChannel` ports to let two workers communicate directly without main-thread hops."
  },
  {
    id: "nodejs-hard-043",
    number: 43,
    topic: "Cluster & Worker Threads",
    question: "What does `resourceLimits` do when creating a `new Worker()`?",
    answer: "Passing `resourceLimits: { maxOldGenerationSizeMb, maxYoungGenerationSizeMb, codeRangeSizeMb }` caps a worker isolate's V8 heap independently of the main thread. If a buggy or untrusted worker hits its memory cap, only that worker terminates with `ERR_WORKER_OUT_OF_MEMORY` instead of crashing the whole Node process.",
    code: `const worker = new Worker("./job.js", {
  resourceLimits: { maxOldGenerationSizeMb: 128 }
});`,
    language: "javascript",
    keyTakeaway: "Set `resourceLimits` on `Worker` threads to isolate per-worker V8 heap explosions from the main process."
  },
  {
    id: "nodejs-hard-044",
    number: 44,
    topic: "Cluster & Worker Threads",
    question: "How do `isMainThread`, `parentPort`, and `workerData` structure a single-file Worker module?",
    answer: "`isMainThread` is `true` in the main thread and `false` inside a `Worker`. A worker receives initial startup data via `workerData` (cloned at creation) and communicates back to its creator via `parentPort.postMessage()` / `parentPort.on('message')`.",
    code: `import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";

if (isMainThread) {
  const w = new Worker(new URL(import.meta.url), { workerData: { n: 40 } });
  w.on("message", (res) => console.log("Result:", res));
} else {
  parentPort.postMessage(workerData.n * 2);
}`,
    language: "javascript",
    keyTakeaway: "`isMainThread`, `workerData`, and `parentPort` allow clean bidirectional worker startup and messaging."
  },
  {
    id: "nodejs-hard-045",
    number: 45,
    topic: "Cluster & Worker Threads",
    question: "What does `os.availableParallelism()` do better than `os.cpus().length` inside Docker/Kubernetes?",
    answer: "On Linux containers with CPU quotas (e.g., `2` vCPUs assigned on a `64`-core host), `os.cpus().length` still reports `64`, causing apps to over-spawn `64` cluster/worker threads and thrash CPU throttles. `os.availableParallelism()` (Node 18.14+) respects container CPU cgroup quotas to return the real usable concurrency (`2`).",
    code: `import os from "node:os";

const workers = Math.max(1, os.availableParallelism());`,
    language: "javascript",
    keyTakeaway: "Use `os.availableParallelism()` instead of `os.cpus().length` when sizing `cluster` or `worker_threads` pools in containers."
  },
  {
    id: "nodejs-hard-046",
    number: 46,
    topic: "Cluster & Worker Threads",
    question: "Why is `node:vm` (`vm.runInNewContext`) NOT a safe security sandbox for running untrusted user JavaScript?",
    answer: "The `node:vm` docs explicitly warn: `vm` is **not** a security mechanism. Untrusted code inside `vm` runs in the same V8 process and can escape the context via prototype-chain traversal (e.g., `this.constructor.constructor('return process')()`), trigger infinite loops blocking the single event loop, or exhaust heap memory. Use separate OS containers, `isolated-vm`, or Wasm/WebAssembly sandboxes instead.",
    keyTakeaway: "Never run untrusted code in `node:vm`; it can escape via prototype chains and shares the process heap and event loop."
  },
  {
    id: "nodejs-hard-047",
    number: 47,
    topic: "Cluster & Worker Threads",
    question: "What happens when `worker.terminate()` is called on a `Worker` thread?",
    answer: "`worker.terminate()` stops all JavaScript execution inside that worker thread as soon as possible and returns a Promise that resolves with the worker's exit code (typically `1`). Pending async I/O or `finally` blocks inside the worker will not finish; prefer sending a graceful shutdown message via `postMessage` when cleanups matter.",
    keyTakeaway: "`worker.terminate()` forcefully aborts the worker isolate; send a stop message first if cleanup is required."
  },
  {
    id: "nodejs-hard-048",
    number: 48,
    topic: "Cluster & Worker Threads",
    question: "In Kubernetes or ECS, why do many production teams run 1 single-threaded Node process per container instead of `node:cluster`?",
    answer: "Running 1 Node process per container (with multiple container replicas scheduled by Kubernetes) aligns with container CPU/memory cgroup limits, simplifies health checks (`/healthz`), avoids in-process primary-worker management overhead, and lets the orchestrator handle rolling updates and auto-scaling uniformly.",
    keyTakeaway: "Prefer one Node process per container when using Kubernetes/ECS; use `node:cluster` on bare-metal VMs."
  },
  {
    id: "nodejs-hard-049",
    number: 49,
    topic: "Cluster & Worker Threads",
    question: "Why can't you send a function, class instance with methods, or `Error` stack faithfully across `worker_threads` `postMessage`?",
    answer: "`postMessage` uses the HTML Structured Clone algorithm, which throws a `DataCloneError` on functions, Symbols, and DOM/native handles, and strips custom class prototypes (reconstructing plain objects). Serialize plain data DTOs or use `v8.serialize` / custom reconstruction on the receiving side.",
    keyTakeaway: "`postMessage` uses Structured Clone—functions throw `DataCloneError` and custom class prototypes are stripped."
  },
  {
    id: "nodejs-hard-050",
    number: 50,
    topic: "Cluster & Worker Threads",
    question: "How do you handle a crashing worker automatically in `node:cluster` without falling into a fork-bomb loop?",
    answer: "Listen to `cluster.on('exit', (worker, code, signal) => ...)` and fork a replacement only when `!worker.exitedAfterDisconnect` (meaning it crashed unexpectedly rather than during graceful shutdown). Rate-limit or add exponential backoff if workers crash immediately on startup so you don't spin up infinite failing processes.",
    code: `cluster.on("exit", (worker) => {
  if (!worker.exitedAfterDisconnect) {
    setTimeout(() => cluster.fork(), 1000);
  }
});`,
    language: "javascript",
    keyTakeaway: "Respawn crashed `cluster` workers only when `!worker.exitedAfterDisconnect` and throttle restarts."
  },
  {
    id: "nodejs-hard-051",
    number: 51,
    topic: "AsyncLocalStorage & Context",
    question: "What problem does `AsyncLocalStorage` (`node:async_hooks`) solve in Node.js?",
    answer: "`AsyncLocalStorage` provides async-safe, request-scoped context propagation (similar to thread-local storage in multi-threaded languages). Wrapping a request in `als.run(store, fn)` makes `als.getStore()` return that request's store across `await`s, timers, Promises, and callbacks without passing `req` or `traceId` through every function signature.",
    code: `import { AsyncLocalStorage } from "node:async_hooks";

const als = new AsyncLocalStorage();
export const getRequestId = () => als.getStore()?.requestId;

app.use((req, _res, next) => {
  als.run({ requestId: crypto.randomUUID() }, next);
});`,
    language: "javascript",
    keyTakeaway: "`AsyncLocalStorage` propagates request-scoped context (trace IDs, tenant, DB tx) across async boundaries without prop-drilling."
  },
  {
    id: "nodejs-hard-052",
    number: 52,
    topic: "AsyncLocalStorage & Context",
    question: "Why is `als.run(store, callback)` generally safer than `als.enterWith(store)`?",
    answer: "`als.run(store, fn)` strictly scopes `store` to `fn` and all async continuations spawned inside `fn`, restoring the previous context once `fn` returns. `als.enterWith(store)` mutates the **current** execution frame for the rest of the current synchronous turn and everything spawned afterward—which can unexpectedly leak context into sibling callers or outer middleware if misused.",
    keyTakeaway: "Prefer `als.run(store, fn)` for clear lexical scoping; reserve `als.enterWith()` for framework boundaries with no callback wrapper."
  },
  {
    id: "nodejs-hard-053",
    number: 53,
    topic: "AsyncLocalStorage & Context",
    question: "How can legacy callback-based pools (like custom queues or older DB drivers) break `AsyncLocalStorage` context, and how do you fix it?",
    answer: "If a connection pool initializes a persistent callback/emitter outside a request and later invokes a queued request callback on that internal async chain, `als.getStore()` sees the pool's creation context (usually `undefined`), losing the request's store. Fix it by capturing the current context with `AsyncLocalStorage.snapshot()` or `AsyncResource.bind(callback)` before enqueueing.",
    code: `import { AsyncLocalStorage } from "node:async_hooks";

function enqueueWithContext(queue, task) {
  const runInCtx = AsyncLocalStorage.snapshot();
  queue.push(() => runInCtx(task));
}`,
    language: "javascript",
    keyTakeaway: "Use `AsyncLocalStorage.snapshot()` or `AsyncResource.bind()` when passing callbacks into long-lived shared pools."
  },
  {
    id: "nodejs-hard-054",
    number: 54,
    topic: "AsyncLocalStorage & Context",
    question: "How does `AsyncLocalStorage` performance in Node 16+ compare to raw `async_hooks.createHook()`?",
    answer: "Raw `async_hooks.createHook({ init, before, after, destroy })` fires JS hooks on every Promise and async resource creation, adding heavy overhead. Starting in Node 16.2+ (and further optimized in Node 20/22 via V8's `AsyncContextFrame`), `AsyncLocalStorage` bypasses JS `init` hooks for Promises and imposes minimal overhead.",
    keyTakeaway: "Never use low-level `async_hooks.createHook` in production; `AsyncLocalStorage` uses fast native V8 context tracking."
  },
  {
    id: "nodejs-hard-055",
    number: 55,
    topic: "AsyncLocalStorage & Context",
    question: "How do `EventEmitter`s interact with `AsyncLocalStorage`?",
    answer: "When an `EventEmitter` emits an event inside an `als.run()` context, listeners run synchronously with that emitter call's `AsyncLocalStorage` store—**not** the store active when `.on()` was registered. If you need a listener to run in its registration-time context, wrap it with `AsyncLocalStorage.snapshot()`.",
    keyTakeaway: "`EventEmitter` listeners inherit the `emit()` caller's `AsyncLocalStorage` context unless bound with `snapshot()`."
  },
  {
    id: "nodejs-hard-056",
    number: 56,
    topic: "AsyncLocalStorage & Context",
    question: "How can `AsyncLocalStorage` simplify database transactions across service/repository layers?",
    answer: "A `withTransaction(fn)` helper opens a DB transaction, calls `txStorage.run(txClient, fn)`, and commits/rolls back automatically. Any repository function inside `fn` checks `txStorage.getStore() ?? pool`, seamlessly joining the active transaction without threading `tx` through every method signature.",
    code: `async function runInTx(fn) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await txAls.run(client, fn);
    await client.query("COMMIT");
    return result;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}`,
    language: "javascript",
    keyTakeaway: "`AsyncLocalStorage` lets repository helpers auto-enlist in active DB transactions cleanly."
  },
  {
    id: "nodejs-hard-057",
    number: 57,
    topic: "AsyncLocalStorage & Context",
    question: "What does `als.exit(callback)` do?",
    answer: "`als.exit(fn)` temporarily clears the current `AsyncLocalStorage` store while executing `fn` (and any async work created inside `fn`). This prevents request-specific context (like an HTTP request's auth store) from leaking into a singleton background cache warm-up triggered during a request.",
    code: `als.run({ reqId: "r1" }, () => {
  als.exit(() => {
    console.log(als.getStore()); // undefined inside exit()
  });
});`,
    language: "javascript",
    keyTakeaway: "Use `als.exit(fn)` when spawning background/singleton tasks from a request so request context does not leak."
  },
  {
    id: "nodejs-hard-058",
    number: 58,
    topic: "AsyncLocalStorage & Context",
    question: "Why should you avoid mutating the object returned by `als.getStore()` if multiple concurrent sub-tasks share it?",
    answer: "Although `als.run({ ... }, fn)` creates a separate store per request, concurrent `Promise.all` branches *within* the same request share the exact same store object reference. Mutating `store.step = 'A'` in parallel branches causes race conditions; either keep stores immutable or spawn child `als.run({ ...als.getStore(), step: 'A' }, ...)` contexts.",
    keyTakeaway: "Keep `AsyncLocalStorage` store objects immutable or fork a new `als.run()` per parallel branch."
  },
  {
    id: "nodejs-hard-059",
    number: 59,
    topic: "AsyncLocalStorage & Context",
    question: "What is `AsyncResource` (`node:async_hooks`) used for when integrating native C++ addons or custom batching loaders?",
    answer: "`AsyncResource` lets library authors explicitly track custom async operations (such as a C++ thread callback or a `DataLoader` batch tick) by associating creation time with `new AsyncResource('MyOp')` and executing callbacks via `resource.runInAsyncScope(fn, thisArg, ...args)` so `AsyncLocalStorage` and APM tracers stay intact.",
    code: `import { AsyncResource } from "node:async_hooks";

class CustomTask extends AsyncResource {
  constructor() { super("CustomTask"); }
  finish(cb, result) { this.runInAsyncScope(cb, null, result); }
}`,
    language: "javascript",
    keyTakeaway: "Use `AsyncResource.runInAsyncScope` in custom async queues or native callbacks to preserve `AsyncLocalStorage` propagation."
  },
  {
    id: "nodejs-hard-060",
    number: 60,
    topic: "V8 Internals & Memory",
    question: "How does V8 organize the JavaScript heap, and how do Scavenge (Minor GC) and Mark-Sweep-Compact (Major GC) work?",
    answer: "V8 divides the heap primarily into **New Space (Young Generation)**—split into two small semi-spaces (`From-Space` and `To-Space`) for short-lived objects—and **Old Space (Old Generation)** for long-lived objects. **Scavenge (Minor GC)** runs frequently and very fast using Cheney's copying algorithm between semi-spaces; objects surviving two scavenges are promoted to Old Space. **Mark-Sweep-Compact (Major GC)** runs less often on Old Space, marking reachable graphs, sweeping dead memory, and compacting fragmented pages.",
    keyTakeaway: "Most objects die young in V8's fast Scavenge (New Space); survivors promote to Old Space where Major GC is costlier."
  },
  {
    id: "nodejs-hard-061",
    number: 61,
    topic: "V8 Internals & Memory",
    question: "What do each of the 5 fields in `process.memoryUsage()` (`rss`, `heapTotal`, `heapUsed`, `external`, `arrayBuffers`) represent?",
    answer: "`rss` (Resident Set Size) is total physical RAM mapped to the process (code, stack, V8 heap, C++ buffers). `heapTotal` is total memory V8 has reserved for JS objects; `heapUsed` is how much of that V8 heap is currently live. `external` is memory used by C++ objects bound to V8 JS wrappers. `arrayBuffers` (a subset of `external`) tracks `ArrayBuffer`, `SharedArrayBuffer`, and `Buffer` allocations.",
    code: `const { rss, heapTotal, heapUsed, external, arrayBuffers } = process.memoryUsage();
console.log({ rss, heapTotal, heapUsed, external, arrayBuffers });`,
    language: "javascript",
    keyTakeaway: "High `rss` with low `heapUsed` points to native C++ addons or `Buffer`/`ArrayBuffer` leaks in `external`."
  },
  {
    id: "nodejs-hard-062",
    number: 62,
    topic: "V8 Internals & Memory",
    question: "How do `--max-old-space-size` and container memory limits interact in Node.js?",
    answer: "Since Node 12+, V8 inspects Linux cgroup memory limits to pick a default `--max-old-space-size` (~50–75% of container RAM on small containers, or ~4 GB on larger hosts). However, `--max-old-space-size` only bounds V8's **JS heap**, not `rss` (`Buffer`s, C++ addons, worker threads). Leaving headroom (e.g., setting `--max-old-space-size=1536` in a 2 GiB container) prevents the Linux OOM killer (`SIGKILL`, exit 137) from killing the container before V8 GC runs.",
    code: `node --max-old-space-size=1536 dist/server.js`,
    language: "bash",
    keyTakeaway: "Leave headroom between `--max-old-space-size` and container RAM limits for `Buffer`s, native code, and RSS overhead."
  },
  {
    id: "nodejs-hard-063",
    number: 63,
    topic: "V8 Internals & Memory",
    question: "How do you diagnose a production memory leak using the 3-heap-snapshot technique?",
    answer: "Connect via `--inspect` (or trigger `v8.writeHeapSnapshot()` programmatically in a controlled way). Take Snapshot 1 after warmup, run the suspected traffic/workload, take Snapshot 2, run the workload again, and take Snapshot 3. In Chrome DevTools Memory tab, compare Snapshot 3 against Snapshot 1/2 using **'Objects allocated between Snapshot 1 and 2'** and inspect the **Retainers** tree to find what global/closure holds the leaked objects.",
    code: `import v8 from "node:v8";

// Writes a .heapsnapshot file on demand (pauses main thread briefly!)
const filename = v8.writeHeapSnapshot();
console.log("Wrote snapshot:", filename);`,
    language: "javascript",
    keyTakeaway: "Use Chrome DevTools' 3-snapshot comparison and Retainers view to trace which reference keeps leaked objects alive."
  },
  {
    id: "nodejs-hard-064",
    number: 64,
    topic: "V8 Internals & Memory",
    question: "Why does taking `v8.writeHeapSnapshot()` in production require caution?",
    answer: "Generating a heap snapshot synchronously freezes the Node.js event loop while walking the entire V8 heap, and temporarily spikes memory (and disk I/O for a multi-hundred-MB `.heapsnapshot` file). Trigger it only on a single drained/canary instance or use `--heapsnapshot-near-heap-limit=1` / sampling `--heap-prof` instead.",
    keyTakeaway: "`v8.writeHeapSnapshot()` blocks the event loop; prefer `--heap-prof` sampling or canary-only snapshots in production."
  },
  {
    id: "nodejs-hard-065",
    number: 65,
    topic: "V8 Internals & Memory",
    question: "What is the difference between Shallow Size and Retained Size in a V8 heap snapshot?",
    answer: "**Shallow Size** is the memory held directly by the object itself (its own fields/slots). **Retained Size** is the total memory that would be freed by GC if that object were deleted (including all child objects reachable *only* through it). Always sort by Retained Size when hunting memory leaks.",
    keyTakeaway: "Sort heap snapshots by **Retained Size** to locate root owners holding large subgraphs in memory."
  },
  {
    id: "nodejs-hard-066",
    number: 66,
    topic: "V8 Internals & Memory",
    question: "How can JavaScript closures silently leak huge objects even when a small inner function doesn't reference them?",
    answer: "In V8, all inner functions created within the same outer lexical scope share a single **Context** object. If Function A captures a 10 MB `bigBuffer` and stays idle, while long-lived Function B (e.g., an interval or event listener) is defined in the same outer function without touching `bigBuffer`, Function B keeps the shared Context alive—retaining `bigBuffer` forever unless `bigBuffer` is nulled or scoped separately.",
    keyTakeaway: "Sibling closures share a V8 lexical Context; clear large temporary variables or isolate long-lived callbacks in separate scopes."
  },
  {
    id: "nodejs-hard-067",
    number: 67,
    topic: "V8 Internals & Memory",
    question: "How does Node.js's internal 8 KiB `Buffer` slab pool cause subtle memory retention?",
    answer: "Small `Buffer.allocUnsafe(n)` (or `Buffer.from` under `4 KiB`, half of `Buffer.poolSize = 8192`) slices memory from a shared 8 KiB `ArrayBuffer` slab. Holding onto a single 10-byte `Buffer` slice in a long-lived cache retains the entire 8 KiB parent `ArrayBuffer` until all slices are collected. Copy tiny long-lived slices with `Buffer.from(slice)` if needed.",
    keyTakeaway: "Tiny `Buffer` views under 4 KiB can pin an entire 8 KiB slab `ArrayBuffer` in memory."
  },
  {
    id: "nodejs-hard-068",
    number: 68,
    topic: "V8 Internals & Memory",
    question: "What are the most common sources of memory leaks in Node.js backends?",
    answer: "1. Unbounded in-memory caches (`Map`/`Object` without TTL or LRU eviction). 2. Forgotten `EventEmitter` listeners or `setInterval` timers retaining request closures. 3. Module-level arrays/metrics buffers growing endlessly. 4. Unclosed streams or abandoned HTTP requests. 5. Shared closure contexts pinning large request/response buffers.",
    keyTakeaway: "Bound caches with LRU/TTL limits, always clear timers/listeners, and monitor `heapUsed` slopes over time."
  },
  {
    id: "nodejs-hard-069",
    number: 69,
    topic: "V8 Internals & Memory",
    question: "How do `WeakMap`, `WeakRef`, and `FinalizationRegistry` help prevent cache memory leaks?",
    answer: "`WeakMap` holds object keys weakly so keys are garbage-collected once no other references exist. `WeakRef` holds a weak reference to a value (retrieved via `.deref()`, returning `undefined` if GC'd), and `FinalizationRegistry` runs cleanup (like evicting a stale string key from a backing `Map`) after the target is collected.",
    code: `const cache = new Map();
const registry = new FinalizationRegistry((key) => cache.delete(key));

function setWeakCache(key, valueObj) {
  cache.set(key, new WeakRef(valueObj));
  registry.register(valueObj, key);
}`,
    language: "javascript",
    keyTakeaway: "Combine `WeakRef` and `FinalizationRegistry` (or bounded LRU caches) so cached objects can be reclaimed under memory pressure."
  },
  {
    id: "nodejs-hard-070",
    number: 70,
    topic: "V8 Internals & Memory",
    question: "How does V8's multi-tier execution pipeline (Ignition, Sparkplug, Maglev, TurboFan) compile JavaScript?",
    answer: "V8 parses JS into an AST and runs it immediately as bytecode in **Ignition** (interpreter). Hot functions compile quickly to unoptimized machine code via **Sparkplug** (baseline JIT), then **Maglev** (mid-tier optimizing JIT), and finally **TurboFan** (peak optimizing JIT using runtime type feedback). If type assumptions later fail, V8 **deoptimizes** back to Ignition.",
    keyTakeaway: "V8 tiers up hot functions from Ignition bytecode to Sparkplug, Maglev, and TurboFan using runtime type feedback."
  },
  {
    id: "nodejs-hard-071",
    number: 71,
    topic: "V8 Internals & Memory",
    question: "What are V8 Hidden Classes (Shapes/Maps) and Inline Caches (ICs), and why does consistent object shape matter?",
    answer: "Because JS objects have no static types, V8 assigns every object an internal **Hidden Class (Map)** tracking property names and memory offsets. Calling a function with objects sharing the same Hidden Class keeps its Inline Cache **monomorphic** (fast direct offset load). Passing objects with keys added in different orders or dynamic `delete` turns the IC **polymorphic** or **megamorphic**, falling back to slow hash lookups.",
    code: `// Good: consistent property order & initialized fields
class Point {
  constructor(x, y) { this.x = x; this.y = y; }
}`,
    language: "javascript",
    keyTakeaway: "Initialize all object properties in a consistent order inside constructors and avoid `delete` on hot objects to keep V8 ICs monomorphic."
  },
  {
    id: "nodejs-hard-072",
    number: 72,
    topic: "V8 Internals & Memory",
    question: "How do `--cpu-prof` and `--heap-prof` flags profile a Node.js app without Chrome DevTools attached?",
    answer: "Passing `node --cpu-prof app.js` records a sampling CPU profile (`.cpuprofile`) to disk on exit (or via `inspector`), and `--heap-prof` records allocation sampling (`.heapprofile`) with very low overhead—both can be loaded directly into Chrome DevTools Performance/Memory tabs or VS Code to visualize flamegraphs.",
    code: `node --cpu-prof --heap-prof server.js`,
    language: "bash",
    keyTakeaway: "`--cpu-prof` and `--heap-prof` capture low-overhead flamegraphs and allocation profiles natively."
  },
  {
    id: "nodejs-hard-073",
    number: 73,
    topic: "V8 Internals & Memory",
    question: "Why is exposing `--inspect=0.0.0.0:9229` in production or staging dangerous?",
    answer: "The V8 Inspector protocol has **no authentication** and allows anyone who can reach port `9229` to execute arbitrary JavaScript inside the running Node process (full Remote Code Execution). Always bind inspector only to `127.0.0.1` locally or tunnel securely over SSH/kubectl port-forward.",
    keyTakeaway: "Never bind `--inspect` to `0.0.0.0` on public networks; anyone reaching port 9229 gets full RCE."
  },
  {
    id: "nodejs-hard-074",
    number: 74,
    topic: "V8 Internals & Memory",
    question: "What does `v8.getHeapSpaceStatistics()` show that `process.memoryUsage()` does not?",
    answer: "`v8.getHeapSpaceStatistics()` breaks down V8's heap by individual space (`new_space`, `old_space`, `code_space`, `large_object_space`, `map_space`), showing physical vs used vs available bytes in each space—revealing whether growth is due to large objects (>~256 KB going straight to `large_object_space`) or New Space promotion pressure.",
    code: `import v8 from "node:v8";

for (const s of v8.getHeapSpaceStatistics()) {
  console.log(s.space_name, Math.round(s.space_used_size / 1024), "KB");
}`,
    language: "javascript",
    keyTakeaway: "Use `v8.getHeapSpaceStatistics()` to pinpoint which V8 generation or space is growing."
  },
  {
    id: "nodejs-hard-075",
    number: 75,
    topic: "V8 Internals & Memory",
    question: "How do `v8.serialize()` and `v8.deserialize()` differ from `JSON.stringify()`/`JSON.parse()`?",
    answer: "`v8.serialize(val)` uses V8's native binary Structured Clone format, preserving `Buffer`s, `TypedArray`s, `Date`, `Map`, `Set`, `BigInt`, `RegExp`, `Error`, and circular references—often faster and more compact for binary data than base64-in-JSON, though specific to V8/Node.js rather than cross-language APIs.",
    code: `import v8 from "node:v8";

const bin = v8.serialize({ at: new Date(), ids: new Set([1, 2]) });
console.log(v8.deserialize(bin));`,
    language: "javascript",
    keyTakeaway: "`v8.serialize`/`deserialize` handles rich JS types natively in binary for Node-to-Node caches or IPC."
  },
  {
    id: "nodejs-hard-076",
    number: 76,
    topic: "V8 Internals & Memory",
    question: "What is pointer compression in V8, and what heap limit does it impose in 64-bit Node.js?",
    answer: "Since Node 14, 64-bit V8 uses 32-bit compressed pointers (relative to a 4 GB base cage) inside the JS heap, cutting heap memory consumption by up to ~40% and improving CPU cache density. A consequence is a ~4 GiB per-isolate V8 heap ceiling unless Node is compiled without pointer compression.",
    keyTakeaway: "V8 pointer compression slashes JS heap memory usage on 64-bit systems while capping a single isolate around ~4 GiB."
  },
  {
    id: "nodejs-hard-077",
    number: 77,
    topic: "V8 Internals & Memory",
    question: "What causes V8 `FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory`?",
    answer: "When Old Space grows close to `--max-old-space-size` and even a synchronous last-ditch Mark-Sweep-Compact GC cannot free enough space for a new allocation, V8 intentionally aborts the process with that fatal message and writes diagnostic output (or a heap snapshot if `--heapsnapshot-near-heap-limit` is set).",
    keyTakeaway: "V8 aborts when Major GC can no longer reclaim memory below `--max-old-space-size`; use `--heapsnapshot-near-heap-limit` to capture the state."
  },
  {
    id: "nodejs-hard-078",
    number: 78,
    topic: "V8 Internals & Memory",
    question: "How can `--build-snapshot` (Node startup snapshots) speed up Node.js CLI or serverless cold starts?",
    answer: "V8 startup snapshots (`node --snapshot-blob=snap.blob --build-snapshot init.js`) pre-parse and pre-execute initialization JS into a serialized V8 heap blob at build time. At runtime (`node --snapshot-blob=snap.blob app.js`), Node loads the snapshot directly into memory, skipping module parsing and startup initialization.",
    code: `node --snapshot-blob=snap.blob --build-snapshot init.js
node --snapshot-blob=snap.blob app.js`,
    language: "bash",
    keyTakeaway: "V8 startup snapshots pre-warm module graphs at build time to cut serverless and CLI cold-start latency."
  },
  {
    id: "nodejs-hard-079",
    number: 79,
    topic: "Graceful Shutdown & Production Ops",
    question: "What are the exact steps for a production graceful shutdown on `SIGTERM` / `SIGINT` in Node.js?",
    answer: "1. Guard against duplicate signals (`isShuttingDown`). 2. Flip `/readyz` to `503` so load balancers stop routing new traffic. 3. Call `server.close()` to stop accepting new TCP connections while allowing in-flight requests to finish. 4. Call `server.closeIdleConnections()` (Node 18.2+) to drop idle keep-alive sockets. 5. Close DB pools, Redis, and queues cleanly. 6. Set a forced safety timeout (`.unref()`'d) so stuck requests cannot exceed Kubernetes' `terminationGracePeriodSeconds`.",
    code: `let shuttingDown = false;
async function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  const forceTimer = setTimeout(() => process.exit(1), 10_000).unref();
  server.close(async () => {
    await dbPool.end();
    clearTimeout(forceTimer);
    process.exit(0);
  });
  server.closeIdleConnections();
}
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));`,
    language: "javascript",
    keyTakeaway: "Drain in-flight requests with `server.close()`, drop idle keep-alive sockets, close DB pools, and guard with a forced timeout."
  },
  {
    id: "nodejs-hard-080",
    number: 80,
    topic: "Graceful Shutdown & Production Ops",
    question: "Why does `server.close()` often appear to hang for minutes during shutdown, and how do `closeIdleConnections()` / `closeAllConnections()` fix it?",
    answer: "`server.close()` waits until **every** open TCP connection closes—including HTTP/1.1 `Connection: keep-alive` sockets that are sitting completely idle waiting for a client's next request. In Node 18.2+, `server.closeIdleConnections()` immediately closes idle sockets while sparing active in-flight requests, and `server.closeAllConnections()` forcefully closes all remaining sockets after a grace timeout.",
    keyTakeaway: "Call `server.closeIdleConnections()` right after `server.close()` so idle HTTP keep-alive sockets don't hang shutdown."
  },
  {
    id: "nodejs-hard-081",
    number: 81,
    topic: "Graceful Shutdown & Production Ops",
    question: "Why do `502 Bad Gateway` errors appear intermittently behind AWS ALB or Nginx, and how does `server.keepAliveTimeout` fix them?",
    answer: "Node's default `server.keepAliveTimeout` is `5000 ms` (5 seconds). If a reverse proxy (like AWS ALB with a 60s idle timeout) tries to reuse a pooled TCP connection at the exact millisecond Node closes it after 5s, the proxy hits a connection reset and returns `502 Bad Gateway`. Always set `server.keepAliveTimeout` **higher** than your load balancer's idle timeout (e.g., `65_000` ms) and `server.headersTimeout` slightly higher than `keepAliveTimeout`.",
    code: `server.keepAliveTimeout = 65_000;
server.headersTimeout = 66_000; // Must exceed keepAliveTimeout`,
    language: "javascript",
    keyTakeaway: "Set `server.keepAliveTimeout` above your load balancer's idle timeout (and `headersTimeout > keepAliveTimeout`) to stop spurious 502s."
  },
  {
    id: "nodejs-hard-082",
    number: 82,
    topic: "Graceful Shutdown & Production Ops",
    question: "What is the Docker `PID 1` signal problem with Node.js containers?",
    answer: "Linux treats `PID 1` specially: if `PID 1` has no explicit signal handler—or if your Dockerfile uses shell-form `CMD npm start` where `/bin/sh` runs as `PID 1`—`SIGTERM` may be ignored or not forwarded to `node`, causing Kubernetes/Docker to stall for 30s and send `SIGKILL`. Use exec-form `CMD [\"node\", \"server.js\"]` or an init wrapper like `tini`/`dumb-init`.",
    code: `ENTRYPOINT ["/usr/bin/tini", "--"]
CMD ["node", "dist/server.js"]`,
    language: "bash",
    keyTakeaway: "Avoid `CMD npm start` in Docker; run `node` directly via exec-form `CMD` or wrap with `tini` so `SIGTERM` reaches Node."
  },
  {
    id: "nodejs-hard-083",
    number: 83,
    topic: "Graceful Shutdown & Production Ops",
    question: "How do you achieve zero-downtime rolling reloads in `node:cluster` (or Kubernetes)?",
    answer: "In `node:cluster`, replace workers **one at a time**: fork a new worker, wait for its `'listening'` event so it is serving traffic, send a graceful shutdown message (or `worker.disconnect()`) to the old worker, wait for it to drain and exit, then repeat for the next worker. In Kubernetes, use a RollingUpdate with `readinessProbe`, `preStop` sleep (~5s for kube-proxy endpoint propagation), and `SIGTERM` draining.",
    keyTakeaway: "Never restart all workers simultaneously; wait for the replacement worker to emit `'listening'` before draining the old one."
  },
  {
    id: "nodejs-hard-084",
    number: 84,
    topic: "Graceful Shutdown & Production Ops",
    question: "Why is a `preStop` sleep often paired with `SIGTERM` handling in Kubernetes Node.js pods?",
    answer: "When Kubernetes terminates a pod, `SIGTERM` is sent to the Node container **concurrently** with updating iptables/Ingress endpoints across cluster nodes. If Node closes its server instantly before load balancers remove the pod IP, new requests get `ECONNREFUSED`. Marking `/readyz` unhealthy immediately plus waiting ~3–5 seconds before `server.close()` (or using a `preStop` hook) drains in-flight endpoint propagation cleanly.",
    keyTakeaway: "Coordinate readiness failure, endpoint propagation delay (`preStop`), and `server.close()` for zero dropped requests on deploy."
  },
  {
    id: "nodejs-hard-085",
    number: 85,
    topic: "Graceful Shutdown & Production Ops",
    question: "What are `server.requestTimeout` and `server.headersTimeout` in `node:http`, and how do they defend against Slowloris attacks?",
    answer: "`server.headersTimeout` (default `60_000` ms) bounds how long the server waits to receive complete HTTP headers. `server.requestTimeout` (default `300_000` ms since Node 18) bounds total time to receive the entire request. Both protect against Slowloris attacks that trickle 1 byte/second to exhaust server sockets.",
    code: `server.headersTimeout = 15_000;
server.requestTimeout = 30_000;`,
    language: "javascript",
    keyTakeaway: "`headersTimeout` and `requestTimeout` bound slow-client socket holds against Slowloris DoS attacks."
  },
  {
    id: "nodejs-hard-086",
    number: 86,
    topic: "Graceful Shutdown & Production Ops",
    question: "What is `NODE_OPTIONS`, and which production flags are commonly passed via it?",
    answer: "`NODE_OPTIONS` is an environment variable whose space-separated flags are prepended to `node` CLI arguments automatically across spawned Node processes—commonly used for `--max-old-space-size`, `--enable-source-maps` (readable TypeScript stack traces), or `--require`/`--import` preloaders (like OpenTelemetry).",
    code: `NODE_OPTIONS="--enable-source-maps --max-old-space-size=2048" node dist/app.js`,
    language: "bash",
    keyTakeaway: "Use `NODE_OPTIONS` to apply runtime memory, source-map, and observability preload flags cleanly across processes."
  },
  {
    id: "nodejs-hard-087",
    number: 87,
    topic: "Graceful Shutdown & Production Ops",
    question: "Why does `EPIPE` or `ECONNRESET` happen in Node.js HTTP/stream servers, and how must you handle it?",
    answer: "`ECONNRESET` occurs when the remote peer closes a TCP socket abruptly while Node is reading/writing. `EPIPE` occurs when Node writes to a pipe or socket whose reading end is already closed (e.g., piping CLI output to `head -n 5`). Always attach `'error'` handlers to sockets/streams/processes and handle `err.code === 'EPIPE'` gracefully instead of crashing.",
    keyTakeaway: "Expect `EPIPE` and `ECONNRESET` from network peers and piped CLI consumers; handle stream `'error'` events cleanly."
  },
  {
    id: "nodejs-hard-088",
    number: 88,
    topic: "Graceful Shutdown & Production Ops",
    question: "What does `--dns-result-order` solve when Node.js `fetch()` or `http` fails on dual-stack IPv4/IPv6 hosts?",
    answer: "Node 17+ changed default DNS ordering from `ipv4first` to `verbatim` (honoring OS/DNS order, often returning `::1` or IPv6 before IPv4). In misconfigured Docker/cloud networks without working IPv6 routing, outbound `localhost` or API calls can fail with `ECONNREFUSED`/`ETIMEDOUT` unless `--dns-result-order=ipv4first` or `dns.setDefaultResultOrder('ipv4first')` is used (Node 20+ also added Happy Eyeballs `autoSelectFamily` enabled by default!).",
    keyTakeaway: "Use `autoSelectFamily` (default in Node 20+) or `dns.setDefaultResultOrder('ipv4first')` for broken IPv6 dual-stack hosts."
  },
  {
    id: "nodejs-hard-089",
    number: 89,
    topic: "Graceful Shutdown & Production Ops",
    question: "What happens if an HTTP server receives `SIGKILL` (`kill -9`) instead of `SIGTERM`?",
    answer: "`SIGKILL` cannot be caught, blocked, or handled by Node.js or any user-space process. The OS kernel terminates the process instantly: in-flight HTTP requests drop mid-socket, DB transactions are left to timeout, and temporary files remain on disk. Always send `SIGTERM` first and allow a grace period.",
    keyTakeaway: "`SIGKILL` bypasses all JS handlers; use `SIGTERM` first so Node can run graceful shutdown."
  },
  {
    id: "nodejs-hard-090",
    number: 90,
    topic: "Security & Diagnostics",
    question: "What is Prototype Pollution in Node.js, and how can attackers exploit it?",
    answer: "Prototype Pollution occurs when untrusted input (e.g., JSON parsed into a recursive `merge(target, src)` utility) sets keys like `__proto__`, `constructor`, or `prototype`, mutating `Object.prototype` across the **entire** Node process. Attackers can inject `{ isAdmin: true }` onto every object, or pollute options passed to `child_process`/`ejs`/`pug` to achieve Remote Code Execution (RCE).",
    code: `// Safe merge guards against prototype-polluting keys:
const FORBIDDEN = new Set(["__proto__", "constructor", "prototype"]);
function safeMerge(target, src) {
  for (const [k, v] of Object.entries(src)) {
    if (FORBIDDEN.has(k)) continue;
    target[k] = v;
  }
}`,
    language: "javascript",
    keyTakeaway: "Block `__proto__`/`constructor`/`prototype` in deep-merge code, use `Map` or `Object.create(null)`, or run with `--disable-proto=delete`."
  },
  {
    id: "nodejs-hard-091",
    number: 91,
    topic: "Security & Diagnostics",
    question: "What is ReDoS (Regular Expression Denial of Service), and why is it catastrophic in Node.js?",
    answer: "V8's default `RegExp` engine uses backtracking. Regexes with nested quantifiers like `(a+)+$` or overlapping alternations experience exponential backtracking on crafted non-matching inputs—freezing the **single** Node.js event loop thread for seconds or minutes on a single tiny request! Mitigate with linear-time regexes, `re2` (Google's non-backtracking engine), input length caps, or `--enable-experimental-reg-exp-engine-on-excessive-backtracks`.",
    code: `// Vulnerable to ReDoS on "aaaaaaaaaaaaaaaaaaaaaaaa!"
const bad = /^(a+)+$/;

// Safe linear-time equivalent:
const good = /^a+$/;`,
    language: "javascript",
    keyTakeaway: "Eliminate nested-quantifier regexes, cap input string length, or use `re2` so one crafted header cannot freeze the event loop."
  },
  {
    id: "nodejs-hard-092",
    number: 92,
    topic: "Security & Diagnostics",
    question: "How does a timing side-channel attack work on secret token comparison, and how do you neutralize it even for variable-length inputs?",
    answer: "Standard `===` returns `false` on the very first mismatched byte, leaking how many prefix bytes matched via statistical response-time differences. `crypto.timingSafeEqual` runs in constant time for equal-length buffers; to prevent leaking token *length* too, hash both candidate and expected values with SHA-256 (or HMAC) into fixed 32-byte digests before calling `timingSafeEqual`.",
    code: `import crypto from "node:crypto";

function safeCompareStrings(a, b) {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}`,
    language: "javascript",
    keyTakeaway: "Hash both inputs to fixed-length digests before `crypto.timingSafeEqual()` to eliminate both byte and length timing leaks."
  },
  {
    id: "nodejs-hard-093",
    number: 93,
    topic: "Security & Diagnostics",
    question: "How do you defend against Server-Side Request Forgery (SSRF) when a Node.js backend fetches user-supplied URLs?",
    answer: "Simply checking `url.hostname !== 'localhost'` is bypassed by `127.0.0.1`, IPv6 `::1`, `169.254.169.254` (cloud metadata), octal/decimal IPs, or DNS rebinding. Defend by: allowing only `https:`, resolving DNS manually once, rejecting any private/loopback/link-local IPv4/IPv6 CIDR ranges, connecting directly to the validated IP (preventing DNS rebinding TOCTOU), and setting `redirect: 'manual'`.",
    keyTakeaway: "Validate resolved IPs against private/metadata CIDRs, disable auto-redirects, and pin the resolved IP to prevent DNS rebinding SSRF."
  },
  {
    id: "nodejs-hard-094",
    number: 94,
    topic: "Security & Diagnostics",
    question: "Why should you never enable `--insecure-http-parser` in production?",
    answer: "Node's default HTTP parser (`llhttp`) strictly enforces RFC header/chunk framing to prevent **HTTP Request Smuggling** (`CL.TE` / `TE.CL` desynchronization between reverse proxies and Node). Passing `--insecure-http-parser` relaxes those checks and re-exposes the server to request smuggling attacks.",
    keyTakeaway: "Keep Node's strict `llhttp` parser enabled to guard against HTTP Request Smuggling."
  },
  {
    id: "nodejs-hard-095",
    number: 95,
    topic: "Security & Diagnostics",
    question: "What is Node.js's built-in Permission Model (`--permission`), and what capabilities can it restrict?",
    answer: "Introduced experimentally in Node 20 (stabilized in Node 22/23), `node --permission` runs a process with zero filesystem write/read, child-process, or worker-thread access unless explicitly granted via flags like `--allow-fs-read=/app/data`, `--allow-fs-write=/tmp`, `--allow-child-process`, or `--allow-worker`, providing defense-in-depth against compromised dependencies.",
    code: `node --permission --allow-fs-read=./config --allow-fs-write=./logs app.js`,
    language: "bash",
    keyTakeaway: "Node's `--permission` model enforces least-privilege access to filesystem paths, child processes, and workers."
  },
  {
    id: "nodejs-hard-096",
    number: 96,
    topic: "Security & Diagnostics",
    question: "How do you harden npm supply-chain installs in CI/CD against malicious `postinstall` scripts?",
    answer: "Malicious or compromised npm packages execute arbitrary shell code via `preinstall`/`postinstall` lifecycle scripts. Harden builds by using committed `package-lock.json` with `npm ci --ignore-scripts` (running explicit vetted native builds only if required), verifying provenance (`npm audit signatures`), and auditing dependency diffs.",
    code: `npm ci --ignore-scripts
npm audit signatures`,
    language: "bash",
    keyTakeaway: "Combine `npm ci --ignore-scripts` with lockfile integrity and `npm audit signatures` to block supply-chain install scripts."
  },
  {
    id: "nodejs-hard-097",
    number: 97,
    topic: "Security & Diagnostics",
    question: "What is `node:diagnostics_channel`, and why do instrumentation libraries prefer it over `EventEmitter`?",
    answer: "`diagnostics_channel` provides a zero-allocation, ultra-fast pub/sub bus decoupled across modules. Crucially, `channel.hasSubscribers` lets producers skip building expensive metadata objects completely when no APM/logger is subscribed—giving virtually zero overhead in hot paths like Node's built-in `http` and `undici`.",
    code: `import dc from "node:diagnostics_channel";

const ch = dc.channel("app:db.query");
if (ch.hasSubscribers) {
  ch.publish({ sql, durationMs });
}`,
    language: "javascript",
    keyTakeaway: "`diagnostics_channel` checks `hasSubscribers` to achieve near-zero overhead when telemetry is inactive."
  },
  {
    id: "nodejs-hard-098",
    number: 98,
    topic: "Security & Diagnostics",
    question: "How does `TracingChannel` (`diagnostics_channel.tracingChannel`) simplify instrumenting async functions?",
    answer: "`dc.tracingChannel('name')` creates a coordinated set of 5 channels (`start`, `end`, `asyncStart`, `asyncEnd`, `error`) and wraps execution with `channel.tracePromise(fn)` or `traceSync(fn)`, automatically tracking synchronous vs asynchronous duration and errors for OpenTelemetry/APM tracers.",
    code: `import dc from "node:diagnostics_channel";

const tc = dc.tracingChannel("app:fetchUser");
const user = await tc.tracePromise(() => db.findUser(id), { id });`,
    language: "javascript",
    keyTakeaway: "`tracingChannel` standardizes start/end/async/error tracing around sync, callback, and Promise functions."
  },
  {
    id: "nodejs-hard-099",
    number: 99,
    topic: "Security & Diagnostics",
    question: "How do `PerformanceObserver`, `performance.mark()`, and `performance.measure()` work in `node:perf_hooks`?",
    answer: "`performance.mark()` records high-resolution timestamps and `performance.measure(name, startMark, endMark)` computes durations into the performance timeline. `PerformanceObserver` asynchronously subscribes to `'measure'`, `'gc'`, `'http'`, or `'function'` (`performance.timerify`) entries without polluting application hot paths.",
    code: `import { performance, PerformanceObserver } from "node:perf_hooks";

const obs = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) console.log(entry.name, entry.duration);
});
obs.observe({ entryTypes: ["measure"] });

performance.mark("start");
// work...
performance.mark("end");
performance.measure("work-duration", "start", "end");`,
    language: "javascript",
    keyTakeaway: "Use `perf_hooks` marks, measures, and `PerformanceObserver` for structured, non-blocking runtime telemetry (including GC events)."
  },
  {
    id: "nodejs-hard-100",
    number: 100,
    topic: "Security & Diagnostics",
    question: "How can you observe Garbage Collection pauses programmatically in Node.js?",
    answer: "Create a `PerformanceObserver` observing `{ entryTypes: ['gc'] }`. Each `PerformanceEntry` reports `detail.kind` (Scavenge, MarkSweepCompact, IncrementalMarking) and `entry.duration` in milliseconds—allowing you to emit GC pause metrics to Prometheus/Datadog.",
    code: `import { PerformanceObserver } from "node:perf_hooks";

const gcObs = new PerformanceObserver((list) => {
  for (const e of list.getEntries()) {
    console.log(\`GC kind=\${e.detail?.kind} duration=\${e.duration.toFixed(2)}ms\`);
  }
});
gcObs.observe({ entryTypes: ["gc"] });`,
    language: "javascript",
    keyTakeaway: "Observe `'gc'` entries via `PerformanceObserver` to alert on excessive Major GC stop-the-world pauses."
  },
  {
    id: "nodejs-hard-101",
    number: 101,
    topic: "Security & Diagnostics",
    question: "How does Node.js's built-in `node:test` runner work for unit tests, mocking, and coverage?",
    answer: "Built into Node 18+ (stable in Node 20), `node:test` provides `describe`, `it`, `beforeEach`, `mock` (timers, functions, modules), and `node:assert/strict` with zero external packages. Run with `node --test` and add `--experimental-test-coverage` for native V8 code coverage.",
    code: `import { describe, it, mock } from "node:test";
import assert from "node:assert/strict";

describe("math", () => {
  it("spies on callback", () => {
    const fn = mock.fn((x) => x * 2);
    assert.equal(fn(5), 10);
    assert.equal(fn.mock.callCount(), 1);
  });
});`,
    language: "javascript",
    keyTakeaway: "`node:test` + `node:assert/strict` delivers fast native testing, mocking, and V8 coverage without third-party runners."
  },
  {
    id: "nodejs-hard-102",
    number: 102,
    topic: "Security & Diagnostics",
    question: "How does `node:inspector` enable programmatic CPU profiling or heap snapshots inside a running process?",
    answer: "`node:inspector/promises` opens an in-process `Session` connected to the V8 inspector without exposing any TCP port externally. You can run `session.post('Profiler.start')` / `'Profiler.stop'` or `'HeapProfiler.takeHeapSnapshot'` on an authenticated admin trigger.",
    code: `import { Session } from "node:inspector/promises";

const session = new Session();
session.connect();
await session.post("Profiler.enable");
await session.post("Profiler.start");
// ... sample workload ...
const { profile } = await session.post("Profiler.stop");`,
    language: "javascript",
    keyTakeaway: "Use `node:inspector/promises` `Session` to collect on-demand CPU/heap profiles safely without opening port 9229."
  },
  {
    id: "nodejs-hard-103",
    number: 103,
    topic: "Security & Diagnostics",
    question: "How do Node.js ESM customization hooks (`module.register()`) work?",
    answer: "`module.register('./loader.mjs', import.meta.url)` (Node 20.6+) runs custom `resolve` and `load` ESM hooks off the main thread in a dedicated loader worker thread. Frameworks, TypeScript loaders (`tsx`), and APM tools use it to intercept `import` resolution or transpile modules cleanly.",
    code: `import { register } from "node:module";

register("./ts-loader.mjs", import.meta.url);`,
    language: "javascript",
    keyTakeaway: "`module.register()` runs ESM `resolve`/`load` hooks in an isolated worker thread for TypeScript loaders and instrumentation."
  },
  {
    id: "nodejs-hard-104",
    number: 104,
    topic: "Security & Diagnostics",
    question: "What is `Corepack` in Node.js, and how does it standardize package managers across teams?",
    answer: "Bundled with Node.js (since 16.9), Corepack acts as a zero-install shim for `yarn` and `pnpm` that reads the `\"packageManager\": \"pnpm@9.12.0\"` field in `package.json` and automatically downloads and executes the exact pinned package manager version.",
    code: `{
  "packageManager": "pnpm@9.12.0"
}`,
    language: "json",
    keyTakeaway: "Corepack reads `packageManager` in `package.json` so every developer and CI runner uses the identical `pnpm`/`yarn` version."
  },
  {
    id: "nodejs-hard-105",
    number: 105,
    topic: "Security & Diagnostics",
    question: "How do `JSON.parse()` on massive payloads and synchronous crypto operations create hidden DoS vectors in Node.js, and how do you mitigate them?",
    answer: "Even a 50 MB valid JSON payload takes hundreds of milliseconds of synchronous main-thread CPU inside `JSON.parse()`, blocking all other clients on the event loop; similarly, synchronous `crypto.scryptSync`/`pbkdf2Sync` freeze the thread. Always enforce tight request body `limit`s, offload large parsing or heavy crypto to `worker_threads` or async `crypto.scrypt`, or stream-parse huge JSON.",
    keyTakeaway: "Bound HTTP payload sizes and avoid `Sync` crypto or multi-megabyte `JSON.parse` on the main event loop thread."
  }
];
