export const QUESTIONS = [
  {
    id: "javascript-basic-001",
    number: 1,
    topic: "Scope & Variables",
    question: "What are the main differences between `var`, `let`, and `const` in JavaScript?",
    answer: "`var` is function-scoped (or globally scoped), hoisted with an initial value of `undefined`, and allows redeclaration and reassignment. `let` and `const` are block-scoped, remain in the Temporal Dead Zone (TDZ) until initialized, and forbid redeclaration in the same scope. `let` allows reassignment, whereas `const` forbids reassigning the variable binding after initialization.",
    code: `if (true) {
  var a = 1;
  let b = 2;
  const c = 3;
}
console.log(a); // 1
console.log(typeof b); // "undefined" (ReferenceError if accessed directly)`,
    language: "javascript",
    keyTakeaway: "Prefer `const` by default, use `let` when reassignment is needed, and avoid `var` in modern ES6+ code."
  },
  {
    id: "javascript-basic-002",
    number: 2,
    topic: "Scope & Variables",
    question: "Does `const` make an object or array immutable in JavaScript?",
    answer: "No. `const` only prevents reassigning the variable binding to a different value or reference. If a `const` variable holds an object or array, you can still mutate its properties or elements. To make an object shallowly immutable, use `Object.freeze()`.",
    code: `const user = { name: "Ada" };
user.name = "Grace"; // Allowed: mutating property
console.log(user.name); // "Grace"

// user = { name: "Alan" }; // TypeError: Assignment to constant variable.`,
    language: "javascript",
    keyTakeaway: "`const` guarantees constant binding, not deep value immutability."
  },
  {
    id: "javascript-basic-003",
    number: 3,
    topic: "Scope & Variables",
    question: "What happens if you assign a value to an undeclared variable in non-strict mode vs strict mode?",
    answer: "In non-strict (sloppy) mode, assigning to an undeclared identifier implicitly creates a property on the global object (`window` in browsers, `global` in Node.js), which is a common source of accidental global bugs. In strict mode (`\"use strict\"` or ES modules), it throws a `ReferenceError`.",
    code: `"use strict";
function setScore() {
  score = 100; // ReferenceError: score is not defined
}
setScore();`,
    language: "javascript",
    keyTakeaway: "Always use strict mode (automatic in ES modules) to catch accidental global variable leaks."
  },
  {
    id: "javascript-basic-004",
    number: 4,
    topic: "Scope & Variables",
    question: "What is block scope, and which statements create a block scope for `let` and `const`?",
    answer: "Block scope restricts variable visibility to the nearest enclosing `{ ... }` pair. Statements like `if`, `for`, `while`, `switch`, `try/catch`, and standalone `{}` blocks all create a block scope for `let` and `const` (and `class`), whereas `var` ignores block boundaries except function bodies.",
    code: `let x = "outer";
{
  let x = "inner";
  console.log(x); // "inner"
}
console.log(x); // "outer"`,
    language: "javascript",
    keyTakeaway: "Any `{ ... }` block creates an isolated scope for `let` and `const`, allowing safe variable shadowing."
  },
  {
    id: "javascript-basic-005",
    number: 5,
    topic: "Scope & Variables",
    question: "How do top-level `var`, `let`, and `const` declarations behave differently on the browser `window` object?",
    answer: "In classic non-module browser scripts, top-level `var` declarations attach a configurable-false property onto `window` (e.g., `window.myVar`). Top-level `let` and `const` declarations live in the global declarative lexical environment and do NOT become properties on `window`.",
    code: `var globalVar = "on window";
let globalLet = "not on window";

console.log(window.globalVar); // "on window"
console.log(window.globalLet); // undefined`,
    language: "javascript",
    keyTakeaway: "Top-level `let` and `const` avoid polluting the global `window` namespace."
  },
  {
    id: "javascript-basic-006",
    number: 6,
    topic: "Scope & Variables",
    question: "Can you declare a `const` variable without initializing it?",
    answer: "No. Every `const` declaration must be initialized with a value at the point of declaration. Omitting the initializer throws a `SyntaxError: Missing initializer in const declaration` during parsing.",
    code: `// const API_KEY; // SyntaxError: Missing initializer in const declaration
const API_KEY = "abc123"; // Valid`,
    language: "javascript",
    keyTakeaway: "`const` declarations require an immediate initializer expression."
  },
  {
    id: "javascript-basic-007",
    number: 7,
    topic: "Scope & Variables",
    question: "What happens when you redeclare a variable using `var` versus `let` in the same scope?",
    answer: "Redeclaring with `var` in the same scope is silently allowed and overwrites the value if an initializer is present. Redeclaring any `let` or `const` variable—or mixing `var` and `let` with the same name in the same scope—throws a `SyntaxError`.",
    code: `var count = 1;
var count = 2; // Valid, count is 2

let total = 1;
// let total = 2; // SyntaxError: Identifier 'total' has already been declared`,
    language: "javascript",
    keyTakeaway: "`let` and `const` prevent accidental same-scope redeclarations at parse time."
  },
  {
    id: "javascript-basic-008",
    number: 8,
    topic: "Data Types",
    question: "What are all the data types in modern JavaScript?",
    answer: "JavaScript has 8 data types: 7 primitives (`string`, `number`, `bigint`, `boolean`, `undefined`, `null`, `symbol`) and 1 non-primitive reference type (`object`). Functions, arrays, dates, maps, and regular expressions are all subtypes of `object`.",
    language: "javascript",
    keyTakeaway: "JavaScript has 7 primitive types and 1 `object` reference type."
  },
  {
    id: "javascript-basic-009",
    number: 9,
    topic: "Data Types",
    question: "What is the key difference between primitive values and reference (object) values?",
    answer: "Primitive values are immutable and stored/copied by value—assigning a primitive to another variable creates an independent copy. Objects are mutable and manipulated via references—assigning an object to another variable copies the reference pointer, so both variables point to the same underlying object.",
    code: `let a = 10;
let b = a;
b = 20;
console.log(a); // 10 (independent copy)

let obj1 = { score: 10 };
let obj2 = obj1;
obj2.score = 20;
console.log(obj1.score); // 20 (shared reference)`,
    language: "javascript",
    keyTakeaway: "Primitives copy the value; objects copy the reference."
  },
  {
    id: "javascript-basic-010",
    number: 10,
    topic: "Data Types",
    question: "Why does `typeof null` return `'object'` in JavaScript, and how should you check for `null`?",
    answer: "`typeof null === 'object'` is a historical bug from the very first implementation of JavaScript, where type tags stored `0` for objects and `null` was represented as the null pointer (`0x00`). It was never fixed to avoid breaking existing web code. Always check for `null` using strict equality (`value === null`).",
    code: `const x = null;
console.log(typeof x); // "object"
console.log(x === null); // true`,
    language: "javascript",
    keyTakeaway: "Never rely on `typeof` to detect `null`; use `value === null`."
  },
  {
    id: "javascript-basic-011",
    number: 11,
    topic: "Data Types",
    question: "What does `typeof` return for an array, a function, `NaN`, and an undeclared identifier?",
    answer: "`typeof []` returns `'object'` (use `Array.isArray()` instead). `typeof function(){}` returns `'function'` (callable objects get a special tag). `typeof NaN` returns `'number'`. Calling `typeof` on an undeclared variable safely returns `'undefined'` without throwing a `ReferenceError`.",
    code: `console.log(typeof []); // "object"
console.log(typeof (() => {})); // "function"
console.log(typeof NaN); // "number"
console.log(typeof neverDeclared); // "undefined"`,
    language: "javascript",
    keyTakeaway: "`typeof` is safe on undeclared variables, treats arrays as `'object'`, and treats `NaN` as `'number'`."
  },
  {
    id: "javascript-basic-012",
    number: 12,
    topic: "Data Types",
    question: "What is the difference between `undefined` and `null`?",
    answer: "`undefined` means a variable has been declared but not yet assigned a value, a missing object property, or a function with no explicit return value. `null` is an intentional assignment value representing the deliberate absence of any object value.",
    code: `let a;
console.log(a); // undefined (uninitialized)

const selectedUser = null; // explicitly empty`,
    language: "javascript",
    keyTakeaway: "`undefined` usually indicates an uninitialized state; `null` represents an intentional empty value."
  },
  {
    id: "javascript-basic-013",
    number: 13,
    topic: "Data Types",
    question: "What is `NaN` and what is the most reliable way to check if a value is `NaN`?",
    answer: "`NaN` (Not-a-Number) represents an invalid numeric operation result, such as `0 / 0` or `Number('abc')`. Uniquely in JavaScript, `NaN !== NaN`. Use `Number.isNaN(val)` rather than global `isNaN(val)`, because global `isNaN('hello')` coerces the string to `NaN` and returns `true`, whereas `Number.isNaN('hello')` accurately returns `false`.",
    code: `console.log(NaN === NaN); // false
console.log(isNaN("hello")); // true (coerces first)
console.log(Number.isNaN("hello")); // false
console.log(Number.isNaN(NaN)); // true`,
    language: "javascript",
    keyTakeaway: "Always use `Number.isNaN()` instead of global `isNaN()` to avoid implicit string coercion."
  },
  {
    id: "javascript-basic-014",
    number: 14,
    topic: "Data Types",
    question: "How do you safely handle integers larger than `Number.MAX_SAFE_INTEGER` in JavaScript?",
    answer: "Regular JavaScript `number` uses IEEE 754 double-precision floating-point, which loses integer precision above `2^53 - 1` (`9007199254740991`). For arbitrary-precision integers, use `BigInt` by appending `n` to an integer literal or calling `BigInt()`. Note that you cannot mix `BigInt` and `number` directly in arithmetic operators without explicit conversion.",
    code: `const max = Number.MAX_SAFE_INTEGER;
console.log(max + 1 === max + 2); // true (precision lost!)

const big = 9007199254740991n;
console.log(big + 1n === big + 2n); // false (exact precision)`,
    language: "javascript",
    keyTakeaway: "Use `BigInt` (`123n`) whenever exact integer arithmetic beyond `2^53 - 1` is required."
  },
  {
    id: "javascript-basic-015",
    number: 15,
    topic: "Data Types",
    question: "Why does `0.1 + 0.2 === 0.3` evaluate to `false` in JavaScript?",
    answer: "JavaScript numbers are 64-bit IEEE 754 binary floating-point values. Base-10 fractions like `0.1` and `0.2` have infinite repeating binary representations, so rounding introduces a tiny precision error (`0.1 + 0.2 === 0.30000000000000004`). For financial math, work in integer cents or compare floats using `Number.EPSILON`.",
    code: `console.log(0.1 + 0.2); // 0.30000000000000004
const approxEqual = (a, b) => Math.abs(a - b) < Number.EPSILON;
console.log(approxEqual(0.1 + 0.2, 0.3)); // true`,
    language: "javascript",
    keyTakeaway: "Compare floating-point results with a tolerance (`Number.EPSILON`) or compute currency in integer cents."
  },
  {
    id: "javascript-basic-016",
    number: 16,
    topic: "Data Types",
    question: "What does it mean that JavaScript strings and other primitives are immutable, yet you can call methods like `.toUpperCase()` on them?",
    answer: "Primitive values cannot be altered in place—methods like `str.toUpperCase()` return a brand-new string without modifying the original. When you access a method on a primitive, JavaScript temporarily wraps it in its corresponding object wrapper (e.g., `new String(str)`), executes the method, and discards the wrapper.",
    code: `let greeting = "hello";
const upper = greeting.toUpperCase();
console.log(greeting); // "hello" (unchanged)
console.log(upper); // "HELLO"`,
    language: "javascript",
    keyTakeaway: "String methods always return a new string; primitives are auto-boxed temporarily when methods are invoked."
  },
  {
    id: "javascript-basic-017",
    number: 17,
    topic: "Type Coercion & Equality",
    question: "What is the difference between `==` (loose equality) and `===` (strict equality)?",
    answer: "`===` checks both value and type without performing type coercion (except `NaN !== NaN` and `+0 === -0`). `==` compares values after performing abstract type coercion if the operands have different types—for example, `5 == '5'` is `true` and `null == undefined` is `true`.",
    code: `console.log(5 == "5"); // true (coerces string to number)
console.log(5 === "5"); // false (different types)
console.log(null == undefined); // true
console.log(null === undefined); // false`,
    language: "javascript",
    keyTakeaway: "Use `===` by default to prevent subtle bugs from implicit type coercion; `== null` is the one common idiom to check for both `null` and `undefined`."
  },
  {
    id: "javascript-basic-018",
    number: 18,
    topic: "Type Coercion & Equality",
    question: "List all the falsy values in JavaScript.",
    answer: "There are exact 8 falsy values in JavaScript (values that coerce to `false` in boolean contexts): `false`, `0`, `-0`, `0n` (BigInt zero), `\"\"` (empty string), `null`, `undefined`, and `NaN`. Every other value—including `\"0\"`, `\"false\"`, `[]`, and `{}`—is truthy.",
    code: `const falsy = [false, 0, -0, 0n, "", null, undefined, NaN];
console.log(falsy.filter(Boolean)); // []

console.log(Boolean([])); // true
console.log(Boolean({})); // true
console.log(Boolean("0")); // true`,
    language: "javascript",
    keyTakeaway: "Empty arrays `[]`, empty objects `{}`, and non-empty strings like `\"0\"` are all truthy."
  },
  {
    id: "javascript-basic-019",
    number: 19,
    topic: "Type Coercion & Equality",
    question: "How does the `+` operator behave differently from `-`, `*`, and `/` with mixed string and number operands?",
    answer: "The `+` operator performs string concatenation if either operand is a string (converting the other operand to a string). In contrast, `-`, `*`, `/`, and `%` are purely numeric operators and coerce string operands to numbers.",
    code: `console.log("5" + 2); // "52" (string concatenation)
console.log("5" - 2); // 3 (numeric subtraction)
console.log("6" * "3"); // 18
console.log("abc" - 1); // NaN`,
    language: "javascript",
    keyTakeaway: "`+` favors string concatenation when a string is present, whereas `-`, `*`, and `/` always coerce to numbers."
  },
  {
    id: "javascript-basic-020",
    number: 20,
    topic: "Type Coercion & Equality",
    question: "How does `Object.is(a, b)` differ from `===`?",
    answer: "`Object.is()` behaves identically to `===` for almost all values, with two important edge-case fixes: `Object.is(NaN, NaN)` returns `true` (whereas `NaN === NaN` is `false`), and `Object.is(+0, -0)` returns `false` (whereas `+0 === -0` is `true`).",
    code: `console.log(Object.is(NaN, NaN)); // true
console.log(Object.is(+0, -0)); // false
console.log(+0 === -0); // true`,
    language: "javascript",
    keyTakeaway: "`Object.is()` uses SameValue equality, distinguishing `+0` from `-0` and treating `NaN` as equal to itself."
  },
  {
    id: "javascript-basic-021",
    number: 21,
    topic: "Type Coercion & Equality",
    question: "What is the difference between `Number(val)`, `parseInt(val, 10)`, and `parseFloat(val)`?",
    answer: "`Number()` converts the entire string strictly and returns `NaN` if any non-numeric character exists (e.g., `Number('42px')` is `NaN`), while converting `\"\"` and `null` to `0`. `parseInt` and `parseFloat` parse from the left until the first invalid character (e.g., `parseInt('42px', 10)` returns `42`), and return `NaN` for `\"\"` or `null`.",
    code: `console.log(Number("42px")); // NaN
console.log(parseInt("42px", 10)); // 42
console.log(parseFloat("3.14rem")); // 3.14
console.log(Number("")); // 0
console.log(parseInt("", 10)); // NaN`,
    language: "javascript",
    keyTakeaway: "Pass radix `10` to `parseInt`, and prefer `Number()` when you want strict whole-string numeric validation."
  },
  {
    id: "javascript-basic-022",
    number: 22,
    topic: "Type Coercion & Equality",
    question: "What does `!!value` do in JavaScript?",
    answer: "The double-NOT (`!!`) idiom explicitly coerces any value to its primitive `boolean` equivalent (`true` for truthy values, `false` for falsy values). The first `!` negates and converts to boolean, and the second `!` flips it back. It is equivalent to `Boolean(value)`.",
    code: `console.log(!!"hello"); // true
console.log(!!0); // false
console.log(!!undefined); // false`,
    language: "javascript",
    keyTakeaway: "`!!x` and `Boolean(x)` both convert any value to a strict boolean."
  },
  {
    id: "javascript-basic-023",
    number: 23,
    topic: "Type Coercion & Equality",
    question: "Why does `[] == ![]` evaluate to `true` in JavaScript?",
    answer: "First, `![]` evaluates to `false` because `[]` is truthy. Now we compare `[] == false`. Under loose equality, `false` converts to `0`, and `[]` converts to primitive `\"\"`, which then converts to `0`. Since `0 === 0`, the result is `true`.",
    code: `console.log([] == ![]); // true
// Step 1: ![] -> false
// Step 2: false -> 0
// Step 3: [] -> "" -> 0
// Step 4: 0 == 0 -> true`,
    language: "javascript",
    keyTakeaway: "Loose equality (`==`) converts booleans to numbers and objects to primitives, producing unintuitive results."
  },
  {
    id: "javascript-basic-024",
    number: 24,
    topic: "Operators & Control Flow",
    question: "How does the Nullish Coalescing operator (`??`) differ from logical OR (`||`) for default values?",
    answer: "`||` returns the right-hand operand whenever the left-hand side is any falsy value (`0`, `\"\"`, `false`, `null`, `undefined`, `NaN`). `??` returns the right-hand operand ONLY when the left-hand side is `null` or `undefined`, preserving valid values like `0`, `false`, or `\"\"`.",
    code: `const count = 0;
console.log(count || 10); // 10 (bug if 0 is valid!)
console.log(count ?? 10); // 0

const text = "";
console.log(text ?? "Default"); // ""`,
    language: "javascript",
    keyTakeaway: "Use `??` instead of `||` for defaults whenever `0`, `false`, or `\"\"` are valid values."
  },
  {
    id: "javascript-basic-025",
    number: 25,
    topic: "Operators & Control Flow",
    question: "What does Optional Chaining (`?.`) do, and what are its three forms?",
    answer: "Optional chaining safely short-circuits to `undefined` instead of throwing a `TypeError` if a reference before `?.` is `null` or `undefined`. Its three forms are property access (`obj?.prop`), bracket/dynamic access (`obj?.[expr]`), and function/method calls (`fn?.(args)`).",
    code: `const user = { profile: null };
console.log(user.profile?.email); // undefined (no TypeError)
console.log(user.profile?.["email"]); // undefined
console.log(user.getName?.()); // undefined`,
    language: "javascript",
    keyTakeaway: "Optional chaining stops evaluation and returns `undefined` only for `null` or `undefined` bases."
  },
  {
    id: "javascript-basic-026",
    number: 26,
    topic: "Operators & Control Flow",
    question: "How does short-circuit evaluation work with `&&` and `||`, and what values do they actually return?",
    answer: "`&&` and `||` do not always return a boolean—they return the value of one of their operands. `a && b` returns `a` if `a` is falsy; otherwise it evaluates and returns `b`. `a || b` returns `a` if `a` is truthy; otherwise it evaluates and returns `b`.",
    code: `console.log("hi" && 42); // 42
console.log(0 && "never"); // 0
console.log("" || "fallback"); // "fallback"
console.log("ok" || "fallback"); // "ok"`,
    language: "javascript",
    keyTakeaway: "`&&` returns the first falsy operand (or the last one); `||` returns the first truthy operand (or the last one)."
  },
  {
    id: "javascript-basic-027",
    number: 27,
    topic: "Operators & Control Flow",
    question: "What is the difference between `for...of` and `for...in` loops?",
    answer: "`for...of` iterates over the **values** of any iterable object (Arrays, Strings, Maps, Sets, NodeLists). `for...in` iterates over the **enumerable string property keys** of an object, including inherited enumerable properties on the prototype chain—making it unsuitable for arrays.",
    code: `const arr = ["a", "b"];
for (const val of arr) console.log(val); // "a", "b"
for (const key in arr) console.log(key); // "0", "1" (keys as strings)`,
    language: "javascript",
    keyTakeaway: "Use `for...of` for iterables like arrays and strings, and `Object.keys()`/`Object.entries()` with `for...of` for objects."
  },
  {
    id: "javascript-basic-028",
    number: 28,
    topic: "Operators & Control Flow",
    question: "How does the `switch` statement compare cases, and what happens if you omit `break`?",
    answer: "`switch` compares the switch expression against each `case` clause using strict equality (`===`). If you omit `break` (or `return`), execution falls through into the next `case` body unconditionally without checking its condition until a `break` or end of the block is reached.",
    code: `const role = "editor";
switch (role) {
  case "admin":
  case "editor":
    console.log("Can edit"); // Runs for both "admin" and "editor"
    break;
  default:
    console.log("Read only");
}`,
    language: "javascript",
    keyTakeaway: "`switch` uses `===` matching, and intentional fallthrough is useful for grouping cases, while accidental omission of `break` causes bugs."
  },
  {
    id: "javascript-basic-029",
    number: 29,
    topic: "Operators & Control Flow",
    question: "What is the difference between `while` and `do...while`, and between `break` and `continue`?",
    answer: "`while` evaluates its condition before running the loop body (so the body may run 0 times). `do...while` runs the body once first and checks the condition afterward (always running at least 1 time). Inside a loop, `break` exits the loop completely, whereas `continue` skips the rest of the current iteration and moves to the next.",
    code: `for (let i = 0; i < 5; i++) {
  if (i === 1) continue; // skips 1
  if (i === 3) break;    // exits loop at 3
  console.log(i);        // logs 0, 2
}`,
    language: "javascript",
    keyTakeaway: "`do...while` guarantees at least one execution; `continue` skips one iteration while `break` exits the loop."
  },
  {
    id: "javascript-basic-030",
    number: 30,
    topic: "Operators & Control Flow",
    question: "What is the logical nullish assignment operator (`??=`), and how do `&&=` and `||=` work?",
    answer: "Logical assignment operators only perform assignment when the condition fails to short-circuit. `a ??= b` assigns `b` to `a` only if `a` is `null` or `undefined`. `a ||= b` assigns `b` only if `a` is falsy. `a &&= b` assigns `b` only if `a` is truthy.",
    code: `const config = { retries: 0 };
config.retries ??= 3; // stays 0 (not null/undefined)
config.timeout ??= 5000; // becomes 5000
console.log(config); // { retries: 0, timeout: 5000 }`,
    language: "javascript",
    keyTakeaway: "Logical assignment (`??=`, `||=`, `&&=`) avoids unnecessary property writes when short-circuited."
  },
  {
    id: "javascript-basic-031",
    number: 31,
    topic: "Functions & Arrow Functions",
    question: "What is the difference between a function declaration and a function expression?",
    answer: "A function declaration (`function add(a, b) {}`) is hoisted completely (both its name and body) to the top of its scope, so it can be called before its line in code. A function expression (`const add = function(a, b) {}`) assigns a function to a variable; only the variable declaration follows hoisting/TDZ rules, so calling it before initialization fails.",
    code: `console.log(declared(2, 3)); // 5
function declared(a, b) { return a + b; }

// expr(2, 3); // ReferenceError (TDZ)
const expr = function(a, b) { return a + b; };`,
    language: "javascript",
    keyTakeaway: "Function declarations can be invoked before they appear; function expressions cannot."
  },
  {
    id: "javascript-basic-032",
    number: 32,
    topic: "Functions & Arrow Functions",
    question: "How do arrow functions differ from regular `function` declarations?",
    answer: "Arrow functions have concise syntax with optional implicit return, do NOT have their own `this` (they inherit `this` lexically from the enclosing scope), do NOT have their own `arguments` object, and cannot be called as constructors with `new`.",
    code: `const double = n => n * 2; // implicit return
console.log(double(4)); // 8

// Returning an object literal requires parentheses:
const makeUser = name => ({ name });
console.log(makeUser("Mia")); // { name: "Mia" }`,
    language: "javascript",
    keyTakeaway: "Wrap object literals in `({ ... })` when returning them implicitly from an arrow function."
  },
  {
    id: "javascript-basic-033",
    number: 33,
    topic: "Functions & Arrow Functions",
    question: "How do default function parameters work in ES6, and when do they trigger?",
    answer: "Default parameters (`function greet(name = 'Guest')`) provide a fallback value only when the argument is omitted or explicitly `undefined`. Passing `null`, `0`, `false`, or `\"\"` does NOT trigger the default value.",
    code: `function greet(name = "Guest") {
  return \`Hello, \${name}\`;
}
console.log(greet()); // "Hello, Guest"
console.log(greet(undefined)); // "Hello, Guest"
console.log(greet(null)); // "Hello, null"`,
    language: "javascript",
    keyTakeaway: "Default parameters activate only for `undefined` or omitted arguments, not for `null`."
  },
  {
    id: "javascript-basic-034",
    number: 34,
    topic: "Functions & Arrow Functions",
    question: "What is the difference between rest parameters (`...args`) and the legacy `arguments` object?",
    answer: "Rest parameters collect trailing arguments into a real `Array` instance (with `.map`, `.reduce`, etc.), work in both regular and arrow functions, and must be the final parameter. The legacy `arguments` object is an array-like object (not a real Array), is unavailable in arrow functions, and contains all passed arguments.",
    code: `const sum = (...nums) => nums.reduce((acc, n) => acc + n, 0);
console.log(sum(1, 2, 3, 4)); // 10`,
    language: "javascript",
    keyTakeaway: "Prefer `...rest` parameters over `arguments` because `...rest` yields a real array and works in arrow functions."
  },
  {
    id: "javascript-basic-035",
    number: 35,
    topic: "Functions & Arrow Functions",
    question: "What does it mean that functions are 'first-class citizens' in JavaScript?",
    answer: "In JavaScript, functions are values (specifically callable objects). They can be stored in variables, placed inside arrays or objects, passed as arguments to other functions (callbacks), and returned from functions (higher-order functions).",
    code: `const applyTwice = (fn, value) => fn(fn(value));
const addOne = x => x + 1;
console.log(applyTwice(addOne, 5)); // 7`,
    language: "javascript",
    keyTakeaway: "Treating functions as values enables callbacks, higher-order functions, and functional composition."
  },
  {
    id: "javascript-basic-036",
    number: 36,
    topic: "Functions & Arrow Functions",
    question: "What does a JavaScript function return if there is no `return` statement or just `return;`?",
    answer: "A normal function without a `return` statement (or with a bare `return;`) automatically returns `undefined`. The only exception is a constructor invoked with `new`, which returns the newly created instance unless the constructor explicitly returns a non-primitive object.",
    code: `function logMsg(msg) {
  console.log(msg);
}
const result = logMsg("hi");
console.log(result); // undefined`,
    language: "javascript",
    keyTakeaway: "Functions without an explicit return value evaluate to `undefined`."
  },
  {
    id: "javascript-basic-037",
    number: 37,
    topic: "Functions & Arrow Functions",
    question: "What is an IIFE (Immediately Invoked Function Expression) and why was it historically used?",
    answer: "An IIFE is a function expression defined and executed immediately in one step: `(function() { ... })()`. Before ES6 `let`/`const` block scope and ES modules existed, IIFEs were the primary pattern for creating private scope and avoiding global namespace pollution.",
    code: `const counter = (() => {
  let value = 0;
  return () => ++value;
})();
console.log(counter(), counter()); // 1 2`,
    language: "javascript",
    keyTakeaway: "IIFEs execute immediately to create an isolated lexical scope."
  },
  {
    id: "javascript-basic-038",
    number: 38,
    topic: "Arrays & Array Methods",
    question: "What is the difference between `Array.prototype.slice()` and `Array.prototype.splice()`?",
    answer: "`slice(start, end)` is non-mutating: it returns a shallow copy of a subarray from `start` up to (but excluding) `end`. `splice(start, deleteCount, ...items)` mutates the original array in place by removing and/or inserting elements, and returns an array of the removed elements.",
    code: `const nums = [10, 20, 30, 40];
const part = nums.slice(1, 3); // [20, 30], nums unchanged
const removed = nums.splice(1, 2, 99); // removes [20, 30], inserts 99
console.log(nums); // [10, 99, 40]`,
    language: "javascript",
    keyTakeaway: "`slice` returns a non-mutating copy; `splice` mutates the original array in place."
  },
  {
    id: "javascript-basic-039",
    number: 39,
    topic: "Arrays & Array Methods",
    question: "How do `map()`, `filter()`, and `forEach()` differ?",
    answer: "`map()` transforms every element and returns a new array of the same length. `filter()` tests each element with a predicate and returns a new array of elements that pass. `forEach()` runs a side-effect callback for each element and always returns `undefined`.",
    code: `const nums = [1, 2, 3, 4];
const doubled = nums.map(n => n * 2); // [2, 4, 6, 8]
const evens = nums.filter(n => n % 2 === 0); // [2, 4]
const res = nums.forEach(n => n * 2); // undefined`,
    language: "javascript",
    keyTakeaway: "Use `map` for 1-to-1 transformation, `filter` for subsetting, and `forEach` only for side effects."
  },
  {
    id: "javascript-basic-040",
    number: 40,
    topic: "Arrays & Array Methods",
    question: "How does `Array.prototype.reduce()` work, and why should you pass an initial value?",
    answer: "`reduce((accumulator, current) => ..., initialValue)` folds an array down to a single value (number, object, array, etc.). Always pass `initialValue` because calling `reduce` on an empty array without an initial value throws a `TypeError`, and omitting it skips the first element as the initial accumulator.",
    code: `const items = [{ price: 10 }, { price: 25 }];
const total = items.reduce((sum, item) => sum + item.price, 0);
console.log(total); // 35`,
    language: "javascript",
    keyTakeaway: "Always provide an explicit `initialValue` to `reduce()` to prevent `TypeError` on empty arrays and type mismatches."
  },
  {
    id: "javascript-basic-041",
    number: 41,
    topic: "Arrays & Array Methods",
    question: "What is the classic gotcha with `Array.prototype.sort()` on numbers, and how do you sort safely without mutating?",
    answer: "By default, `arr.sort()` converts elements to strings and sorts in UTF-16 code unit order—so `[10, 2, 1].sort()` produces `[1, 10, 2]`. Furthermore, `sort()` mutates the array in place. Pass a comparator `(a, b) => a - b` for ascending numbers, and use `toSorted()` (ES2023) or `[...arr].sort(...)` to avoid mutating.",
    code: `const nums = [10, 2, 1];
const sorted = [...nums].sort((a, b) => a - b);
console.log(sorted); // [1, 2, 10]
console.log(nums); // [10, 2, 1]`,
    language: "javascript",
    keyTakeaway: "Always pass `(a, b) => a - b` to sort numbers and clone or use `toSorted()` to preserve immutability."
  },
  {
    id: "javascript-basic-042",
    number: 42,
    topic: "Arrays & Array Methods",
    question: "Compare `find()`, `findIndex()`, `some()`, and `every()` on arrays.",
    answer: "`find()` returns the first matching element (or `undefined`). `findIndex()` returns the index of the first matching element (or `-1`). `some()` returns `true` if at least one element passes the test. `every()` returns `true` only if all elements pass. All four short-circuit as soon as the outcome is determined.",
    code: `const nums = [3, 7, 12, 18];
console.log(nums.find(n => n > 10)); // 12
console.log(nums.findIndex(n => n > 10)); // 2
console.log(nums.some(n => n > 15)); // true
console.log(nums.every(n => n > 0)); // true`,
    language: "javascript",
    keyTakeaway: "`find`, `findIndex`, `some`, and `every` all short-circuit early instead of scanning the whole array."
  },
  {
    id: "javascript-basic-043",
    number: 43,
    topic: "Arrays & Array Methods",
    question: "How do `includes()` and `indexOf()` differ when checking array membership?",
    answer: "`includes(val)` returns a boolean and uses `SameValueZero` equality, meaning it can accurately find `NaN` (`[NaN].includes(NaN)` is `true`). `indexOf(val)` returns the first index (or `-1`) and uses strict `===`, so `[NaN].indexOf(NaN)` returns `-1`.",
    code: `const data = [1, NaN, 3];
console.log(data.includes(NaN)); // true
console.log(data.indexOf(NaN)); // -1`,
    language: "javascript",
    keyTakeaway: "Use `arr.includes()` for simple existence checks—it reads cleaner and handles `NaN` properly."
  },
  {
    id: "javascript-basic-044",
    number: 44,
    topic: "Arrays & Array Methods",
    question: "Compare `push`, `pop`, `shift`, and `unshift` in terms of behavior and time complexity.",
    answer: "`push()` appends to the end and `pop()` removes from the end; both are `O(1)`. `unshift()` prepends to index 0 and `shift()` removes index 0; both are `O(n)` because every remaining element must be re-indexed.",
    code: `const queue = ["a", "b"];
queue.push("c"); // ["a", "b", "c"] -> returns 3
const first = queue.shift(); // "a", queue is ["b", "c"]`,
    language: "javascript",
    keyTakeaway: "`push`/`pop` operate at the tail in `O(1)`, while `shift`/`unshift` shift all indices in `O(n)`."
  },
  {
    id: "javascript-basic-045",
    number: 45,
    topic: "Arrays & Array Methods",
    question: "How do `flat()` and `flatMap()` work?",
    answer: "`arr.flat(depth)` returns a new array with nested sub-arrays flattened up to `depth` (default `1`; use `Infinity` for arbitrary nesting). `arr.flatMap(fn)` maps each element and flattens the result by 1 level in a single pass, which is cleaner and faster than `.map().flat()`.",
    code: `const nested = [1, [2, [3, 4]]];
console.log(nested.flat(2)); // [1, 2, 3, 4]

const sentences = ["hello world", "foo bar"];
console.log(sentences.flatMap(s => s.split(" "))); // ["hello", "world", "foo", "bar"]`,
    language: "javascript",
    keyTakeaway: "Use `flatMap()` when a mapping callback produces arrays (or zero items) that you want flattened one level."
  },
  {
    id: "javascript-basic-046",
    number: 46,
    topic: "Arrays & Array Methods",
    question: "Why is `Array.isArray(val)` preferred over `typeof val` or `instanceof Array`?",
    answer: "`typeof []` returns `'object'`. `val instanceof Array` fails if the array was created in a different realm (such as an `<iframe>`), because each realm has its own `Array` constructor. `Array.isArray()` reliably checks the internal `[[Array]]` brand across realms.",
    code: `console.log(Array.isArray([1, 2])); // true
console.log(Array.isArray({ length: 2 })); // false`,
    language: "javascript",
    keyTakeaway: "`Array.isArray()` is the standard, cross-realm-safe way to detect arrays."
  },
  {
    id: "javascript-basic-047",
    number: 47,
    topic: "Arrays & Array Methods",
    question: "How does `Array.from()` work, and how can you generate a sequence of numbers with it?",
    answer: "`Array.from(iterableOrArrayLike, mapFn)` creates a shallow-copied real `Array` from an iterable (`Set`, `Map`, `String`, `NodeList`) or an array-like object (`{ length: n }`). Passing a mapping function as the second argument lets you generate sequences cleanly.",
    code: `const range = Array.from({ length: 5 }, (_, i) => i + 1);
console.log(range); // [1, 2, 3, 4, 5]

const unique = Array.from(new Set([1, 1, 2, 3]));
console.log(unique); // [1, 2, 3]`,
    language: "javascript",
    keyTakeaway: "`Array.from({ length: n }, (_, i) => ...)` is a concise idiom for building index-based arrays."
  },
  {
    id: "javascript-basic-048",
    number: 48,
    topic: "Arrays & Array Methods",
    question: "What does `arr.at(-1)` do compared to `arr[arr.length - 1]`?",
    answer: "Introduced in ES2022, `.at(index)` accepts negative integers to count backward from the end of an array or string (`-1` is the last item, `-2` is second-to-last), avoiding verbose `arr[arr.length - 1]` expressions. Note that `arr[-1]` looks up a literal `'-1'` property and returns `undefined`.",
    code: `const letters = ["a", "b", "c"];
console.log(letters.at(-1)); // "c"
console.log(letters[-1]); // undefined`,
    language: "javascript",
    keyTakeaway: "Use `.at(-1)` for negative indexing instead of `arr[arr.length - 1]`."
  },
  {
    id: "javascript-basic-049",
    number: 49,
    topic: "Objects & Properties",
    question: "When should you use bracket notation (`obj[key]`) instead of dot notation (`obj.key`)?",
    answer: "Dot notation requires a valid identifier literal (`user.name`). Use bracket notation whenever the property name is stored in a variable, computed dynamically, contains spaces/hyphens/special characters, or starts with a digit.",
    code: `const key = "role";
const user = { name: "Sam", role: "admin", "first-login": true };
console.log(user[key]); // "admin"
console.log(user["first-login"]); // true`,
    language: "javascript",
    keyTakeaway: "Use bracket notation for dynamic keys or property names that aren't valid JS identifiers."
  },
  {
    id: "javascript-basic-050",
    number: 50,
    topic: "Objects & Properties",
    question: "What are ES6 shorthand properties, shorthand methods, and computed property names?",
    answer: "ES6 lets you write `{ name }` instead of `{ name: name }` when variable and key names match, `{ greet() {} }` for methods, and `{ [expr]: value }` to evaluate an expression dynamically as a property key inside an object literal.",
    code: `const field = "email";
const name = "Kai";
const user = {
  name,
  [field]: "kai@example.com",
  greet() { return \`Hi, \${this.name}\`; }
};
console.log(user.email, user.greet());`,
    language: "javascript",
    keyTakeaway: "Computed property keys `[expr]` and shorthand syntax make dynamic object literals cleaner."
  },
  {
    id: "javascript-basic-051",
    number: 51,
    topic: "Objects & Properties",
    question: "How do `in`, `hasOwnProperty`, and `Object.hasOwn()` differ when checking object properties?",
    answer: "The `in` operator returns `true` for both own properties and inherited prototype properties (like `'toString' in {}`). `obj.hasOwnProperty(key)` checks only own properties, but fails on `Object.create(null)` objects or if overridden. `Object.hasOwn(obj, key)` (ES2022) safely checks own properties on any object.",
    code: `const obj = { a: 1 };
console.log("toString" in obj); // true (inherited)
console.log(Object.hasOwn(obj, "toString")); // false
console.log(Object.hasOwn(obj, "a")); // true`,
    language: "javascript",
    keyTakeaway: "Prefer `Object.hasOwn(obj, key)` to safely check own properties without prototype surprises."
  },
  {
    id: "javascript-basic-052",
    number: 52,
    topic: "Objects & Properties",
    question: "What do `Object.keys()`, `Object.values()`, `Object.entries()`, and `Object.fromEntries()` return?",
    answer: "`Object.keys(obj)` returns an array of own enumerable string keys; `Object.values(obj)` returns their values; `Object.entries(obj)` returns `[key, value]` pairs. `Object.fromEntries(entries)` reverses `Object.entries()`, converting key-value pairs (or a `Map`) back into a plain object.",
    code: `const scores = { alice: 90, bob: 75 };
const boosted = Object.fromEntries(
  Object.entries(scores).map(([name, s]) => [name, s + 5])
);
console.log(boosted); // { alice: 95, bob: 80 }`,
    language: "javascript",
    keyTakeaway: "Combine `Object.entries()` with `Object.fromEntries()` to map or filter objects functionally."
  },
  {
    id: "javascript-basic-053",
    number: 53,
    topic: "Objects & Properties",
    question: "What is the difference between `Object.freeze()` and `Object.seal()`?",
    answer: "`Object.seal(obj)` prevents adding or deleting properties, and marks existing properties non-configurable, but still allows modifying existing writable property values. `Object.freeze(obj)` does all of that AND makes existing data properties read-only (shallowly—nested objects remain mutable unless frozen recursively).",
    code: `const sealed = Object.seal({ count: 1 });
sealed.count = 2; // Allowed
sealed.extra = 3; // Ignored (TypeError in strict mode)

const frozen = Object.freeze({ count: 1 });
frozen.count = 2; // Ignored (TypeError in strict mode)`,
    language: "javascript",
    keyTakeaway: "`seal` locks structure; `freeze` locks both structure and shallow property values."
  },
  {
    id: "javascript-basic-054",
    number: 54,
    topic: "Objects & Properties",
    question: "How does `Object.assign()` behave, and what is its shallow-copy pitfall?",
    answer: "`Object.assign(target, ...sources)` copies own enumerable properties from source objects into `target` (mutating and returning `target`). Because it performs a shallow copy, nested objects still share references with the original source. Also, it runs getters during reading and does not preserve property descriptors.",
    code: `const original = { a: 1, nested: { b: 2 } };
const copy = Object.assign({}, original);
copy.nested.b = 99;
console.log(original.nested.b); // 99 (shared nested reference!)`,
    language: "javascript",
    keyTakeaway: "`Object.assign({}, src)` only clones top-level properties; nested objects remain shared references."
  },
  {
    id: "javascript-basic-055",
    number: 55,
    topic: "Objects & Properties",
    question: "What happens when you use the `delete` operator on an object property vs an array element?",
    answer: "`delete obj.prop` removes the property completely from the object and returns `true` (unless non-configurable). Using `delete arr[i]` on an array removes the element at index `i` but leaves an empty slot (`undefined` hole), keeping `arr.length` unchanged—use `splice()` or `filter()` instead.",
    code: `const arr = [10, 20, 30];
delete arr[1];
console.log(arr); // [10, <1 empty item>, 30]
console.log(arr.length); // 3`,
    language: "javascript",
    keyTakeaway: "Never use `delete` on array indices because it creates sparse arrays; use `splice()` or `filter()`."
  },
  {
    id: "javascript-basic-056",
    number: 56,
    topic: "Strings & Template Literals",
    question: "What advantages do template literals have over single or double-quoted strings?",
    answer: "Template literals (enclosed in backticks `` ` ``) support embedded JavaScript expressions via `${expression}`, native multiline strings without `\\n` escapes, and tagged template functions for custom parsing (like CSS-in-JS or SQL sanitization).",
    code: `const item = "Coffee";
const price = 4.5;
const receipt = \`Item: \${item}
Total: $\${(price * 1.1).toFixed(2)}\`;
console.log(receipt);`,
    language: "javascript",
    keyTakeaway: "Use template literals for readable string interpolation and multiline strings."
  },
  {
    id: "javascript-basic-057",
    number: 57,
    topic: "Strings & Template Literals",
    question: "How do `String.prototype.slice()` and `String.prototype.substring()` differ?",
    answer: "Both extract characters between two indices without mutating the string. `slice(start, end)` accepts negative indices (counting from the end) and returns `\"\"` if `start > end`. `substring(start, end)` treats negative numbers as `0` and automatically swaps `start` and `end` if `start > end`.",
    code: `const word = "JavaScript";
console.log(word.slice(-6)); // "Script"
console.log(word.substring(4, 0)); // "Java" (swaps 0 and 4)
console.log(word.slice(4, 0)); // ""`,
    language: "javascript",
    keyTakeaway: "Prefer `str.slice()` because its negative-index support is predictable and consistent with `Array.prototype.slice()`."
  },
  {
    id: "javascript-basic-058",
    number: 58,
    topic: "Strings & Template Literals",
    question: "What is the difference between `str.replace()` and `str.replaceAll()`?",
    answer: "When given a string pattern, `str.replace('a', 'b')` replaces ONLY the first occurrence of `'a'`. `str.replaceAll('a', 'b')` (ES2021) replaces every occurrence. If you pass a RegExp to `replaceAll()`, it must include the global `g` flag or it throws a `TypeError`.",
    code: `const text = "foo-bar-foo";
console.log(text.replace("foo", "baz")); // "baz-bar-foo"
console.log(text.replaceAll("foo", "baz")); // "baz-bar-baz"`,
    language: "javascript",
    keyTakeaway: "Use `replaceAll()` when replacing all instances of a plain substring without crafting a regex."
  },
  {
    id: "javascript-basic-059",
    number: 59,
    topic: "Strings & Template Literals",
    question: "How do `split()` and `join()` work together on strings and arrays?",
    answer: "`str.split(separator)` breaks a string into an array of substrings divided at `separator` (splitting by `\"\"` splits into characters, though `Array.from(str)` handles Unicode emoji/surrogate pairs more safely). `arr.join(separator)` concatenates all array elements into a single string with `separator` between them (defaulting to `\",\"`).",
    code: `const slug = "hello world js".split(" ").join("-");
console.log(slug); // "hello-world-js"`,
    language: "javascript",
    keyTakeaway: "`split()` converts a string into an array; `join()` converts an array back into a string."
  },
  {
    id: "javascript-basic-060",
    number: 60,
    topic: "Strings & Template Literals",
    question: "Which string methods check substrings or whitespace cleanly in ES6+?",
    answer: "Use `str.includes(sub)`, `str.startsWith(prefix)`, and `str.endsWith(suffix)` instead of `indexOf(...) !== -1`. Use `str.trim()`, `str.trimStart()`, and `str.trimEnd()` to strip whitespace, and `str.padStart(len, char)` / `str.padEnd()` for fixed-width formatting.",
    code: `const file = "  report.pdf  ".trim();
console.log(file.endsWith(".pdf")); // true
console.log("7".padStart(3, "0")); // "007"`,
    language: "javascript",
    keyTakeaway: "`includes`, `startsWith`, `endsWith`, `trim`, and `padStart` replace clunky `indexOf` and regex boilerplate."
  },
  {
    id: "javascript-basic-061",
    number: 61,
    topic: "Strings & Template Literals",
    question: "Why does `'😀'.length` evaluate to `2` in JavaScript?",
    answer: "JavaScript strings are sequences of 16-bit UTF-16 code units. Characters outside the Basic Multilingual Plane (like most emojis) require a surrogate pair—two 16-bit code units—so `.length` returns `2`. Iterating with `for...of` or `[...'😀'].length` splits by Unicode code points and gives `1`.",
    code: `const emoji = "😀";
console.log(emoji.length); // 2 (UTF-16 code units)
console.log([...emoji].length); // 1 (Unicode code points)`,
    language: "javascript",
    keyTakeaway: "`str.length` counts UTF-16 code units, not visual characters; use spread `[...str]` or `Intl.Segmenter` for accurate counts."
  },
  {
    id: "javascript-basic-062",
    number: 62,
    topic: "Destructuring & Spread/Rest",
    question: "How does array destructuring work, including skipping items and setting default values?",
    answer: "Array destructuring unpacks values by position into variables. You can skip elements using extra commas, provide default values with `=`, and collect trailing items with `...rest`. It also enables swapping two variables in one statement without a temporary variable.",
    code: `const [first, , third = 30, ...others] = [10, 20, undefined, 40, 50];
console.log(first, third, others); // 10, 30, [40, 50]

let a = 1, b = 2;
[a, b] = [b, a]; // swaps to a=2, b=1`,
    language: "javascript",
    keyTakeaway: "Array destructuring matches by index, supports defaults for `undefined`, and swaps variables cleanly."
  },
  {
    id: "javascript-basic-063",
    number: 63,
    topic: "Destructuring & Spread/Rest",
    question: "How do you rename variables, assign defaults, and destructure nested objects?",
    answer: "In object destructuring, properties match by key name. Use `{ originalKey: localAlias = defaultVal }` to both rename the extracted variable and provide a fallback if the property is `undefined`. Nested objects can be unpacked recursively in the same pattern.",
    code: `const response = { id: 7, user: { name: "Nora" } };
const { id: userId, role = "member", user: { name: userName } } = response;
console.log(userId, role, userName); // 7, "member", "Nora"`,
    language: "javascript",
    keyTakeaway: "In `{ prop: alias = def }`, the left side is the source key and the right side is the new local variable name."
  },
  {
    id: "javascript-basic-064",
    number: 64,
    topic: "Destructuring & Spread/Rest",
    question: "What happens if you destructure a property from `null` or `undefined`?",
    answer: "Attempting to destructure `null` or `undefined` throws a `TypeError: Cannot destructure property ... of 'null'/'undefined'`. In function parameters, guard against missing objects by defaulting the parameter itself to `{}` (e.g., `function init({ theme = 'dark' } = {})`).",
    code: `function render({ title = "Untitled" } = {}) {
  return title;
}
console.log(render()); // "Untitled" (no TypeError)`,
    language: "javascript",
    keyTakeaway: "Default destructured object parameters to `= {}` so calling the function with no arguments never throws."
  },
  {
    id: "javascript-basic-065",
    number: 65,
    topic: "Destructuring & Spread/Rest",
    question: "What is the difference between the spread operator (`...`) and the rest syntax (`...`)?",
    answer: "They share the `...` token but perform opposite operations based on context. **Spread** expands an iterable or object properties into individual elements/entries (in function calls, array literals, or object literals). **Rest** collects multiple remaining elements or properties into a single array or object (in function parameters or destructuring).",
    code: `const nums = [1, 2, 3];
console.log(Math.max(...nums)); // Spread: expands to Math.max(1, 2, 3)

const [head, ...tail] = nums; // Rest: collects [2, 3]
console.log(head, tail); // 1, [2, 3]`,
    language: "javascript",
    keyTakeaway: "Spread expands a collection into parts; Rest gathers remaining parts into a collection."
  },
  {
    id: "javascript-basic-066",
    number: 66,
    topic: "Destructuring & Spread/Rest",
    question: "How does object spread `{ ...a, ...b }` handle duplicate keys and nested objects?",
    answer: "When spreading multiple objects into a new object literal, later properties overwrite earlier properties with the same key. Like `Object.assign()`, object spread copies only own enumerable properties and performs a **shallow** copy—nested objects still share references.",
    code: `const defaults = { theme: "light", retries: 3 };
const custom = { theme: "dark" };
const config = { ...defaults, ...custom };
console.log(config); // { theme: "dark", retries: 3 }`,
    language: "javascript",
    keyTakeaway: "Object spread merges shallowly from left to right, with later keys overriding earlier ones."
  },
  {
    id: "javascript-basic-067",
    number: 67,
    topic: "Destructuring & Spread/Rest",
    question: "How can you omit a property from an object non-mutatively using destructuring and rest?",
    answer: "You can destructure out the property you want to drop and gather the remaining own enumerable properties using object rest (`...rest`). This avoids mutating the original object with `delete`.",
    code: `const user = { id: 1, passwordHash: "secret", email: "a@b.com" };
const { passwordHash, ...safeUser } = user;
console.log(safeUser); // { id: 1, email: "a@b.com" }`,
    language: "javascript",
    keyTakeaway: "Object rest destructuring `const { omitKey, ...rest } = obj` cleanly creates a copy without `omitKey`."
  },
  {
    id: "javascript-basic-068",
    number: 68,
    topic: "Basic DOM & Events",
    question: "What is the difference between `document.getElementById()`, `querySelector()`, and `querySelectorAll()`?",
    answer: "`getElementById(id)` returns the single element matching that ID (or `null`), without `#`. `querySelector(cssSelector)` returns the first matching element for any CSS selector (or `null`). `querySelectorAll(cssSelector)` returns a static `NodeList` of all matching elements.",
    code: `const header = document.getElementById("main-header");
const firstBtn = document.querySelector(".card > button.primary");
const allItems = document.querySelectorAll("ul.nav li");`,
    language: "javascript",
    keyTakeaway: "`querySelector` returns the first match; `querySelectorAll` returns a static `NodeList` of all matches."
  },
  {
    id: "javascript-basic-069",
    number: 69,
    topic: "Basic DOM & Events",
    question: "What is the difference between a `NodeList` and an `HTMLCollection`?",
    answer: "`querySelectorAll()` returns a **static `NodeList`** (it does not update if the DOM changes later, can contain any node type, and has `.forEach()`). Methods like `getElementsByClassName()` return a **live `HTMLCollection`** (automatically updates as DOM elements are added/removed, contains only Element nodes, and lacks `.forEach()`).",
    code: `const liveList = document.getElementsByClassName("item");
const staticList = document.querySelectorAll(".item");
// Converting either to a full Array:
const arr = [...staticList];`,
    language: "javascript",
    keyTakeaway: "`querySelectorAll` returns a static `NodeList` with `.forEach()`, whereas `getElementsByClassName` returns a live `HTMLCollection`."
  },
  {
    id: "javascript-basic-070",
    number: 70,
    topic: "Basic DOM & Events",
    question: "Compare `textContent`, `innerText`, and `innerHTML` on a DOM element.",
    answer: "`textContent` gets/sets the raw text of a node and all descendants regardless of CSS styling—it is fast and safe from XSS. `innerText` is layout-aware (respects `display: none` and CSS formatting, triggering reflow). `innerHTML` parses and serializes HTML markup, which introduces XSS risks if given untrusted user input.",
    code: `const el = document.querySelector("#greeting");
el.textContent = "<script>alert(1)</script>"; // Safely rendered as literal text`,
    language: "javascript",
    keyTakeaway: "Use `textContent` for plain text (faster and XSS-safe); avoid `innerHTML` with untrusted input."
  },
  {
    id: "javascript-basic-071",
    number: 71,
    topic: "Basic DOM & Events",
    question: "How do `element.append()` and `element.appendChild()` differ?",
    answer: "`appendChild(node)` only accepts a single `Node` object and returns that appended node. `append(...items)` (newer DOM API) accepts multiple `Node` objects AND plain text strings, and returns `undefined`.",
    code: `const list = document.querySelector("ul");
const li = document.createElement("li");
li.textContent = "New item";
list.append(li, " — trailing text");`,
    language: "javascript",
    keyTakeaway: "`append()` accepts multiple nodes and strings; `appendChild()` only accepts one Node."
  },
  {
    id: "javascript-basic-072",
    number: 72,
    topic: "Basic DOM & Events",
    question: "How do you safely read and modify CSS classes and `data-*` attributes on a DOM element?",
    answer: "Use `element.classList` (`add`, `remove`, `toggle`, `contains`, `replace`) instead of overwriting `className` string. For custom `data-*` HTML attributes (e.g., `data-user-id=\"42\"`), access them via `element.dataset.userId` (camelCased automatically).",
    code: `const card = document.querySelector(".card");
card.classList.toggle("active");
console.log(card.dataset.userId); // reads data-user-id`,
    language: "javascript",
    keyTakeaway: "Use `classList` for class manipulation and `dataset` for reading/writing `data-*` attributes."
  },
  {
    id: "javascript-basic-073",
    number: 73,
    topic: "Basic DOM & Events",
    question: "Why is `addEventListener()` preferred over inline `onclick` HTML attributes or `element.onclick = fn`?",
    answer: "`element.onclick = fn` can only hold a single handler—assigning another overwrites the previous one. `addEventListener(type, fn, options)` lets you attach multiple independent listeners, pass options like `{ once: true }` or `{ passive: true }`, and cleanly remove listeners with `removeEventListener()`.",
    code: `const btn = document.querySelector("#save");
btn.addEventListener("click", () => console.log("Saved!"), { once: true });`,
    language: "javascript",
    keyTakeaway: "`addEventListener` supports multiple handlers, lifecycle options (`once`, `capture`, `passive`), and clean removal."
  },
  {
    id: "javascript-basic-074",
    number: 74,
    topic: "Basic DOM & Events",
    question: "What is the difference between `event.target` and `event.currentTarget`?",
    answer: "`event.target` is the deepest DOM element where the event originally occurred (e.g., an icon `<span>` inside a `<button>`). `event.currentTarget` is the element to which the event listener is actually attached (e.g., the `<button>`).",
    code: `button.addEventListener("click", (e) => {
  console.log(e.target); // Could be <span> inside <button>
  console.log(e.currentTarget); // Always <button>
});`,
    language: "javascript",
    keyTakeaway: "`event.target` is the click origin; `event.currentTarget` is the element running the listener."
  },
  {
    id: "javascript-basic-075",
    number: 75,
    topic: "Basic DOM & Events",
    question: "What is the difference between `event.preventDefault()` and `event.stopPropagation()`?",
    answer: "`event.preventDefault()` cancels the browser's default built-in action for that event (such as submitting/reloading a `<form>` or following an `<a>` link), without stopping bubbling. `event.stopPropagation()` stops the event from bubbling/capturing to ancestor or descendant listeners, without canceling the browser's default action.",
    code: `form.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevents full page reload
  submitViaFetch();
});`,
    language: "javascript",
    keyTakeaway: "`preventDefault` blocks browser default behavior; `stopPropagation` blocks DOM tree event traversal."
  },
  {
    id: "javascript-basic-076",
    number: 76,
    topic: "Basic DOM & Events",
    question: "What is the difference between the `DOMContentLoaded` event and the `window` `load` event?",
    answer: "`DOMContentLoaded` fires as soon as the initial HTML document has been completely parsed and deferred scripts have executed, without waiting for images, stylesheets, or subframes. `load` fires later, only after the entire page including all images, CSS, and external resources has finished downloading.",
    code: `document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM ready for manipulation");
});`,
    language: "javascript",
    keyTakeaway: "Initialize DOM-dependent scripts on `DOMContentLoaded` (or use `<script defer>`) rather than waiting for `load`."
  },
  {
    id: "javascript-basic-077",
    number: 77,
    topic: "Basic DOM & Events",
    question: "How do `<script>`, `<script async>`, and `<script defer>` differ when loading external scripts?",
    answer: "A plain `<script>` pauses HTML parsing while the script downloads and executes immediately. `<script async>` downloads in parallel and interrupts HTML parsing as soon as it arrives (execution order is not guaranteed). `<script defer>` downloads in parallel and executes in document order right before `DOMContentLoaded`.",
    language: "javascript",
    keyTakeaway: "Use `<script defer>` for scripts that depend on the DOM or each other's order."
  },
  {
    id: "javascript-basic-078",
    number: 78,
    topic: "JSON & Browser Storage",
    question: "What are `JSON.stringify()` and `JSON.parse()`, and which JavaScript values are omitted or altered by `JSON.stringify()`?",
    answer: "`JSON.stringify()` serializes a JS value into a JSON string; `JSON.parse()` parses a JSON string back into a JS value. `JSON.stringify()` omits object properties whose values are `undefined`, functions, or `Symbol`s (and turns those values into `null` inside arrays), converts `NaN`/`Infinity` to `null`, serializes `Date` objects to ISO strings, and throws on `BigInt` or circular references.",
    code: `const data = { a: 1, b: undefined, fn: () => {}, arr: [1, undefined] };
console.log(JSON.stringify(data)); // '{"a":1,"arr":[1,null]}'`,
    language: "javascript",
    keyTakeaway: "JSON only supports strings, finite numbers, booleans, `null`, arrays, and plain objects—functions, `undefined`, and `BigInt` don't survive."
  },
  {
    id: "javascript-basic-079",
    number: 79,
    topic: "JSON & Browser Storage",
    question: "How do `localStorage`, `sessionStorage`, and cookies compare in the browser?",
    answer: "`localStorage` persists across browser restarts with ~5-10MB capacity per origin. `sessionStorage` lasts only for the current tab/session (cleared when the tab closes). Both store only strings synchronously and are not sent on HTTP requests. Cookies are small (~4KB), have expiration dates and `HttpOnly`/`Secure` flags, and are automatically sent with matching HTTP requests.",
    code: `const prefs = { theme: "dark" };
localStorage.setItem("prefs", JSON.stringify(prefs));
const saved = JSON.parse(localStorage.getItem("prefs") || "{}");`,
    language: "javascript",
    keyTakeaway: "Use `localStorage`/`sessionStorage` for client-only stringified state, and `HttpOnly` cookies for sensitive auth tokens."
  },
  {
    id: "javascript-basic-080",
    number: 80,
    topic: "JSON & Browser Storage",
    question: "What happens if `JSON.parse()` receives invalid JSON, and how should you handle it?",
    answer: "`JSON.parse()` throws a `SyntaxError` whenever the input string is malformed JSON (e.g., single quotes, trailing commas, unquoted keys, or `undefined`). Always wrap `JSON.parse()` on untrusted or storage-derived strings inside a `try...catch` block.",
    code: `function safeJsonParse(raw, fallback = null) {
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}`,
    language: "javascript",
    keyTakeaway: "Wrap `JSON.parse()` in `try...catch` because malformed input throws a synchronous `SyntaxError`."
  },
  {
    id: "javascript-basic-081",
    number: 81,
    topic: "JSON & Browser Storage",
    question: "What does a `toJSON()` method on an object do during `JSON.stringify()`?",
    answer: "If an object has a `toJSON()` method (like `Date.prototype.toJSON`), `JSON.stringify()` automatically calls it and serializes whatever `toJSON()` returns instead of the object's raw properties.",
    code: `const secretUser = {
  name: "Leo",
  token: "xyz",
  toJSON() { return { name: this.name }; }
};
console.log(JSON.stringify(secretUser)); // '{"name":"Leo"}'`,
    language: "javascript",
    keyTakeaway: "Implement `toJSON()` on classes or objects to customize serialization and exclude sensitive fields."
  },
  {
    id: "javascript-basic-082",
    number: 82,
    topic: "Error Handling & Debugging",
    question: "How do `try`, `catch`, and `finally` work together?",
    answer: "Code inside `try` runs first; if an exception is thrown, control jumps immediately to `catch (err)`. The `finally` block always executes afterward—whether an error was thrown, caught, or even if `try`/`catch` executes a `return` statement—making it ideal for cleanup like closing connections or clearing loading flags.",
    code: `let loading = true;
try {
  JSON.parse("{bad");
} catch (err) {
  console.error("Parse failed:", err.message);
} finally {
  loading = false; // Always runs
}`,
    language: "javascript",
    keyTakeaway: "`finally` is guaranteed to run after `try`/`catch`, ideal for releasing resources or resetting state."
  },
  {
    id: "javascript-basic-083",
    number: 83,
    topic: "Error Handling & Debugging",
    question: "What are the most common built-in JavaScript error types (`ReferenceError`, `TypeError`, `SyntaxError`, `RangeError`)?",
    answer: "`ReferenceError` occurs when accessing an undeclared variable or a variable in TDZ. `TypeError` occurs when an operation is performed on an incompatible type (e.g., calling `null.foo()` or reassigning a `const`). `SyntaxError` occurs for invalid JS code or invalid `JSON.parse()`. `RangeError` occurs when a numeric value is outside an allowed range (e.g., `new Array(-1)` or stack overflow).",
    language: "javascript",
    keyTakeaway: "Knowing the built-in error classes quickly pinpoints whether a bug is a scope, type, syntax, or bounds issue."
  },
  {
    id: "javascript-basic-084",
    number: 84,
    topic: "Error Handling & Debugging",
    question: "What does `console.table()`, `console.time()`, and `debugger` do during browser/Node debugging?",
    answer: "`console.table(arrOrObj)` formats arrays of objects as a sortable table in DevTools. `console.time('label')` and `console.timeEnd('label')` measure elapsed milliseconds for a block. Placing a `debugger;` statement pauses execution at that exact line whenever DevTools is open.",
    language: "javascript",
    keyTakeaway: "Beyond `console.log`, `console.table`, `console.time`, and `debugger` speed up inspecting data and performance."
  },
  {
    id: "javascript-basic-085",
    number: 85,
    topic: "Numbers, Math & Dates",
    question: "How do `Math.floor()`, `Math.ceil()`, `Math.round()`, and `Math.trunc()` differ on negative numbers?",
    answer: "`Math.floor()` rounds down toward negative infinity (`-4.2` -> `-5`). `Math.ceil()` rounds up toward positive infinity (`-4.2` -> `-4`). `Math.round()` rounds to nearest integer (`-4.5` -> `-4`). `Math.trunc()` simply strips the decimal part toward zero (`-4.9` -> `-4`).",
    code: `console.log(Math.floor(-4.2)); // -5
console.log(Math.trunc(-4.2)); // -4
console.log(Math.ceil(-4.2));  // -4`,
    language: "javascript",
    keyTakeaway: "Use `Math.trunc()` when you want to drop decimals toward zero on both positive and negative numbers."
  },
  {
    id: "javascript-basic-086",
    number: 86,
    topic: "Numbers, Math & Dates",
    question: "How do you generate a random integer between `min` and `max` (inclusive) using `Math.random()`?",
    answer: "`Math.random()` returns a floating-point number in `[0, 1)` (including 0, excluding 1). Scaling by `(max - min + 1)`, taking `Math.floor()`, and adding `min` yields a uniform integer in `[min, max]`.",
    code: `function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(randomInt(1, 6)); // 1..6`,
    language: "javascript",
    keyTakeaway: "Multiply `Math.random()` by `(max - min + 1)` and floor it so `max` is included with equal probability."
  },
  {
    id: "javascript-basic-087",
    number: 87,
    topic: "Numbers, Math & Dates",
    question: "What are the common pitfalls when working with JavaScript's `Date` object?",
    answer: "Months in `new Date(year, month, day)` are 0-indexed (`0` = January, `11` = December). `getDay()` returns the day of the week (0 = Sunday), whereas `getDate()` returns the day of the month (1..31). Also, `Date` instances are mutable, and parsing non-ISO date strings varies by locale/browser.",
    code: `const d = new Date(2026, 0, 15); // Jan 15, 2026 (month 0 = January)
console.log(d.getMonth()); // 0
console.log(d.getDate()); // 15`,
    language: "javascript",
    keyTakeaway: "Remember `Date` months are 0-indexed (`0..11`) and `Date.now()` gives the current UTC timestamp in milliseconds."
  },
  {
    id: "javascript-basic-088",
    number: 88,
    topic: "Numbers, Math & Dates",
    question: "What does `Number.prototype.toFixed(n)` return, and what common mistake do beginners make with it?",
    answer: "`num.toFixed(n)` formats a number to `n` decimal places and returns a **string**, not a number. Adding another number to the result of `.toFixed()` performs string concatenation unless wrapped in `Number(...)`.",
    code: `const price = 12.345;
const formatted = price.toFixed(2); // "12.35" (string!)
console.log(typeof formatted); // "string"
console.log(Number(formatted) + 1); // 13.35`,
    language: "javascript",
    keyTakeaway: "`toFixed()` returns a formatted string, so convert back with `Number()` before doing further arithmetic."
  },
  {
    id: "javascript-basic-089",
    number: 89,
    topic: "Type Coercion & Equality",
    question: "What is the result of `\"\" + 1 + 0` vs `\"\" - 1 + 0` vs `true + false`?",
    answer: "`\"\" + 1 + 0` evaluates left-to-right: `\"\" + 1` becomes `\"1\"`, then `\"1\" + 0` becomes `\"10\"`. `\"\" - 1 + 0` uses `-` first, coercing `\"\"` to `0`, giving `-1 + 0 = -1`. `true + false` has no strings, so booleans coerce to numbers `1 + 0 = 1`.",
    code: `console.log("" + 1 + 0); // "10"
console.log("" - 1 + 0); // -1
console.log(true + false); // 1`,
    language: "javascript",
    keyTakeaway: "`+` triggers string concatenation if either operand is a string; otherwise `+` and `-` coerce operands to numbers."
  },
  {
    id: "javascript-basic-090",
    number: 90,
    topic: "Type Coercion & Equality",
    question: "Why does `[1, 2] + [3, 4]` evaluate to `'1,23,4'`?",
    answer: "The `+` operator does not concatenate arrays. When applied to objects/arrays, `+` converts them to primitives via `toString()`. `[1, 2].toString()` is `'1,2'` and `[3, 4].toString()` is `'3,4'`, so string concatenation yields `'1,23,4'`. Use `[...a, ...b]` or `a.concat(b)` to combine arrays.",
    code: `console.log([1, 2] + [3, 4]); // "1,23,4"
console.log([...[1, 2], ...[3, 4]]); // [1, 2, 3, 4]`,
    language: "javascript",
    keyTakeaway: "Use spread `[...a, ...b]` or `.concat()` to merge arrays; `+` converts arrays to comma-joined strings."
  },
  {
    id: "javascript-basic-091",
    number: 91,
    topic: "Arrays & Array Methods",
    question: "How do you remove duplicate values from an array in one line in ES6?",
    answer: "Pass the array into `new Set(arr)` (which automatically enforces uniqueness using `SameValueZero`) and spread it back into an array literal: `[...new Set(arr)]`. For arrays of objects, deduplicate by a key using a `Map`.",
    code: `const tags = ["js", "css", "js", "html", "css"];
const uniqueTags = [...new Set(tags)];
console.log(uniqueTags); // ["js", "css", "html"]`,
    language: "javascript",
    keyTakeaway: "`[...new Set(arr)]` deduplicates primitive arrays cleanly while preserving insertion order."
  },
  {
    id: "javascript-basic-092",
    number: 92,
    topic: "Arrays & Array Methods",
    question: "What is the difference between `arr.reverse()` and `arr.toReversed()` (and `sort` vs `toSorted`)?",
    answer: "Classic `reverse()`, `sort()`, and `splice()` mutate the original array in place. ES2023 introduced non-mutating counterparts—`toReversed()`, `toSorted()`, `toSpliced()`, and `with(index, value)`—which return a new copied array without altering the original.",
    code: `const orig = [3, 1, 2];
const sorted = orig.toSorted((a, b) => a - b);
console.log(sorted); // [1, 2, 3]
console.log(orig); // [3, 1, 2]`,
    language: "javascript",
    keyTakeaway: "ES2023's `toSorted()`, `toReversed()`, `toSpliced()`, and `with()` provide safe non-mutating array updates."
  },
  {
    id: "javascript-basic-093",
    number: 93,
    topic: "Arrays & Array Methods",
    question: "Can you stop a `forEach()` loop early using `break` or `return`?",
    answer: "No. `break` inside a `forEach` callback causes a `SyntaxError`, and `return` only exits the current callback invocation (acting like `continue`), so the loop still runs for every remaining element. Use a `for...of` loop, `.some()`, or `.find()` whenever you need early termination.",
    code: `const nums = [1, 2, 3, 4];
for (const n of nums) {
  if (n === 3) break; // Stops cleanly at 3
  console.log(n); // 1, 2
}`,
    language: "javascript",
    keyTakeaway: "Use `for...of`, `some()`, or `find()` instead of `forEach()` whenever early exit is needed."
  },
  {
    id: "javascript-basic-094",
    number: 94,
    topic: "Functions & Arrow Functions",
    question: "What is a callback function, and how can synchronous callbacks differ from asynchronous callbacks?",
    answer: "A callback is a function passed as an argument to another function to be invoked later. Synchronous callbacks execute immediately before the outer function finishes (e.g., `arr.map(fn)` or `arr.sort(cmp)`). Asynchronous callbacks are scheduled to run later after an event, timer, or I/O operation completes (e.g., `setTimeout(fn, 100)` or `addEventListener`).",
    language: "javascript",
    keyTakeaway: "Not all callbacks are asynchronous—array methods like `map` and `filter` invoke callbacks synchronously."
  },
  {
    id: "javascript-basic-095",
    number: 95,
    topic: "Functions & Arrow Functions",
    question: "What makes a function a 'pure function'?",
    answer: "A pure function (1) always returns the exact same output given the same inputs (deterministic), and (2) causes no observable side effects (doesn't mutate input objects/arrays, modify external variables, log to console, or perform network/DOM I/O).",
    code: `// Impure: mutates input array
const addImpure = (arr, item) => { arr.push(item); return arr; };

// Pure: returns a new array without side effects
const addPure = (arr, item) => [...arr, item];`,
    language: "javascript",
    keyTakeaway: "Pure functions are predictable, easy to unit-test, and safe in state-management patterns like React."
  },
  {
    id: "javascript-basic-096",
    number: 96,
    topic: "Objects & Properties",
    question: "What is the order of keys when iterating an object with `Object.keys()` or `for...in`?",
    answer: "Since ES2015, own object keys follow a deterministic order: first non-negative integer index keys (`\"0\"`, `\"1\"`, `\"2\"`) in ascending numeric order, then all other string keys in insertion order, and finally Symbol keys in insertion order (though `Object.keys` and `for...in` skip Symbols).",
    code: `const obj = { b: 1, "2": "two", a: 2, "0": "zero" };
console.log(Object.keys(obj)); // ["0", "2", "b", "a"]`,
    language: "javascript",
    keyTakeaway: "Integer-like string keys always sort numerically first in `Object.keys()`, before regular string keys in insertion order."
  },
  {
    id: "javascript-basic-097",
    number: 97,
    topic: "Objects & Properties",
    question: "What are getter (`get`) and setter (`set`) accessors in an object or class?",
    answer: "Getters and setters define computed properties that look like regular property reads/writes to callers but run functions under the hood. A getter runs when the property is read; a setter runs when a value is assigned, allowing validation or derived computation.",
    code: `const rect = {
  width: 5,
  height: 4,
  get area() { return this.width * this.height; }
};
console.log(rect.area); // 20`,
    language: "javascript",
    keyTakeaway: "Accessors (`get`/`set`) expose computed or validated properties using standard dot-access syntax."
  },
  {
    id: "javascript-basic-098",
    number: 98,
    topic: "Scope & Variables",
    question: "What is variable shadowing, and is it allowed with `let` and `const`?",
    answer: "Variable shadowing occurs when a variable declared in an inner scope has the same name as a variable in an outer scope. Inside the inner block or function, the inner variable hides the outer one without modifying it. Shadowing is allowed across distinct nested scopes with `let`/`const`, though redeclaring in the same scope is forbidden.",
    code: `const status = "idle";
function run() {
  const status = "running"; // Shadows outer status
  console.log(status); // "running"
}
run();
console.log(status); // "idle"`,
    language: "javascript",
    keyTakeaway: "Inner scopes can safely shadow outer `let`/`const` variables without mutating the outer binding."
  },
  {
    id: "javascript-basic-099",
    number: 99,
    topic: "Operators & Control Flow",
    question: "How does the ternary operator (`cond ? a : b`) differ from an `if...else` statement?",
    answer: "`if...else` is a statement (it cannot be placed inside an expression like a JSX attribute, template literal, or `const x = ...` assignment). The ternary operator is an expression that evaluates to a value, making it ideal for concise conditional assignments.",
    code: `const isMember = true;
const fee = isMember ? 0 : 10;
console.log(\`Fee: $\${fee}\`); // "Fee: $0"`,
    language: "javascript",
    keyTakeaway: "Ternaries are expressions returning a value; avoid deeply nested ternaries in favor of helper functions or `if/else`."
  },
  {
    id: "javascript-basic-100",
    number: 100,
    topic: "Operators & Control Flow",
    question: "What is the difference between prefix (`++i`) and postfix (`i++`) increment operators?",
    answer: "Both increment `i` by 1, but they differ in the value the expression evaluates to: prefix `++i` increments first and returns the **new** value; postfix `i++` returns the **old** value first and then increments.",
    code: `let a = 5;
console.log(a++); // 5 (a is now 6)
let b = 5;
console.log(++b); // 6 (b is 6)`,
    language: "javascript",
    keyTakeaway: "`++i` returns the incremented value; `i++` returns the original value before incrementing."
  },
  {
    id: "javascript-basic-101",
    number: 101,
    topic: "Basic DOM & Events",
    question: "What does `DocumentFragment` do when inserting many DOM elements?",
    answer: "`document.createDocumentFragment()` creates a lightweight, off-DOM container node. Appending 1,000 child elements to a fragment and then inserting the fragment into the DOM once triggers only a single layout/repaint instead of reflowing on every insertion.",
    code: `const frag = document.createDocumentFragment();
for (let i = 0; i < 100; i++) {
  const li = document.createElement("li");
  li.textContent = \`Row \${i}\`;
  frag.appendChild(li);
}
document.querySelector("ul").appendChild(frag);`,
    language: "javascript",
    keyTakeaway: "Batch multiple DOM insertions using a `DocumentFragment` (or `.append(...nodes)`) to minimize browser reflows."
  },
  {
    id: "javascript-basic-102",
    number: 102,
    topic: "Arrays & Array Methods",
    question: "How does `Array.prototype.findLast()` (ES2023) work, and how can you search from the end?",
    answer: "`arr.findLast(predicate)` and `arr.findLastIndex(predicate)` iterate backward from the end of the array and return the last matching element (or index, `-1` if none). Unlike `arr.slice().reverse().find(...)`, they avoid copying the entire array.",
    code: `const logs = [
  { id: 1, ok: true },
  { id: 2, ok: false },
  { id: 3, ok: true }
];
console.log(logs.findLast(l => l.ok)); // { id: 3, ok: true }`,
    language: "javascript",
    keyTakeaway: "Use `findLast()` and `findLastIndex()` to search backward without reversing or cloning the array."
  },
  {
    id: "javascript-basic-103",
    number: 103,
    topic: "Objects & Properties",
    question: "What is `Object.groupBy()` (ES2024) and how does it simplify grouping an array of objects?",
    answer: "`Object.groupBy(items, callback)` groups elements of an iterable into a null-prototype object whose keys are the strings/symbols returned by `callback`, and values are arrays of matching items—replacing verbose `reduce()` grouping boilerplate.",
    code: `const users = [
  { name: "Alice", role: "admin" },
  { name: "Bob", role: "user" },
  { name: "Cara", role: "admin" }
];
const byRole = Object.groupBy(users, u => u.role);
// { admin: [{...}, {...}], user: [{...}] }`,
    language: "javascript",
    keyTakeaway: "`Object.groupBy()` is the built-in modern replacement for manual `reduce()` grouping."
  },
  {
    id: "javascript-basic-104",
    number: 104,
    topic: "Data Types",
    question: "What is `Infinity` and `-Infinity` in JavaScript, and how do you check if a number is finite?",
    answer: "`Infinity` represents a numeric value exceeding `Number.MAX_VALUE` or resulting from dividing a positive number by `0` (`1 / 0 === Infinity`, `-1 / 0 === -Infinity`). Use `Number.isFinite(val)` (which does not coerce strings) to check for a valid finite number, avoiding global `isFinite('42') === true`.",
    code: `console.log(1 / 0); // Infinity
console.log(Number.isFinite(1 / 0)); // false
console.log(Number.isFinite("42")); // false (no coercion)
console.log(isFinite("42")); // true (coerces string!)`,
    language: "javascript",
    keyTakeaway: "Prefer `Number.isFinite(x)` over global `isFinite(x)` to avoid coercing non-number strings."
  },
  {
    id: "javascript-basic-105",
    number: 105,
    topic: "Basic DOM & Events",
    question: "How do `setTimeout` and `setInterval` work, and how do you cancel them?",
    answer: "`setTimeout(fn, delayMs)` schedules `fn` to run once after at least `delayMs` milliseconds and returns a timer ID. `setInterval(fn, intervalMs)` schedules `fn` repeatedly every `intervalMs`. Cancel them using `clearTimeout(id)` and `clearInterval(id)`. Note that the delay is a minimum wait time, not a guaranteed exact timestamp.",
    code: `const timerId = setTimeout(() => {
  console.log("Ran after ~500ms");
}, 500);
clearTimeout(timerId); // Cancels before firing`,
    language: "javascript",
    keyTakeaway: "Always store timer IDs and clear them on cleanup to prevent unintended execution or leaks."
  }
];
