export const MCQS = [
  {
    id: "javascript-basic-mcq-001",
    number: 1,
    refQuestionId: "javascript-basic-001",
    topic: "Scope & Variables",
    question: "What does the following code log to the console?",
    code: `if (true) {
  var a = 1;
  let b = 2;
}
console.log(a, typeof b);`,
    language: "javascript",
    options: ["1 \"number\"", "1 \"undefined\"", "ReferenceError", "undefined \"undefined\""],
    correctIndex: 1,
    explanation: "`var a` is function/global-scoped so it leaks outside the `if` block (`1`). `let b` is block-scoped, and `typeof` on an undeclared/out-of-scope identifier returns `\"undefined\"` without throwing."
  },
  {
    id: "javascript-basic-mcq-002",
    number: 2,
    refQuestionId: "javascript-basic-002",
    topic: "Scope & Variables",
    question: "What happens when this code executes?",
    code: `const config = { port: 3000 };
config.port = 8080;
console.log(config.port);`,
    language: "javascript",
    options: ["Throws TypeError", "Logs 3000", "Logs 8080", "Logs undefined"],
    correctIndex: 2,
    explanation: "`const` prevents reassigning the variable binding `config`, not mutating properties inside the object it points to."
  },
  {
    id: "javascript-basic-mcq-003",
    number: 3,
    refQuestionId: "javascript-basic-003",
    topic: "Scope & Variables",
    question: "In strict mode, what happens if you assign a value to a variable that was never declared?",
    code: `"use strict";
function run() {
  total = 50;
}
run();`,
    language: "javascript",
    options: [
      "Throws a ReferenceError",
      "Creates window.total = 50",
      "Creates a local variable total",
      "Silently ignores the assignment"
    ],
    correctIndex: 0,
    explanation: "Strict mode forbids implicit global creation and throws a `ReferenceError` when assigning to an undeclared identifier."
  },
  {
    id: "javascript-basic-mcq-004",
    number: 4,
    refQuestionId: "javascript-basic-004",
    topic: "Scope & Variables",
    question: "What is logged by this block-scoping example?",
    code: `let x = "outer";
{
  let x = "inner";
}
console.log(x);`,
    language: "javascript",
    options: ["\"inner\"", "SyntaxError", "\"outer\"", "undefined"],
    correctIndex: 2,
    explanation: "The inner `let x` is scoped exclusively to `{ ... }` and shadows the outer `x` without modifying it."
  },
  {
    id: "javascript-basic-mcq-005",
    number: 5,
    refQuestionId: "javascript-basic-006",
    topic: "Scope & Variables",
    question: "What occurs when declaring `const token;` without an initializer?",
    language: "javascript",
    options: [
      "`token` is initialized to undefined",
      "`token` is initialized to null",
      "Throws ReferenceError at runtime",
      "Throws SyntaxError during parsing"
    ],
    correctIndex: 3,
    explanation: "Every `const` declaration requires an immediate initializer; omitting it causes `SyntaxError: Missing initializer in const declaration`."
  },
  {
    id: "javascript-basic-mcq-006",
    number: 6,
    refQuestionId: "javascript-basic-007",
    topic: "Scope & Variables",
    question: "What happens when `var` and `let` share the same identifier in the same scope?",
    code: `var count = 1;
let count = 2;`,
    language: "javascript",
    options: [
      "count becomes 2",
      "Throws SyntaxError",
      "count stays 1",
      "Throws TypeError"
    ],
    correctIndex: 1,
    explanation: "Redeclaring any identifier with `let` (or `const`) in the same scope throws a `SyntaxError`, even if the prior declaration used `var`."
  },
  {
    id: "javascript-basic-mcq-007",
    number: 7,
    refQuestionId: "javascript-basic-008",
    topic: "Data Types",
    question: "Which of the following is NOT one of JavaScript's 7 primitive data types?",
    language: "javascript",
    options: ["symbol", "bigint", "array", "undefined"],
    correctIndex: 2,
    explanation: "Arrays are subtypes of `object` (reference type). The 7 primitives are `string`, `number`, `bigint`, `boolean`, `undefined`, `null`, and `symbol`."
  },
  {
    id: "javascript-basic-mcq-008",
    number: 8,
    refQuestionId: "javascript-basic-009",
    topic: "Data Types",
    question: "What is the output of this code?",
    code: `let a = { count: 1 };
let b = a;
b.count = 5;
console.log(a.count);`,
    language: "javascript",
    options: ["5", "1", "undefined", "TypeError"],
    correctIndex: 0,
    explanation: "Objects are assigned by reference, so `a` and `b` point to the exact same object in memory."
  },
  {
    id: "javascript-basic-mcq-009",
    number: 9,
    refQuestionId: "javascript-basic-010",
    topic: "Data Types",
    question: "What does `typeof null` return in JavaScript?",
    language: "javascript",
    options: ["\"null\"", "\"undefined\"", "\"boolean\"", "\"object\""],
    correctIndex: 3,
    explanation: "Due to a legacy bug from JavaScript's initial implementation, `typeof null` returns `\"object\"`. Check for `null` using `val === null`."
  },
  {
    id: "javascript-basic-mcq-010",
    number: 10,
    refQuestionId: "javascript-basic-011",
    topic: "Data Types",
    question: "What does `[typeof [], typeof (() => {}), typeof NaN]` evaluate to?",
    language: "javascript",
    options: [
      "[\"array\", \"function\", \"NaN\"]",
      "[\"object\", \"object\", \"number\"]",
      "[\"object\", \"function\", \"number\"]",
      "[\"array\", \"object\", \"undefined\"]"
    ],
    correctIndex: 2,
    explanation: "`typeof []` is `\"object\"`, functions have a special `\"function\"` result, and `NaN` is still of type `\"number\"`."
  },
  {
    id: "javascript-basic-mcq-011",
    number: 11,
    refQuestionId: "javascript-basic-013",
    topic: "Data Types",
    question: "What is the difference between `isNaN(\"hello\")` and `Number.isNaN(\"hello\")`?",
    language: "javascript",
    options: [
      "Both return true",
      "isNaN(\"hello\") returns true; Number.isNaN(\"hello\") returns false",
      "isNaN(\"hello\") returns false; Number.isNaN(\"hello\") returns true",
      "Both return false"
    ],
    correctIndex: 1,
    explanation: "Global `isNaN()` coerces `\"hello\"` to `NaN` first and returns `true`, while `Number.isNaN()` does not coerce and checks only if the value is strictly `NaN`."
  },
  {
    id: "javascript-basic-mcq-012",
    number: 12,
    refQuestionId: "javascript-basic-014",
    topic: "Data Types",
    question: "What happens if you evaluate `10n + 5` in JavaScript?",
    language: "javascript",
    options: [
      "Throws TypeError",
      "Returns 15n",
      "Returns 15",
      "Returns NaN"
    ],
    correctIndex: 0,
    explanation: "JavaScript forbids mixing `BigInt` and regular `number` operands directly in arithmetic operators (`+`, `-`, `*`, `/`), throwing a `TypeError`."
  },
  {
    id: "javascript-basic-mcq-013",
    number: 13,
    refQuestionId: "javascript-basic-015",
    topic: "Data Types",
    question: "Why does `0.1 + 0.2 === 0.3` evaluate to `false`?",
    language: "javascript",
    options: [
      "`===` coerces 0.3 to a string",
      "0.1 and 0.2 are stored as BigInts",
      "JavaScript evaluates + after ===",
      "IEEE 754 binary floating-point cannot represent 0.1 and 0.2 exactly"
    ],
    correctIndex: 3,
    explanation: "In 64-bit IEEE 754 binary floating point, `0.1 + 0.2` produces `0.30000000000000004` due to binary rounding."
  },
  {
    id: "javascript-basic-mcq-014",
    number: 14,
    refQuestionId: "javascript-basic-017",
    topic: "Type Coercion & Equality",
    question: "Which expression evaluates to `true`?",
    language: "javascript",
    options: [
      "null === undefined",
      "null == 0",
      "null == undefined",
      "NaN === NaN"
    ],
    correctIndex: 2,
    explanation: "Under loose equality (`==`), `null == undefined` is `true` (and neither equals `0` or `false`). `NaN` is never equal to itself with `==` or `===`."
  },
  {
    id: "javascript-basic-mcq-015",
    number: 15,
    refQuestionId: "javascript-basic-018",
    topic: "Type Coercion & Equality",
    question: "Which value is TRUTHY in JavaScript?",
    language: "javascript",
    options: ["\"0\"", "0n", "NaN", "\"\""],
    correctIndex: 0,
    explanation: "Any non-empty string (including `\"0\"` and `\"false\"`) is truthy. `0n`, `NaN`, and `\"\"` are among the 8 falsy values."
  },
  {
    id: "javascript-basic-mcq-016",
    number: 16,
    refQuestionId: "javascript-basic-019",
    topic: "Type Coercion & Equality",
    question: "What does `console.log(\"10\" - 4, \"10\" + 4)` output?",
    language: "javascript",
    options: ["\"10-4\" \"104\"", "6 14", "NaN \"104\"", "6 \"104\""],
    correctIndex: 3,
    explanation: "`-` coerces `\"10\"` to number `10` (`10 - 4 = 6`), while `+` sees a string and performs concatenation (`\"104\"`)."
  },
  {
    id: "javascript-basic-mcq-017",
    number: 17,
    refQuestionId: "javascript-basic-020",
    topic: "Type Coercion & Equality",
    question: "What do `Object.is(NaN, NaN)` and `Object.is(+0, -0)` return respectively?",
    language: "javascript",
    options: ["false, true", "true, false", "true, true", "false, false"],
    correctIndex: 1,
    explanation: "Unlike `===`, `Object.is()` considers `NaN` equal to `NaN` (`true`) and distinguishes `+0` from `-0` (`false`)."
  },
  {
    id: "javascript-basic-mcq-018",
    number: 18,
    refQuestionId: "javascript-basic-021",
    topic: "Type Coercion & Equality",
    question: "What do `Number(\"42px\")` and `parseInt(\"42px\", 10)` return?",
    language: "javascript",
    options: ["NaN and 42", "42 and 42", "NaN and NaN", "42 and NaN"],
    correctIndex: 0,
    explanation: "`Number()` requires the entire trimmed string to be numeric (`NaN` for `\"42px\"`), whereas `parseInt()` parses leading digits (`42`)."
  },
  {
    id: "javascript-basic-mcq-019",
    number: 19,
    refQuestionId: "javascript-basic-023",
    topic: "Type Coercion & Equality",
    question: "What does `[] == ![]` evaluate to?",
    language: "javascript",
    options: ["false", "TypeError", "true", "undefined"],
    correctIndex: 2,
    explanation: "`![]` evaluates to `false`. Comparing `[] == false` coerces both sides to `0`, yielding `0 == 0` -> `true`."
  },
  {
    id: "javascript-basic-mcq-020",
    number: 20,
    refQuestionId: "javascript-basic-024",
    topic: "Operators & Control Flow",
    question: "What does the following log?",
    code: `const count = 0;
console.log(count || 10, count ?? 10);`,
    language: "javascript",
    options: ["0 0", "10 10", "0 10", "10 0"],
    correctIndex: 3,
    explanation: "`||` treats `0` as falsy and falls back to `10`. `??` only falls back for `null` or `undefined`, preserving `0`."
  },
  {
    id: "javascript-basic-mcq-021",
    number: 21,
    refQuestionId: "javascript-basic-025",
    topic: "Operators & Control Flow",
    question: "What happens when this code runs?",
    code: `const user = { name: "Li", address: null };
console.log(user.address?.city);`,
    language: "javascript",
    options: [
      "Logs null",
      "Logs undefined",
      "Throws TypeError",
      "Logs \"\""
    ],
    correctIndex: 1,
    explanation: "Optional chaining `?.` short-circuits and evaluates to `undefined` whenever the value before `?.` is `null` or `undefined`."
  },
  {
    id: "javascript-basic-mcq-022",
    number: 22,
    refQuestionId: "javascript-basic-026",
    topic: "Operators & Control Flow",
    question: "What does `console.log(\"ok\" && 0 && \"end\")` print?",
    language: "javascript",
    options: ["0", "false", "\"end\"", "\"ok\""],
    correctIndex: 0,
    explanation: "`&&` returns the first falsy operand it encounters (`0`) without evaluating further."
  },
  {
    id: "javascript-basic-mcq-023",
    number: 23,
    refQuestionId: "javascript-basic-027",
    topic: "Operators & Control Flow",
    question: "What does `for (const x in [\"a\", \"b\"])` iterate over?",
    language: "javascript",
    options: [
      "\"a\", \"b\" (array values)",
      "0, 1 (numbers)",
      "\"0\", \"1\" (string property keys)",
      "Throws TypeError"
    ],
    correctIndex: 2,
    explanation: "`for...in` iterates over enumerable string property keys (`\"0\"`, `\"1\"`), whereas `for...of` iterates over values."
  },
  {
    id: "javascript-basic-mcq-024",
    number: 24,
    refQuestionId: "javascript-basic-028",
    topic: "Operators & Control Flow",
    question: "What does this `switch` statement log?",
    code: `const val = "2";
switch (val) {
  case 2: console.log("num"); break;
  case "2": console.log("str");
  default: console.log("def");
}`,
    language: "javascript",
    options: [
      "\"num\"",
      "\"str\"",
      "\"str\" then \"def\"",
      "\"def\""
    ],
    correctIndex: 2,
    explanation: "`switch` uses strict `===` comparison, matching `case \"2\"`, and because there is no `break`, execution falls through into `default`."
  },
  {
    id: "javascript-basic-mcq-025",
    number: 25,
    refQuestionId: "javascript-basic-030",
    topic: "Operators & Control Flow",
    question: "After running this code, what is `opts`?",
    code: `const opts = { retries: 0, timeout: null };
opts.retries ??= 3;
opts.timeout ??= 5000;`,
    language: "javascript",
    options: [
      "{ retries: 0, timeout: 5000 }",
      "{ retries: 3, timeout: 5000 }",
      "{ retries: 0, timeout: null }",
      "{ retries: 3, timeout: null }"
    ],
    correctIndex: 0,
    explanation: "`??=` assigns only when the target is `null` or `undefined`, so `0` stays `0` while `null` becomes `5000`."
  },
  {
    id: "javascript-basic-mcq-026",
    number: 26,
    refQuestionId: "javascript-basic-031",
    topic: "Functions & Arrow Functions",
    question: "What happens when calling `fn()` before a `const fn = function() {}` expression?",
    language: "javascript",
    options: [
      "Executes normally",
      "Throws TypeError: fn is not a function",
      "Returns undefined",
      "Throws ReferenceError"
    ],
    correctIndex: 3,
    explanation: "`const fn` is in the Temporal Dead Zone before initialization, so calling it earlier throws a `ReferenceError`."
  },
  {
    id: "javascript-basic-mcq-027",
    number: 27,
    refQuestionId: "javascript-basic-032",
    topic: "Functions & Arrow Functions",
    question: "What does `const make = x => { id: x }; console.log(make(5));` output?",
    language: "javascript",
    options: [
      "{ id: 5 }",
      "undefined",
      "SyntaxError",
      "5"
    ],
    correctIndex: 1,
    explanation: "Without parentheses `({ id: x })`, `{ id: x }` is parsed as a function block with a label `id:` and no `return`, so it returns `undefined`."
  },
  {
    id: "javascript-basic-mcq-028",
    number: 28,
    refQuestionId: "javascript-basic-033",
    topic: "Functions & Arrow Functions",
    question: "What does `greet(null)` return?",
    code: `function greet(name = "Guest") {
  return \`Hi \${name}\`;
}`,
    language: "javascript",
    options: ["\"Hi Guest\"", "\"Hi undefined\"", "\"Hi null\"", "TypeError"],
    correctIndex: 2,
    explanation: "Default parameters only trigger when an argument is omitted or `undefined`. Passing `null` keeps `name === null`."
  },
  {
    id: "javascript-basic-mcq-029",
    number: 29,
    refQuestionId: "javascript-basic-034",
    topic: "Functions & Arrow Functions",
    question: "Which statement accurately describes `...rest` parameters vs the `arguments` object?",
    language: "javascript",
    options: [
      "Rest parameters create a real Array and work in arrow functions",
      "`arguments` is a real Array with `.map()`",
      "Rest parameters can appear as the first parameter",
      "`arguments` works inside arrow functions"
    ],
    correctIndex: 0,
    explanation: "`...rest` creates a true `Array` instance, works in arrow functions, and must be the final parameter; `arguments` is array-like and absent in arrow functions."
  },
  {
    id: "javascript-basic-mcq-030",
    number: 30,
    refQuestionId: "javascript-basic-038",
    topic: "Arrays & Array Methods",
    question: "What are `part` and `nums` after running this code?",
    code: `const nums = [1, 2, 3, 4];
const part = nums.slice(1, 3);`,
    language: "javascript",
    options: [
      "part: [2, 3, 4], nums: [1]",
      "part: [2, 3], nums: [1, 4]",
      "part: [1, 2], nums: [1, 2, 3, 4]",
      "part: [2, 3], nums: [1, 2, 3, 4]"
    ],
    correctIndex: 3,
    explanation: "`slice(1, 3)` is non-mutating and extracts elements from index 1 up to (excluding) index 3."
  },
  {
    id: "javascript-basic-mcq-031",
    number: 31,
    refQuestionId: "javascript-basic-039",
    topic: "Arrays & Array Methods",
    question: "What does `[1, 2, 3].forEach(n => n * 2)` return?",
    language: "javascript",
    options: ["[2, 4, 6]", "undefined", "6", "[1, 2, 3]"],
    correctIndex: 1,
    explanation: "`forEach()` ignores callback return values and always returns `undefined`. Use `map()` to transform into a new array."
  },
  {
    id: "javascript-basic-mcq-032",
    number: 32,
    refQuestionId: "javascript-basic-040",
    topic: "Arrays & Array Methods",
    question: "What happens if you call `[].reduce((a, b) => a + b)` without an initial value?",
    language: "javascript",
    options: [
      "Returns 0",
      "Returns undefined",
      "Throws TypeError",
      "Returns NaN"
    ],
    correctIndex: 2,
    explanation: "Calling `reduce()` on an empty array with no `initialValue` throws `TypeError: Reduce of empty array with no initial value`."
  },
  {
    id: "javascript-basic-mcq-033",
    number: 33,
    refQuestionId: "javascript-basic-041",
    topic: "Arrays & Array Methods",
    question: "What does `[10, 2, 1, 20].sort()` return?",
    language: "javascript",
    options: [
      "[1, 2, 10, 20]",
      "[1, 10, 2, 20]",
      "[20, 10, 2, 1]",
      "Throws TypeError"
    ],
    correctIndex: 1,
    explanation: "Without a numeric comparator `(a, b) => a - b`, `.sort()` converts elements to strings and sorts lexicographically (`\"1\" < \"10\" < \"2\" < \"20\"`)."
  },
  {
    id: "javascript-basic-mcq-034",
    number: 34,
    refQuestionId: "javascript-basic-042",
    topic: "Arrays & Array Methods",
    question: "Which array method returns the FIRST matching element itself (or `undefined`) and stops iterating immediately?",
    language: "javascript",
    options: ["filter()", "some()", "find()", "map()"],
    correctIndex: 2,
    explanation: "`find()` returns the first matching element and short-circuits; `filter()` scans the entire array and returns an array; `some()` returns a boolean."
  },
  {
    id: "javascript-basic-mcq-035",
    number: 35,
    refQuestionId: "javascript-basic-043",
    topic: "Arrays & Array Methods",
    question: "What does `console.log([NaN].includes(NaN), [NaN].indexOf(NaN))` output?",
    language: "javascript",
    options: ["true -1", "false -1", "true 0", "false 0"],
    correctIndex: 0,
    explanation: "`includes()` uses `SameValueZero` (matching `NaN` -> `true`), whereas `indexOf()` uses strict `===` (`NaN === NaN` is `false` -> `-1`)."
  },
  {
    id: "javascript-basic-mcq-036",
    number: 36,
    refQuestionId: "javascript-basic-044",
    topic: "Arrays & Array Methods",
    question: "Which array operation runs in O(1) time instead of O(n)?",
    language: "javascript",
    options: ["arr.shift()", "arr.unshift(1)", "arr.splice(0, 1)", "arr.pop()"],
    correctIndex: 3,
    explanation: "`pop()` removes from the tail in `O(1)`, whereas `shift()`, `unshift()`, and `splice(0, ...)` must shift every subsequent index in `O(n)`."
  },
  {
    id: "javascript-basic-mcq-037",
    number: 37,
    refQuestionId: "javascript-basic-045",
    topic: "Arrays & Array Methods",
    question: "What does `[1, 2].flatMap(x => [x, x * 10])` return?",
    language: "javascript",
    options: [
      "[[1, 10], [2, 20]]",
      "[1, 10, 2, 20]",
      "[1, 2, 10, 20]",
      "[10, 20]"
    ],
    correctIndex: 1,
    explanation: "`flatMap()` maps each element and flattens the resulting array by 1 level in a single step."
  },
  {
    id: "javascript-basic-mcq-038",
    number: 38,
    refQuestionId: "javascript-basic-047",
    topic: "Arrays & Array Methods",
    question: "What does `Array.from({ length: 3 }, (_, i) => i * 2)` produce?",
    language: "javascript",
    options: ["[0, 2, 4]", "[2, 4, 6]", "[undefined, undefined, undefined]", "Throws TypeError"],
    correctIndex: 0,
    explanation: "`Array.from` accepts an array-like `{ length: 3 }` and maps indices `0, 1, 2` via `i * 2` -> `[0, 2, 4]`."
  },
  {
    id: "javascript-basic-mcq-039",
    number: 39,
    refQuestionId: "javascript-basic-048",
    topic: "Arrays & Array Methods",
    question: "Given `const a = [10, 20, 30]`, what do `a.at(-1)` and `a[-1]` return?",
    language: "javascript",
    options: ["30 and 30", "undefined and 30", "30 and undefined", "Throws RangeError"],
    correctIndex: 2,
    explanation: "`.at(-1)` counts from the end (`30`), while `a[-1]` looks up literal property `\"-1\"` (`undefined`)."
  },
  {
    id: "javascript-basic-mcq-040",
    number: 40,
    refQuestionId: "javascript-basic-051",
    topic: "Objects & Properties",
    question: "Why is `Object.hasOwn(obj, key)` safer than `key in obj` when checking own properties?",
    language: "javascript",
    options: [
      "`in` throws on missing keys",
      "`in` also returns true for inherited prototype properties like `toString`",
      "`Object.hasOwn` checks nested properties recursively",
      "`in` only checks non-enumerable keys"
    ],
    correctIndex: 1,
    explanation: "The `in` operator traverses the entire prototype chain (`'toString' in {}` is `true`), whereas `Object.hasOwn()` checks only own properties."
  },
  {
    id: "javascript-basic-mcq-041",
    number: 41,
    refQuestionId: "javascript-basic-052",
    topic: "Objects & Properties",
    question: "Which method converts an array of `[key, value]` pairs back into a plain object?",
    language: "javascript",
    options: [
      "Object.entries()",
      "Object.values()",
      "Object.assign()",
      "Object.fromEntries()"
    ],
    correctIndex: 3,
    explanation: "`Object.fromEntries([['a', 1], ['b', 2]])` constructs `{ a: 1, b: 2 }`."
  },
  {
    id: "javascript-basic-mcq-042",
    number: 42,
    refQuestionId: "javascript-basic-053",
    topic: "Objects & Properties",
    question: "Which modification IS still allowed on an object after `Object.seal(obj)`?",
    language: "javascript",
    options: [
      "Changing the value of an existing writable property",
      "Adding a new property",
      "Deleting an existing property",
      "Reconfiguring a property descriptor"
    ],
    correctIndex: 0,
    explanation: "`Object.seal` forbids adding/deleting properties, but still allows updating existing writable values (unlike `Object.freeze`)."
  },
  {
    id: "javascript-basic-mcq-043",
    number: 43,
    refQuestionId: "javascript-basic-054",
    topic: "Objects & Properties",
    question: "What does `console.log(orig.nested.x)` output?",
    code: `const orig = { nested: { x: 1 } };
const copy = { ...orig };
copy.nested.x = 99;
console.log(orig.nested.x);`,
    language: "javascript",
    options: ["1", "99", "undefined", "TypeError"],
    correctIndex: 1,
    explanation: "Object spread `{ ...orig }` performs a shallow copy, so `copy.nested` still points to the same nested object as `orig.nested`."
  },
  {
    id: "javascript-basic-mcq-044",
    number: 44,
    refQuestionId: "javascript-basic-055",
    topic: "Objects & Properties",
    question: "What is `arr.length` after running `const arr = [1, 2, 3]; delete arr[1];`?",
    language: "javascript",
    options: ["2", "0", "3", "Throws TypeError"],
    correctIndex: 2,
    explanation: "`delete arr[1]` leaves an empty sparse slot at index 1 without shifting elements or changing `arr.length` (which stays `3`)."
  },
  {
    id: "javascript-basic-mcq-045",
    number: 45,
    refQuestionId: "javascript-basic-057",
    topic: "Strings & Template Literals",
    question: "What does `\"JavaScript\".slice(-6)` return?",
    language: "javascript",
    options: ["\"Java\"", "\"\"", "\"tpircS\"", "\"Script\""],
    correctIndex: 3,
    explanation: "`slice(-6)` starts 6 characters from the end of `\"JavaScript\"` and returns `\"Script\"`."
  },
  {
    id: "javascript-basic-mcq-046",
    number: 46,
    refQuestionId: "javascript-basic-058",
    topic: "Strings & Template Literals",
    question: "What does `\"a-a-a\".replace(\"a\", \"b\")` return?",
    language: "javascript",
    options: ["\"b-a-a\"", "\"b-b-b\"", "\"a-a-b\"", "Throws TypeError"],
    correctIndex: 0,
    explanation: "`replace()` with a string search pattern only replaces the first match; use `replaceAll()` to replace all occurrences."
  },
  {
    id: "javascript-basic-mcq-047",
    number: 47,
    refQuestionId: "javascript-basic-061",
    topic: "Strings & Template Literals",
    question: "Why does `\"🚀\".length` return `2`?",
    language: "javascript",
    options: [
      "Strings always include a null terminator",
      "`.length` counts UTF-16 code units and astral emojis use a surrogate pair",
      "Emojis take 2 bytes in UTF-8",
      "`.length` rounds up to even numbers"
    ],
    correctIndex: 1,
    explanation: "JavaScript strings use UTF-16 encoding; Unicode code points above `U+FFFF` require a pair of two 16-bit code units."
  },
  {
    id: "javascript-basic-mcq-048",
    number: 48,
    refQuestionId: "javascript-basic-062",
    topic: "Destructuring & Spread/Rest",
    question: "What are `a` and `b` after this array destructuring?",
    code: `const [a, , b = 99] = [10, 20];`,
    language: "javascript",
    options: [
      "a = 10, b = 20",
      "a = 10, b = undefined",
      "a = 10, b = 99",
      "SyntaxError"
    ],
    correctIndex: 2,
    explanation: "The extra comma skips index 1 (`20`), and index 2 is `undefined`, triggering the default value `99` for `b`."
  },
  {
    id: "javascript-basic-mcq-049",
    number: 49,
    refQuestionId: "javascript-basic-063",
    topic: "Destructuring & Spread/Rest",
    question: "How do you destructure `user.name` into a new local variable named `userName`?",
    language: "javascript",
    options: [
      "const { userName: name } = user;",
      "const { name -> userName } = user;",
      "const { name as userName } = user;",
      "const { name: userName } = user;"
    ],
    correctIndex: 3,
    explanation: "In `{ sourceKey: localAlias }`, the left side specifies the object's property key and the right side specifies the local variable name."
  },
  {
    id: "javascript-basic-mcq-050",
    number: 50,
    refQuestionId: "javascript-basic-064",
    topic: "Destructuring & Spread/Rest",
    question: "What happens if you call `fn()` with no arguments?",
    code: `function fn({ port = 3000 }) {
  return port;
}
fn();`,
    language: "javascript",
    options: [
      "Throws TypeError",
      "Returns 3000",
      "Returns undefined",
      "Returns { port: 3000 }"
    ],
    correctIndex: 0,
    explanation: "Passing no argument makes the destructured parameter `undefined`, throwing `TypeError`. Add `= {}` after the pattern to fix it."
  },
  {
    id: "javascript-basic-mcq-051",
    number: 51,
    refQuestionId: "javascript-basic-066",
    topic: "Destructuring & Spread/Rest",
    question: "What is `merged` after executing this object spread?",
    code: `const a = { x: 1, y: 2 };
const b = { y: 9, z: 3 };
const merged = { ...a, ...b };`,
    language: "javascript",
    options: [
      "{ x: 1, y: 2, z: 3 }",
      "{ x: 1, y: 9, z: 3 }",
      "{ x: 1, y: [2, 9], z: 3 }",
      "Throws TypeError"
    ],
    correctIndex: 1,
    explanation: "Properties spread later overwrite earlier properties with the same key, so `y` becomes `9`."
  },
  {
    id: "javascript-basic-mcq-052",
    number: 52,
    refQuestionId: "javascript-basic-067",
    topic: "Destructuring & Spread/Rest",
    question: "What is the value of `rest` in `const { a, ...rest } = { a: 1, b: 2, c: 3 };`?",
    language: "javascript",
    options: ["[2, 3]", "{ a: 1 }", "{ b: 2, c: 3 }", "undefined"],
    correctIndex: 2,
    explanation: "Object rest syntax collects all remaining own enumerable properties except `a` into a new object `{ b: 2, c: 3 }`."
  },
  {
    id: "javascript-basic-mcq-053",
    number: 53,
    refQuestionId: "javascript-basic-069",
    topic: "Basic DOM & Events",
    question: "How does `document.querySelectorAll('.item')` differ from `document.getElementsByClassName('item')`?",
    language: "javascript",
    options: [
      "querySelectorAll returns a live HTMLCollection",
      "getElementsByClassName returns an Array with .map()",
      "Both return identical live lists",
      "querySelectorAll returns a static NodeList with .forEach(); getElementsByClassName returns a live HTMLCollection"
    ],
    correctIndex: 3,
    explanation: "`querySelectorAll` snapshots matching elements into a static `NodeList` (which includes `.forEach`), whereas `getElementsByClassName` returns a live `HTMLCollection`."
  },
  {
    id: "javascript-basic-mcq-054",
    number: 54,
    refQuestionId: "javascript-basic-070",
    topic: "Basic DOM & Events",
    question: "Which DOM property safely inserts untrusted user text without executing HTML or scripts, and without triggering layout reflow?",
    language: "javascript",
    options: ["textContent", "innerHTML", "innerText", "outerHTML"],
    correctIndex: 0,
    explanation: "`textContent` inserts raw text safely (no HTML parsing/XSS) and does not calculate CSS layout like `innerText`."
  },
  {
    id: "javascript-basic-mcq-055",
    number: 55,
    refQuestionId: "javascript-basic-071",
    topic: "Basic DOM & Events",
    question: "Which statement is true about `element.append()` vs `element.appendChild()`?",
    language: "javascript",
    options: [
      "appendChild() accepts plain strings",
      "append() accepts multiple nodes and strings and returns undefined",
      "append() returns the appended Node",
      "appendChild() accepts multiple nodes at once"
    ],
    correctIndex: 1,
    explanation: "`append()` can insert multiple `Node`s and text strings and returns `undefined`, whereas `appendChild()` takes one `Node` and returns it."
  },
  {
    id: "javascript-basic-mcq-056",
    number: 56,
    refQuestionId: "javascript-basic-072",
    topic: "Basic DOM & Events",
    question: "How do you read the HTML attribute `data-order-id=\"42\"` via `element.dataset`?",
    language: "javascript",
    options: [
      "el.dataset['order-id']",
      "el.dataset.dataOrderId",
      "el.dataset.orderId",
      "el.dataset.order_id"
    ],
    correctIndex: 2,
    explanation: "`dataset` strips the `data-` prefix and automatically converts kebab-case attribute names to camelCase (`orderId`)."
  },
  {
    id: "javascript-basic-mcq-057",
    number: 57,
    refQuestionId: "javascript-basic-073",
    topic: "Basic DOM & Events",
    question: "Which `addEventListener` option ensures the callback runs at most once and automatically detaches itself?",
    language: "javascript",
    options: [
      "{ capture: true }",
      "{ passive: true }",
      "{ single: true }",
      "{ once: true }"
    ],
    correctIndex: 3,
    explanation: "Passing `{ once: true }` removes the listener automatically after its first invocation."
  },
  {
    id: "javascript-basic-mcq-058",
    number: 58,
    refQuestionId: "javascript-basic-074",
    topic: "Basic DOM & Events",
    question: "When clicking a `<span>` inside a `<button>` that has a click listener, what are `event.target` and `event.currentTarget`?",
    language: "javascript",
    options: [
      "target is <span>, currentTarget is <button>",
      "target is <button>, currentTarget is <span>",
      "Both are <button>",
      "Both are <span>"
    ],
    correctIndex: 0,
    explanation: "`event.target` is the deepest element that originated the click (`<span>`), while `event.currentTarget` is the element the listener is attached to (`<button>`)."
  },
  {
    id: "javascript-basic-mcq-059",
    number: 59,
    refQuestionId: "javascript-basic-075",
    topic: "Basic DOM & Events",
    question: "What does `event.preventDefault()` do inside a `<form>` submit handler?",
    language: "javascript",
    options: [
      "Stops the event from bubbling to parent elements",
      "Cancels the browser's default form submission/page reload",
      "Removes all listeners from the form",
      "Clears all input field values"
    ],
    correctIndex: 1,
    explanation: "`preventDefault()` cancels the browser's default action (page reload on submit), whereas `stopPropagation()` stops bubbling."
  },
  {
    id: "javascript-basic-mcq-060",
    number: 60,
    refQuestionId: "javascript-basic-076",
    topic: "Basic DOM & Events",
    question: "Which event fires first on initial page load?",
    language: "javascript",
    options: [
      "window.onload",
      "Both fire at the exact same time",
      "DOMContentLoaded",
      "Depends on image sizes only"
    ],
    correctIndex: 2,
    explanation: "`DOMContentLoaded` fires as soon as HTML is parsed and deferred scripts run, without waiting for images or stylesheets like `window` `load`."
  },
  {
    id: "javascript-basic-mcq-061",
    number: 61,
    refQuestionId: "javascript-basic-077",
    topic: "Basic DOM & Events",
    question: "Which `<script>` attribute downloads in parallel with HTML parsing and guarantees execution in document order before `DOMContentLoaded`?",
    language: "javascript",
    options: ["async", "module-sync", "lazy", "defer"],
    correctIndex: 3,
    explanation: "`<script defer>` fetches in parallel without blocking HTML parsing and executes in document order right before `DOMContentLoaded`."
  },
  {
    id: "javascript-basic-mcq-062",
    number: 62,
    refQuestionId: "javascript-basic-078",
    topic: "JSON & Browser Storage",
    question: "What does `JSON.stringify({ a: 1, b: undefined, c: () => 2 })` return?",
    language: "javascript",
    options: [
      "'{\"a\":1}'",
      "'{\"a\":1,\"b\":null,\"c\":null}'",
      "'{\"a\":1,\"b\":undefined}'",
      "Throws TypeError"
    ],
    correctIndex: 0,
    explanation: "`JSON.stringify()` omits object properties whose values are `undefined`, functions, or `Symbol`s."
  },
  {
    id: "javascript-basic-mcq-063",
    number: 63,
    refQuestionId: "javascript-basic-078",
    topic: "JSON & Browser Storage",
    question: "What does `JSON.stringify([1, undefined, NaN])` produce?",
    language: "javascript",
    options: [
      "'[1]'",
      "'[1,null,null]'",
      "'[1,undefined,NaN]'",
      "Throws SyntaxError"
    ],
    correctIndex: 1,
    explanation: "Inside arrays, `JSON.stringify` converts `undefined`, functions, and `NaN` to `null` to preserve array indices."
  },
  {
    id: "javascript-basic-mcq-064",
    number: 64,
    refQuestionId: "javascript-basic-079",
    topic: "JSON & Browser Storage",
    question: "How does `sessionStorage` differ from `localStorage`?",
    language: "javascript",
    options: [
      "sessionStorage stores JS objects directly without JSON.stringify",
      "sessionStorage is automatically sent in HTTP headers",
      "sessionStorage is cleared when the browser tab or window closes",
      "sessionStorage is shared across all browser tabs for the origin"
    ],
    correctIndex: 2,
    explanation: "`sessionStorage` is isolated per tab and persists only until that tab/session closes, whereas `localStorage` persists across restarts."
  },
  {
    id: "javascript-basic-mcq-065",
    number: 65,
    refQuestionId: "javascript-basic-080",
    topic: "JSON & Browser Storage",
    question: "What type of error does `JSON.parse(\"{bad: 1}\")` throw?",
    language: "javascript",
    options: ["TypeError", "ReferenceError", "RangeError", "SyntaxError"],
    correctIndex: 3,
    explanation: "Malformed JSON (such as unquoted property keys) causes `JSON.parse()` to throw a `SyntaxError`."
  },
  {
    id: "javascript-basic-mcq-066",
    number: 66,
    refQuestionId: "javascript-basic-081",
    topic: "JSON & Browser Storage",
    question: "What does `JSON.stringify(obj)` output here?",
    code: `const obj = {
  id: 1,
  secret: "abc",
  toJSON() { return { id: this.id }; }
};
console.log(JSON.stringify(obj));`,
    language: "javascript",
    options: [
      "'{\"id\":1}'",
      "'{\"id\":1,\"secret\":\"abc\"}'",
      "'{}'",
      "Throws TypeError"
    ],
    correctIndex: 0,
    explanation: "`JSON.stringify()` invokes an object's `toJSON()` method if defined and serializes its return value instead."
  },
  {
    id: "javascript-basic-mcq-067",
    number: 67,
    refQuestionId: "javascript-basic-082",
    topic: "Error Handling & Debugging",
    question: "What does this `try...catch...finally` block log?",
    code: `try {
  throw new Error("oops");
} catch (e) {
  console.log("catch");
} finally {
  console.log("finally");
}`,
    language: "javascript",
    options: [
      "\"catch\" only",
      "\"catch\" then \"finally\"",
      "\"finally\" only",
      "\"finally\" then \"catch\""
    ],
    correctIndex: 1,
    explanation: "The thrown error enters `catch`, and `finally` always runs afterward."
  },
  {
    id: "javascript-basic-mcq-068",
    number: 68,
    refQuestionId: "javascript-basic-083",
    topic: "Error Handling & Debugging",
    question: "Which built-in error is thrown by `new Array(-5)`?",
    language: "javascript",
    options: ["TypeError", "SyntaxError", "RangeError", "ReferenceError"],
    correctIndex: 2,
    explanation: "`RangeError` is thrown when a numeric argument is outside its valid bounds, such as a negative array length."
  },
  {
    id: "javascript-basic-mcq-069",
    number: 69,
    refQuestionId: "javascript-basic-085",
    topic: "Numbers, Math & Dates",
    question: "What do `Math.floor(-4.2)` and `Math.trunc(-4.2)` return?",
    language: "javascript",
    options: ["-4 and -4", "-5 and -5", "-4 and -5", "-5 and -4"],
    correctIndex: 3,
    explanation: "`Math.floor(-4.2)` rounds down toward negative infinity (`-5`), whereas `Math.trunc(-4.2)` strips the fraction toward zero (`-4`)."
  },
  {
    id: "javascript-basic-mcq-070",
    number: 70,
    refQuestionId: "javascript-basic-087",
    topic: "Numbers, Math & Dates",
    question: "Which date does `new Date(2026, 1, 10)` represent?",
    language: "javascript",
    options: [
      "February 10, 2026",
      "January 10, 2026",
      "October 1, 2026",
      "November 10, 2026"
    ],
    correctIndex: 0,
    explanation: "Month arguments in `new Date(year, monthIndex, day)` are 0-indexed (`0` = January, `1` = February)."
  },
  {
    id: "javascript-basic-mcq-071",
    number: 71,
    refQuestionId: "javascript-basic-088",
    topic: "Numbers, Math & Dates",
    question: "What does `(10.5).toFixed(2) + 1` evaluate to?",
    language: "javascript",
    options: ["11.5", "\"10.501\"", "11.50", "NaN"],
    correctIndex: 1,
    explanation: "`.toFixed(2)` returns the string `\"10.50\"`, so `+ 1` performs string concatenation yielding `\"10.501\"`."
  },
  {
    id: "javascript-basic-mcq-072",
    number: 72,
    refQuestionId: "javascript-basic-089",
    topic: "Type Coercion & Equality",
    question: "What does `\"\" + 1 + 0` vs `\"\" - 1 + 0` evaluate to?",
    language: "javascript",
    options: [
      "1 and -1",
      "\"10\" and \"-10\"",
      "\"10\" and -1",
      "NaN and -1"
    ],
    correctIndex: 2,
    explanation: "`\"\" + 1` yields string `\"1\"`, then `\"1\" + 0` yields `\"10\"`. With `-`, `\"\"` coerces to `0`, giving `0 - 1 + 0 = -1`."
  },
  {
    id: "javascript-basic-mcq-073",
    number: 73,
    refQuestionId: "javascript-basic-090",
    topic: "Type Coercion & Equality",
    question: "What is the result of `[1, 2] + [3, 4]`?",
    language: "javascript",
    options: [
      "[1, 2, 3, 4]",
      "[4, 6]",
      "NaN",
      "\"1,23,4\""
    ],
    correctIndex: 3,
    explanation: "`+` converts arrays to strings (`\"1,2\"` and `\"3,4\"`) and concatenates them to `\"1,23,4\"`."
  },
  {
    id: "javascript-basic-mcq-074",
    number: 74,
    refQuestionId: "javascript-basic-091",
    topic: "Arrays & Array Methods",
    question: "What does `[...new Set([1, 2, 2, 3, 1])]` return?",
    language: "javascript",
    options: [
      "[1, 2, 3]",
      "[1, 2, 2, 3, 1]",
      "{ 1, 2, 3 }",
      "Throws TypeError"
    ],
    correctIndex: 0,
    explanation: "`new Set(...)` removes duplicate primitives while keeping insertion order, and spreading turns it back into an array."
  },
  {
    id: "javascript-basic-mcq-075",
    number: 75,
    refQuestionId: "javascript-basic-092",
    topic: "Arrays & Array Methods",
    question: "Which array method returns a reversed copy WITHOUT mutating the original array?",
    language: "javascript",
    options: [
      "arr.reverse()",
      "arr.toReversed()",
      "arr.flip()",
      "arr.spliceReversed()"
    ],
    correctIndex: 1,
    explanation: "ES2023 added `toReversed()`, `toSorted()`, `toSpliced()`, and `with()` as non-mutating counterparts to classic mutating methods."
  },
  {
    id: "javascript-basic-mcq-076",
    number: 76,
    refQuestionId: "javascript-basic-093",
    topic: "Arrays & Array Methods",
    question: "What happens if you use `return` inside `[1, 2, 3].forEach(n => { if (n === 2) return; console.log(n); })`?",
    language: "javascript",
    options: [
      "Logs 1 and stops the loop",
      "Throws SyntaxError",
      "Logs 1 and 3 (acts like continue)",
      "Logs 1, 2, 3"
    ],
    correctIndex: 2,
    explanation: "`return` only exits the current callback invocation in `forEach()`, so iteration proceeds to `3`."
  },
  {
    id: "javascript-basic-mcq-077",
    number: 77,
    refQuestionId: "javascript-basic-095",
    topic: "Functions & Arrow Functions",
    question: "Which function is a pure function?",
    language: "javascript",
    options: [
      "(arr, x) => { arr.push(x); return arr; }",
      "(x) => { console.log(x); return x * 2; }",
      "(x) => x + Math.random()",
      "(arr, x) => [...arr, x]"
    ],
    correctIndex: 3,
    explanation: "`(arr, x) => [...arr, x]` is deterministic and causes no side effects (does not mutate `arr`, log, or read random/external state)."
  },
  {
    id: "javascript-basic-mcq-078",
    number: 78,
    refQuestionId: "javascript-basic-096",
    topic: "Objects & Properties",
    question: "What does `Object.keys({ b: 1, \"2\": 2, a: 3, \"0\": 4 })` return?",
    language: "javascript",
    options: [
      "[\"0\", \"2\", \"b\", \"a\"]",
      "[\"b\", \"2\", \"a\", \"0\"]",
      "[\"a\", \"b\", \"0\", \"2\"]",
      "[\"0\", \"2\", \"a\", \"b\"]"
    ],
    correctIndex: 0,
    explanation: "Own property enumeration lists non-negative integer keys in ascending numeric order first (`\"0\"`, `\"2\"`), followed by non-integer string keys in insertion order (`\"b\"`, `\"a\"`)."
  },
  {
    id: "javascript-basic-mcq-079",
    number: 79,
    refQuestionId: "javascript-basic-097",
    topic: "Objects & Properties",
    question: "How is a getter property like `get area() { ... }` accessed on an object `rect`?",
    language: "javascript",
    options: [
      "rect.area()",
      "rect.area",
      "rect.get('area')",
      "get rect.area"
    ],
    correctIndex: 1,
    explanation: "Getters are invoked automatically on property read access (`rect.area`), without calling parentheses."
  },
  {
    id: "javascript-basic-mcq-080",
    number: 80,
    refQuestionId: "javascript-basic-100",
    topic: "Operators & Control Flow",
    question: "What does this snippet log?",
    code: `let i = 5;
console.log(i++, ++i);`,
    language: "javascript",
    options: ["5 6", "6 7", "5 7", "6 6"],
    correctIndex: 2,
    explanation: "`i++` evaluates to `5` and increments `i` to `6`; then `++i` increments `i` to `7` and evaluates to `7`."
  },
  {
    id: "javascript-basic-mcq-081",
    number: 81,
    refQuestionId: "javascript-basic-101",
    topic: "Basic DOM & Events",
    question: "Why use `document.createDocumentFragment()` when appending 500 elements to a list?",
    language: "javascript",
    options: [
      "It automatically sanitizes HTML strings",
      "It runs DOM updates in a Web Worker",
      "It converts NodeLists into Arrays",
      "It batches off-DOM appends so the browser performs only one reflow/paint on insertion"
    ],
    correctIndex: 3,
    explanation: "Building nodes inside a `DocumentFragment` avoids triggering layout recalculations on each individual child append."
  },
  {
    id: "javascript-basic-mcq-082",
    number: 82,
    refQuestionId: "javascript-basic-103",
    topic: "Objects & Properties",
    question: "What does `Object.groupBy([1, 2, 3, 4], n => n % 2 === 0 ? 'even' : 'odd')` return?",
    language: "javascript",
    options: [
      "{ odd: [1, 3], even: [2, 4] }",
      "[[1, 3], [2, 4]]",
      "new Map([['odd', [1, 3]], ['even', [2, 4]]])",
      "{ '1': [1, 3], '0': [2, 4] }"
    ],
    correctIndex: 0,
    explanation: "`Object.groupBy()` groups elements into arrays keyed by the group name returned from the callback."
  },
  {
    id: "javascript-basic-mcq-083",
    number: 83,
    refQuestionId: "javascript-basic-104",
    topic: "Data Types",
    question: "What do `Number.isFinite(\"42\")` and `isFinite(\"42\")` return?",
    language: "javascript",
    options: [
      "true and true",
      "false and true",
      "true and false",
      "false and false"
    ],
    correctIndex: 1,
    explanation: "`Number.isFinite()` does not coerce strings (`false` for `\"42\"`), whereas global `isFinite()` coerces `\"42\"` to `42` (`true`)."
  },
  {
    id: "javascript-basic-mcq-084",
    number: 84,
    refQuestionId: "javascript-basic-005",
    topic: "Scope & Variables",
    question: "In a classic browser `<script>` tag, which top-level declaration attaches a property to `window`?",
    language: "javascript",
    options: ["let x = 1", "const x = 1", "var x = 1", "class X {}"],
    correctIndex: 2,
    explanation: "Top-level `var` (and function declarations) in classic non-module scripts create properties on `window`, whereas `let`, `const`, and `class` do not."
  },
  {
    id: "javascript-basic-mcq-085",
    number: 85,
    refQuestionId: "javascript-basic-012",
    topic: "Data Types",
    question: "What does `function f(a = 1) { return a; } console.log(f(undefined), f(null));` output?",
    language: "javascript",
    options: ["undefined null", "1 1", "undefined 1", "1 null"],
    correctIndex: 3,
    explanation: "Default parameter values apply when an argument is `undefined`, but `null` is treated as an explicit value and keeps `null`."
  },
  {
    id: "javascript-basic-mcq-086",
    number: 86,
    refQuestionId: "javascript-basic-022",
    topic: "Type Coercion & Equality",
    question: "What does `[Boolean([]), Boolean({}), Boolean(\"\")]` evaluate to?",
    language: "javascript",
    options: [
      "[true, true, false]",
      "[false, false, false]",
      "[true, false, false]",
      "[false, true, false]"
    ],
    correctIndex: 0,
    explanation: "All objects (including `[]` and `{}`) are truthy in JavaScript; empty string `\"\"` is falsy."
  },
  {
    id: "javascript-basic-mcq-087",
    number: 87,
    refQuestionId: "javascript-basic-029",
    topic: "Operators & Control Flow",
    question: "How many times does the body of `do { count++; } while (false);` execute?",
    language: "javascript",
    options: ["0 times", "1 time", "Infinite times", "Throws SyntaxError"],
    correctIndex: 1,
    explanation: "`do...while` evaluates the condition *after* running the loop body, guaranteeing at least one execution."
  },
  {
    id: "javascript-basic-mcq-088",
    number: 88,
    refQuestionId: "javascript-basic-036",
    topic: "Functions & Arrow Functions",
    question: "What does `function log() { console.log('hi'); }` return when invoked?",
    language: "javascript",
    options: ["'hi'", "null", "undefined", "true"],
    correctIndex: 2,
    explanation: "A function without a `return` statement implicitly returns `undefined`."
  },
  {
    id: "javascript-basic-mcq-089",
    number: 89,
    refQuestionId: "javascript-basic-046",
    topic: "Arrays & Array Methods",
    question: "What is the most reliable cross-realm check to determine if `val` is an Array?",
    language: "javascript",
    options: [
      "typeof val === 'array'",
      "val instanceof Array",
      "val.constructor === Array",
      "Array.isArray(val)"
    ],
    correctIndex: 3,
    explanation: "`Array.isArray()` works accurately even for arrays passed from other realms such as iframes."
  },
  {
    id: "javascript-basic-mcq-090",
    number: 90,
    refQuestionId: "javascript-basic-049",
    topic: "Objects & Properties",
    question: "Given `const key = 'age'; const user = { age: 25 };`, which accesses `25`?",
    language: "javascript",
    options: ["user[key]", "user.key", "user->key", "user::key"],
    correctIndex: 0,
    explanation: "Dynamic property lookup stored in a variable requires bracket notation `user[key]`; `user.key` looks up literal `'key'`."
  },
  {
    id: "javascript-basic-mcq-091",
    number: 91,
    refQuestionId: "javascript-basic-050",
    topic: "Objects & Properties",
    question: "What is `{ [\"user_\" + 1]: \"Ada\" }` an example of?",
    language: "javascript",
    options: [
      "Object destructuring",
      "Computed property name",
      "Array literal",
      "Tagged template"
    ],
    correctIndex: 1,
    explanation: "Square brackets inside an object literal evaluate an expression dynamically as the property key."
  },
  {
    id: "javascript-basic-mcq-092",
    number: 92,
    refQuestionId: "javascript-basic-056",
    topic: "Strings & Template Literals",
    question: "What is the result of `` `2 + 3 = ${2 + 3}` ``?",
    language: "javascript",
    options: [
      "\"2 + 3 = ${2 + 3}\"",
      "\"2 + 3 = 23\"",
      "\"2 + 3 = 5\"",
      "Throws SyntaxError"
    ],
    correctIndex: 2,
    explanation: "Template literals evaluate JS expressions inside `${...}` and interpolate the result into the string."
  },
  {
    id: "javascript-basic-mcq-093",
    number: 93,
    refQuestionId: "javascript-basic-059",
    topic: "Strings & Template Literals",
    question: "What does `\"a,b,c\".split(\",\").join(\"-\")` return?",
    language: "javascript",
    options: [
      "[\"a-b-c\"]",
      "\"abc\"",
      "\"a,b,c\"",
      "\"a-b-c\""
    ],
    correctIndex: 3,
    explanation: "`split(',')` produces `['a', 'b', 'c']`, and `join('-')` joins them into `\"a-b-c\"`."
  },
  {
    id: "javascript-basic-mcq-094",
    number: 94,
    refQuestionId: "javascript-basic-060",
    topic: "Strings & Template Literals",
    question: "What does `\"5\".padStart(3, \"0\")` return?",
    language: "javascript",
    options: ["\"005\"", "\"500\"", "\"0005\"", "\"  5\""],
    correctIndex: 0,
    explanation: "`padStart(targetLength, padString)` pads the start until the string reaches length `3`, returning `\"005\"`."
  },
  {
    id: "javascript-basic-mcq-095",
    number: 95,
    refQuestionId: "javascript-basic-065",
    topic: "Destructuring & Spread/Rest",
    question: "What does `Math.max(...[4, 9, 2])` return?",
    language: "javascript",
    options: ["[4, 9, 2]", "9", "NaN", "Throws TypeError"],
    correctIndex: 1,
    explanation: "The spread operator `...` expands the array into individual arguments `Math.max(4, 9, 2)`, returning `9`."
  },
  {
    id: "javascript-basic-mcq-096",
    number: 96,
    refQuestionId: "javascript-basic-086",
    topic: "Numbers, Math & Dates",
    question: "Which expression correctly generates a uniform random integer from `1` to `6` inclusive?",
    language: "javascript",
    options: [
      "Math.round(Math.random() * 6)",
      "Math.floor(Math.random() * 5) + 1",
      "Math.floor(Math.random() * 6) + 1",
      "Math.ceil(Math.random() * 5)"
    ],
    correctIndex: 2,
    explanation: "`Math.random() * 6` produces `[0, 6)`, flooring gives `0..5`, and `+ 1` shifts to `1..6` uniformly."
  },
  {
    id: "javascript-basic-mcq-097",
    number: 97,
    refQuestionId: "javascript-basic-098",
    topic: "Scope & Variables",
    question: "What does this shadowing snippet log?",
    code: `const role = "guest";
function check() {
  const role = "admin";
  return role;
}
console.log(check(), role);`,
    language: "javascript",
    options: [
      "\"admin\" \"admin\"",
      "SyntaxError",
      "\"guest\" \"guest\"",
      "\"admin\" \"guest\""
    ],
    correctIndex: 3,
    explanation: "The inner `role` shadows the outer `role` only inside `check()`, leaving the outer `role` unchanged."
  },
  {
    id: "javascript-basic-mcq-098",
    number: 98,
    refQuestionId: "javascript-basic-099",
    topic: "Operators & Control Flow",
    question: "Why can a ternary expression `cond ? a : b` be used inside `${...}` in a template literal while `if (cond) ...` cannot?",
    language: "javascript",
    options: [
      "A ternary is an expression that produces a value, whereas `if` is a statement",
      "`if` is deprecated inside ES6 strings",
      "Template literals only allow boolean operators",
      "Ternaries execute at compile time"
    ],
    correctIndex: 0,
    explanation: "Template literal `${...}` slots expect JavaScript expressions, not statements."
  },
  {
    id: "javascript-basic-mcq-099",
    number: 99,
    refQuestionId: "javascript-basic-102",
    topic: "Arrays & Array Methods",
    question: "What does `[1, 4, 7, 10, 3].findLast(n => n > 5)` return?",
    language: "javascript",
    options: ["7", "10", "3", "4"],
    correctIndex: 1,
    explanation: "`findLast()` searches from the end of the array backward and returns the last element satisfying `n > 5`, which is `10`."
  },
  {
    id: "javascript-basic-mcq-100",
    number: 100,
    refQuestionId: "javascript-basic-105",
    topic: "Basic DOM & Events",
    question: "What does `clearTimeout(id)` do?",
    language: "javascript",
    options: [
      "Pauses a timer and resumes it later",
      "Forces the timeout callback to execute immediately",
      "Cancels the scheduled timeout callback before it executes",
      "Clears all active intervals and timeouts globally"
    ],
    correctIndex: 2,
    explanation: "`clearTimeout(id)` cancels the pending `setTimeout` identified by `id` so its callback will not run."
  }
];
