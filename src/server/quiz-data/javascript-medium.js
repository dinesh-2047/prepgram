export const MCQS = [
  {
    id: "javascript-medium-mcq-001",
    number: 1,
    refQuestionId: "javascript-medium-002",
    topic: "Hoisting & Execution Context",
    question: "What does `console.log(typeof x); let x = 5;` do?",
    language: "javascript",
    options: [
      "Logs \"undefined\"",
      "Logs \"number\"",
      "Throws ReferenceError",
      "Throws SyntaxError"
    ],
    correctIndex: 2,
    explanation: "`let x` puts `x` in the Temporal Dead Zone from the start of the block until initialization; even `typeof` throws `ReferenceError` in the TDZ."
  },
  {
    id: "javascript-medium-mcq-002",
    number: 2,
    refQuestionId: "javascript-medium-003",
    topic: "Hoisting & Execution Context",
    question: "What error occurs when calling `greet()` before `var greet = function() {};`?",
    language: "javascript",
    options: [
      "ReferenceError: greet is not defined",
      "TypeError: greet is not a function",
      "SyntaxError",
      "No error; runs normally"
    ],
    correctIndex: 1,
    explanation: "`var greet` is hoisted and initialized to `undefined`, so invoking `undefined()` throws `TypeError: greet is not a function`."
  },
  {
    id: "javascript-medium-mcq-003",
    number: 3,
    refQuestionId: "javascript-medium-004",
    topic: "Hoisting & Execution Context",
    question: "What happens when invoking `test()`?",
    code: `function test(a = b, b = 10) {
  return a + b;
}
test();`,
    language: "javascript",
    options: [
      "Throws ReferenceError",
      "Returns 20",
      "Returns NaN",
      "Returns 10"
    ],
    correctIndex: 0,
    explanation: "Default parameters evaluate left to right in parameter scope; `b` is still in its TDZ when `a = b` executes, throwing `ReferenceError`."
  },
  {
    id: "javascript-medium-mcq-004",
    number: 4,
    refQuestionId: "javascript-medium-005",
    topic: "Hoisting & Execution Context",
    question: "What does this hoisting snippet log?",
    code: `console.log(typeof foo);
var foo = "hi";
function foo() {}
console.log(typeof foo);`,
    language: "javascript",
    options: [
      "\"undefined\", \"string\"",
      "\"function\", \"function\"",
      "\"string\", \"string\"",
      "\"function\", \"string\""
    ],
    correctIndex: 3,
    explanation: "Function declarations take precedence over `var` during hoisting (`\"function\"`), then the runtime assignment `foo = \"hi\"` overwrites it (`\"string\"`)."
  },
  {
    id: "javascript-medium-mcq-005",
    number: 5,
    refQuestionId: "javascript-medium-007",
    topic: "Hoisting & Execution Context",
    question: "What happens here when an outer `x` already exists?",
    code: `let x = 10;
{
  let x = x + 1;
}`,
    language: "javascript",
    options: [
      "Inner x becomes 11",
      "Outer x becomes 11",
      "Throws ReferenceError",
      "Inner x becomes NaN"
    ],
    correctIndex: 2,
    explanation: "The inner `let x` shadows outer `x` for the entire block, so `x + 1` reads the uninitialized inner `x` in its TDZ and throws `ReferenceError`."
  },
  {
    id: "javascript-medium-mcq-006",
    number: 6,
    refQuestionId: "javascript-medium-008",
    topic: "Hoisting & Execution Context",
    question: "What occurs if you instantiate `new User()` before `class User {}`?",
    language: "javascript",
    options: [
      "Creates an empty instance",
      "Throws ReferenceError",
      "Throws TypeError",
      "Returns undefined"
    ],
    correctIndex: 1,
    explanation: "`class` declarations are hoisted into the TDZ just like `let`/`const`, throwing `ReferenceError` if accessed before the declaration line."
  },
  {
    id: "javascript-medium-mcq-007",
    number: 7,
    refQuestionId: "javascript-medium-009",
    topic: "Hoisting & Execution Context",
    question: "Where is `fact` accessible in `const f = function fact(n) { ... };`?",
    language: "javascript",
    options: [
      "Only inside the `fact` function body itself",
      "In the enclosing block and inside `fact`",
      "Globally on `window`",
      "Nowhere; it causes a SyntaxError"
    ],
    correctIndex: 0,
    explanation: "In a named function expression, the identifier `fact` is bound strictly within the function's own scope for self-recursion and stack traces."
  },
  {
    id: "javascript-medium-mcq-008",
    number: 8,
    refQuestionId: "javascript-medium-010",
    topic: "Hoisting & Execution Context",
    question: "Which identifier reliably points to the global object across browsers, Web Workers, and Node.js?",
    language: "javascript",
    options: ["window", "self", "global", "globalThis"],
    correctIndex: 3,
    explanation: "`globalThis` (ES2020) is the standard cross-environment global object reference."
  },
  {
    id: "javascript-medium-mcq-009",
    number: 9,
    refQuestionId: "javascript-medium-011",
    topic: "Lexical Scope & Closures",
    question: "What does this lexical scoping example output?",
    code: `const x = "global";
function outer() {
  const x = "outer";
  return () => console.log(x);
}
const fn = outer();
(function() {
  const x = "caller";
  fn();
})();`,
    language: "javascript",
    options: [
      "\"global\"",
      "\"caller\"",
      "\"outer\"",
      "undefined"
    ],
    correctIndex: 2,
    explanation: "JavaScript uses lexical (static) scope: `fn` resolves `x` from where it was defined (`outer`), not where it was invoked."
  },
  {
    id: "javascript-medium-mcq-010",
    number: 10,
    refQuestionId: "javascript-medium-012",
    topic: "Lexical Scope & Closures",
    question: "What does this closure snippet log?",
    code: `function makeAdder() {
  let base = 10;
  const add = n => base + n;
  base = 20;
  return add;
}
console.log(makeAdder()(5));`,
    language: "javascript",
    options: ["15", "25", "5", "ReferenceError"],
    correctIndex: 1,
    explanation: "Closures capture live variable bindings, not value snapshots; when `base` updates to `20`, `add(5)` sees `20 + 5 = 25`."
  },
  {
    id: "javascript-medium-mcq-011",
    number: 11,
    refQuestionId: "javascript-medium-013",
    topic: "Lexical Scope & Closures",
    question: "What is logged by these two loops?",
    code: `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j), 0);`,
    language: "javascript",
    options: [
      "3, 3, 3 then 0, 1, 2",
      "0, 1, 2 then 0, 1, 2",
      "3, 3, 3 then 3, 3, 3",
      "0, 1, 2 then 3, 3, 3"
    ],
    correctIndex: 0,
    explanation: "`var i` shares one binding across all iterations (ending at `3`), whereas `let j` creates a new per-iteration binding (`0, 1, 2`)."
  },
  {
    id: "javascript-medium-mcq-012",
    number: 12,
    refQuestionId: "javascript-medium-015",
    topic: "Lexical Scope & Closures",
    question: "In a `once(fn)` wrapper, what should subsequent calls after the first invocation return?",
    language: "javascript",
    options: [
      "undefined",
      "null",
      "Throw an error",
      "The cached return value from the first call"
    ],
    correctIndex: 3,
    explanation: "A standard `once(fn)` caches `called` and `result` in a closure, returning the first invocation's result on subsequent calls without re-running `fn`."
  },
  {
    id: "javascript-medium-mcq-013",
    number: 13,
    refQuestionId: "javascript-medium-019",
    topic: "this Binding",
    question: "In strict mode (or an ES module), what is logged by `detached()`?",
    code: `const obj = {
  name: "Kai",
  say() { return this.name; }
};
const detached = obj.say;
console.log(detached());`,
    language: "javascript",
    options: ["\"Kai\"", "undefined", "Throws TypeError", "\"\""],
    correctIndex: 2,
    explanation: "Calling `detached()` without an object receiver triggers default binding; in strict mode `this` is `undefined`, so `this.name` throws `TypeError`."
  },
  {
    id: "javascript-medium-mcq-014",
    number: 14,
    refQuestionId: "javascript-medium-020",
    topic: "this Binding",
    question: "What does `getVal.call({ v: 99 })` return?",
    code: `const obj = {
  v: 10,
  makeGetter() { return () => this.v; }
};
const getVal = obj.makeGetter();
console.log(getVal.call({ v: 99 }));`,
    language: "javascript",
    options: ["99", "10", "undefined", "TypeError"],
    correctIndex: 1,
    explanation: "Arrow functions bind `this` lexically at creation (`obj`, where `v` is `10`) and ignore `.call()`, `.apply()`, and `.bind()`."
  },
  {
    id: "javascript-medium-mcq-015",
    number: 15,
    refQuestionId: "javascript-medium-022",
    topic: "this Binding",
    question: "How does `fn.bind(ctx, 1)` differ from `fn.call(ctx, 1)`?",
    language: "javascript",
    options: [
      "`bind` returns a new function without invoking `fn`; `call` invokes `fn` immediately",
      "`bind` takes arguments as an array; `call` takes comma-separated arguments",
      "`call` returns a new bound function; `bind` runs immediately",
      "`bind` works on arrow functions; `call` does not"
    ],
    correctIndex: 0,
    explanation: "`call` and `apply` execute the function immediately; `bind` returns a new permanently bound function for later invocation."
  },
  {
    id: "javascript-medium-mcq-016",
    number: 16,
    refQuestionId: "javascript-medium-023",
    topic: "this Binding",
    question: "What does this `bind` + `new` snippet output?",
    code: `function Item(a, b) { this.total = a + b; }
const Bound = Item.bind({ total: 999 }, 5);
const inst = new Bound(7);
console.log(inst.total);`,
    language: "javascript",
    options: ["999", "NaN", "5", "12"],
    correctIndex: 3,
    explanation: "`new` overrides the `thisArg` passed to `bind`, binding `this` to the new instance while keeping the partially applied argument `5` (`5 + 7 = 12`)."
  },
  {
    id: "javascript-medium-mcq-017",
    number: 17,
    refQuestionId: "javascript-medium-023",
    topic: "this Binding",
    question: "What does `fn.bind({ a: 1 }).bind({ a: 2 })()` return if `fn` returns `this.a`?",
    language: "javascript",
    options: ["2", "undefined", "1", "Throws TypeError"],
    correctIndex: 2,
    explanation: "Once a function is bound via `.bind()`, subsequent `.bind()` calls cannot rebind `this`; the first `bind` (`{ a: 1 }`) always wins."
  },
  {
    id: "javascript-medium-mcq-018",
    number: 18,
    refQuestionId: "javascript-medium-026",
    topic: "Prototypes & Classes",
    question: "Given `function Car() {} const c = new Car();`, which expression is `true`?",
    language: "javascript",
    options: [
      "c.prototype === Car.prototype",
      "Object.getPrototypeOf(c) === Car.prototype",
      "Object.getPrototypeOf(Car) === Car.prototype",
      "Car.prototype === Object.prototype"
    ],
    correctIndex: 1,
    explanation: "An instance's internal `[[Prototype]]` (`Object.getPrototypeOf(c)`) points to its constructor's `.prototype` object (`Car.prototype`)."
  },
  {
    id: "javascript-medium-mcq-019",
    number: 19,
    refQuestionId: "javascript-medium-027",
    topic: "Prototypes & Classes",
    question: "What does `console.log(b.x, proto.x)` output?",
    code: `const proto = { x: 1 };
const b = Object.create(proto);
b.x = 2;
console.log(b.x, proto.x);`,
    language: "javascript",
    options: ["2 1", "2 2", "1 1", "undefined 1"],
    correctIndex: 0,
    explanation: "Assigning `b.x = 2` creates an own property on `b` that shadows `proto.x` without modifying `proto`."
  },
  {
    id: "javascript-medium-mcq-020",
    number: 20,
    refQuestionId: "javascript-medium-028",
    topic: "Prototypes & Classes",
    question: "What does `new Foo()` return here?",
    code: `function Foo() {
  this.a = 1;
  return { a: 2 };
}
console.log(new Foo().a);`,
    language: "javascript",
    options: ["1", "undefined", "Throws TypeError", "2"],
    correctIndex: 3,
    explanation: "If a constructor explicitly returns a non-primitive object, `new` returns that object instead of `this`."
  },
  {
    id: "javascript-medium-mcq-021",
    number: 21,
    refQuestionId: "javascript-medium-029",
    topic: "Prototypes & Classes",
    question: "What is true about an object created with `const dict = Object.create(null)`?",
    language: "javascript",
    options: [
      "dict.toString is a function",
      "dict instanceof Object is true",
      "Object.getPrototypeOf(dict) is null and it has no inherited properties",
      "dict cannot have properties added to it"
    ],
    correctIndex: 2,
    explanation: "`Object.create(null)` creates a dictionary with `[[Prototype]] === null`, inheriting nothing from `Object.prototype`."
  },
  {
    id: "javascript-medium-mcq-022",
    number: 22,
    refQuestionId: "javascript-medium-031",
    topic: "Prototypes & Classes",
    question: "What happens if a subclass `constructor` accesses `this.x = 1` before calling `super()`?",
    language: "javascript",
    options: [
      "Sets `this.x` normally",
      "Throws ReferenceError",
      "Throws SyntaxError",
      "Parent constructor overwrites `this.x`"
    ],
    correctIndex: 1,
    explanation: "In derived classes, `super()` creates and initializes `this`; accessing `this` before `super()` throws `ReferenceError`."
  },
  {
    id: "javascript-medium-mcq-023",
    number: 23,
    refQuestionId: "javascript-medium-032",
    topic: "Prototypes & Classes",
    question: "What happens when accessing a class's private `#token` field from outside the class body?",
    language: "javascript",
    options: [
      "Throws SyntaxError",
      "Returns undefined",
      "Returns the value in non-strict mode",
      "Throws ReferenceError"
    ],
    correctIndex: 0,
    explanation: "Referencing a private `#field` outside its declaring class body is a parse-time `SyntaxError`."
  },
  {
    id: "javascript-medium-mcq-024",
    number: 24,
    refQuestionId: "javascript-medium-034",
    topic: "Prototypes & Classes",
    question: "Where do `static` methods on an ES6 `class User` reside?",
    language: "javascript",
    options: [
      "On User.prototype",
      "On every User instance",
      "On Object.prototype",
      "On the User constructor function itself"
    ],
    correctIndex: 3,
    explanation: "`static` methods are attached directly to the class constructor (`User.create()`), not `User.prototype`."
  },
  {
    id: "javascript-medium-mcq-025",
    number: 25,
    refQuestionId: "javascript-medium-037",
    topic: "Promises & Async JS",
    question: "What is the exact console output order of this Promise snippet?",
    code: `console.log("A");
new Promise(resolve => {
  console.log("B");
  resolve("C");
}).then(val => console.log(val));
console.log("D");`,
    language: "javascript",
    options: [
      "A, D, B, C",
      "A, B, C, D",
      "A, B, D, C",
      "B, A, D, C"
    ],
    correctIndex: 2,
    explanation: "The `new Promise` executor runs synchronously (`A`, `B`), then `D` runs synchronously, and finally the `.then()` microtask runs (`C`)."
  },
  {
    id: "javascript-medium-mcq-026",
    number: 26,
    refQuestionId: "javascript-medium-038",
    topic: "Promises & Async JS",
    question: "What does this Promise chain log?",
    code: `Promise.resolve(1)
  .then(x => x + 1)
  .then(() => { throw new Error("fail"); })
  .then(() => 100)
  .catch(() => 200)
  .then(v => console.log(v));`,
    language: "javascript",
    options: ["100", "200", "2", "Uncaught Error: fail"],
    correctIndex: 1,
    explanation: "The thrown error skips the next `.then(() => 100)`, is caught by `.catch(() => 200)`, which recovers the chain with `200`."
  },
  {
    id: "javascript-medium-mcq-027",
    number: 27,
    refQuestionId: "javascript-medium-039",
    topic: "Promises & Async JS",
    question: "Which Promise combinator fulfills as soon as the FIRST input Promise fulfills, ignoring rejections unless ALL reject?",
    language: "javascript",
    options: [
      "Promise.any()",
      "Promise.race()",
      "Promise.allSettled()",
      "Promise.all()"
    ],
    correctIndex: 0,
    explanation: "`Promise.any()` resolves on the first fulfillment (and only rejects with `AggregateError` if every Promise rejects), whereas `Promise.race()` settles on the first rejection too."
  },
  {
    id: "javascript-medium-mcq-028",
    number: 28,
    refQuestionId: "javascript-medium-040",
    topic: "Promises & Async JS",
    question: "What happens in `Promise.resolve(1).then(() => { throw 'err'; }, () => 'caught')`?",
    language: "javascript",
    options: [
      "Resolves to 'caught'",
      "Resolves to undefined",
      "Returns a rejected Promise (the second arg does not catch errors from the first arg)",
      "Throws synchronously"
    ],
    correctIndex: 2,
    explanation: "In `.then(onFulfilled, onRejected)`, `onRejected` only handles rejections from the upstream Promise, NOT errors thrown inside `onFulfilled`."
  },
  {
    id: "javascript-medium-mcq-029",
    number: 29,
    refQuestionId: "javascript-medium-041",
    topic: "Promises & Async JS",
    question: "What does this Promise `.finally()` chain log?",
    code: `Promise.resolve("ok")
  .finally(() => "override")
  .then(v => console.log(v));`,
    language: "javascript",
    options: ["\"override\"", "undefined", "null", "\"ok\""],
    correctIndex: 3,
    explanation: "`.finally()` ignores normal return values and passes through the previous fulfillment value (`\"ok\"`)."
  },
  {
    id: "javascript-medium-mcq-030",
    number: 30,
    refQuestionId: "javascript-medium-043",
    topic: "Promises & Async JS",
    question: "What does `Promise.withResolvers()` return?",
    language: "javascript",
    options: [
      "{ promise, resolve, reject }",
      "[promise, resolve, reject]",
      "A pre-resolved Promise",
      "An array of settled results"
    ],
    correctIndex: 0,
    explanation: "ES2024's `Promise.withResolvers()` returns `{ promise, resolve, reject }` directly."
  },
  {
    id: "javascript-medium-mcq-031",
    number: 31,
    refQuestionId: "javascript-medium-044",
    topic: "Promises & Async JS",
    question: "What does calling `async function f() { throw new Error('x'); } f();` produce?",
    language: "javascript",
    options: [
      "Throws synchronously at the call site",
      "Returns a rejected Promise",
      "Returns undefined",
      "Returns the Error object directly"
    ],
    correctIndex: 1,
    explanation: "Any exception thrown inside an `async` function automatically rejects the Promise returned by that `async` function."
  },
  {
    id: "javascript-medium-mcq-032",
    number: 32,
    refQuestionId: "javascript-medium-046",
    topic: "Promises & Async JS",
    question: "Why does `try { return failingPromise; } catch (e) { return 'fallback'; }` fail to return `'fallback'`?",
    language: "javascript",
    options: [
      "`try/catch` only works with synchronous `throw` statements",
      "`catch` cannot catch Promise rejections at all",
      "Without `await`, the function returns the pending Promise and exits `try` before rejection happens",
      "`return` inside `try` is forbidden in `async` functions"
    ],
    correctIndex: 2,
    explanation: "You must write `return await failingPromise;` inside `try` so the function suspends inside `try` until settlement."
  },
  {
    id: "javascript-medium-mcq-033",
    number: 33,
    refQuestionId: "javascript-medium-047",
    topic: "Promises & Async JS",
    question: "Why is `items.forEach(async item => await save(item))` problematic?",
    language: "javascript",
    options: [
      "`forEach` throws a SyntaxError with `async` callbacks",
      "`forEach` runs each callback synchronously in series",
      "`forEach` converts return values to strings",
      "`forEach` does not await the returned Promises, so surrounding code continues early"
    ],
    correctIndex: 3,
    explanation: "`forEach` ignores Promise return values; use `for...of` with `await` for serial execution or `Promise.all(items.map(...))` for concurrent execution."
  },
  {
    id: "javascript-medium-mcq-034",
    number: 34,
    refQuestionId: "javascript-medium-048",
    topic: "Promises & Async JS",
    question: "What does this `await` on a primitive value log?",
    code: `async function test() {
  console.log("1");
  await 42;
  console.log("2");
}
test();
console.log("3");`,
    language: "javascript",
    options: [
      "1, 3, 2",
      "1, 2, 3",
      "3, 1, 2",
      "1, 3 (2 never runs)"
    ],
    correctIndex: 0,
    explanation: "`await 42` wraps `42` in `Promise.resolve(42)` and yields to the microtask queue, so `3` logs synchronously before `2`."
  },
  {
    id: "javascript-medium-mcq-035",
    number: 35,
    refQuestionId: "javascript-medium-050",
    topic: "Promises & Async JS",
    question: "When does `fetch('/api/missing')` return a rejected Promise vs a fulfilled Response?",
    language: "javascript",
    options: [
      "Rejects on HTTP 404 and 500",
      "Fulfills on HTTP 404/500 with `res.ok === false`; rejects only on network errors or aborts",
      "Rejects on HTTP 500 only",
      "Never rejects even when offline"
    ],
    correctIndex: 1,
    explanation: "HTTP error status codes (404, 500) are valid HTTP responses, so `fetch()` resolves with `response.ok === false`."
  },
  {
    id: "javascript-medium-mcq-036",
    number: 36,
    refQuestionId: "javascript-medium-051",
    topic: "DOM Events, Debounce & Throttle",
    question: "In DOM event propagation, what is the order of phases when clicking a button inside a `<div>`?",
    language: "javascript",
    options: [
      "Bubbling -> Target -> Capturing",
      "Target -> Capturing -> Bubbling",
      "Capturing -> Target -> Bubbling",
      "Target -> Bubbling only"
    ],
    correctIndex: 2,
    explanation: "Events travel down from `window` to the target during Capturing, fire at Target, and bubble back up during Bubbling."
  },
  {
    id: "javascript-medium-mcq-037",
    number: 37,
    refQuestionId: "javascript-medium-052",
    topic: "DOM Events, Debounce & Throttle",
    question: "Which DOM method is best inside a delegated parent click listener to find the clicked `<button>` even if the user clicked an `<svg>` icon inside it?",
    language: "javascript",
    options: [
      "e.target.matches('button')",
      "e.currentTarget.querySelector('button')",
      "e.target.parentElement",
      "e.target.closest('button')"
    ],
    correctIndex: 3,
    explanation: "`e.target.closest('button')` walks upward from the clicked inner node to locate the enclosing `<button>`."
  },
  {
    id: "javascript-medium-mcq-038",
    number: 38,
    refQuestionId: "javascript-medium-053",
    topic: "DOM Events, Debounce & Throttle",
    question: "How does `e.stopImmediatePropagation()` differ from `e.stopPropagation()`?",
    language: "javascript",
    options: [
      "It also prevents other listeners attached to the SAME element from executing",
      "It also cancels the browser's default action like `preventDefault()`",
      "It stops capturing phase listeners only",
      "There is no difference"
    ],
    correctIndex: 0,
    explanation: "`stopImmediatePropagation()` stops both propagation to other DOM nodes and remaining listeners on the current node."
  },
  {
    id: "javascript-medium-mcq-039",
    number: 39,
    refQuestionId: "javascript-medium-054",
    topic: "DOM Events, Debounce & Throttle",
    question: "A user types rapidly for 2 seconds in a search box. With a 300ms `debounce`, how many times does the search handler run during that continuous typing?",
    language: "javascript",
    options: [
      "Every 300ms (about 6 times)",
      "Once, 300ms after the user stops typing",
      "On every keystroke",
      "Twice: at start and end"
    ],
    correctIndex: 1,
    explanation: "Trailing debounce resets the timer on every event and invokes the function once after `300ms` of inactivity."
  },
  {
    id: "javascript-medium-mcq-040",
    number: 40,
    refQuestionId: "javascript-medium-057",
    topic: "DOM Events, Debounce & Throttle",
    question: "What does `{ passive: true }` promise the browser in `window.addEventListener('touchstart', fn, { passive: true })`?",
    language: "javascript",
    options: [
      "The listener runs in a Web Worker",
      "The listener fires only once",
      "The listener will not call `event.preventDefault()`, allowing immediate smooth scrolling",
      "The listener ignores bubbling events"
    ],
    correctIndex: 2,
    explanation: "`{ passive: true }` lets the browser scroll immediately without waiting for JS to check whether `preventDefault()` was called."
  },
  {
    id: "javascript-medium-mcq-041",
    number: 41,
    refQuestionId: "javascript-medium-060",
    topic: "Map, Set, WeakMap & WeakSet",
    question: "Which capability is unique to `Map` compared to a plain `{}` object?",
    language: "javascript",
    options: [
      "String keys",
      "JSON.stringify() serialization out of the box",
      "Dot-notation property lookup",
      "Using objects/functions directly as keys and tracking `.size` in O(1)"
    ],
    correctIndex: 3,
    explanation: "Plain objects coerce all non-Symbol keys to strings; `Map` preserves arbitrary key types (objects, functions, numbers) and maintains `.size` in `O(1)`."
  },
  {
    id: "javascript-medium-mcq-042",
    number: 42,
    refQuestionId: "javascript-medium-061",
    topic: "Map, Set, WeakMap & WeakSet",
    question: "What is `new Set([NaN, NaN, +0, -0, {}, {}]).size`?",
    language: "javascript",
    options: ["4", "5", "6", "3"],
    correctIndex: 0,
    explanation: "`Set` uses `SameValueZero`: `NaN` deduplicates to 1, `+0`/`-0` deduplicate to 1, and two `{}` literals are distinct object references (2), totaling `4`."
  },
  {
    id: "javascript-medium-mcq-043",
    number: 43,
    refQuestionId: "javascript-medium-063",
    topic: "Map, Set, WeakMap & WeakSet",
    question: "Why does `WeakMap` lack `.size`, `.keys()`, and `.forEach()`?",
    language: "javascript",
    options: [
      "Because WeakMap keys are always strings",
      "Because garbage collection timing is non-deterministic, exposing size/keys would leak GC state",
      "Because WeakMap is an alias for Object.create(null)",
      "Because WeakMap only stores a single entry"
    ],
    correctIndex: 1,
    explanation: "Weakly held keys can be reclaimed by GC at any arbitrary time, so iterating or checking `.size` would be non-deterministic."
  },
  {
    id: "javascript-medium-mcq-044",
    number: 44,
    refQuestionId: "javascript-medium-064",
    topic: "Map, Set, WeakMap & WeakSet",
    question: "What happens if you try `new WeakSet().add('hello')`?",
    language: "javascript",
    options: [
      "Adds 'hello' weakly",
      "Converts 'hello' to a String object",
      "Throws TypeError (WeakSet values must be objects or non-registered Symbols)",
      "Silently ignores it"
    ],
    correctIndex: 2,
    explanation: "Primitive strings/numbers cannot be held weakly in `WeakSet` or as `WeakMap` keys; attempting to insert one throws `TypeError`."
  },
  {
    id: "javascript-medium-mcq-045",
    number: 45,
    refQuestionId: "javascript-medium-066",
    topic: "ES Modules",
    question: "What does this ES Module live-binding snippet log?",
    code: `// counter.js: export let n = 0; export const inc = () => { n++; };
// main.js:
import { n, inc } from "./counter.js";
inc();
console.log(n);`,
    language: "javascript",
    options: ["0", "undefined", "Throws TypeError", "1"],
    correctIndex: 3,
    explanation: "ES module named imports are live read-only bindings to the exporting module's variable, so `n` reflects the updated value `1`."
  },
  {
    id: "javascript-medium-mcq-046",
    number: 46,
    refQuestionId: "javascript-medium-068",
    topic: "ES Modules",
    question: "What does dynamic `import('./mod.js')` return?",
    language: "javascript",
    options: [
      "A Promise resolving to the module namespace object",
      "The module's default export synchronously",
      "A CommonJS exports object",
      "undefined"
    ],
    correctIndex: 0,
    explanation: "`import()` returns a `Promise` that resolves to the module namespace object containing all named exports and `.default`."
  },
  {
    id: "javascript-medium-mcq-047",
    number: 47,
    refQuestionId: "javascript-medium-071",
    topic: "ES Modules",
    question: "In an ES module, how do you get the URL of the current module file portably across browsers and Node.js?",
    language: "javascript",
    options: ["__filename", "import.meta.url", "module.uri", "process.cwd()"],
    correctIndex: 1,
    explanation: "`import.meta.url` is the standard ES module property exposing the current module's resolved URL."
  },
  {
    id: "javascript-medium-mcq-048",
    number: 48,
    refQuestionId: "javascript-medium-073",
    topic: "Error Handling & Defensive JS",
    question: "What does `run()` return?",
    code: `function run() {
  try {
    return 1;
  } finally {
    return 2;
  }
}`,
    language: "javascript",
    options: ["1", "Throws SyntaxError", "2", "undefined"],
    correctIndex: 2,
    explanation: "A `return` inside `finally` overrides any pending `return` (or thrown exception) from the `try` or `catch` block."
  },
  {
    id: "javascript-medium-mcq-049",
    number: 49,
    refQuestionId: "javascript-medium-074",
    topic: "Error Handling & Defensive JS",
    question: "Which built-in function deep-clones objects containing circular references, `Date`, `Map`, and `Set`?",
    language: "javascript",
    options: [
      "Object.assign({}, obj)",
      "JSON.parse(JSON.stringify(obj))",
      "Object.freeze(obj)",
      "structuredClone(obj)"
    ],
    correctIndex: 3,
    explanation: "`structuredClone()` natively handles circular references, `Date`, `Map`, `Set`, `RegExp`, and `ArrayBuffer`."
  },
  {
    id: "javascript-medium-mcq-050",
    number: 50,
    refQuestionId: "javascript-medium-075",
    topic: "Error Handling & Defensive JS",
    question: "What does this stateful regex snippet output?",
    code: `const re = /abc/g;
console.log(re.test("abc"), re.test("abc"));`,
    language: "javascript",
    options: [
      "true false",
      "true true",
      "false false",
      "false true"
    ],
    correctIndex: 0,
    explanation: "The `/g` flag advances `re.lastIndex` to `3` on the first match, causing the second `.test(\"abc\")` call to start searching at index `3` and fail (`false`)."
  },
  {
    id: "javascript-medium-mcq-051",
    number: 51,
    refQuestionId: "javascript-medium-076",
    topic: "Prototypes & Classes",
    question: "When you define a property via `Object.defineProperty(obj, 'x', { value: 10 })`, what are `writable`, `enumerable`, and `configurable` by default?",
    language: "javascript",
    options: [
      "All true",
      "All false",
      "writable: true, enumerable: false, configurable: false",
      "writable: false, enumerable: true, configurable: false"
    ],
    correctIndex: 1,
    explanation: "Unlike object literal properties (which default to `true`), `Object.defineProperty` defaults omitted descriptor attributes to `false`."
  },
  {
    id: "javascript-medium-mcq-052",
    number: 52,
    refQuestionId: "javascript-medium-077",
    topic: "Prototypes & Classes",
    question: "Inside a subclass method `greet()`, what is `this` bound to when calling `super.greet()`?",
    language: "javascript",
    options: [
      "Parent.prototype",
      "undefined",
      "The current subclass instance",
      "The Parent constructor"
    ],
    correctIndex: 2,
    explanation: "`super.method()` looks up the method on the parent prototype while preserving `this` as the current subclass instance."
  },
  {
    id: "javascript-medium-mcq-053",
    number: 53,
    refQuestionId: "javascript-medium-079",
    topic: "Promises & Async JS",
    question: "Which global browser event fires when a Promise rejects and no `.catch()` handler is attached?",
    language: "javascript",
    options: [
      "error",
      "promisefail",
      "rejection",
      "unhandledrejection"
    ],
    correctIndex: 3,
    explanation: "Browsers dispatch `unhandledrejection` on `window` whenever a rejected Promise lacks a rejection handler."
  },
  {
    id: "javascript-medium-mcq-054",
    number: 54,
    refQuestionId: "javascript-medium-083",
    topic: "this Binding",
    question: "What does `const { greet } = user; greet();` log in strict mode?",
    code: `const user = {
  name: "Sam",
  greet() { return this.name; }
};`,
    language: "javascript",
    options: [
      "Throws TypeError",
      "\"Sam\"",
      "undefined",
      "\"\""
    ],
    correctIndex: 0,
    explanation: "Destructuring `greet` detaches it from `user`, so `this` is `undefined` in strict mode and reading `this.name` throws `TypeError`."
  },
  {
    id: "javascript-medium-mcq-055",
    number: 55,
    refQuestionId: "javascript-medium-084",
    topic: "DOM Events, Debounce & Throttle",
    question: "Which API observes size changes of a specific DOM element (not just the viewport) without polling?",
    language: "javascript",
    options: [
      "IntersectionObserver",
      "ResizeObserver",
      "MutationObserver",
      "window.onresize"
    ],
    correctIndex: 1,
    explanation: "`ResizeObserver` efficiently reports dimension changes of individual observed elements."
  },
  {
    id: "javascript-medium-mcq-056",
    number: 56,
    refQuestionId: "javascript-medium-085",
    topic: "Map, Set, WeakMap & WeakSet",
    question: "What does `JSON.stringify(new Map([['a', 1]]))` return?",
    language: "javascript",
    options: [
      "'{\"a\":1}'",
      "'[[\"a\",1]]'",
      "'{}'",
      "Throws TypeError"
    ],
    correctIndex: 2,
    explanation: "`Map` has no own enumerable data properties, so `JSON.stringify(map)` returns `'{}'`; spread it as `[...map]` first."
  },
  {
    id: "javascript-medium-mcq-057",
    number: 57,
    refQuestionId: "javascript-medium-089",
    topic: "Arrays & Iteration",
    question: "Which method returns ALL own keys on an object—including non-enumerable keys and Symbol keys?",
    language: "javascript",
    options: [
      "Object.keys(obj)",
      "Object.getOwnPropertyNames(obj)",
      "for...in",
      "Reflect.ownKeys(obj)"
    ],
    correctIndex: 3,
    explanation: "`Reflect.ownKeys()` returns all own string keys (enumerable and non-enumerable) as well as all own Symbol keys."
  },
  {
    id: "javascript-medium-mcq-058",
    number: 58,
    refQuestionId: "javascript-medium-090",
    topic: "Prototypes & Classes",
    question: "What happens to a getter when you copy `{ ...source }` or `Object.assign({}, source)`?",
    language: "javascript",
    options: [
      "The getter is invoked during copy and stored as a static data property on the target",
      "The getter function itself is copied as an accessor",
      "The getter property is omitted",
      "Throws TypeError"
    ],
    correctIndex: 0,
    explanation: "Both spread and `Object.assign` read property values (evaluating getters) and define plain data properties on the target."
  },
  {
    id: "javascript-medium-mcq-059",
    number: 59,
    refQuestionId: "javascript-medium-092",
    topic: "Promises & Async JS",
    question: "Given `const p = new Promise(r => r(1));`, what is `Promise.resolve(p) === p`?",
    language: "javascript",
    options: ["false", "true", "undefined", "Throws TypeError"],
    correctIndex: 1,
    explanation: "When passed a native `Promise` instance, `Promise.resolve(p)` returns `p` itself unchanged."
  },
  {
    id: "javascript-medium-mcq-060",
    number: 60,
    refQuestionId: "javascript-medium-093",
    topic: "DOM Events, Debounce & Throttle",
    question: "Why is `requestAnimationFrame` preferred over `setInterval` for visual animations?",
    language: "javascript",
    options: [
      "It runs inside a separate background thread",
      "It bypasses the microtask queue",
      "It syncs with display repaint cycles and pauses in background tabs",
      "It guarantees exact 1ms intervals"
    ],
    correctIndex: 2,
    explanation: "`requestAnimationFrame` executes right before browser repaint at the monitor's refresh rate and suspends in hidden tabs."
  },
  {
    id: "javascript-medium-mcq-061",
    number: 61,
    refQuestionId: "javascript-medium-094",
    topic: "DOM Events, Debounce & Throttle",
    question: "What causes 'layout thrashing' in DOM code?",
    language: "javascript",
    options: [
      "Using DocumentFragment for batch appends",
      "Using `{ passive: true }` on scroll listeners",
      "Reading `textContent` multiple times",
      "Alternating DOM style writes and layout geometry reads (`offsetHeight`, `getBoundingClientRect`) in a loop"
    ],
    correctIndex: 3,
    explanation: "Reading layout geometry immediately after mutating styles forces the browser to compute synchronous layout repeatedly."
  },
  {
    id: "javascript-medium-mcq-062",
    number: 62,
    refQuestionId: "javascript-medium-095",
    topic: "Error Handling & Defensive JS",
    question: "What does `url.searchParams.get('tag')` return for `new URL('https://x.com?tag=a&tag=b')`?",
    language: "javascript",
    options: ["'a'", "['a', 'b']", "'a,b'", "'b'"],
    correctIndex: 0,
    explanation: "`.get()` returns the first value (`'a'`), whereas `.getAll('tag')` returns `['a', 'b']`."
  },
  {
    id: "javascript-medium-mcq-063",
    number: 63,
    refQuestionId: "javascript-medium-100",
    topic: "Prototypes & Classes",
    question: "What does `console.log(a.bar, b.bar)` output?",
    code: `function Foo() {}
const a = new Foo();
Foo.prototype = { bar: 42 };
const b = new Foo();
console.log(a.bar, b.bar);`,
    language: "javascript",
    options: [
      "42 42",
      "undefined 42",
      "42 undefined",
      "undefined undefined"
    ],
    correctIndex: 1,
    explanation: "`a` retains its `[[Prototype]]` link to the original `Foo.prototype` object, while `b` points to the reassigned `{ bar: 42 }` object."
  },
  {
    id: "javascript-medium-mcq-064",
    number: 64,
    refQuestionId: "javascript-medium-102",
    topic: "Error Handling & Defensive JS",
    question: "What error is thrown when every Promise passed to `Promise.any([...])` rejects?",
    language: "javascript",
    options: ["TypeError", "Error", "AggregateError", "RangeError"],
    correctIndex: 2,
    explanation: "`Promise.any()` rejects with an `AggregateError` containing all rejection reasons in its `.errors` array."
  },
  {
    id: "javascript-medium-mcq-065",
    number: 65,
    refQuestionId: "javascript-medium-103",
    topic: "Arrays & Iteration",
    question: "What does `[1, , 3].map(x => x * 2)` produce?",
    language: "javascript",
    options: [
      "[2, NaN, 6]",
      "[2, undefined, 6]",
      "[2, 0, 6]",
      "[2, <1 empty item>, 6]"
    ],
    correctIndex: 3,
    explanation: "`map()` skips sparse empty slots and preserves the hole in the returned array."
  },
  {
    id: "javascript-medium-mcq-066",
    number: 66,
    refQuestionId: "javascript-medium-104",
    topic: "Promises & Async JS",
    question: "What is logged by attaching `.then()` to an already-fulfilled Promise?",
    code: `const p = Promise.resolve("done");
console.log("1");
p.then(v => console.log(v));
console.log("2");`,
    language: "javascript",
    options: ["1, 2, \"done\"", "1, \"done\", 2", "\"done\", 1, 2", "1, 2"],
    correctIndex: 0,
    explanation: "`.then()` callbacks always run asynchronously in the microtask queue, even when the Promise is already settled."
  },
  {
    id: "javascript-medium-mcq-067",
    number: 67,
    refQuestionId: "javascript-medium-001",
    topic: "Hoisting & Execution Context",
    question: "During which phase of an Execution Context are variable and function declarations allocated in memory?",
    language: "javascript",
    options: [
      "Execution Phase",
      "Creation Phase",
      "Garbage Collection Phase",
      "Event Loop Phase"
    ],
    correctIndex: 1,
    explanation: "The Creation Phase sets up lexical/variable environments and `this` before line-by-line execution starts."
  },
  {
    id: "javascript-medium-mcq-068",
    number: 68,
    refQuestionId: "javascript-medium-006",
    topic: "Hoisting & Execution Context",
    question: "What error is thrown by infinite synchronous recursion?",
    language: "javascript",
    options: [
      "MemoryError",
      "TypeError",
      "RangeError: Maximum call stack size exceeded",
      "SyntaxError"
    ],
    correctIndex: 2,
    explanation: "Exceeding the Call Stack limit throws a `RangeError`."
  },
  {
    id: "javascript-medium-mcq-069",
    number: 69,
    refQuestionId: "javascript-medium-014",
    topic: "Lexical Scope & Closures",
    question: "How does the Module Pattern achieve private state using closures?",
    language: "javascript",
    options: [
      "By prefixing properties with `_`",
      "By using `Object.freeze()` on the returned object",
      "By storing variables on `window`",
      "By keeping variables inside an outer function scope and returning only methods that reference them"
    ],
    correctIndex: 3,
    explanation: "Variables inside the enclosing function are unreachable from outside except through the returned closure methods."
  },
  {
    id: "javascript-medium-mcq-070",
    number: 70,
    refQuestionId: "javascript-medium-016",
    topic: "Lexical Scope & Closures",
    question: "How can a closure accidentally cause a memory leak?",
    language: "javascript",
    options: [
      "By remaining reachable (e.g., as an event listener) while capturing a reference to a large object",
      "By returning a primitive number",
      "By executing inside strict mode",
      "By using `let` instead of `var`"
    ],
    correctIndex: 0,
    explanation: "As long as the closure is alive, its captured outer lexical environment and referenced objects cannot be garbage collected."
  },
  {
    id: "javascript-medium-mcq-071",
    number: 71,
    refQuestionId: "javascript-medium-024",
    topic: "this Binding",
    question: "Which technique preserves `this` when passing a class method `btn.onClick` directly to `addEventListener`?",
    language: "javascript",
    options: [
      "Calling `btn.onClick()` inside `addEventListener`",
      "Defining `onClick = () => { ... }` as an arrow class field or binding in `constructor`",
      "Using `var` inside the method",
      "Adding `'use strict'`"
    ],
    correctIndex: 1,
    explanation: "Arrow class fields (`onClick = () => {}`) and `this.onClick = this.onClick.bind(this)` in the constructor permanently bind `this` to the instance."
  },
  {
    id: "javascript-medium-mcq-072",
    number: 72,
    refQuestionId: "javascript-medium-030",
    topic: "Prototypes & Classes",
    question: "Which statement is TRUE about ES6 `class` bodies?",
    language: "javascript",
    options: [
      "Class methods are enumerable in `for...in`",
      "Classes can be invoked without `new`",
      "Code inside a class body always executes in strict mode",
      "Class declarations are hoisted like `function` declarations"
    ],
    correctIndex: 2,
    explanation: "Class bodies run strictly in strict mode, prototype methods are non-enumerable, and calling without `new` throws `TypeError`."
  },
  {
    id: "javascript-medium-mcq-073",
    number: 73,
    refQuestionId: "javascript-medium-033",
    topic: "Prototypes & Classes",
    question: "What does `instanceof` check by default?",
    language: "javascript",
    options: [
      "Whether `obj` and `Ctor` share the same properties",
      "Whether `typeof obj === Ctor.name`",
      "Whether `obj.constructor === Ctor` strictly",
      "Whether `Ctor.prototype` exists anywhere in `obj`'s prototype chain"
    ],
    correctIndex: 3,
    explanation: "`obj instanceof Ctor` walks `obj`'s `[[Prototype]]` chain looking for `Ctor.prototype` (unless overridden by `Symbol.hasInstance`)."
  },
  {
    id: "javascript-medium-mcq-074",
    number: 74,
    refQuestionId: "javascript-medium-036",
    topic: "Promises & Async JS",
    question: "What is the final value of a Promise constructed as `new Promise((res, rej) => { res(1); rej(2); res(3); })`?",
    language: "javascript",
    options: [
      "Fulfilled with 1",
      "Rejected with 2",
      "Fulfilled with 3",
      "Remains pending"
    ],
    correctIndex: 0,
    explanation: "A Promise settles once; the first call (`res(1)`) locks its state and all subsequent `rej`/`res` calls are ignored."
  },
  {
    id: "javascript-medium-mcq-075",
    number: 75,
    refQuestionId: "javascript-medium-039",
    topic: "Promises & Async JS",
    question: "What does `Promise.allSettled([Promise.resolve(1), Promise.reject('err')])` resolve to?",
    language: "javascript",
    options: [
      "Rejects with 'err'",
      "Fulfills with [{ status: 'fulfilled', value: 1 }, { status: 'rejected', reason: 'err' }]",
      "Fulfills with [1, undefined]",
      "Fulfills with [1]"
    ],
    correctIndex: 1,
    explanation: "`Promise.allSettled()` never short-circuits and always fulfills with an array of status descriptor objects."
  },
  {
    id: "javascript-medium-mcq-076",
    number: 76,
    refQuestionId: "javascript-medium-045",
    topic: "Promises & Async JS",
    question: "If `fetchA()` takes 400ms and `fetchB()` takes 500ms, roughly how long does `await Promise.all([fetchA(), fetchB()])` take?",
    language: "javascript",
    options: ["900ms", "400ms", "500ms", "0ms"],
    correctIndex: 2,
    explanation: "Both Promises start concurrently, so `Promise.all` finishes in `max(400, 500) = ~500ms` instead of `400 + 500 = 900ms`."
  },
  {
    id: "javascript-medium-mcq-077",
    number: 77,
    refQuestionId: "javascript-medium-049",
    topic: "Promises & Async JS",
    question: "Where is top-level `await` valid without an `async` function wrapper?",
    language: "javascript",
    options: [
      "Inside classic `<script>` tags",
      "Inside CommonJS `.cjs` files",
      "Inside synchronous `Array.map` callbacks",
      "At the top level of an ES Module (`.mjs` or `type: \"module\"`)"
    ],
    correctIndex: 3,
    explanation: "Top-level `await` is supported exclusively at the top level of ES Modules."
  },
  {
    id: "javascript-medium-mcq-078",
    number: 78,
    refQuestionId: "javascript-medium-058",
    topic: "DOM Events, Debounce & Throttle",
    question: "Which observer is ideal for lazy-loading images when they scroll near the viewport?",
    language: "javascript",
    options: [
      "IntersectionObserver",
      "MutationObserver",
      "ResizeObserver",
      "PerformanceObserver"
    ],
    correctIndex: 0,
    explanation: "`IntersectionObserver` asynchronously fires callbacks when target elements intersect the viewport or a scrollable root."
  },
  {
    id: "javascript-medium-mcq-079",
    number: 79,
    refQuestionId: "javascript-medium-059",
    topic: "DOM Events, Debounce & Throttle",
    question: "Where is custom payload data attached when creating `new CustomEvent('login', { detail: { id: 7 } })`?",
    language: "javascript",
    options: [
      "event.data",
      "event.detail",
      "event.payload",
      "event.target.detail"
    ],
    correctIndex: 1,
    explanation: "`CustomEvent` exposes its custom payload on `event.detail`."
  },
  {
    id: "javascript-medium-mcq-080",
    number: 80,
    refQuestionId: "javascript-medium-062",
    topic: "Map, Set, WeakMap & WeakSet",
    question: "What does `new Set([1, 2, 3]).difference(new Set([2, 4]))` contain?",
    language: "javascript",
    options: ["{2}", "{1, 3, 4}", "{1, 3}", "{4}"],
    correctIndex: 2,
    explanation: "`a.difference(b)` returns a new `Set` with elements present in `a` that are not in `b` (`{1, 3}`)."
  },
  {
    id: "javascript-medium-mcq-081",
    number: 81,
    refQuestionId: "javascript-medium-065",
    topic: "ES Modules",
    question: "Which statement correctly contrasts ES Modules and CommonJS?",
    language: "javascript",
    options: [
      "CommonJS supports static tree shaking better than ESM",
      "ESM runs in sloppy mode unless `'use strict'` is added",
      "CommonJS loads dependencies asynchronously at parse time",
      "ESM uses static parse-time imports/exports with live bindings; CommonJS `require` is dynamic and synchronous"
    ],
    correctIndex: 3,
    explanation: "ESM's static structure enables build-time tree shaking, async loading, automatic strict mode, and live bindings."
  },
  {
    id: "javascript-medium-mcq-082",
    number: 82,
    refQuestionId: "javascript-medium-067",
    topic: "ES Modules",
    question: "How many `export default` statements can a single ES Module have?",
    language: "javascript",
    options: ["At most 1", "Unlimited", "At least 1", "Up to 2"],
    correctIndex: 0,
    explanation: "Each ES module may have at most one default export, alongside any number of named exports."
  },
  {
    id: "javascript-medium-mcq-083",
    number: 83,
    refQuestionId: "javascript-medium-069",
    topic: "ES Modules",
    question: "What does bundler 'tree shaking' eliminate from production JS bundles?",
    language: "javascript",
    options: [
      "All comments and whitespace only",
      "Unused ES Module exports that are never imported",
      "Circular dependencies",
      "Runtime `try/catch` blocks"
    ],
    correctIndex: 1,
    explanation: "Tree shaking statically analyzes ESM `import`/`export` graphs to drop unreachable/unused exported code."
  },
  {
    id: "javascript-medium-mcq-084",
    number: 84,
    refQuestionId: "javascript-medium-072",
    topic: "Error Handling & Defensive JS",
    question: "How do you preserve an underlying root error when throwing a higher-level error in ES2022+?",
    language: "javascript",
    options: [
      "new Error(msg, oldErr)",
      "throw [msg, oldErr]",
      "new Error(msg, { cause: oldErr })",
      "Error.wrap(oldErr, msg)"
    ],
    correctIndex: 2,
    explanation: "Passing `{ cause: originalError }` as the second argument to `new Error()` attaches `.cause` natively."
  },
  {
    id: "javascript-medium-mcq-085",
    number: 85,
    refQuestionId: "javascript-medium-078",
    topic: "Promises & Async JS",
    question: "When implementing a `withTimeout(promise, ms)` helper using `Promise.race()`, what should you always do in `.finally()`?",
    language: "javascript",
    options: [
      "Reject the original promise",
      "Await `promise` a second time",
      "Call `Promise.all`",
      "Clear the `setTimeout` timer with `clearTimeout(id)`"
    ],
    correctIndex: 3,
    explanation: "Clearing the timer in `.finally()` prevents an orphaned timer from lingering after the main Promise settles."
  },
  {
    id: "javascript-medium-mcq-086",
    number: 86,
    refQuestionId: "javascript-medium-086",
    topic: "Error Handling & Defensive JS",
    question: "Why is `throw new Error('bad')` strongly preferred over `throw 'bad'`?",
    language: "javascript",
    options: [
      "Error instances automatically capture a `.stack` trace and work with `instanceof Error`",
      "Strings cannot be caught by `catch` blocks",
      "Throwing strings crashes the syntax parser",
      "Error instances prevent `finally` from running"
    ],
    correctIndex: 0,
    explanation: "Only `Error` instances provide `.stack` traces, `.message`, `.name`, and reliable `instanceof Error` checks."
  },
  {
    id: "javascript-medium-mcq-087",
    number: 87,
    refQuestionId: "javascript-medium-087",
    topic: "Hoisting & Execution Context",
    question: "Which statement is forbidden in JavaScript strict mode because it breaks static lexical scope analysis?",
    language: "javascript",
    options: ["switch", "with", "do...while", "try...finally"],
    correctIndex: 1,
    explanation: "The `with` statement injects an object dynamically into the scope chain and throws a `SyntaxError` in strict mode."
  },
  {
    id: "javascript-medium-mcq-088",
    number: 88,
    refQuestionId: "javascript-medium-091",
    topic: "Promises & Async JS",
    question: "What advantage does `Promise.try(fn)` (ES2025) have over `Promise.resolve().then(fn)`?",
    language: "javascript",
    options: [
      "It retries `fn` automatically on error",
      "It runs `fn` in a Web Worker",
      "It invokes `fn` synchronously right away while wrapping both sync throws and async returns into a Promise",
      "It catches rejections globally without `.catch()`"
    ],
    correctIndex: 2,
    explanation: "`Promise.try(fn)` runs `fn` immediately (synchronously) and normalizes synchronous throws and async rejections into the returned Promise."
  },
  {
    id: "javascript-medium-mcq-089",
    number: 89,
    refQuestionId: "javascript-medium-096",
    topic: "Error Handling & Defensive JS",
    question: "Which built-in API formats numbers as localized currencies (e.g., `$1,299.50` or `1 299,50 €`) without external libraries?",
    language: "javascript",
    options: [
      "Number.prototype.toCurrency()",
      "JSON.formatNumber()",
      "Math.localeFormat()",
      "Intl.NumberFormat"
    ],
    correctIndex: 3,
    explanation: "`new Intl.NumberFormat(locale, { style: 'currency', currency })` formats currencies natively."
  },
  {
    id: "javascript-medium-mcq-090",
    number: 90,
    refQuestionId: "javascript-medium-098",
    topic: "this Binding",
    question: "What does `Object.prototype.toString.call(new Date())` return?",
    language: "javascript",
    options: [
      "\"[object Date]\"",
      "\"Date\"",
      "\"[object Object]\"",
      "\"function Date\""
    ],
    correctIndex: 0,
    explanation: "Borrowing `Object.prototype.toString` reveals the internal class/tag name (`[object Date]`, `[object Array]`, etc.)."
  },
  {
    id: "javascript-medium-mcq-091",
    number: 91,
    refQuestionId: "javascript-medium-099",
    topic: "Prototypes & Classes",
    question: "Is `class Sub extends (Base => class extends Base {})(Parent) {}` valid JavaScript?",
    language: "javascript",
    options: [
      "No, `extends` only accepts static identifiers",
      "Yes, `extends` accepts any expression that evaluates to a constructor (enabling class mixins)",
      "Only in TypeScript",
      "Only if `Parent` is `Object`"
    ],
    correctIndex: 1,
    explanation: "`extends` evaluates an arbitrary expression, which makes functional class mixins `Base => class extends Base {}` valid ES6."
  },
  {
    id: "javascript-medium-mcq-092",
    number: 92,
    refQuestionId: "javascript-medium-101",
    topic: "ES Modules",
    question: "What happens if module A has `let x = 0; export default x; export const inc = () => { x++; };` and module B calls `inc()`?",
    language: "javascript",
    options: [
      "Module B's default import updates to 1",
      "Throws TypeError",
      "Module B's default import stays 0 because `export default x` evaluated the expression `x` once",
      "Module B's default import becomes undefined"
    ],
    correctIndex: 2,
    explanation: "`export default <expression>` binds the evaluated value at export time (`0`), unlike named `export { x }` which exports a live binding."
  },
  {
    id: "javascript-medium-mcq-093",
    number: 93,
    refQuestionId: "javascript-medium-105",
    topic: "DOM Events, Debounce & Throttle",
    question: "Which built-in class can your custom JS class extend to gain native `addEventListener`, `removeEventListener`, and `dispatchEvent`?",
    language: "javascript",
    options: ["Event", "CustomEvent", "Observable", "EventTarget"],
    correctIndex: 3,
    explanation: "Extending `EventTarget` works natively in both browsers and Node.js."
  },
  {
    id: "javascript-medium-mcq-094",
    number: 94,
    refQuestionId: "javascript-medium-017",
    topic: "Lexical Scope & Closures",
    question: "What causes a 'stale closure' bug?",
    language: "javascript",
    options: [
      "A long-lived callback references an outdated variable binding from an earlier execution/render",
      "Calling `delete` on a closed-over object",
      "Using `const` inside an arrow function",
      "Nesting more than two closures"
    ],
    correctIndex: 0,
    explanation: "A stale closure captures an older render/call's primitive or object reference and never observes newer state."
  },
  {
    id: "javascript-medium-mcq-095",
    number: 95,
    refQuestionId: "javascript-medium-021",
    topic: "this Binding",
    question: "What is logged here in an ES module?",
    code: `const counter = {
  n: 0,
  inc: () => this.n++
};
counter.inc();`,
    language: "javascript",
    options: [
      "counter.n becomes 1",
      "Throws TypeError (this is undefined in ES module top-level)",
      "counter.n stays 0 without throwing",
      "window.n becomes NaN"
    ],
    correctIndex: 1,
    explanation: "The arrow method captures top-level `this` (which is `undefined` in an ES module), so `this.n++` throws `TypeError`."
  },
  {
    id: "javascript-medium-mcq-096",
    number: 96,
    refQuestionId: "javascript-medium-055",
    topic: "DOM Events, Debounce & Throttle",
    question: "Why does a `debounce` helper call `fn.apply(this, args)` inside `setTimeout`?",
    language: "javascript",
    options: [
      "Because `setTimeout` requires `apply`",
      "To convert `args` into a `Map`",
      "To preserve the caller's `this` context and pass all arguments through to `fn`",
      "To run `fn` synchronously"
    ],
    correctIndex: 2,
    explanation: "Using `fn.apply(this, args)` inside an arrow callback in `setTimeout` ensures `this` and arguments are forwarded cleanly."
  },
  {
    id: "javascript-medium-mcq-097",
    number: 97,
    refQuestionId: "javascript-medium-056",
    topic: "DOM Events, Debounce & Throttle",
    question: "Which utility ensures a scroll handler executes at most once every 200ms while the user keeps scrolling continuously?",
    language: "javascript",
    options: ["debounce", "once", "memoize", "throttle"],
    correctIndex: 3,
    explanation: "`throttle` enforces a maximum execution frequency during continuous events, whereas `debounce` waits until scrolling pauses."
  },
  {
    id: "javascript-medium-mcq-098",
    number: 98,
    refQuestionId: "javascript-medium-070",
    topic: "ES Modules",
    question: "What happens if module `A` imports a `const x` from module `B` and reads `x` synchronously at top-level while `B` also imports `A` first?",
    language: "javascript",
    options: [
      "Throws ReferenceError (TDZ) if `B`'s `const x` hasn't executed yet",
      "Silently evaluates `x` as `undefined`",
      "Automatically reorders modules without error",
      "Throws SyntaxError at parse time"
    ],
    correctIndex: 0,
    explanation: "Circular ESM dependencies with top-level synchronous reads of `let`/`const` exports hit the TDZ before the exporting module initializes them."
  },
  {
    id: "javascript-medium-mcq-099",
    number: 99,
    refQuestionId: "javascript-medium-080",
    topic: "Promises & Async JS",
    question: "Why use a concurrency-limited worker pool instead of `Promise.all(urls.map(fetch))` for 5,000 URLs?",
    language: "javascript",
    options: [
      "`Promise.all` only accepts up to 100 Promises",
      "Firing 5,000 simultaneous requests overwhelms browser connection limits and backend rate limits",
      "`Promise.all` runs requests sequentially",
      "`Promise.all` drops failed responses silently"
    ],
    correctIndex: 1,
    explanation: "Bounded concurrency keeps throughput high while avoiding socket exhaustion and rate-limit errors."
  },
  {
    id: "javascript-medium-mcq-100",
    number: 100,
    refQuestionId: "javascript-medium-097",
    topic: "Lexical Scope & Closures",
    question: "In an `EventEmitter`, what is the advantage of having `.on(event, fn)` return `() => this.off(event, fn)`?",
    language: "javascript",
    options: [
      "It automatically runs `fn` once",
      "It converts events into Promises",
      "It gives callers a convenient unsubscribe closure without storing the callback reference separately",
      "It prevents `emit()` from running synchronously"
    ],
    correctIndex: 2,
    explanation: "Returning a cleanup closure makes unsubscribing in hooks or lifecycle methods concise and avoids mismatched listener references."
  }
];
