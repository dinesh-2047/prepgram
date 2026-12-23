export const QUESTIONS = [
  {
    id: "javascript-medium-001",
    number: 1,
    topic: "Hoisting & Execution Context",
    question: "What happens during the Creation Phase versus the Execution Phase of a JavaScript Execution Context?",
    answer: "Every function call or script enters a two-phase execution context lifecycle. In the Creation Phase, the engine sets up the Lexical Environment and Variable Environment, allocates memory for declared variables and functions (hoisting), determines the outer lexical reference, and binds `this`. In the Execution Phase, code runs line by line, assigning values and invoking functions.",
    language: "javascript",
    keyTakeaway: "Hoisting is a consequence of the Creation Phase allocating bindings before any line executes."
  },
  {
    id: "javascript-medium-002",
    number: 2,
    topic: "Hoisting & Execution Context",
    question: "What is the Temporal Dead Zone (TDZ), and which declarations are subject to it?",
    answer: "`let`, `const`, `class` declarations, and default function parameters are hoisted to the top of their block/scope, but remain **uninitialized** from the start of the block until the line of declaration executes. This span is the Temporal Dead Zone; reading or writing the binding inside the TDZ throws a `ReferenceError`.",
    code: `console.log(typeof x); // ReferenceError: Cannot access 'x' before initialization
let x = 10;`,
    language: "javascript",
    keyTakeaway: "Even `typeof` throws a `ReferenceError` on a `let`/`const`/`class` variable inside its Temporal Dead Zone."
  },
  {
    id: "javascript-medium-003",
    number: 3,
    topic: "Hoisting & Execution Context",
    question: "How does hoisting differ among `function` declarations, `var` function expressions, and `const` arrow functions?",
    answer: "Function declarations hoist both the identifier and the function body, allowing calls before their line. `var fn = function() {}` hoists `fn` initialized to `undefined` (calling it early throws `TypeError: fn is not a function`). `const fn = () => {}` places `fn` in the TDZ (calling it early throws `ReferenceError`).",
    code: `sayHi(); // "Hi"
function sayHi() { console.log("Hi"); }

// sayVar(); // TypeError: sayVar is not a function
var sayVar = function() {};

// sayConst(); // ReferenceError: Cannot access 'sayConst' before initialization
const sayConst = () => {};`,
    language: "javascript",
    keyTakeaway: "Early calls to `var` function expressions throw `TypeError`, whereas `let`/`const` expressions throw `ReferenceError`."
  },
  {
    id: "javascript-medium-004",
    number: 4,
    topic: "Hoisting & Execution Context",
    question: "How does TDZ interact with default function parameters?",
    answer: "Default parameters are evaluated left to right in their own parameter scope, and each parameter is in the TDZ until initialized. Referencing a later parameter inside an earlier parameter's default value throws a `ReferenceError`.",
    code: `function broken(a = b, b = 2) {
  return a + b;
}
// broken(); // ReferenceError: Cannot access 'b' before initialization

function working(a = 2, b = a * 3) {
  return a + b;
}
console.log(working()); // 8`,
    language: "javascript",
    keyTakeaway: "Default parameters can reference earlier parameters, never later ones due to parameter-scope TDZ."
  },
  {
    id: "javascript-medium-005",
    number: 5,
    topic: "Hoisting & Execution Context",
    question: "What happens when a function declaration and a `var` declaration share the same name in the same scope?",
    answer: "During hoisting, function declarations take precedence over `var` declarations when initializing the binding. However, if the `var` statement later executes an assignment at runtime, that assignment overwrites the function.",
    code: `console.log(typeof foo); // "function"
var foo = "string value";
function foo() {}
console.log(typeof foo); // "string"`,
    language: "javascript",
    keyTakeaway: "Function declarations hoist above `var`, but runtime `var` assignments still overwrite the binding when reached."
  },
  {
    id: "javascript-medium-006",
    number: 6,
    topic: "Hoisting & Execution Context",
    question: "What is the Call Stack, and what causes a `RangeError: Maximum call stack size exceeded`?",
    answer: "The Call Stack is a LIFO (Last-In, First-Out) data structure tracking active Execution Contexts. Calling a function pushes a frame onto the stack; returning pops it off. Unbounded recursion (missing or unreachable base case) pushes frames until the engine's stack memory limit is reached, throwing a `RangeError`.",
    code: `function recurse(n) {
  if (n <= 0) return 0; // Base case prevents stack overflow
  return n + recurse(n - 1);
}`,
    language: "javascript",
    keyTakeaway: "Every synchronous function invocation occupies a stack frame until it returns."
  },
  {
    id: "javascript-medium-007",
    number: 7,
    topic: "Hoisting & Execution Context",
    question: "Why does `let x = x` inside a block throw a `ReferenceError` even when an outer `x` exists?",
    answer: "The inner `let x` creates a block-scoped binding that shadows the outer `x` for the entire block. Because the initializer expression on the right-hand side (`= x`) is evaluated inside that block while inner `x` is still in its TDZ, it attempts to read the uninitialized inner `x` and throws a `ReferenceError`.",
    code: `let x = 10;
{
  // let x = x + 1; // ReferenceError: Cannot access 'x' before initialization
}`,
    language: "javascript",
    keyTakeaway: "Inner `let`/`const` bindings shadow outer variables from the start of the block, putting the RHS in the TDZ."
  },
  {
    id: "javascript-medium-008",
    number: 8,
    topic: "Hoisting & Execution Context",
    question: "How are `class` declarations hoisted in ES6?",
    answer: "Just like `let` and `const`, `class` declarations and `class` expressions are hoisted to the top of their block scope but remain uninitialized in the Temporal Dead Zone until the `class` definition is evaluated. You cannot instantiate a class before its declaration line.",
    code: `// const p = new Person(); // ReferenceError
class Person {
  constructor(name) { this.name = name; }
}`,
    language: "javascript",
    keyTakeaway: "Unlike `function` declarations, `class` declarations cannot be instantiated before their declaration line."
  },
  {
    id: "javascript-medium-009",
    number: 9,
    topic: "Hoisting & Execution Context",
    question: "What is the scope of a named function expression (`const f = function myFn() {}`)?",
    answer: "In a named function expression, the name `myFn` is only bound inside the function's own body (useful for self-recursion and clearer stack traces) and is NOT accessible in the enclosing outer scope.",
    code: `const factorial = function fact(n) {
  return n <= 1 ? 1 : n * fact(n - 1);
};
console.log(factorial(4)); // 24
// console.log(typeof fact); // "undefined" in outer scope`,
    language: "javascript",
    keyTakeaway: "Named function expressions bind their internal name exclusively inside the function body."
  },
  {
    id: "javascript-medium-010",
    number: 10,
    topic: "Hoisting & Execution Context",
    question: "How does `globalThis` solve cross-environment global object access?",
    answer: "Different JS runtimes historically used different names for the global object: `window` in browsers, `self` in Web Workers, and `global` in Node.js. `globalThis` (ES2020) provides a single standard reference to the global object across all environments.",
    code: `console.log(typeof globalThis); // "object" in browser, worker, and Node.js`,
    language: "javascript",
    keyTakeaway: "Use `globalThis` when writing portable code that must access the global object in browsers, workers, and Node."
  },
  {
    id: "javascript-medium-011",
    number: 11,
    topic: "Lexical Scope & Closures",
    question: "What is lexical (static) scope in JavaScript?",
    answer: "Lexical scope means a variable's accessibility is determined by where functions and blocks are written in the source code at authoring time—not by where the function is called at runtime (which would be dynamic scope). Inner scopes can resolve variables from outer scopes via the scope chain.",
    code: `const x = "global";
function outer() {
  const x = "outer";
  return function inner() { console.log(x); };
}
const fn = outer();
fn(); // Always logs "outer", regardless of where fn() is invoked`,
    language: "javascript",
    keyTakeaway: "Functions resolve free variables based on where they were defined, not where they are called."
  },
  {
    id: "javascript-medium-012",
    number: 12,
    topic: "Lexical Scope & Closures",
    question: "What is a closure, and what does it actually capture?",
    answer: "A closure is the combination of a function and the lexical environment within which that function was declared. Crucially, a closure captures live **bindings (references to variables)** in outer scopes—not frozen snapshots of their values—so mutations to those outer variables remain visible to the closure.",
    code: `function createCounter(start = 0) {
  let count = start;
  return {
    inc: () => ++count,
    get: () => count
  };
}
const c = createCounter(5);
c.inc();
console.log(c.get()); // 6`,
    language: "javascript",
    keyTakeaway: "Closures retain live references to outer lexical bindings, enabling encapsulated state even after the outer function returns."
  },
  {
    id: "javascript-medium-013",
    number: 13,
    topic: "Lexical Scope & Closures",
    question: "Explain the classic `for (var i = 0; ...)` + `setTimeout` closure bug and how `let` fixes it.",
    answer: "With `var i`, there is only ONE shared function-scoped `i` binding across all loop iterations. By the time the `setTimeout` callbacks run after the loop finishes, `i` is `3`, so all callbacks log `3`. With `let i`, JavaScript creates a fresh block-scoped binding for every single iteration, so each callback closes over its own `i`.",
    code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 0); // 3, 3, 3
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let:", j), 0); // 0, 1, 2
}`,
    language: "javascript",
    keyTakeaway: "`let` inside a `for` loop header allocates a fresh per-iteration binding for closures."
  },
  {
    id: "javascript-medium-014",
    number: 14,
    topic: "Lexical Scope & Closures",
    question: "How do closures enable data privacy and the Module Pattern?",
    answer: "Variables declared inside a factory function or IIFE cannot be accessed directly from outside. Only the methods returned in the public API object retain closure access to those private variables, enforcing encapsulation without exposing mutable state directly.",
    code: `function createBankAccount(initial) {
  let balance = initial; // private via closure
  return {
    deposit(amount) { if (amount > 0) balance += amount; },
    getBalance() { return balance; }
  };
}
const acct = createBankAccount(100);
acct.deposit(50);
console.log(acct.getBalance()); // 150`,
    language: "javascript",
    keyTakeaway: "Closures provide true runtime privacy for state exposed only through controlled methods."
  },
  {
    id: "javascript-medium-015",
    number: 15,
    topic: "Lexical Scope & Closures",
    question: "Implement a `once(fn)` higher-order function using closures.",
    answer: "`once(fn)` wraps `fn` so it executes at most one time. A closed-over `called` boolean and `result` cache ensure subsequent invocations skip calling `fn` and return the memoized initial return value.",
    code: `function once(fn) {
  let called = false;
  let result;
  return function(...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}`,
    language: "javascript",
    keyTakeaway: "Preserve `this` via `fn.apply(this, args)` when writing higher-order wrapper utilities like `once`."
  },
  {
    id: "javascript-medium-016",
    number: 16,
    topic: "Lexical Scope & Closures",
    question: "How can closures inadvertently cause memory retention or leaks?",
    answer: "Because a closure holds a reference to its parent Lexical Environment, any large object referenced inside the same scope (or shared across sibling closures created in the same outer scope in some engines) stays alive in memory as long as the returned closure remains reachable.",
    code: `function attachHandler() {
  const hugeData = new Array(1_000_000).fill("x");
  // If an inner closure references hugeData (or shares scope with one that does),
  // hugeData stays pinned until the handler is removed.
  return () => console.log(hugeData.length);
}`,
    language: "javascript",
    keyTakeaway: "Null out unneeded large references or avoid capturing heavy objects inside long-lived closures."
  },
  {
    id: "javascript-medium-017",
    number: 17,
    topic: "Lexical Scope & Closures",
    question: "What is stale closure in UI frameworks like React or long-lived callbacks?",
    answer: "A stale closure happens when an async callback, timer, or effect closes over an older render's variable or primitive snapshot (`count = 0`) and never sees updated values created in newer invocations (`count = 1`). Using functional updaters (`setCount(c => c + 1)`) or mutable refs solves stale closures.",
    code: `function setupLogger(getValue) {
  // Passing a getter/ref avoids capturing a stale primitive value
  setInterval(() => console.log(getValue()), 1000);
}`,
    language: "javascript",
    keyTakeaway: "Stale closures occur when a callback references an outdated binding from an earlier execution instead of reading fresh state."
  },
  {
    id: "javascript-medium-018",
    number: 18,
    topic: "Lexical Scope & Closures",
    question: "How do function factories use closures to create specialized functions?",
    answer: "A function factory takes configuration arguments, stores them in its lexical scope, and returns a customized function that uses those closed-over parameters whenever invoked.",
    code: `const makeMultiplier = factor => value => value * factor;
const triple = makeMultiplier(3);
console.log(triple(10)); // 30`,
    language: "javascript",
    keyTakeaway: "Function factories pair configuration with behavior via closures, reducing boilerplate."
  },
  {
    id: "javascript-medium-019",
    number: 19,
    topic: "this Binding",
    question: "What are the four rules that determine the value of `this` for a regular function call?",
    answer: "In order of highest to lowest precedence: (1) **`new` binding**: `new Fn()` binds `this` to the newly created object. (2) **Explicit binding**: `fn.call(obj)`, `apply`, or `bind` sets `this` to `obj`. (3) **Implicit binding**: `obj.fn()` sets `this` to `obj`. (4) **Default binding**: standalone `fn()` sets `this` to `undefined` in strict mode or `globalThis` in sloppy mode.",
    code: `const user = {
  name: "Ava",
  greet() { return this.name; }
};
console.log(user.greet()); // "Ava" (implicit binding)
const detached = user.greet;
// detached(); // TypeError in strict mode (this is undefined)`,
    language: "javascript",
    keyTakeaway: "For regular functions, `this` is determined dynamically at the call site, with precedence `new > explicit > implicit > default`."
  },
  {
    id: "javascript-medium-020",
    number: 20,
    topic: "this Binding",
    question: "How does `this` work inside arrow functions, and can you change it with `.call()` or `.bind()`?",
    answer: "Arrow functions do NOT have their own `this` binding. Instead, they capture `this` lexically from their nearest enclosing non-arrow scope at definition time. Calling `.call()`, `.apply()`, or `.bind()` on an arrow function has NO effect on its `this`.",
    code: `const team = {
  name: "Core",
  members: ["Li", "Sam"],
  list() {
    return this.members.map(m => \`\${m} (\${this.name})\`);
  }
};
console.log(team.list()); // ["Li (Core)", "Sam (Core)"]`,
    language: "javascript",
    keyTakeaway: "Arrow functions inherit `this` lexically and permanently ignore `.call()`, `.apply()`, and `.bind()`."
  },
  {
    id: "javascript-medium-021",
    number: 21,
    topic: "this Binding",
    question: "Why should you avoid defining object methods or prototype methods as arrow functions?",
    answer: "Because an arrow function captures `this` from the surrounding scope where the object literal or class body is evaluated (often `undefined` in modules or `window`), `this` inside an arrow method on a plain object will NOT point to the object itself.",
    code: `const counter = {
  value: 0,
  badInc: () => { this.value++; }, // this is NOT counter!
  goodInc() { this.value++; }
};`,
    language: "javascript",
    keyTakeaway: "Use regular method shorthand for object methods, and use arrow functions for inner callbacks that need the enclosing method's `this`."
  },
  {
    id: "javascript-medium-022",
    number: 22,
    topic: "this Binding",
    question: "What is the difference between `call()`, `apply()`, and `bind()`?",
    answer: "`fn.call(thisArg, a, b)` invokes `fn` immediately with `this = thisArg` and comma-separated arguments. `fn.apply(thisArg, [a, b])` invokes `fn` immediately with arguments passed as an array. `fn.bind(thisArg, a)` does NOT invoke `fn`; it returns a new permanently bound function with `this` (and optional leading arguments) preset.",
    code: `function intro(role, city) {
  return \`\${this.name}: \${role} in \${city}\`;
}
const person = { name: "Maya" };
console.log(intro.call(person, "Eng", "NYC"));
console.log(intro.apply(person, ["Eng", "NYC"]));
const boundIntro = intro.bind(person, "Eng");
console.log(boundIntro("SF"));`,
    language: "javascript",
    keyTakeaway: "`call` and `apply` invoke immediately; `bind` returns a new reusable bound function."
  },
  {
    id: "javascript-medium-023",
    number: 23,
    topic: "this Binding",
    question: "What happens if you pass a bound function to `new` (e.g., `new (Fn.bind(obj))()`) or call `.bind()` twice?",
    answer: "Calling `.bind()` twice cannot override the first `this` binding—the first `bind` wins. However, invoking a bound function with `new` DOES override the bound `this`: `new` creates a fresh instance and binds `this` to that instance while still forwarding any partially applied arguments from `bind`.",
    code: `function Box(a, b) {
  this.sum = a + b;
}
const BoundBox = Box.bind({ sum: 999 }, 10);
const instance = new BoundBox(5);
console.log(instance.sum); // 15 (new overrides bound this, keeps arg 10)`,
    language: "javascript",
    keyTakeaway: "`new` takes higher precedence than `bind()`, while consecutive `.bind()` calls ignore subsequent `thisArg`s."
  },
  {
    id: "javascript-medium-024",
    number: 24,
    topic: "this Binding",
    question: "How do you fix 'lost `this`' when passing a class method as a callback (e.g. to `setTimeout` or an event listener)?",
    answer: "Passing `obj.method` as a bare reference detaches `obj`, so `this` becomes `undefined` when invoked. Fix it by (1) wrapping in an arrow callback `() => obj.method()`, (2) binding in the constructor `this.method = this.method.bind(this)`, or (3) defining the class field as an arrow function `method = () => {}`.",
    code: `class Timer {
  seconds = 0;
  tick = () => { this.seconds++; }; // Bound per instance
}
const t = new Timer();
setTimeout(t.tick, 10); // Works without losing 'this'`,
    language: "javascript",
    keyTakeaway: "Bind methods in the constructor, wrap callbacks in arrow functions, or use arrow class fields for event/timer handlers."
  },
  {
    id: "javascript-medium-025",
    number: 25,
    topic: "this Binding",
    question: "How can you implement a basic polyfill for `Function.prototype.bind`?",
    answer: "A `bind` polyfill captures the target function (`this`), `context`, and preset `boundArgs` in a closure, then returns a wrapper function that checks whether it was called with `new` (`this instanceof boundFn`) and uses `apply` to combine `boundArgs` with runtime `args`.",
    code: `Function.prototype.myBind = function(context, ...boundArgs) {
  const fn = this;
  return function boundFn(...args) {
    const target = this instanceof boundFn ? this : context;
    return fn.apply(target, [...boundArgs, ...args]);
  };
};`,
    language: "javascript",
    keyTakeaway: "A complete `bind` implementation supports partial application and preserves `new` constructor behavior."
  },
  {
    id: "javascript-medium-026",
    number: 26,
    topic: "Prototypes & Classes",
    question: "What is the difference between `[[Prototype]]` (`Object.getPrototypeOf`) and a constructor function's `.prototype` property?",
    answer: "Every object has an internal `[[Prototype]]` link (inspected via `Object.getPrototypeOf(obj)` or legacy `__proto__`) used for property lookup delegation. In contrast, `.prototype` is a property on constructor functions (and classes) that becomes the `[[Prototype]]` of instances created via `new Constructor()`.",
    code: `function Dog(name) { this.name = name; }
const d = new Dog("Rex");
console.log(Object.getPrototypeOf(d) === Dog.prototype); // true`,
    language: "javascript",
    keyTakeaway: "`Object.getPrototypeOf(instance)` points to `Constructor.prototype`."
  },
  {
    id: "javascript-medium-027",
    number: 27,
    topic: "Prototypes & Classes",
    question: "How does JavaScript's prototype chain lookup and property shadowing work?",
    answer: "When reading `obj.prop`, the engine checks `obj`'s own properties first. If absent, it walks up `[[Prototype]]` recursively until it finds `prop` or reaches `null` (returning `undefined`). Writing `obj.prop = val`, however, creates or updates an **own** property on `obj`, shadowing any inherited property of the same name without mutating the prototype.",
    code: `const proto = { role: "viewer" };
const user = Object.create(proto);
user.role = "admin"; // Shadows proto.role on user only
console.log(user.role, proto.role); // "admin", "viewer"`,
    language: "javascript",
    keyTakeaway: "Reads walk up the prototype chain; assignments normally write directly onto the receiver object (shadowing)."
  },
  {
    id: "javascript-medium-028",
    number: 28,
    topic: "Prototypes & Classes",
    question: "What exactly does the `new` operator do step by step when invoking `new Fn(args)`?",
    answer: "1. Creates a brand-new empty plain object. 2. Sets its `[[Prototype]]` to `Fn.prototype`. 3. Executes `Fn` with `this` bound to that new object. 4. Returns the new object automatically, unless `Fn` explicitly returns a non-primitive object (in which case that returned object wins).",
    code: `function createInstance(Ctor, ...args) {
  const obj = Object.create(Ctor.prototype);
  const res = Ctor.apply(obj, args);
  return res !== null && (typeof res === "object" || typeof res === "function") ? res : obj;
}`,
    language: "javascript",
    keyTakeaway: "`new` links prototype, binds `this` to a fresh object, and returns it unless the constructor returns another object."
  },
  {
    id: "javascript-medium-029",
    number: 29,
    topic: "Prototypes & Classes",
    question: "Why would you use `Object.create(null)` instead of `{}`?",
    answer: "`Object.create(null)` creates a pure dictionary object with NO prototype (`[[Prototype]] === null`). It inherits none of `Object.prototype`'s keys (`toString`, `hasOwnProperty`, `__proto__`), making it immune to key collisions and prototype-pollution lookups when storing arbitrary user keys.",
    code: `const dict = Object.create(null);
dict["toString"] = "safe value";
console.log(Object.getPrototypeOf(dict)); // null`,
    language: "javascript",
    keyTakeaway: "`Object.create(null)` creates a clean dictionary with zero inherited properties."
  },
  {
    id: "javascript-medium-030",
    number: 30,
    topic: "Prototypes & Classes",
    question: "How do ES6 `class` and `extends` relate to prototypal inheritance, and what differences exist?",
    answer: "ES6 `class` is mostly syntactic sugar over prototype-based constructors, placing methods on `ClassName.prototype` and setting up prototype chains via `extends` (both instance prototype and constructor prototype for static inheritance). Key differences: class bodies always run in strict mode, methods are non-enumerable, and calling a class without `new` throws a `TypeError`.",
    code: `class Animal {
  speak() { return "..."; }
}
class Cat extends Animal {
  speak() { return "Meow"; }
}
console.log(Object.getPrototypeOf(Cat.prototype) === Animal.prototype); // true`,
    language: "javascript",
    keyTakeaway: "`extends` wires up both instance prototype delegation and static method inheritance cleanly."
  },
  {
    id: "javascript-medium-031",
    number: 31,
    topic: "Prototypes & Classes",
    question: "Why must `super()` be called before accessing `this` inside a subclass constructor?",
    answer: "Unlike ES5 constructors where `this` is allocated by the subclass before calling the parent, in ES6 derived classes (`extends`), the base class constructor allocates and initializes `this`. Accessing `this` before `super()` throws a `ReferenceError: Must call super constructor in derived class before accessing 'this'`.",
    code: `class Base { constructor(id) { this.id = id; } }
class Sub extends Base {
  constructor(id, name) {
    super(id); // Must come before any use of 'this'
    this.name = name;
  }
}`,
    language: "javascript",
    keyTakeaway: "In derived classes, `super()` initializes `this` and must precede any `this` access in `constructor`."
  },
  {
    id: "javascript-medium-032",
    number: 32,
    topic: "Prototypes & Classes",
    question: "How do private class fields (`#field`) work compared to underscore conventions (`_field`)?",
    answer: "Underscore prefixes (`_secret`) are merely naming conventions and remain publicly readable/mutable. ES2022 `#field` and `#method()` declarations enforce hard engine-level encapsulation: accessing `instance.#field` from outside the class body throws a `SyntaxError`, and private fields do not appear in `Object.keys()` or `JSON.stringify()`.",
    code: `class Vault {
  #pin;
  constructor(pin) { this.#pin = pin; }
  verify(input) { return this.#pin === input; }
}
const v = new Vault(1234);
console.log(v.verify(1234)); // true
// console.log(v.#pin); // SyntaxError`,
    language: "javascript",
    keyTakeaway: "`#` private fields provide true language-enforced privacy, unlike `_` naming conventions."
  },
  {
    id: "javascript-medium-033",
    number: 33,
    topic: "Prototypes & Classes",
    question: "How does the `instanceof` operator work under the hood?",
    answer: "`obj instanceof Ctor` walks `obj`'s prototype chain (`Object.getPrototypeOf`) to check whether `Ctor.prototype` appears anywhere on it (unless customized via `Symbol.hasInstance`). Because it relies on prototype identity, `instanceof` can fail across realms (like iframes) or if `Ctor.prototype` is replaced.",
    code: `class Car {}
const c = new Car();
console.log(c instanceof Car); // true
console.log(c instanceof Object); // true`,
    language: "javascript",
    keyTakeaway: "`instanceof` checks if `Constructor.prototype` exists anywhere in the object's prototype chain."
  },
  {
    id: "javascript-medium-034",
    number: 34,
    topic: "Prototypes & Classes",
    question: "What are `static` methods, `static` fields, and `static` initialization blocks in ES classes?",
    answer: "`static` properties and methods belong to the class constructor itself (`MyClass.create()`), not to instances (`new MyClass().create` is `undefined`). ES2022 also supports `static { ... }` initialization blocks for complex one-time static setup with access to private static fields.",
    code: `class Config {
  static version = "1.0";
  static isSupported(v) { return v === this.version; }
}
console.log(Config.isSupported("1.0")); // true`,
    language: "javascript",
    keyTakeaway: "`static` members live on the constructor function rather than on `Class.prototype`."
  },
  {
    id: "javascript-medium-035",
    number: 35,
    topic: "Prototypes & Classes",
    question: "Why should you prefer composition over deep inheritance hierarchies in JavaScript?",
    answer: "Deep `extends` hierarchies create rigid parent-child coupling (the fragile base class problem) and make single-inheritance sharing awkward when classes need multiple capabilities. Composition—combining small single-purpose functions or mixin objects (`Object.assign` or delegating fields)—keeps behavior modular and easy to refactor.",
    language: "javascript",
    keyTakeaway: "Favor small composable behaviors over deep class inheritance trees."
  },
  {
    id: "javascript-medium-036",
    number: 36,
    topic: "Promises & Async JS",
    question: "What are the three states of a Promise, and what does 'settled' mean?",
    answer: "A Promise starts in `pending` and can transition once—permanently—to either `fulfilled` (resolved with a value) or `rejected` (failed with a reason). Once it is no longer `pending` (either fulfilled or rejected), it is called **settled** and its state/value can never change again.",
    code: `const p = new Promise((resolve, reject) => {
  resolve("done");
  reject(new Error("ignored")); // Ignored: already settled
});`,
    language: "javascript",
    keyTakeaway: "A Promise transitions at most once from `pending` to `fulfilled` or `rejected`."
  },
  {
    id: "javascript-medium-037",
    number: 37,
    topic: "Promises & Async JS",
    question: "Is the executor function passed to `new Promise((resolve, reject) => ...)` synchronous or asynchronous?",
    answer: "The executor function itself runs **synchronously** and immediately when `new Promise(...)` is called. Only the `.then()`, `.catch()`, and `.finally()` callbacks attached to the Promise are scheduled asynchronously as microtasks.",
    code: `console.log("1");
new Promise(res => {
  console.log("2"); // Synchronous!
  res();
}).then(() => console.log("4")); // Microtask!
console.log("3");
// Logs: 1, 2, 3, 4`,
    language: "javascript",
    keyTakeaway: "The `new Promise` executor runs immediately and synchronously; `.then`/`.catch` callbacks run asynchronously as microtasks."
  },
  {
    id: "javascript-medium-038",
    number: 38,
    topic: "Promises & Async JS",
    question: "How does Promise chaining work when `.then()` returns a value, returns another Promise, or throws an error?",
    answer: "Every `.then()` returns a new Promise. If the callback returns a plain value `v`, the new Promise fulfills with `v`. If it returns a Promise `p2`, the outer Promise adopts `p2`'s state and value. If the callback throws an error, the returned Promise rejects with that error and skips to the next `.catch()`.",
    code: `Promise.resolve(2)
  .then(n => n * 3)          // fulfills with 6
  .then(n => Promise.resolve(n + 4)) // fulfills with 10
  .then(() => { throw new Error("boom"); })
  .catch(err => err.message); // recovers with "boom"`,
    language: "javascript",
    keyTakeaway: "`.then()` always returns a new Promise, unwrapping nested Promises and forwarding thrown errors down the chain."
  },
  {
    id: "javascript-medium-039",
    number: 39,
    topic: "Promises & Async JS",
    question: "Compare `Promise.all`, `Promise.allSettled`, `Promise.race`, and `Promise.any`.",
    answer: "`Promise.all(list)` fulfills with an array of values when ALL succeed, or rejects immediately on the first rejection (fail-fast). `Promise.allSettled(list)` waits for ALL to settle and returns `{ status, value | reason }` objects without rejecting. `Promise.race(list)` settles with the first Promise to either fulfill OR reject. `Promise.any(list)` fulfills with the first fulfillment, rejecting with `AggregateError` only if ALL reject.",
    code: `const results = await Promise.allSettled([
  Promise.resolve("ok"),
  Promise.reject("fail")
]);
// [{ status: "fulfilled", value: "ok" }, { status: "rejected", reason: "fail" }]`,
    language: "javascript",
    keyTakeaway: "Use `all` for fail-fast all-or-nothing, `allSettled` for partial outcomes, `race` for timeouts, and `any` for first success."
  },
  {
    id: "javascript-medium-040",
    number: 40,
    topic: "Promises & Async JS",
    question: "What is the difference between `.then(onFulfilled, onRejected)` and `.then(onFulfilled).catch(onRejected)`?",
    answer: "In `.then(ok, err)`, `err` ONLY catches rejections from the original Promise—if `ok` itself throws an error, `err` will NOT catch it! In `.then(ok).catch(err)`, `.catch()` sits downstream in the chain and catches rejections from both the original Promise AND errors thrown inside `ok`.",
    code: `Promise.resolve("data")
  .then(
    () => { throw new Error("handler bug"); },
    () => console.log("Missed!") // Does NOT catch handler bug
  )
  .catch(e => console.log("Caught:", e.message));`,
    language: "javascript",
    keyTakeaway: "Prefer `.then(...).catch(...)` over the two-argument `.then(ok, err)` so handler errors are also caught."
  },
  {
    id: "javascript-medium-041",
    number: 41,
    topic: "Promises & Async JS",
    question: "How does `.finally()` behave in a Promise chain?",
    answer: "`.finally(cb)` runs when the Promise settles regardless of fulfillment or rejection, receiving no arguments. It transparently passes through the previous fulfillment value or rejection reason—unless `.finally`'s callback itself throws or returns a rejected Promise.",
    code: `Promise.resolve(42)
  .finally(() => console.log("Cleanup"))
  .then(v => console.log(v)); // Still logs 42`,
    language: "javascript",
    keyTakeaway: "`.finally()` executes cleanup without altering the resolved value or rejection error flowing through."
  },
  {
    id: "javascript-medium-042",
    number: 42,
    topic: "Promises & Async JS",
    question: "How do you convert a Node-style error-first callback function into a Promise?",
    answer: "Wrap the callback call in `new Promise((resolve, reject) => ...)` and call `reject(err)` when `err` is truthy or `resolve(data)` otherwise. (In Node.js built-ins, `util.promisify(fn)` automates this.)",
    code: `const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const readPromisified = (path, fn) => new Promise((resolve, reject) => {
  fn(path, (err, data) => err ? reject(err) : resolve(data));
});`,
    language: "javascript",
    keyTakeaway: "Promisifying wraps callback-based APIs inside `new Promise` so they integrate cleanly with `async/await`."
  },
  {
    id: "javascript-medium-043",
    number: 43,
    topic: "Promises & Async JS",
    question: "What does `Promise.withResolvers()` (ES2024) provide?",
    answer: "`Promise.withResolvers()` returns `{ promise, resolve, reject }` directly without needing to extract `resolve` and `reject` from inside a `new Promise` constructor callback—ideal for deferred patterns, event bridges, or stream controllers.",
    code: `const { promise, resolve, reject } = Promise.withResolvers();
setTimeout(() => resolve("ready"), 50);
console.log(await promise); // "ready"`,
    language: "javascript",
    keyTakeaway: "`Promise.withResolvers()` eliminates the boilerplate of hoisting `resolve`/`reject` out of `new Promise`."
  },
  {
    id: "javascript-medium-044",
    number: 44,
    topic: "Promises & Async JS",
    question: "What does an `async` function always return, even if you return a primitive value?",
    answer: "An `async` function ALWAYS returns a `Promise`. If you return a non-Promise value `x`, JavaScript wraps it in `Promise.resolve(x)`. If an error is thrown synchronously inside an `async` function, it returns a rejected Promise rather than throwing synchronously to the caller.",
    code: `async function getNumber() {
  return 7;
}
console.log(getNumber() instanceof Promise); // true
getNumber().then(v => console.log(v)); // 7`,
    language: "javascript",
    keyTakeaway: "`async` functions always return a Promise; thrown errors become rejected Promises."
  },
  {
    id: "javascript-medium-045",
    number: 45,
    topic: "Promises & Async JS",
    question: "What is the common performance mistake with sequential `await` calls, and how do you parallelize independent requests?",
    answer: "Awaiting two independent `fetch` calls one after another (`const a = await fetchA(); const b = await fetchB();`) runs them serially, doubling total latency. Start both Promises first and await them concurrently with `Promise.all([fetchA(), fetchB()])`.",
    code: `// Sequential (slow: t1 + t2)
// const u = await fetchUser();
// const p = await fetchPosts();

// Concurrent (fast: max(t1, t2))
const [user, posts] = await Promise.all([fetchUser(), fetchPosts()]);`,
    language: "javascript",
    keyTakeaway: "Use `Promise.all()` (or `Promise.allSettled()`) whenever multiple `await` operations do not depend on each other."
  },
  {
    id: "javascript-medium-046",
    number: 46,
    topic: "Promises & Async JS",
    question: "Why does `return await promise` inside a `try...catch` behave differently from `return promise`?",
    answer: "If you write `return promise` inside a `try` block, the function immediately returns the pending Promise and exits `try...catch`—so if `promise` later rejects, the local `catch` block will NOT catch it! Writing `return await promise` suspends inside `try` until `promise` settles, allowing `catch` to intercept rejections.",
    code: `async function safeFetch(url) {
  try {
    return await fetch(url); // Rejection IS caught below
  } catch (err) {
    return null;
  }
}`,
    language: "javascript",
    keyTakeaway: "Always use `return await` inside `try...catch` when you expect the `catch` block to handle rejections from that returned Promise."
  },
  {
    id: "javascript-medium-047",
    number: 47,
    topic: "Promises & Async JS",
    question: "Why shouldn't you pass an `async` callback to `Array.prototype.forEach()`?",
    answer: "`Array.prototype.forEach()` ignores the Promise returned by an `async` callback and never awaits it, so the surrounding code continues before the async iterations finish, and errors may become unhandled rejections. Use `for...of` with `await` for sequential iteration, or `Promise.all(arr.map(...))` for concurrent iteration.",
    code: `// Sequential async loop:
for (const id of ids) {
  await processItem(id);
}
// Concurrent async batch:
await Promise.all(ids.map(id => processItem(id)));`,
    language: "javascript",
    keyTakeaway: "Never use `async` with `forEach`; use `for...of` for serial `await` or `Promise.all(arr.map(...))` for parallel."
  },
  {
    id: "javascript-medium-048",
    number: 48,
    topic: "Promises & Async JS",
    question: "What happens when you `await` a non-Promise value or a custom 'thenable' object?",
    answer: "If you `await` a plain value (e.g. `await 42`), JavaScript wraps it in `Promise.resolve(42)` and still suspends the rest of the `async` function until the microtask queue runs. If you `await` any object with a `.then(resolve, reject)` method (a 'thenable'), `await` invokes that `.then` method just like a native Promise.",
    code: `const thenable = {
  then(resolve) { resolve("from thenable"); }
};
async function run() {
  console.log(await thenable); // "from thenable"
}
run();`,
    language: "javascript",
    keyTakeaway: "`await` always yields to the microtask queue—even for primitives—and recognizes any duck-typed `.then()` object."
  },
  {
    id: "javascript-medium-049",
    number: 49,
    topic: "Promises & Async JS",
    question: "What is Top-Level `await` in ES Modules, and what caveat does it introduce?",
    answer: "In ES modules (`.mjs` or `type: \"module\"`), `await` can be used directly at module top level without an `async` wrapper, pausing execution of that module and any modules that statically import it until the awaited Promise settles. Caveat: top-level `await` blocks downstream module graph initialization, so avoid slow network awaits at module root unless truly required.",
    code: `// config.mjs
const res = await fetch("/config.json");
export const config = await res.json();`,
    language: "javascript",
    keyTakeaway: "Top-level `await` works in ES modules and delays dependent importers until the module finishes evaluating."
  },
  {
    id: "javascript-medium-050",
    number: 50,
    topic: "Promises & Async JS",
    question: "Why does `fetch()` NOT reject on HTTP 404 or 500 responses, and how should you check it?",
    answer: "`fetch()` only rejects on network failures, DNS errors, CORS blocks, or aborted requests. An HTTP 404 or 500 is still a valid HTTP response from the server, so `fetch` fulfills with `response.ok === false`. Always check `if (!res.ok) throw new Error(...)` before parsing JSON.",
    code: `async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return res.json();
}`,
    language: "javascript",
    keyTakeaway: "Always check `response.ok` (status 200–299) because `fetch` resolves on 4xx and 5xx HTTP errors."
  },
  {
    id: "javascript-medium-051",
    number: 51,
    topic: "DOM Events, Debounce & Throttle",
    question: "Explain the three phases of DOM event propagation: capturing, target, and bubbling.",
    answer: "When an event fires on a target element: (1) **Capturing phase**: the event travels down from `window` -> `document` -> ancestors toward the target (listeners with `{ capture: true }` fire here). (2) **Target phase**: listeners on `event.target` fire. (3) **Bubbling phase**: the event bubbles back up from target to `window` (default for `addEventListener`).",
    code: `parent.addEventListener("click", () => console.log("1. Capture"), { capture: true });
parent.addEventListener("click", () => console.log("2. Bubble"));`,
    language: "javascript",
    keyTakeaway: "DOM events travel down during capture and back up during bubbling; listeners default to the bubbling phase."
  },
  {
    id: "javascript-medium-052",
    number: 52,
    topic: "DOM Events, Debounce & Throttle",
    question: "What is Event Delegation, and what are its main benefits?",
    answer: "Event delegation attaches a single event listener to a common ancestor instead of attaching individual listeners to dozens or thousands of child elements. Inside the ancestor handler, `event.target.closest(selector)` identifies which child was interacted with. Benefits: far lower memory usage, cleaner setup, and automatic support for dynamically added children.",
    code: `document.querySelector("#todo-list").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action='delete']");
  if (!btn) return;
  btn.closest("li").remove();
});`,
    language: "javascript",
    keyTakeaway: "Use `e.target.closest(selector)` in a parent listener to implement clean, dynamic event delegation."
  },
  {
    id: "javascript-medium-053",
    number: 53,
    topic: "DOM Events, Debounce & Throttle",
    question: "How does `stopPropagation()` differ from `stopImmediatePropagation()`?",
    answer: "`stopPropagation()` prevents the event from continuing to ancestor/descendant elements, but other listeners attached to the **same** current element still execute. `stopImmediatePropagation()` both stops DOM propagation AND prevents any remaining listeners on the same element from running.",
    code: `btn.addEventListener("click", (e) => {
  e.stopImmediatePropagation();
});
btn.addEventListener("click", () => {
  // Never runs because of stopImmediatePropagation
});`,
    language: "javascript",
    keyTakeaway: "`stopImmediatePropagation()` also blocks sibling listeners registered on the exact same element."
  },
  {
    id: "javascript-medium-054",
    number: 54,
    topic: "DOM Events, Debounce & Throttle",
    question: "What is the difference between `debounce` and `throttle`, and when should you use each?",
    answer: "**Debounce** delays execution until `wait` milliseconds have elapsed *since the last event*—ideal for search autocomplete inputs or window resize recalculation. **Throttle** guarantees execution at most once every `interval` milliseconds during continuous events—ideal for scroll progress tracking, mousemove, or button spam prevention.",
    language: "javascript",
    keyTakeaway: "Debounce waits for a pause in activity; throttle limits execution to a steady maximum rate."
  },
  {
    id: "javascript-medium-055",
    number: 55,
    topic: "DOM Events, Debounce & Throttle",
    question: "Write a clean `debounce(fn, delay)` implementation in JavaScript.",
    answer: "Each invocation clears any pending timer stored in a closure and schedules a new `setTimeout` preserving both `this` and `args`. Optionally add a `.cancel()` method to clear pending timers on unmount.",
    code: `function debounce(fn, delay = 300) {
  let timerId;
  return function(...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn.apply(this, args), delay);
  };
}`,
    language: "javascript",
    keyTakeaway: "Debounce resets the timer on every call and forwards `this` and `args` via `fn.apply(this, args)`."
  },
  {
    id: "javascript-medium-056",
    number: 56,
    topic: "DOM Events, Debounce & Throttle",
    question: "Write a clean `throttle(fn, limit)` implementation in JavaScript.",
    answer: "A timestamp-based (or lock-flag) `throttle` executes `fn` immediately if enough time (`limit` ms) has elapsed since `lastRan`, and skips intermediate calls until the window expires. Combining leading + trailing timer ensures the final burst isn't dropped.",
    code: `function throttle(fn, limit = 200) {
  let inThrottle = false;
  return function(...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => { inThrottle = false; }, limit);
    }
  };
}`,
    language: "javascript",
    keyTakeaway: "Throttle enforces a cooldown period after execution so high-frequency events run at a bounded rate."
  },
  {
    id: "javascript-medium-057",
    number: 57,
    topic: "DOM Events, Debounce & Throttle",
    question: "What does `{ passive: true }` do in `addEventListener`, and why does it improve scroll performance?",
    answer: "Passing `{ passive: true }` promises the browser that the listener will NEVER call `event.preventDefault()`. Without it on `touchstart`/`wheel` events, the browser's compositor must wait for JS execution to finish before scrolling, causing jank. Passive listeners allow smooth asynchronous scrolling immediately.",
    code: `window.addEventListener("scroll", onScroll, { passive: true });`,
    language: "javascript",
    keyTakeaway: "Mark scroll, wheel, and touch listeners `{ passive: true }` whenever you don't call `preventDefault()`."
  },
  {
    id: "javascript-medium-058",
    number: 58,
    topic: "DOM Events, Debounce & Throttle",
    question: "How do `IntersectionObserver` and `MutationObserver` improve upon scroll polling and DOM mutation events?",
    answer: "`IntersectionObserver` asynchronously notifies you when a target element enters or exits the viewport (ideal for lazy-loading images or infinite scroll) without costly `getBoundingClientRect()` scroll handlers. `MutationObserver` asynchronously batches notifications of DOM tree/attribute changes, replacing deprecated synchronous Mutation Events.",
    code: `const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) console.log("Visible:", entry.target);
  }
});
observer.observe(document.querySelector("#sentinel"));`,
    language: "javascript",
    keyTakeaway: "Use `IntersectionObserver` for viewport visibility and `MutationObserver` for DOM changes without blocking layout."
  },
  {
    id: "javascript-medium-059",
    number: 59,
    topic: "DOM Events, Debounce & Throttle",
    question: "How do you dispatch a `CustomEvent` to communicate between decoupled DOM components?",
    answer: "Create an event with `new CustomEvent('name', { detail: payload, bubbles: true })` and call `element.dispatchEvent(event)`. Listeners read the attached data via `event.detail`.",
    code: `const evt = new CustomEvent("cart:updated", {
  detail: { count: 3 },
  bubbles: true
});
document.querySelector("#cart").dispatchEvent(evt);`,
    language: "javascript",
    keyTakeaway: "`CustomEvent` carries structured `detail` payloads and optionally bubbles up the DOM tree."
  },
  {
    id: "javascript-medium-060",
    number: 60,
    topic: "Map, Set, WeakMap & WeakSet",
    question: "When should you choose a `Map` over a plain JavaScript object `{}`?",
    answer: "Use `Map` when keys can be non-strings (objects, functions, numbers), when you need guaranteed insertion-order iteration without integer-key reordering, when you frequently add/delete keys, when you need an `O(1)` `.size` property, or when keys come from untrusted input (no `Object.prototype` collisions).",
    code: `const cache = new Map();
const userObj = { id: 1 };
cache.set(userObj, "admin");
console.log(cache.get(userObj), cache.size); // "admin", 1`,
    language: "javascript",
    keyTakeaway: "`Map` supports any key type, tracks `.size` in `O(1)`, and avoids prototype key collisions."
  },
  {
    id: "javascript-medium-061",
    number: 61,
    topic: "Map, Set, WeakMap & WeakSet",
    question: "How does `Map` and `Set` determine key/value equality?",
    answer: "Both `Map` and `Set` use the **`SameValueZero`** algorithm: it behaves like `===` except that `NaN` IS considered equal to `NaN` (so `NaN` only appears once in a `Set` or as a single `Map` key), and `+0` is considered equal to `-0`. Objects are compared strictly by reference.",
    code: `const s = new Set([NaN, NaN, +0, -0]);
console.log(s.size); // 2 (one NaN, one 0)`,
    language: "javascript",
    keyTakeaway: "`Map` and `Set` treat `NaN === NaN` and `+0 === -0` via `SameValueZero`."
  },
  {
    id: "javascript-medium-062",
    number: 62,
    topic: "Map, Set, WeakMap & WeakSet",
    question: "What new `Set` mathematical methods were standardized in ES2025 (`union`, `intersection`, `difference`)?",
    answer: "Modern JavaScript `Set.prototype` adds built-in set operations returning a new `Set`: `a.union(b)`, `a.intersection(b)`, `a.difference(b)`, `a.symmetricDifference(b)`, `a.isSubsetOf(b)`, `a.isSupersetOf(b)`, and `a.isDisjointFrom(b)`.",
    code: `const a = new Set([1, 2, 3]);
const b = new Set([2, 3, 4]);
console.log([...a.intersection(b)]); // [2, 3]
console.log([...a.difference(b)]);   // [1]`,
    language: "javascript",
    keyTakeaway: "Built-in `Set` methods (`union`, `intersection`, `difference`, `isSubsetOf`) eliminate manual spread/filter boilerplate."
  },
  {
    id: "javascript-medium-063",
    number: 63,
    topic: "Map, Set, WeakMap & WeakSet",
    question: "What is a `WeakMap`, how does it differ from `Map`, and what are its primary use cases?",
    answer: "A `WeakMap` accepts ONLY objects (or non-registered Symbols) as keys and holds **weak** references to them—meaning if no other reference to a key object exists, the garbage collector can reclaim both the key and its associated value automatically. Because of GC non-determinism, `WeakMap` is NOT iterable and has no `.size` or `.clear()`. Ideal for caching computed metadata or private class data tied to DOM nodes or object instances.",
    code: `const metadata = new WeakMap();
function track(node) {
  metadata.set(node, { clicks: 0 });
}
// When 'node' is removed from DOM and dereferenced, its metadata is GC'd.`,
    language: "javascript",
    keyTakeaway: "`WeakMap` prevents memory leaks when associating metadata with objects whose lifecycles you don't control."
  },
  {
    id: "javascript-medium-064",
    number: 64,
    topic: "Map, Set, WeakMap & WeakSet",
    question: "What is a `WeakSet` and when is it useful?",
    answer: "A `WeakSet` stores a weak collection of unique objects (no primitives) without preventing garbage collection of those objects. It is non-iterable and lacks `.size`. A classic use case is cycle detection during deep cloning/traversal or marking objects as 'visited' or 'validated' without mutating them.",
    code: `const visited = new WeakSet();
function detectCycle(node) {
  if (!node || typeof node !== "object") return false;
  if (visited.has(node)) return true;
  visited.add(node);
  return Object.values(node).some(detectCycle);
}`,
    language: "javascript",
    keyTakeaway: "Use `WeakSet` to tag or track object membership temporarily without mutating the objects or leaking memory."
  },
  {
    id: "javascript-medium-065",
    number: 65,
    topic: "ES Modules",
    question: "What are the core differences between ES Modules (`import`/`export`) and CommonJS (`require`/`module.exports`)?",
    answer: "ESM is the official JS standard: imports are statically analyzable at parse time (enabling tree shaking), loaded asynchronously, always run in strict mode, and expose **live read-only bindings**. CommonJS (`require`) is Node's legacy synchronous runtime loader that copies/caches `module.exports` values dynamically and does not natively support static tree shaking.",
    language: "javascript",
    keyTakeaway: "ESM provides static structure, asynchronous loading, tree shaking, and live bindings; CommonJS is dynamic and synchronous."
  },
  {
    id: "javascript-medium-066",
    number: 66,
    topic: "ES Modules",
    question: "What does it mean that ES Module exports are 'live bindings'?",
    answer: "In CommonJS, `const { count } = require('./mod')` copies the primitive value `count` at import time. In ESM, `import { count } from './mod.js'` creates a live read-only view pointing to the exporting module's binding—if `./mod.js` mutates `count` later, the importer sees the updated value immediately (though the importer cannot reassign `count` directly).",
    code: `// counter.js
export let count = 0;
export const inc = () => { count++; };

// main.js
import { count, inc } from "./counter.js";
inc();
console.log(count); // 1 (live binding updated!)`,
    language: "javascript",
    keyTakeaway: "ESM imports reflect future updates made inside the exporting module, while remaining read-only to the importer."
  },
  {
    id: "javascript-medium-067",
    number: 67,
    topic: "ES Modules",
    question: "Compare named exports vs default exports in ES Modules.",
    answer: "A module can have many named exports (`export const foo = ...`), which importers must import by exact name (or alias via `as`). A module can have at most one default export (`export default ...`), which importers can name arbitrarily. Named exports provide better IDE refactoring, autocomplete, and static tree shaking.",
    code: `// utils.js
export const sum = (a, b) => a + b;
export default function format(n) { return String(n); }

// app.js
import formatNum, { sum as add } from "./utils.js";`,
    language: "javascript",
    keyTakeaway: "Prefer named exports for clearer refactoring and reliable tree shaking; reserve default exports for single-purpose files."
  },
  {
    id: "javascript-medium-068",
    number: 68,
    topic: "ES Modules",
    question: "How does dynamic `import()` work, and why is it useful for performance?",
    answer: "`import('./heavyModule.js')` is a function-like expression returning a Promise that resolves to the module namespace object. Unlike static top-level `import`, it can be called conditionally inside functions or event handlers, enabling code-splitting and lazy-loading heavy features only when needed.",
    code: `button.addEventListener("click", async () => {
  const { renderChart } = await import("./chart.js");
  renderChart();
});`,
    language: "javascript",
    keyTakeaway: "Dynamic `import()` loads modules on demand asynchronously, enabling route-level and interaction-level code splitting."
  },
  {
    id: "javascript-medium-069",
    number: 69,
    topic: "ES Modules",
    question: "What is tree shaking, and what conditions enable bundlers to tree-shake effectively?",
    answer: "Tree shaking is dead-code elimination performed by bundlers (Webpack, Rollup, Vite/esbuild, Turbopack) that drops unused exports from the final bundle. It relies on static ESM `import`/`export` syntax and side-effect-free modules (`\"sideEffects\": false` in `package.json`). Dynamic `require()` or mutating globals defeats tree shaking.",
    language: "javascript",
    keyTakeaway: "Use static ESM named exports and avoid top-level side effects so bundlers can safely strip unused code."
  },
  {
    id: "javascript-medium-070",
    number: 70,
    topic: "ES Modules",
    question: "How do ES Modules handle circular dependencies (`A` imports `B` and `B` imports `A`)?",
    answer: "Because ESM constructs live bindings in a linking phase before executing module bodies, circular imports don't automatically fail with empty objects like CommonJS often does. However, if module `A` accesses an imported `let`/`const` from `B` synchronously at top-level before `B` finishes executing, it hits a TDZ `ReferenceError`. Exporting hoisted `function` declarations or deferring access inside functions avoids the issue.",
    language: "javascript",
    keyTakeaway: "ESM handles circular dependencies via live bindings, though top-level synchronous reads can still hit TDZ."
  },
  {
    id: "javascript-medium-071",
    number: 71,
    topic: "ES Modules",
    question: "What is `import.meta`, and what properties does it commonly expose?",
    answer: "`import.meta` is a module-scoped metadata object available only inside ES modules. Standard browsers and Node.js expose `import.meta.url` (the full URL/file path of the current module) and Node 20.11+ adds `import.meta.dirname` / `import.meta.filename`; bundlers like Vite attach `import.meta.env`.",
    code: `// Resolve a sibling file relative to current ES module
const dataUrl = new URL("./data.json", import.meta.url);`,
    language: "javascript",
    keyTakeaway: "Use `import.meta.url` to resolve relative assets portably in ES modules instead of CommonJS `__dirname`."
  },
  {
    id: "javascript-medium-072",
    number: 72,
    topic: "Error Handling & Defensive JS",
    question: "How do you create a custom `Error` class in modern JavaScript, including error chaining (`cause`)?",
    answer: "Extend `Error`, call `super(message, { cause })` (ES2022 `cause` preserves the original underlying error), set `this.name = this.constructor.name` (or a fixed string), and attach domain fields like `statusCode`.",
    code: `class HttpError extends Error {
  constructor(status, message, options) {
    super(message, options);
    this.name = "HttpError";
    this.status = status;
  }
}
const err = new HttpError(404, "User missing", { cause: new Error("DB miss") });
console.log(err.cause.message); // "DB miss"`,
    language: "javascript",
    keyTakeaway: "Subclass `Error` and pass `{ cause }` to preserve root-cause stack traces across abstraction layers."
  },
  {
    id: "javascript-medium-073",
    number: 73,
    topic: "Error Handling & Defensive JS",
    question: "What happens if a `finally` block executes a `return` statement while `try` or `catch` already returned or threw?",
    answer: "A `return` (or `throw`) inside `finally` **overrides** any `return` value or uncaught exception from the `try` or `catch` blocks! This is a notorious footgun, so never put `return` inside `finally`.",
    code: `function weird() {
  try {
    return "from try";
  } finally {
    return "from finally"; // Overrides "from try"!
  }
}
console.log(weird()); // "from finally"`,
    language: "javascript",
    keyTakeaway: "Never place a `return` inside `finally` because it silently swallows exceptions and overrides `try`/`catch` return values."
  },
  {
    id: "javascript-medium-074",
    number: 74,
    topic: "Error Handling & Defensive JS",
    question: "Why is `JSON.parse(JSON.stringify(obj))` flawed for deep cloning, and what should you use instead?",
    answer: "`JSON.parse(JSON.stringify(obj))` silently drops `undefined`, functions, and `Symbol`s; converts `Date` to ISO strings, `Map`/`Set`/`RegExp` to `{}`, `NaN`/`Infinity` to `null`; and throws on `BigInt` or circular references. Use the built-in `structuredClone(obj)` instead—it preserves `Date`, `Map`, `Set`, `RegExp`, `ArrayBuffer`, and circular references.",
    code: `const original = { date: new Date(), map: new Map([["a", 1]]) };
original.self = original; // circular!
const cloned = structuredClone(original);
console.log(cloned.date instanceof Date, cloned.self === cloned); // true, true`,
    language: "javascript",
    keyTakeaway: "Use `structuredClone()` for deep cloning data structures; it handles circular refs and `Date`/`Map`/`Set` natively."
  },
  {
    id: "javascript-medium-075",
    number: 75,
    topic: "Error Handling & Defensive JS",
    question: "What is the `RegExp` `/g` or `/y` flag `lastIndex` pitfall with `.test()`?",
    answer: "A `RegExp` with the global (`g`) or sticky (`y`) flag is **stateful**: calling `.test(str)` advances `regex.lastIndex` after a match. Calling `.test()` repeatedly on different strings with the same `/g` regex can alternate `true` and `false` unexpectedly. Omit `g` for `.test()`, or reset `regex.lastIndex = 0`.",
    code: `const re = /foo/g;
console.log(re.test("foo")); // true (lastIndex becomes 3)
console.log(re.test("foo")); // false! (starts searching at index 3)`,
    language: "javascript",
    keyTakeaway: "Avoid the `/g` flag when using `regex.test()` for validation, as `lastIndex` makes repeated calls stateful."
  },
  {
    id: "javascript-medium-076",
    number: 76,
    topic: "Prototypes & Classes",
    question: "What is a property descriptor (`Object.getOwnPropertyDescriptor` / `Object.defineProperty`), and what are its attributes?",
    answer: "Every object property has metadata attributes: `value`, `writable` (can value be changed), `enumerable` (appears in `for...in` and `Object.keys`), and `configurable` (can be deleted or reconfigured). Accessor descriptors replace `value`/`writable` with `get`/`set`.",
    code: `const user = {};
Object.defineProperty(user, "id", {
  value: 42,
  writable: false,
  enumerable: true,
  configurable: false
});
user.id = 99; // Fails silently (TypeError in strict mode)
console.log(user.id); // 42`,
    language: "javascript",
    keyTakeaway: "Properties created via `Object.defineProperty` default `writable`, `enumerable`, and `configurable` to `false`."
  },
  {
    id: "javascript-medium-077",
    number: 77,
    topic: "Prototypes & Classes",
    question: "What happens if a parent class has a property or method overridden by a subclass, and how does `super.method()` work?",
    answer: "Inside a subclass method, `super.method()` invokes the parent prototype's implementation while keeping `this` bound to the **current subclass instance**. It uses an internal `[[HomeObject]]` reference bound at definition time, which is why copied methods using `super` cannot simply be transplanted between unrelated objects.",
    code: `class Logger {
  log(msg) { return \`[LOG] \${msg}\`; }
}
class TimestampLogger extends Logger {
  log(msg) { return \`\${Date.now()} \${super.log(msg)}\`; }
}`,
    language: "javascript",
    keyTakeaway: "`super.method()` resolves from the parent prototype while preserving the subclass's `this`."
  },
  {
    id: "javascript-medium-078",
    number: 78,
    topic: "Promises & Async JS",
    question: "How do you implement an async timeout wrapper using `Promise.race()`?",
    answer: "Race your target Promise against a timeout Promise that rejects after `ms` milliseconds. Always clear the timeout timer in `.finally()` (or pass an `AbortSignal`) so the timer doesn't keep the Node event loop alive after the real Promise wins.",
    code: `function withTimeout(promise, ms) {
  let id;
  const timeout = new Promise((_, reject) => {
    id = setTimeout(() => reject(new Error("Timed out")), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(id));
}`,
    language: "javascript",
    keyTakeaway: "Clear the timeout in `.finally()` when using `Promise.race()` for timeouts to prevent dangling timers."
  },
  {
    id: "javascript-medium-079",
    number: 79,
    topic: "Promises & Async JS",
    question: "What happens if a Promise rejects and has no `.catch()` handler attached?",
    answer: "An unhandled Promise rejection fires an `unhandledrejection` event on `window` in browsers and `process.on('unhandledRejection')` in Node.js (where modern Node versions exit with a non-zero error code by default). Always return Promise chains or attach `.catch()` / `try...catch` around `await`.",
    code: `window.addEventListener("unhandledrejection", (event) => {
  console.error("Unhandled promise error:", event.reason);
});`,
    language: "javascript",
    keyTakeaway: "Always handle Promise rejections; unhandled rejections crash Node.js processes and hide failures in browsers."
  },
  {
    id: "javascript-medium-080",
    number: 80,
    topic: "Promises & Async JS",
    question: "How do you run a list of async tasks with a concurrency limit (e.g., max 3 requests at a time)?",
    answer: "Using `Promise.all` on 1,000 items fires all 1,000 concurrently, overwhelming APIs or rate limits. Instead, maintain a fixed pool of `limit` worker loops pulling from a shared index counter, awaiting each task before pulling the next.",
    code: `async function mapWithConcurrency(items, limit, worker) {
  const results = new Array(items.length);
  let nextIndex = 0;
  async function runWorker() {
    while (nextIndex < items.length) {
      const idx = nextIndex++;
      results[idx] = await worker(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, runWorker));
  return results;
}`,
    language: "javascript",
    keyTakeaway: "A worker-pool loop pulling from a shared index limits concurrency cleanly while preserving result order."
  },
  {
    id: "javascript-medium-081",
    number: 81,
    topic: "Promises & Async JS",
    question: "How do you implement an exponential backoff retry helper for flaky async calls?",
    answer: "Loop up to `retries` times inside `try...catch`; if a call fails and attempts remain, wait `baseDelay * 2 ** attempt` (optionally with random jitter to prevent thundering herds) before retrying, and rethrow on the final failure.",
    code: `async function retry(fn, retries = 3, baseDelay = 200) {
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === retries) throw err;
      await new Promise(r => setTimeout(r, baseDelay * 2 ** i));
    }
  }
}`,
    language: "javascript",
    keyTakeaway: "Exponential backoff avoids hammering failing servers during transient outages."
  },
  {
    id: "javascript-medium-082",
    number: 82,
    topic: "Lexical Scope & Closures",
    question: "Why does returning a closure inside a loop with `var` still fail even if you copy `var` inside the `setTimeout` callback?",
    answer: "The callback body does not execute until after the loop completes, so copying `const copy = i` *inside* the callback still reads the final value of `i` (`3`). To fix it without `let`, you had to pass `i` into an outer IIFE `(function(j) { ... })(i)`—which `let` replaces cleanly.",
    code: `// Legacy ES5 fix (now replaced by 'let'):
for (var i = 0; i < 3; i++) {
  ((j) => setTimeout(() => console.log(j), 0))(i);
}`,
    language: "javascript",
    keyTakeaway: "A closure captures variables when created, so copying a `var` inside the async callback is too late."
  },
  {
    id: "javascript-medium-083",
    number: 83,
    topic: "this Binding",
    question: "What is `this` inside a getter or setter, and what happens if you destructure a method out of an object?",
    answer: "Inside a getter/setter, `this` refers to the object through which the property was accessed. If you destructure a regular method (`const { greet } = user; greet()`), it loses its implicit receiver `user`, so `this` becomes `undefined` (in strict mode) when called.",
    code: `const user = {
  name: "Eli",
  greet() { return \`Hi \${this.name}\`; }
};
const { greet } = user;
// greet(); // TypeError: Cannot read properties of undefined`,
    language: "javascript",
    keyTakeaway: "Destructuring a method off an object detaches `this`; bind it or call it as `obj.method()`."
  },
  {
    id: "javascript-medium-084",
    number: 84,
    topic: "DOM Events, Debounce & Throttle",
    question: "What is `ResizeObserver` and when should you use it instead of `window.onresize`?",
    answer: "`window` `'resize'` only fires when the browser viewport changes size. `ResizeObserver` fires efficiently whenever a *specific DOM element's* content box or border box dimensions change (due to layout shifts, sidebar collapse, font loads, or viewport changes), without causing layout thrashing.",
    code: `const ro = new ResizeObserver((entries) => {
  for (const entry of entries) {
    console.log("New width:", entry.contentRect.width);
  }
});
ro.observe(document.querySelector(".chart-container"));`,
    language: "javascript",
    keyTakeaway: "Use `ResizeObserver` to react to individual element size changes rather than global window resize events."
  },
  {
    id: "javascript-medium-085",
    number: 85,
    topic: "Map, Set, WeakMap & WeakSet",
    question: "How can you convert between a `Map` and a plain object or JSON?",
    answer: "`Map` is not directly serializable by `JSON.stringify(map)` (it turns into `'{}'`). Convert a `Map` to a plain object with `Object.fromEntries(map)` (if keys are strings/symbols) or to an entries array `[...map]` for JSON, and reconstruct via `new Map(Object.entries(obj))` or `new Map(parsedEntries)`.",
    code: `const map = new Map([["a", 1], ["b", 2]]);
const json = JSON.stringify([...map]); // '[["a",1],["b",2]]'
const restored = new Map(JSON.parse(json));`,
    language: "javascript",
    keyTakeaway: "Spread a `Map` into `[...map]` (or `Object.fromEntries`) before passing it to `JSON.stringify()`."
  },
  {
    id: "javascript-medium-086",
    number: 86,
    topic: "Error Handling & Defensive JS",
    question: "Why should you always throw `Error` instances rather than strings or plain objects?",
    answer: "Throwing an `Error` (e.g., `throw new Error('msg')`) automatically captures a `.stack` trace pointing to the exact file and line where the failure originated, carries standard `.name` and `.message` properties, and works with `err instanceof Error` checks in error-monitoring tools.",
    code: `// Bad: throw "Invalid input"; (no stack trace)
// Good:
throw new TypeError("Expected non-empty string");`,
    language: "javascript",
    keyTakeaway: "Only `Error` objects capture stack traces and integrate cleanly with observability and `catch` checks."
  },
  {
    id: "javascript-medium-087",
    number: 87,
    topic: "Hoisting & Execution Context",
    question: "How does `eval()` or `with` affect scope and optimization, and why are they avoided?",
    answer: "Non-strict `eval()` can dynamically inject new bindings into the enclosing scope at runtime, and `with` injects an arbitrary object into the lexical scope chain. Both defeat static lexical analysis, prevent JS engine optimizations (like V8 scope caching), and `eval()` poses severe XSS security risks. Strict mode forbids `with` and isolates `eval()`.",
    language: "javascript",
    keyTakeaway: "Avoid `eval()` and `with`; they break static lexical scoping, hinder JIT optimization, and introduce security risks."
  },
  {
    id: "javascript-medium-088",
    number: 88,
    topic: "ES Modules",
    question: "What are barrel files (`index.js` re-exports) and what performance trade-offs do they have?",
    answer: "A barrel file re-exports symbols from multiple sub-modules (`export * from './Button.js'`). While convenient for clean import paths, large barrel files can slow down bundlers/test runners and defeat tree shaking if sub-modules have side effects or bundlers must parse hundreds of unused files just to resolve one import.",
    code: `// components/index.js (barrel file)
export { Button } from "./Button.js";
export { Modal } from "./Modal.js";`,
    language: "javascript",
    keyTakeaway: "Keep barrel files small or import directly from module files in performance-sensitive apps to aid tree shaking."
  },
  {
    id: "javascript-medium-089",
    number: 89,
    topic: "Arrays & Iteration",
    question: "How do `Object.keys()`, `for...in`, `Object.getOwnPropertyNames()`, and `Reflect.ownKeys()` differ in which keys they return?",
    answer: "`Object.keys(obj)` returns own enumerable string keys. `for...in` walks own AND inherited enumerable string keys. `Object.getOwnPropertyNames(obj)` returns all own string keys (including non-enumerable). `Reflect.ownKeys(obj)` returns ALL own keys—enumerable, non-enumerable, strings, AND Symbols.",
    code: `const sym = Symbol("id");
const obj = Object.defineProperty({ a: 1, [sym]: 2 }, "hidden", { value: 3, enumerable: false });
console.log(Object.keys(obj)); // ["a"]
console.log(Reflect.ownKeys(obj)); // ["a", "hidden", Symbol(id)]`,
    language: "javascript",
    keyTakeaway: "`Reflect.ownKeys()` is the most complete key inspector, returning strings, Symbols, and non-enumerable own keys."
  },
  {
    id: "javascript-medium-090",
    number: 90,
    topic: "Prototypes & Classes",
    question: "How can you safely copy an object including its getters, setters, and property descriptors (unlike `Object.assign`)?",
    answer: "`Object.assign()` invokes getters and writes plain data values, flattening accessors. To preserve exact getters, setters, and writability/enumerability flags when cloning or defining mixins, combine `Object.defineProperties()` with `Object.getOwnPropertyDescriptors()`.",
    code: `const source = {
  _v: 2,
  get double() { return this._v * 2; }
};
const clone = Object.create(
  Object.getPrototypeOf(source),
  Object.getOwnPropertyDescriptors(source)
);
clone._v = 5;
console.log(clone.double); // 10 (getter preserved!)`,
    language: "javascript",
    keyTakeaway: "Use `Object.getOwnPropertyDescriptors()` to preserve getters, setters, and non-enumerable attributes."
  },
  {
    id: "javascript-medium-091",
    number: 91,
    topic: "Promises & Async JS",
    question: "What does `Promise.try(fn)` (ES2025) do, and why was it added?",
    answer: "When wrapping a function `fn` that might either throw synchronously or return a Promise, `Promise.resolve().then(fn)` defers `fn` until the next microtask, whereas `Promise.try(fn)` executes `fn` **synchronously** right away while automatically wrapping any synchronous return value or synchronous throw into a settled/rejected Promise.",
    code: `function runSafely(fn, ...args) {
  return Promise.try(fn, ...args)
    .catch(err => console.error("Sync or async error caught:", err));
}`,
    language: "javascript",
    keyTakeaway: "`Promise.try()` runs a callback synchronously and normalizes both sync throws and async rejections into one Promise chain."
  },
  {
    id: "javascript-medium-092",
    number: 92,
    topic: "Promises & Async JS",
    question: "What is the difference between `Promise.resolve(p)` when `p` is already a native Promise vs a plain value?",
    answer: "If `p` is already an instance of the native `Promise` constructor, `Promise.resolve(p)` returns the exact same `p` reference unchanged (`Promise.resolve(p) === p`). If given a non-Promise value or foreign thenable, it creates and returns a new `Promise` adopting its value/state.",
    code: `const p = new Promise(r => r(1));
console.log(Promise.resolve(p) === p); // true`,
    language: "javascript",
    keyTakeaway: "`Promise.resolve(nativePromise)` is an identity operation, returning the original Promise instance directly."
  },
  {
    id: "javascript-medium-093",
    number: 93,
    topic: "DOM Events, Debounce & Throttle",
    question: "How does `requestAnimationFrame` work for smooth animations compared to `setInterval`?",
    answer: "`requestAnimationFrame(cb)` schedules `cb` to run right before the browser's next repaint (typically 60Hz or 120Hz matching the monitor's refresh rate) and automatically pauses in background tabs to save battery. `setInterval` fires on an arbitrary timer disconnected from paint frames, causing dropped or torn frames.",
    code: `function animate(timestamp) {
  // Update element transform smoothly
  if (timestamp < 2000) requestAnimationFrame(animate);
}
requestAnimationFrame(animate);`,
    language: "javascript",
    keyTakeaway: "Use `requestAnimationFrame` for visual animations so updates align with browser paint cycles."
  },
  {
    id: "javascript-medium-094",
    number: 94,
    topic: "DOM Events, Debounce & Throttle",
    question: "What causes layout thrashing (forced synchronous layout) in DOM JavaScript, and how do you prevent it?",
    answer: "Layout thrashing happens when you interleave DOM writes (modifying styles/classes) and DOM layout reads (`offsetHeight`, `getBoundingClientRect()`, `scrollTop`) inside a loop. Each read after a write forces the browser to recalculate layout synchronously. Prevent it by batching all reads first, then batching all writes.",
    code: `// Bad: read -> write -> read -> write in a loop
// Good: batch reads, then batch writes
const widths = cards.map(c => c.offsetWidth);
cards.forEach((c, i) => { c.style.width = \`\${widths[i] * 2}px\`; });`,
    language: "javascript",
    keyTakeaway: "Group DOM geometry reads together before DOM style/structure writes to avoid forced synchronous reflows."
  },
  {
    id: "javascript-medium-095",
    number: 95,
    topic: "Error Handling & Defensive JS",
    question: "How do `URL` and `URLSearchParams` simplify query-string parsing and building?",
    answer: "Instead of fragile string splitting or regexes, `new URL(urlString)` parses protocol, host, pathname, and search params safely, while `URLSearchParams` handles URI encoding/decoding, reading `.get()`, `.getAll()`, `.append()`, `.set()`, and serializing back via `.toString()`.",
    code: `const url = new URL("https://example.com/search?q=js&page=1");
url.searchParams.set("page", "2");
url.searchParams.append("tag", "es6");
console.log(url.toString()); // "https://example.com/search?q=js&page=2&tag=es6"`,
    language: "javascript",
    keyTakeaway: "Always use `URL` and `URLSearchParams` to parse and construct URLs with proper percent-encoding."
  },
  {
    id: "javascript-medium-096",
    number: 96,
    topic: "Error Handling & Defensive JS",
    question: "How does `Intl.DateTimeFormat` and `Intl.NumberFormat` format dates and currencies without external libraries?",
    answer: "JavaScript's built-in `Intl` namespace provides locale-aware, timezone-aware formatting natively in browsers and Node.js, eliminating heavy libraries like Moment.js for display formatting.",
    code: `const price = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
}).format(1299.5);
console.log(price); // "$1,299.50"`,
    language: "javascript",
    keyTakeaway: "Use built-in `Intl.NumberFormat` and `Intl.DateTimeFormat` for localized currency, unit, and date formatting."
  },
  {
    id: "javascript-medium-097",
    number: 97,
    topic: "Lexical Scope & Closures",
    question: "What is an Event Emitter pattern, and how can you implement a simple one using closures or a class?",
    answer: "An Event Emitter implements publish/subscribe: `on(event, fn)` registers callbacks in a `Map` of `Set`s, `off(event, fn)` removes a listener, and `emit(event, data)` invokes all registered listeners for that event.",
    code: `class EventEmitter {
  #events = new Map();
  on(event, fn) {
    if (!this.#events.has(event)) this.#events.set(event, new Set());
    this.#events.get(event).add(fn);
    return () => this.off(event, fn);
  }
  off(event, fn) { this.#events.get(event)?.delete(fn); }
  emit(event, ...args) {
    this.#events.get(event)?.forEach(fn => fn(...args));
  }
}`,
    language: "javascript",
    keyTakeaway: "Returning an unsubscribe function from `.on()` makes listener cleanup ergonomic and leak-free."
  },
  {
    id: "javascript-medium-098",
    number: 98,
    topic: "this Binding",
    question: "What is `Function.prototype.call.bind(Array.prototype.slice)` or borrowing methods from `Array.prototype`?",
    answer: "Method borrowing lets you invoke an `Array.prototype` method on array-like objects (which lack array methods) using `.call()` or `.apply()`. In modern JS, `Array.from(arrayLike)` or `[...iterable]` is usually cleaner, though `Object.prototype.toString.call(val)` remains useful for inspecting internal class tags.",
    code: `const arrayLike = { 0: "a", 1: "b", length: 2 };
console.log(Array.prototype.join.call(arrayLike, "-")); // "a-b"
console.log(Object.prototype.toString.call(new Date())); // "[object Date]"`,
    language: "javascript",
    keyTakeaway: "`.call()` lets array-like objects borrow `Array.prototype` methods, and `Object.prototype.toString.call(x)` reveals exact built-in types."
  },
  {
    id: "javascript-medium-099",
    number: 99,
    topic: "Prototypes & Classes",
    question: "Can a `class` extend a regular function constructor or a dynamically computed expression?",
    answer: "Yes. `extends` accepts any expression that evaluates to a valid constructor (including a function returning a class—the classic Mixin pattern). This allows composing reusable behaviors dynamically onto a base class.",
    code: `const Timestamped = Base => class extends Base {
  createdAt = Date.now();
};
class User { constructor(name) { this.name = name; } }
class TrackedUser extends Timestamped(User) {}
console.log(new TrackedUser("Zoe").createdAt);`,
    language: "javascript",
    keyTakeaway: "Passing a base class into a mixin function `Base => class extends Base {}` composes class behavior cleanly."
  },
  {
    id: "javascript-medium-100",
    number: 100,
    topic: "Prototypes & Classes",
    question: "What happens if you mutate `Constructor.prototype` by reassigning it to a new object literal after creating instances?",
    answer: "Existing instances already hold a `[[Prototype]]` reference to the **old** prototype object, so they will NOT see properties added to the reassigned prototype object. Meanwhile, new instances created afterward will point to the new object (and lose `.constructor` unless manually restored).",
    code: `function Foo() {}
const a = new Foo();
Foo.prototype = { bar: 1 };
const b = new Foo();
console.log(a.bar); // undefined (points to old prototype)
console.log(b.bar); // 1 (points to new prototype)`,
    language: "javascript",
    keyTakeaway: "Add methods onto `Constructor.prototype.method = ...` rather than replacing `Constructor.prototype = { ... }`."
  },
  {
    id: "javascript-medium-101",
    number: 101,
    topic: "ES Modules",
    question: "What is the difference between `export { x }` and `export default x` when `x` is later reassigned?",
    answer: "Named `export { x }` exports a **live binding** to `x`—if `x` is reassigned inside the module, importers see the new value. `export default x` (when `x` is an expression/variable, unlike `export default function x()`) evaluates the value of `x` at export time and binds it to `*default*`, so later reassignment of `x` does NOT update the default export!",
    code: `let count = 0;
export default count; // Exports value 0, NOT a live link to count
export function inc() { count++; }`,
    language: "javascript",
    keyTakeaway: "Named exports always provide live bindings, whereas `export default variable` captures the expression's value at evaluation time."
  },
  {
    id: "javascript-medium-102",
    number: 102,
    topic: "Error Handling & Defensive JS",
    question: "How does `AggregateError` work, and where does JavaScript produce it?",
    answer: "`AggregateError` represents multiple errors wrapped into a single Error object, accessible via its `.errors` array property. `Promise.any()` throws an `AggregateError` when every input Promise rejects, and you can also construct `new AggregateError(errors, message)` directly.",
    code: `try {
  await Promise.any([Promise.reject("e1"), Promise.reject("e2")]);
} catch (err) {
  console.log(err instanceof AggregateError); // true
  console.log(err.errors); // ["e1", "e2"]
}`,
    language: "javascript",
    keyTakeaway: "`AggregateError` bundles multiple failures into `.errors`, notably thrown by `Promise.any()` when all Promises reject."
  },
  {
    id: "javascript-medium-103",
    number: 103,
    topic: "Arrays & Iteration",
    question: "Why can `[1, , 3]` (sparse arrays) behave inconsistently across array methods?",
    answer: "Sparse arrays have empty slots ('holes') rather than explicit `undefined` values. Methods like `map()`, `filter()`, and `forEach()` **skip** empty slots completely, whereas `for...of`, `find()`, `includes()`, and spread `[...arr]` treat holes as `undefined`.",
    code: `const sparse = [1, , 3];
console.log(sparse.map(x => "x")); // ["x", <1 empty item>, "x"]
console.log([...sparse]); // [1, undefined, 3]`,
    language: "javascript",
    keyTakeaway: "Avoid creating sparse arrays (e.g., `new Array(5)` without `.fill()`); `map`/`forEach` skip empty slots."
  },
  {
    id: "javascript-medium-104",
    number: 104,
    topic: "Promises & Async JS",
    question: "What happens if you attach `.then()` to an already-resolved Promise?",
    answer: "Even if a Promise is already fulfilled before `.then()` is called, `.then()` still executes its callback **asynchronously** in the microtask queue—never synchronously—ensuring consistent, predictable execution order (avoiding Zalgo bugs).",
    code: `const p = Promise.resolve("ready");
console.log("before");
p.then(v => console.log(v));
console.log("after");
// Logs: "before", "after", "ready"`,
    language: "javascript",
    keyTakeaway: "Promise callbacks always run asynchronously in the microtask queue, even when the Promise is already settled."
  },
  {
    id: "javascript-medium-105",
    number: 105,
    topic: "DOM Events, Debounce & Throttle",
    question: "How does `EventTarget` allow custom event-driven classes in both browsers and Node.js without external dependencies?",
    answer: "`EventTarget` is a standard built-in interface in both browsers and Node.js. Subclassing `EventTarget` gives any plain JS class `.addEventListener()`, `.removeEventListener()`, and `.dispatchEvent()` support natively (including `{ once: true }` and `AbortSignal` cleanup).",
    code: `class Store extends EventTarget {
  setState(next) {
    this.dispatchEvent(new CustomEvent("change", { detail: next }));
  }
}
const store = new Store();
store.addEventListener("change", e => console.log(e.detail));
store.setState({ count: 1 });`,
    language: "javascript",
    keyTakeaway: "Extending native `EventTarget` gives any class standard event handling and `AbortSignal` support across browsers and Node."
  },
  {
    id: "javascript-medium-106",
    number: 106,
    topic: "Binary Data",
    question: "What are Typed Arrays (`ArrayBuffer` and `Int32Array`) in JavaScript, and when are they used?",
    answer: "Typed Arrays provide fast, fixed-type views over raw binary memory (`ArrayBuffer`). Unlike regular JS arrays (which can hold mixed dynamic types), views like `Uint8Array`, `Int32Array`, or `Float64Array` store contiguous raw numbers—essential for WebGL, Canvas pixel manipulation, audio/video processing, WebSockets, and File APIs.",
    code: `const buffer = new ArrayBuffer(16); // 16 raw bytes
const view = new Int32Array(buffer); // 4 signed 32-bit integers
view[0] = 42;
view[1] = 99;
console.log(view.length); // 4`,
    language: "javascript",
    keyTakeaway: "Use `ArrayBuffer` + Typed Array views (`Uint8Array`, `Int32Array`) for high-performance binary and numeric data."
  },
  {
    id: "javascript-medium-107",
    number: 107,
    topic: "DOM Events, Debounce & Throttle",
    question: "How do you create and dispatch custom DOM events with payload data in JavaScript?",
    answer: "Use the `new CustomEvent(name, { detail, bubbles })` constructor to attach arbitrary payload data on `event.detail`, then trigger it on a DOM node with `element.dispatchEvent(event)`. Listeners read the payload from `e.detail`.",
    code: `const btn = document.querySelector("#saveBtn");
btn.addEventListener("item:saved", (e) => {
  console.log("Saved ID:", e.detail.id);
});

btn.dispatchEvent(new CustomEvent("item:saved", {
  bubbles: true,
  detail: { id: 101 }
}));`,
    language: "javascript",
    keyTakeaway: "`CustomEvent` carries structured payloads in `.detail` and integrates cleanly with standard DOM bubbling."
  },
  {
    id: "javascript-medium-108",
    number: 108,
    topic: "DOM & UI Patterns",
    question: "How do you implement client-side pagination and wrap-around carousel indexing cleanly in JavaScript?",
    answer: "For client-side pagination, compute `start = (page - 1) * pageSize` and slice `items.slice(start, start + pageSize)`. For carousel slide navigation, use modulo arithmetic `(index + delta + total) % total` so moving backward from `0` wraps smoothly to the last slide.",
    code: `const paginate = (items, page = 1, pageSize = 10) =>
  items.slice((page - 1) * pageSize, page * pageSize);

const nextSlide = (curr, delta, total) =>
  (curr + delta + total) % total;`,
    language: "javascript",
    keyTakeaway: "Combine `Array.prototype.slice` for pagination pages with `(curr + delta + total) % total` for wrap-around carousels."
  },
  {
    id: "javascript-medium-109",
    number: 109,
    topic: "DOM & UI Patterns",
    question: "How does the native HTML5 Drag and Drop API work in JavaScript?",
    answer: "Set `draggable=\"true\"` on the source element and handle `dragstart` to store payload via `e.dataTransfer.setData('text/plain', id)`. On the drop target, you MUST call `e.preventDefault()` inside `dragover` to allow dropping, then read `e.dataTransfer.getData('text/plain')` in the `drop` handler.",
    code: `source.addEventListener("dragstart", (e) => {
  e.dataTransfer.setData("text/plain", source.id);
});
target.addEventListener("dragover", (e) => e.preventDefault());
target.addEventListener("drop", (e) => {
  e.preventDefault();
  const id = e.dataTransfer.getData("text/plain");
  target.appendChild(document.getElementById(id));
});`,
    language: "javascript",
    keyTakeaway: "Remember to call `e.preventDefault()` in `dragover`, otherwise the `drop` event will never fire."
  },
  {
    id: "javascript-medium-110",
    number: 110,
    topic: "Web APIs",
    question: "How do you implement internationalization (`i18n`) and locale formatting in JavaScript?",
    answer: "Use the built-in `Intl` namespace (`Intl.DateTimeFormat`, `Intl.NumberFormat`, `Intl.RelativeTimeFormat`, `Intl.PluralRules`) for zero-dependency locale-aware dates, currencies, numbers, and pluralization, paired with libraries like `i18next` or `FormatJS` for translation dictionaries.",
    code: `const price = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR"
}).format(2499.5); // "₹2,499.50"`,
    language: "javascript",
    keyTakeaway: "Leverage the native `Intl` API for currencies, dates, and plural rules before adding heavy formatting libraries."
  },
  {
    id: "javascript-medium-111",
    number: 111,
    topic: "Architecture & Resilience",
    question: "What is the difference between Progressive Enhancement and Graceful Degradation?",
    answer: "**Progressive Enhancement** starts with a baseline experience that works everywhere (semantic HTML, forms, links) and layers JavaScript/CSS enhancements on top if supported. **Graceful Degradation** builds for full modern capabilities first and adds fallbacks (`try/catch`, feature detection) so older browsers don't break.",
    code: `// Feature detection (Progressive Enhancement)
if ("IntersectionObserver" in window) {
  observeLazyImages();
} else {
  loadAllImagesImmediately();
}`,
    language: "javascript",
    keyTakeaway: "Progressive enhancement builds up from a resilient baseline; graceful degradation adds fallbacks from a rich baseline."
  },
  {
    id: "javascript-medium-112",
    number: 112,
    topic: "Networking",
    question: "How does modern `fetch()` compare to legacy `XMLHttpRequest` (XHR)?",
    answer: "`fetch()` uses Promises (`async/await`), streams (`ReadableStream`), and clean `Request`/`Response` objects, whereas `XHR` relies on event callbacks (`onload`, `onerror`) and supports legacy synchronous blocking mode (`open(..., false)`). Note that `fetch()` only rejects on network failures—not HTTP 404/500—so always check `response.ok`.",
    code: `const res = await fetch("/api/items");
if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
const data = await res.json();`,
    language: "javascript",
    keyTakeaway: "`fetch()` is Promise-based and non-blocking, but requires explicit `if (!res.ok)` checks for HTTP error statuses."
  }
];
