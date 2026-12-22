export const MCQS = [
  {
    id: "nodejs-hard-mcq-001",
    number: 1,
    refQuestionId: "nodejs-hard-001",
    topic: "Event Loop & libuv",
    question: "Which sequence lists the 6 `libuv` event loop phases in exact execution order?",
    options: [
      "Poll -> Timers -> Check -> Pending Callbacks -> Idle/Prepare -> Close Callbacks",
      "Microtasks -> Timers -> Poll -> Check -> Pending Callbacks -> Close Callbacks",
      "Timers -> Poll -> Pending Callbacks -> Check -> Close Callbacks -> Idle/Prepare",
      "Timers -> Pending Callbacks -> Idle/Prepare -> Poll -> Check -> Close Callbacks"
    ],
    correctIndex: 3,
    explanation: "The 6 `libuv` phases execute in order: Timers -> Pending Callbacks -> Idle, Prepare -> Poll -> Check -> Close Callbacks."
  },
  {
    id: "nodejs-hard-mcq-002",
    number: 2,
    refQuestionId: "nodejs-hard-002",
    topic: "Event Loop & libuv",
    question: "What does the following Node.js (v11+) snippet output?",
    code: `setTimeout(() => {
  console.log("T1");
  Promise.resolve().then(() => console.log("P1"));
  process.nextTick(() => console.log("N1"));
}, 0);
setTimeout(() => console.log("T2"), 0);`,
    language: "javascript",
    options: [
      "T1, T2, N1, P1",
      "T1, N1, P1, T2",
      "T1, P1, N1, T2",
      "N1, P1, T1, T2"
    ],
    correctIndex: 1,
    explanation: "Since Node 11+, `process.nextTick` and Promise microtasks drain immediately after each individual timer callback before `T2` executes, with `nextTick` running before Promise microtasks."
  },
  {
    id: "nodejs-hard-mcq-003",
    number: 3,
    refQuestionId: "nodejs-hard-003",
    topic: "Event Loop & libuv",
    question: "What is guaranteed to log first inside an `fs.readFile` callback in Node.js?",
    code: `import fs from "node:fs";

fs.readFile(import.meta.filename, () => {
  setTimeout(() => console.log("timeout"), 0);
  setImmediate(() => console.log("immediate"));
});`,
    language: "javascript",
    options: [
      "\"timeout\" always logs first",
      "The order is non-deterministic",
      "\"immediate\" always logs first",
      "Both throw inside `fs.readFile`"
    ],
    correctIndex: 2,
    explanation: "`fs.readFile`'s callback executes in the Poll phase, and the immediately following phase is Check (`setImmediate`), before wrapping back to Timers."
  },
  {
    id: "nodejs-hard-mcq-004",
    number: 4,
    refQuestionId: "nodejs-hard-005",
    topic: "Event Loop & libuv",
    question: "Why does recursive `process.nextTick()` starve I/O whereas recursive `setImmediate()` does not?",
    options: [
      "`setImmediate` runs in a worker thread",
      "`setImmediate` is throttled to 100 ms",
      "`process.nextTick` has higher CPU priority in Linux",
      "Node drains the entire `nextTick` queue before allowing the loop to reach Poll, whereas `setImmediate` yields to the next loop tick"
    ],
    correctIndex: 3,
    explanation: "Refilling `process.nextTick` recursively keeps the loop stuck draining `nextTick` indefinitely, starving Poll and Timers."
  },
  {
    id: "nodejs-hard-mcq-005",
    number: 5,
    refQuestionId: "nodejs-hard-006",
    topic: "Event Loop & libuv",
    question: "Which operation does NOT use the `libuv` thread pool (`UV_THREADPOOL_SIZE`)?",
    options: [
      "http.createServer() TCP socket I/O",
      "dns.lookup()",
      "crypto.scrypt()",
      "fs.readFile()"
    ],
    correctIndex: 0,
    explanation: "Network socket I/O (`net`/`http`) uses non-blocking OS kernel multiplexing (`epoll`/`kqueue`/`IOCP`), not the `libuv` thread pool."
  },
  {
    id: "nodejs-hard-mcq-006",
    number: 6,
    refQuestionId: "nodejs-hard-007",
    topic: "Event Loop & libuv",
    question: "How can slow `dns.lookup()` calls stall unrelated `fs.readFile()` calls in the same Node process?",
    options: [
      "`dns.lookup()` blocks the main V8 thread synchronously",
      "Both `dns.lookup()` and `fs.readFile()` share the 4-thread `libuv` worker pool by default",
      "`dns.lookup()` locks the filesystem",
      "`fs.readFile()` depends on DNS resolution"
    ],
    correctIndex: 1,
    explanation: "Four concurrent slow `dns.lookup()` calls occupy all 4 default `libuv` pool threads, queuing all `fs` and `crypto` pool tasks."
  },
  {
    id: "nodejs-hard-mcq-007",
    number: 7,
    refQuestionId: "nodejs-hard-009",
    topic: "Event Loop & libuv",
    question: "Why might setting `process.env.UV_THREADPOOL_SIZE = '16'` halfway through an app file have no effect?",
    options: [
      "The maximum is 8",
      "`libuv` initializes its thread pool once on the very first pool operation and ignores subsequent changes",
      "`UV_THREADPOOL_SIZE` only works on Windows",
      "Node requires restarting V8 to resize"
    ],
    correctIndex: 1,
    explanation: "Set `UV_THREADPOOL_SIZE` in the shell/container environment before Node starts so `libuv` sizes the pool at initialization."
  },
  {
    id: "nodejs-hard-mcq-008",
    number: 8,
    refQuestionId: "nodejs-hard-010",
    topic: "Event Loop & libuv",
    question: "What does an Event Loop Utilization (`performance.eventLoopUtilization()`) value near `0.95` indicate?",
    options: [
      "The single JS event loop thread is nearly saturated spending 95% of its time active instead of idling in Poll",
      "95% of RAM is free",
      "95% of requests failed",
      "The `libuv` thread pool is idle"
    ],
    correctIndex: 0,
    explanation: "ELU measures active JS/callback execution vs idle wait in Poll; values near `1.0` mean the main thread is saturated."
  },
  {
    id: "nodejs-hard-mcq-009",
    number: 9,
    refQuestionId: "nodejs-hard-011",
    topic: "Event Loop & libuv",
    question: "Which `node:perf_hooks` API provides a nanosecond histogram of event loop lag percentiles (e.g., p99)?",
    options: [
      "performance.eventLoopLag()",
      "v8.getLoopStats()",
      "process.cpuUsage()",
      "monitorEventLoopDelay()"
    ],
    correctIndex: 3,
    explanation: "`monitorEventLoopDelay({ resolution })` captures an HDR histogram of timer callback delay in nanoseconds."
  },
  {
    id: "nodejs-hard-mcq-010",
    number: 10,
    refQuestionId: "nodejs-hard-012",
    topic: "Event Loop & libuv",
    question: "In which `process` lifecycle event are asynchronous operations still permitted to keep the process alive?",
    options: [
      "process.on('exit')",
      "process.on('SIGKILL')",
      "process.on('beforeExit')",
      "Neither allows async work"
    ],
    correctIndex: 2,
    explanation: "`'beforeExit'` allows scheduling new async tasks when the loop empties; `'exit'` only runs synchronous code right before termination."
  },
  {
    id: "nodejs-hard-mcq-011",
    number: 11,
    refQuestionId: "nodejs-hard-013",
    topic: "Event Loop & libuv",
    question: "What happens if you call `setTimeout(fn, 3_000_000_000)` (~34 days) in Node.js?",
    options: [
      "It overflows the 32-bit signed int limit (`2147483647` ms), logs `TimeoutOverflowWarning`, and fires in `1` ms",
      "It throws a `RangeError`",
      "It fires after 34 days",
      "It never fires"
    ],
    correctIndex: 0,
    explanation: "Delays above `2,147,483,647` ms (~24.8 days) overflow Node's 32-bit signed timer representation and fall back to `1` ms."
  },
  {
    id: "nodejs-hard-mcq-012",
    number: 12,
    refQuestionId: "nodejs-hard-014",
    topic: "Event Loop & libuv",
    question: "Which built-in method lists active resource types (like `'Timeout'` or `'TCPSocketWrap'`) preventing a Node process from exiting?",
    options: [
      "util.listTimers()",
      "os.activeHandles()",
      "v8.getOpenSockets()",
      "process.getActiveResourcesInfo()"
    ],
    correctIndex: 3,
    explanation: "`process.getActiveResourcesInfo()` returns the resource type strings currently keeping the event loop referenced."
  },
  {
    id: "nodejs-hard-mcq-013",
    number: 13,
    refQuestionId: "nodejs-hard-019",
    topic: "Advanced Streams & Backpressure",
    question: "During `pipeline(readable, writable)`, what triggers `readable` to pause reading from disk/source?",
    options: [
      "`readable` emits `'drain'`",
      "`writable.write()` returns `false` because its internal buffer reached `highWaterMark`",
      "`writable` emits `'end'`",
      "`readable` hits `process.memoryUsage().rss`"
    ],
    correctIndex: 1,
    explanation: "When `writable.write()` returns `false`, upstream reading pauses until `writable` flushes to the OS and emits `'drain'`."
  },
  {
    id: "nodejs-hard-mcq-014",
    number: 14,
    refQuestionId: "nodejs-hard-020",
    topic: "Advanced Streams & Backpressure",
    question: "What is the default `highWaterMark` for `fs.createReadStream()` (byte buffer size) vs an `objectMode: true` stream?",
    options: [
      "64 KiB (`65536` bytes) and 16 objects",
      "16 KiB and 100 objects",
      "1 MiB and 64 objects",
      "4 KiB and 1 object"
    ],
    correctIndex: 0,
    explanation: "`fs.createReadStream` defaults to 64 KiB (`65536` bytes) for efficient file reads, while `objectMode` defaults to `16` objects."
  },
  {
    id: "nodejs-hard-mcq-015",
    number: 15,
    refQuestionId: "nodejs-hard-021",
    topic: "Advanced Streams & Backpressure",
    question: "What happens if a tight loop repeatedly calls `writable.write(chunk)` while ignoring its `false` return value?",
    options: [
      "`writable.write()` throws `ERR_BUFFER_FULL`",
      "Node automatically pauses the loop",
      "Chunks queue unboundedly in RAM (`writableLength` grows) until the process OOM-crashes",
      "Excess chunks are silently dropped"
    ],
    correctIndex: 2,
    explanation: "`highWaterMark` is advisory, not a hard limit; ignoring backpressure buffers chunks indefinitely in memory."
  },
  {
    id: "nodejs-hard-mcq-016",
    number: 16,
    refQuestionId: "nodejs-hard-022",
    topic: "Advanced Streams & Backpressure",
    question: "What do `socket.cork()` and `socket.uncork()` optimize?",
    options: [
      "They encrypt socket payloads",
      "They buffer multiple small `.write()` calls in user space and flush them together in fewer OS `writev` syscalls",
      "They close idle keep-alive sockets",
      "They disable TCP altogether"
    ],
    correctIndex: 1,
    explanation: "Corking coalesces sequential small writes into a single batched `writev` kernel call upon `uncork()`."
  },
  {
    id: "nodejs-hard-mcq-017",
    number: 17,
    refQuestionId: "nodejs-hard-023",
    topic: "Advanced Streams & Backpressure",
    question: "Which custom `Writable` method receives an array of buffered chunks when writes queue up or the stream is corked?",
    options: [
      "_writeBatch()",
      "_writeAll()",
      "_flushWrites()",
      "_writev()"
    ],
    correctIndex: 3,
    explanation: "`_writev(chunks, callback)` lets a `Writable` stream process multiple queued `{ chunk, encoding }` entries in one batch."
  },
  {
    id: "nodejs-hard-mcq-018",
    number: 18,
    refQuestionId: "nodejs-hard-024",
    topic: "Advanced Streams & Backpressure",
    question: "Why must a `Transform` stream parsing newline-delimited JSON (NDJSON) keep a `#tail` buffer across `_transform()` calls?",
    options: [
      "`JSON.parse()` only works in `_flush()`",
      "Node streams drop every 10th newline",
      "Arbitrary stream chunks do not align with `\\n` line boundaries; a single JSON line can span multiple chunks",
      "`Transform` reverses chunk order"
    ],
    correctIndex: 2,
    explanation: "Stream chunks split data at arbitrary byte offsets, so trailing incomplete lines must be buffered until the next `'\\n'` arrives."
  },
  {
    id: "nodejs-hard-mcq-019",
    number: 19,
    refQuestionId: "nodejs-hard-025",
    topic: "Advanced Streams & Backpressure",
    question: "Which utility combines multiple `Transform` streams (or async generators) into a single reusable `Duplex` stream?",
    options: [
      "stream.compose()",
      "stream.merge()",
      "stream.join()",
      "stream.chain()"
    ],
    correctIndex: 0,
    explanation: "`stream.compose(...streams)` builds one `Duplex` stream out of a pipeline of transforms with unified error/backpressure handling."
  },
  {
    id: "nodejs-hard-mcq-020",
    number: 20,
    refQuestionId: "nodejs-hard-027",
    topic: "Advanced Streams & Backpressure",
    question: "In a custom stream subclass, what is `_construct(callback)` used for?",
    options: [
      "Parsing CLI arguments",
      "Destroying the stream after `'finish'`",
      "Compressing chunks before `_transform`",
      "Running async initialization (e.g., opening a handle) while delaying `_read`/`_write` until `callback()` is called"
    ],
    correctIndex: 3,
    explanation: "`_construct(cb)` defers `_read`, `_write`, and `_final` until async resource setup finishes."
  },
  {
    id: "nodejs-hard-mcq-021",
    number: 21,
    refQuestionId: "nodejs-hard-031",
    topic: "Advanced Streams & Backpressure",
    question: "What does `socket.setNoDelay(true)` disable on a TCP socket?",
    options: [
      "TLS handshakes",
      "Nagle's algorithm (so small writes send immediately without waiting for prior packet ACKs)",
      "Keep-alive probes",
      "Backpressure"
    ],
    correctIndex: 1,
    explanation: "Disabling Nagle's algorithm eliminates ~40–200 ms small-packet buffering delays in interactive/RPC TCP protocols."
  },
  {
    id: "nodejs-hard-mcq-022",
    number: 22,
    refQuestionId: "nodejs-hard-032",
    topic: "Advanced Streams & Backpressure",
    question: "Why does `stream.finished(res)` outperform listening only to `res.on('finish')` on an HTTP response?",
    options: [
      "`res` never emits `'finish'`",
      "`stream.finished()` automatically restarts failed requests",
      "If the client aborts the connection mid-stream, `res` emits `'close'` without `'finish'`, which `stream.finished()` detects cleanly",
      "`res.on('finish')` leaks timers"
    ],
    correctIndex: 2,
    explanation: "`stream.finished(res)` rejects with `ERR_STREAM_PREMATURE_CLOSE` when a client drops the socket early."
  },
  {
    id: "nodejs-hard-mcq-023",
    number: 23,
    refQuestionId: "nodejs-hard-034",
    topic: "Cluster & Worker Threads",
    question: "How does `node:cluster` scale an HTTP server across multiple CPU cores?",
    options: [
      "By forking multiple separate OS worker processes that share the same listening port",
      "By running multiple V8 threads inside a single event loop",
      "By enabling `UV_THREADPOOL_SIZE`",
      "By compiling JavaScript to WebAssembly"
    ],
    correctIndex: 0,
    explanation: "`node:cluster` forks separate Node.js OS processes sharing one port, managed by a primary process."
  },
  {
    id: "nodejs-hard-mcq-024",
    number: 24,
    refQuestionId: "nodejs-hard-035",
    topic: "Cluster & Worker Threads",
    question: "How does `node:cluster` schedule incoming connections by default on Linux and macOS?",
    options: [
      "Random selection",
      "Primary process accepts connections and distributes them round-robin (`SCHED_RR`) to workers",
      "Least-memory worker first",
      "Workers race on `accept()` directly (`SCHED_NONE`)"
    ],
    correctIndex: 1,
    explanation: "On POSIX platforms, `cluster` defaults to `SCHED_RR`, where the primary accepts sockets and hands them off round-robin."
  },
  {
    id: "nodejs-hard-mcq-025",
    number: 25,
    refQuestionId: "nodejs-hard-036",
    topic: "Cluster & Worker Threads",
    question: "Why do in-memory JavaScript `Map` sessions fail when scaling an app with `node:cluster`?",
    options: [
      "`cluster` freezes `Map` instances",
      "`Map` is not supported in workers",
      "`cluster` clears memory every minute",
      "Each worker is a separate OS process with its own isolated V8 heap; workers cannot read each other's memory"
    ],
    correctIndex: 3,
    explanation: "Cluster workers do not share heap memory; use an external store like Redis for sessions and pub/sub."
  },
  {
    id: "nodejs-hard-mcq-026",
    number: 26,
    refQuestionId: "nodejs-hard-037",
    topic: "Cluster & Worker Threads",
    question: "Which concurrency primitive runs inside the **same** OS process with isolated V8 isolates and supports `SharedArrayBuffer`?",
    options: [
      "node:worker_threads",
      "node:cluster",
      "child_process.fork()",
      "node:dgram"
    ],
    correctIndex: 0,
    explanation: "`worker_threads` run as OS threads inside one process, allowing zero-copy `ArrayBuffer` transfers and `SharedArrayBuffer`."
  },
  {
    id: "nodejs-hard-mcq-027",
    number: 27,
    refQuestionId: "nodejs-hard-038",
    topic: "Cluster & Worker Threads",
    question: "Why is creating `new Worker(...)` per HTTP request an antipattern?",
    options: [
      "Node allows at most 4 `Worker`s total",
      "`Worker`s cannot access `crypto`",
      "Each `Worker` spins up a full V8 isolate and event loop (~10–30 MB RAM and tens of ms), causing OOM/latency spikes; use a fixed Worker Pool",
      "`Worker`s block the main thread until they exit"
    ],
    correctIndex: 2,
    explanation: "Reuse a bounded Worker Thread pool sized to `os.availableParallelism()` rather than spawning per request."
  },
  {
    id: "nodejs-hard-mcq-028",
    number: 28,
    refQuestionId: "nodejs-hard-039",
    topic: "Cluster & Worker Threads",
    question: "What happens to `buf` in the sending thread after `worker.postMessage(buf, [buf.buffer])` executes?",
    code: `const buf = new Uint8Array(1024);
worker.postMessage(buf, [buf.buffer]);
console.log(buf.byteLength);`,
    language: "javascript",
    options: [
      "1024",
      "512",
      "Throws ReferenceError",
      "0 (buffer is detached/transferred)"
    ],
    correctIndex: 3,
    explanation: "Listing `buf.buffer` in `transferList` transfers ownership zero-copy to the worker and detaches it (`byteLength === 0`) on the sender."
  },
  {
    id: "nodejs-hard-mcq-029",
    number: 29,
    refQuestionId: "nodejs-hard-040",
    topic: "Cluster & Worker Threads",
    question: "Which built-in API prevents race conditions when two `Worker` threads increment the same `Int32Array` backed by a `SharedArrayBuffer`?",
    options: [
      "Atomics.add()",
      "Mutex.lock()",
      "SharedLock.sync()",
      "Worker.lock()"
    ],
    correctIndex: 0,
    explanation: "`Atomics.add(typedArray, index, value)` performs a hardware-synchronized atomic read-modify-write across shared memory."
  },
  {
    id: "nodejs-hard-mcq-030",
    number: 30,
    refQuestionId: "nodejs-hard-042",
    topic: "Cluster & Worker Threads",
    question: "How can two `Worker` threads exchange messages directly without hopping through the main thread?",
    options: [
      "Share a global variable",
      "Create a `MessageChannel` and transfer `port1` to Worker A and `port2` to Worker B",
      "Call `workerA.connect(workerB)`",
      "Use `process.send()`"
    ],
    correctIndex: 1,
    explanation: "Transferring the two `MessagePort` ends of a `MessageChannel` creates a direct point-to-point channel between two workers."
  },
  {
    id: "nodejs-hard-mcq-031",
    number: 31,
    refQuestionId: "nodejs-hard-043",
    topic: "Cluster & Worker Threads",
    question: "What happens if a `Worker` created with `resourceLimits: { maxOldGenerationSizeMb: 64 }` exceeds 64 MB of Old Space?",
    options: [
      "The entire Node.js main process crashes",
      "V8 automatically doubles the limit",
      "Only that `Worker` terminates with `ERR_WORKER_OUT_OF_MEMORY`",
      "The worker swaps to disk"
    ],
    correctIndex: 2,
    explanation: "`resourceLimits` isolates a worker's heap cap so an OOM inside one worker does not bring down the main process."
  },
  {
    id: "nodejs-hard-mcq-032",
    number: 32,
    refQuestionId: "nodejs-hard-045",
    topic: "Cluster & Worker Threads",
    question: "Why is `os.availableParallelism()` preferred over `os.cpus().length` inside Docker/Kubernetes containers?",
    options: [
      "`os.cpus()` returns `undefined` on Linux",
      "`os.availableParallelism()` includes GPU cores",
      "`os.availableParallelism()` respects container CPU cgroup quotas instead of reporting the full underlying host core count",
      "`os.cpus()` throws inside Workers"
    ],
    correctIndex: 2,
    explanation: "In a 2-vCPU container on a 64-core node, `os.cpus().length` returns 64 while `os.availableParallelism()` returns 2."
  },
  {
    id: "nodejs-hard-mcq-033",
    number: 33,
    refQuestionId: "nodejs-hard-046",
    topic: "Cluster & Worker Threads",
    question: "Why is `node:vm` (`vm.runInNewContext`) unsafe for executing untrusted third-party JavaScript?",
    options: [
      "`node:vm` only supports ES5",
      "Code inside `vm` shares the same process and can escape the context via prototype chains (`constructor.constructor`) or freeze the event loop",
      "`node:vm` automatically grants `fs` access",
      "`node:vm` requires root privileges"
    ],
    correctIndex: 1,
    explanation: "As documented by Node.js, `node:vm` is not a security sandbox; untrusted code can escape to `process` or DoS the event loop."
  },
  {
    id: "nodejs-hard-mcq-034",
    number: 34,
    refQuestionId: "nodejs-hard-050",
    topic: "Cluster & Worker Threads",
    question: "In `cluster.on('exit', (worker) => ...)`, which boolean tells you the worker exited intentionally after `.disconnect()` rather than crashing?",
    options: [
      "worker.exitedAfterDisconnect",
      "worker.graceful",
      "worker.isDead()",
      "worker.cleanExit"
    ],
    correctIndex: 0,
    explanation: "Only respawn workers when `!worker.exitedAfterDisconnect` so intentional scale-down or graceful shutdown isn't respawned."
  },
  {
    id: "nodejs-hard-mcq-035",
    number: 35,
    refQuestionId: "nodejs-hard-051",
    topic: "AsyncLocalStorage & Context",
    question: "What does `AsyncLocalStorage` (`node:async_hooks`) enable in a Node.js server?",
    options: [
      "Persistent disk key-value storage",
      "Browser `localStorage` polyfill",
      "Shared memory across `cluster` processes",
      "Automatic propagation of request-scoped context (e.g., `requestId`, DB transaction) across `await`s, timers, and callbacks"
    ],
    correctIndex: 3,
    explanation: "`AsyncLocalStorage` tracks async execution flow so `als.getStore()` retrieves the active request's store anywhere in its async tree."
  },
  {
    id: "nodejs-hard-mcq-036",
    number: 36,
    refQuestionId: "nodejs-hard-052",
    topic: "AsyncLocalStorage & Context",
    question: "Why should `als.run(store, fn)` generally be preferred over `als.enterWith(store)`?",
    options: [
      "`enterWith` is deprecated and removed",
      "`als.run()` strictly scopes the store to `fn`'s execution tree, whereas `enterWith()` mutates the current frame and can leak into sibling callers",
      "`enterWith()` only works synchronously",
      "`als.run()` runs in a Worker thread"
    ],
    correctIndex: 1,
    explanation: "`als.run(store, fn)` isolates context cleanly to `fn` and restores the previous context on return."
  },
  {
    id: "nodejs-hard-mcq-037",
    number: 37,
    refQuestionId: "nodejs-hard-053",
    topic: "AsyncLocalStorage & Context",
    question: "If a legacy callback pool loses `AsyncLocalStorage` context when invoking a queued callback, how do you bind the original context?",
    options: [
      "Wrap the callback using `AsyncLocalStorage.snapshot()` or `AsyncResource.bind()` before enqueueing",
      "Pass `process.env` to the pool",
      "Call `als.disable()`",
      "Use `setTimeout(cb, 0)` inside the pool"
    ],
    correctIndex: 0,
    explanation: "`AsyncLocalStorage.snapshot()` captures the active store at call time so the wrapped callback runs inside the original context."
  },
  {
    id: "nodejs-hard-mcq-038",
    number: 38,
    refQuestionId: "nodejs-hard-055",
    topic: "AsyncLocalStorage & Context",
    question: "When an `EventEmitter` emits an event inside `als.run({ id: 2 }, () => ee.emit('x'))`, whose `AsyncLocalStorage` store does a listener see if registered earlier inside `{ id: 1 }`?",
    options: [
      "The registration store `{ id: 1 }`",
      "`undefined`",
      "The emitter call's store `{ id: 2 }`",
      "Both merged together"
    ],
    correctIndex: 2,
    explanation: "`emit()` runs listeners synchronously in the `emit()` caller's context (`{ id: 2 }`), unless bound earlier with `snapshot()`."
  },
  {
    id: "nodejs-hard-mcq-039",
    number: 39,
    refQuestionId: "nodejs-hard-057",
    topic: "AsyncLocalStorage & Context",
    question: "What does `als.exit(fn)` do inside an active `als.run()` context?",
    options: [
      "Terminates the Node.js process",
      "Runs `fn` outside the current `AsyncLocalStorage` store (`getStore()` returns `undefined`) without affecting callers after `exit` returns",
      "Permanently disables `als` globally",
      "Deletes the store's properties"
    ],
    correctIndex: 1,
    explanation: "`als.exit(fn)` temporarily clears the store for `fn` so background tasks spawned inside don't inherit request-scoped data."
  },
  {
    id: "nodejs-hard-mcq-040",
    number: 40,
    refQuestionId: "nodejs-hard-060",
    topic: "V8 Internals & Memory",
    question: "In V8's generational garbage collector, what happens to short-lived objects that survive two Scavenge (Minor GC) cycles?",
    options: [
      "They are immediately freed",
      "They trigger `SIGKILL`",
      "They move into `external` memory",
      "They are promoted from New Space (Young Generation) to Old Space"
    ],
    correctIndex: 3,
    explanation: "Objects surviving Scavenge semi-space copying in New Space are promoted to Old Space, managed by Mark-Sweep-Compact."
  },
  {
    id: "nodejs-hard-mcq-041",
    number: 41,
    refQuestionId: "nodejs-hard-061",
    topic: "V8 Internals & Memory",
    question: "If `process.memoryUsage()` shows `rss: 1.8 GB` while `heapUsed: 90 MB`, where is most of the memory likely allocated?",
    options: [
      "V8 New Space",
      "JavaScript string literals",
      "`Buffer`s / `ArrayBuffer`s (`external` / `arrayBuffers`) or native C++ addons",
      "`require.cache`"
    ],
    correctIndex: 2,
    explanation: "Large `rss` with tiny `heapUsed` points to off-heap allocations: `Buffer`s, `ArrayBuffer`s, or native C++ bindings."
  },
  {
    id: "nodejs-hard-mcq-042",
    number: 42,
    refQuestionId: "nodejs-hard-062",
    topic: "V8 Internals & Memory",
    question: "Why can a Node.js container with 1 GiB RAM and `--max-old-space-size=1024` still be killed by Linux OOM (`exit 137`)?",
    options: [
      "`--max-old-space-size` only caps V8's Old Space JS heap, excluding New Space, code space, C++ `Buffer`s, and OS stack (`rss`)",
      "`--max-old-space-size` is measured in kilobytes",
      "Linux ignores `--max-old-space-size`",
      "V8 multiplies the flag by 2"
    ],
    correctIndex: 0,
    explanation: "Total process `rss` exceeds V8's Old Space; always leave ~25–35% container RAM headroom for buffers, native memory, and V8 overhead."
  },
  {
    id: "nodejs-hard-mcq-043",
    number: 43,
    refQuestionId: "nodejs-hard-063",
    topic: "V8 Internals & Memory",
    question: "In Chrome DevTools' 3-snapshot memory leak workflow, which view shows the reference chain keeping a leaked object from being garbage-collected?",
    options: [
      "Summary -> Shallow Size",
      "Allocation Sampling",
      "Console -> Stack",
      "Retainers tree"
    ],
    correctIndex: 3,
    explanation: "The **Retainers** tree traces upward from the leaked object to the global root, timer, or closure keeping it alive."
  },
  {
    id: "nodejs-hard-mcq-044",
    number: 44,
    refQuestionId: "nodejs-hard-064",
    topic: "V8 Internals & Memory",
    question: "Why is calling `v8.writeHeapSnapshot()` on a live, high-traffic production instance risky?",
    options: [
      "It corrupts `package-lock.json`",
      "It synchronously pauses the main event loop thread while walking the heap and spikes disk/memory usage",
      "It clears all active sessions",
      "It disables V8 Ignition"
    ],
    correctIndex: 1,
    explanation: "Heap snapshot generation is a stop-the-world operation; isolate the instance from traffic first or use low-overhead `--heap-prof`."
  },
  {
    id: "nodejs-hard-mcq-045",
    number: 45,
    refQuestionId: "nodejs-hard-065",
    topic: "V8 Internals & Memory",
    question: "In a V8 heap snapshot, what does **Retained Size** measure?",
    options: [
      "The total memory that would be freed if that object were garbage-collected (including objects reachable only through it)",
      "Only the bytes used directly by the object's own fields",
      "The total process `rss`",
      "The size on disk of the `.heapsnapshot` file"
    ],
    correctIndex: 0,
    explanation: "Shallow Size is the object's own direct bytes; Retained Size includes the entire subgraph exclusively held alive by that object."
  },
  {
    id: "nodejs-hard-mcq-046",
    number: 46,
    refQuestionId: "nodejs-hard-067",
    topic: "V8 Internals & Memory",
    question: "How can keeping a tiny 12-byte `Buffer` slice in a long-lived cache pin 8 KiB of memory?",
    options: [
      "Every `Buffer` has a minimum 8 KiB header",
      "V8 aligns strings to 8 KiB pages",
      "Small `Buffer` allocations (<4 KiB) slice from Node's shared 8 KiB `ArrayBuffer` slab pool, keeping the whole slab alive",
      "UTF-8 expands 12 bytes to 8 KiB"
    ],
    correctIndex: 2,
    explanation: "Views sliced from `Buffer.poolSize` (8192 bytes) keep the parent 8 KiB `ArrayBuffer` referenced until all slices are freed."
  },
  {
    id: "nodejs-hard-mcq-047",
    number: 47,
    refQuestionId: "nodejs-hard-069",
    topic: "V8 Internals & Memory",
    question: "Which pair of ES2021 features lets an in-memory cache hold weak references to values AND remove stale string keys automatically after GC?",
    options: [
      "Map and Set",
      "Symbol and BigInt",
      "Proxy and Reflect",
      "WeakRef and FinalizationRegistry"
    ],
    correctIndex: 3,
    explanation: "`WeakRef` avoids preventing GC of the cached object, and `FinalizationRegistry` triggers key cleanup once the object is collected."
  },
  {
    id: "nodejs-hard-mcq-048",
    number: 48,
    refQuestionId: "nodejs-hard-070",
    topic: "V8 Internals & Memory",
    question: "In V8's execution pipeline, what is **Ignition** vs **TurboFan**?",
    options: [
      "Ignition is the garbage collector; TurboFan is the event loop",
      "Ignition is the bytecode interpreter; TurboFan is the top-tier optimizing JIT compiler",
      "Ignition compiles TypeScript; TurboFan runs WebAssembly",
      "Ignition manages Worker threads; TurboFan manages HTTP"
    ],
    correctIndex: 1,
    explanation: "V8 executes bytecode in Ignition first and compiles hot functions up through Sparkplug, Maglev, and TurboFan."
  },
  {
    id: "nodejs-hard-mcq-049",
    number: 49,
    refQuestionId: "nodejs-hard-071",
    topic: "V8 Internals & Memory",
    question: "Why does initializing object properties in a consistent order inside constructors improve V8 performance?",
    options: [
      "It shrinks JSON output",
      "It prevents Prototype Pollution",
      "Objects share the same V8 Hidden Class (Map), keeping Inline Caches monomorphic instead of polymorphic/megamorphic",
      "It allows objects to bypass GC"
    ],
    correctIndex: 2,
    explanation: "Consistent property initialization order produces one shared Hidden Class so V8 Inline Caches hit direct memory offsets."
  },
  {
    id: "nodejs-hard-mcq-050",
    number: 50,
    refQuestionId: "nodejs-hard-073",
    topic: "V8 Internals & Memory",
    question: "Why is starting Node.js with `--inspect=0.0.0.0:9229` on a reachable network a critical security vulnerability?",
    options: [
      "The V8 Inspector protocol has no authentication and grants full Remote Code Execution to anyone reaching port 9229",
      "It doubles memory consumption",
      "It exposes `.env` files over HTTP GET `/`",
      "It disables TLS on port 443"
    ],
    correctIndex: 0,
    explanation: "Anyone able to connect to the Inspector WebSocket on 9229 can evaluate arbitrary JS (`process`, `child_process`) inside the server."
  },
  {
    id: "nodejs-hard-mcq-051",
    number: 51,
    refQuestionId: "nodejs-hard-075",
    topic: "V8 Internals & Memory",
    question: "What advantage do `v8.serialize()` / `v8.deserialize()` have over `JSON.stringify()` / `JSON.parse()` for Node-to-Node binary caching?",
    options: [
      "JSON cannot store numbers",
      "They natively preserve `Buffer`, `Date`, `Map`, `Set`, `BigInt`, `RegExp`, and circular references in binary format",
      "They produce human-readable YAML",
      "They automatically encrypt values"
    ],
    correctIndex: 1,
    explanation: "`v8.serialize` encodes rich JS types and binary buffers directly without base64/JSON conversion overhead."
  },
  {
    id: "nodejs-hard-mcq-052",
    number: 52,
    refQuestionId: "nodejs-hard-078",
    topic: "V8 Internals & Memory",
    question: "What does Node.js's `--build-snapshot` feature optimize?",
    options: [
      "Docker image layer compression",
      "NPM package download speed",
      "Database query caching",
      "Cold-start latency by pre-executing initialization JS into a V8 heap blob at build time"
    ],
    correctIndex: 3,
    explanation: "Startup snapshots serialize a pre-initialized V8 heap at build time so runtime startup skips parsing and boot initialization."
  },
  {
    id: "nodejs-hard-mcq-053",
    number: 53,
    refQuestionId: "nodejs-hard-079",
    topic: "Graceful Shutdown & Production Ops",
    question: "During graceful `SIGTERM` shutdown, what should happen right after setting the readiness check (`/readyz`) to `503`?",
    options: [
      "Call `server.close()` (and `server.closeIdleConnections()`) to stop new connections while draining in-flight requests, then close DB pools",
      "Call `process.exit(0)` immediately",
      "Close the database pool before `server.close()`",
      "Call `cluster.fork()`"
    ],
    correctIndex: 0,
    explanation: "Stop accepting new requests and drain in-flight HTTP responses *before* closing database pools so active requests don't fail mid-flight."
  },
  {
    id: "nodejs-hard-mcq-054",
    number: 54,
    refQuestionId: "nodejs-hard-080",
    topic: "Graceful Shutdown & Production Ops",
    question: "Why can `server.close()` appear to stall for 60+ seconds during shutdown, and which Node 18.2+ method resolves it cleanly?",
    options: [
      "V8 GC locks the socket; call `global.gc()`",
      "Idle HTTP keep-alive sockets keep `server.close()` waiting; call `server.closeIdleConnections()`",
      "`server.close()` waits for DNS TTL; call `dns.clear()`",
      "Streams ignore `SIGTERM`; call `process.kill()`"
    ],
    correctIndex: 1,
    explanation: "`server.closeIdleConnections()` immediately drops idle keep-alive TCP sockets while letting active in-flight requests complete."
  },
  {
    id: "nodejs-hard-mcq-055",
    number: 55,
    refQuestionId: "nodejs-hard-081",
    topic: "Graceful Shutdown & Production Ops",
    question: "How should `server.keepAliveTimeout` and `server.headersTimeout` be configured when Node runs behind an AWS ALB with a 60-second idle timeout?",
    options: [
      "`keepAliveTimeout` = 5000 ms (default), `headersTimeout` = 4000 ms",
      "`keepAliveTimeout` = 0",
      "`keepAliveTimeout` > 60,000 ms (e.g., 65,000 ms) and `headersTimeout` > `keepAliveTimeout` (e.g., 66,000 ms)",
      "`headersTimeout` = 1000 ms"
    ],
    correctIndex: 2,
    explanation: "Keeping Node's `keepAliveTimeout` above the ALB's idle timeout prevents race-condition `502 Bad Gateway` errors, and `headersTimeout` must exceed `keepAliveTimeout`."
  },
  {
    id: "nodejs-hard-mcq-056",
    number: 56,
    refQuestionId: "nodejs-hard-082",
    topic: "Graceful Shutdown & Production Ops",
    question: "Why can `CMD npm start` in a Dockerfile break graceful `SIGTERM` shutdown in Node.js?",
    options: [
      "Docker only sends `SIGINT`",
      "Docker forbids `npm` in containers",
      "`npm start` ignores `process.env`",
      "Shell-form `CMD` runs `/bin/sh` as `PID 1`, which may not forward `SIGTERM` to the child `node` process; use exec-form `CMD [\"node\", ...]` or `tini`"
    ],
    correctIndex: 3,
    explanation: "Use exec-form `CMD [\"node\", \"server.js\"]` (or an init wrapper like `tini`) so `SIGTERM` is delivered directly to Node."
  },
  {
    id: "nodejs-hard-mcq-057",
    number: 57,
    refQuestionId: "nodejs-hard-083",
    topic: "Graceful Shutdown & Production Ops",
    question: "How do you perform a zero-downtime rolling reload across workers in `node:cluster`?",
    options: [
      "Kill all workers at once and fork new ones",
      "Restart the OS",
      "Clear `require.cache` in the primary process",
      "Fork a new worker, wait for its `'listening'` event, then disconnect/drain the old worker one by one"
    ],
    correctIndex: 3,
    explanation: "Waiting for each replacement worker to emit `'listening'` before draining the old worker guarantees active capacity throughout the reload."
  },
  {
    id: "nodejs-hard-mcq-058",
    number: 58,
    refQuestionId: "nodejs-hard-085",
    topic: "Graceful Shutdown & Production Ops",
    question: "Which `http.Server` timeouts mitigate Slowloris attacks that trickle request headers or bodies slowly?",
    options: [
      "`server.dnsTimeout` and `server.tlsTimeout`",
      "`server.corsTimeout` and `server.poolTimeout`",
      "`server.headersTimeout` and `server.requestTimeout`",
      "`server.pingTimeout` and `server.idleTimeout`"
    ],
    correctIndex: 2,
    explanation: "`headersTimeout` caps header arrival time and `requestTimeout` caps total request arrival time."
  },
  {
    id: "nodejs-hard-mcq-059",
    number: 59,
    refQuestionId: "nodejs-hard-086",
    topic: "Graceful Shutdown & Production Ops",
    question: "Which environment variable passes Node CLI flags like `--enable-source-maps` or `--max-old-space-size=2048` automatically to Node processes?",
    options: [
      "NODE_FLAGS",
      "NODE_OPTIONS",
      "V8_ARGS",
      "NPM_CONFIG_NODE"
    ],
    correctIndex: 1,
    explanation: "Node automatically reads space-separated runtime flags from `process.env.NODE_OPTIONS` at startup."
  },
  {
    id: "nodejs-hard-mcq-060",
    number: 60,
    refQuestionId: "nodejs-hard-087",
    topic: "Graceful Shutdown & Production Ops",
    question: "What causes an `EPIPE` error in Node.js?",
    options: [
      "Writing to a pipe or socket whose receiving/reading end has already closed",
      "Syntax error in an ESM import",
      "Running out of disk space",
      "An expired SSL certificate"
    ],
    correctIndex: 0,
    explanation: "`EPIPE` (Broken Pipe) occurs when writing data after the remote socket or downstream pipe reader closed."
  },
  {
    id: "nodejs-hard-mcq-061",
    number: 61,
    refQuestionId: "nodejs-hard-088",
    topic: "Graceful Shutdown & Production Ops",
    question: "How did Node.js 20+ mitigate dual-stack IPv6/IPv4 `ECONNREFUSED`/`ETIMEDOUT` failures when connecting to `localhost` or broken IPv6 hosts?",
    options: [
      "It removed IPv6 support",
      "It hardcoded `127.0.0.1` for all domains",
      "It enabled Happy Eyeballs (`autoSelectFamily`) by default, trying both address families smoothly",
      "It disabled `dns.lookup()`"
    ],
    correctIndex: 2,
    explanation: "Node 20 enabled `net.setDefaultAutoSelectFamily(true)` (Happy Eyeballs) by default to fall back cleanly between IPv6 and IPv4."
  },
  {
    id: "nodejs-hard-mcq-062",
    number: 62,
    refQuestionId: "nodejs-hard-090",
    topic: "Security & Diagnostics",
    question: "Which JSON payload keys must deep-merge utilities block to prevent Prototype Pollution?",
    options: [
      "`id`, `name`, `value`",
      "`__proto__`, `constructor`, `prototype`",
      "`toString`, `length`, `keys`",
      "`async`, `await`, `export`"
    ],
    correctIndex: 1,
    explanation: "Assigning `__proto__`, `constructor.prototype`, or `prototype` during recursive merges mutates `Object.prototype` across the process."
  },
  {
    id: "nodejs-hard-mcq-063",
    number: 63,
    refQuestionId: "nodejs-hard-090",
    topic: "Security & Diagnostics",
    question: "Which Node.js CLI flag completely removes `Object.prototype.__proto__` to harden apps against Prototype Pollution?",
    options: [
      "--no-proto-pollution",
      "--strict-objects",
      "--freeze-prototypes",
      "--disable-proto=delete"
    ],
    correctIndex: 3,
    explanation: "`node --disable-proto=delete` (or `=throw`) removes/blocks `Object.prototype.__proto__` accessors."
  },
  {
    id: "nodejs-hard-mcq-064",
    number: 64,
    refQuestionId: "nodejs-hard-091",
    topic: "Security & Diagnostics",
    question: "Why is a ReDoS regex like `/^(a+)+$/` devastating specifically to Node.js compared to multi-threaded runtimes?",
    options: [
      "It corrupts the filesystem",
      "It overflows `Buffer` memory",
      "Catastrophic backtracking on one tiny input freezes the single main event loop thread for all connected clients",
      "It leaks `process.env`"
    ],
    correctIndex: 2,
    explanation: "Because JS executes on one thread, seconds of exponential regex backtracking stall the entire server for every user."
  },
  {
    id: "nodejs-hard-mcq-065",
    number: 65,
    refQuestionId: "nodejs-hard-092",
    topic: "Security & Diagnostics",
    question: "How do you prevent `crypto.timingSafeEqual` from leaking secret length when comparing two arbitrary-length strings?",
    options: [
      "Hash both strings with SHA-256 (or HMAC) to fixed 32-byte digests, then compare the digests with `timingSafeEqual`",
      "Compare `a === b` first",
      "Pad with spaces using `padEnd`",
      "Use `Buffer.compare()`"
    ],
    correctIndex: 0,
    explanation: "Hashing both strings produces equal-length 32-byte buffers, eliminating both length errors and timing side-channels."
  },
  {
    id: "nodejs-hard-mcq-066",
    number: 66,
    refQuestionId: "nodejs-hard-093",
    topic: "Security & Diagnostics",
    question: "Why is checking `url.hostname !== '127.0.0.1'` insufficient against SSRF when fetching user-provided URLs?",
    options: [
      "`fetch()` doesn't check hostnames",
      "TLS blocks `127.0.0.1` anyway",
      "`url.hostname` is case-sensitive",
      "Attackers can use `localhost`, `::1`, `169.254.169.254`, HTTP redirects, or DNS rebinding to reach internal IPs"
    ],
    correctIndex: 3,
    explanation: "Complete SSRF defense validates resolved IPs against private/link-local CIDRs, disables auto-redirects, and pins the validated IP."
  },
  {
    id: "nodejs-hard-mcq-067",
    number: 67,
    refQuestionId: "nodejs-hard-094",
    topic: "Security & Diagnostics",
    question: "What vulnerability can enabling `--insecure-http-parser` expose a Node.js server to?",
    options: [
      "SQL injection",
      "HTTP Request Smuggling due to relaxed RFC framing validation",
      "Memory leaks in `Buffer`",
      "Prototype Pollution"
    ],
    correctIndex: 1,
    explanation: "Relaxing `llhttp`'s strict header/Content-Length/Transfer-Encoding rules enables proxy-backend desynchronization (Request Smuggling)."
  },
  {
    id: "nodejs-hard-mcq-068",
    number: 68,
    refQuestionId: "nodejs-hard-095",
    topic: "Security & Diagnostics",
    question: "What does running `node --permission --allow-fs-read=./data app.js` restrict by default?",
    options: [
      "Filesystem writes, reads outside `./data`, spawning child processes, and creating workers unless explicitly allowed",
      "Only network ports",
      "Only `console.log`",
      "Only `eval()`"
    ],
    correctIndex: 0,
    explanation: "Node's Permission Model (`--permission`) denies fs, child_process, and worker capabilities unless explicitly whitelisted."
  },
  {
    id: "nodejs-hard-mcq-069",
    number: 69,
    refQuestionId: "nodejs-hard-096",
    topic: "Security & Diagnostics",
    question: "Which CI flag blocks malicious third-party packages from executing `postinstall` shell commands during install?",
    options: [
      "npm ci --no-audit",
      "npm install --safe",
      "npm ci --ignore-scripts",
      "npm ci --frozen"
    ],
    correctIndex: 2,
    explanation: "`--ignore-scripts` prevents npm from running `preinstall`/`install`/`postinstall` lifecycle scripts automatically."
  },
  {
    id: "nodejs-hard-mcq-070",
    number: 70,
    refQuestionId: "nodejs-hard-097",
    topic: "Security & Diagnostics",
    question: "Why does `node:diagnostics_channel` check `channel.hasSubscribers` before calling `channel.publish(...)`?",
    options: [
      "`publish()` throws if no subscribers exist",
      "To skip constructing payload objects entirely on hot paths when no APM/logger is listening",
      "To deduplicate subscribers",
      "To switch to `worker_threads`"
    ],
    correctIndex: 1,
    explanation: "Guarding with `if (ch.hasSubscribers)` reduces instrumentation overhead to a single boolean check when unsubscribed."
  },
  {
    id: "nodejs-hard-mcq-071",
    number: 71,
    refQuestionId: "nodejs-hard-099",
    topic: "Security & Diagnostics",
    question: "Which `node:perf_hooks` class asynchronously receives `'measure'`, `'gc'`, and `'http'` timeline entries?",
    options: [
      "PerformanceMonitor",
      "MetricsWatcher",
      "PerfEmitter",
      "PerformanceObserver"
    ],
    correctIndex: 3,
    explanation: "`new PerformanceObserver(cb).observe({ entryTypes: [...] })` subscribes to performance timeline entries asynchronously."
  },
  {
    id: "nodejs-hard-mcq-072",
    number: 72,
    refQuestionId: "nodejs-hard-100",
    topic: "Security & Diagnostics",
    question: "How do you observe V8 Garbage Collection pause durations programmatically inside Node.js?",
    options: [
      "`new PerformanceObserver(cb).observe({ entryTypes: ['gc'] })`",
      "`process.on('gc', ...)`",
      "`v8.on('sweep', ...)`",
      "`os.gcStats()`"
    ],
    correctIndex: 0,
    explanation: "Subscribing a `PerformanceObserver` to `'gc'` entries reports `entry.duration` and `detail.kind` for each GC cycle."
  },
  {
    id: "nodejs-hard-mcq-073",
    number: 73,
    refQuestionId: "nodejs-hard-101",
    topic: "Security & Diagnostics",
    question: "Which built-in command executes tests written with `node:test` and outputs native V8 coverage?",
    options: [
      "node --jest",
      "node --coverage-run",
      "node --test --experimental-test-coverage",
      "npm test --v8"
    ],
    correctIndex: 2,
    explanation: "`node --test` runs the native test runner and `--experimental-test-coverage` collects V8 coverage natively."
  },
  {
    id: "nodejs-hard-mcq-074",
    number: 74,
    refQuestionId: "nodejs-hard-102",
    topic: "Security & Diagnostics",
    question: "How can an app capture a CPU profile programmatically at runtime without opening `--inspect` TCP port 9229?",
    options: [
      "Using `os.cpus()`",
      "Using `console.profile()` only",
      "Reading `/proc/cpuinfo`",
      "Using `node:inspector/promises` `Session` (`Profiler.start` / `Profiler.stop`)"
    ],
    correctIndex: 3,
    explanation: "`node:inspector` `Session` connects in-process to the V8 inspector without exposing any external network port."
  },
  {
    id: "nodejs-hard-mcq-075",
    number: 75,
    refQuestionId: "nodejs-hard-104",
    topic: "Security & Diagnostics",
    question: "What does `Corepack` read from `package.json` to ensure every developer uses the exact same `pnpm` or `yarn` version?",
    options: [
      "engines.npm",
      "packageManager",
      "scripts.setup",
      "volta.yarn"
    ],
    correctIndex: 1,
    explanation: "Corepack reads `\"packageManager\": \"pnpm@x.y.z\"` in `package.json` and transparently runs that exact version."
  },
  {
    id: "nodejs-hard-mcq-076",
    number: 76,
    refQuestionId: "nodejs-hard-004",
    topic: "Event Loop & libuv",
    question: "When the `libuv` Poll queue is empty and a `setImmediate()` callback IS queued, what does the Poll phase do?",
    options: [
      "Blocks indefinitely waiting for network I/O",
      "Exits the Node process",
      "Ends immediately and advances to the Check phase to run `setImmediate()`",
      "Jumps backward to Timers"
    ],
    correctIndex: 2,
    explanation: "Poll only blocks when no `setImmediate()` callbacks are waiting; if `setImmediate()` is scheduled, Poll moves straight to Check."
  },
  {
    id: "nodejs-hard-mcq-077",
    number: 77,
    refQuestionId: "nodejs-hard-008",
    topic: "Event Loop & libuv",
    question: "Which Linux kernel mechanism does `libuv` use to multiplex thousands of non-blocking network sockets on a single thread?",
    options: [
      "epoll",
      "fork()",
      "kqueue",
      "IOCP"
    ],
    correctIndex: 0,
    explanation: "`libuv` uses `epoll` on Linux, `kqueue` on macOS/BSD, and `IOCP` on Windows."
  },
  {
    id: "nodejs-hard-mcq-078",
    number: 78,
    refQuestionId: "nodejs-hard-016",
    topic: "Event Loop & libuv",
    question: "Why does the Node.js team recommend `queueMicrotask()` over `process.nextTick()` for most new userland code?",
    options: [
      "`process.nextTick()` is deprecated and removed in Node 22",
      "`queueMicrotask()` is Web-standard and less likely to starve I/O than `nextTick`",
      "`queueMicrotask()` runs on `libuv` worker threads",
      "`process.nextTick()` runs after `setTimeout`"
    ],
    correctIndex: 1,
    explanation: "`queueMicrotask()` follows the cross-platform ECMAScript microtask queue without `nextTick`'s pre-microtask starvation risks."
  },
  {
    id: "nodejs-hard-mcq-079",
    number: 79,
    refQuestionId: "nodejs-hard-018",
    topic: "Event Loop & libuv",
    question: "In which `libuv` phase do `socket.on('close')` callbacks run after `socket.destroy()`?",
    options: [
      "Pending Callbacks",
      "Poll",
      "Close Callbacks",
      "Check"
    ],
    correctIndex: 2,
    explanation: "Abrupt handle destruction (`socket.destroy()`) schedules `'close'` callbacks in the Close Callbacks phase."
  },
  {
    id: "nodejs-hard-mcq-080",
    number: 80,
    refQuestionId: "nodejs-hard-026",
    topic: "Advanced Streams & Backpressure",
    question: "What happens if an `AbortSignal` passed to `await pipeline(r, t, w, { signal })` aborts mid-transfer?",
    options: [
      "Only `r` is paused; `w` stays open",
      "Nothing unless `autoDestroy` is false",
      "It waits for `w` to finish flushing first",
      "`pipeline()` destroys all streams in the chain and rejects with an `AbortError`"
    ],
    correctIndex: 3,
    explanation: "`pipeline()` wires the `AbortSignal` to destroy every stream in the pipeline cleanly and reject with `AbortError`."
  },
  {
    id: "nodejs-hard-mcq-081",
    number: 81,
    refQuestionId: "nodejs-hard-028",
    topic: "Advanced Streams & Backpressure",
    question: "What does `autoDestroy: true` (default) ensure when a stream finishes or errors?",
    options: [
      "It automatically calls `stream.destroy()` so `_destroy()` releases native descriptors/sockets",
      "It deletes the underlying file from disk",
      "It clears `require.cache`",
      "It retries failed writes"
    ],
    correctIndex: 0,
    explanation: "`autoDestroy: true` guarantees `_destroy()` runs upon completion or error, preventing descriptor leaks."
  },
  {
    id: "nodejs-hard-mcq-082",
    number: 82,
    refQuestionId: "nodejs-hard-033",
    topic: "Advanced Streams & Backpressure",
    question: "How does a Web Streams `WritableStreamDefaultWriter` wait for backpressure to clear before writing?",
    options: [
      "Await `writer.ready` (or check `writer.desiredSize > 0`)",
      "Listen to `writer.on('drain')`",
      "Call `writer.cork()`",
      "Check `writer.writableLength`"
    ],
    correctIndex: 0,
    explanation: "Web Streams expose `await writer.ready` and `writer.desiredSize` for backpressure signaling."
  },
  {
    id: "nodejs-hard-mcq-083",
    number: 83,
    refQuestionId: "nodejs-hard-041",
    topic: "Cluster & Worker Threads",
    question: "Which `Atomics` method allows the main event loop thread to wait on a `SharedArrayBuffer` change **without** blocking the event loop?",
    options: [
      "Atomics.wait()",
      "Atomics.poll()",
      "Atomics.sleep()",
      "Atomics.waitAsync()"
    ],
    correctIndex: 3,
    explanation: "`Atomics.wait()` blocks synchronously (safe only in Workers); `Atomics.waitAsync()` returns a Promise suitable for the main thread."
  },
  {
    id: "nodejs-hard-mcq-084",
    number: 84,
    refQuestionId: "nodejs-hard-044",
    topic: "Cluster & Worker Threads",
    question: "Inside a `Worker` script, how do you send a message back to the thread that spawned it?",
    options: [
      "process.send(msg)",
      "globalThis.emit(msg)",
      "parentPort.postMessage(msg)",
      "workerData.send(msg)"
    ],
    correctIndex: 2,
    explanation: "`parentPort` from `node:worker_threads` is the `MessagePort` connected back to the spawning parent thread."
  },
  {
    id: "nodejs-hard-mcq-085",
    number: 85,
    refQuestionId: "nodejs-hard-048",
    topic: "Cluster & Worker Threads",
    question: "Why do Kubernetes deployments typically run 1 Node.js process per container instead of `node:cluster` inside every container?",
    options: [
      "`node:cluster` doesn't work on Linux",
      "One process per container aligns cleanly with cgroup CPU/memory limits, pod health probes, and orchestrator scaling",
      "Kubernetes forbids `fork()`",
      "Containers only have 1 thread"
    ],
    correctIndex: 1,
    explanation: "Orchestrators handle process supervision, rolling deploys, and per-replica resource limits cleaner with 1 process per pod."
  },
  {
    id: "nodejs-hard-mcq-086",
    number: 86,
    refQuestionId: "nodejs-hard-054",
    topic: "AsyncLocalStorage & Context",
    question: "Why is `AsyncLocalStorage` far faster in Node 16+/20+ than using `async_hooks.createHook()` directly?",
    options: [
      "`AsyncLocalStorage` runs in C++ threads",
      "`AsyncLocalStorage` disables Promises",
      "`createHook` only tracks `setTimeout`",
      "`AsyncLocalStorage` skips JavaScript `init`/`before`/`after` hook callbacks on Promises via native V8 context propagation"
    ],
    correctIndex: 3,
    explanation: "Modern Node propagates `AsyncLocalStorage` natively through V8 `AsyncContextFrame` without firing JS lifecycle hooks per Promise."
  },
  {
    id: "nodejs-hard-mcq-087",
    number: 87,
    refQuestionId: "nodejs-hard-058",
    topic: "AsyncLocalStorage & Context",
    question: "What risk arises when two parallel `Promise.all` branches within the same request mutate `als.getStore().step = ...`?",
    options: [
      "V8 throws `TypeError`",
      "`als.getStore()` becomes `null`",
      "Both branches share the exact same store object reference, causing race conditions between parallel branches",
      "It triggers a memory leak"
    ],
    correctIndex: 2,
    explanation: "Parallel branches inside one `als.run()` share the same store reference; treat stores as immutable or fork child `als.run()` scopes."
  },
  {
    id: "nodejs-hard-mcq-088",
    number: 88,
    refQuestionId: "nodejs-hard-066",
    topic: "V8 Internals & Memory",
    question: "How can an idle closure cause a memory leak through another long-lived sibling closure in the same outer function?",
    options: [
      "Sibling inner functions share one V8 lexical Context; if one long-lived closure stays referenced, variables captured by any sibling remain retained",
      "Closures copy the entire V8 heap",
      "V8 never garbage-collects closures",
      "Arrow functions ignore GC"
    ],
    correctIndex: 0,
    explanation: "Shared V8 closure Context objects retain variables needed by any inner function in that scope as long as any sibling closure lives."
  },
  {
    id: "nodejs-hard-mcq-089",
    number: 89,
    refQuestionId: "nodejs-hard-072",
    topic: "V8 Internals & Memory",
    question: "Which built-in CLI flags write low-overhead sampling CPU and heap allocation profiles directly to disk without DevTools?",
    options: [
      "`--trace-sync-io` and `--inspect`",
      "`--dump-cpu` and `--dump-ram`",
      "`--prof-process` and `--v8-options`",
      "`--cpu-prof` and `--heap-prof`"
    ],
    correctIndex: 3,
    explanation: "`--cpu-prof` emits `.cpuprofile` flamegraphs and `--heap-prof` emits `.heapprofile` allocation samples."
  },
  {
    id: "nodejs-hard-mcq-090",
    number: 90,
    refQuestionId: "nodejs-hard-074",
    topic: "V8 Internals & Memory",
    question: "Which `node:v8` function breaks down memory usage across `new_space`, `old_space`, `code_space`, and `large_object_space`?",
    options: [
      "v8.getHeapStatistics()",
      "v8.getHeapSpaceStatistics()",
      "v8.memoryBreakdown()",
      "process.memoryUsage()"
    ],
    correctIndex: 1,
    explanation: "`v8.getHeapSpaceStatistics()` returns per-space size, used, and available metrics."
  },
  {
    id: "nodejs-hard-mcq-091",
    number: 91,
    refQuestionId: "nodejs-hard-076",
    topic: "V8 Internals & Memory",
    question: "What effect does V8 pointer compression have on 64-bit Node.js processes?",
    options: [
      "It cuts V8 JS heap memory usage significantly using 32-bit offsets inside a ~4 GiB per-isolate cage",
      "It doubles memory usage for 64-bit pointers",
      "It compresses `Buffer` payloads with zlib",
      "It limits `process.pid` to 32 bits"
    ],
    correctIndex: 0,
    explanation: "Pointer compression stores 32-bit compressed pointers relative to a 4 GiB base, saving ~40% heap RAM while capping an isolate near ~4 GiB."
  },
  {
    id: "nodejs-hard-mcq-092",
    number: 92,
    refQuestionId: "nodejs-hard-077",
    topic: "V8 Internals & Memory",
    question: "Which Node CLI flag automatically writes a `.heapsnapshot` right before V8 aborts with `JavaScript heap out of memory`?",
    options: [
      "--snapshot-on-oom",
      "--write-heap-on-crash",
      "--heapsnapshot-near-heap-limit=1",
      "--v8-oom-dump"
    ],
    correctIndex: 2,
    explanation: "`--heapsnapshot-near-heap-limit=N` captures up to N heap snapshots when V8 approaches the Old Space limit."
  },
  {
    id: "nodejs-hard-mcq-093",
    number: 93,
    refQuestionId: "nodejs-hard-084",
    topic: "Graceful Shutdown & Production Ops",
    question: "Why do Kubernetes Node.js pods often include a short `preStop` sleep (e.g., 5s) alongside `SIGTERM` handling?",
    options: [
      "To give V8 time to run GC",
      "Because `SIGTERM` fires concurrently with async kube-proxy/Ingress endpoint removal, so closing immediately drops in-flight routed connections",
      "Kubernetes requires every pod to sleep 5s",
      "To wait for `npm ci` to finish"
    ],
    correctIndex: 1,
    explanation: "A brief `preStop` delay ensures load balancers stop routing new traffic to the pod IP before `server.close()` shuts down the socket."
  },
  {
    id: "nodejs-hard-mcq-094",
    number: 94,
    refQuestionId: "nodejs-hard-089",
    topic: "Graceful Shutdown & Production Ops",
    question: "What happens to your `process.on('SIGKILL', cleanup)` handler when a container receives `SIGKILL` (`kill -9`)?",
    options: [
      "It runs synchronously before exit",
      "It waits 10 seconds first",
      "It converts `SIGKILL` to `SIGTERM`",
      "It never runs; `SIGKILL` cannot be caught or handled by any process, and the kernel terminates Node immediately"
    ],
    correctIndex: 3,
    explanation: "`SIGKILL` is uncatchable at the OS level; Node even throws or ignores registering a handler for `SIGKILL` depending on platform."
  },
  {
    id: "nodejs-hard-mcq-095",
    number: 95,
    refQuestionId: "nodejs-hard-091",
    topic: "Security & Diagnostics",
    question: "Which library or technique neutralizes ReDoS catastrophic backtracking in untrusted regex matching?",
    options: [
      "Wrapping `RegExp.test` in `async/await`",
      "Adding the `/g` flag",
      "Using `re2` (finite-automaton linear-time engine) or removing nested quantifiers + capping input length",
      "Running `RegExp` inside `node:vm`"
    ],
    correctIndex: 2,
    explanation: "Non-backtracking engines like `re2` guarantee linear-time matching, eliminating exponential backtracking freezes."
  },
  {
    id: "nodejs-hard-mcq-096",
    number: 96,
    refQuestionId: "nodejs-hard-098",
    topic: "Security & Diagnostics",
    question: "What does `diagnostics_channel.tracingChannel('name')` provide for instrumentation libraries?",
    options: [
      "Five coordinated lifecycle channels (`start`, `end`, `asyncStart`, `asyncEnd`, `error`) to trace sync and async functions cleanly",
      "Automatic SQL query sanitization",
      "A replacement for `console.trace()`",
      "Browser DevTools network mocking"
    ],
    correctIndex: 0,
    explanation: "`tracingChannel` bundles the 5 lifecycle channels with `tracePromise()`/`traceSync()` helpers for APM tracers."
  },
  {
    id: "nodejs-hard-mcq-097",
    number: 97,
    refQuestionId: "nodejs-hard-103",
    topic: "Security & Diagnostics",
    question: "Where do custom ESM `resolve` and `load` hooks registered via `module.register()` execute in Node.js 20.6+?",
    options: [
      "Synchronously on the main thread before every `import`",
      "In an isolated off-main-thread loader worker thread",
      "Inside `node:cluster` primary",
      "Inside `libuv` Poll"
    ],
    correctIndex: 1,
    explanation: "`module.register()` isolates ESM loader hooks in a dedicated worker thread so loader state doesn't pollute application globals."
  },
  {
    id: "nodejs-hard-mcq-098",
    number: 98,
    refQuestionId: "nodejs-hard-105",
    topic: "Security & Diagnostics",
    question: "Why can `JSON.parse()` on a 50 MB request payload act as a Denial-of-Service vector in Node.js?",
    options: [
      "`JSON.parse()` deletes `Buffer` pools",
      "`JSON.parse()` runs on `UV_THREADPOOL_SIZE`",
      "`JSON.parse()` opens extra TCP sockets",
      "`JSON.parse()` executes synchronously on the single main JS thread, blocking all concurrent requests for hundreds of milliseconds"
    ],
    correctIndex: 3,
    explanation: "Parsing massive JSON strings blocks the single event loop thread; enforce tight body size limits or stream-parse huge JSON."
  },
  {
    id: "nodejs-hard-mcq-099",
    number: 99,
    refQuestionId: "nodejs-hard-056",
    topic: "AsyncLocalStorage & Context",
    question: "How does `AsyncLocalStorage` simplify passing a database transaction client across service and repository layers?",
    options: [
      "`withTransaction()` runs `txAls.run(txClient, fn)` so any repository inside `fn` reads `txAls.getStore()` without threading `tx` as a parameter",
      "It attaches `tx` to `global.tx`",
      "It compiles SQL queries in C++",
      "It disables connection pooling"
    ],
    correctIndex: 0,
    explanation: "Scoping the transaction client via `txAls.run()` keeps concurrent requests isolated while avoiding `tx` prop-drilling."
  },
  {
    id: "nodejs-hard-mcq-100",
    number: 100,
    refQuestionId: "nodejs-hard-068",
    topic: "V8 Internals & Memory",
    question: "Which caching mistake is one of the most frequent causes of slow, steady `heapUsed` growth in production Node.js servers?",
    options: [
      "Using `const` instead of `let`",
      "Calling `Buffer.alloc(16)`",
      "Storing per-user or per-request entries in an unbounded module-level `Map` or `Object` with no TTL or LRU eviction",
      "Using `node:fs/promises`"
    ],
    correctIndex: 2,
    explanation: "Unbounded in-memory caches accumulate entries forever until V8 hits `--max-old-space-size`; always enforce a max size (LRU) and TTL."
  }
];
