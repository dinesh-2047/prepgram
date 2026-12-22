export const QUESTIONS = [
  {
    id: "nodejs-basic-001",
    number: 1,
    topic: "Runtime & Architecture",
    question: "What is Node.js, and what are its core architectural components?",
    answer: "Node.js is an open-source, cross-platform JavaScript runtime environment built on Google Chrome's V8 JavaScript engine and the `libuv` C library. V8 compiles JavaScript to native machine code, while `libuv` provides the event loop, non-blocking asynchronous I/O, and a worker thread pool for operations that lack native async OS primitives.",
    keyTakeaway: "Node.js combines V8 for JS execution with `libuv` for event-driven, non-blocking I/O."
  },
  {
    id: "nodejs-basic-002",
    number: 2,
    topic: "Runtime & Architecture",
    question: "Is Node.js completely single-threaded?",
    answer: "Your JavaScript application code executes on a single main thread (the V8 event loop thread), which avoids data races on JS variables without locks. However, Node.js itself is multi-threaded under the hood: `libuv` maintains a C++ thread pool (default 4 threads) for tasks like file system I/O, `dns.lookup`, and certain `crypto` and `zlib` operations, plus V8 runs background threads for garbage collection and JIT compilation.",
    keyTakeaway: "JS execution is single-threaded on the main loop, while `libuv` and V8 offload blocking work to background threads."
  },
  {
    id: "nodejs-basic-003",
    number: 3,
    topic: "Runtime & Architecture",
    question: "What is the difference between blocking (synchronous) and non-blocking (asynchronous) I/O in Node.js?",
    answer: "Blocking I/O halts execution on the main JavaScript thread until the operation completes, preventing the event loop from handling any other incoming requests or timers. Non-blocking I/O initiates the operation and immediately returns control to the event loop, invoking a callback or resolving a Promise once the OS or `libuv` thread pool finishes.",
    code: `import fs from "node:fs";

// Blocking: freezes the event loop until read finishes
const syncData = fs.readFileSync("notes.txt", "utf8");

// Non-blocking: event loop stays free for other tasks
fs.readFile("notes.txt", "utf8", (err, asyncData) => {
  if (err) throw err;
  console.log(asyncData.length);
});`,
    language: "javascript",
    keyTakeaway: "Avoid blocking calls on the main thread in servers so a single slow operation does not stall all clients."
  },
  {
    id: "nodejs-basic-004",
    number: 4,
    topic: "Runtime & Architecture",
    question: "How does Node.js JavaScript differ from browser JavaScript?",
    answer: "Both run ECMAScript, but their host APIs differ. Browsers expose the DOM (`document`), `window`, `localStorage`, and Web UI APIs, while Node.js exposes OS and server APIs such as `fs`, `path`, `http`, `net`, `process`, and `Buffer`, and supports CommonJS alongside ES Modules without needing a bundler.",
    keyTakeaway: "Node.js replaces browser DOM APIs with server-side file system, networking, and OS process APIs."
  },
  {
    id: "nodejs-basic-005",
    number: 5,
    topic: "Runtime & Architecture",
    question: "What is the difference between `global` and `globalThis` in Node.js?",
    answer: "`global` is Node.js's legacy global namespace object, whereas `globalThis` is the standard ECMAScript global object reference introduced in ES2020 that works identically in Node.js, browsers, and Web Workers (`global === globalThis` is `true` in Node.js). Prefer `globalThis` for portable code, and avoid attaching state to globals whenever modules can be used instead.",
    code: `console.log(global === globalThis); // true
globalThis.setTimeout(() => console.log("Portable timer"), 10);`,
    language: "javascript",
    keyTakeaway: "Use `globalThis` for cross-environment compatibility instead of `global` or `window`."
  },
  {
    id: "nodejs-basic-006",
    number: 6,
    topic: "Runtime & Architecture",
    question: "Why is Node.js well-suited for I/O-bound workloads but less ideal for heavy CPU-bound tasks on the main thread?",
    answer: "Because the event loop runs JavaScript on one thread, concurrent I/O operations (database queries, HTTP calls, disk reads) overlap efficiently while waiting on the network or disk. In contrast, heavy CPU-bound work (image resizing, large JSON parsing, crypto mining) occupies that single thread and blocks all other concurrent requests unless offloaded to `worker_threads` or external services.",
    keyTakeaway: "Node.js excels at high-concurrency I/O; CPU-heavy tasks must be offloaded so they do not starve the event loop."
  },
  {
    id: "nodejs-basic-007",
    number: 7,
    topic: "Runtime & Architecture",
    question: "What is the Node.js REPL, and how can you run one-off expressions from the terminal?",
    answer: "REPL stands for Read-Eval-Print Loop, an interactive shell launched by running `node` with no file argument. For quick CLI execution without entering the interactive prompt, `node -e \"...\"` evaluates code and `node -p \"...\"` evaluates and prints the result.",
    code: `node -p "process.versions.v8"
node -e "console.log(1 + 2)"`,
    language: "bash",
    keyTakeaway: "Use `node` for interactive debugging and `node -e` or `node -p` for quick command-line evaluations."
  },
  {
    id: "nodejs-basic-008",
    number: 8,
    topic: "Runtime & Architecture",
    question: "What does Node.js's built-in `--watch` flag do?",
    answer: "Introduced in Node.js 18.11+ (stabilized in Node 22), `node --watch app.js` restarts the process automatically whenever the entry file or its imported dependencies change on disk, removing the need for external tools like `nodemon` in simple development workflows.",
    code: `node --watch src/server.js`,
    language: "bash",
    keyTakeaway: "`node --watch` provides native auto-restart on file changes during local development."
  },
  {
    id: "nodejs-basic-009",
    number: 9,
    topic: "Runtime & Architecture",
    question: "How does the Node.js release schedule distinguish between Current and LTS versions?",
    answer: "Every even-numbered major release (18, 20, 22, 24) transitions from Current into Long-Term Support (LTS) after 6 months and receives bug and security fixes for 30 months. Odd-numbered releases (19, 21, 23) never enter LTS and are short-lived testing grounds for new features. Production workloads should always target an Active or Maintenance LTS release.",
    keyTakeaway: "Run even-numbered LTS versions in production; odd-numbered releases are short-lived Current builds."
  },
  {
    id: "nodejs-basic-010",
    number: 10,
    topic: "Runtime & Architecture",
    question: "What useful system information does the built-in `node:os` module provide?",
    answer: "The `node:os` module exposes operating-system utilities such as `os.cpus()` (CPU core count and models), `os.platform()`, `os.arch()`, `os.totalmem()` and `os.freemem()` (in bytes), `os.homedir()`, `os.tmpdir()`, and `os.EOL` (platform-specific line ending).",
    code: `import os from "node:os";

console.log({
  platform: os.platform(),
  cores: os.cpus().length,
  freeMB: Math.round(os.freemem() / 1024 / 1024)
});`,
    language: "javascript",
    keyTakeaway: "Use `node:os` to inspect host hardware, memory, temp paths, and OS-specific constants like `os.EOL`."
  },
  {
    id: "nodejs-basic-011",
    number: 11,
    topic: "Runtime & Architecture",
    question: "Beyond `console.log`, what `console` methods are especially helpful in Node.js?",
    answer: "`console.error()` writes to `stderr` instead of `stdout`, `console.table()` formats arrays/objects as ASCII tables, `console.time()`/`console.timeEnd()` measure elapsed time for a label, and `console.dir(obj, { depth: null })` inspects deeply nested objects without truncation.",
    code: `console.time("compute");
const rows = [{ id: 1, role: "admin" }, { id: 2, role: "user" }];
console.table(rows);
console.timeEnd("compute");`,
    language: "javascript",
    keyTakeaway: "`console.error`, `console.table`, `console.dir`, and `console.time` improve CLI and local debugging."
  },
  {
    id: "nodejs-basic-012",
    number: 12,
    topic: "Runtime & Architecture",
    question: "What does `util.inspect()` do, and when is it better than `JSON.stringify()` for debugging?",
    answer: "`util.inspect()` returns a string representation of any JavaScript value for debugging. Unlike `JSON.stringify()`, it handles circular references safely, displays `undefined`, functions, `Symbol`s, `Map`s, `Set`s, `Buffer`s, and non-enumerable properties, and lets you control recursion `depth` and ANSI `colors`.",
    code: `import util from "node:util";

const obj = { map: new Map([["a", 1]]) };
obj.self = obj; // circular reference
console.log(util.inspect(obj, { depth: null, colors: true }));`,
    language: "javascript",
    keyTakeaway: "`util.inspect()` safely formats complex or circular objects that would make `JSON.stringify()` throw or omit data."
  },
  {
    id: "nodejs-basic-013",
    number: 13,
    topic: "Modules & ESM",
    question: "What is the difference between `module.exports` and `exports` in CommonJS?",
    answer: "At module startup, Node initializes `exports` as a reference to `module.exports` (`const exports = module.exports`). You can attach properties to `exports.foo = ...`, and both see them. However, reassigning `exports = ...` breaks the reference link while Node only returns `module.exports` from `require()`, so assigning a single function or class must use `module.exports = ...`.",
    code: `// Correct: mutating exports or reassigning module.exports
exports.add = (a, b) => a + b;

// Pitfall: this does NOT export anything!
// exports = function multiply(a, b) { return a * b; };

// Correct for single default export:
module.exports = function multiply(a, b) { return a * b; };`,
    language: "javascript",
    keyTakeaway: "`require()` always returns `module.exports`; reassigning `exports` directly breaks the shared reference."
  },
  {
    id: "nodejs-basic-014",
    number: 14,
    topic: "Modules & ESM",
    question: "How does Node.js's CommonJS module wrapper function work?",
    answer: "Before executing a CommonJS file, Node wraps its source code inside a 5-parameter function: `(function(exports, require, module, __filename, __dirname) { ... })`. This gives every file its own private top-level scope instead of polluting the global scope, and injects `require`, `module`, `exports`, `__filename`, and `__dirname` as local variables.",
    code: `// What Node effectively runs around your CommonJS module:
(function (exports, require, module, __filename, __dirname) {
  const secret = "scoped-to-file";
  module.exports = { secret };
});`,
    language: "javascript",
    keyTakeaway: "CommonJS top-level variables are module-scoped because Node executes each file inside a wrapper function."
  },
  {
    id: "nodejs-basic-015",
    number: 15,
    topic: "Modules & ESM",
    question: "How does module caching work with `require()` in Node.js?",
    answer: "The first time a module is required, Node executes it and stores its `Module` object (including `module.exports`) in `require.cache` keyed by resolved absolute file path. Subsequent `require()` calls return the cached `exports` object without re-running the file, making modules natural singletons.",
    code: `// counter.js
let count = 0;
module.exports = () => ++count;

// main.js
const c1 = require("./counter");
const c2 = require("./counter");
console.log(c1(), c2()); // 1 2 (same cached instance)`,
    language: "javascript",
    keyTakeaway: "CommonJS modules execute once and are cached by resolved filename in `require.cache`."
  },
  {
    id: "nodejs-basic-016",
    number: 16,
    topic: "Modules & ESM",
    question: "How does Node.js resolve a specifier passed to `require(id)`?",
    answer: "First, Node checks if `id` is a core module (like `'fs'` or `'node:fs'`). Next, if `id` starts with `'./'`, `'../'`, or `'/'`, Node looks for an exact file, then appends `.js`, `.json`, or `.node`, or looks for a directory's `package.json` `main` or `index.js`. Otherwise, Node walks upward through parent `node_modules` folders until the root directory.",
    keyTakeaway: "Resolution follows: core modules -> relative/absolute file or directory -> upward `node_modules` lookup."
  },
  {
    id: "nodejs-basic-017",
    number: 17,
    topic: "Modules & ESM",
    question: "What happens when two CommonJS modules have a circular `require()` dependency?",
    answer: "Node prevents an infinite loop by returning an unfinished copy of the first module's `module.exports` object when the second module requires it mid-execution. Only properties attached before the `require()` call are visible in the unfinished export; if the first module later reassigns `module.exports`, the second module still holds the stale initial object.",
    keyTakeaway: "Circular `require()` returns partial exports without crashing, which often causes missing properties if `module.exports` is reassigned."
  },
  {
    id: "nodejs-basic-018",
    number: 18,
    topic: "Modules & ESM",
    question: "How does `require('./config.json')` behave compared to ES Modules importing JSON?",
    answer: "CommonJS natively parses `.json` files via `require()` and caches the resulting object. In ES Modules, importing JSON requires an import attribute (`import cfg from './config.json' with { type: 'json' }`) in modern Node (20.10+/22), or reading and parsing via `fs.readFile` / `createRequire`.",
    code: `// CommonJS
const pkg = require("./package.json");

// Modern ESM (Node 20.10+ / 22)
import pkgEsm from "./package.json" with { type: "json" };`,
    language: "javascript",
    keyTakeaway: "CommonJS parses JSON implicitly in `require()`, whereas ESM requires `with { type: 'json' }` or explicit `fs` + `JSON.parse`."
  },
  {
    id: "nodejs-basic-019",
    number: 19,
    topic: "Modules & ESM",
    question: "How do you enable ES Modules (`import`/`export`) in a Node.js project?",
    answer: "Node treats `.js` files as CommonJS by default unless you set `\"type\": \"module\"` in the nearest `package.json`, or use the `.mjs` file extension. Conversely, inside a `\"type\": \"module\"` project, you can force CommonJS for specific files with the `.cjs` extension.",
    code: `{
  "name": "my-app",
  "version": "1.0.0",
  "type": "module"
}`,
    language: "json",
    keyTakeaway: "Set `\"type\": \"module\"` in `package.json` or use `.mjs` for ESM and `.cjs` for CommonJS."
  },
  {
    id: "nodejs-basic-020",
    number: 20,
    topic: "Modules & ESM",
    question: "What are the key differences between CommonJS and ES Modules in Node.js?",
    answer: "CommonJS uses synchronous `require()` and `module.exports`, supports dynamic paths anywhere in code, runs in sloppy mode unless `'use strict'` is declared, and provides `__dirname`/`__filename`. ESM uses static `import`/`export` syntax (enabling tree-shaking and asynchronous loading), is always in strict mode, supports top-level `await`, and exposes `import.meta` instead of `__dirname`.",
    keyTakeaway: "CommonJS is synchronous and dynamic; ESM is asynchronous, statically analyzable, and strictly scoped."
  },
  {
    id: "nodejs-basic-021",
    number: 21,
    topic: "Modules & ESM",
    question: "How do you obtain the current file path and directory path in an ES Module where `__filename` and `__dirname` do not exist?",
    answer: "In Node 20.11+, `import.meta.dirname` and `import.meta.filename` are built directly onto `import.meta`. For older Node versions (14-20.10), convert `import.meta.url` using `fileURLToPath` from `node:url` and `path.dirname()`.",
    code: `import path from "node:path";
import { fileURLToPath } from "node:url";

// Works in all Node LTS versions:
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Node 20.11+:
console.log(import.meta.dirname, import.meta.filename);`,
    language: "javascript",
    keyTakeaway: "Use `import.meta.dirname`/`filename` in Node 20.11+ or `fileURLToPath(import.meta.url)` for broader compatibility."
  },
  {
    id: "nodejs-basic-022",
    number: 22,
    topic: "Modules & ESM",
    question: "How can a CommonJS file load an ES Module package?",
    answer: "Because `require()` is synchronous and ESM graphs can be asynchronous (e.g., top-level `await`), older Node versions throw `ERR_REQUIRE_ESM` when calling `require()` on an ESM module. The standard portable solution is dynamic `import()`, which returns a Promise and works inside both CommonJS and ESM. (Note: Node 22.12+ added `require(esm)` support for synchronous ESM modules without top-level `await`.)",
    code: `// Inside a CommonJS (.cjs) file:
async function loadChalk() {
  const { default: chalk } = await import("chalk");
  console.log(chalk.green("Loaded ESM from CJS"));
}`,
    language: "javascript",
    keyTakeaway: "Use `await import(...)` to load ESM modules asynchronously from CommonJS."
  },
  {
    id: "nodejs-basic-023",
    number: 23,
    topic: "Modules & ESM",
    question: "How can an ES Module use `require()` when interacting with legacy CommonJS APIs or JSON?",
    answer: "Use `createRequire(import.meta.url)` from `node:module` to construct a scoped `require` function anchored to the current ESM file's location.",
    code: `import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const legacyLib = require("./legacy-helper.cjs");`,
    language: "javascript",
    keyTakeaway: "`module.createRequire(import.meta.url)` gives an ES Module a working `require()` function."
  },
  {
    id: "nodejs-basic-024",
    number: 24,
    topic: "Modules & ESM",
    question: "Why should you use the `node:` prefix when importing built-in Node.js modules?",
    answer: "Prefixing built-in modules like `import fs from 'node:fs'` or `require('node:path')` guarantees Node resolves the core module directly instead of checking `node_modules` for a third-party or typosquatted package of the same name. Some newer built-ins like `node:test` and `node:sqlite` even require the `node:` prefix.",
    code: `import fs from "node:fs/promises";
import http from "node:http";`,
    language: "javascript",
    keyTakeaway: "Always use the `node:` specifier prefix to make core module imports explicit and safe from shadowing."
  },
  {
    id: "nodejs-basic-025",
    number: 25,
    topic: "Modules & ESM",
    question: "How do named exports and default exports differ in ES Modules?",
    answer: "A module can have many named exports (`export function fn() {}`, `export const x = 1`), which callers import by exact name inside curly braces (`import { fn } from './mod.js'`), enabling static validation and tree-shaking. A module can have at most one `export default`, which callers import with any local identifier (`import myFn from './mod.js'`).",
    code: `// math.js
export const PI = 3.14159;
export function add(a, b) { return a + b; }
export default function multiply(a, b) { return a * b; }

// app.js
import multiply, { PI, add } from "./math.js";`,
    language: "javascript",
    keyTakeaway: "Named exports enforce consistent names and aid tree-shaking; a module has at most one default export."
  },
  {
    id: "nodejs-basic-026",
    number: 26,
    topic: "Modules & ESM",
    question: "What is top-level `await` in Node.js, and where is it allowed?",
    answer: "Top-level `await` allows using `await` directly at the root of a module without wrapping it in an `async` function. In Node.js, it is supported exclusively in ES Modules (`.mjs` or `\"type\": \"module\"`), not in CommonJS files, because ESM module loading is asynchronous.",
    code: `// config.mjs
import fs from "node:fs/promises";

const raw = await fs.readFile("./settings.json", "utf8");
export const settings = JSON.parse(raw);`,
    language: "javascript",
    keyTakeaway: "Top-level `await` works in ES Modules and pauses dependent module evaluation until the awaited Promise settles."
  },
  {
    id: "nodejs-basic-027",
    number: 27,
    topic: "Modules & ESM",
    question: "Why do relative imports in Node.js ES Modules require explicit file extensions like `.js`?",
    answer: "Unlike CommonJS or bundlers that guess extensions (`.js`, `.json`, `/index.js`), Node.js's ESM loader follows URL-like resolution rules without implicit extension searching. Omitting `.js` in `import './utils'` throws `ERR_MODULE_NOT_FOUND` unless custom loader flags are used.",
    code: `// Valid in Node ESM:
import { formatDate } from "./utils/date.js";

// Throws ERR_MODULE_NOT_FOUND in Node ESM:
// import { formatDate } from "./utils/date";`,
    language: "javascript",
    keyTakeaway: "Relative ESM imports in Node.js must include the explicit file extension (e.g. `.js` or `.mjs`)."
  },
  {
    id: "nodejs-basic-028",
    number: 28,
    topic: "Modules & ESM",
    question: "How does `import` of a CommonJS module behave in Node.js ESM?",
    answer: "In Node.js ESM, a CommonJS module's `module.exports` is exposed as the default export (`import pkg from 'cjs-pkg'`). Node also statically analyzes common patterns (`exports.foo = ...`) to expose named exports when possible, though dynamic assignments on `module.exports` may only be accessible via the default import.",
    code: `import express from "express"; // CJS module.exports -> default import`,
    language: "javascript",
    keyTakeaway: "Importing a CommonJS module in ESM always binds `module.exports` to the `default` import."
  },
  {
    id: "nodejs-basic-029",
    number: 29,
    topic: "package.json & npm",
    question: "What is the role of `package.json` vs `package-lock.json`?",
    answer: "`package.json` is the human-edited manifest describing project metadata, scripts, entry points, and allowed dependency version ranges. `package-lock.json` is automatically generated by npm to record the exact resolved version, download URL, and cryptographic integrity hash of every direct and transitive package so every developer and CI run installs the identical dependency tree.",
    keyTakeaway: "`package.json` defines desired version ranges; `package-lock.json` pins the exact dependency tree for reproducible installs."
  },
  {
    id: "nodejs-basic-030",
    number: 30,
    topic: "package.json & npm",
    question: "How do `dependencies`, `devDependencies`, and `peerDependencies` differ in `package.json`?",
    answer: "`dependencies` are required at runtime in production (e.g., `express`). `devDependencies` are only needed during development, building, or testing (e.g., `eslint`, `vitest`) and are skipped with `npm install --omit=dev`. `peerDependencies` are declared by plugins/libraries to state that the host application must provide a compatible version of a shared package (e.g., `react`) to avoid duplicate copies.",
    code: `{
  "dependencies": { "express": "^4.21.0" },
  "devDependencies": { "eslint": "^9.0.0" },
  "peerDependencies": { "zod": "^3.22.0" }
}`,
    language: "json",
    keyTakeaway: "Use `dependencies` for runtime code, `devDependencies` for tooling, and `peerDependencies` for host-provided shared libraries."
  },
  {
    id: "nodejs-basic-031",
    number: 31,
    topic: "package.json & npm",
    question: "How does Semantic Versioning (SemVer) structure version numbers?",
    answer: "SemVer uses `MAJOR.MINOR.PATCH` (e.g., `2.4.1`). Increment `PATCH` for backwards-compatible bug fixes, `MINOR` for backwards-compatible new features, and `MAJOR` for breaking API changes. Pre-1.0.0 versions (`0.x.y`) indicate initial development where minor releases may introduce breaking changes.",
    keyTakeaway: "SemVer encodes compatibility guarantees: `MAJOR` = breaking, `MINOR` = backward-compatible features, `PATCH` = bug fixes."
  },
  {
    id: "nodejs-basic-032",
    number: 32,
    topic: "package.json & npm",
    question: "What is the difference between `^` (caret) and `~` (tilde) in `package.json` dependency ranges?",
    answer: "For versions `>= 1.0.0`, caret (`^1.2.3`) allows updates that do not change the leftmost non-zero digit, meaning both `MINOR` and `PATCH` updates (`>=1.2.3 <2.0.0`). Tilde (`~1.2.3`) is stricter and allows only `PATCH`-level updates (`>=1.2.3 <1.3.0`). Exact versions without a prefix (`1.2.3`) pin only that version.",
    code: `{
  "dependencies": {
    "caret-pkg": "^1.2.3",
    "tilde-pkg": "~1.2.3",
    "exact-pkg": "1.2.3"
  }
}`,
    language: "json",
    keyTakeaway: "`^1.2.3` allows minor + patch updates (`<2.0.0`), while `~1.2.3` allows only patch updates (`<1.3.0`)."
  },
  {
    id: "nodejs-basic-033",
    number: 33,
    topic: "package.json & npm",
    question: "When should you run `npm ci` instead of `npm install`?",
    answer: "`npm ci` (Clean Install) is designed for CI/CD pipelines and automated builds. It requires an existing `package-lock.json`, deletes `node_modules` first for a clean slate, installs the exact locked versions without modifying `package-lock.json`, and fails immediately if `package.json` and `package-lock.json` are out of sync.",
    code: `npm ci --omit=dev`,
    language: "bash",
    keyTakeaway: "Use `npm ci` in CI/production builds for fast, deterministic installs that never mutate the lockfile."
  },
  {
    id: "nodejs-basic-034",
    number: 34,
    topic: "package.json & npm",
    question: "How do `npm scripts`, `pre`/`post` lifecycle hooks, and passing arguments with `--` work?",
    answer: "The `scripts` object in `package.json` defines shell commands run via `npm run <name>` (`start` and `test` can omit `run`). npm automatically adds `./node_modules/.bin` to `PATH` during scripts, runs `pre<name>` before and `post<name>` after the script, and forwards extra CLI flags to the underlying command after `--`.",
    code: `// package.json: "test": "node --test"
npm test -- --watch`,
    language: "bash",
    keyTakeaway: "`npm run` executes scripts with local `.bin` executables on `PATH` and supports `pre`/`post` hooks and `--` argument forwarding."
  },
  {
    id: "nodejs-basic-035",
    number: 35,
    topic: "package.json & npm",
    question: "What does `npx` do, and why is it preferred over global `npm install -g` for CLI tools?",
    answer: "`npx` executes binaries from local `node_modules/.bin` first, or downloads and runs a package temporarily from the npm registry if not installed locally. This avoids polluting global system installs and ensures teammates run the exact project-pinned CLI version (e.g., `npx eslint .` or `npx create-next-app`).",
    code: `npx eslint src/
npx cowsay "Hello Node"`,
    language: "bash",
    keyTakeaway: "`npx` runs project-local or on-demand npm CLI binaries without requiring global installation."
  },
  {
    id: "nodejs-basic-036",
    number: 36,
    topic: "package.json & npm",
    question: "What is the difference between the `main` and `exports` fields in `package.json`?",
    answer: "`main` is the legacy single entry point for CommonJS packages. `exports` is the modern standard supporting conditional exports (`import` for ESM, `require` for CJS, `types` for TypeScript), subpath mapping, and encapsulation—any internal file not listed in `exports` cannot be imported by consumers (`ERR_PACKAGE_PATH_NOT_EXPORTED`).",
    code: `{
  "name": "my-lib",
  "main": "./dist/index.cjs",
  "exports": {
    ".": {
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs"
    }
  }
}`,
    language: "json",
    keyTakeaway: "`exports` enables dual CJS/ESM entry points and strictly encapsulates internal package files."
  },
  {
    id: "nodejs-basic-037",
    number: 37,
    topic: "package.json & npm",
    question: "What is the `engines` field in `package.json` used for?",
    answer: "The `engines` field documents which Node.js (and npm) versions a project supports. By default npm only warns on mismatch, unless `engine-strict=true` is configured in `.npmrc` or deployment platforms (like Vercel, Heroku, or Docker build scripts) read `engines.node` to select the runtime.",
    code: `{
  "engines": {
    "node": ">=20.0.0"
  }
}`,
    language: "json",
    keyTakeaway: "`engines` declares supported Node/npm versions for teammates, CI, and PaaS platforms."
  },
  {
    id: "nodejs-basic-038",
    number: 38,
    topic: "package.json & npm",
    question: "What is the difference between `npm audit` and `npm outdated`?",
    answer: "`npm outdated` checks the registry to show which installed packages have newer `Wanted` (within SemVer range) or `Latest` versions available. `npm audit` scans your dependency tree against known security vulnerability advisories and reports severity levels and available fixes.",
    code: `npm outdated
npm audit`,
    language: "bash",
    keyTakeaway: "`npm outdated` tracks version freshness; `npm audit` flags known security vulnerabilities."
  },
  {
    id: "nodejs-basic-039",
    number: 39,
    topic: "package.json & npm",
    question: "What does the `bin` field in `package.json` do?",
    answer: "The `bin` field maps CLI command names to executable JavaScript files (which must start with a shebang like `#!/usr/bin/env node`). When the package is installed locally or globally, npm creates symlinks in `node_modules/.bin` (or global `bin`) so users can invoke the command by name.",
    code: `{
  "name": "my-cli",
  "bin": {
    "my-cli": "./bin/cli.js"
  }
}`,
    language: "json",
    keyTakeaway: "`bin` exposes executable scripts from a package as terminal commands via npm symlinks."
  },
  {
    id: "nodejs-basic-040",
    number: 40,
    topic: "package.json & npm",
    question: "What is `optionalDependencies` in `package.json`?",
    answer: "`optionalDependencies` lists packages that enhance functionality (like OS-specific native binaries or performance add-ons) but are not mandatory. If an optional dependency fails to install or is incompatible with the host OS, npm prints a warning and continues without failing the build, so code must guard `require`/`import` with `try/catch`.",
    keyTakeaway: "`optionalDependencies` allow installs to succeed even if a platform-specific enhancement fails to build."
  },
  {
    id: "nodejs-basic-041",
    number: 41,
    topic: "package.json & npm",
    question: "Why should `node_modules` be excluded from Git while `package-lock.json` is committed?",
    answer: "`node_modules` can contain tens of thousands of files and OS-specific compiled native binaries (`.node` files), bloating repositories and breaking across platforms. Committing `package-lock.json` guarantees every machine rebuilds the exact same dependency tree cleanly via `npm ci`.",
    keyTakeaway: "Ignore `node_modules` in `.gitignore` and commit `package-lock.json` for cross-platform reproducibility."
  },
  {
    id: "nodejs-basic-042",
    number: 42,
    topic: "package.json & npm",
    question: "What is a `.npmrc` file used for?",
    answer: "`.npmrc` stores configuration settings for npm at the project, user, or global level—such as custom/private package registry URLs, authentication tokens (via env var interpolation), `save-exact=true`, or `engine-strict=true`.",
    code: `save-exact=true
engine-strict=true`,
    language: "bash",
    keyTakeaway: "`.npmrc` configures npm behavior, registry endpoints, and strictness per project or user."
  },
  {
    id: "nodejs-basic-043",
    number: 43,
    topic: "Process & Environment",
    question: "What is the `process` object in Node.js?",
    answer: "`process` is a global `EventEmitter` instance (also importable via `node:process`) that provides information about and control over the currently running Node.js OS process—including environment variables, CLI arguments, standard I/O streams, memory usage, signals, and exit codes.",
    keyTakeaway: "`process` is Node's global interface to the running OS process, arguments, environment, and stdio streams."
  },
  {
    id: "nodejs-basic-044",
    number: 44,
    topic: "Process & Environment",
    question: "What data type are all values inside `process.env`, and what common bug does this cause?",
    answer: "Every value assigned to `process.env` is coerced to a `string` (or `undefined` if unset). A classic bug is checking `if (process.env.ENABLE_CACHE)` when `ENABLE_CACHE=false`, because the non-empty string `'false'` is truthy in JavaScript. Always compare strings explicitly (`=== 'true'`) or parse numbers (`Number(process.env.PORT)`).",
    code: `// Pitfall: Boolean("false") === true!
const isDebug = process.env.DEBUG === "true";
const port = Number(process.env.PORT) || 3000;`,
    language: "javascript",
    keyTakeaway: "`process.env` values are always strings; explicitly parse booleans and numbers instead of relying on truthiness."
  },
  {
    id: "nodejs-basic-045",
    number: 45,
    topic: "Process & Environment",
    question: "How does `process.argv` store command-line arguments?",
    answer: "`process.argv` is an array of strings where index `0` is the path to the `node` executable, index `1` is the path to the executed JavaScript file, and indices `2` onward contain the user-supplied command-line arguments. Node 18.3+ also provides `util.parseArgs` to parse flags without external dependencies.",
    code: `// Run: node cli.js --port 8080
import { parseArgs } from "node:util";

console.log(process.argv.slice(2)); // ["--port", "8080"]
const { values } = parseArgs({
  options: { port: { type: "string", default: "3000" } }
});
console.log(values.port); // "8080"`,
    language: "javascript",
    keyTakeaway: "User CLI arguments start at `process.argv[2]`; `util.parseArgs` handles flag parsing natively."
  },
  {
    id: "nodejs-basic-046",
    number: 46,
    topic: "Process & Environment",
    question: "What is the difference between `process.cwd()` and `__dirname` (or `import.meta.dirname`)?",
    answer: "`process.cwd()` returns the current working directory from which the `node` command was invoked, which changes depending on where the user launches the script. `__dirname` (CommonJS) and `import.meta.dirname` (ESM) always return the directory containing the currently executing script file.",
    code: `// If invoked from /home/user as: node app/src/index.js
console.log(process.cwd());         // "/home/user"
console.log(import.meta.dirname);   // "/home/user/app/src"`,
    language: "javascript",
    keyTakeaway: "Use `process.cwd()` for user-relative CLI paths and `__dirname`/`import.meta.dirname` for script-relative assets."
  },
  {
    id: "nodejs-basic-047",
    number: 47,
    topic: "Process & Environment",
    question: "What happens when you call `process.exit(code)`, and why is setting `process.exitCode` often safer?",
    answer: "`process.exit(code)` terminates the process immediately, even if asynchronous operations (like writing logs to stdout/files or flushing HTTP responses) are still pending. Setting `process.exitCode = 1` instead lets the event loop drain naturally and exit cleanly with that status code once work finishes.",
    code: `if (!process.env.DATABASE_URL) {
  console.error("Missing DATABASE_URL");
  process.exitCode = 1; // Flushes stderr cleanly before exiting
}`,
    language: "javascript",
    keyTakeaway: "Prefer `process.exitCode = 1` over `process.exit(1)` so buffered I/O and logs can finish flushing."
  },
  {
    id: "nodejs-basic-048",
    number: 48,
    topic: "Process & Environment",
    question: "What are `process.stdin`, `process.stdout`, and `process.stderr`?",
    answer: "They are Node.js stream representations of the three standard OS I/O channels: `process.stdin` is a `Readable` stream for keyboard or piped input, `process.stdout` is a `Writable` stream for normal output (`console.log`), and `process.stderr` is a `Writable` stream for errors and diagnostics (`console.error`).",
    code: `process.stdout.write("Enter name: ");
process.stdin.once("data", (chunk) => {
  process.stdout.write(\`Hello, \${chunk.toString().trim()}\\n\`);
  process.stdin.pause();
});`,
    language: "javascript",
    keyTakeaway: "`stdin`, `stdout`, and `stderr` are standard Node streams powering CLI input, output, and error piping."
  },
  {
    id: "nodejs-basic-049",
    number: 49,
    topic: "Process & Environment",
    question: "How can Node.js load a `.env` file natively without installing `dotenv`?",
    answer: "Starting in Node.js 20.6.0, you can pass the `--env-file=.env` CLI flag when starting Node. Node 21.7+ / 20.12+ also added `process.loadEnvFile()` to load `.env` files programmatically.",
    code: `node --env-file=.env src/server.js`,
    language: "bash",
    keyTakeaway: "Modern Node.js natively loads `.env` files via `--env-file` or `process.loadEnvFile()`."
  },
  {
    id: "nodejs-basic-050",
    number: 50,
    topic: "Process & Environment",
    question: "What does `NODE_ENV` represent, and how do frameworks like Express use it?",
    answer: "`NODE_ENV` is a widely adopted environment variable convention (commonly `'development'`, `'test'`, or `'production'`). Frameworks and libraries inspect `process.env.NODE_ENV` to enable optimizations in `'production'`—such as caching compiled view templates, omitting stack traces in error responses, and reducing verbose debug logging.",
    keyTakeaway: "Setting `NODE_ENV=production` triggers performance caching and safer error responses in many Node frameworks."
  },
  {
    id: "nodejs-basic-051",
    number: 51,
    topic: "Process & Environment",
    question: "What information do `process.pid`, `process.ppid`, `process.platform`, and `process.version` provide?",
    answer: "`process.pid` is the OS process ID of the Node process and `process.ppid` is its parent process ID. `process.platform` identifies the OS (`'linux'`, `'darwin'`, `'win32'`), and `process.version` returns the Node.js version string (while `process.versions` lists V8, libuv, OpenSSL, and ICU versions).",
    code: `console.log({
  pid: process.pid,
  platform: process.platform,
  node: process.version,
  v8: process.versions.v8
});`,
    language: "javascript",
    keyTakeaway: "`process` exposes process IDs, OS platform, and detailed runtime/dependency versions."
  },
  {
    id: "nodejs-basic-052",
    number: 52,
    topic: "Process & Environment",
    question: "What does `process.uptime()` return, and how is `process.hrtime.bigint()` different from `Date.now()`?",
    answer: "`process.uptime()` returns the number of seconds the current Node process has been running. `Date.now()` returns wall-clock Unix milliseconds (which can jump backward/forward on NTP clock adjustments), whereas `process.hrtime.bigint()` provides monotonic nanosecond resolution ideal for accurate elapsed-time benchmarks.",
    code: `const start = process.hrtime.bigint();
// ... work ...
const elapsedNs = process.hrtime.bigint() - start;
console.log(\`Took \${Number(elapsedNs) / 1e6} ms\`);`,
    language: "javascript",
    keyTakeaway: "Use `process.hrtime.bigint()` for monotonic, nanosecond-precision duration measurements."
  },
  {
    id: "nodejs-basic-053",
    number: 53,
    topic: "Process & Environment",
    question: "What are exit codes in Node.js, and what do `0` and non-zero values signify?",
    answer: "Exit code `0` indicates the program succeeded without errors, while any non-zero integer (`1`..`255`) signals failure so shells (`&&`), CI pipelines, and container orchestrators know to halt or restart. Node itself uses specific codes such as `1` for uncaught fatal exceptions and `130` for Ctrl+C termination.",
    keyTakeaway: "Return `0` for success and non-zero exit codes on failure so parent shells and CI tools detect errors."
  },
  {
    id: "nodejs-basic-054",
    number: 54,
    topic: "Process & Environment",
    question: "What does `process.memoryUsage()` measure at a basic level?",
    answer: "`process.memoryUsage()` returns an object (in bytes) containing `rss` (Resident Set Size—total memory allocated to the process in RAM), `heapTotal` and `heapUsed` (V8's managed JS object heap), `external` (C++ objects bound to JS, like Buffers), and `arrayBuffers`.",
    code: `const mem = process.memoryUsage();
console.log(\`Heap used: \${(mem.heapUsed / 1024 / 1024).toFixed(2)} MB\`);`,
    language: "javascript",
    keyTakeaway: "`process.memoryUsage()` reports RAM (`rss`), V8 heap (`heapTotal`/`heapUsed`), and `external` native allocations."
  },
  {
    id: "nodejs-basic-055",
    number: 55,
    topic: "Process & Environment",
    question: "What does `process.chdir(directory)` do, and why should you avoid it in multi-request servers?",
    answer: "`process.chdir()` changes the process-wide current working directory. Because `process.cwd()` is shared across the entire Node process, mutating it inside an async request handler creates race conditions for any other concurrent code relying on relative paths.",
    keyTakeaway: "Avoid `process.chdir()` in servers because working directory state is global to the entire process."
  },
  {
    id: "nodejs-basic-056",
    number: 56,
    topic: "File System & Paths",
    question: "What are the three API styles offered by Node's `node:fs` module?",
    answer: "Node provides callback-based async APIs (`import fs from 'node:fs'`, e.g., `fs.readFile`), synchronous blocking APIs (`fs.readFileSync`), and Promise-based async APIs (`import fs from 'node:fs/promises'`, e.g., `await fs.readFile`). Modern application code should prefer `node:fs/promises` or streams.",
    code: `import fs from "node:fs/promises";

const content = await fs.readFile("README.md", "utf8");`,
    language: "javascript",
    keyTakeaway: "Prefer `node:fs/promises` (or streams for large files) over synchronous `fs.*Sync` methods in servers."
  },
  {
    id: "nodejs-basic-057",
    number: 57,
    topic: "File System & Paths",
    question: "When is it acceptable to use synchronous `fs` methods like `fs.readFileSync()`?",
    answer: "Synchronous `fs` calls are acceptable during initial application startup (before the HTTP server starts listening, e.g., reading TLS certificates or config files) or in single-user CLI/build scripts. They should never be used inside active HTTP request handlers or concurrent event-loop callbacks.",
    keyTakeaway: "Reserve `*Sync` file calls for CLI scripts or pre-startup initialization, never inside request handlers."
  },
  {
    id: "nodejs-basic-058",
    number: 58,
    topic: "File System & Paths",
    question: "What does `fs.readFile(path)` return if you omit the `encoding` option?",
    answer: "Without an encoding like `'utf8'`, `fs.readFile()` returns a raw `Buffer` containing the binary bytes of the file. Passing `'utf8'` (or `{ encoding: 'utf8' }`) decodes the bytes and returns a JavaScript string.",
    code: `import fs from "node:fs/promises";

const rawBuf = await fs.readFile("logo.png");    // Buffer
const text = await fs.readFile("data.txt", "utf8"); // string`,
    language: "javascript",
    keyTakeaway: "Omit encoding when reading binary files (`Buffer`); pass `'utf8'` when reading text files (`string`)."
  },
  {
    id: "nodejs-basic-059",
    number: 59,
    topic: "File System & Paths",
    question: "How do `fs.writeFile()` and `fs.appendFile()` differ, and what does the `'wx'` flag do?",
    answer: "`fs.writeFile()` creates a file or overwrites its entire contents by default (flag `'w'`), whereas `fs.appendFile()` appends data to the end of the file (flag `'a'`). Passing `{ flag: 'wx' }` to `writeFile` fails atomically with `EEXIST` if the file already exists, preventing accidental overwrites.",
    code: `import fs from "node:fs/promises";

await fs.writeFile("app.log", "Booted\\n");
await fs.appendFile("app.log", "Ready\\n");
await fs.writeFile("lock.pid", "1234", { flag: "wx" }); // Fails if exists`,
    language: "javascript",
    keyTakeaway: "Use `{ flag: 'wx' }` for exclusive file creation without race conditions."
  },
  {
    id: "nodejs-basic-060",
    number: 60,
    topic: "File System & Paths",
    question: "How do you create nested directories safely with `fs.mkdir()`?",
    answer: "Pass `{ recursive: true }` to `fs.mkdir()`. Without `recursive: true`, creating `'a/b/c'` fails if `'a/b'` does not exist (`ENOENT`), and creating an existing directory throws `EEXIST`. With `{ recursive: true }`, missing parent folders are created and existing directories do not throw an error.",
    code: `import fs from "node:fs/promises";

await fs.mkdir("uploads/2026/avatars", { recursive: true });`,
    language: "javascript",
    keyTakeaway: "`fs.mkdir(dir, { recursive: true })` creates nested folders idempotently without throwing if they exist."
  },
  {
    id: "nodejs-basic-061",
    number: 61,
    topic: "File System & Paths",
    question: "Why is `{ withFileTypes: true }` useful in `fs.readdir()`?",
    answer: "By default `fs.readdir()` returns an array of filename strings, forcing you to call `fs.stat()` on every entry to tell files from folders. Passing `{ withFileTypes: true }` returns `fs.Dirent` objects that already know `entry.isFile()`, `entry.isDirectory()`, and `entry.isSymbolicLink()` from the OS directory scan, saving extra syscalls.",
    code: `import fs from "node:fs/promises";

const entries = await fs.readdir("./src", { withFileTypes: true });
const dirs = entries.filter((e) => e.isDirectory()).map((e) => e.name);`,
    language: "javascript",
    keyTakeaway: "`{ withFileTypes: true }` returns `Dirent` objects so you can filter files/directories without extra `stat` calls."
  },
  {
    id: "nodejs-basic-062",
    number: 62,
    topic: "File System & Paths",
    question: "What is the difference between `fs.stat()` and `fs.lstat()`?",
    answer: "Both return an `fs.Stats` object with file size, timestamps (`mtime`, `birthtime`), and type helpers (`isFile()`, `isDirectory()`). However, when given a symbolic link, `fs.stat()` follows the link and inspects the target, whereas `fs.lstat()` inspects the symlink itself (`stats.isSymbolicLink()`).",
    keyTakeaway: "`fs.stat()` follows symlinks to the target; `fs.lstat()` inspects the symlink itself."
  },
  {
    id: "nodejs-basic-063",
    number: 63,
    topic: "File System & Paths",
    question: "How do you delete files or non-empty directories in modern Node.js?",
    answer: "Use `fs.unlink()` for single files and `fs.rm(path, { recursive: true, force: true })` (added in Node 14.14) to remove files or entire directory trees cleanly without failing if the path does not exist. (`fs.rmdir({ recursive: true })` is deprecated in favor of `fs.rm`.)",
    code: `import fs from "node:fs/promises";

await fs.rm("./tmp-build", { recursive: true, force: true });`,
    language: "javascript",
    keyTakeaway: "Use `fs.rm(target, { recursive: true, force: true })` instead of the deprecated `fs.rmdir` recursive option."
  },
  {
    id: "nodejs-basic-064",
    number: 64,
    topic: "File System & Paths",
    question: "Why does Node.js documentation discourage calling `fs.existsSync()` or `fs.access()` right before `fs.open()` or `fs.readFile()`?",
    answer: "Checking existence first and then opening the file introduces a Time-Of-Check to Time-Of-Use (TOCTOU) race condition: another process could create, delete, or replace the file between the two calls. Instead, perform the `readFile`/`open` directly and handle `err.code === 'ENOENT'` in `try/catch`.",
    code: `import fs from "node:fs/promises";

try {
  const data = await fs.readFile("config.json", "utf8");
  return JSON.parse(data);
} catch (err) {
  if (err.code === "ENOENT") return {};
  throw err;
}`,
    language: "javascript",
    keyTakeaway: "Open or read the file directly and catch `ENOENT` rather than checking existence beforehand."
  },
  {
    id: "nodejs-basic-065",
    number: 65,
    topic: "File System & Paths",
    question: "What do `fs.copyFile()` and `fs.rename()` do?",
    answer: "`fs.copyFile(src, dest)` copies a file's contents (and can accept `fs.constants.COPYFILE_EXCL` to fail if `dest` exists). `fs.rename(oldPath, newPath)` moves or renames a file or directory atomically within the same filesystem, though it fails with `EXDEV` across different mount points/partitions.",
    keyTakeaway: "`fs.rename` is an atomic move on the same filesystem; use `fs.cp` or `copyFile` + `unlink` across filesystems."
  },
  {
    id: "nodejs-basic-066",
    number: 66,
    topic: "File System & Paths",
    question: "How does `fs.watch()` work, and what are its caveats?",
    answer: "`fs.watch()` listens for OS file-system notifications (`inotify` on Linux, `FSEvents` on macOS, `ReadDirectoryChangesW` on Windows). It is fast and avoids polling, but behavior varies across OSes—for example, a single save can fire duplicate `'change'` events, and recursive watching on Linux required Node 20.12+/22+.",
    code: `import fs from "node:fs";

const watcher = fs.watch("./config.json", (eventType, filename) => {
  console.log(eventType, filename);
});`,
    language: "javascript",
    keyTakeaway: "`fs.watch()` uses OS notifications, so debounce events to handle duplicate OS triggers."
  },
  {
    id: "nodejs-basic-067",
    number: 67,
    topic: "File System & Paths",
    question: "What is the difference between `path.join()` and `path.resolve()`?",
    answer: "`path.join()` concatenates path segments using the OS separator and normalizes `.` and `..`, producing a relative path unless the first segment is root. `path.resolve()` processes segments right-to-left like a sequence of `cd` commands and always returns an absolute path, prepending `process.cwd()` if no root segment is encountered (and treating any segment starting with `/` as a new root).",
    code: `import path from "node:path";

path.join("/app", "src", "../dist");    // "/app/dist"
path.join("src", "index.js");           // "src/index.js" (relative)
path.resolve("src", "index.js");        // "/cwd/src/index.js" (absolute)
path.resolve("/app", "/etc/hosts");     // "/etc/hosts" ('/etc/hosts' resets root!)`,
    language: "javascript",
    keyTakeaway: "`path.join()` builds normalized paths (relative or absolute); `path.resolve()` always resolves to an absolute path."
  },
  {
    id: "nodejs-basic-068",
    number: 68,
    topic: "File System & Paths",
    question: "Why should you always use `node:path` instead of string concatenation like `dir + '/' + file`?",
    answer: "POSIX systems (Linux, macOS) use forward slashes `/` while Windows uses backslashes `\\`, and manual concatenation breaks on trailing slashes or `..` segments. `node:path` handles platform separators automatically and normalizes redundant slashes.",
    keyTakeaway: "Use `path.join()` or `path.resolve()` for cross-platform path construction instead of string concatenation."
  },
  {
    id: "nodejs-basic-069",
    number: 69,
    topic: "File System & Paths",
    question: "What do `path.basename()`, `path.dirname()`, `path.extname()`, and `path.parse()` return?",
    answer: "Given `'/users/ada/report.pdf'`, `path.dirname()` returns `'/users/ada'`, `path.basename()` returns `'report.pdf'` (or `'report'` if passed `'.pdf'` as second arg), `path.extname()` returns `'.pdf'`, and `path.parse()` returns an object `{ root, dir, base, ext, name }`.",
    code: `import path from "node:path";

const p = "/users/ada/report.pdf";
console.log(path.dirname(p));        // "/users/ada"
console.log(path.basename(p, ".pdf")); // "report"
console.log(path.extname(p));        // ".pdf"
console.log(path.parse(p).name);     // "report"`,
    language: "javascript",
    keyTakeaway: "`node:path` provides `dirname`, `basename`, `extname`, and `parse`/`format` for decomposing file paths."
  },
  {
    id: "nodejs-basic-070",
    number: 70,
    topic: "File System & Paths",
    question: "What is the difference between `path.posix` and `path.win32`?",
    answer: "`path` automatically selects POSIX or Windows behavior based on the host OS. `path.posix` and `path.win32` let you explicitly apply POSIX (`/`) or Windows (`\\`) path rules regardless of which OS Node is running on—useful when generating URLs or cross-platform manifests on Windows.",
    code: `import path from "node:path";

console.log(path.posix.join("assets", "img", "logo.png")); // "assets/img/logo.png"`,
    language: "javascript",
    keyTakeaway: "Use `path.posix` when you always need forward-slash paths even on Windows hosts."
  },
  {
    id: "nodejs-basic-071",
    number: 71,
    topic: "File System & Paths",
    question: "How do you parse URLs and query parameters in modern Node.js?",
    answer: "Use the global WHATWG `URL` and `URLSearchParams` classes instead of the legacy `url.parse()` API. `new URL(input, base)` parses origin, pathname, and search parameters cleanly and exposes `.searchParams` with `.get()`, `.getAll()`, `.set()`, and iteration.",
    code: `const u = new URL("/search?tag=node&tag=js&page=2", "https://example.com");
console.log(u.pathname);                  // "/search"
console.log(u.searchParams.get("page"));  // "2"
console.log(u.searchParams.getAll("tag")); // ["node", "js"]`,
    language: "javascript",
    keyTakeaway: "Use standard `URL` and `URLSearchParams` instead of deprecated `url.parse()`."
  },
  {
    id: "nodejs-basic-072",
    number: 72,
    topic: "File System & Paths",
    question: "Why do `url.fileURLToPath()` and `url.pathToFileURL()` matter in Node.js?",
    answer: "File URLs (`file:///C:/app/index.js` or `file:///tmp/a%20b.js`) encode spaces as `%20` and include drive prefixes on Windows that break if you just strip `'file://'`. `fileURLToPath()` decodes percent-encoding and produces valid OS paths, while `pathToFileURL()` safely turns an OS path into a `file://` URL (required for dynamic `import()` on Windows).",
    code: `import { pathToFileURL } from "node:url";
import path from "node:path";

const absPath = path.resolve("plugins/auth.mjs");
const mod = await import(pathToFileURL(absPath).href);`,
    language: "javascript",
    keyTakeaway: "Always use `pathToFileURL` before passing dynamic absolute file paths to `import()` on cross-platform apps."
  },
  {
    id: "nodejs-basic-073",
    number: 73,
    topic: "File System & Paths",
    question: "What does `fs.realpath()` do?",
    answer: "`fs.realpath()` resolves a path by expanding all `.`, `..`, and symbolic links into the canonical absolute path on disk. This is helpful when comparing two paths to verify whether one resides inside a trusted base directory.",
    keyTakeaway: "`fs.realpath()` resolves symlinks and relative segments to a canonical filesystem path."
  },
  {
    id: "nodejs-basic-074",
    number: 74,
    topic: "File System & Paths",
    question: "What is `os.EOL` and when does it matter when writing files?",
    answer: "`os.EOL` is `'\\n'` on POSIX systems (Linux/macOS) and `'\\r\\n'` on Windows. Using `os.EOL` when generating local text files or CLI output ensures line endings match host conventions, whereas network protocols like HTTP explicitly require `'\\r\\n'` regardless of OS.",
    keyTakeaway: "`os.EOL` adapts line endings to the host OS, while protocol specs dictate their own fixed delimiters."
  },
  {
    id: "nodejs-basic-075",
    number: 75,
    topic: "Buffers & Binary Data",
    question: "What is a `Buffer` in Node.js, and why was it introduced?",
    answer: "`Buffer` is a fixed-size chunk of raw memory allocated outside the V8 JS object heap (backing a `Uint8Array` subclass) for handling binary data. Original JavaScript had no binary byte-array type, yet Node needed fast raw byte manipulation for TCP sockets, file streams, images, and cryptography.",
    keyTakeaway: "`Buffer` represents fixed-length raw binary byte sequences for file, network, and crypto I/O."
  },
  {
    id: "nodejs-basic-076",
    number: 76,
    topic: "Buffers & Binary Data",
    question: "What is the difference between `Buffer.alloc()`, `Buffer.allocUnsafe()`, and `Buffer.from()`?",
    answer: "`Buffer.alloc(size)` allocates `size` bytes and zero-fills them, making it safe. `Buffer.allocUnsafe(size)` skips zeroing for speed, meaning the buffer can contain leftover sensitive data from old RAM allocations unless immediately overwritten. `Buffer.from(data)` creates a buffer initialized from an existing string, array, or `ArrayBuffer`.",
    code: `const safe = Buffer.alloc(16); // 16 zeroed bytes
const fromText = Buffer.from("Hello", "utf8");
const fastUnsafe = Buffer.allocUnsafe(16); // Must overwrite before exposing!
fastUnsafe.fill(0);`,
    language: "javascript",
    keyTakeaway: "Prefer `Buffer.alloc()` or `Buffer.from()`; only use `Buffer.allocUnsafe()` if you immediately overwrite every byte."
  },
  {
    id: "nodejs-basic-077",
    number: 77,
    topic: "Buffers & Binary Data",
    question: "Why was `new Buffer(...)` deprecated in Node.js?",
    answer: "Calling `new Buffer(num)` behaved like `allocUnsafe(num)` (leaking uninitialized memory), whereas `new Buffer(str)` behaved like `Buffer.from(str)`. When untrusted user input could be either a number or a string, applications suffered remote memory-disclosure bugs (e.g., Heartbleed-style leaks). Modern Node uses explicit `Buffer.from()` and `Buffer.alloc()`.",
    keyTakeaway: "Never use `new Buffer()`; its overloaded signature caused memory-leak security vulnerabilities."
  },
  {
    id: "nodejs-basic-078",
    number: 78,
    topic: "Buffers & Binary Data",
    question: "How do you convert between strings and `Buffer`s using encodings like `utf8`, `base64`, and `hex`?",
    answer: "Pass the target encoding as the second argument to `Buffer.from(str, encoding)` to encode a string into bytes, or to `buf.toString(encoding)` to serialize bytes into a string.",
    code: `const buf = Buffer.from("Node.js", "utf8");
console.log(buf.toString("hex"));    // "4e6f64652e6a73"
console.log(buf.toString("base64")); // "Tm9kZS5qcw=="

const decoded = Buffer.from("Tm9kZS5qcw==", "base64").toString("utf8");
console.log(decoded); // "Node.js"`,
    language: "javascript",
    keyTakeaway: "`Buffer.from(str, enc)` and `buf.toString(enc)` convert cleanly between UTF-8, Base64, and Hex."
  },
  {
    id: "nodejs-basic-079",
    number: 79,
    topic: "Buffers & Binary Data",
    question: "Why can `str.length` differ from `Buffer.byteLength(str)`?",
    answer: "`str.length` counts UTF-16 code units in JavaScript strings, whereas `Buffer.byteLength(str, 'utf8')` counts the actual number of bytes required when encoded in UTF-8 (where non-ASCII characters and emojis take 2 to 4 bytes). Setting an HTTP `Content-Length` header using `str.length` on multi-byte text causes truncated responses.",
    code: `const msg = "Hi 🚀";
console.log(msg.length);                    // 5 UTF-16 code units
console.log(Buffer.byteLength(msg, "utf8")); // 7 UTF-8 bytes`,
    language: "javascript",
    keyTakeaway: "Always use `Buffer.byteLength()` rather than `.length` when calculating byte sizes for HTTP headers or binary protocols."
  },
  {
    id: "nodejs-basic-080",
    number: 80,
    topic: "Buffers & Binary Data",
    question: "How do you combine multiple `Buffer` chunks received from a stream?",
    answer: "Collect the chunks in an array and call `Buffer.concat(chunks)` once complete. Concatenating chunks via `+` implicitly converts binary data to UTF-8 strings, corrupting multi-byte characters split across chunk boundaries or binary files.",
    code: `const chunks = [Buffer.from("Hel"), Buffer.from("lo")];
const combined = Buffer.concat(chunks);
console.log(combined.toString("utf8")); // "Hello"`,
    language: "javascript",
    keyTakeaway: "Collect stream buffers in an array and join them with `Buffer.concat()` rather than string `+` concatenation."
  },
  {
    id: "nodejs-basic-081",
    number: 81,
    topic: "Buffers & Binary Data",
    question: "What is the relationship between `Buffer` and `Uint8Array`?",
    answer: "`Buffer` is a direct subclass of `Uint8Array` (`buf instanceof Uint8Array` is `true`). A `Buffer` inherits `Uint8Array` methods while adding Node-specific helpers like `.toString('base64')`, `.writeInt32BE()`, and `.copy()`. Note that `Buffer.prototype.slice()` (deprecated) shares memory like `subarray()`, whereas `Uint8Array.prototype.slice()` copies memory.",
    code: `const buf = Buffer.from([1, 2, 3, 4]);
const view = buf.subarray(0, 2); // Shares underlying memory
view[0] = 99;
console.log(buf[0]); // 99`,
    language: "javascript",
    keyTakeaway: "`Buffer` subclasses `Uint8Array`; use `subarray()` for zero-copy views that share underlying memory."
  },
  {
    id: "nodejs-basic-082",
    number: 82,
    topic: "Buffers & Binary Data",
    question: "How do you check if a value is a `Buffer` and compare two buffers?",
    answer: "Use `Buffer.isBuffer(val)` to check type and `buf1.equals(buf2)` (or `Buffer.compare(buf1, buf2)`) to compare contents byte-by-byte. Using `===` checks object reference identity and returns `false` for two distinct buffers with identical bytes.",
    code: `const a = Buffer.from("abc");
const b = Buffer.from("abc");
console.log(a === b);      // false
console.log(a.equals(b));  // true`,
    language: "javascript",
    keyTakeaway: "Use `buf1.equals(buf2)` for byte-content equality; `===` only checks reference identity."
  },
  {
    id: "nodejs-basic-083",
    number: 83,
    topic: "Buffers & Binary Data",
    question: "Why can converting stream chunks directly with `chunk.toString('utf8')` corrupt multi-byte characters?",
    answer: "A single 4-byte UTF-8 emoji or 3-byte character might be split across two adjacent stream chunks. Calling `.toString('utf8')` independently on each chunk turns the incomplete trailing/leading bytes into replacement characters (``). Use `StringDecoder` from `node:string_decoder` or `Buffer.concat()` before decoding.",
    code: `import { StringDecoder } from "node:string_decoder";

const decoder = new StringDecoder("utf8");
const rocket = Buffer.from("🚀");
console.log(decoder.write(rocket.subarray(0, 2))); // "" (holds incomplete bytes)
console.log(decoder.write(rocket.subarray(2)));    // "🚀"`,
    language: "javascript",
    keyTakeaway: "Use `StringDecoder` when streaming UTF-8 text chunk-by-chunk so split multi-byte characters are buffered properly."
  },
  {
    id: "nodejs-basic-084",
    number: 84,
    topic: "Callbacks & Async Basics",
    question: "What is Node.js's error-first callback convention?",
    answer: "In Node's classic callback APIs, the callback function is passed as the last argument, and its first parameter is reserved for an `Error` object (or `null`/`undefined` on success), while subsequent parameters carry the result: `callback(err, data)`. Callers must always check `if (err)` first before accessing `data`.",
    code: `import fs from "node:fs";

fs.readFile("user.json", "utf8", (err, data) => {
  if (err) {
    console.error("Failed to read:", err.message);
    return;
  }
  console.log(JSON.parse(data));
});`,
    language: "javascript",
    keyTakeaway: "Error-first callbacks pass `(err, result)` where `err` is `null` on success and checked first."
  },
  {
    id: "nodejs-basic-085",
    number: 85,
    topic: "Callbacks & Async Basics",
    question: "What is 'callback hell' (pyramid of doom), and how do you eliminate it in Node.js?",
    answer: "Callback hell happens when sequential asynchronous operations are deeply nested inside each other's callbacks, making error handling repetitive and control flow hard to follow. You eliminate it by switching to `Promise`-based APIs (e.g., `node:fs/promises` or `util.promisify`) paired with `async/await` and `try/catch`.",
    code: `import fs from "node:fs/promises";

async function copyUpper(src, dest) {
  const text = await fs.readFile(src, "utf8");
  await fs.writeFile(dest, text.toUpperCase());
}`,
    language: "javascript",
    keyTakeaway: "Replace nested callbacks with `Promise`-based APIs and `async/await` for flat, readable error handling."
  },
  {
    id: "nodejs-basic-086",
    number: 86,
    topic: "Callbacks & Async Basics",
    question: "How do `setTimeout()`, `setInterval()`, and `setImmediate()` behave in Node.js?",
    answer: "`setTimeout(fn, ms)` schedules `fn` after at least `ms` milliseconds. `setInterval(fn, ms)` repeats `fn` every `ms` milliseconds until `clearInterval()` is called. `setImmediate(fn)` schedules `fn` to run in the Check phase of the event loop right after the current Poll (I/O) phase finishes.",
    code: `const timer = setInterval(() => console.log("tick"), 1000);
setTimeout(() => clearInterval(timer), 3500);
setImmediate(() => console.log("runs after I/O poll"));`,
    language: "javascript",
    keyTakeaway: "`setTimeout` delays by milliseconds, `setInterval` repeats on an interval, and `setImmediate` runs in the event loop's Check phase."
  },
  {
    id: "nodejs-basic-087",
    number: 87,
    topic: "Callbacks & Async Basics",
    question: "What do `timer.unref()` and `timer.ref()` do in Node.js?",
    answer: "By default, an active timer keeps the Node.js event loop alive so the process won't exit until the timer fires or is cleared. Calling `timer.unref()` tells Node not to keep the event loop alive solely for that timer—useful for background cleanup intervals or shutdown safety timeouts. `timer.ref()` restores normal keep-alive behavior.",
    code: `const heartbeat = setInterval(() => {
  // Background metrics flush
}, 60_000);

// Process can still exit cleanly if all other work finishes:
heartbeat.unref();`,
    language: "javascript",
    keyTakeaway: "`unref()` prevents a background timer or socket from keeping the Node process alive on its own."
  },
  {
    id: "nodejs-basic-088",
    number: 88,
    topic: "Callbacks & Async Basics",
    question: "What does `util.promisify()` do?",
    answer: "`util.promisify(fn)` wraps a function following Node's `(err, value) => ...` error-first callback convention and returns a new function that returns a `Promise` instead, allowing you to `await` legacy callback libraries cleanly.",
    code: `import { promisify } from "node:util";
import { execFile } from "node:child_process";

const execFileAsync = promisify(execFile);
const { stdout } = await execFileAsync("node", ["-v"]);
console.log(stdout.trim());`,
    language: "javascript",
    keyTakeaway: "`util.promisify` converts error-first callback functions into Promise-returning functions."
  },
  {
    id: "nodejs-basic-089",
    number: 89,
    topic: "Callbacks & Async Basics",
    question: "What is `queueMicrotask()` used for?",
    answer: "`queueMicrotask(fn)` schedules a callback to run on the standard microtask queue immediately after the currently executing synchronous script/callback finishes and before the event loop moves to the next macrotask phase—using the same queue as Promise `.then()` callbacks.",
    code: `console.log("1");
queueMicrotask(() => console.log("2"));
console.log("3");
// Logs: 1, 3, 2`,
    language: "javascript",
    keyTakeaway: "`queueMicrotask` runs callbacks right after the current call stack clears, before timers or I/O callbacks."
  },
  {
    id: "nodejs-basic-090",
    number: 90,
    topic: "Callbacks & Async Basics",
    question: "How do you make HTTP requests natively in modern Node.js without installing Axios or `node-fetch`?",
    answer: "Node.js 18+ includes the standard global `fetch()` API (powered by `undici`, stabilized in Node 21), along with `Headers`, `Request`, and `Response`. Remember that `fetch()` only rejects on network failures, not HTTP 4xx/5xx statuses, so always check `res.ok`.",
    code: `const res = await fetch("https://api.github.com/repos/nodejs/node");
if (!res.ok) {
  throw new Error(\`HTTP error: \${res.status}\`);
}
const repo = await res.json();`,
    language: "javascript",
    keyTakeaway: "Modern Node includes global `fetch()`; always inspect `res.ok` because HTTP 404/500 does not reject the Promise."
  },
  {
    id: "nodejs-basic-091",
    number: 91,
    topic: "Callbacks & Async Basics",
    question: "How does `AbortController` cancel or time out async operations like `fetch()` in Node.js?",
    answer: "`AbortController` provides a `signal` (`AbortSignal`) that can be passed to `fetch()`, `fs.readFile()`, `setTimeout`, or child processes. Calling `controller.abort()`—or using `AbortSignal.timeout(ms)`—cancels the operation and rejects with an `AbortError` or `TimeoutError`.",
    code: `try {
  const res = await fetch("https://example.com/slow", {
    signal: AbortSignal.timeout(3000)
  });
  console.log(res.status);
} catch (err) {
  if (err.name === "TimeoutError") console.error("Request timed out");
}`,
    language: "javascript",
    keyTakeaway: "Use `AbortController` or `AbortSignal.timeout(ms)` to enforce timeouts and cancel in-flight Node async operations."
  },
  {
    id: "nodejs-basic-092",
    number: 92,
    topic: "Callbacks & Async Basics",
    question: "What does `structuredClone()` do in Node.js, and how does it improve on `JSON.parse(JSON.stringify())`?",
    answer: "Available globally since Node 17, `structuredClone(value)` performs a deep clone using the HTML structured clone algorithm. Unlike the JSON round-trip trick, it preserves `Date`, `Map`, `Set`, `RegExp`, `ArrayBuffer`, `Uint8Array`, and circular references (though it throws on functions and DOM/symbol values).",
    code: `const original = { created: new Date(), tags: new Set(["node", "api"]) };
const copy = structuredClone(original);
copy.tags.add("v22");
console.log(original.tags.has("v22")); // false`,
    language: "javascript",
    keyTakeaway: "`structuredClone()` deeply clones JS data structures including `Date`, `Map`, `Set`, and circular references."
  },
  {
    id: "nodejs-basic-093",
    number: 93,
    topic: "Callbacks & Async Basics",
    question: "Why should you never accidentally invoke a callback twice in an async function?",
    answer: "Calling a callback twice (for example, forgetting `return` inside `if (err) { cb(err); }` and falling through to `cb(null, data)`) breaks caller invariants, triggers duplicate responses (`ERR_HTTP_HEADERS_SENT`), or corrupts state. Always `return cb(err)` early.",
    code: `function load(cb) {
  doAsync((err, val) => {
    if (err) return cb(err); // 'return' prevents falling through
    cb(null, val);
  });
}`,
    language: "javascript",
    keyTakeaway: "Always `return` when invoking an error callback early so the success callback is never executed afterward."
  },
  {
    id: "nodejs-basic-094",
    number: 94,
    topic: "HTTP & Networking Basics",
    question: "How do you create a minimal HTTP server using Node's built-in `node:http` module?",
    answer: "Call `http.createServer((req, res) => ...)` and bind it to a port with `server.listen(port, callback)`. Inside the handler, inspect `req` (`IncomingMessage`) and send status, headers, and body using `res` (`ServerResponse`), finishing every response with `res.end()`.",
    code: `import http from "node:http";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello from Node.js\\n");
});

server.listen(3000, () => {
  console.log("Listening on http://localhost:3000");
});`,
    language: "javascript",
    keyTakeaway: "`http.createServer` accepts a `(req, res)` listener; every response must eventually call `res.end()`."
  },
  {
    id: "nodejs-basic-095",
    number: 95,
    topic: "HTTP & Networking Basics",
    question: "What properties are available on `req` (`http.IncomingMessage`) in a raw Node HTTP server?",
    answer: "`req` is a `Readable` stream exposing `req.method` (`'GET'`, `'POST'`, etc.), `req.url` (the path and query string, e.g., `'/users?page=2'`), `req.headers` (lowercased header object), and `req.httpVersion`.",
    keyTakeaway: "`req` is a Readable stream providing `method`, `url`, lowercased `headers`, and streamed body chunks."
  },
  {
    id: "nodejs-basic-096",
    number: 96,
    topic: "HTTP & Networking Basics",
    question: "How do `res.setHeader()` and `res.writeHead()` differ on `http.ServerResponse`?",
    answer: "`res.setHeader(name, value)` queues individual headers before the body is sent and can be updated or removed (`res.removeHeader`). `res.writeHead(statusCode, headers)` immediately commits the status line and headers to the response stream; calling `setHeader` after `writeHead` or `res.write()` throws `ERR_HTTP_HEADERS_SENT`.",
    code: `res.statusCode = 201;
res.setHeader("Content-Type", "application/json");
res.end(JSON.stringify({ created: true }));`,
    language: "javascript",
    keyTakeaway: "Set all headers before calling `res.writeHead()`, `res.write()`, or `res.end()` to avoid `ERR_HTTP_HEADERS_SENT`."
  },
  {
    id: "nodejs-basic-097",
    number: 97,
    topic: "HTTP & Networking Basics",
    question: "How do you read a JSON request body in a raw `node:http` server without Express?",
    answer: "Because `req` is an async-iterable `Readable` stream, collect its binary chunks (ideally enforcing a maximum byte limit to prevent memory exhaustion), concatenate them with `Buffer.concat()`, decode UTF-8, and call `JSON.parse()`.",
    code: `async function readJsonBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}`,
    language: "javascript",
    keyTakeaway: "In raw `node:http`, `req` is a stream—collect its chunks with `for await` and `Buffer.concat()` before parsing JSON."
  },
  {
    id: "nodejs-basic-098",
    number: 98,
    topic: "HTTP & Networking Basics",
    question: "How do you implement simple routing in a raw `node:http` server?",
    answer: "Combine `req.method` with `new URL(req.url, 'http://localhost')` to separate the pathname from query parameters, then match `(method, pathname)` pairs and return a `404` JSON/text response when no route matches.",
    code: `const server = http.createServer((req, res) => {
  const url = new URL(req.url, \`http://\${req.headers.host || "localhost"}\`);
  if (req.method === "GET" && url.pathname === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ ok: true }));
  }
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not Found" }));
});`,
    language: "javascript",
    keyTakeaway: "Parse `req.url` with `new URL()` and branch on `req.method` and `url.pathname`."
  },
  {
    id: "nodejs-basic-099",
    number: 99,
    topic: "HTTP & Networking Basics",
    question: "What are the most common HTTP status codes used in Node.js REST APIs?",
    answer: "`200 OK` (success), `201 Created` (resource created), `204 No Content` (success with empty body, e.g., DELETE), `400 Bad Request` (validation error), `401 Unauthorized` (missing/invalid authentication), `403 Forbidden` (authenticated but lacks permission), `404 Not Found`, `409 Conflict`, and `500 Internal Server Error`.",
    keyTakeaway: "Return accurate 2xx, 4xx (client error), and 5xx (server error) HTTP status codes."
  },
  {
    id: "nodejs-basic-100",
    number: 100,
    topic: "HTTP & Networking Basics",
    question: "What happens if you pass port `0` to `server.listen(0)`?",
    answer: "Passing `0` tells the operating system to assign any available ephemeral port automatically. You can then inspect `server.address().port` inside the listening callback—a standard pattern for running parallel isolated integration tests without port conflicts.",
    code: `server.listen(0, "127.0.0.1", () => {
  const { port } = server.address();
  console.log(\`Test server bound to ephemeral port \${port}\`);
});`,
    language: "javascript",
    keyTakeaway: "`server.listen(0)` lets the OS pick a free ephemeral port, preventing port collisions in tests."
  },
  {
    id: "nodejs-basic-101",
    number: 101,
    topic: "HTTP & Networking Basics",
    question: "Why is binding a server to `127.0.0.1` different from binding to `0.0.0.0`?",
    answer: "Binding to `127.0.0.1` (loopback) accepts connections only from the same machine. Binding to `0.0.0.0` listens on all IPv4 network interfaces—required inside Docker containers or cloud VMs so external traffic or port-forwarding can reach the Node server.",
    keyTakeaway: "Bind to `0.0.0.0` in Docker/containers to accept external traffic, and `127.0.0.1` for local-only access."
  },
  {
    id: "nodejs-basic-102",
    number: 102,
    topic: "HTTP & Networking Basics",
    question: "What is the `EADDRINUSE` error in Node.js, and how do you resolve it?",
    answer: "`EADDRINUSE` means another process (or an earlier hung instance of your server) is already listening on the requested host and port. You resolve it by stopping the conflicting process, choosing a different `PORT` env variable, or ensuring previous servers call `server.close()` cleanly.",
    keyTakeaway: "`EADDRINUSE` occurs when two processes try to bind the same port on the same network interface."
  },
  {
    id: "nodejs-basic-103",
    number: 103,
    topic: "HTTP & Networking Basics",
    question: "What is the difference between `node:net` and `node:http`?",
    answer: "`node:net` provides raw TCP socket servers and clients (streaming unstructured bytes over TCP/IPC), whereas `node:http` builds on top of `node:net` to parse and format HTTP/1.1 request lines, headers, chunked transfer encoding, and keep-alive connections.",
    keyTakeaway: "`node:http` implements the HTTP/1.1 protocol on top of `node:net` TCP sockets."
  },
  {
    id: "nodejs-basic-104",
    number: 104,
    topic: "HTTP & Networking Basics",
    question: "How does `http.get()` differ from `http.request()`?",
    answer: "`http.request(options, cb)` supports any HTTP method (`POST`, `PUT`, `DELETE`) and requires calling `req.end()` to send the request. `http.get()` is a convenience wrapper that sets the method to `'GET'` and calls `req.end()` automatically. In modern Node, `fetch()` is usually simpler than both.",
    keyTakeaway: "`http.get()` is a shortcut for `http.request()` with `GET` that calls `req.end()` automatically."
  },
  {
    id: "nodejs-basic-105",
    number: 105,
    topic: "HTTP & Networking Basics",
    question: "What is the difference between `dns.lookup()` and `dns.resolve()` in `node:dns`?",
    answer: "`dns.lookup()` calls the OS's native `getaddrinfo` resolver (honoring `/etc/hosts` and mDNS) and runs on the `libuv` thread pool, whereas `dns.resolve()` queries DNS servers directly over the network via the `c-ares` library without using the `libuv` thread pool or `/etc/hosts`.",
    code: `import dns from "node:dns/promises";

const { address } = await dns.lookup("localhost");
const records = await dns.resolve4("nodejs.org");`,
    language: "javascript",
    keyTakeaway: "`dns.lookup()` uses OS resolution (`/etc/hosts` + libuv thread pool), while `dns.resolve()` queries DNS directly via c-ares."
  }
];
