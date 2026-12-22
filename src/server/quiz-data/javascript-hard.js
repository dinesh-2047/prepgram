export const MCQS = [
  {
    id: "javascript-hard-mcq-001",
    number: 1,
    refQuestionId: "javascript-hard-001",
    topic: "Event Loop & Concurrency",
    question: "What is the exact console output order?",
    code: `console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
queueMicrotask(() => console.log("4"));
console.log("5");`,
    language: "javascript",
    options: [
      "1, 5, 3, 4, 2",
      "1, 5, 4, 3, 2",
      "1, 3, 4, 5, 2",
      "1, 5, 2, 3, 4"
    ],
    correctIndex: 0,
    explanation: "Synchronous logs (`1`, `5`) run first, then the Microtask Queue drains FIFO (`3`, `4`), and finally the `setTimeout` macrotask runs (`2`)."
  },
  {
    id: "javascript-hard-mcq-002",
    number: 2,
    refQuestionId: "javascript-hard-002",
    topic: "Event Loop & Concurrency",
    question: "What happens if a microtask continuously schedules another microtask (`function loop() { queueMicrotask(loop); }`)?",
    language: "javascript",
    options: [
      "The browser limits microtasks to 1,000 per frame",
      "Rendering and macrotasks (`setTimeout`, click events) are starved indefinitely",
      "Microtasks yield to `requestAnimationFrame` automatically",
      "V8 throws `RangeError: Maximum call stack size exceeded`"
    ],
    correctIndex: 1,
    explanation: "Because the Microtask Queue must drain completely before rendering or the next task, infinite microtask recursion freezes UI updates without overflowing the call stack."
  },
  {
    id: "javascript-hard-mcq-003",
    number: 3,
    refQuestionId: "javascript-hard-003",
    topic: "Event Loop & Concurrency",
    question: "What is the output of this `async/await` + `Promise` + `setTimeout` trace?",
    code: `async function foo() {
  console.log("A");
  await Promise.resolve();
  console.log("B");
}
console.log("C");
setTimeout(() => console.log("D"), 0);
foo();
Promise.resolve().then(() => console.log("E"));
console.log("F");`,
    language: "javascript",
    options: [
      "C, A, B, F, E, D",
      "C, F, A, E, B, D",
      "C, A, F, B, E, D",
      "C, A, F, E, B, D"
    ],
    correctIndex: 2,
    explanation: "`C` runs sync; `foo()` logs `A` sync and suspends at `await` (queuing `B`); `Promise.then` queues `E`; `F` logs sync; microtasks drain FIFO (`B`, `E`); macrotask runs (`D`)."
  },
  {
    id: "javascript-hard-mcq-004",
    number: 4,
    refQuestionId: "javascript-hard-005",
    topic: "Event Loop & Concurrency",
    question: "According to the HTML Living Standard, what minimum delay are nested `setTimeout` calls (> 5 levels deep) clamped to in foreground browser tabs?",
    language: "javascript",
    options: ["0ms", "1ms", "16.6ms", "4ms"],
    correctIndex: 3,
    explanation: "Browsers clamp nested timers beyond 5 levels to at least `4ms` in active tabs (and >= 1,000ms in background tabs)."
  },
  {
    id: "javascript-hard-mcq-005",
    number: 5,
    refQuestionId: "javascript-hard-006",
    topic: "Event Loop & Concurrency",
    question: "Why have schedulers like React's Scheduler historically used `MessageChannel` instead of `setTimeout(fn, 0)` to yield between tasks?",
    language: "javascript",
    options: [
      "`MessageChannel` schedules a macrotask without `setTimeout`'s 4ms nested clamping delay",
      "`MessageChannel` executes inside the Microtask Queue",
      "`MessageChannel` runs JavaScript on a background CPU thread",
      "`setTimeout` cannot run inside ES modules"
    ],
    correctIndex: 0,
    explanation: "`MessageChannel.port2.postMessage()` schedules a clean macrotask turn immediately without triggering the 4ms nested `setTimeout` clamp."
  },
  {
    id: "javascript-hard-mcq-006",
    number: 6,
    refQuestionId: "javascript-hard-008",
    topic: "Event Loop & Concurrency",
    question: "In Node.js, what is logged first: `process.nextTick(() => console.log('A'))` or `Promise.resolve().then(() => console.log('B'))`?",
    language: "javascript",
    options: [
      "'B' always logs before 'A'",
      "'A' logs before 'B' because `process.nextTick` drains before the V8 Microtask Queue",
      "Execution order is random",
      "'B' runs only in the Timers phase"
    ],
    correctIndex: 1,
    explanation: "Node.js drains its `nextTick` queue prior to draining the standard V8 Promise microtask queue."
  },
  {
    id: "javascript-hard-mcq-007",
    number: 7,
    refQuestionId: "javascript-hard-011",
    topic: "V8 Internals & Performance",
    question: "Why does initializing object properties in the exact same order inside constructors improve V8 speed?",
    language: "javascript",
    options: [
      "It enables automatic multi-threading",
      "It avoids garbage collection altogether",
      "Objects share the same Hidden Class (Shape/Map), enabling fast fixed-offset property access",
      "It converts objects into Typed Arrays"
    ],
    correctIndex: 2,
    explanation: "Consistent property initialization order lets V8 reuse a single Hidden Class transition chain and optimize Inline Caches."
  },
  {
    id: "javascript-hard-mcq-008",
    number: 8,
    refQuestionId: "javascript-hard-012",
    topic: "V8 Internals & Performance",
    question: "Which V8 Inline Cache (IC) state is the fastest at a property-access call site?",
    language: "javascript",
    options: [
      "Megamorphic",
      "Polymorphic",
      "Dictionary-mode",
      "Monomorphic"
    ],
    correctIndex: 3,
    explanation: "A monomorphic IC site has observed only 1 Hidden Class shape, requiring just a single shape pointer check."
  },
  {
    id: "javascript-hard-mcq-009",
    number: 9,
    refQuestionId: "javascript-hard-013",
    topic: "V8 Internals & Performance",
    question: "Why is `obj.prop = undefined` often faster in V8 hot paths than `delete obj.prop`?",
    language: "javascript",
    options: [
      "`delete` can force V8 to transition the object into slow dictionary (hash-map) mode",
      "`delete` throws a TypeError in strict mode",
      "`delete` triggers a full Old-Generation GC",
      "`obj.prop = undefined` removes the property key from `Object.keys()`"
    ],
    correctIndex: 0,
    explanation: "`delete` mutates the object's shape backward and often degrades fast fixed-slot objects to dictionary-mode storage."
  },
  {
    id: "javascript-hard-mcq-010",
    number: 10,
    refQuestionId: "javascript-hard-015",
    topic: "V8 Internals & Performance",
    question: "Which V8 array Elements Kind transition is irreversible?",
    language: "javascript",
    options: [
      "From `PACKED_DOUBLE` back to `PACKED_SMI` after removing floats",
      "From `PACKED_SMI` to `HOLEY_ELEMENTS` after inserting a sparse hole (`arr[100] = 1`)",
      "Re-sorting the array restores `PACKED_SMI`",
      "Pushing another integer restores `PACKED` status"
    ],
    correctIndex: 1,
    explanation: "V8 Elements Kinds only transition downward toward more generic/holey kinds and never transition back up."
  },
  {
    id: "javascript-hard-mcq-011",
    number: 11,
    refQuestionId: "javascript-hard-016",
    topic: "V8 Internals & Performance",
    question: "How does JavaScript's Mark-and-Sweep garbage collector handle two objects that reference only each other (`a.ref = b; b.ref = a;`) with no root references?",
    language: "javascript",
    options: [
      "They leak permanently because reference counts stay at 1",
      "Only `a` is collected",
      "Both are collected because neither is reachable from GC roots",
      "They trigger a `FinalizationRegistry` error"
    ],
    correctIndex: 2,
    explanation: "Mark-and-Sweep traces reachability from GC roots; isolated circular islands are unreachable and reclaimed."
  },
  {
    id: "javascript-hard-mcq-012",
    number: 12,
    refQuestionId: "javascript-hard-017",
    topic: "V8 Internals & Performance",
    question: "Which statement is true about Proper Tail Call Optimization (TCO) in JavaScript engines today?",
    language: "javascript",
    options: [
      "All major browsers and Node.js enforce ES2015 TCO",
      "V8 enables TCO whenever `'use strict'` is present",
      "TCO works only for arrow functions",
      "Only Safari/JavaScriptCore implements ES2015 TCO; V8 and SpiderMonkey do not"
    ],
    correctIndex: 3,
    explanation: "Because V8 and SpiderMonkey do not implement PTC/TCO, deep recursion must be written iteratively or using a trampoline."
  },
  {
    id: "javascript-hard-mcq-013",
    number: 13,
    refQuestionId: "javascript-hard-019",
    topic: "Memory Leaks & Resource Management",
    question: "What causes a 'Detached DOM tree' memory leak?",
    language: "javascript",
    options: [
      "Removing a DOM element from the document while a JS variable, array, or closure still references it",
      "Using `document.createDocumentFragment()`",
      "Calling `el.remove()` without `innerHTML = ''`",
      "Attaching a `{ once: true }` event listener"
    ],
    correctIndex: 0,
    explanation: "Any JS reference to a removed node pins that node—and via `.parentNode`/sibling links, potentially its entire detached subtree—in memory."
  },
  {
    id: "javascript-hard-mcq-014",
    number: 14,
    refQuestionId: "javascript-hard-021",
    topic: "Memory Leaks & Resource Management",
    question: "Which symbol must an object implement to work with the Explicit Resource Management `using` declaration?",
    language: "javascript",
    options: [
      "Symbol.iterator",
      "Symbol.dispose",
      "Symbol.finalize",
      "Symbol.close"
    ],
    correctIndex: 1,
    explanation: "`using resource = ...` automatically calls `resource[Symbol.dispose]()` when leaving the enclosing block."
  },
  {
    id: "javascript-hard-mcq-015",
    number: 15,
    refQuestionId: "javascript-hard-023",
    topic: "Proxy & Reflect",
    question: "Why should a `Proxy` `get(target, prop, receiver)` trap forward via `Reflect.get(target, prop, receiver)` instead of `target[prop]`?",
    language: "javascript",
    options: [
      "`target[prop]` throws on Symbols",
      "`Reflect.get` clones the returned value",
      "Passing `receiver` ensures getters on `target` bind `this` to the `Proxy` rather than raw `target`",
      "`Reflect.get` bypasses Proxy invariants"
    ],
    correctIndex: 2,
    explanation: "Without `receiver`, a getter like `get full() { return this.first + this.last; }` reads `this.first` directly on `target`, bypassing the Proxy's `get` trap."
  },
  {
    id: "javascript-hard-mcq-016",
    number: 16,
    refQuestionId: "javascript-hard-024",
    topic: "Proxy & Reflect",
    question: "What happens when accessing a property on a `Proxy.revocable()` proxy after calling `revoke()`?",
    language: "javascript",
    options: [
      "Returns `undefined`",
      "Falls back to accessing `target` directly",
      "Throws `ReferenceError`",
      "Throws `TypeError`"
    ],
    correctIndex: 3,
    explanation: "Once revoked, any trap operation on the proxy immediately throws a `TypeError`."
  },
  {
    id: "javascript-hard-mcq-017",
    number: 17,
    refQuestionId: "javascript-hard-025",
    topic: "Proxy & Reflect",
    question: "What happens when calling `proxy.get('k')` on `const proxy = new Proxy(new Map(), {})`?",
    language: "javascript",
    options: [
      "Throws TypeError because `Map.prototype.get` checks the `[[MapData]]` internal slot on `this` (`proxy`)",
      "Returns `undefined` safely",
      "Reads `'k'` from the Map normally",
      "Returns `null`"
    ],
    correctIndex: 0,
    explanation: "Native built-ins like `Map`, `Set`, and `Date` (and `#private` class fields) check internal slots on `this`; bind methods to `target` in the `get` trap to fix it."
  },
  {
    id: "javascript-hard-mcq-018",
    number: 18,
    refQuestionId: "javascript-hard-027",
    topic: "Generators & Iterators",
    question: "What must `obj[Symbol.iterator]()` return for `for...of` to iterate over `obj`?",
    language: "javascript",
    options: [
      "A plain Array",
      "An Iterator object with a `.next()` method returning `{ value, done }`",
      "A Promise resolving to values",
      "A `Map` of indices"
    ],
    correctIndex: 1,
    explanation: "The Iterator protocol requires a `.next()` method returning `{ value, done }` objects."
  },
  {
    id: "javascript-hard-mcq-019",
    number: 19,
    refQuestionId: "javascript-hard-029",
    topic: "Generators & Iterators",
    question: "What does this two-way generator log?",
    code: `function* gen() {
  const x = yield 10;
  yield x * 2;
}
const it = gen();
console.log(it.next().value, it.next(5).value);`,
    language: "javascript",
    options: [
      "10 NaN",
      "5 10",
      "10 10",
      "10 undefined"
    ],
    correctIndex: 2,
    explanation: "First `it.next()` runs until `yield 10` (returns `10`). Second `it.next(5)` substitutes `5` for the `yield 10` expression, so `x = 5` and `yield x * 2` yields `10`."
  },
  {
    id: "javascript-hard-mcq-020",
    number: 20,
    refQuestionId: "javascript-hard-030",
    topic: "Generators & Iterators",
    question: "What does `[...gen()]` evaluate to?",
    code: `function* sub() { yield 2; yield 3; }
function* gen() { yield 1; yield* sub(); yield 4; }`,
    language: "javascript",
    options: [
      "[1, Generator, 4]",
      "[1, [2, 3], 4]",
      "[1, 4]",
      "[1, 2, 3, 4]"
    ],
    correctIndex: 3,
    explanation: "`yield* sub()` delegates iteration directly to `sub()`, yielding each of its values (`2`, `3`) inline."
  },
  {
    id: "javascript-hard-mcq-021",
    number: 21,
    refQuestionId: "javascript-hard-032",
    topic: "Generators & Iterators",
    question: "Why can `naturals().filter(n => n % 2 === 0).take(3).toArray()` finish on an infinite generator?",
    language: "javascript",
    options: [
      "ES2025 Iterator Helpers evaluate lazily element-by-element and stop after `.take(3)` consumes 3 items",
      "Infinite generators throw after 1,000 yields",
      "`.filter()` runs in parallel on a Web Worker",
      "`.take(3)` rewrites the generator AST"
    ],
    correctIndex: 0,
    explanation: "Iterator Helpers pull values lazily one at a time, halting immediately once `.take(3)` is satisfied."
  },
  {
    id: "javascript-hard-mcq-022",
    number: 22,
    refQuestionId: "javascript-hard-033",
    topic: "Symbols & Metaprogramming",
    question: "What does `console.log(Symbol('id') === Symbol('id'), Symbol.for('id') === Symbol.for('id'))` log?",
    language: "javascript",
    options: [
      "true true",
      "false true",
      "true false",
      "false false"
    ],
    correctIndex: 1,
    explanation: "`Symbol()` always creates a unique symbol (`false`), while `Symbol.for()` looks up/shares from the global symbol registry (`true`)."
  },
  {
    id: "javascript-hard-mcq-023",
    number: 23,
    refQuestionId: "javascript-hard-034",
    topic: "Symbols & Metaprogramming",
    question: "What does `console.log(obj + 5, String(obj))` output?",
    code: `const obj = {
  [Symbol.toPrimitive](hint) {
    return hint === "string" ? "ten" : 10;
  }
};`,
    language: "javascript",
    options: [
      "\"ten5\" \"ten\"",
      "15 \"10\"",
      "15 \"ten\"",
      "\"[object Object]5\" \"ten\""
    ],
    correctIndex: 2,
    explanation: "`obj + 5` passes hint `'default'` (returning `10` -> `15`), while `String(obj)` passes hint `'string'` (returning `'ten'`)."
  },
  {
    id: "javascript-hard-mcq-024",
    number: 24,
    refQuestionId: "javascript-hard-036",
    topic: "Web Workers & Concurrency",
    question: "Which capability is UNAVAILABLE inside a Dedicated Web Worker?",
    language: "javascript",
    options: [
      "`fetch()` requests",
      "`Promise` and `async/await`",
      "`crypto.subtle` / `crypto.randomUUID()`",
      "Direct `document` / DOM manipulation"
    ],
    correctIndex: 3,
    explanation: "Web Workers run off the main UI thread and have no access to `window` or `document` DOM nodes."
  },
  {
    id: "javascript-hard-mcq-025",
    number: 25,
    refQuestionId: "javascript-hard-037",
    topic: "Web Workers & Concurrency",
    question: "After `worker.postMessage(buf, [buf])` transfers an `ArrayBuffer`, what is `buf.byteLength` in the sender thread?",
    language: "javascript",
    options: [
      "0 (ownership was transferred and the sender's buffer is detached/neutered)",
      "Its original size (still readable in sender)",
      "undefined",
      "Throws TypeError on access"
    ],
    correctIndex: 0,
    explanation: "Transferring ownership in `O(1)` detaches the `ArrayBuffer` from the sending thread, resetting `buf.byteLength` to `0`."
  },
  {
    id: "javascript-hard-mcq-026",
    number: 26,
    refQuestionId: "javascript-hard-038",
    topic: "Web Workers & Concurrency",
    question: "Which HTTP response headers are required by browsers to enable `SharedArrayBuffer`?",
    language: "javascript",
    options: [
      "Access-Control-Allow-Origin: *",
      "Cross-Origin-Opener-Policy: same-origin and Cross-Origin-Embedder-Policy: require-corp",
      "Content-Security-Policy: default-src 'self'",
      "Strict-Transport-Security: max-age=31536000"
    ],
    correctIndex: 1,
    explanation: "Cross-origin isolation (`COOP: same-origin` + `COEP: require-corp`) is required to mitigate Spectre-class side-channel attacks before exposing `SharedArrayBuffer`."
  },
  {
    id: "javascript-hard-mcq-027",
    number: 27,
    refQuestionId: "javascript-hard-040",
    topic: "AbortController, Streams & Modern APIs",
    question: "Besides `fetch()`, what can passing `{ signal: controller.signal }` to `addEventListener()` do?",
    language: "javascript",
    options: [
      "Convert the event listener into a Promise",
      "Throttle the event listener automatically",
      "Automatically remove the listener when `controller.abort()` is called",
      "Run the listener during the capturing phase"
    ],
    correctIndex: 2,
    explanation: "Passing `{ signal }` to `addEventListener` lets one `controller.abort()` cleanly tear down all associated listeners at once."
  },
  {
    id: "javascript-hard-mcq-028",
    number: 28,
    refQuestionId: "javascript-hard-041",
    topic: "AbortController, Streams & Modern APIs",
    question: "How do you cancel a `fetch()` if EITHER a user clicks Cancel OR 5 seconds elapse?",
    language: "javascript",
    options: [
      "Pass `[userCtrl.signal, AbortSignal.timeout(5000)]` directly",
      "Use `Promise.any` on `AbortController`",
      "Pass `timeout: 5000` to `fetch()`",
      "Use `AbortSignal.any([userCtrl.signal, AbortSignal.timeout(5000)])`"
    ],
    correctIndex: 3,
    explanation: "`AbortSignal.any()` composes multiple signals and aborts immediately when any constituent signal aborts."
  },
  {
    id: "javascript-hard-mcq-029",
    number: 29,
    refQuestionId: "javascript-hard-043",
    topic: "AbortController, Streams & Modern APIs",
    question: "What happens when you call `structuredClone({ fn: () => 1 })`?",
    language: "javascript",
    options: [
      "Throws DataCloneError DOMException",
      "Omits `fn` silently like `JSON.stringify`",
      "Clones the function body into a new function",
      "Converts `fn` to a string"
    ],
    correctIndex: 0,
    explanation: "Functions and DOM nodes are non-cloneable by the Structured Clone algorithm and throw `DataCloneError`."
  },
  {
    id: "javascript-hard-mcq-030",
    number: 30,
    refQuestionId: "javascript-hard-044",
    topic: "Functional Programming",
    question: "In a generic `curry(fn)` utility, which property tells you how many named parameters `fn` expects before invoking it?",
    language: "javascript",
    options: [
      "fn.arguments.length",
      "fn.length",
      "fn.arity",
      "fn.params.length"
    ],
    correctIndex: 1,
    explanation: "`Function.prototype.length` returns the number of formal parameters before the first default or rest parameter."
  },
  {
    id: "javascript-hard-mcq-031",
    number: 31,
    refQuestionId: "javascript-hard-045",
    topic: "Functional Programming",
    question: "What does `pipe(x => x + 1, x => x * 10)(2)` return?",
    language: "javascript",
    options: ["21", "12", "30", "20"],
    correctIndex: 2,
    explanation: "`pipe` applies functions left-to-right: first `2 + 1 = 3`, then `3 * 10 = 30`."
  },
  {
    id: "javascript-hard-mcq-032",
    number: 32,
    refQuestionId: "javascript-hard-047",
    topic: "Functional Programming",
    question: "How does a `trampoline(fn)` prevent stack overflow in deep recursion?",
    language: "javascript",
    options: [
      "By moving recursion into a Web Worker",
      "By increasing V8's `--stack-size` flag",
      "By caching every intermediate result in a WeakMap",
      "By returning thunk functions and invoking them sequentially inside a flat `while` loop"
    ],
    correctIndex: 3,
    explanation: "Each step returns a zero-arg thunk `() => next(...)` instead of recursing directly, keeping the call stack depth at 1."
  },
  {
    id: "javascript-hard-mcq-033",
    number: 33,
    refQuestionId: "javascript-hard-048",
    topic: "Security & Defensive Engineering",
    question: "Which JSON key in an untrusted payload can trigger Prototype Pollution inside a naive recursive merge function?",
    language: "javascript",
    options: ["\"__proto__\"", "\"__type__\"", "\"$id\"", "\"toJSON\""],
    correctIndex: 0,
    explanation: "Assigning dynamically to `target['__proto__']` (or traversing `constructor.prototype`) can mutate `Object.prototype` across all objects."
  },
  {
    id: "javascript-hard-mcq-034",
    number: 34,
    refQuestionId: "javascript-hard-049",
    topic: "Security & Defensive Engineering",
    question: "What do Trusted Types (via CSP `require-trusted-types-for 'script'`) enforce?",
    language: "javascript",
    options: [
      "All scripts must be written in TypeScript",
      "Dangerous DOM sinks like `innerHTML` reject raw strings unless wrapped by an audited TrustedTypePolicy",
      "Cookies must have `HttpOnly` enabled",
      "All `fetch()` responses must be JSON"
    ],
    correctIndex: 1,
    explanation: "Trusted Types lock down DOM XSS sinks at runtime so unvalidated strings throw a `TypeError`."
  },
  {
    id: "javascript-hard-mcq-035",
    number: 35,
    refQuestionId: "javascript-hard-050",
    topic: "Security & Defensive Engineering",
    question: "Why can `/^([a-z]+)+$/` cause a Denial of Service (ReDoS) in JavaScript?",
    language: "javascript",
    options: [
      "The regex engine allocates infinite heap memory",
      "`+` only matches ASCII digits",
      "Nested overlapping quantifiers cause exponential backtracking on non-matching input, freezing the single thread",
      "The `^` and `$` anchors run synchronously on every DOM node"
    ],
    correctIndex: 2,
    explanation: "JS's backtracking NFA regex engine explores `O(2^n)` paths when nested quantifiers compete for the same characters."
  },
  {
    id: "javascript-hard-mcq-036",
    number: 36,
    refQuestionId: "javascript-hard-051",
    topic: "Event Loop & Concurrency",
    question: "How does throwing an uncaught error inside `queueMicrotask(fn)` differ from throwing inside `Promise.resolve().then(fn)`?",
    language: "javascript",
    options: [
      "Both silently ignore the error",
      "Both convert the error into an `unhandledrejection` event",
      "`queueMicrotask` catches it and returns `undefined`",
      "`queueMicrotask` reports an uncaught global `'error'`, whereas `.then()` turns it into a rejected Promise (`unhandledrejection`)"
    ],
    correctIndex: 3,
    explanation: "`queueMicrotask` has no wrapper Promise, so exceptions propagate directly as unhandled runtime errors."
  },
  {
    id: "javascript-hard-mcq-037",
    number: 37,
    refQuestionId: "javascript-hard-052",
    topic: "Event Loop & Concurrency",
    question: "What does this Promise microtask timing puzzle output?",
    code: `Promise.resolve().then(() => {
  console.log(0);
  return Promise.resolve(4);
}).then(res => console.log(res));

Promise.resolve()
  .then(() => console.log(1))
  .then(() => console.log(2))
  .then(() => console.log(3));`,
    language: "javascript",
    options: [
      "0, 1, 2, 3, 4",
      "0, 1, 4, 2, 3",
      "0, 4, 1, 2, 3",
      "1, 0, 2, 3, 4"
    ],
    correctIndex: 0,
    explanation: "Returning `Promise.resolve(4)` from `.then()` schedules an extra `PromiseResolveThenableJob` microtask tick before `.then(res => ...)` runs, letting `2` and `3` execute first."
  },
  {
    id: "javascript-hard-mcq-038",
    number: 38,
    refQuestionId: "javascript-hard-053",
    topic: "V8 Internals & Performance",
    question: "In V8, what is a 'Smi'?",
    language: "javascript",
    options: [
      "A Shared Memory Interface",
      "A Small Integer encoded directly inside a tagged pointer word without heap allocation",
      "A Static Module Import",
      "A Synchronous Microtask Invocation"
    ],
    correctIndex: 1,
    explanation: "V8 tags small integers directly in the value word as Smis so integer arithmetic avoids heap allocation."
  },
  {
    id: "javascript-hard-mcq-039",
    number: 39,
    refQuestionId: "javascript-hard-055",
    topic: "V8 Internals & Performance",
    question: "What is the purpose of a Write Barrier in V8's Generational Garbage Collector?",
    language: "javascript",
    options: [
      "To make `Object.freeze()` properties read-only",
      "To synchronize Web Worker `SharedArrayBuffer` writes",
      "To record Old-Generation -> Young-Generation pointers so Scavenger doesn't scan the entire Old Generation",
      "To prevent XSS writes to `innerHTML`"
    ],
    correctIndex: 2,
    explanation: "Write barriers maintain a Remembered Set of cross-generational references so Young-Generation GC remains fast."
  },
  {
    id: "javascript-hard-mcq-040",
    number: 40,
    refQuestionId: "javascript-hard-056",
    topic: "Memory Leaks & Resource Management",
    question: "Which built-in JS collection lets you build an `O(1)` LRU cache using just `.get()`, `.set()`, `.delete()`, and `.keys().next().value`?",
    language: "javascript",
    options: ["WeakMap", "Set", "Object.create(null)", "Map"],
    correctIndex: 3,
    explanation: "`Map` maintains exact insertion order in `O(1)`, so deleting and re-inserting refreshes recency and `map.keys().next().value` gives the LRU key."
  },
  {
    id: "javascript-hard-mcq-041",
    number: 41,
    refQuestionId: "javascript-hard-058",
    topic: "Proxy & Reflect",
    question: "What does `Reflect.construct(Error, ['fail'], MyCustomError)` return?",
    language: "javascript",
    options: [
      "An Error instance whose prototype is `MyCustomError.prototype`",
      "A plain object",
      "Throws TypeError",
      "A function"
    ],
    correctIndex: 0,
    explanation: "The third argument to `Reflect.construct` sets `new.target`, assigning `MyCustomError.prototype` as the new instance's prototype."
  },
  {
    id: "javascript-hard-mcq-042",
    number: 42,
    refQuestionId: "javascript-hard-059",
    topic: "Proxy & Reflect",
    question: "In strict mode, what happens if a `Proxy` `set` trap assigns `target[prop] = val` but forgets to `return true`?",
    language: "javascript",
    options: [
      "Works normally",
      "Throws TypeError ('set' on proxy: trap returned falsish)",
      "Reverts the assignment silently",
      "Throws SyntaxError"
    ],
    correctIndex: 1,
    explanation: "A `set` trap must return a truthy boolean (`true`) on success, otherwise strict mode throws a `TypeError`."
  },
  {
    id: "javascript-hard-mcq-043",
    number: 43,
    refQuestionId: "javascript-hard-061",
    topic: "Generators & Iterators",
    question: "What happens inside `function* stream()` when a `for (const x of stream())` loop executes `break`?",
    code: `function* stream() {
  try { yield 1; yield 2; }
  finally { console.log("cleaned"); }
}`,
    language: "javascript",
    options: [
      "The `finally` block never executes",
      "Throws Error",
      "`for...of` calls `it.return()`, executing the `finally` block (`\"cleaned\"`)",
      "`stream()` continues running in the background"
    ],
    correctIndex: 2,
    explanation: "Breaking out of `for...of` automatically calls the iterator's `.return()` method, unwinding the generator through `finally`."
  },
  {
    id: "javascript-hard-mcq-044",
    number: 44,
    refQuestionId: "javascript-hard-063",
    topic: "Symbols & Metaprogramming",
    question: "How can you retrieve Symbol-keyed own properties on an object `obj`?",
    language: "javascript",
    options: [
      "Object.keys(obj)",
      "Object.getOwnPropertyNames(obj)",
      "for (const k in obj)",
      "Object.getOwnPropertySymbols(obj) or Reflect.ownKeys(obj)"
    ],
    correctIndex: 3,
    explanation: "`Object.keys`, `Object.getOwnPropertyNames`, and `for...in` ignore Symbols; use `Object.getOwnPropertySymbols()` or `Reflect.ownKeys()`."
  },
  {
    id: "javascript-hard-mcq-045",
    number: 45,
    refQuestionId: "javascript-hard-064",
    topic: "Symbols & Metaprogramming",
    question: "What does overriding `static get [Symbol.species]() { return Array; }` on `class MyArr extends Array` accomplish?",
    language: "javascript",
    options: [
      "Derived methods like `myArr.map(...)` return a plain `Array` instead of `MyArr`",
      "Prevents `MyArr` from being instantiated with `new`",
      "Makes `MyArr` immutable",
      "Enables `instanceof` to return `false` for `Array`"
    ],
    correctIndex: 0,
    explanation: "`Array.prototype.map` and `.filter` check `this.constructor[Symbol.species]` when constructing the returned array."
  },
  {
    id: "javascript-hard-mcq-046",
    number: 46,
    refQuestionId: "javascript-hard-066",
    topic: "Web Workers & Concurrency",
    question: "Why does `Atomics.wait()` throw a `TypeError` if invoked on the browser's main thread?",
    language: "javascript",
    options: [
      "Main thread has no `Atomics` global",
      "Synchronous blocking waits on the UI thread are forbidden to prevent freezing the browser",
      "`Atomics.wait()` only works on `ArrayBuffer`, not `SharedArrayBuffer`",
      "Main thread is always read-only"
    ],
    correctIndex: 1,
    explanation: "Use `Atomics.waitAsync()` on the main thread, or keep blocking `Atomics.wait()` inside Web Workers."
  },
  {
    id: "javascript-hard-mcq-047",
    number: 47,
    refQuestionId: "javascript-hard-067",
    topic: "Web Workers & Concurrency",
    question: "Which built-in browser API enables simple same-origin pub/sub messaging across all open tabs, iframes, and Workers?",
    language: "javascript",
    options: [
      "SharedArrayBuffer",
      "localStorage.postMessage",
      "BroadcastChannel",
      "MutationObserver"
    ],
    correctIndex: 2,
    explanation: "`new BroadcastChannel(name)` broadcasts structured-cloned messages to every same-origin context listening on that channel."
  },
  {
    id: "javascript-hard-mcq-048",
    number: 48,
    refQuestionId: "javascript-hard-070",
    topic: "AbortController, Streams & Modern APIs",
    question: "Why prefer `TextEncoder` / `TextDecoder` over `btoa` / `atob` for string <-> byte conversions?",
    language: "javascript",
    options: [
      "`btoa` only runs in Node.js",
      "`TextEncoder` compresses strings with gzip",
      "`btoa` cannot encode ASCII strings",
      "`TextEncoder`/`TextDecoder` handle full UTF-8 Unicode (including emojis), whereas `btoa` throws on characters > U+00FF"
    ],
    correctIndex: 3,
    explanation: "`btoa()` only supports 8-bit Latin-1 code points; `TextEncoder` encodes arbitrary Unicode strings to UTF-8 `Uint8Array`."
  },
  {
    id: "javascript-hard-mcq-049",
    number: 49,
    refQuestionId: "javascript-hard-071",
    topic: "Functional Programming",
    question: "What is the key performance benefit of a transducer over chaining `.filter().map().slice()`?",
    language: "javascript",
    options: [
      "It fuses transformations into a single pass without allocating intermediate arrays",
      "It automatically runs each step on a separate CPU core",
      "It mutates the original array in place",
      "It memoizes every element globally"
    ],
    correctIndex: 0,
    explanation: "Transducers compose reducer transformers so each element flows through all steps in one pass with zero intermediate arrays."
  },
  {
    id: "javascript-hard-mcq-050",
    number: 50,
    refQuestionId: "javascript-hard-072",
    topic: "Functional Programming",
    question: "In Redux/Immer-style 'structural sharing', if `nextState = { ...state, settings: { ...state.settings, dark: true } }`, what is `nextState.users === state.users`?",
    language: "javascript",
    options: [
      "false (deeply cloned)",
      "true (unchanged subtrees keep their exact object reference)",
      "undefined",
      "Throws ReferenceError"
    ],
    correctIndex: 1,
    explanation: "Structural sharing copies only modified ancestor paths while reusing unchanged branches by reference."
  },
  {
    id: "javascript-hard-mcq-051",
    number: 51,
    refQuestionId: "javascript-hard-074",
    topic: "Security & Defensive Engineering",
    question: "Which API should you use to generate cryptographically secure tokens or UUIDs in JavaScript?",
    language: "javascript",
    options: [
      "Math.random().toString(36)",
      "Date.now() + Math.random()",
      "crypto.randomUUID() or crypto.getRandomValues()",
      "Symbol(Math.random()).toString()"
    ],
    correctIndex: 2,
    explanation: "`Math.random()` is not cryptographically secure; `crypto.randomUUID()` and `crypto.getRandomValues()` use a CSPRNG."
  },
  {
    id: "javascript-hard-mcq-052",
    number: 52,
    refQuestionId: "javascript-hard-076",
    topic: "Security & Defensive Engineering",
    question: "What is the most critical check required inside a `window.addEventListener('message', handler)` listener?",
    language: "javascript",
    options: [
      "Checking `event.isTrusted === true` only",
      "Calling `event.stopPropagation()`",
      "Running `JSON.parse(event.data)` immediately",
      "Validating `event.origin` against an explicit trusted allowlist"
    ],
    correctIndex: 3,
    explanation: "Any external window or iframe can call `postMessage`, so `event.origin` must be strictly checked against trusted origins."
  },
  {
    id: "javascript-hard-mcq-053",
    number: 53,
    refQuestionId: "javascript-hard-077",
    topic: "Event Loop & Concurrency",
    question: "Which method reliably sends analytics payloads when the user navigates away or hides the tab without blocking page teardown?",
    language: "javascript",
    options: [
      "navigator.sendBeacon(url, data) on `visibilitychange`",
      "Synchronous `XMLHttpRequest` in `unload`",
      "Regular `fetch()` without `keepalive` in `beforeunload`",
      "`setTimeout` inside `unload`"
    ],
    correctIndex: 0,
    explanation: "`navigator.sendBeacon()` (or `fetch(..., { keepalive: true })`) on `visibilitychange` queues background transmission reliably without delaying navigation."
  },
  {
    id: "javascript-hard-mcq-054",
    number: 54,
    refQuestionId: "javascript-hard-080",
    topic: "V8 Internals & Performance",
    question: "Why use `DataView` instead of a single `Int32Array` over an `ArrayBuffer`?",
    language: "javascript",
    options: [
      "`DataView` allocates memory on the stack",
      "`DataView` supports heterogeneous types (e.g., Int32 + Float32) and explicit endianness",
      "`Int32Array` cannot read negative numbers",
      "`DataView` automatically transfers ownership to Web Workers"
    ],
    correctIndex: 1,
    explanation: "`DataView` lets you read/write mixed binary types at arbitrary byte offsets while specifying little-endian vs big-endian byte order."
  },
  {
    id: "javascript-hard-mcq-055",
    number: 55,
    refQuestionId: "javascript-hard-082",
    topic: "Proxy & Reflect",
    question: "How do you fix `TypeError: Method Map.prototype.get called on incompatible receiver` when wrapping a `Map` in a `Proxy`?",
    language: "javascript",
    options: [
      "Pass `{ enumerable: true }` to Proxy",
      "Use `Reflect.construct` inside `get`",
      "Bind retrieved method functions to `target` (`val.bind(target)`) in the `get` trap",
      "Call `Object.seal(map)` first"
    ],
    correctIndex: 2,
    explanation: "Binding methods to `target` ensures `this` inside `Map.prototype.get` is the genuine `Map` with `[[MapData]]`, not the Proxy."
  },
  {
    id: "javascript-hard-mcq-056",
    number: 56,
    refQuestionId: "javascript-hard-083",
    topic: "Symbols & Metaprogramming",
    question: "What does `\"a*b*c\".replace(obj, \"-\")` output?",
    code: `const obj = {
  [Symbol.replace](str, rep) {
    return str.split("*").join(rep);
  }
};`,
    language: "javascript",
    options: [
      "\"a*b*c\"",
      "Throws TypeError",
      "\"-a*b*c\"",
      "\"a-b-c\""
    ],
    correctIndex: 3,
    explanation: "`String.prototype.replace` delegates to `obj[Symbol.replace](this, replacement)` when defined."
  },
  {
    id: "javascript-hard-mcq-057",
    number: 57,
    refQuestionId: "javascript-hard-084",
    topic: "Event Loop & Concurrency",
    question: "What is the exact output of these two concurrent Promise chains?",
    code: `Promise.resolve().then(() => console.log("A1")).then(() => console.log("A2"));
Promise.resolve().then(() => console.log("B1")).then(() => console.log("B2"));`,
    language: "javascript",
    options: [
      "A1, B1, A2, B2",
      "A1, A2, B1, B2",
      "B1, A1, B2, A2",
      "A1, B1, B2, A2"
    ],
    correctIndex: 0,
    explanation: "Initially `A1` and `B1` are queued; `A1` runs and queues `A2`, then `B1` runs and queues `B2`—interleaving step by step."
  },
  {
    id: "javascript-hard-mcq-058",
    number: 58,
    refQuestionId: "javascript-hard-085",
    topic: "Event Loop & Concurrency",
    question: "What does this `async` interaction log in modern ES2018+ engines (V8/Node)?",
    code: `async function f1() {
  console.log("1");
  await f2();
  console.log("3");
}
async function f2() { console.log("2"); }
f1();
Promise.resolve().then(() => console.log("4"));`,
    language: "javascript",
    options: [
      "1, 2, 4, 3",
      "1, 2, 3, 4",
      "1, 4, 2, 3",
      "2, 1, 3, 4"
    ],
    correctIndex: 1,
    explanation: "`f2()` logs `2` synchronously and returns a resolved Promise; `await` queues `3` in 1 microtask tick before `4` is queued."
  },
  {
    id: "javascript-hard-mcq-059",
    number: 59,
    refQuestionId: "javascript-hard-087",
    topic: "Security & Defensive Engineering",
    question: "What is the scope difference between direct `eval(code)` and indirect `(0, eval)(code)`?",
    language: "javascript",
    options: [
      "Indirect `eval` runs in a Web Worker",
      "Direct `eval` runs in global scope; indirect runs in local scope",
      "Direct `eval` executes in the current local scope; indirect `eval` executes in the global scope",
      "There is no difference in scope"
    ],
    correctIndex: 2,
    explanation: "Direct `eval()` has access to local lexical bindings, whereas indirect `(0, eval)()` always evaluates in the global scope."
  },
  {
    id: "javascript-hard-mcq-060",
    number: 60,
    refQuestionId: "javascript-hard-093",
    topic: "Proxy & Reflect",
    question: "Which Proxy trap controls which own keys are returned by `Object.keys()`, `for...in`, and `{ ...proxy }`?",
    language: "javascript",
    options: ["getPrototypeOf", "has", "get", "ownKeys"],
    correctIndex: 3,
    explanation: "The `ownKeys` trap intercepts own-key enumeration (paired with `getOwnPropertyDescriptor` for enumerability checks)."
  },
  {
    id: "javascript-hard-mcq-061",
    number: 61,
    refQuestionId: "javascript-hard-098",
    topic: "Event Loop & Concurrency",
    question: "How do you prevent stale older search requests from overwriting newer search results in an async UI?",
    language: "javascript",
    options: [
      "Abort the previous request's `AbortController` before launching the new one (and/or check a monotonic request ID)",
      "Use `Promise.all` on every keystroke",
      "Wrap `fetch` in `queueMicrotask`",
      "Use `Object.freeze` on the response JSON"
    ],
    correctIndex: 0,
    explanation: "Cancelling superseded in-flight requests via `AbortController` prevents out-of-order responses from committing stale state."
  },
  {
    id: "javascript-hard-mcq-062",
    number: 62,
    refQuestionId: "javascript-hard-100",
    topic: "Symbols & Metaprogramming",
    question: "Why does `Array.prototype[Symbol.unscopables]` exist in the ECMAScript spec?",
    language: "javascript",
    options: [
      "To hide private `#` fields on Arrays",
      "To prevent newer Array methods (`includes`, `find`, `values`) from breaking legacy `with (arr)` code",
      "To make arrays iterable in `for...of`",
      "To disable `Object.keys()` on arrays"
    ],
    correctIndex: 1,
    explanation: "`Symbol.unscopables` excludes listed property names from `with` statement environment bindings for backwards compatibility."
  },
  {
    id: "javascript-hard-mcq-063",
    number: 63,
    refQuestionId: "javascript-hard-101",
    topic: "Security & Defensive Engineering",
    question: "Why is `crypto.timingSafeEqual(bufA, bufB)` used instead of `secretA === secretB` for comparing HMAC signatures or tokens?",
    language: "javascript",
    options: [
      "`===` cannot compare UTF-8 strings",
      "`timingSafeEqual` hashes the strings automatically",
      "`===` exits early on the first mismatching byte, leaking prefix information via timing side-channels",
      "`===` throws if buffers have different lengths"
    ],
    correctIndex: 2,
    explanation: "Constant-time comparison takes the same time regardless of where bytes differ, preventing timing attacks."
  },
  {
    id: "javascript-hard-mcq-064",
    number: 64,
    refQuestionId: "javascript-hard-102",
    topic: "Memory Leaks & Resource Management",
    question: "When building a cache storing `WeakRef(value)` in a `Map`, how do you clean up stale keys once `value` is garbage collected?",
    language: "javascript",
    options: [
      "Poll `map.size` with `setInterval`",
      "Use `WeakSet` on the keys",
      "Call `gc()` manually after every `get()`",
      "Register each cached value in a `FinalizationRegistry` callback that runs `cache.delete(key)`"
    ],
    correctIndex: 3,
    explanation: "`FinalizationRegistry` invokes your cleanup callback with the held key after the cached object is reclaimed."
  },
  {
    id: "javascript-hard-mcq-065",
    number: 65,
    refQuestionId: "javascript-hard-004",
    topic: "Event Loop & Concurrency",
    question: "If a `requestAnimationFrame` callback schedules a `queueMicrotask(fn)`, when does `fn` execute?",
    language: "javascript",
    options: [
      "Immediately after the `rAF` callback finishes, before the browser paints that frame",
      "On the next animation frame",
      "After all `setTimeout` callbacks",
      "Never; microtasks are ignored inside `rAF`"
    ],
    correctIndex: 0,
    explanation: "Microtasks queued during a `rAF` callback drain immediately when that callback returns, prior to style/layout/paint."
  },
  {
    id: "javascript-hard-mcq-066",
    number: 66,
    refQuestionId: "javascript-hard-007",
    topic: "Event Loop & Concurrency",
    question: "Which queue executes `MutationObserver` callbacks?",
    language: "javascript",
    options: [
      "Macrotask (Task) Queue",
      "Microtask Queue",
      "Animation Frame Queue",
      "Idle Callback Queue"
    ],
    correctIndex: 1,
    explanation: "`MutationObserver` batches DOM changes and fires its callback in the Microtask Queue before painting."
  },
  {
    id: "javascript-hard-mcq-067",
    number: 67,
    refQuestionId: "javascript-hard-009",
    topic: "Event Loop & Concurrency",
    question: "Why should you avoid mutating DOM layout inside `requestIdleCallback`?",
    language: "javascript",
    options: [
      "`document` is undefined inside `requestIdleCallback`",
      "`requestIdleCallback` runs on a Web Worker",
      "Mutating DOM at the end of a frame invalidates layout, forcing expensive extra style/layout work",
      "DOM mutations inside `requestIdleCallback` throw SecurityError"
    ],
    correctIndex: 2,
    explanation: "`requestIdleCallback` runs during spare idle time after frame commit; DOM writes should happen inside `requestAnimationFrame`."
  },
  {
    id: "javascript-hard-mcq-068",
    number: 68,
    refQuestionId: "javascript-hard-014",
    topic: "V8 Internals & Performance",
    question: "In V8's execution pipeline, what is 'Ignition' vs 'TurboFan'?",
    language: "javascript",
    options: [
      "Ignition is the garbage collector; TurboFan is the event loop",
      "Ignition parses HTML; TurboFan parses CSS",
      "Ignition compiles WebAssembly; TurboFan runs Promises",
      "Ignition is V8's bytecode interpreter; TurboFan is V8's optimizing JIT compiler"
    ],
    correctIndex: 3,
    explanation: "Ignition executes bytecode immediately and gathers type feedback; TurboFan optimizes hot functions into machine code."
  },
  {
    id: "javascript-hard-mcq-069",
    number: 69,
    refQuestionId: "javascript-hard-020",
    topic: "Memory Leaks & Resource Management",
    question: "What does `weakRef.deref()` return after the referenced target object has been garbage collected?",
    language: "javascript",
    options: [
      "undefined",
      "null",
      "Throws ReferenceError",
      "An empty object `{}`"
    ],
    correctIndex: 0,
    explanation: "`WeakRef.prototype.deref()` returns the target object while alive, or `undefined` once reclaimed."
  },
  {
    id: "javascript-hard-mcq-070",
    number: 70,
    refQuestionId: "javascript-hard-022",
    topic: "Proxy & Reflect",
    question: "Which `Proxy` trap intercepts the `'prop' in proxy` operator?",
    language: "javascript",
    options: ["get", "has", "in", "ownKeys"],
    correctIndex: 1,
    explanation: "The `has(target, prop)` trap intercepts the `in` operator."
  },
  {
    id: "javascript-hard-mcq-071",
    number: 71,
    refQuestionId: "javascript-hard-026",
    topic: "Proxy & Reflect",
    question: "What does `arr[-1]` return with this Proxy?",
    code: `const arr = new Proxy(["x", "y", "z"], {
  get(t, prop, rec) {
    const i = Number(prop);
    if (Number.isInteger(i) && i < 0) prop = String(t.length + i);
    return Reflect.get(t, prop, rec);
  }
});
console.log(arr[-1]);`,
    language: "javascript",
    options: ["undefined", "\"x\"", "\"z\"", "Throws RangeError"],
    correctIndex: 2,
    explanation: "`-1` remaps to `3 + (-1) = 2`, returning `t[\"2\"]`, which is `\"z\"`."
  },
  {
    id: "javascript-hard-mcq-072",
    number: 72,
    refQuestionId: "javascript-hard-028",
    topic: "Generators & Iterators",
    question: "When you call `const g = myGenerator();` without calling `.next()`, how much of `myGenerator`'s body executes?",
    language: "javascript",
    options: [
      "Everything up to the first `return`",
      "Everything up to the first `yield`",
      "The entire function runs and buffers results",
      "None of the body executes yet; it returns a suspended Generator object"
    ],
    correctIndex: 3,
    explanation: "Calling a `function*` creates and returns a paused Generator; the body only begins running on the first `.next()` call."
  },
  {
    id: "javascript-hard-mcq-073",
    number: 73,
    refQuestionId: "javascript-hard-031",
    topic: "Generators & Iterators",
    question: "Which loop construct natively consumes an `async function*` generator (`[Symbol.asyncIterator]`)?",
    language: "javascript",
    options: [
      "for await (const chunk of asyncGen())",
      "for (const chunk of asyncGen())",
      "asyncGen().forEach(...)",
      "while (asyncGen())"
    ],
    correctIndex: 0,
    explanation: "`for await...of` awaits each `{ value, done }` Promise yielded by an async iterator."
  },
  {
    id: "javascript-hard-mcq-074",
    number: 74,
    refQuestionId: "javascript-hard-035",
    topic: "Symbols & Metaprogramming",
    question: "What does `4 instanceof Even` evaluate to here?",
    code: `class Even {
  static [Symbol.hasInstance](v) {
    return typeof v === "number" && v % 2 === 0;
  }
}`,
    language: "javascript",
    options: ["false", "true", "Throws TypeError", "undefined"],
    correctIndex: 1,
    explanation: "Defining `static [Symbol.hasInstance]` overrides the behavior of the `instanceof` operator for that class."
  },
  {
    id: "javascript-hard-mcq-075",
    number: 75,
    refQuestionId: "javascript-hard-039",
    topic: "Web Workers & Concurrency",
    question: "Which Worker type acts as a programmable network proxy surviving tab closure for offline caching and push notifications?",
    language: "javascript",
    options: [
      "Dedicated Worker",
      "Shared Worker",
      "Service Worker",
      "Audio Worklet"
    ],
    correctIndex: 2,
    explanation: "Service Workers intercept network `fetch` events across an origin's scope even when tabs are closed."
  },
  {
    id: "javascript-hard-mcq-076",
    number: 76,
    refQuestionId: "javascript-hard-042",
    topic: "AbortController, Streams & Modern APIs",
    question: "What does 'backpressure' mean in the Web Streams API?",
    language: "javascript",
    options: [
      "Compressing HTTP bodies with gzip",
      "Retrying failed fetch streams automatically",
      "Running `ReadableStream` inside a Service Worker",
      "Signaling upstream producers to slow down when a downstream consumer's queue is full"
    ],
    correctIndex: 3,
    explanation: "Backpressure (`desiredSize <= 0` / `writer.ready`) prevents fast producers from exhausting memory when consumers read slowly."
  },
  {
    id: "javascript-hard-mcq-077",
    number: 77,
    refQuestionId: "javascript-hard-046",
    topic: "Functional Programming",
    question: "Why is `JSON.stringify(args)` flawed as a generic `memoize(fn)` cache key?",
    language: "javascript",
    options: [
      "It loses `undefined`/functions/Symbols, fails on circular objects, and collides distinct object references with identical JSON",
      "It is illegal inside ES modules",
      "`JSON.stringify` cannot serialize numbers",
      "It forces garbage collection on every call"
    ],
    correctIndex: 0,
    explanation: "Using a `Map` (for primitives) and `WeakMap` (for object references) avoids serialization bugs, key collisions, and memory leaks."
  },
  {
    id: "javascript-hard-mcq-078",
    number: 78,
    refQuestionId: "javascript-hard-054",
    topic: "V8 Internals & Performance",
    question: "What memory subtlety can happen in V8 if you `.slice(0, 10)` a 20MB string and store only that tiny 10-char slice long-term?",
    language: "javascript",
    options: [
      "The 10-char slice throws RangeError",
      "As a `SlicedString`, the small slice can retain the entire 20MB parent string buffer in memory",
      "V8 automatically compresses the 20MB string",
      "The slice becomes mutable"
    ],
    correctIndex: 1,
    explanation: "Because `SlicedString` references an offset into the backing string, keeping a slice alive can retain a multi-megabyte parent string."
  },
  {
    id: "javascript-hard-mcq-079",
    number: 79,
    refQuestionId: "javascript-hard-060",
    topic: "Proxy & Reflect",
    question: "Which Proxy traps intercept `fn()` and `new Fn()` respectively?",
    language: "javascript",
    options: [
      "`call` and `new`",
      "`invoke` and `create`",
      "`apply` and `construct`",
      "`get` and `set`"
    ],
    correctIndex: 2,
    explanation: "`apply(target, thisArg, args)` traps function calls; `construct(target, args, newTarget)` traps `new` invocations."
  },
  {
    id: "javascript-hard-mcq-080",
    number: 80,
    refQuestionId: "javascript-hard-062",
    topic: "Generators & Iterators",
    question: "What happens when `for await (const val of [Promise.resolve(1), Promise.resolve(2)])` executes on a synchronous array of Promises?",
    language: "javascript",
    options: [
      "Throws TypeError because Array lacks `Symbol.asyncIterator`",
      "Yields pending Promise objects without awaiting",
      "Runs both Promises in parallel and logs `[1, 2]`",
      "Falls back to `Symbol.iterator` and awaits each Promise sequentially (`1`, then `2`)"
    ],
    correctIndex: 3,
    explanation: "`for await...of` falls back to synchronous iterables and automatically awaits each yielded Promise in sequence."
  },
  {
    id: "javascript-hard-mcq-081",
    number: 81,
    refQuestionId: "javascript-hard-065",
    topic: "Symbols & Metaprogramming",
    question: "What does `[1, 2].concat(arr)` return when `arr = [3, 4]; arr[Symbol.isConcatSpreadable] = false;`?",
    language: "javascript",
    options: [
      "[1, 2, [3, 4]]",
      "[1, 2, 3, 4]",
      "[1, 2]",
      "Throws TypeError"
    ],
    correctIndex: 0,
    explanation: "Setting `[Symbol.isConcatSpreadable] = false` prevents `.concat()` from flattening `arr`, appending it as a nested array."
  },
  {
    id: "javascript-hard-mcq-082",
    number: 82,
    refQuestionId: "javascript-hard-068",
    topic: "AbortController, Streams & Modern APIs",
    question: "Why should a cancellable async helper remove its `signal.addEventListener('abort', onAbort)` listener when the task resolves normally?",
    language: "javascript",
    options: [
      "Otherwise `signal.aborted` becomes `true`",
      "Otherwise a long-lived `AbortSignal` retains references to finished closures/Promises until the signal is GC'd",
      "Otherwise `Promise.resolve` throws",
      "Browsers limit signals to 1 listener"
    ],
    correctIndex: 1,
    explanation: "Removing `'abort'` listeners on normal completion prevents memory leaks when a single `AbortSignal` is shared across many requests."
  },
  {
    id: "javascript-hard-mcq-083",
    number: 83,
    refQuestionId: "javascript-hard-073",
    topic: "Functional Programming",
    question: "How does Immer's `produce(state, draft => { draft.a.b = 2; })` achieve immutability?",
    language: "javascript",
    options: [
      "By calling `structuredClone(state)` before running the callback",
      "By mutating `state` directly and running `Object.freeze`",
      "By wrapping `state` in a copy-on-write `Proxy` that shallow-clones only modified paths and shares untouched subtrees",
      "By serializing `state` to JSON"
    ],
    correctIndex: 2,
    explanation: "Copy-on-write Proxies record mutations cleanly and produce a new structurally shared state object."
  },
  {
    id: "javascript-hard-mcq-084",
    number: 84,
    refQuestionId: "javascript-hard-078",
    topic: "Event Loop & Concurrency",
    question: "What does `await scheduler.yield()` do inside a long-running main-thread loop?",
    language: "javascript",
    options: [
      "Throws an error if called outside a Generator",
      "Terminates the current script",
      "Moves execution to a Web Worker",
      "Yields to urgent browser input/rendering and resumes with higher continuation priority than generic `setTimeout` tasks"
    ],
    correctIndex: 3,
    explanation: "`scheduler.yield()` lets high-priority input/paint execute without placing the continuation at the back of the background task queue."
  },
  {
    id: "javascript-hard-mcq-085",
    number: 85,
    refQuestionId: "javascript-hard-081",
    topic: "Generators & Iterators",
    question: "Which ES6 feature originally enabled coroutine runners (like `co`) to pause on yielded Promises—serving as the conceptual precursor to `async/await`?",
    language: "javascript",
    options: [
      "Generator functions (`function*`) + `.next(resolvedValue)` / `.throw(err)`",
      "Proxies",
      "WeakMaps",
      "Web Workers"
    ],
    correctIndex: 0,
    explanation: "A coroutine runner steps a `function*` generator, awaits each yielded Promise, and resumes the generator via `it.next(value)`."
  },
  {
    id: "javascript-hard-mcq-086",
    number: 86,
    refQuestionId: "javascript-hard-086",
    topic: "Functional Programming",
    question: "What prevents a recursive `deepFreeze(obj)` function from overflowing the call stack on circular objects (`a.self = a`)?",
    language: "javascript",
    options: [
      "Checking `Object.isFrozen(obj)` only after recursing",
      "Tracking already-visited objects in a `WeakSet` (or checking `Object.isFrozen` upfront)",
      "Using `JSON.stringify` first",
      "Replacing `for...in` with `Object.keys`"
    ],
    correctIndex: 1,
    explanation: "Recording each visited object in a `WeakSet` before recursing breaks cycles immediately."
  },
  {
    id: "javascript-hard-mcq-087",
    number: 87,
    refQuestionId: "javascript-hard-088",
    topic: "AbortController, Streams & Modern APIs",
    question: "In a `fetchWithRetry` helper, which errors should NOT be retried?",
    language: "javascript",
    options: [
      "HTTP 503 Service Unavailable",
      "Transient network timeout",
      "`AbortError` (caller cancelled) and 4xx client errors like 400/404",
      "HTTP 502 Bad Gateway"
    ],
    correctIndex: 2,
    explanation: "Retrying user-cancelled `AbortError`s or permanent 4xx errors wastes resources and ignores cancellation."
  },
  {
    id: "javascript-hard-mcq-088",
    number: 88,
    refQuestionId: "javascript-hard-091",
    topic: "Functional Programming",
    question: "Why does sharing a single `tasks.entries()` iterator across `N` async workers avoid head-of-line blocking compared to `Promise.all` chunk batches?",
    language: "javascript",
    options: [
      "Each worker runs on a separate CPU thread",
      "It runs tasks synchronously without `await`",
      "It cancels slow tasks after 100ms",
      "Whenever any worker finishes a fast task, it immediately pulls the next task instead of waiting for the slowest task in a batch"
    ],
    correctIndex: 3,
    explanation: "A shared-iterator worker pool keeps all `N` concurrency slots busy until the queue is empty."
  },
  {
    id: "javascript-hard-mcq-089",
    number: 89,
    refQuestionId: "javascript-hard-094",
    topic: "Web Workers & Concurrency",
    question: "How do you build a Promise-based RPC wrapper on top of a Web Worker's `postMessage`/`onmessage`?",
    language: "javascript",
    options: [
      "Attach a unique request `id` to each message and store `{ resolve, reject }` callbacks in a `Map` keyed by `id`",
      "Await `worker.postMessage()` directly",
      "Use `Atomics.wait()` on the main thread",
      "Send functions directly via `postMessage`"
    ],
    correctIndex: 0,
    explanation: "Correlation IDs paired with a `pending` `Map` let out-of-order worker responses resolve their corresponding Promises."
  },
  {
    id: "javascript-hard-mcq-090",
    number: 90,
    refQuestionId: "javascript-hard-096",
    topic: "AbortController, Streams & Modern APIs",
    question: "Which built-in browser/Node API compresses a `ReadableStream` with gzip without external libraries?",
    language: "javascript",
    options: [
      "zlib.streamify()",
      "new CompressionStream('gzip')",
      "TextEncoderStream",
      "structuredClone()"
    ],
    correctIndex: 1,
    explanation: "Piping a stream through `new CompressionStream('gzip')` compresses chunks natively."
  },
  {
    id: "javascript-hard-mcq-091",
    number: 91,
    refQuestionId: "javascript-hard-099",
    topic: "V8 Internals & Performance",
    question: "If `users` has 50,000 items and `allowedIds` has 50,000 items, how do you reduce `users.filter(u => allowedIds.includes(u.id))` from O(n²) to O(n)?",
    language: "javascript",
    options: [
      "Use `allowedIds.indexOf(u.id) !== -1`",
      "Sort `allowedIds` and use `forEach`",
      "Convert `allowedIds` to `new Set(allowedIds)` first and check `allowedSet.has(u.id)`",
      "Use `users.reduce()` instead of `users.filter()`"
    ],
    correctIndex: 2,
    explanation: "Building a `Set` takes `O(m)` and each `.has()` lookup is `O(1)`, reducing total complexity from `O(n * m)` to `O(n + m)`."
  },
  {
    id: "javascript-hard-mcq-092",
    number: 92,
    refQuestionId: "javascript-hard-104",
    topic: "Functional Programming",
    question: "What does `await next()` inside a Koa-style async middleware `(ctx, next) => ...` accomplish?",
    language: "javascript",
    options: [
      "Terminates the middleware chain immediately",
      "Skips all remaining middlewares",
      "Duplicates the request context",
      "Suspends the current middleware so downstream middlewares execute, then resumes after they finish (onion model)"
    ],
    correctIndex: 3,
    explanation: "Code before `await next()` runs on the way in; code after `await next()` runs on the way back out."
  },
  {
    id: "javascript-hard-mcq-093",
    number: 93,
    refQuestionId: "javascript-hard-105",
    topic: "AbortController, Streams & Modern APIs",
    question: "What does `ReadableStream.from(asyncGenerator())` do?",
    language: "javascript",
    options: [
      "Converts any sync or async iterable directly into a standard Web `ReadableStream`",
      "Materializes the entire async generator into an Array in memory",
      "Transfers the generator to a Service Worker",
      "Converts a stream into a `SharedArrayBuffer`"
    ],
    correctIndex: 0,
    explanation: "`ReadableStream.from()` bridges pull-based async generators directly into the Web Streams ecosystem."
  },
  {
    id: "javascript-hard-mcq-094",
    number: 94,
    refQuestionId: "javascript-hard-010",
    topic: "Event Loop & Concurrency",
    question: "In browser performance metrics, how long does a synchronous main-thread execution have to take to be classified as a 'Long Task'?",
    language: "javascript",
    options: ["> 10ms", "> 50ms", "> 500ms", "> 1000ms"],
    correctIndex: 1,
    explanation: "Any synchronous task blocking the main thread for more than 50ms is flagged as a Long Task."
  },
  {
    id: "javascript-hard-mcq-095",
    number: 95,
    refQuestionId: "javascript-hard-018",
    topic: "Memory Leaks & Resource Management",
    question: "Which practice is MOST effective at preventing memory leaks from forgotten `addEventListener` subscriptions?",
    language: "javascript",
    options: [
      "Using `var` instead of `const` for listener functions",
      "Wrapping listeners in `setTimeout`",
      "Passing an `AbortController` `signal` and calling `controller.abort()` on teardown",
      "Using `Object.freeze()` on the DOM node"
    ],
    correctIndex: 2,
    explanation: "Passing `{ signal }` to `addEventListener` allows single-call cleanup via `controller.abort()` during component unmount or teardown."
  },
  {
    id: "javascript-hard-mcq-096",
    number: 96,
    refQuestionId: "javascript-hard-038",
    topic: "Web Workers & Concurrency",
    question: "Which method performs a thread-safe atomic increment on a `SharedArrayBuffer`-backed `Int32Array`?",
    language: "javascript",
    options: [
      "view[0]++",
      "Object.assign(view, { 0: view[0] + 1 })",
      "Reflect.set(view, 0, view[0] + 1)",
      "Atomics.add(view, 0, 1)"
    ],
    correctIndex: 3,
    explanation: "Plain `view[0]++` is a non-atomic read-modify-write prone to race conditions; `Atomics.add()` executes atomically across threads."
  },
  {
    id: "javascript-hard-mcq-097",
    number: 97,
    refQuestionId: "javascript-hard-044",
    topic: "Functional Programming",
    question: "What is the key conceptual difference between Currying and Partial Application?",
    language: "javascript",
    options: [
      "Currying transforms an n-ary function into nested single/incremental calls `f(a)(b)(c)`; partial application fixes some arguments upfront returning a smaller-arity function",
      "Currying mutates the function; partial application does not",
      "Partial application only works on arrow functions",
      "They are identical terms for `Function.prototype.bind`"
    ],
    correctIndex: 0,
    explanation: "Currying restructures `f(a, b, c)` into `f(a)(b)(c)`, while partial application pre-fills a subset of arguments to produce `g(b, c)`."
  },
  {
    id: "javascript-hard-mcq-098",
    number: 98,
    refQuestionId: "javascript-hard-069",
    topic: "AbortController, Streams & Modern APIs",
    question: "In `new ReadableStream({ start(controller) {}, cancel(reason) {} })`, when is `cancel()` invoked?",
    language: "javascript",
    options: [
      "When `controller.close()` is called",
      "When the consumer calls `reader.cancel()` or stops reading early (e.g., `break` / stream abort)",
      "When the stream finishes reading the last byte",
      "Before `start()` executes"
    ],
    correctIndex: 1,
    explanation: "`cancel()` runs when the downstream consumer cancels the stream, letting the producer clean up sockets, timers, or EventSources."
  },
  {
    id: "javascript-hard-mcq-099",
    number: 99,
    refQuestionId: "javascript-hard-090",
    topic: "Memory Leaks & Resource Management",
    question: "Which Web API lets you passively observe `'longtask'` and custom `'measure'` timing entries in production?",
    language: "javascript",
    options: [
      "MutationObserver",
      "IntersectionObserver",
      "PerformanceObserver",
      "ResizeObserver"
    ],
    correctIndex: 2,
    explanation: "`PerformanceObserver` subscribes asynchronously to browser performance timeline entries like `'longtask'` and `'measure'`."
  },
  {
    id: "javascript-hard-mcq-100",
    number: 100,
    refQuestionId: "javascript-hard-095",
    topic: "Security & Defensive Engineering",
    question: "Why is monkey-patching built-in prototypes like `Array.prototype.contains = ...` strongly discouraged?",
    language: "javascript",
    options: [
      "Built-in prototypes throw SyntaxError when modified",
      "It prevents `JSON.stringify` from running",
      "It disables `async/await` in V8",
      "It risks naming collisions with libraries/future ECMAScript specs and can deoptimize V8 prototype checks"
    ],
    correctIndex: 3,
    explanation: "Extending built-in prototypes causes global conflicts (historically exemplified by MooTools' `Array.prototype.flatten` vs `Array.prototype.flat`) and hurts engine optimizations."
  }
];
