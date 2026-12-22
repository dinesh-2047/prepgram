export const QUESTIONS = [
  {
    id: "javascript-hard-001",
    number: 1,
    topic: "Event Loop & Concurrency",
    question: "Explain the execution order of the Call Stack, Microtask Queue, Task (Macrotask) Queue, and Rendering in the browser Event Loop.",
    answer: "The browser Event Loop runs in continuous turns: (1) Execute one Task (macrotask) from a task queue (e.g., initial script, `setTimeout`, DOM click, network callback) until the Call Stack is empty. (2) Drain the **entire** Microtask Queue (`Promise.then`, `queueMicrotask`, `MutationObserver`)—including any newly enqueued microtasks—until completely empty. (3) If it's time for a display frame (~16.6ms at 60Hz), run `requestAnimationFrame` callbacks, compute style/layout, and paint. (4) Optionally run `requestIdleCallback` if idle time remains.",
    code: `console.log("1 sync");
setTimeout(() => console.log("5 task"), 0);
Promise.resolve().then(() => console.log("3 microtask"));
queueMicrotask(() => console.log("4 microtask"));
console.log("2 sync");`,
    language: "javascript",
    keyTakeaway: "Every task finishes by completely draining the Microtask Queue before the browser can paint or run the next task."
  },
  {
    id: "javascript-hard-002",
    number: 2,
    topic: "Event Loop & Concurrency",
    question: "What happens if a microtask recursively schedules another microtask indefinitely?",
    answer: "Because the Event Loop must drain the Microtask Queue completely before moving to rendering or the next task, recursive microtask scheduling (`function loop() { queueMicrotask(loop); }`) **starves** the Event Loop: UI clicks, timers (`setTimeout`), and screen repaints will never execute, freezing the browser tab.",
    code: `// Anti-pattern: starves rendering and timers!
function starve() {
  Promise.resolve().then(starve);
}`,
    language: "javascript",
    keyTakeaway: "Recursive microtasks block rendering and macrotasks indefinitely; yield with `setTimeout` or `scheduler.yield()` for cooperative multitasking."
  },
  {
    id: "javascript-hard-003",
    number: 3,
    topic: "Event Loop & Concurrency",
    question: "Trace the exact output of nested `Promise.then` callbacks combined with `setTimeout` and `async/await`.",
    answer: "Code inside an `async` function before its first `await` executes synchronously. The `await` expression suspends the function and schedules its continuation as a microtask once the awaited Promise settles. Microtasks run FIFO, and microtasks queued *inside* a running microtask execute before any pending `setTimeout` task.",
    code: `async function foo() {
  console.log("A");
  await Promise.resolve();
  console.log("B");
}
console.log("C");
setTimeout(() => console.log("D"), 0);
foo();
Promise.resolve().then(() => console.log("E"));
console.log("F");
// Output: C, A, F, B, E, D`,
    language: "javascript",
    keyTakeaway: "Follow FIFO order: synchronous code runs first (`C, A, F`), then microtasks in enqueue order (`B, E`), then macrotasks (`D`)."
  },
  {
    id: "javascript-hard-004",
    number: 4,
    topic: "Event Loop & Concurrency",
    question: "How does `requestAnimationFrame` (rAF) interact with `setTimeout` and microtasks?",
    answer: "`requestAnimationFrame` callbacks run right before the browser's rendering step (style, layout, paint), NOT in the standard macrotask queue. Microtasks scheduled inside a rAF callback drain immediately after that callback before painting. Depending on frame timing, rAF may run before or after a `setTimeout(..., 0)` task, though rAF aligns strictly with vsync.",
    language: "javascript",
    keyTakeaway: "`rAF` executes right before browser repaint; microtasks queued inside `rAF` still flush before the frame paints."
  },
  {
    id: "javascript-hard-005",
    number: 5,
    topic: "Event Loop & Concurrency",
    question: "Why does `setTimeout(fn, 0)` NOT execute immediately after 0ms, and what is timer clamping?",
    answer: "First, `setTimeout` queues a macrotask that must wait for the current call stack AND all microtasks to finish. Second, HTML specifications clamp nested `setTimeout` chains (nested > 5 levels deep) to a minimum delay of **4ms** in foreground tabs, and background tabs are throttled to >= 1,000ms to save CPU/battery.",
    code: `// After 5 nested calls, minimum delay clamps to >= 4ms in browsers
setTimeout(() => console.log("At least one event loop turn later"), 0);`,
    language: "javascript",
    keyTakeaway: "`setTimeout(..., 0)` always yields at least one full task turn and is subject to 4ms nested clamping and background throttling."
  },
  {
    id: "javascript-hard-006",
    number: 6,
    topic: "Event Loop & Concurrency",
    question: "How does `MessageChannel` bypass the 4ms `setTimeout` nested clamping for immediate task yielding?",
    answer: "`MessageChannel` posts messages across two ports (`port1.postMessage()` -> `port2.onmessage`). Delivering that message schedules a genuine browser task (macrotask) without `setTimeout`'s 4ms nested clamping delay—a technique historically used by React's Scheduler to yield to paint between work slices.",
    code: `const channel = new MessageChannel();
channel.port1.onmessage = () => console.log("Immediate macrotask!");
channel.port2.postMessage(null);`,
    language: "javascript",
    keyTakeaway: "`MessageChannel` schedules a macrotask without `setTimeout`'s 4ms nested clamp; modern browsers are also adding `scheduler.yield()`."
  },
  {
    id: "javascript-hard-007",
    number: 7,
    topic: "Event Loop & Concurrency",
    question: "How does `MutationObserver` relate to the Microtask Queue?",
    answer: "`MutationObserver` batches all synchronous DOM mutations that occur during a turn and invokes its observer callback once asynchronously in the **Microtask Queue**—meaning it runs before browser repaint and before any `setTimeout` tasks, making it useful for reacting to DOM updates prior to paint.",
    language: "javascript",
    keyTakeaway: "`MutationObserver` callbacks execute as microtasks, batched after synchronous DOM changes complete."
  },
  {
    id: "javascript-hard-008",
    number: 8,
    topic: "Event Loop & Concurrency",
    question: "In Node.js, how do `process.nextTick()`, `queueMicrotask()` / `Promise.then()`, `setImmediate()`, and `setTimeout(fn, 0)` differ in priority?",
    answer: "In Node.js (libuv), `process.nextTick()` has its own queue drained **before** the standard V8 Microtask Queue (`Promise.then`, `queueMicrotask`) at the end of every phase/operation. Among macrotask phases, `setTimeout(fn, 0)` runs in the Timers phase while `setImmediate(fn)` runs in the Check phase (right after I/O callbacks, where `setImmediate` deterministically runs before `setTimeout(fn, 0)`).",
    code: `Promise.resolve().then(() => console.log("2. Promise microtask"));
process.nextTick(() => console.log("1. nextTick"));
// Output in Node: "1. nextTick", then "2. Promise microtask"`,
    language: "javascript",
    keyTakeaway: "In Node.js, `process.nextTick` drains before Promise microtasks; `queueMicrotask` is preferred for portable code."
  },
  {
    id: "javascript-hard-009",
    number: 9,
    topic: "Event Loop & Concurrency",
    question: "What does `requestIdleCallback` do, and what happens if you mutate the DOM inside it?",
    answer: "`requestIdleCallback(cb, { timeout })` schedules low-priority background work (like analytics beacons or prefetching) to run only when the browser has spare idle time (`deadline.timeRemaining()`) at the end of a frame. Mutating the DOM inside `requestIdleCallback` is discouraged because it invalidates layout right after the frame finished, forcing extra recalculation.",
    code: `requestIdleCallback((deadline) => {
  while (deadline.timeRemaining() > 1 && tasks.length) {
    processBackgroundTask(tasks.pop());
  }
}, { timeout: 2000 });`,
    language: "javascript",
    keyTakeaway: "Use `requestIdleCallback` for non-urgent background computation, never for urgent DOM mutations."
  },
  {
    id: "javascript-hard-010",
    number: 10,
    topic: "Event Loop & Concurrency",
    question: "What is Long Task blocking and how can you chunk CPU-heavy work on the main thread?",
    answer: "Any synchronous JS execution taking > 50ms is classified as a Long Task (hurting INP / responsiveness) because the main thread cannot process user input or paint until the call stack clears. Break heavy work into small slices (< 16ms) and yield periodically with `scheduler.yield()` or `setTimeout(..., 0)` so input and frames can interleave.",
    code: `async function processLargeList(items) {
  for (let i = 0; i < items.length; i++) {
    heavyCompute(items[i]);
    if (i % 100 === 0) await new Promise(r => setTimeout(r, 0));
  }
}`,
    language: "javascript",
    keyTakeaway: "Yielding to the event loop between work chunks keeps the UI responsive and improves Interaction to Next Paint (INP)."
  },
  {
    id: "javascript-hard-011",
    number: 11,
    topic: "V8 Internals & Performance",
    question: "What are V8 Hidden Classes (Shapes / Maps), and why does property initialization order matter?",
    answer: "Because JS objects have no static classes, V8 assigns each object an internal **Hidden Class** (Map/Shape) describing its property names and fixed byte offsets. Objects initialized with the exact same properties in the **exact same order** share the same Hidden Class transition chain, enabling fast offset-based property access instead of slow hash-table lookups.",
    code: `// Good: always initialize all fields in the same order
class Point {
  constructor(x, y) { this.x = x; this.y = y; }
}
// Bad: adding conditional properties later forks hidden class transitions`,
    language: "javascript",
    keyTakeaway: "Initialize all object properties in the constructor in a consistent order so V8 can share Hidden Classes."
  },
  {
    id: "javascript-hard-012",
    number: 12,
    topic: "V8 Internals & Performance",
    question: "Explain Inline Caching (IC) and the difference between monomorphic, polymorphic, and megamorphic call sites.",
    answer: "Inline Caching caches the Hidden Class -> memory offset lookup at a specific property-access site. A **monomorphic** site sees only 1 Hidden Class (fastest—single pointer check). A **polymorphic** site sees 2–4 Hidden Classes (linear check across a small IC array). Above ~4 shapes, it becomes **megamorphic**, falling back to a global stub cache / dictionary lookup, which is much slower in hot loops.",
    code: `function getX(p) { return p.x; }
getX({ x: 1, y: 2 }); // Monomorphic if all inputs share the same shape
// Passing { x: 1, a: 2 }, { x: 1, b: 2 }, { x: 1, c: 2 }, { x: 1, d: 2 }, { x: 1, e: 2 } -> Megamorphic`,
    language: "javascript",
    keyTakeaway: "Keep hot utility functions monomorphic by passing objects with consistent shapes."
  },
  {
    id: "javascript-hard-013",
    number: 13,
    topic: "V8 Internals & Performance",
    question: "Why can using `delete obj.prop` hurt V8 performance in hot objects compared to `obj.prop = undefined`?",
    answer: "Deleting a property with `delete obj.prop` alters the object's shape in reverse and often forces V8 to transition the object into **dictionary mode** (slow hash-map storage) rather than fast fixed-offset slots. Setting `obj.prop = undefined` preserves the Hidden Class and fast offset access.",
    code: `const item = { id: 1, temp: "abc" };
item.temp = undefined; // Keeps Hidden Class intact (fast)
// delete item.temp;   // May switch object to slow dictionary mode`,
    language: "javascript",
    keyTakeaway: "Set optional properties to `undefined` or `null` in hot code paths instead of `delete`ing keys."
  },
  {
    id: "javascript-hard-014",
    number: 14,
    topic: "V8 Internals & Performance",
    question: "How does V8's JIT pipeline (Ignition interpreter + Sparkplug/Maglev/TurboFan compilers) optimize hot JavaScript?",
    answer: "V8 parses JS to AST and executes bytecode immediately in the **Ignition** interpreter while collecting type feedback. Hot functions tier up through baseline/mid-tier compilers (**Sparkplug** / **Maglev**) and finally **TurboFan**, which compiles speculative machine code assuming observed types. If an unexpected type appears later, V8 **deoptimizes** back to bytecode.",
    language: "javascript",
    keyTakeaway: "Consistent argument and property types allow TurboFan's speculative JIT optimizations to stay valid without deoptimizing."
  },
  {
    id: "javascript-hard-015",
    number: 15,
    topic: "V8 Internals & Performance",
    question: "What are V8 Elements Kinds (`PACKED_SMI_ELEMENTS` vs `HOLEY_DOUBLE_ELEMENTS`), and why shouldn't you create sparse arrays?",
    answer: "V8 tracks specialized Elements Kinds for arrays: `PACKED_SMI_ELEMENTS` (dense small integers, fastest) -> `PACKED_DOUBLE_ELEMENTS` -> `PACKED_ELEMENTS` -> `HOLEY_*` (sparse arrays with holes). Transitions only go downward (more generic) and never back. Leaving holes (`new Array(1000)` or `arr[100] = x`) permanently degrades the array to a `HOLEY` kind requiring prototype-chain hole checks.",
    code: `const fast = [1, 2, 3]; // PACKED_SMI_ELEMENTS
fast.push(4.5);         // Downgrades to PACKED_DOUBLE_ELEMENTS
fast[10] = 5;           // Downgrades to HOLEY_DOUBLE_ELEMENTS`,
    language: "javascript",
    keyTakeaway: "Keep arrays dense and type-consistent; avoid `new Array(n)` holes or mixing arbitrary types in numeric arrays."
  },
  {
    id: "javascript-hard-016",
    number: 16,
    topic: "V8 Internals & Performance",
    question: "How does JavaScript's Garbage Collector work (Mark-and-Sweep and Generational GC)?",
    answer: "JS engines use reachability-based **Mark-and-Sweep**: starting from GC roots (global object, active call stack locals, closures), the GC marks all reachable objects and sweeps unreachable ones (naturally handling circular references, unlike naive reference counting). Modern engines like V8 use **Generational GC** (Orinoco): a fast copying Scavenger collects the Young Generation (Nursery) where most objects die young, while survivors promote to the Old Generation collected by incremental/concurrent Mark-Sweep-Compact.",
    language: "javascript",
    keyTakeaway: "Reachability—not reference counting—drives JS GC, so circular references are reclaimed cleanly once disconnected from roots."
  },
  {
    id: "javascript-hard-017",
    number: 17,
    topic: "V8 Internals & Performance",
    question: "What is Tail Call Optimization (TCO), and does JavaScript support it today?",
    answer: "Tail Call Optimization reuses the current stack frame when a function's final action is returning the result of another function call (`return fn(...)`), preventing stack overflow in deep recursion. While ES2015 specified Proper Tail Calls (PTC) in strict mode, only **Safari/JavaScriptCore** implements it—V8 (Chrome/Node) and SpiderMonkey (Firefox) do NOT, so deep recursion should be rewritten iteratively or with a trampoline.",
    language: "javascript",
    keyTakeaway: "Do not rely on Tail Call Optimization in cross-browser or Node.js code; convert deep recursion into loops or trampolines."
  },
  {
    id: "javascript-hard-018",
    number: 18,
    topic: "Memory Leaks & Resource Management",
    question: "What are the five most common sources of memory leaks in long-running JavaScript applications?",
    answer: "(1) **Detached DOM nodes**: removing an element from the document while a JS variable, array, or closure still references it. (2) **Forgotten timers**: `setInterval` referencing heavy state without `clearInterval`. (3) **Unremoved event listeners**: global/window listeners (`resize`, `scroll`) not cleaned up on component unmount. (4) **Accidental globals** or unbounded module-level caches (`Map` without eviction). (5) **Closures** capturing large outer scopes.",
    language: "javascript",
    keyTakeaway: "Always pair listener/timer/subscription setup with teardown (`removeEventListener`, `clearInterval`, `AbortController`, or `WeakMap`)."
  },
  {
    id: "javascript-hard-019",
    number: 19,
    topic: "Memory Leaks & Resource Management",
    question: "Explain what a Detached DOM Tree leak is and how to spot it in Chrome DevTools.",
    answer: "If you remove a DOM subtree (`container.remove()`) while a JS array, `Map`, or closure still holds a reference to a child node, that node AND its entire parent/sibling DOM tree (via `.parentNode` links) remain pinned in memory. In Chrome DevTools Memory Heap Snapshots, filter by `'Detached'` to inspect retained detached HTML elements and their Retainers tree.",
    code: `let cachedButton = document.querySelector("#submit");
cachedButton.remove(); // Removed from DOM, but STILL leaked in memory until cachedButton = null!`,
    language: "javascript",
    keyTakeaway: "Holding a reference to even one removed child element can retain an entire detached DOM subtree in memory."
  },
  {
    id: "javascript-hard-020",
    number: 20,
    topic: "Memory Leaks & Resource Management",
    question: "How do `WeakRef` and `FinalizationRegistry` work, and why should they be used cautiously?",
    answer: "`new WeakRef(obj)` holds a weak reference allowing `ref.deref()` to return `obj` while alive or `undefined` once garbage collected. `FinalizationRegistry(cb)` registers a cleanup callback invoked *after* a target object is reclaimed. Use them sparingly (e.g., freeing external WASM/handle resources or non-critical caches), because GC timing is non-deterministic and `deref()` remains live for the entire current synchronous turn.",
    code: `const registry = new FinalizationRegistry((key) => {
  console.log(\`Resource \${key} was garbage collected\`);
});
let obj = { data: "heavy" };
registry.register(obj, "cache-key-1");`,
    language: "javascript",
    keyTakeaway: "Never rely on `FinalizationRegistry` for critical business logic or deterministic cleanup; prefer explicit `try/finally` or `using`."
  },
  {
    id: "javascript-hard-021",
    number: 21,
    topic: "Memory Leaks & Resource Management",
    question: "How does Explicit Resource Management (`Symbol.dispose`, `using`, and `await using`) work in modern JS?",
    answer: "The ECMAScript Explicit Resource Management proposal (`using` / `await using`) brings deterministic RAII-style cleanup (like Python `with` or C# `using`). Any object with `[Symbol.dispose]()` (or `[Symbol.asyncDispose]()`) declared with `using` is automatically disposed when exiting its enclosing block—even if an exception is thrown.",
    code: `function openFile() {
  return {
    read() { return "content"; },
    [Symbol.dispose]() { console.log("File closed automatically"); }
  };
}
{
  using file = openFile();
  console.log(file.read());
} // Logs "File closed automatically" here`,
    language: "javascript",
    keyTakeaway: "`using` guarantees deterministic cleanup via `[Symbol.dispose]()` when leaving scope, replacing nested `try/finally` blocks."
  },
  {
    id: "javascript-hard-022",
    number: 22,
    topic: "Proxy & Reflect",
    question: "What is a `Proxy`, and what are its most commonly used traps?",
    answer: "`new Proxy(target, handler)` wraps an object/function to intercept fundamental operations via trap methods on `handler`. Common traps include `get(target, prop, receiver)`, `set(target, prop, value, receiver)`, `has` (`in`), `deleteProperty` (`delete`), `ownKeys`, `apply` (function call), and `construct` (`new`).",
    code: `const validated = new Proxy({ age: 20 }, {
  set(target, prop, value, receiver) {
    if (prop === "age" && (typeof value !== "number" || value < 0)) {
      throw new RangeError("Invalid age");
    }
    return Reflect.set(target, prop, value, receiver);
  }
});`,
    language: "javascript",
    keyTakeaway: "`Proxy` intercepts low-level object operations transparently, powering reactive frameworks like Vue 3 and validation wrappers."
  },
  {
    id: "javascript-hard-023",
    number: 23,
    topic: "Proxy & Reflect",
    question: "Why should `Proxy` traps almost always forward operations via `Reflect` (including the `receiver` argument)?",
    answer: "`Reflect` methods mirror every Proxy trap 1-to-1 with clean boolean returns and proper internal semantics. Crucially, passing `receiver` to `Reflect.get(target, prop, receiver)` ensures that if `target` has a **getter** referencing `this.otherProp`, `this` inside the getter points to the `Proxy` (not raw `target`), so reactive dependency tracking works for nested/computed properties.",
    code: `const target = {
  _n: 2,
  get doubled() { return this._n * 2; }
};
const proxy = new Proxy(target, {
  get(t, prop, receiver) {
    console.log("Accessed:", prop);
    return Reflect.get(t, prop, receiver); // Logs "doubled" AND "_n"!
  }
});
console.log(proxy.doubled);`,
    language: "javascript",
    keyTakeaway: "Always forward Proxy traps with `Reflect.*(..., receiver)` so getters/setters resolve `this` through the proxy."
  },
  {
    id: "javascript-hard-024",
    number: 24,
    topic: "Proxy & Reflect",
    question: "How does `Proxy.revocable()` work and when is it useful?",
    answer: "`Proxy.revocable(target, handler)` returns `{ proxy, revoke }`. Once `revoke()` is called, any future operation on `proxy` immediately throws a `TypeError` and drops the internal reference to `target`, enabling capability revocation (e.g., temporary sandboxed access or plugin teardown).",
    code: `const { proxy, revoke } = Proxy.revocable({ secret: 42 }, {});
console.log(proxy.secret); // 42
revoke();
// proxy.secret; // TypeError: Cannot perform 'get' on a proxy that has been revoked`,
    language: "javascript",
    keyTakeaway: "`Proxy.revocable()` lets you invalidate a proxy handle permanently after its lease expires."
  },
  {
    id: "javascript-hard-025",
    number: 25,
    topic: "Proxy & Reflect",
    question: "What are Proxy invariants, and what happens when a Proxy wraps an object with private `#fields`?",
    answer: "Proxy invariants prevent breaking JS guarantees—for example, a `get` trap cannot return a different value for a non-writable, non-configurable own property on `target` (or it throws a `TypeError`). Additionally, native built-in slots (`Map`, `Date`) and class `#private` fields check the receiver's internal identity (`this === target`), so accessing `#field` via a naive `Proxy` throws a `TypeError` unless methods are bound to `target`.",
    code: `class Box { #v = 10; getV() { return this.#v; } }
const b = new Box();
const p = new Proxy(b, {});
// p.getV(); // TypeError: Cannot read private member #v from an object whose class did not declare it`,
    language: "javascript",
    keyTakeaway: "Private `#` fields and internal slots (`Map`, `Date`) don't pass through default Proxies unless methods are bound to the target."
  },
  {
    id: "javascript-hard-026",
    number: 26,
    topic: "Proxy & Reflect",
    question: "How can you create a deep reactive Proxy (or negative-index array wrapper) using `Proxy`?",
    answer: "In the `get` trap, if `Reflect.get(...)` returns a nested object, lazily wrap and return a cached `Proxy` for that child object (using a `WeakMap` cache so identity stays stable). For negative array indexing (`arr[-1]`), intercept numeric string keys `< 0` in `get` and remap to `target.length + Number(prop)`.",
    code: `function withNegativeIndex(arr) {
  return new Proxy(arr, {
    get(target, prop, receiver) {
      const idx = Number(prop);
      if (Number.isInteger(idx) && idx < 0) {
        prop = String(target.length + idx);
      }
      return Reflect.get(target, prop, receiver);
    }
  });
}
console.log(withNegativeIndex(["a", "b", "c"])[-1]); // "c"`,
    language: "javascript",
    keyTakeaway: "Cache nested proxies in a `WeakMap` during deep proxying so repeated reads return the exact same proxy reference."
  },
  {
    id: "javascript-hard-027",
    number: 27,
    topic: "Generators & Iterators",
    question: "Explain the Iterable and Iterator protocols in JavaScript.",
    answer: "An **Iterable** is any object implementing `[Symbol.iterator]()` that returns an **Iterator**. An **Iterator** is an object with a `.next()` method returning `{ value, done }` objects (`done: false` while items remain, `{ value: undefined, done: true }` at the end). `for...of`, spread `[...]`, and destructuring all consume this protocol.",
    code: `const range = {
  from: 1, to: 3,
  [Symbol.iterator]() {
    let cur = this.from, end = this.to;
    return {
      next() { return cur <= end ? { value: cur++, done: false } : { done: true }; }
    };
  }
};
console.log([...range]); // [1, 2, 3]`,
    language: "javascript",
    keyTakeaway: "Implementing `[Symbol.iterator]()` makes any custom data structure compatible with `for...of`, spread, and `Array.from()`."
  },
  {
    id: "javascript-hard-028",
    number: 28,
    topic: "Generators & Iterators",
    question: "How do Generator functions (`function*`) work, and how do they simplify custom iterators?",
    answer: "Calling a `function*` generator does NOT run its body immediately; it returns a Generator object (which is both an Iterator and an Iterable). Each `.next()` resumes execution until the next `yield` expression, pauses while preserving local state and call frame, and yields `{ value, done: false }` lazily on demand.",
    code: `function* fibonacci() {
  let [a, b] = [0, 1];
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}
const fib = fibonacci();
console.log(fib.next().value, fib.next().value, fib.next().value); // 0 1 1`,
    language: "javascript",
    keyTakeaway: "Generators support lazy, infinite sequences with zero upfront memory allocation."
  },
  {
    id: "javascript-hard-029",
    number: 29,
    topic: "Generators & Iterators",
    question: "How does two-way communication work with `gen.next(arg)` and `yield`, plus `gen.return()` and `gen.throw()`?",
    answer: "Passing an argument to `gen.next(val)` injects `val` as the result of the *currently paused `yield` expression* inside the generator (note: the very first `.next()` advances to the first `yield`, so its argument is discarded). `gen.return(val)` forces a `return` at the pause point (running `finally`), and `gen.throw(err)` throws an error at the pause point.",
    code: `function* dialog() {
  const name = yield "What is your name?";
  return \`Hello, \${name}!\`;
}
const it = dialog();
console.log(it.next().value); // "What is your name?"
console.log(it.next("Ada").value); // "Hello, Ada!"`,
    language: "javascript",
    keyTakeaway: "`yield` pauses and emits outward while `next(value)` feeds a value back into the paused `yield` expression."
  },
  {
    id: "javascript-hard-030",
    number: 30,
    topic: "Generators & Iterators",
    question: "What does `yield*` do inside a generator function?",
    answer: "`yield* iterable` delegates iteration to another generator or any iterable (like an Array or String), yielding each of its values directly in sequence and returning the delegated generator's final `return` value as the value of the `yield*` expression.",
    code: `function* flatten(arr) {
  for (const item of arr) {
    if (Array.isArray(item)) yield* flatten(item);
    else yield item;
  }
}
console.log([...flatten([1, [2, [3, 4]], 5])]); // [1, 2, 3, 4, 5]`,
    language: "javascript",
    keyTakeaway: "`yield*` cleanly composes and recursively delegates generators without manual `for...of` loops."
  },
  {
    id: "javascript-hard-031",
    number: 31,
    topic: "Generators & Iterators",
    question: "How do Async Generators (`async function*`) and `for await...of` handle paginated APIs or streams?",
    answer: "An `async function*` implements `[Symbol.asyncIterator]()`, whose `.next()` returns a `Promise<{ value, done }>`. You can `await` network pages inside the generator and `yield` batches lazily, while callers consume them seamlessly with `for await (const page of fetchPages())` (supporting `break` for early cancellation).",
    code: `async function* paginate(fetchPage) {
  let cursor = null;
  do {
    const { items, nextCursor } = await fetchPage(cursor);
    yield items;
    cursor = nextCursor;
  } while (cursor);
}`,
    language: "javascript",
    keyTakeaway: "Async generators decouple paginated/streaming data fetching from consumption via `for await...of`."
  },
  {
    id: "javascript-hard-032",
    number: 32,
    topic: "Generators & Iterators",
    question: "What are ES2025 Iterator Helpers (`Iterator.prototype.map`, `.filter`, `.take`, `.toArray`)?",
    answer: "ES2025 adds lazy functional methods directly onto `Iterator.prototype` (inherited by Generators, `Set.prototype.values()`, `Map.prototype.entries()`, etc.). Methods like `.filter()`, `.map()`, and `.take(n)` evaluate lazily element-by-element without creating intermediate arrays—making operations on infinite generators possible.",
    code: `function* naturals() {
  let n = 1;
  while (true) yield n++;
}
const firstThreeEvens = naturals()
  .filter(n => n % 2 === 0)
  .take(3)
  .toArray();
console.log(firstThreeEvens); // [2, 4, 6]`,
    language: "javascript",
    keyTakeaway: "Iterator Helpers process large or infinite sequences lazily in a single pass with zero intermediate arrays."
  },
  {
    id: "javascript-hard-033",
    number: 33,
    topic: "Symbols & Metaprogramming",
    question: "How does `Symbol()` differ from `Symbol.for(key)`?",
    answer: "Every `Symbol('desc')` call creates a brand-new, globally unique primitive symbol (`Symbol('id') !== Symbol('id')`). In contrast, `Symbol.for('key')` looks up or registers a symbol in the **global cross-realm symbol registry**, returning the exact same symbol (`Symbol.for('id') === Symbol.for('id')`). Use `Symbol.keyFor(sym)` to inspect global keys.",
    code: `console.log(Symbol("a") === Symbol("a")); // false
console.log(Symbol.for("a") === Symbol.for("a")); // true
console.log(Symbol.keyFor(Symbol.for("a"))); // "a"`,
    language: "javascript",
    keyTakeaway: "Use `Symbol()` for unique collision-free property keys, and `Symbol.for()` for cross-realm shared protocol keys."
  },
  {
    id: "javascript-hard-034",
    number: 34,
    topic: "Symbols & Metaprogramming",
    question: "How does `[Symbol.toPrimitive](hint)` customize how an object converts to a primitive?",
    answer: "When JS coerces an object to a primitive (during `+`, `-`, template literals, or `==`), it invokes `obj[Symbol.toPrimitive](hint)` if present, passing `hint` as `'number'`, `'string'`, or `'default'` (e.g., for binary `+` or `==`). It replaces legacy `valueOf` + `toString` precedence rules.",
    code: `const money = {
  amount: 50,
  currency: "USD",
  [Symbol.toPrimitive](hint) {
    return hint === "string" ? \`$\${this.amount} \${this.currency}\` : this.amount;
  }
};
console.log(\`\${money}\`); // "$50 USD"
console.log(money + 10); // 60`,
    language: "javascript",
    keyTakeaway: "`[Symbol.toPrimitive](hint)` gives exact control over string vs numeric object coercion."
  },
  {
    id: "javascript-hard-035",
    number: 35,
    topic: "Symbols & Metaprogramming",
    question: "What do `Symbol.toStringTag`, `Symbol.hasInstance`, and `Symbol.species` control?",
    answer: "`[Symbol.toStringTag]` customizes the string returned by `Object.prototype.toString.call(obj)` (`'[object MyTag]'`). `[Symbol.hasInstance]` on a class/constructor customizes the behavior of `obj instanceof MyClass`. `[Symbol.species]` specifies which constructor built-in methods like `Array.prototype.map` or `Promise.then` use when creating derived return instances.",
    code: `class EvenChecker {
  static [Symbol.hasInstance](val) {
    return typeof val === "number" && val % 2 === 0;
  }
}
console.log(4 instanceof EvenChecker); // true`,
    language: "javascript",
    keyTakeaway: "Well-known Symbols let user-defined classes hook directly into core JavaScript language operators."
  },
  {
    id: "javascript-hard-036",
    number: 36,
    topic: "Web Workers & Concurrency",
    question: "How do Dedicated Web Workers enable multi-threading in JavaScript, and what are their limitations?",
    answer: "A Dedicated Web Worker (`new Worker('worker.js', { type: 'module' })`) runs JS on a separate OS thread with its own event loop, call stack, and heap—preventing heavy computation from freezing the UI. Limitations: workers have NO access to the `DOM`, `window`, or `document`, and communicate asynchronously via `postMessage` / `onmessage`.",
    code: `// main.js
const worker = new Worker(new URL("./worker.js", import.meta.url), { type: "module" });
worker.postMessage({ n: 40 });
worker.onmessage = (e) => console.log("Result:", e.data);`,
    language: "javascript",
    keyTakeaway: "Web Workers offload CPU-heavy work off the main UI thread, communicating via message passing without DOM access."
  },
  {
    id: "javascript-hard-037",
    number: 37,
    topic: "Web Workers & Concurrency",
    question: "What is the difference between copying via Structured Clone and transferring via `Transferable` objects in `postMessage`?",
    answer: "By default, `worker.postMessage(data)` serializes and copies `data` using the Structured Clone algorithm—expensive for large 100MB binary buffers. Passing `Transferable` objects (`ArrayBuffer`, `MessagePort`, `ImageBitmap`) in the second transfer list argument (`worker.postMessage(buf, [buf])`) transfers ownership in `O(1)` zero-copy time, immediately neutering (`byteLength === 0`) the buffer in the sender thread.",
    code: `const buffer = new ArrayBuffer(1024 * 1024 * 32); // 32MB
worker.postMessage(buffer, [buffer]); // Zero-copy ownership transfer
console.log(buffer.byteLength); // 0 (neutered in sender)`,
    language: "javascript",
    keyTakeaway: "Use the transfer list `[buffer]` for zero-copy `O(1)` handoff of large binary buffers to/from Web Workers."
  },
  {
    id: "javascript-hard-038",
    number: 38,
    topic: "Web Workers & Concurrency",
    question: "How do `SharedArrayBuffer` and `Atomics` enable true shared-memory concurrency, and what security headers are required?",
    answer: "`SharedArrayBuffer` allocates memory shared directly between the main thread and Web Workers without copying or transferring. Because concurrent reads/writes cause data races, the `Atomics` namespace (`Atomics.add`, `Atomics.compareExchange`, `Atomics.wait`, `Atomics.notify`) provides thread-safe atomic operations and futex-like blocking (allowed in workers, not main thread). Due to Spectre mitigations, browsers require Cross-Origin Isolation headers: `COOP: same-origin` and `COEP: require-corp`.",
    code: `// In Worker with shared Int32Array view:
Atomics.add(sharedView, 0, 1); // Thread-safe atomic increment`,
    language: "javascript",
    keyTakeaway: "`SharedArrayBuffer` + `Atomics` allow lock-free shared-memory concurrency when COOP/COEP cross-origin isolation is enabled."
  },
  {
    id: "javascript-hard-039",
    number: 39,
    topic: "Web Workers & Concurrency",
    question: "Compare Dedicated Workers, Shared Workers, and Service Workers.",
    answer: "A **Dedicated Worker** belongs to a single tab/script and terminates when the tab closes. A **Shared Worker** can be shared across multiple tabs, iframes, or windows from the same origin via a `MessagePort`. A **Service Worker** acts as a programmable network proxy sitting between the browser and network—surviving tab closure to enable offline caching, background sync, and push notifications.",
    language: "javascript",
    keyTakeaway: "Use Dedicated Workers for single-tab CPU offload, Shared Workers for cross-tab state, and Service Workers for offline/network proxying."
  },
  {
    id: "javascript-hard-040",
    number: 40,
    topic: "AbortController, Streams & Modern APIs",
    question: "How does `AbortController` / `AbortSignal` work for cancelling `fetch`, event listeners, and custom async tasks?",
    answer: "`const ctrl = new AbortController()` exposes `ctrl.signal`. Passing `{ signal }` to `fetch()`, `addEventListener()`, or custom async functions lets calling `ctrl.abort(reason)` cancel in-flight requests (`AbortError`), automatically remove all bound event listeners in one call, and notify custom abort handlers via `signal.aborted` or `signal.addEventListener('abort', ...)`.",
    code: `const controller = new AbortController();
window.addEventListener("resize", onResize, { signal: controller.signal });
fetch("/api/data", { signal: controller.signal });

// Later: cancels fetch AND removes resize listener in one call!
controller.abort("User navigated away");`,
    language: "javascript",
    keyTakeaway: "`AbortController` provides a unified cancellation primitive for `fetch`, event listeners, and custom async workflows."
  },
  {
    id: "javascript-hard-041",
    number: 41,
    topic: "AbortController, Streams & Modern APIs",
    question: "What do `AbortSignal.timeout(ms)` and `AbortSignal.any(signals)` do?",
    answer: "`AbortSignal.timeout(ms)` creates an `AbortSignal` that automatically aborts with a `TimeoutError` `DOMException` after `ms` milliseconds. `AbortSignal.any([sig1, sig2])` combines multiple signals into one composite signal that aborts as soon as ANY input signal aborts (e.g., user cancel OR timeout).",
    code: `const userCtrl = new AbortController();
const signal = AbortSignal.any([userCtrl.signal, AbortSignal.timeout(5000)]);
await fetch("/api/slow", { signal });`,
    language: "javascript",
    keyTakeaway: "Combine `AbortSignal.timeout()` and `AbortSignal.any()` to compose timeouts with manual cancellation cleanly."
  },
  {
    id: "javascript-hard-042",
    number: 42,
    topic: "AbortController, Streams & Modern APIs",
    question: "How does the Web Streams API (`ReadableStream`, `TransformStream`, `WritableStream`) handle backpressure?",
    answer: "Web Streams process large payloads incrementally chunk-by-chunk without buffering gigabytes into memory. **Backpressure** occurs when a slow consumer signals upstream producers to slow down: `controller.desiredSize` drops to `<= 0` when the internal queue (`highWaterMark`) is full, and `writer.ready` only resolves when the downstream sink can accept more chunks.",
    code: `const res = await fetch("/large-stream");
const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
while (true) {
  const { value, done } = await reader.read();
  if (done) break;
  processChunk(value);
}`,
    language: "javascript",
    keyTakeaway: "Web Streams enable constant-memory chunk processing with automatic backpressure propagation via `pipeThrough`/`pipeTo`."
  },
  {
    id: "javascript-hard-043",
    number: 43,
    topic: "AbortController, Streams & Modern APIs",
    question: "What types CANNOT be cloned by `structuredClone()`, and what error does it throw?",
    answer: "`structuredClone()` throws a `DataCloneError` `DOMException` if the input contains **functions**, **DOM nodes**, **Symbols** (except inside non-cloned paths? actually Symbol property values/keys are ignored or Symbol primitives throw), **Property Descriptors** (getters/setters become plain or skipped), or **prototype chains** (custom class instances lose their prototype and become plain objects).",
    code: `class User { greet() {} }
const copy = structuredClone(new User());
console.log(copy instanceof User); // false (prototype stripped!)
// structuredClone({ fn: () => {} }); // DataCloneError`,
    language: "javascript",
    keyTakeaway: "`structuredClone()` handles circular refs, `Date`, `Map`, `Set`, and typed arrays, but strips prototypes and throws on functions/DOM nodes."
  },
  {
    id: "javascript-hard-044",
    number: 44,
    topic: "Functional Programming",
    question: "What is Currying vs Partial Application, and how do you implement a generic `curry(fn)` utility?",
    answer: "**Currying** transforms an `n`-ary function `f(a, b, c)` into nested unary/multi-arg calls `f(a)(b)(c)`. **Partial application** fixes some arguments upfront to return a smaller-arity function. A generic `curry(fn)` checks `args.length >= fn.length`; if enough args are collected, it invokes `fn`, otherwise it returns a closure collecting more.",
    code: `function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn.apply(this, args);
    return (...next) => curried.apply(this, [...args, ...next]);
  };
}
const sum3 = curry((a, b, c) => a + b + c);
console.log(sum3(1)(2, 3), sum3(1)(2)(3)); // 6 6`,
    language: "javascript",
    keyTakeaway: "`curry` accumulates arguments until `args.length >= fn.length`, enabling flexible function specialization."
  },
  {
    id: "javascript-hard-045",
    number: 45,
    topic: "Functional Programming",
    question: "Implement `pipe(...fns)` and `compose(...fns)`, including async function composition.",
    answer: "`pipe(f, g, h)` runs left-to-right (`h(g(f(x)))`) using `reduce`; `compose(f, g, h)` runs right-to-left (`f(g(h(x)))`) using `reduceRight`. For async pipelines, accumulate on `Promise.resolve(initial)` with `.then(fn)`.",
    code: `const pipe = (...fns) => (x) => fns.reduce((v, fn) => fn(v), x);
const pipeAsync = (...fns) => (x) => fns.reduce((p, fn) => p.then(fn), Promise.resolve(x));

const transform = pipe(s => s.trim(), s => s.toLowerCase(), s => s.split(" "));
console.log(transform("  Hello World  ")); // ["hello", "world"]`,
    language: "javascript",
    keyTakeaway: "`pipe` composes unary transformations left-to-right; chaining `.then` turns it into an async pipeline."
  },
  {
    id: "javascript-hard-046",
    number: 46,
    topic: "Functional Programming",
    question: "How do you build a robust `memoize(fn)` that avoids key-collision bugs with object arguments or multiple arguments?",
    answer: "Naive `JSON.stringify(args)` fails for functions, `NaN`, `undefined`, circular objects, or when two different object references serialize identically (`{}` vs `{}`). A trie-based cache using nested `Map` (for primitives) and `WeakMap` (for object arguments) gives exact reference equality without memory leaks!",
    code: `function memoizeOneArg(fn) {
  const objCache = new WeakMap();
  const primCache = new Map();
  return function(arg) {
    const cache = (typeof arg === "object" && arg !== null) ? objCache : primCache;
    if (cache.has(arg)) return cache.get(arg);
    const res = fn.call(this, arg);
    cache.set(arg, res);
    return res;
  };
}`,
    language: "javascript",
    keyTakeaway: "Use `WeakMap` for object keys and `Map` for primitive keys (or a `Map`/`WeakMap` trie) instead of `JSON.stringify`."
  },
  {
    id: "javascript-hard-047",
    number: 47,
    topic: "Functional Programming",
    question: "What is a Trampoline, and how does it prevent stack overflow in deeply recursive algorithms?",
    answer: "A trampoline converts tail-recursive functions into a `while` loop without blowing the Call Stack. Instead of directly recursing, the recursive step returns a thunk (`() => recurse(...)`). The trampoline loops, invoking returned thunks one at a time on a flat stack until a non-function final value is returned.",
    code: `function trampoline(fn) {
  return function(...args) {
    let result = fn(...args);
    while (typeof result === "function") result = result();
    return result;
  };
}
const sumUpTo = trampoline(function loop(n, acc = 0) {
  return n === 0 ? acc : () => loop(n - 1, acc + n);
});
console.log(sumUpTo(100000)); // 5000050000 (no stack overflow!)`,
    language: "javascript",
    keyTakeaway: "Trampolines execute thunk-returning tail recursion inside a constant-stack `while` loop."
  },
  {
    id: "javascript-hard-048",
    number: 48,
    topic: "Security & Defensive Engineering",
    question: "What is Prototype Pollution, how can a naive `deepMerge` trigger it, and how do you prevent it?",
    answer: "Prototype Pollution occurs when an attacker supplies JSON containing keys like `\"__proto__\"`, `\"constructor\"`, or `\"prototype\"` to a recursive merge/set utility, mutating `Object.prototype` across the entire application (bypassing auth checks or causing RCE/DoS). Prevent it by rejecting `__proto__`, `constructor`, and `prototype` keys, checking `Object.hasOwn()`, using `Map` or `Object.create(null)`, or freezing `Object.prototype`.",
    code: `function safeSet(obj, key, val) {
  if (key === "__proto__" || key === "constructor" || key === "prototype") {
    throw new Error("Blocked prototype pollution key");
  }
  obj[key] = val;
}`,
    language: "javascript",
    keyTakeaway: "Never recursively assign untrusted dynamic keys without blocking `__proto__`, `constructor`, and `prototype`."
  },
  {
    id: "javascript-hard-049",
    number: 49,
    topic: "Security & Defensive Engineering",
    question: "How do XSS vulnerabilities arise in client-side JavaScript sinks, and what are Trusted Types?",
    answer: "DOM-based XSS occurs when untrusted data reaches dangerous sinks like `element.innerHTML`, `document.write()`, `eval()`, `new Function()`, or `<a href=\"javascript:...\">`. Beyond using `textContent` and sanitizers like DOMPurify, **Trusted Types** (enforced via CSP `require-trusted-types-for 'script'`) make the browser reject raw strings in dangerous sinks unless wrapped by an audited policy.",
    code: `// Safe sink:
el.textContent = userInput;
// Safe URL check:
const url = new URL(userLink, location.origin);
if (!["http:", "https:"].includes(url.protocol)) throw new Error("Unsafe protocol");`,
    language: "javascript",
    keyTakeaway: "Use `textContent`, validate URL protocols against `http:`/`https:`, and enforce CSP + Trusted Types against DOM XSS."
  },
  {
    id: "javascript-hard-050",
    number: 50,
    topic: "Security & Defensive Engineering",
    question: "What is ReDoS (Regular Expression Denial of Service), and how do you avoid it?",
    answer: "Because JavaScript's RegExp engine uses backtracking NFA, nested quantifiers with overlapping matches (e.g., `/^(a+)+$/`) exhibit exponential `O(2^n)` backtracking on non-matching input, freezing the single-threaded event loop. Avoid ReDoS by eliminating nested ambiguous quantifiers, bounding input lengths, or validating with simple string methods.",
    code: `// Vulnerable to catastrophic backtracking on "aaaaaaaaaaaaaaaaaaaa!"
const evilRegex = /^([a-zA-Z0-9]+)+$/;
// Safe: remove redundant outer quantifier
const safeRegex = /^[a-zA-Z0-9]+$/;`,
    language: "javascript",
    keyTakeaway: "Never nest overlapping quantifiers like `(a+)+` in JS regexes; catastrophic backtracking blocks the single thread."
  },
  {
    id: "javascript-hard-051",
    number: 51,
    topic: "Event Loop & Concurrency",
    question: "What is the difference between `Promise.resolve().then(...)` and `queueMicrotask(...)`?",
    answer: "Both schedule a callback onto the Microtask Queue with identical FIFO priority relative to each other. `queueMicrotask(fn)` is slightly lighter because it does not allocate a `Promise` object, and importantly, an uncaught error thrown inside `queueMicrotask` surfaces directly as an unhandled global `error` event rather than being swallowed into a rejected Promise.",
    code: `queueMicrotask(() => {
  console.log("Runs in microtask queue without Promise overhead");
});`,
    language: "javascript",
    keyTakeaway: "`queueMicrotask()` avoids creating a throwaway Promise and lets uncaught errors surface immediately."
  },
  {
    id: "javascript-hard-052",
    number: 52,
    topic: "Event Loop & Concurrency",
    question: "Why does resolving a Promise with *another* Promise (`resolve(otherPromise)`) or returning a thenable take an extra microtask tick?",
    answer: "According to the ECMAScript specification, resolving a Promise with a thenable or another Promise schedules a `NewPromiseResolveThenableJob` microtask to unwrap/adopt the inner Promise's state before invoking downstream `.then()` handlers—producing a two-tick delay compared to resolving a plain value.",
    code: `Promise.resolve().then(() => {
  console.log(0);
  return Promise.resolve(4);
}).then(res => console.log(res));

Promise.resolve().then(() => console.log(1))
  .then(() => console.log(2))
  .then(() => console.log(3))
  .then(() => console.log(5));
// Output: 0, 1, 2, 3, 4, 5`,
    language: "javascript",
    keyTakeaway: "Returning a Promise inside `.then()` queues extra microtask unwrapping jobs, delaying downstream `.then()` execution."
  },
  {
    id: "javascript-hard-053",
    number: 53,
    topic: "V8 Internals & Performance",
    question: "What is the difference between Smi (Small Integer) and HeapNumber in V8?",
    answer: "V8 uses pointer tagging to store small signed integers (31-bit on 32-bit/pointer-compressed builds) directly inside the 32/64-bit value word as a **Smi** with zero heap allocation. Numbers outside the Smi range or floating-point values must be boxed on the heap as immutable **HeapNumber** objects (though TurboFan unboxes them in registers inside hot loops).",
    language: "javascript",
    keyTakeaway: "Small integers (Smis) require zero heap allocation in V8, making integer math significantly faster than boxed floats."
  },
  {
    id: "javascript-hard-054",
    number: 54,
    topic: "V8 Internals & Performance",
    question: "How does V8 represent strings efficiently under the hood (SeqString, ConsString, SlicedString)?",
    answer: "String concatenation (`a + b`) in V8 doesn't always copy bytes immediately—it often creates a `ConsString` (a tree node pointing to left and right strings) in `O(1)` time, flattening lazily only when characters are indexed or compared. `SlicedString` shares the backing buffer of a parent string when `.slice()` is called on long strings (note: retaining a tiny slice of a 10MB string can retain the 10MB parent buffer!).",
    language: "javascript",
    keyTakeaway: "Concatenation via `+` creates lazy `ConsString` trees, while slicing huge strings can retain the original backing buffer."
  },
  {
    id: "javascript-hard-055",
    number: 55,
    topic: "V8 Internals & Performance",
    question: "What is a Write Barrier in V8's Generational Garbage Collector?",
    answer: "When V8 performs a fast Young Generation (nursery) collection, it doesn't want to scan the entire huge Old Generation to see if an old object points to a young object. Whenever JS mutates a property (`oldObj.child = youngObj`), a tiny runtime **write barrier** checks if an Old->Young pointer was created and records it in a Remembered Set so the Scavenger only scans those recorded slots.",
    language: "javascript",
    keyTakeaway: "Write barriers track Old-to-Young object references so nursery GC stays fast without scanning the Old Generation."
  },
  {
    id: "javascript-hard-056",
    number: 56,
    topic: "Memory Leaks & Resource Management",
    question: "How can an unclosed `Map` cache leak memory, and how do you build an O(1) LRU Cache in JavaScript?",
    answer: "Because `Map` preserves **insertion order** in `O(1)` time, you can build an LRU (Least Recently Used) cache with bounded capacity: on `get(key)`, delete and re-insert `key` to move it to the newest end; on `set(key, val)` when exceeding `capacity`, delete `map.keys().next().value` (the oldest key).",
    code: `class LRUCache {
  #map = new Map();
  constructor(limit = 100) { this.limit = limit; }
  get(key) {
    if (!this.#map.has(key)) return undefined;
    const val = this.#map.get(key);
    this.#map.delete(key);
    this.#map.set(key, val);
    return val;
  }
  set(key, val) {
    if (this.#map.has(key)) this.#map.delete(key);
    else if (this.#map.size >= this.limit) this.#map.delete(this.#map.keys().next().value);
    this.#map.set(key, val);
  }
}`,
    language: "javascript",
    keyTakeaway: "`Map`'s guaranteed insertion order enables an `O(1)` bounded LRU cache without extra doubly-linked-list boilerplate."
  },
  {
    id: "javascript-hard-057",
    number: 57,
    topic: "Memory Leaks & Resource Management",
    question: "Why can `console.log(largeObj)` in a browser keep `largeObj` alive in memory even if no JS variable references it?",
    answer: "When DevTools is open, the browser's console retains strong references to logged object arguments so you can expand and inspect their properties interactively later. In production or memory-leak investigations, avoid logging huge objects or clear the console before taking heap snapshots.",
    language: "javascript",
    keyTakeaway: "DevTools console retains references to logged objects while open, which can distort memory leak profiling."
  },
  {
    id: "javascript-hard-058",
    number: 58,
    topic: "Proxy & Reflect",
    question: "How does `Reflect.construct(Target, args, NewTarget)` differ from `new Target(...args)`?",
    answer: "`Reflect.construct` allows invoking a constructor with an arbitrary argument array *and* specifying a custom `NewTarget` constructor whose `.prototype` the created instance will inherit from—essential for subclassing built-in constructors like `Error` or `Array` in ES5-style wrappers.",
    code: `class CustomError extends Error {}
const instance = Reflect.construct(Error, ["boom"], CustomError);
console.log(instance instanceof CustomError); // true`,
    language: "javascript",
    keyTakeaway: "`Reflect.construct` decouples the executing constructor from the prototype assigned via `new.target`."
  },
  {
    id: "javascript-hard-059",
    number: 59,
    topic: "Proxy & Reflect",
    question: "What happens inside a `Proxy` `set` trap if you forget to return `true` in strict mode?",
    answer: "The `set` trap must return a boolean indicating whether the assignment succeeded. If a `set` trap returns a falsy value (including `undefined` by omitting `return`), JavaScript throws a `TypeError: 'set' on proxy: trap returned falsish for property ...` in strict mode (and ES modules).",
    code: `const p = new Proxy({}, {
  set(target, prop, val, receiver) {
    return Reflect.set(target, prop, val, receiver); // Returns boolean!
  }
});`,
    language: "javascript",
    keyTakeaway: "`set` and `deleteProperty` Proxy traps must return `true` on success (forwarding via `Reflect` handles this cleanly)."
  },
  {
    id: "javascript-hard-060",
    number: 60,
    topic: "Proxy & Reflect",
    question: "How does `Proxy` allow intercepting `new` (constructor calls) and function calls (`apply`)?",
    answer: "When wrapping a function or class in a `Proxy`, the `apply(target, thisArg, args)` trap intercepts normal calls (`fn()`), while the `construct(target, args, newTarget)` trap intercepts `new Fn()`. Note that `target` must itself be callable/constructible for those traps to fire.",
    code: `function User(name) { this.name = name; }
const SingletonUser = new Proxy(User, {
  instance: null,
  construct(target, args, newTarget) {
    if (!this.instance) this.instance = Reflect.construct(target, args, newTarget);
    return this.instance;
  }
});`,
    language: "javascript",
    keyTakeaway: "`apply` and `construct` traps enable transparent AOP patterns like call logging, memoization, and singletons."
  },
  {
    id: "javascript-hard-061",
    number: 61,
    topic: "Generators & Iterators",
    question: "What happens when `for...of` exits early via `break` or `throw` on a Generator?",
    answer: "When `for...of` exits early (`break`, `return`, or an uncaught exception), JavaScript automatically invokes the iterator's `.return()` method if it exists. Inside a generator, this triggers any `finally { ... }` block around the active `yield`, ensuring cleanup runs even on early exit!",
    code: `function* stream() {
  try {
    yield 1;
    yield 2;
  } finally {
    console.log("Generator cleaned up!");
  }
}
for (const v of stream()) {
  break; // Automatically runs the finally block!
}`,
    language: "javascript",
    keyTakeaway: "Wrap generator resources in `try...finally` because `break` in `for...of` triggers `.return()` cleanup."
  },
  {
    id: "javascript-hard-062",
    number: 62,
    topic: "Generators & Iterators",
    question: "Can a single object implement BOTH `[Symbol.iterator]` and `[Symbol.asyncIterator]`, and how does `for await...of` treat sync iterables?",
    answer: "Yes, an object can define both protocols, and `for await...of` prioritizes `[Symbol.asyncIterator]`, falling back to `[Symbol.iterator]` if absent (automatically awaiting each yielded Promise). Note that `for await...of` on a sync array of Promises awaits each item sequentially.",
    code: `const promises = [Promise.resolve(1), Promise.resolve(2)];
for await (const val of promises) {
  console.log(val); // 1, then 2
}`,
    language: "javascript",
    keyTakeaway: "`for await...of` works on async iterables and seamlessly falls back to synchronous iterables (awaiting yielded Promises)."
  },
  {
    id: "javascript-hard-063",
    number: 63,
    topic: "Symbols & Metaprogramming",
    question: "Are Symbol-keyed properties hidden from `Object.keys()`, `for...in`, and `JSON.stringify()`, and how can you inspect them?",
    answer: "Yes. Symbol keys are skipped by `Object.keys()`, `Object.getOwnPropertyNames()`, `for...in`, and `JSON.stringify()`. However, they are NOT truly private: `Object.getOwnPropertySymbols(obj)` and `Reflect.ownKeys(obj)` reveal them, and `{ ...obj }` / `Object.assign()` copies enumerable own Symbols.",
    code: `const tag = Symbol("tag");
const obj = { a: 1, [tag]: "internal" };
console.log(Object.keys(obj)); // ["a"]
console.log(Object.getOwnPropertySymbols(obj)); // [Symbol(tag)]`,
    language: "javascript",
    keyTakeaway: "Symbols avoid key-name collisions and stay out of JSON/keys enumeration, but use `#private` fields for true secrecy."
  },
  {
    id: "javascript-hard-064",
    number: 64,
    topic: "Symbols & Metaprogramming",
    question: "What is `Symbol.species` and why does extending `Array` use it?",
    answer: "When you subclass `Array` (`class MyArray extends Array {}`) and call `.map()` or `.filter()`, `Array.prototype.map` checks `this.constructor[Symbol.species]` to decide what constructor to instantiate for the returned array. Overriding `static get [Symbol.species]() { return Array; }` makes `.map()` return a plain `Array` instead of `MyArray`.",
    code: `class PowerArray extends Array {
  static get [Symbol.species]() { return Array; }
}
const mapped = new PowerArray(1, 2).map(x => x * 2);
console.log(mapped instanceof PowerArray); // false
console.log(mapped instanceof Array);      // true`,
    language: "javascript",
    keyTakeaway: "`Symbol.species` lets subclasses control which constructor derived methods like `.map()` instantiate."
  },
  {
    id: "javascript-hard-065",
    number: 65,
    topic: "Symbols & Metaprogramming",
    question: "What does `Symbol.isConcatSpreadable` control?",
    answer: "`Symbol.isConcatSpreadable` is a boolean property configuring whether `Array.prototype.concat()` flattens an object/array's elements (`true`) or appends it as a single nested item (`false`).",
    code: `const noSpread = [3, 4];
noSpread[Symbol.isConcatSpreadable] = false;
console.log([1, 2].concat(noSpread)); // [1, 2, [3, 4]]`,
    language: "javascript",
    keyTakeaway: "Set `[Symbol.isConcatSpreadable] = false` on an array or `true` on an array-like object to customize `.concat()`."
  },
  {
    id: "javascript-hard-066",
    number: 66,
    topic: "Web Workers & Concurrency",
    question: "Why does `Atomics.wait()` throw a `TypeError` on the browser's main thread, and what is `Atomics.waitAsync()`?",
    answer: "`Atomics.wait()` blocks the calling thread synchronously until notified via `Atomics.notify()`. Blocking the browser's main UI thread would freeze the entire page, so browsers forbid `Atomics.wait()` on the main thread (allowing it only in Web Workers). `Atomics.waitAsync()` returns a `{ async, value }` object with a Promise so even the main thread can await shared memory notifications non-blockingly.",
    code: `// Safe in Worker: Atomics.wait(int32View, 0, 0);
// Safe on Main Thread:
const res = Atomics.waitAsync(int32View, 0, 0);
if (res.async) res.value.then(status => console.log("Notified:", status));`,
    language: "javascript",
    keyTakeaway: "Never call blocking `Atomics.wait()` on the main thread; use `Atomics.waitAsync()` or confine blocking waits to Workers."
  },
  {
    id: "javascript-hard-067",
    number: 67,
    topic: "Web Workers & Concurrency",
    question: "What is `BroadcastChannel` and how does it enable cross-tab/worker messaging?",
    answer: "`new BroadcastChannel('channel-name')` lets any tabs, iframes, or Web Workers sharing the same origin subscribe to a named pub/sub bus and exchange structured-cloned messages via `.postMessage()` without managing `MessagePort` handshakes or `SharedWorker` boilerplate.",
    code: `const authChannel = new BroadcastChannel("auth");
authChannel.postMessage({ type: "LOGOUT" });
authChannel.onmessage = (e) => {
  if (e.data.type === "LOGOUT") window.location.reload();
};`,
    language: "javascript",
    keyTakeaway: "`BroadcastChannel` broadcasts same-origin state changes (like logout or theme updates) across all open tabs and workers."
  },
  {
    id: "javascript-hard-068",
    number: 68,
    topic: "AbortController, Streams & Modern APIs",
    question: "How do you make a custom Promise-returning function cleanly cancellable via `AbortSignal` without leaking listeners?",
    answer: "Check `signal?.throwIfAborted()` at entry. Attach an `'abort'` listener using `{ once: true }` to reject immediately when aborted, and ALWAYS pass `{ once: true }` or remove the `'abort'` listener when the operation completes normally so a long-lived `AbortSignal` doesn't leak references to settled Promises.",
    code: `function delayAbortable(ms, { signal } = {}) {
  signal?.throwIfAborted();
  return new Promise((resolve, reject) => {
    const onAbort = () => { clearTimeout(id); reject(signal.reason); };
    const id = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}`,
    language: "javascript",
    keyTakeaway: "Always remove the `'abort'` listener when an async task finishes to prevent retaining resolved Promises on reusable signals."
  },
  {
    id: "javascript-hard-069",
    number: 69,
    topic: "AbortController, Streams & Modern APIs",
    question: "How do you wrap a push-based callback/event stream into a pull-based `ReadableStream`?",
    answer: "Pass `{ start(controller) { ... }, cancel(reason) { ... } }` to `new ReadableStream(...)`. Inside `start`, subscribe to the source and call `controller.enqueue(chunk)` for data, `controller.close()` on end, or `controller.error(err)` on failure; tear down the subscription inside `cancel()` when the consumer aborts.",
    code: `function fromEventSource(url) {
  let source;
  return new ReadableStream({
    start(controller) {
      source = new EventSource(url);
      source.onmessage = (e) => controller.enqueue(e.data);
      source.onerror = (e) => controller.error(e);
    },
    cancel() { source.close(); }
  });
}`,
    language: "javascript",
    keyTakeaway: "Implement `cancel()` in `new ReadableStream()` to clean up upstream subscriptions when consumers stop reading."
  },
  {
    id: "javascript-hard-070",
    number: 70,
    topic: "AbortController, Streams & Modern APIs",
    question: "How do `TextEncoder` / `TextDecoder` and `Uint8Array` work for binary string manipulation in modern JS?",
    answer: "Unlike legacy `atob`/`btoa` (which fail on non-Latin1 Unicode characters), `new TextEncoder().encode(str)` converts any UTF-8 string into a `Uint8Array` of bytes, and `new TextDecoder().decode(uint8Array)` decodes bytes back to UTF-16 JS strings (supporting streaming `{ stream: true }` for split multi-byte characters across chunks).",
    code: `const bytes = new TextEncoder().encode("Café 🚀");
const text = new TextDecoder().decode(bytes);
console.log(bytes.byteLength, text); // 10 "Café 🚀"`,
    language: "javascript",
    keyTakeaway: "Use `TextEncoder`/`TextDecoder` (and `TextDecoderStream`) for Unicode-safe UTF-8 binary conversions."
  },
  {
    id: "javascript-hard-071",
    number: 71,
    topic: "Functional Programming",
    question: "What are Transducers, and why can they outperform chained `.map().filter()` on huge arrays?",
    answer: "Chaining `arr.filter(p).map(f)` allocates an intermediate array at every step and traverses the data multiple times. A **transducer** is a composable reducer transformer `(nextReducer) => (acc, val) => ...` that fuses `filter`, `map`, and `take` into a **single pass** with zero intermediate arrays.",
    code: `const mapT = fn => next => (acc, x) => next(acc, fn(x));
const filterT = pred => next => (acc, x) => pred(x) ? next(acc, x) : acc;

const xf = (next) => filterT(x => x % 2 === 0)(mapT(x => x * 10)(next));
const result = [1, 2, 3, 4].reduce(xf((acc, v) => (acc.push(v), acc)), []);
console.log(result); // [20, 40]`,
    language: "javascript",
    keyTakeaway: "Transducers fuse multiple transformations into one single-pass reduction without intermediate array allocations."
  },
  {
    id: "javascript-hard-072",
    number: 72,
    topic: "Functional Programming",
    question: "What is Structural Sharing in immutable state updates, and why is it faster than deep cloning?",
    answer: "Deep cloning an entire 10,000-item state tree on every minor update is `O(N)`. **Structural sharing** (used by spread updates `{ ...state, user: { ...state.user, name } }`, Immer, and Redux) creates shallow copies only along the path from the modified node up to the root, while reusing identical unchanged subtrees by reference (`O(depth)` memory and fast `===` equality checks).",
    code: `const nextState = {
  ...state,
  settings: { ...state.settings, theme: "dark" }
};
// state.users === nextState.users is still true!`,
    language: "javascript",
    keyTakeaway: "Structural sharing gives immutability and `O(1)` reference equality checks on unchanged branches without full deep copies."
  },
  {
    id: "javascript-hard-073",
    number: 73,
    topic: "Functional Programming",
    question: "How does Immer-style `produce(baseState, draft => ...)` work using `Proxy`?",
    answer: "Immer wraps `baseState` in a lazy copy-on-write `Proxy` (`draft`). Reads look through to `baseState`. When `draft` mutates a nested property, the Proxy `set` trap shallow-clones only that object and marks its ancestor path dirty. At the end, untouched branches stay shared with `baseState` and mutated branches are finalized (and optionally frozen).",
    language: "javascript",
    keyTakeaway: "Copy-on-write Proxies let developers write ergonomic imperative mutations that output structurally shared immutable state."
  },
  {
    id: "javascript-hard-074",
    number: 74,
    topic: "Security & Defensive Engineering",
    question: "Why is `Math.random()` unsafe for security tokens or UUIDs, and what should you use instead?",
    answer: "`Math.random()` is a non-cryptographic PRNG (e.g., xorshift128+ in V8) whose internal state can be recovered after observing a few outputs, making tokens predictable. Use the Web Crypto API: `crypto.randomUUID()` for v4 UUIDs or `crypto.getRandomValues(new Uint8Array(32))` for cryptographic tokens.",
    code: `const sessionToken = crypto.randomUUID();
const randomBytes = crypto.getRandomValues(new Uint8Array(16));`,
    language: "javascript",
    keyTakeaway: "Always use `crypto.randomUUID()` or `crypto.getRandomValues()`—never `Math.random()`—for IDs, tokens, or salts."
  },
  {
    id: "javascript-hard-075",
    number: 75,
    topic: "Security & Defensive Engineering",
    question: "Why is `Object.freeze(Object.prototype)` or `null`-prototype objects used in security-hardened JS libraries?",
    answer: "If an attacker manages to pollute `Object.prototype.isAdmin = true` via an unpatched dependency, every plain `{}` inherits `isAdmin === true`. Freezing `Object.prototype` blocks adding/modifying properties on it, while `Object.create(null)` or `Map` prevents lookups from ever reaching `Object.prototype`.",
    language: "javascript",
    keyTakeaway: "Use `Map` or `Object.create(null)` for dynamic lookup dictionaries to insulate code from `Object.prototype` pollution."
  },
  {
    id: "javascript-hard-076",
    number: 76,
    topic: "Security & Defensive Engineering",
    question: "What are the security risks of `postMessage` (`window.postMessage`) across windows/iframes, and how do you secure it?",
    answer: "Calling `targetWindow.postMessage(secret, '*')` broadcasts data to any origin if the iframe navigated away. Conversely, a `window.addEventListener('message', handler)` listener that forgets to validate `event.origin` lets any malicious popup/iframe send forged commands. Always specify an exact `targetOrigin` when sending AND strictly verify `event.origin` against an allowlist on receipt.",
    code: `window.addEventListener("message", (event) => {
  if (event.origin !== "https://trusted.example.com") return;
  handleMessage(event.data);
});`,
    language: "javascript",
    keyTakeaway: "Always specify a strict `targetOrigin` in `postMessage` and verify `event.origin` inside `message` listeners."
  },
  {
    id: "javascript-hard-077",
    number: 77,
    topic: "Event Loop & Concurrency",
    question: "How can you run `fetch` analytics reliably when a user closes or navigates away from a page?",
    answer: "Regular `fetch()` requests initiated inside `unload`/`pagehide` are often cancelled by the browser as the document tears down. Use `navigator.sendBeacon(url, data)` or `fetch(url, { method: 'POST', body, keepalive: true })` triggered on `visibilitychange` (when `document.visibilityState === 'hidden'`) or `pagehide`.",
    code: `document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    navigator.sendBeacon("/analytics", JSON.stringify({ event: "exit" }));
  }
});`,
    language: "javascript",
    keyTakeaway: "Use `navigator.sendBeacon()` or `fetch(..., { keepalive: true })` on `visibilitychange` instead of `unload`."
  },
  {
    id: "javascript-hard-078",
    number: 78,
    topic: "Event Loop & Concurrency",
    question: "What is `scheduler.postTask()` and `scheduler.yield()` in the Prioritized Task Scheduling API?",
    answer: "`scheduler.postTask(cb, { priority })` schedules tasks with explicit priorities (`'user-blocking'`, `'user-visible'`, `'background'`) and supports `TaskController` for aborting or reprioritizing queued tasks. `await scheduler.yield()` yields control back to the browser so urgent input/paint runs, then resumes *before* unrelated background tasks.",
    code: `async function processItems(items) {
  for (const item of items) {
    work(item);
    if (navigator.scheduling?.isInputPending?.()) {
      await scheduler.yield();
    }
  }
}`,
    language: "javascript",
    keyTakeaway: "`scheduler.yield()` cooperatively yields for input/paint while retaining continuation priority over generic timers."
  },
  {
    id: "javascript-hard-079",
    number: 79,
    topic: "V8 Internals & Performance",
    question: "Why can `try...catch` or `arguments` leaking hurt optimization in older JS engines, and what matters in modern V8?",
    answer: "In legacy V8 (Crankshaft), `try/catch` inside a function disabled JIT optimization completely and leaking `arguments` prevented argument elimination. Modern V8 (Ignition + TurboFan) CAN optimize `try/catch`, though `arguments` aliasing in sloppy mode still disables some optimizations—use `...rest` parameters instead. Keep hot functions small, monomorphic, and free of `eval`/`with`.",
    language: "javascript",
    keyTakeaway: "Modern TurboFan optimizes `try/catch` cleanly; focus instead on monomorphic shapes, dense arrays, and `...rest` over `arguments`."
  },
  {
    id: "javascript-hard-080",
    number: 80,
    topic: "V8 Internals & Performance",
    question: "How do `ArrayBuffer` and Typed Arrays (`Uint8Array`, `Float64Array`, `DataView`) work in memory?",
    answer: "`ArrayBuffer` is a fixed-length contiguous raw binary buffer on the heap (unlike regular JS arrays, which can be sparse or boxed). You cannot index `ArrayBuffer` directly; you attach a **Typed Array** view (`Int32Array`, `Float32Array`) for uniform elements or a `DataView` for mixed-endianness, heterogeneous binary protocols.",
    code: `const buf = new ArrayBuffer(8);
const view = new DataView(buf);
view.setInt32(0, 42, true); // little-endian
view.setFloat32(4, 3.14, true);
console.log(view.getInt32(0, true)); // 42`,
    language: "javascript",
    keyTakeaway: "Typed Arrays provide unboxed contiguous memory for WebGL/audio/binary data; `DataView` handles mixed types and endianness."
  },
  {
    id: "javascript-hard-081",
    number: 81,
    topic: "Generators & Iterators",
    question: "How do you build a custom async task scheduler or coroutine runner using Generators (the historical foundation of `async/await`)?",
    answer: "Before `async/await` existed, libraries like `co` drove `function*` generators yielding Promises: a runner calls `it.next(val)`, checks `if (done) return value`, awaits the yielded `value` via `Promise.resolve(value).then(...)`, and feeds the resolved result back into `it.next(resolved)` (or `it.throw(err)` on rejection).",
    code: `function runGenerator(genFn) {
  const it = genFn();
  function step(nextFn, arg) {
    let res;
    try { res = nextFn.call(it, arg); } catch (e) { return Promise.reject(e); }
    if (res.done) return Promise.resolve(res.value);
    return Promise.resolve(res.value).then(v => step(it.next, v), e => step(it.throw, e));
  }
  return step(it.next);
}`,
    language: "javascript",
    keyTakeaway: "`async/await` is essentially built-in syntactic sugar around Generators yielding Promises driven by a microtask runner."
  },
  {
    id: "javascript-hard-082",
    number: 82,
    topic: "Proxy & Reflect",
    question: "What happens with `this` binding when a regular method on a proxied object accesses `#private` fields or internal slots like `Map.prototype.get`?",
    answer: "Calling `proxy.get('k')` on a `new Proxy(new Map(), {})` invokes `Map.prototype.get` with `this === proxy`—not the underlying `Map` instance—throwing `TypeError: Method Map.prototype.get called on incompatible receiver [object Object]`. Fix it in the `get` trap by binding returned functions to `target`: `typeof val === 'function' ? val.bind(target) : val`.",
    code: `const mapProxy = new Proxy(new Map(), {
  get(target, prop, receiver) {
    const val = Reflect.get(target, prop, receiver);
    return typeof val === "function" ? val.bind(target) : val;
  }
});
mapProxy.set("a", 1);
console.log(mapProxy.get("a")); // 1`,
    language: "javascript",
    keyTakeaway: "Bind methods to `target` inside a `Proxy` `get` trap when wrapping built-ins (`Map`, `Set`, `Date`) or classes with `#private` fields."
  },
  {
    id: "javascript-hard-083",
    number: 83,
    topic: "Symbols & Metaprogramming",
    question: "How does `Symbol.match` / `Symbol.replace` / `Symbol.split` allow custom pattern objects to work inside `String.prototype` methods?",
    answer: "When you call `str.replace(matcher, replacement)` or `str.split(matcher)`, `String.prototype` delegates to `matcher[Symbol.replace](str, replacement)` if defined—meaning non-RegExp objects can act as first-class string matchers.",
    code: `const wildcard = {
  [Symbol.replace](str, rep) {
    return str.split("*").join(rep);
  }
};
console.log("a*b*c".replace(wildcard, "-")); // "a-b-c"`,
    language: "javascript",
    keyTakeaway: "Well-known regex symbols let plain objects plug directly into `str.match()`, `str.replace()`, and `str.split()`."
  },
  {
    id: "javascript-hard-084",
    number: 84,
    topic: "Event Loop & Concurrency",
    question: "Explain how Promise microtask ordering works across multiple chained `.then()` blocks running concurrently.",
    answer: "A `.then()` callback is only queued into the Microtask Queue when the Promise it is attached to **settles**—not when `.then()` is initially called. Thus, two independent `Promise.resolve().then(...)` chains interleave one microtask step at a time in strict FIFO order as each step resolves the next Promise.",
    code: `Promise.resolve().then(() => console.log("A1")).then(() => console.log("A2"));
Promise.resolve().then(() => console.log("B1")).then(() => console.log("B2"));
// Output: A1, B1, A2, B2`,
    language: "javascript",
    keyTakeaway: "Independent Promise chains interleave microtask-by-microtask in FIFO order as each link settles."
  },
  {
    id: "javascript-hard-085",
    number: 85,
    topic: "Event Loop & Concurrency",
    question: "What happens if `async` function A calls `await B()` where `B()` has no `await` (or `await`s a resolved Promise) alongside another `.then()`?",
    answer: "In modern V8/ECMAScript (after the `await` optimization in ES2018+), `await promise` skips wrapping an extra Promise layer when `promise` is already a native Promise, taking only **1 microtask tick** before resuming—matching a single `.then()` callback.",
    code: `async function f1() {
  console.log("1");
  await f2();
  console.log("3");
}
async function f2() { console.log("2"); }
f1();
Promise.resolve().then(() => console.log("4"));
// Output: 1, 2, 3, 4`,
    language: "javascript",
    keyTakeaway: "`await` on a native Promise takes 1 microtask tick in modern ES engines, queuing its continuation FIFO with `.then()`."
  },
  {
    id: "javascript-hard-086",
    number: 86,
    topic: "Functional Programming",
    question: "How do you implement `deepFreeze(obj)` cleanly while guarding against circular references?",
    answer: "Freeze `obj` with `Object.freeze(obj)` first (or track visited objects in a `WeakSet`) before recursing over `Reflect.ownKeys(obj)` so circular object graphs don't trigger infinite recursion.",
    code: `function deepFreeze(obj, seen = new WeakSet()) {
  if (obj === null || (typeof obj !== "object" && typeof obj !== "function")) return obj;
  if (seen.has(obj)) return obj;
  seen.add(obj);
  for (const key of Reflect.ownKeys(obj)) {
    deepFreeze(obj[key], seen);
  }
  return Object.freeze(obj);
}`,
    language: "javascript",
    keyTakeaway: "Track visited objects in a `WeakSet` when writing recursive graph utilities like `deepFreeze` or `deepClone`."
  },
  {
    id: "javascript-hard-087",
    number: 87,
    topic: "Security & Defensive Engineering",
    question: "Why is `eval()` / `new Function()` dangerous even when parsing trusted-looking config strings, and what is the difference in scope between direct `eval` and indirect `eval`?",
    answer: "Both execute arbitrary strings as JavaScript, creating severe XSS/injection risks and blocking CSP (`unsafe-eval`). Direct `eval(code)` executes inside the **current local lexical scope** (able to read/mutate local variables and preventing V8 optimization), whereas indirect `(0, eval)(code)` (or `new Function`) executes in the **global scope**.",
    code: `const secret = "local";
function test() {
  const secret = "inner";
  console.log((0, eval)("typeof secret")); // "undefined" (global scope!)
}
test();`,
    language: "javascript",
    keyTakeaway: "Direct `eval` accesses local scope; indirect `(0, eval)` runs in global scope—avoid both in production."
  },
  {
    id: "javascript-hard-088",
    number: 88,
    topic: "AbortController, Streams & Modern APIs",
    question: "How do you implement a cancellable `fetchWithRetry` that aborts immediately if the caller's `AbortSignal` fires during a backoff delay?",
    answer: "Pass the `signal` both to every `fetch(url, { signal })` attempt AND to the abortable `delay(ms, { signal })` helper between retries; also check `signal?.aborted` before starting each loop iteration so cancelled operations never sleep or retry needlessly.",
    code: `async function fetchWithRetry(url, { retries = 3, signal } = {}) {
  for (let i = 0; i <= retries; i++) {
    signal?.throwIfAborted();
    try {
      const res = await fetch(url, { signal });
      if (res.ok) return res;
      if (res.status < 500) throw new Error(\`HTTP \${res.status}\`);
    } catch (err) {
      if (err.name === "AbortError" || i === retries) throw err;
    }
    await new Promise((res, rej) => {
      const id = setTimeout(res, 200 * 2 ** i);
      signal?.addEventListener("abort", () => { clearTimeout(id); rej(signal.reason); }, { once: true });
    });
  }
}`,
    language: "javascript",
    keyTakeaway: "Do not retry `AbortError` or 4xx client errors, and wake up backoff timers immediately when `signal` aborts."
  },
  {
    id: "javascript-hard-089",
    number: 89,
    topic: "V8 Internals & Performance",
    question: "Why can large `switch` statements or `Map` lookups outperform dynamic object property lookups when keys aren't known ahead of time?",
    answer: "Using a plain `{}` as a dynamic dictionary that receives thousands of arbitrary keys transitions the object into V8 dictionary mode and can collide with `Object.prototype` keys. `Map` uses a purpose-built deterministic hash table with `O(1)` amortized insert/delete without mutating Hidden Classes.",
    language: "javascript",
    keyTakeaway: "Use `Map` for high-churn dynamic key-value tables and plain objects/classes for fixed-shape records."
  },
  {
    id: "javascript-hard-090",
    number: 90,
    topic: "Memory Leaks & Resource Management",
    question: "How do `PerformanceObserver` and `performance.mark()` / `performance.measure()` help diagnose runtime bottlenecks?",
    answer: "The User Timing API (`performance.mark`, `performance.measure`) records high-resolution sub-millisecond timestamps in the browser Performance timeline without altering GC behavior like `console.log`. `PerformanceObserver` passively subscribes to `'longtask'`, `'measure'`, or Web Vitals entries (`'largest-contentful-paint'`, `'event'`) in production.",
    code: `performance.mark("parse-start");
// heavy parse work
performance.mark("parse-end");
const measure = performance.measure("parse", "parse-start", "parse-end");
console.log(measure.duration);`,
    language: "javascript",
    keyTakeaway: "Use the User Timing API and `PerformanceObserver` for accurate, low-overhead production telemetry."
  },
  {
    id: "javascript-hard-091",
    number: 91,
    topic: "Functional Programming",
    question: "Implement an async `mapLimit` or `PromisePool` using async iterators or queue workers, and explain how it avoids head-of-line blocking.",
    answer: "Unlike chunking into sequential batches (`Promise.all(batch1)` then `Promise.all(batch2)`), which suffers head-of-line blocking if one item in `batch1` is slow, a worker-pool pattern starts a new task the instant any active slot finishes—keeping concurrency saturated at `limit`.",
    code: `async function promisePool(tasks, concurrency) {
  const results = [];
  const iterator = tasks.entries();
  const workers = Array.from({ length: Math.min(concurrency, tasks.length) }, async () => {
    for (const [idx, task] of iterator) {
      results[idx] = await task();
    }
  });
  await Promise.all(workers);
  return results;
}`,
    language: "javascript",
    keyTakeaway: "Sharing `tasks.entries()` iterator across `concurrency` async workers eliminates batch head-of-line blocking in 8 lines."
  },
  {
    id: "javascript-hard-092",
    number: 92,
    topic: "Generators & Iterators",
    question: "What is the difference between a pull-based Iterator and a push-based Observable/EventTarget?",
    answer: "In a **pull-based** Iterator/AsyncIterator, the **consumer** decides when to ask for the next value by calling `.next()`. In a **push-based** model (DOM events, WebSockets, RxJS Observables), the **producer** pushes values whenever they occur regardless of whether the consumer is ready (requiring buffering or dropping if overloaded).",
    language: "javascript",
    keyTakeaway: "Iterators are consumer-driven (pull, natural backpressure); Observables/Events are producer-driven (push)."
  },
  {
    id: "javascript-hard-093",
    number: 93,
    topic: "Proxy & Reflect",
    question: "How does `Proxy` interact with `Object.keys()` and `for...in` via the `ownKeys` and `getOwnPropertyDescriptor` traps?",
    answer: "When `Object.keys(proxy)` runs, JavaScript calls the `ownKeys` trap AND then checks `getOwnPropertyDescriptor` (or `[[GetOwnProperty]]`) on each returned key to verify it is `enumerable: true`. If a key returned by `ownKeys` doesn't exist on `target` (virtual property), `getOwnPropertyDescriptor` must also be trapped to report `{ enumerable: true, configurable: true }`.",
    code: `const hiddenPrefixProxy = new Proxy({ _secret: 1, visible: 2 }, {
  ownKeys(target) {
    return Reflect.ownKeys(target).filter(k => !String(k).startsWith("_"));
  }
});
console.log(Object.keys(hiddenPrefixProxy)); // ["visible"]`,
    language: "javascript",
    keyTakeaway: "Filtering keys in `ownKeys` hides them from `Object.keys()`, `Object.entries()`, `{ ...proxy }`, and `for...in`."
  },
  {
    id: "javascript-hard-094",
    number: 94,
    topic: "Web Workers & Concurrency",
    question: "How can you turn a `Worker`'s `postMessage`/`onmessage` callback model into a clean Promise-based RPC interface?",
    answer: "Assign each outgoing request a unique `id` (`crypto.randomUUID()`), store `{ resolve, reject }` in a `pending = new Map()`, and post `{ id, payload }`. When the worker responds with `{ id, result, error }`, look up and settle the matching Promise from `pending` (and remove it to avoid leaks).",
    code: `class WorkerRPC {
  #pending = new Map();
  constructor(worker) {
    this.worker = worker;
    worker.onmessage = ({ data: { id, result, error } }) => {
      const entry = this.#pending.get(id);
      if (!entry) return;
      this.#pending.delete(id);
      error ? entry.reject(new Error(error)) : entry.resolve(result);
    };
  }
  call(payload) {
    const id = crypto.randomUUID();
    return new Promise((resolve, reject) => {
      this.#pending.set(id, { resolve, reject });
      this.worker.postMessage({ id, payload });
    });
  }
}`,
    language: "javascript",
    keyTakeaway: "Correlation IDs + a pending `Map` turn asynchronous `postMessage` channels into ergonomic `async/await` RPC."
  },
  {
    id: "javascript-hard-095",
    number: 95,
    topic: "Security & Defensive Engineering",
    question: "What is `Object.freeze` / SES (Hardened JavaScript) realm tampering, and why shouldn't application code modify built-in prototypes?",
    answer: "Modifying built-in prototypes (`Array.prototype.myHelper = ...`) creates global namespace collisions across libraries, alters `for...in` if enumerable, degrades V8 prototype-chain validity checks, and breaks assumptions of third-party scripts (and future ECMAScript additions like `Array.prototype.flatten` -> `.flat`).",
    language: "javascript",
    keyTakeaway: "Never monkey-patch built-in prototypes (`Array.prototype`, `Object.prototype`); write standalone helper functions instead."
  },
  {
    id: "javascript-hard-096",
    number: 96,
    topic: "AbortController, Streams & Modern APIs",
    question: "How does `CompressionStream` / `DecompressionStream` work natively in browsers and Node.js?",
    answer: "The Compression Streams API provides built-in `gzip` and `deflate` streaming compression (`TransformStream`) without third-party libraries like `pako`. You pipe a `ReadableStream` or `Blob.stream()` through `new CompressionStream('gzip')` or `new DecompressionStream('gzip')`.",
    code: `const compressedStream = new Blob(["Hello repeated text..."])
  .stream()
  .pipeThrough(new CompressionStream("gzip"));`,
    language: "javascript",
    keyTakeaway: "Pipe streams through native `CompressionStream`/`DecompressionStream` for zero-dependency gzip compression."
  },
  {
    id: "javascript-hard-097",
    number: 97,
    topic: "Functional Programming",
    question: "What is a Monadic / Maybe / Result pattern in JavaScript, and when does it beat `try/catch`?",
    answer: "A `Result` type (`{ ok: true, value } | { ok: false, error }`) makes failure states explicit in return values rather than hidden control-flow jumps (`throw`). It prevents uncaught exceptions, composes cleanly across async pipelines, and documents error paths directly in function contracts.",
    code: `const ok = (value) => ({ ok: true, value });
const err = (error) => ({ ok: false, error });

function parsePort(raw) {
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 && n <= 65535 ? ok(n) : err("Invalid port");
}`,
    language: "javascript",
    keyTakeaway: "Returning `{ ok, value | error }` Result objects makes expected failures explicit and composable."
  },
  {
    id: "javascript-hard-098",
    number: 98,
    topic: "Event Loop & Concurrency",
    question: "What is a race condition in async UI code (e.g., search-as-you-type), and how do you solve it?",
    answer: "If request 1 (`q='re'`) takes 500ms and request 2 (`q='react'`) takes 100ms, request 1 resolves *after* request 2 and overwrites newer UI state with stale results. Fix this by (1) aborting the previous `AbortController` before issuing a new request, and/or (2) tracking a monotonic `requestId` and ignoring responses where `id !== latestId`.",
    code: `let activeController = null;
async function onSearch(query) {
  activeController?.abort();
  activeController = new AbortController();
  try {
    const res = await fetch(\`/search?q=\${encodeURIComponent(query)}\`, { signal: activeController.signal });
    renderResults(await res.json());
  } catch (e) {
    if (e.name !== "AbortError") throw e;
  }
}`,
    language: "javascript",
    keyTakeaway: "Always cancel stale in-flight requests with `AbortController` or check a monotonic request ID before committing UI state."
  },
  {
    id: "javascript-hard-099",
    number: 99,
    topic: "V8 Internals & Performance",
    question: "How does `Object.fromEntries` vs `new Map` vs `Set` lookup scale for large datasets (`O(n)` vs `O(1)`)?",
    answer: "Checking `arr.includes(x)` inside a loop over `n` items is `O(n^2)`. Pre-indexing lookup values into a `Set` or `Map` turns each membership check into amortized `O(1)`, reducing `O(n^2)` algorithms (like array intersection, deduplication, or tree building from flat records) down to `O(n)`.",
    code: `// O(n + m) instead of O(n * m)
const allowedSet = new Set(allowedIds);
const filtered = users.filter(u => allowedSet.has(u.id));`,
    language: "javascript",
    keyTakeaway: "Replace nested `.includes()`/`.find()` scans with a `Set` or `Map` index to drop complexity from `O(n^2)` to `O(n)`."
  },
  {
    id: "javascript-hard-100",
    number: 100,
    topic: "Symbols & Metaprogramming",
    question: "What is `Symbol.unscopables` and why does `Array.prototype[Symbol.unscopables]` exist?",
    answer: "When ES6 added new `Array.prototype` methods (`keys`, `values`, `entries`, `includes`, `find`), legacy sloppy-mode websites using `with (arr) { ... }` broke because `values` resolved to `Array.prototype.values` instead of a local `values` variable. `Array.prototype[Symbol.unscopables]` lists those property names as `true` so `with` ignores them.",
    language: "javascript",
    keyTakeaway: "`Symbol.unscopables` preserves backwards compatibility for legacy `with` statements when new methods are added to built-in prototypes."
  },
  {
    id: "javascript-hard-101",
    number: 101,
    topic: "Security & Defensive Engineering",
    question: "What is a Timing Attack in JavaScript string comparison, and how do you compare secrets safely in Node.js?",
    answer: "Standard `===` returns `false` on the very first mismatching character, leaking secret length or prefix bytes via measurable response-time differences. In Node.js, convert fixed-length hashes/HMACs to `Buffer` and use constant-time `crypto.timingSafeEqual(bufA, bufB)`.",
    code: `import { timingSafeEqual } from "node:crypto";
function safeCompare(a, b) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
}`,
    language: "javascript",
    keyTakeaway: "Use `crypto.timingSafeEqual()` on equal-length digests/tokens rather than `===` for secret verification."
  },
  {
    id: "javascript-hard-102",
    number: 102,
    topic: "Memory Leaks & Resource Management",
    question: "How does a `WeakMap` + `WeakRef` cache (smart memoization) allow caching large computed values without leaking memory?",
    answer: "Storing a `WeakRef(largeResult)` inside a `Map` (and registering a `FinalizationRegistry` callback to delete the `Map` entry key once `largeResult` is GC'd) ensures cached results stay reusable under memory abundance while automatically freeing entries under memory pressure—without leaking dead keys in the `Map`.",
    code: `function createWeakCache() {
  const cache = new Map();
  const registry = new FinalizationRegistry(key => cache.delete(key));
  return {
    get: (key) => cache.get(key)?.deref(),
    set: (key, value) => {
      cache.set(key, new WeakRef(value));
      registry.register(value, key);
    }
  };
}`,
    language: "javascript",
    keyTakeaway: "Pair `WeakRef` values with `FinalizationRegistry` cleanup to evict dead keys from a cache `Map`."
  },
  {
    id: "javascript-hard-103",
    number: 103,
    topic: "Event Loop & Concurrency",
    question: "What is the difference between `window.onerror` / `'error'` and `'unhandledrejection'`, and how do async errors behave across Web Workers?",
    answer: "`window.addEventListener('error', ...)` catches synchronous uncaught runtime exceptions and resource load errors (with `capture: true`). `'unhandledrejection'` catches Promises rejected without a `.catch()` handler. Uncaught errors inside a Web Worker fire `worker.onerror` in the parent thread rather than crashing the main UI.",
    language: "javascript",
    keyTakeaway: "Monitor both `'error'` and `'unhandledrejection'` globally (plus `worker.onerror`) for full observability."
  },
  {
    id: "javascript-hard-104",
    number: 104,
    topic: "Functional Programming",
    question: "How do you write an `async` middleware pipeline (like Koa's onion model) using closures and recursion?",
    answer: "Each middleware receives `(ctx, next)`. A `compose(middlewares)` helper returns a `dispatch(i)` function that calls `middlewares[i](ctx, () => dispatch(i + 1))`, returning `Promise.resolve(...)` so each middleware can `await next()` to run logic both before and after downstream middlewares.",
    code: `function composeMiddleware(middlewares) {
  return (ctx) => {
    function dispatch(i) {
      const fn = middlewares[i];
      if (!fn) return Promise.resolve();
      return Promise.resolve(fn(ctx, () => dispatch(i + 1)));
    }
    return dispatch(0);
  };
}`,
    language: "javascript",
    keyTakeaway: "Recursive `dispatch(i)` + `await next()` creates a bidirectional onion middleware pipeline in ~10 lines."
  },
  {
    id: "javascript-hard-105",
    number: 105,
    topic: "AbortController, Streams & Modern APIs",
    question: "How does `ReadableStream.from(asyncIterable)` (modern standard) bridge Async Generators and Web Streams?",
    answer: "`ReadableStream.from(asyncGenerator())` converts any synchronous or asynchronous iterable (like a paginated `async function*` generator) directly into a standard Web `ReadableStream`, enabling seamless piping into `TransformStream`s, `Response` bodies, or `WritableStream`s.",
    code: `async function* generateLines() {
  yield "line 1\\n";
  yield "line 2\\n";
}
const stream = ReadableStream.from(generateLines());`,
    language: "javascript",
    keyTakeaway: "`ReadableStream.from()` turns any async generator into a standard Web `ReadableStream` with built-in backpressure."
  }
];
