export const MCQS = [
  {
    id: "nodejs-basic-mcq-001",
    number: 1,
    refQuestionId: "nodejs-basic-001",
    topic: "Runtime & Architecture",
    question: "Which two core C/C++ engines power Node.js's JavaScript execution and asynchronous I/O?",
    options: [
      "SpiderMonkey and Tokio",
      "JavaScriptCore and epoll-only",
      "V8 and libuv",
      "WebKit and Boost.Asio"
    ],
    correctIndex: 2,
    explanation: "Node.js pairs Google's V8 engine for compiling/executing JavaScript with the libuv C library for the event loop and async I/O."
  },
  {
    id: "nodejs-basic-mcq-002",
    number: 2,
    refQuestionId: "nodejs-basic-002",
    topic: "Runtime & Architecture",
    question: "How many background threads does the `libuv` worker pool allocate by default?",
    options: [
      "1",
      "2",
      "4",
      "16"
    ],
    correctIndex: 2,
    explanation: "By default, libuv creates 4 threads in its thread pool for operations like file system I/O, `dns.lookup`, and async `crypto`/`zlib` tasks."
  },
  {
    id: "nodejs-basic-mcq-003",
    number: 3,
    refQuestionId: "nodejs-basic-003",
    topic: "Runtime & Architecture",
    question: "What happens if an HTTP route handler calls `fs.readFileSync()` on a 500 MB file?",
    options: [
      "It automatically moves to the libuv thread pool",
      "It streams the file in 64 KiB chunks",
      "It throws an error in async functions",
      "It blocks the single main event loop thread for all concurrent clients until finished"
    ],
    correctIndex: 3,
    explanation: "Synchronous `fs.*Sync` calls block the main JavaScript thread, stalling the entire event loop until the disk read completes."
  },
  {
    id: "nodejs-basic-mcq-004",
    number: 4,
    refQuestionId: "nodejs-basic-005",
    topic: "Runtime & Architecture",
    question: "What does `console.log(global === globalThis)` print in Node.js?",
    code: `console.log(global === globalThis);`,
    language: "javascript",
    options: [
      "false",
      "true",
      "undefined",
      "ReferenceError"
    ],
    correctIndex: 1,
    explanation: "In Node.js, standard `globalThis` references the same global object as Node's legacy `global`."
  },
  {
    id: "nodejs-basic-mcq-005",
    number: 5,
    refQuestionId: "nodejs-basic-007",
    topic: "Runtime & Architecture",
    question: "Which CLI flag evaluates a JavaScript expression and automatically prints its result without `console.log()`?",
    options: [
      "node -p",
      "node -e",
      "node -c",
      "node -v"
    ],
    correctIndex: 0,
    explanation: "`node -p` (print) evaluates the snippet and logs the return value, whereas `node -e` evaluates without auto-printing."
  },
  {
    id: "nodejs-basic-mcq-006",
    number: 6,
    refQuestionId: "nodejs-basic-008",
    topic: "Runtime & Architecture",
    question: "Which built-in Node.js flag restarts the process automatically when imported files change?",
    options: [
      "node --reload",
      "node --hot",
      "node --watch",
      "node --daemon"
    ],
    correctIndex: 2,
    explanation: "`node --watch` watches the entry script and its dependency graph and restarts automatically on edits."
  },
  {
    id: "nodejs-basic-mcq-007",
    number: 7,
    refQuestionId: "nodejs-basic-009",
    topic: "Runtime & Architecture",
    question: "Which Node.js major release numbers are eligible to enter Long-Term Support (LTS)?",
    options: [
      "Odd-numbered releases (e.g., 21, 23)",
      "Even-numbered releases (e.g., 20, 22, 24)",
      "Only multiples of 5",
      "All major releases"
    ],
    correctIndex: 1,
    explanation: "Only even-numbered Node.js major versions enter LTS; odd-numbered releases are short-lived Current releases."
  },
  {
    id: "nodejs-basic-mcq-008",
    number: 8,
    refQuestionId: "nodejs-basic-010",
    topic: "Runtime & Architecture",
    question: "Which built-in module provides `cpus()`, `freemem()`, and `tmpdir()`?",
    options: [
      "node:process",
      "node:sys",
      "node:fs",
      "node:os"
    ],
    correctIndex: 3,
    explanation: "The `node:os` module exposes host system utilities such as `os.cpus()`, `os.freemem()`, and `os.tmpdir()`."
  },
  {
    id: "nodejs-basic-mcq-009",
    number: 9,
    refQuestionId: "nodejs-basic-012",
    topic: "Runtime & Architecture",
    question: "Why is `util.inspect(obj)` often preferred over `JSON.stringify(obj)` when debugging?",
    options: [
      "`util.inspect()` sends objects over HTTP automatically",
      "`JSON.stringify()` automatically colors terminal output",
      "`util.inspect()` handles circular references, Maps, Sets, and functions without throwing",
      "`JSON.stringify()` cannot serialize arrays"
    ],
    correctIndex: 2,
    explanation: "`JSON.stringify()` throws on circular objects and drops functions/undefined, whereas `util.inspect()` formats them safely."
  },
  {
    id: "nodejs-basic-mcq-010",
    number: 10,
    refQuestionId: "nodejs-basic-013",
    topic: "Modules & ESM",
    question: "What does `require('./helper')` return when `helper.js` executes the following code?",
    code: `// helper.js
exports = function greet() {
  return "hi";
};`,
    language: "javascript",
    options: [
      "An empty object `{}`",
      "The `greet` function",
      "undefined",
      "Throws TypeError"
    ],
    correctIndex: 0,
    explanation: "Reassigning `exports = ...` breaks its reference to `module.exports`. `require()` always returns `module.exports`, which remains `{}`."
  },
  {
    id: "nodejs-basic-mcq-011",
    number: 11,
    refQuestionId: "nodejs-basic-014",
    topic: "Modules & ESM",
    question: "Which five arguments does Node.js pass to the CommonJS module wrapper function?",
    options: [
      "global, process, module, exports, require",
      "exports, require, module, __filename, __dirname",
      "import, export, module, __file, __dir",
      "require, module, buffer, process, console"
    ],
    correctIndex: 1,
    explanation: "Node wraps each CommonJS module in `(function(exports, require, module, __filename, __dirname) { ... })`."
  },
  {
    id: "nodejs-basic-mcq-012",
    number: 12,
    refQuestionId: "nodejs-basic-015",
    topic: "Modules & ESM",
    question: "What does the following code log if `counter.js` is required twice?",
    code: `// counter.js
let n = 0;
module.exports = () => ++n;

// main.js
const a = require("./counter");
const b = require("./counter");
console.log(a(), b());`,
    language: "javascript",
    options: [
      "1 1",
      "0 1",
      "2 2",
      "1 2"
    ],
    correctIndex: 3,
    explanation: "CommonJS caches module exports in `require.cache`, so `a` and `b` reference the exact same function closing over `n`."
  },
  {
    id: "nodejs-basic-mcq-013",
    number: 13,
    refQuestionId: "nodejs-basic-016",
    topic: "Modules & ESM",
    question: "When you call `require('lodash')` (no `./` prefix), where does Node look first?",
    options: [
      "Core built-in modules, then the nearest `node_modules` walking upward",
      "Global npm directory",
      "The current file's directory as `lodash.js`",
      "`package.json` scripts"
    ],
    correctIndex: 0,
    explanation: "Bare specifiers check Node core modules first, then traverse `node_modules` folders upward toward the filesystem root."
  },
  {
    id: "nodejs-basic-mcq-014",
    number: 14,
    refQuestionId: "nodejs-basic-017",
    topic: "Modules & ESM",
    question: "What happens when Module A and Module B `require()` each other circularly in CommonJS?",
    options: [
      "Node throws `ERR_CIRCULAR_DEPENDENCY` immediately",
      "Node enters an infinite loop until stack overflow",
      "Node returns the unfinished `module.exports` object created so far to break the cycle",
      "Both modules receive `null`"
    ],
    correctIndex: 2,
    explanation: "To prevent infinite recursion, CommonJS returns the partial `module.exports` populated before the cyclic `require()` call."
  },
  {
    id: "nodejs-basic-mcq-015",
    number: 15,
    refQuestionId: "nodejs-basic-019",
    topic: "Modules & ESM",
    question: "Inside a project with `\"type\": \"module\"` in `package.json`, which file extension forces Node to treat a file as CommonJS?",
    options: [
      ".js",
      ".mjs",
      ".commonjs",
      ".cjs"
    ],
    correctIndex: 3,
    explanation: "`.cjs` explicitly forces CommonJS parsing regardless of `\"type\": \"module\"` in `package.json`."
  },
  {
    id: "nodejs-basic-mcq-016",
    number: 16,
    refQuestionId: "nodejs-basic-021",
    topic: "Modules & ESM",
    question: "Which expression reliably resolves the current directory path in an ES Module across Node 18 and 20?",
    options: [
      "__dirname",
      "path.dirname(fileURLToPath(import.meta.url))",
      "process.dirname()",
      "module.path"
    ],
    correctIndex: 1,
    explanation: "`__dirname` is undefined in ESM; converting `import.meta.url` with `fileURLToPath()` and `path.dirname()` works across all LTS versions (Node 20.11+ also adds `import.meta.dirname`)."
  },
  {
    id: "nodejs-basic-mcq-017",
    number: 17,
    refQuestionId: "nodejs-basic-022",
    topic: "Modules & ESM",
    question: "How can a CommonJS module load an ES Module that uses top-level `await`?",
    options: [
      "Rename `require` to `include`",
      "Use `require('./mod.mjs', { async: true })`",
      "Use `await import('./mod.mjs')` inside an async function",
      "It is impossible in Node.js"
    ],
    correctIndex: 2,
    explanation: "Dynamic `import()` returns a Promise and works in both CommonJS and ES Modules, even when the target uses top-level `await`."
  },
  {
    id: "nodejs-basic-mcq-018",
    number: 18,
    refQuestionId: "nodejs-basic-023",
    topic: "Modules & ESM",
    question: "Which helper from `node:module` gives an ES Module access to a `require` function?",
    options: [
      "makeRequire()",
      "importRequire()",
      "buildRequire()",
      "createRequire()"
    ],
    correctIndex: 3,
    explanation: "`createRequire(import.meta.url)` from `node:module` creates a CommonJS `require` function scoped to the ESM file."
  },
  {
    id: "nodejs-basic-mcq-019",
    number: 19,
    refQuestionId: "nodejs-basic-024",
    topic: "Modules & ESM",
    question: "What is the main reason to write `import fs from 'node:fs/promises'` with the `node:` prefix?",
    options: [
      "It bypasses `node_modules` and guarantees loading the built-in Node module",
      "It enables TypeScript compilation automatically",
      "It makes `fs` calls synchronous",
      "It shrinks bundle size by 90%"
    ],
    correctIndex: 0,
    explanation: "The `node:` scheme explicitly targets Node.js built-ins so third-party packages cannot shadow core module names."
  },
  {
    id: "nodejs-basic-mcq-020",
    number: 20,
    refQuestionId: "nodejs-basic-025",
    topic: "Modules & ESM",
    question: "How many `export default` statements may a single ES Module contain?",
    options: [
      "Unlimited",
      "At most 1",
      "Up to 2",
      "Must equal the number of named exports"
    ],
    correctIndex: 1,
    explanation: "An ES Module can have many named exports, but at most one `export default`."
  },
  {
    id: "nodejs-basic-mcq-021",
    number: 21,
    refQuestionId: "nodejs-basic-026",
    topic: "Modules & ESM",
    question: "Where is top-level `await` supported in Node.js?",
    options: [
      "In both CommonJS and ES Modules",
      "Only inside ES Modules (`.mjs` or `\"type\": \"module\"`)",
      "Only inside CommonJS files",
      "Only inside `package.json` scripts"
    ],
    correctIndex: 1,
    explanation: "Top-level `await` requires asynchronous module graph evaluation and is supported only in ES Modules."
  },
  {
    id: "nodejs-basic-mcq-022",
    number: 22,
    refQuestionId: "nodejs-basic-027",
    topic: "Modules & ESM",
    question: "What happens when you run `import { add } from './math'` (missing `.js`) inside a Node.js ES Module?",
    options: [
      "Node throws `ERR_MODULE_NOT_FOUND`",
      "Node automatically checks `.js`, `.json`, and `/index.js`",
      "Node loads `./math.cjs` automatically",
      "Node treats it as a global variable"
    ],
    correctIndex: 0,
    explanation: "Node's native ESM resolver requires explicit file extensions (such as `./math.js`) for relative imports."
  },
  {
    id: "nodejs-basic-mcq-023",
    number: 23,
    refQuestionId: "nodejs-basic-029",
    topic: "package.json & npm",
    question: "Why should `package-lock.json` be committed to version control?",
    options: [
      "It caches compiled binary outputs for faster startup",
      "It stores npm login credentials",
      "It replaces `package.json` in production",
      "It records exact resolved versions and integrity hashes so all environments install identical dependencies"
    ],
    correctIndex: 3,
    explanation: "`package-lock.json` locks every direct and transitive package version and checksum for reproducible builds."
  },
  {
    id: "nodejs-basic-mcq-024",
    number: 24,
    refQuestionId: "nodejs-basic-030",
    topic: "package.json & npm",
    question: "Which `package.json` dependency field tells consumers that the host app must provide a compatible version of a shared package (like `react`)?",
    options: [
      "dependencies",
      "devDependencies",
      "peerDependencies",
      "bundledDependencies"
    ],
    correctIndex: 2,
    explanation: "`peerDependencies` declare libraries expected to be provided once by the consuming host project."
  },
  {
    id: "nodejs-basic-mcq-025",
    number: 25,
    refQuestionId: "nodejs-basic-031",
    topic: "package.json & npm",
    question: "In Semantic Versioning (`3.8.2`), which segment increments when introducing backwards-compatible new features?",
    options: [
      "MINOR (`8`)",
      "MAJOR (`3`)",
      "PATCH (`2`)",
      "All three segments"
    ],
    correctIndex: 0,
    explanation: "SemVer increments `MAJOR` for breaking changes, `MINOR` for backwards-compatible features, and `PATCH` for bug fixes."
  },
  {
    id: "nodejs-basic-mcq-026",
    number: 26,
    refQuestionId: "nodejs-basic-032",
    topic: "package.json & npm",
    question: "Which version range does `\"express\": \"~4.18.2\"` allow?",
    options: [
      ">=4.18.2 <5.0.0",
      ">=4.0.0 <5.0.0",
      "Only 4.18.2",
      ">=4.18.2 <4.19.0"
    ],
    correctIndex: 3,
    explanation: "Tilde (`~`) allows only PATCH-level updates within the specified minor version (`>=4.18.2 <4.19.0`)."
  },
  {
    id: "nodejs-basic-mcq-027",
    number: 27,
    refQuestionId: "nodejs-basic-032",
    topic: "package.json & npm",
    question: "Which version range does `\"zod\": \"^3.22.0\"` allow?",
    options: [
      ">=3.22.0 <3.23.0",
      ">=3.22.0 <4.0.0",
      "Only 3.22.0",
      ">=3.0.0 <4.0.0"
    ],
    correctIndex: 1,
    explanation: "Caret (`^`) permits MINOR and PATCH updates that do not change the leftmost non-zero digit (`<4.0.0`)."
  },
  {
    id: "nodejs-basic-mcq-028",
    number: 28,
    refQuestionId: "nodejs-basic-033",
    topic: "package.json & npm",
    question: "How does `npm ci` behave if `package.json` and `package-lock.json` are out of sync?",
    options: [
      "It aborts with an error instead of modifying the lockfile",
      "It deletes `package.json`",
      "It silently updates `package-lock.json` and installs",
      "It installs only `devDependencies`"
    ],
    correctIndex: 0,
    explanation: "`npm ci` guarantees strict lockfile fidelity: it fails immediately if `package.json` doesn't match `package-lock.json`."
  },
  {
    id: "nodejs-basic-mcq-029",
    number: 29,
    refQuestionId: "nodejs-basic-034",
    topic: "package.json & npm",
    question: "Which `npm` script names can be invoked without the `run` keyword (e.g., `npm <name>`)?",
    options: [
      "build and lint",
      "dev and preview",
      "start and test",
      "deploy and clean"
    ],
    correctIndex: 2,
    explanation: "`npm start`, `npm test` (and `stop`/`restart`) have built-in shorthand commands; custom names require `npm run <name>`."
  },
  {
    id: "nodejs-basic-mcq-030",
    number: 30,
    refQuestionId: "nodejs-basic-034",
    topic: "package.json & npm",
    question: "How do you pass the `--watch` flag to the underlying command inside `npm test` instead of to `npm` itself?",
    options: [
      "npm test --watch",
      "npm test -- --watch",
      "npm run test(--watch)",
      "npm --exec test --watch"
    ],
    correctIndex: 1,
    explanation: "The `--` separator tells `npm` to forward all subsequent flags directly to the underlying script command."
  },
  {
    id: "nodejs-basic-mcq-031",
    number: 31,
    refQuestionId: "nodejs-basic-035",
    topic: "package.json & npm",
    question: "What does `npx eslint .` do if `eslint` is installed locally in `node_modules/.bin`?",
    options: [
      "It ignores local installs and always downloads from npm",
      "It opens `eslint`'s GitHub page",
      "It installs `eslint` globally first",
      "It executes the local `./node_modules/.bin/eslint` binary"
    ],
    correctIndex: 3,
    explanation: "`npx` resolves binaries from local `node_modules/.bin` first, falling back to temporary registry download only if absent."
  },
  {
    id: "nodejs-basic-mcq-032",
    number: 32,
    refQuestionId: "nodejs-basic-036",
    topic: "package.json & npm",
    question: "What happens if a package defines `\"exports\"` in `package.json` and a consumer tries to import an unexported internal file `./src/secret.js`?",
    options: [
      "It imports normally",
      "Node converts it to CommonJS automatically",
      "Node throws `ERR_PACKAGE_PATH_NOT_EXPORTED`",
      "It returns `undefined`"
    ],
    correctIndex: 2,
    explanation: "The `exports` map encapsulates package internals; importing unmapped subpaths throws `ERR_PACKAGE_PATH_NOT_EXPORTED`."
  },
  {
    id: "nodejs-basic-mcq-033",
    number: 33,
    refQuestionId: "nodejs-basic-038",
    topic: "package.json & npm",
    question: "Which command checks installed dependencies against known security vulnerability advisories?",
    options: [
      "npm audit",
      "npm doctor",
      "npm outdated",
      "npm verify"
    ],
    correctIndex: 0,
    explanation: "`npm audit` inspects the dependency graph against npm's security advisory database."
  },
  {
    id: "nodejs-basic-mcq-034",
    number: 34,
    refQuestionId: "nodejs-basic-039",
    topic: "package.json & npm",
    question: "What must the top line of a Node CLI script referenced by `\"bin\"` in `package.json` contain on Unix systems?",
    options: [
      "\"use strict\";",
      "import 'node:process';",
      "// @ts-check",
      "#!/usr/bin/env node"
    ],
    correctIndex: 3,
    explanation: "The `#!/usr/bin/env node` shebang instructs POSIX shells to execute the script with the user's `node` interpreter."
  },
  {
    id: "nodejs-basic-mcq-035",
    number: 35,
    refQuestionId: "nodejs-basic-043",
    topic: "Process & Environment",
    question: "Which global object in Node.js is an `EventEmitter` representing the currently running OS process?",
    options: [
      "global",
      "process",
      "runtime",
      "system"
    ],
    correctIndex: 1,
    explanation: "`process` is an `EventEmitter` instance exposing env vars, CLI args, signals, stdio streams, and exit controls."
  },
  {
    id: "nodejs-basic-mcq-036",
    number: 36,
    refQuestionId: "nodejs-basic-044",
    topic: "Process & Environment",
    question: "What does the following code print if started with `ENABLE_LOGS=false node app.js`?",
    code: `if (process.env.ENABLE_LOGS) {
  console.log("Logs ON");
} else {
  console.log("Logs OFF");
}`,
    language: "javascript",
    options: [
      "Logs OFF",
      "undefined",
      "Logs ON",
      "TypeError"
    ],
    correctIndex: 2,
    explanation: "`process.env` stores all values as strings. The non-empty string `'false'` is truthy in JavaScript, so it prints `Logs ON`!"
  },
  {
    id: "nodejs-basic-mcq-037",
    number: 37,
    refQuestionId: "nodejs-basic-045",
    topic: "Process & Environment",
    question: "Given `node cli.js --port 8080`, what is `process.argv[2]`?",
    options: [
      "\"--port\"",
      "\"cli.js\"",
      "\"node\"",
      "\"8080\""
    ],
    correctIndex: 0,
    explanation: "`process.argv[0]` is the node binary, `[1]` is the script path, and `[2]` is the first user argument (`\"--port\"`)."
  },
  {
    id: "nodejs-basic-mcq-038",
    number: 38,
    refQuestionId: "nodejs-basic-046",
    topic: "Process & Environment",
    question: "If you run `node src/app.js` from `/home/dev/project`, what does `process.cwd()` return?",
    options: [
      "\"/home/dev/project/src\"",
      "\"/home/dev/project\"",
      "\"/home/dev/project/src/app.js\"",
      "\".\""
    ],
    correctIndex: 1,
    explanation: "`process.cwd()` returns the working directory where `node` was launched, not the script's own folder."
  },
  {
    id: "nodejs-basic-mcq-039",
    number: 39,
    refQuestionId: "nodejs-basic-047",
    topic: "Process & Environment",
    question: "Why is setting `process.exitCode = 1` often preferred over calling `process.exit(1)`?",
    options: [
      "`process.exit(1)` does not set an exit status",
      "`process.exit(1)` only works on Linux",
      "`process.exitCode = 1` restarts the process automatically",
      "`process.exitCode = 1` allows pending stdout/stderr and async cleanup to finish draining naturally"
    ],
    correctIndex: 3,
    explanation: "`process.exit(1)` aborts immediately, potentially truncating buffered output; `process.exitCode = 1` exits cleanly after draining."
  },
  {
    id: "nodejs-basic-mcq-040",
    number: 40,
    refQuestionId: "nodejs-basic-048",
    topic: "Process & Environment",
    question: "Which standard stream does `console.error()` write to?",
    options: [
      "process.stderr",
      "process.stdout",
      "process.stdin",
      "process.stdlog"
    ],
    correctIndex: 0,
    explanation: "`console.error()` and `console.warn()` write to `process.stderr`, separating diagnostics from normal `stdout` output."
  },
  {
    id: "nodejs-basic-mcq-041",
    number: 41,
    refQuestionId: "nodejs-basic-049",
    topic: "Process & Environment",
    question: "Which native Node.js 20.6+ CLI flag loads environment variables from a `.env` file without `dotenv`?",
    options: [
      "--dotenv=.env",
      "--load-env=.env",
      "--env-file=.env",
      "--vars=.env"
    ],
    correctIndex: 2,
    explanation: "Node 20.6+ introduced `node --env-file=.env` for native `.env` parsing."
  },
  {
    id: "nodejs-basic-mcq-042",
    number: 42,
    refQuestionId: "nodejs-basic-050",
    topic: "Process & Environment",
    question: "What common effect does setting `NODE_ENV=production` have on frameworks like Express?",
    options: [
      "It enables verbose stack traces in HTTP 500 responses",
      "It switches CommonJS to ESM",
      "It automatically starts `cluster` workers",
      "It enables view/template caching and hides internal error stack traces"
    ],
    correctIndex: 3,
    explanation: "In production mode, Express caches view templates and omits sensitive stack traces from client error responses."
  },
  {
    id: "nodejs-basic-mcq-043",
    number: 43,
    refQuestionId: "nodejs-basic-052",
    topic: "Process & Environment",
    question: "Why is `process.hrtime.bigint()` better than `Date.now()` for measuring elapsed durations?",
    options: [
      "It is monotonic (unaffected by system clock jumps) and has nanosecond resolution",
      "It returns wall-clock Unix timestamps in seconds",
      "It automatically formats durations as ISO strings",
      "It works inside JSON directly"
    ],
    correctIndex: 0,
    explanation: "`Date.now()` can jump if the OS clock syncs via NTP, whereas `hrtime.bigint()` is monotonic with nanosecond precision."
  },
  {
    id: "nodejs-basic-mcq-044",
    number: 44,
    refQuestionId: "nodejs-basic-053",
    topic: "Process & Environment",
    question: "Which exit code conventionally indicates a Node.js program completed successfully?",
    options: [
      "-1",
      "0",
      "1",
      "200"
    ],
    correctIndex: 1,
    explanation: "Exit code `0` signals success across POSIX and Windows shells; any non-zero code signals failure."
  },
  {
    id: "nodejs-basic-mcq-045",
    number: 45,
    refQuestionId: "nodejs-basic-054",
    topic: "Process & Environment",
    question: "In `process.memoryUsage()`, what does `rss` stand for?",
    options: [
      "Runtime Stack Size",
      "Reserved Script Space",
      "Resident Set Size (total RAM allocated to the process)",
      "Random Swap Segment"
    ],
    correctIndex: 2,
    explanation: "`rss` (Resident Set Size) measures total physical RAM occupied by the Node.js process."
  },
  {
    id: "nodejs-basic-mcq-046",
    number: 46,
    refQuestionId: "nodejs-basic-056",
    topic: "File System & Paths",
    question: "Which import provides Promise-based `fs` functions like `await readFile(...)` natively?",
    options: [
      "node:fs/async",
      "node:promises/fs",
      "node:fs/promises",
      "node:fs-extra"
    ],
    correctIndex: 2,
    explanation: "`node:fs/promises` (or `fs.promises`) exposes native Promise-returning filesystem methods."
  },
  {
    id: "nodejs-basic-mcq-047",
    number: 47,
    refQuestionId: "nodejs-basic-058",
    topic: "File System & Paths",
    question: "What type does `await fs.readFile('photo.png')` resolve to when no encoding is passed?",
    options: [
      "string",
      "Buffer",
      "ReadableStream",
      "ArrayBuffer"
    ],
    correctIndex: 1,
    explanation: "Omitting the encoding argument causes `fs.readFile` to return raw binary bytes as a `Buffer`."
  },
  {
    id: "nodejs-basic-mcq-048",
    number: 48,
    refQuestionId: "nodejs-basic-059",
    topic: "File System & Paths",
    question: "What does passing `{ flag: 'wx' }` to `fs.writeFile()` achieve?",
    options: [
      "Writes the file only if it does not already exist, failing with `EEXIST` otherwise",
      "Appends to the end of the file",
      "Opens the file as read-only",
      "Compresses the file automatically"
    ],
    correctIndex: 0,
    explanation: "The `'wx'` flag performs exclusive creation and fails atomically with `EEXIST` if the path already exists."
  },
  {
    id: "nodejs-basic-mcq-049",
    number: 49,
    refQuestionId: "nodejs-basic-060",
    topic: "File System & Paths",
    question: "What option makes `fs.mkdir('a/b/c', opts)` create missing parent directories without throwing if they already exist?",
    options: [
      "{ force: true }",
      "{ parents: true }",
      "{ ignoreExisting: true }",
      "{ recursive: true }"
    ],
    correctIndex: 3,
    explanation: "`{ recursive: true }` creates intermediate parent directories and succeeds idempotently if the target exists."
  },
  {
    id: "nodejs-basic-mcq-050",
    number: 50,
    refQuestionId: "nodejs-basic-061",
    topic: "File System & Paths",
    question: "Why pass `{ withFileTypes: true }` to `fs.readdir()`?",
    options: [
      "It filters out hidden dotfiles automatically",
      "It returns `Dirent` objects with `.isFile()` / `.isDirectory()` without extra `fs.stat()` calls",
      "It recursively reads all subdirectories",
      "It parses JSON files automatically"
    ],
    correctIndex: 1,
    explanation: "`{ withFileTypes: true }` returns `fs.Dirent` entries containing file-type metadata directly from the directory listing."
  },
  {
    id: "nodejs-basic-mcq-051",
    number: 51,
    refQuestionId: "nodejs-basic-062",
    topic: "File System & Paths",
    question: "How does `fs.lstat()` differ from `fs.stat()` when given a symbolic link?",
    options: [
      "`fs.lstat()` inspects the symlink itself; `fs.stat()` follows the link to its target",
      "`fs.lstat()` follows the symlink to the target; `fs.stat()` inspects the link",
      "`fs.lstat()` only works on Linux",
      "`fs.stat()` deletes broken symlinks"
    ],
    correctIndex: 0,
    explanation: "`fs.lstat()` returns stats for the symlink itself (`isSymbolicLink()`), while `fs.stat()` dereferences it."
  },
  {
    id: "nodejs-basic-mcq-052",
    number: 52,
    refQuestionId: "nodejs-basic-063",
    topic: "File System & Paths",
    question: "Which modern method deletes a non-empty directory cleanly without throwing if it does not exist?",
    options: [
      "fs.unlink(dir, { recursive: true })",
      "fs.delete(dir)",
      "fs.rm(dir, { recursive: true, force: true })",
      "fs.rmdir(dir)"
    ],
    correctIndex: 2,
    explanation: "`fs.rm(dir, { recursive: true, force: true })` deletes files/directories recursively and ignores missing paths."
  },
  {
    id: "nodejs-basic-mcq-053",
    number: 53,
    refQuestionId: "nodejs-basic-064",
    topic: "File System & Paths",
    question: "Why should you avoid calling `fs.existsSync(file)` right before `fs.readFile(file)`?",
    options: [
      "`fs.existsSync` is asynchronous and returns a Promise",
      "Another process can create or delete the file in between (TOCTOU race condition); read directly and handle `ENOENT`",
      "`fs.existsSync` locks the file permanently",
      "`fs.readFile` automatically creates missing files"
    ],
    correctIndex: 1,
    explanation: "Checking existence first creates a Time-Of-Check-to-Time-Of-Use race condition; open/read directly and catch `ENOENT`."
  },
  {
    id: "nodejs-basic-mcq-054",
    number: 54,
    refQuestionId: "nodejs-basic-067",
    topic: "File System & Paths",
    question: "On a Linux system with cwd `/app`, what does `path.resolve('/etc', '/var/log')` return?",
    code: `import path from "node:path";
console.log(path.resolve("/etc", "/var/log"));`,
    language: "javascript",
    options: [
      "\"/app/etc/var/log\"",
      "\"/etc/var/log\"",
      "\"etc/var/log\"",
      "\"/var/log\""
    ],
    correctIndex: 3,
    explanation: "`path.resolve()` processes right-to-left and stops as soon as an absolute path (`'/var/log'`) is encountered, returning `'/var/log'`."
  },
  {
    id: "nodejs-basic-mcq-055",
    number: 55,
    refQuestionId: "nodejs-basic-067",
    topic: "File System & Paths",
    question: "On POSIX, what does `path.join('src', 'utils', '../index.js')` return?",
    code: `import path from "node:path";
console.log(path.join("src", "utils", "../index.js"));`,
    language: "javascript",
    options: [
      "\"/src/index.js\"",
      "\"src/utils/../index.js\"",
      "\"src/index.js\"",
      "\"/cwd/src/index.js\""
    ],
    correctIndex: 2,
    explanation: "`path.join()` normalizes `.` and `..` segments without prepending `process.cwd()`, returning relative `'src/index.js'`."
  },
  {
    id: "nodejs-basic-mcq-056",
    number: 56,
    refQuestionId: "nodejs-basic-069",
    topic: "File System & Paths",
    question: "What does `path.basename('/users/ada/report.pdf', '.pdf')` return?",
    code: `import path from "node:path";
console.log(path.basename("/users/ada/report.pdf", ".pdf"));`,
    language: "javascript",
    options: [
      "\"report\"",
      "\".pdf\"",
      "\"report.pdf\"",
      "\"/users/ada\""
    ],
    correctIndex: 0,
    explanation: "Passing the optional extension suffix as the second argument to `path.basename()` strips that suffix and returns `'report'`."
  },
  {
    id: "nodejs-basic-mcq-057",
    number: 57,
    refQuestionId: "nodejs-basic-070",
    topic: "File System & Paths",
    question: "When running Node.js on Windows, which API always produces forward-slash (`/`) paths?",
    options: [
      "path.join()",
      "path.win32.join()",
      "path.normalize()",
      "path.posix.join()"
    ],
    correctIndex: 3,
    explanation: "`path.posix` always applies POSIX forward-slash rules regardless of the host operating system."
  },
  {
    id: "nodejs-basic-mcq-058",
    number: 58,
    refQuestionId: "nodejs-basic-071",
    topic: "File System & Paths",
    question: "What does the following `URL` code log?",
    code: `const u = new URL("/items?tag=a&tag=b", "https://api.test");
console.log(u.searchParams.getAll("tag"));`,
    language: "javascript",
    options: [
      "\"a\"",
      "[\"a\", \"b\"]",
      "\"a,b\"",
      "null"
    ],
    correctIndex: 1,
    explanation: "`searchParams.getAll('tag')` returns an array of all values associated with repeated query parameter `'tag'`."
  },
  {
    id: "nodejs-basic-mcq-059",
    number: 59,
    refQuestionId: "nodejs-basic-072",
    topic: "File System & Paths",
    question: "Why should you pass `pathToFileURL(absPath).href` into dynamic `import()` on Windows?",
    options: [
      "`import()` requires `file://` URLs on Windows because `C:\\` looks like an unknown URL scheme",
      "`import()` only accepts CommonJS relative paths",
      "`pathToFileURL` compiles `.js` to `.mjs`",
      "Windows paths do not support ES Modules"
    ],
    correctIndex: 0,
    explanation: "ESM loader specifiers are URLs; raw Windows paths like `C:\\app\\x.js` trigger `ERR_UNSUPPORTED_ESM_URL_SCHEME` unless converted with `pathToFileURL`."
  },
  {
    id: "nodejs-basic-mcq-060",
    number: 60,
    refQuestionId: "nodejs-basic-075",
    topic: "Buffers & Binary Data",
    question: "Where is a Node.js `Buffer`'s raw byte storage allocated?",
    options: [
      "Inside V8's string table",
      "In `localStorage`",
      "In raw memory outside the V8 JS object heap (backing a `Uint8Array`)",
      "On disk in `/tmp`"
    ],
    correctIndex: 2,
    explanation: "`Buffer` stores raw binary bytes in external/off-V8-heap memory as a `Uint8Array` subclass."
  },
  {
    id: "nodejs-basic-mcq-061",
    number: 61,
    refQuestionId: "nodejs-basic-076",
    topic: "Buffers & Binary Data",
    question: "What is the security risk of returning a `Buffer.allocUnsafe(32)` directly to a client without overwriting all 32 bytes?",
    options: [
      "It throws a RangeError",
      "It corrupts UTF-8 strings",
      "It automatically allocates 32 GB",
      "It may contain leftover uninitialized sensitive data from previously freed memory"
    ],
    correctIndex: 3,
    explanation: "`Buffer.allocUnsafe()` skips zero-filling memory for speed, so old RAM contents (keys, passwords, PII) can leak if not overwritten."
  },
  {
    id: "nodejs-basic-mcq-062",
    number: 62,
    refQuestionId: "nodejs-basic-078",
    topic: "Buffers & Binary Data",
    question: "Which encoding converts binary bytes into URL/text-safe ASCII characters often used for embedding tokens or data?",
    options: [
      "ascii",
      "base64",
      "latin1",
      "utf16le"
    ],
    correctIndex: 1,
    explanation: "`base64` (and `base64url`) encodes arbitrary binary bytes into printable ASCII characters."
  },
  {
    id: "nodejs-basic-mcq-063",
    number: 63,
    refQuestionId: "nodejs-basic-079",
    topic: "Buffers & Binary Data",
    question: "What does the following code output?",
    code: `const s = "é"; // U+00E9 (2 bytes in UTF-8)
console.log(s.length, Buffer.byteLength(s, "utf8"));`,
    language: "javascript",
    options: [
      "1 1",
      "2 1",
      "1 2",
      "2 2"
    ],
    correctIndex: 2,
    explanation: "`'é'` is 1 UTF-16 code unit (`s.length === 1`), but requires 2 bytes in UTF-8 (`Buffer.byteLength === 2`)."
  },
  {
    id: "nodejs-basic-mcq-064",
    number: 64,
    refQuestionId: "nodejs-basic-080",
    topic: "Buffers & Binary Data",
    question: "What is the proper way to merge an array of `Buffer` chunks received from a stream?",
    options: [
      "Buffer.concat(chunks)",
      "chunks.reduce((a, b) => a + b)",
      "chunks.join('')",
      "Buffer.from(chunks)"
    ],
    correctIndex: 0,
    explanation: "`Buffer.concat(chunks)` allocates a single combined `Buffer` safely without corrupting binary or split multi-byte UTF-8 data."
  },
  {
    id: "nodejs-basic-mcq-065",
    number: 65,
    refQuestionId: "nodejs-basic-081",
    topic: "Buffers & Binary Data",
    question: "What does the following code print?",
    code: `const buf = Buffer.from([10, 20, 30, 40]);
const view = buf.subarray(1, 3);
view[0] = 99;
console.log(buf[1]);`,
    language: "javascript",
    options: [
      "20",
      "10",
      "99",
      "30"
    ],
    correctIndex: 2,
    explanation: "`buf.subarray()` creates a zero-copy view sharing the same underlying memory as `buf`, so mutating `view[0]` mutates `buf[1]`."
  },
  {
    id: "nodejs-basic-mcq-066",
    number: 66,
    refQuestionId: "nodejs-basic-082",
    topic: "Buffers & Binary Data",
    question: "How do you test whether two `Buffer` instances contain identical bytes?",
    options: [
      "buf1 === buf2",
      "buf1 == buf2",
      "Buffer.isEqual(buf1, buf2)",
      "buf1.equals(buf2)"
    ],
    correctIndex: 3,
    explanation: "`===` only compares object references; `buf1.equals(buf2)` compares the underlying byte contents."
  },
  {
    id: "nodejs-basic-mcq-067",
    number: 67,
    refQuestionId: "nodejs-basic-083",
    topic: "Buffers & Binary Data",
    question: "Which built-in class buffers incomplete multi-byte UTF-8 characters split across stream chunks?",
    options: [
      "StringDecoder",
      "TextBuffer",
      "ByteReader",
      "CharSplitter"
    ],
    correctIndex: 0,
    explanation: "`StringDecoder` from `node:string_decoder` holds incomplete trailing UTF-8 bytes until the remaining bytes arrive in the next chunk."
  },
  {
    id: "nodejs-basic-mcq-068",
    number: 68,
    refQuestionId: "nodejs-basic-084",
    topic: "Callbacks & Async Basics",
    question: "In Node.js's error-first callback convention, what is passed as the first argument when an operation succeeds?",
    options: [
      "true",
      "null (or undefined)",
      "0",
      "The result data"
    ],
    correctIndex: 1,
    explanation: "Error-first callbacks pass `null` (or `undefined`) as the first argument `err` on success, and the result as the second argument."
  },
  {
    id: "nodejs-basic-mcq-069",
    number: 69,
    refQuestionId: "nodejs-basic-086",
    topic: "Callbacks & Async Basics",
    question: "Which timer function schedules a callback to run in the Check phase immediately after the current Poll (I/O) phase?",
    options: [
      "setTimeout",
      "setInterval",
      "setImmediate",
      "requestAnimationFrame"
    ],
    correctIndex: 2,
    explanation: "`setImmediate()` queues callbacks for the Check phase right after Poll completes."
  },
  {
    id: "nodejs-basic-mcq-070",
    number: 70,
    refQuestionId: "nodejs-basic-087",
    topic: "Callbacks & Async Basics",
    question: "What does calling `timer.unref()` on a `setInterval()` handle do?",
    options: [
      "Cancels the interval immediately",
      "Throws an error if cleared later",
      "Makes the interval run twice as fast",
      "Allows the Node.js process to exit if no other active work remains"
    ],
    correctIndex: 3,
    explanation: "`unref()` removes the timer from the event loop's active ref count so it won't keep the process alive by itself."
  },
  {
    id: "nodejs-basic-mcq-071",
    number: 71,
    refQuestionId: "nodejs-basic-088",
    topic: "Callbacks & Async Basics",
    question: "What does `util.promisify(fn)` expect from `fn`?",
    options: [
      "`fn` must be an `async` function",
      "`fn` must be synchronous",
      "`fn` must return a `Readable` stream",
      "`fn` must take a `(err, value)` callback as its final argument"
    ],
    correctIndex: 3,
    explanation: "`util.promisify` converts functions following Node's error-first `(err, result)` final-callback convention into Promise-returning functions."
  },
  {
    id: "nodejs-basic-mcq-072",
    number: 72,
    refQuestionId: "nodejs-basic-089",
    topic: "Callbacks & Async Basics",
    question: "What is the output order of this snippet?",
    code: `console.log("A");
queueMicrotask(() => console.log("B"));
console.log("C");`,
    language: "javascript",
    options: [
      "A, B, C",
      "B, A, C",
      "A, C, B",
      "C, B, A"
    ],
    correctIndex: 2,
    explanation: "Synchronous logs `A` and `C` run first, then the microtask queue drains and prints `B`."
  },
  {
    id: "nodejs-basic-mcq-073",
    number: 73,
    refQuestionId: "nodejs-basic-090",
    topic: "Callbacks & Async Basics",
    question: "What happens when Node's global `fetch()` receives an HTTP `404 Not Found` response?",
    options: [
      "The `fetch()` Promise rejects automatically",
      "The Promise resolves with `res.ok === false` and `res.status === 404`",
      "Node crashes with `ERR_HTTP_404`",
      "It retries 3 times automatically"
    ],
    correctIndex: 1,
    explanation: "Standard `fetch()` only rejects on network/abort errors; HTTP 4xx/5xx responses resolve with `res.ok === false`."
  },
  {
    id: "nodejs-basic-mcq-074",
    number: 74,
    refQuestionId: "nodejs-basic-091",
    topic: "Callbacks & Async Basics",
    question: "Which built-in helper creates an `AbortSignal` that automatically aborts after 2 seconds?",
    options: [
      "AbortSignal.timeout(2000)",
      "AbortController.wait(2000)",
      "setTimeout.abort(2000)",
      "Signal.after(2000)"
    ],
    correctIndex: 0,
    explanation: "`AbortSignal.timeout(ms)` creates a self-canceling `AbortSignal` without manual `setTimeout`/`clearTimeout` boilerplate."
  },
  {
    id: "nodejs-basic-mcq-075",
    number: 75,
    refQuestionId: "nodejs-basic-092",
    topic: "Callbacks & Async Basics",
    question: "Which value will cause `structuredClone()` to throw a `DataCloneError`?",
    options: [
      "A `Map` containing `Set`s",
      "A `Date` object",
      "A function",
      "An object with a circular reference"
    ],
    correctIndex: 2,
    explanation: "`structuredClone()` supports `Map`, `Set`, `Date`, `Uint8Array`, and circular graphs, but throws on functions and Symbols."
  },
  {
    id: "nodejs-basic-mcq-076",
    number: 76,
    refQuestionId: "nodejs-basic-093",
    topic: "Callbacks & Async Basics",
    question: "What bug is present in this callback wrapper?",
    code: `function fetchItem(id, cb) {
  if (!id) cb(new Error("Missing id"));
  cb(null, { id });
}`,
    language: "javascript",
    options: [
      "It throws a syntax error",
      "When `id` is falsy, `cb` is invoked twice—once with an error and once with `{ id }`",
      "`new Error` cannot be passed to callbacks",
      "`cb` must be async"
    ],
    correctIndex: 1,
    explanation: "Without `return` after `cb(new Error(...))`, execution falls through and invokes `cb(null, { id })` a second time."
  },
  {
    id: "nodejs-basic-mcq-077",
    number: 77,
    refQuestionId: "nodejs-basic-094",
    topic: "HTTP & Networking Basics",
    question: "What happens in a `node:http` server handler if you forget to call `res.end()`?",
    options: [
      "Node sends `200 OK` automatically after 1 ms",
      "Express handles it automatically",
      "Node sends `204 No Content` automatically",
      "The client request hangs open waiting for the response body until timeout"
    ],
    correctIndex: 3,
    explanation: "HTTP responses remain open until `res.end()` signals that all headers and body chunks have been sent."
  },
  {
    id: "nodejs-basic-mcq-078",
    number: 78,
    refQuestionId: "nodejs-basic-095",
    topic: "HTTP & Networking Basics",
    question: "How does `node:http` normalize incoming header keys on `req.headers`?",
    options: [
      "PascalCase (e.g., `Content-Type`)",
      "UPPERCASE (e.g., `CONTENT-TYPE`)",
      "All lowercase (e.g., `content-type`)",
      "CamelCase (e.g., `contentType`)"
    ],
    correctIndex: 2,
    explanation: "`IncomingMessage.headers` automatically lowercases all incoming HTTP header names for consistent lookup."
  },
  {
    id: "nodejs-basic-mcq-079",
    number: 79,
    refQuestionId: "nodejs-basic-096",
    topic: "HTTP & Networking Basics",
    question: "What error is thrown if you call `res.setHeader()` after `res.writeHead()` or `res.end()`?",
    options: [
      "ERR_HTTP_HEADERS_SENT",
      "ERR_STREAM_DESTROYED",
      "ECONNRESET",
      "ERR_INVALID_ARG_TYPE"
    ],
    correctIndex: 0,
    explanation: "Once `writeHead()`, `write()`, or `end()` flushes headers to the socket, further header mutations throw `ERR_HTTP_HEADERS_SENT`."
  },
  {
    id: "nodejs-basic-mcq-080",
    number: 80,
    refQuestionId: "nodejs-basic-097",
    topic: "HTTP & Networking Basics",
    question: "In a raw `node:http` server without middleware, how is the incoming request body exposed on `req`?",
    options: [
      "As a parsed object in `req.body`",
      "As a string in `req.text`",
      "As a JSON file in `/tmp`",
      "As a `Readable` stream emitting binary `Buffer` chunks"
    ],
    correctIndex: 3,
    explanation: "`req` is an `http.IncomingMessage` `Readable` stream; you must consume its chunks (e.g., via `for await`) to read the body."
  },
  {
    id: "nodejs-basic-mcq-081",
    number: 81,
    refQuestionId: "nodejs-basic-099",
    topic: "HTTP & Networking Basics",
    question: "Which HTTP status code distinguishes 'authenticated, but lacks permission' from 'missing/invalid authentication'?",
    options: [
      "401 Forbidden vs 403 Unauthorized",
      "403 Forbidden vs 401 Unauthorized",
      "400 Bad Request vs 404 Not Found",
      "409 Conflict vs 422 Unprocessable"
    ],
    correctIndex: 1,
    explanation: "`401 Unauthorized` means authentication is missing/invalid; `403 Forbidden` means identity is known but access is denied."
  },
  {
    id: "nodejs-basic-mcq-082",
    number: 82,
    refQuestionId: "nodejs-basic-100",
    topic: "HTTP & Networking Basics",
    question: "What does calling `server.listen(0)` do?",
    options: [
      "Asks the OS to assign any free ephemeral port automatically",
      "Listens on privileged port 80",
      "Refuses all incoming connections",
      "Closes the server"
    ],
    correctIndex: 0,
    explanation: "Port `0` tells the OS kernel to bind a free ephemeral port, readable via `server.address().port`."
  },
  {
    id: "nodejs-basic-mcq-083",
    number: 83,
    refQuestionId: "nodejs-basic-101",
    topic: "HTTP & Networking Basics",
    question: "Why might a Node server inside a Docker container be unreachable from the host if it calls `server.listen(3000, '127.0.0.1')`?",
    options: [
      "Docker blocks port 3000 by default",
      "`127.0.0.1` only accepts HTTPS traffic",
      "`127.0.0.1` binds only to the container's internal loopback interface; bind `0.0.0.0` to accept container-bridged traffic",
      "Node requires port 8080 inside containers"
    ],
    correctIndex: 2,
    explanation: "Binding to `127.0.0.1` rejects external connections coming over Docker's bridge interface; use `0.0.0.0` instead."
  },
  {
    id: "nodejs-basic-mcq-084",
    number: 84,
    refQuestionId: "nodejs-basic-102",
    topic: "HTTP & Networking Basics",
    question: "What does the `EADDRINUSE` error indicate when starting a Node.js server?",
    options: [
      "DNS failed to resolve the hostname",
      "Another process is already listening on the target IP address and port",
      "The TLS certificate is expired",
      "The process ran out of heap memory"
    ],
    correctIndex: 1,
    explanation: "`EADDRINUSE` means the requested host:port socket is already bound by another active process."
  },
  {
    id: "nodejs-basic-mcq-085",
    number: 85,
    refQuestionId: "nodejs-basic-103",
    topic: "HTTP & Networking Basics",
    question: "Which built-in Node module provides raw TCP servers/clients beneath the HTTP layer?",
    options: [
      "node:dgram",
      "node:http2",
      "node:tls",
      "node:net"
    ],
    correctIndex: 3,
    explanation: "`node:net` handles raw TCP and IPC socket streams, whereas `node:dgram` is UDP and `node:http` layers HTTP on top of `net`."
  },
  {
    id: "nodejs-basic-mcq-086",
    number: 86,
    refQuestionId: "nodejs-basic-105",
    topic: "HTTP & Networking Basics",
    question: "Which `node:dns` function uses the `libuv` thread pool and consults `/etc/hosts`?",
    options: [
      "dns.lookup()",
      "dns.resolveMx()",
      "dns.resolve4()",
      "dns.reverse()"
    ],
    correctIndex: 0,
    explanation: "`dns.lookup()` calls the OS `getaddrinfo()` on the `libuv` thread pool (honoring `/etc/hosts`), unlike `dns.resolve*()` which uses c-ares."
  },
  {
    id: "nodejs-basic-mcq-087",
    number: 87,
    refQuestionId: "nodejs-basic-004",
    topic: "Runtime & Architecture",
    question: "Which global API is available in browsers but does NOT exist natively in Node.js?",
    options: [
      "URL",
      "fetch",
      "document",
      "TextEncoder"
    ],
    correctIndex: 2,
    explanation: "Node.js has no browser DOM, so `document` and `window` do not exist, whereas `URL`, `fetch`, and `TextEncoder` are built-in."
  },
  {
    id: "nodejs-basic-mcq-088",
    number: 88,
    refQuestionId: "nodejs-basic-018",
    topic: "Modules & ESM",
    question: "Which syntax loads a JSON file directly via `import` in modern Node.js ES Modules (20.10+/22+)?",
    options: [
      "import cfg from './cfg.json';",
      "require.json('./cfg.json');",
      "import json('./cfg.json') as cfg;",
      "import cfg from './cfg.json' with { type: 'json' };"
    ],
    correctIndex: 3,
    explanation: "ESM JSON imports require the `with { type: 'json' }` import attribute so the runtime validates the MIME/module type."
  },
  {
    id: "nodejs-basic-mcq-089",
    number: 89,
    refQuestionId: "nodejs-basic-028",
    topic: "Modules & ESM",
    question: "When an ES Module imports a CommonJS package (`import pkg from 'cjs-lib'`), what is `pkg` bound to?",
    options: [
      "Only `exports.default`",
      "The CommonJS module's `module.exports` value",
      "An array of exported keys",
      "Always `undefined`"
    ],
    correctIndex: 1,
    explanation: "In Node ESM-CJS interop, the CommonJS module's `module.exports` becomes the default import value."
  },
  {
    id: "nodejs-basic-mcq-090",
    number: 90,
    refQuestionId: "nodejs-basic-030",
    topic: "package.json & npm",
    question: "Which npm command installs only `dependencies` and skips `devDependencies` for production images?",
    options: [
      "npm install --no-dev-only",
      "npm install --skip-tools",
      "npm ci --omit=dev",
      "npm prune --dev-keep"
    ],
    correctIndex: 2,
    explanation: "`npm ci --omit=dev` (replacing the older `--only=production` flag) omits `devDependencies` cleanly."
  },
  {
    id: "nodejs-basic-mcq-091",
    number: 91,
    refQuestionId: "nodejs-basic-037",
    topic: "package.json & npm",
    question: "What does the `engines` field in `package.json` specify?",
    options: [
      "Supported Node.js and package manager version ranges",
      "Which V8 garbage collector flags to enable",
      "CPU architecture binary targets",
      "Database engine connection strings"
    ],
    correctIndex: 0,
    explanation: "`engines` documents (and with `engine-strict=true` enforces) compatible Node.js and npm/pnpm/yarn versions."
  },
  {
    id: "nodejs-basic-mcq-092",
    number: 92,
    refQuestionId: "nodejs-basic-051",
    topic: "Process & Environment",
    question: "What does `process.platform` return on a 64-bit Windows machine?",
    options: [
      "\"windows\"",
      "\"win32\"",
      "\"win64\"",
      "\"nt\""
    ],
    correctIndex: 1,
    explanation: "For historical API consistency, Node's `process.platform` returns `'win32'` on both 32-bit and 64-bit Windows."
  },
  {
    id: "nodejs-basic-mcq-093",
    number: 93,
    refQuestionId: "nodejs-basic-055",
    topic: "Process & Environment",
    question: "Why should `process.chdir()` be avoided inside HTTP request handlers?",
    options: [
      "It only works for root users",
      "It deletes relative files",
      "The working directory is global to the entire process, creating race conditions across concurrent requests",
      "It restarts the event loop"
    ],
    correctIndex: 2,
    explanation: "Mutating process-wide `cwd` affects every concurrent async operation in the same Node process."
  },
  {
    id: "nodejs-basic-mcq-094",
    number: 94,
    refQuestionId: "nodejs-basic-065",
    topic: "File System & Paths",
    question: "When does `fs.rename(oldPath, newPath)` fail with `EXDEV`?",
    options: [
      "When `newPath` already exists",
      "When the filename contains spaces",
      "When the file is empty",
      "When moving a file across two different mounted filesystems/partitions"
    ],
    correctIndex: 3,
    explanation: "OS `rename()` only works atomically within the same filesystem; moving across mounts raises `EXDEV`."
  },
  {
    id: "nodejs-basic-mcq-095",
    number: 95,
    refQuestionId: "nodejs-basic-069",
    topic: "File System & Paths",
    question: "What does `path.extname('archive.tar.gz')` return?",
    code: `import path from "node:path";
console.log(path.extname("archive.tar.gz"));`,
    language: "javascript",
    options: [
      "\".gz\"",
      "\".tar.gz\"",
      "\"gz\"",
      "\"archive\""
    ],
    correctIndex: 0,
    explanation: "`path.extname()` returns the portion from the **last** `.` to the end of the string (`'.gz'`)."
  },
  {
    id: "nodejs-basic-mcq-096",
    number: 96,
    refQuestionId: "nodejs-basic-073",
    topic: "File System & Paths",
    question: "Which `fs` method resolves `.` / `..` segments AND expands symbolic links into the canonical absolute path?",
    options: [
      "fs.realpath()",
      "fs.resolve()",
      "fs.canonical()",
      "fs.readlink()"
    ],
    correctIndex: 0,
    explanation: "`fs.realpath()` resolves all symlinks and relative segments to return the canonical path on disk."
  },
  {
    id: "nodejs-basic-mcq-097",
    number: 97,
    refQuestionId: "nodejs-basic-077",
    topic: "Buffers & Binary Data",
    question: "Why was `new Buffer(...)` deprecated across Node.js?",
    options: [
      "It was slower than `Array`",
      "It didn't support `.length`",
      "It could not store ASCII characters",
      "Its overloaded number vs string signature caused accidental uninitialized memory leaks"
    ],
    correctIndex: 3,
    explanation: "`new Buffer(n)` behaved like `allocUnsafe(n)` while `new Buffer(str)` encoded a string, leading to security leaks if input types weren't validated."
  },
  {
    id: "nodejs-basic-mcq-098",
    number: 98,
    refQuestionId: "nodejs-basic-085",
    topic: "Callbacks & Async Basics",
    question: "Which approach cleanly flattens nested callback pyramids while keeping standard `try/catch` error handling?",
    options: [
      "Adding more `setTimeout` delays",
      "Using `eval()`",
      "Using `Promise`-based APIs (`node:fs/promises`) with `async/await`",
      "Replacing callbacks with `fs.*Sync` everywhere"
    ],
    correctIndex: 2,
    explanation: "Combining Promise-returning APIs with `async/await` eliminates nesting and unifies error handling in `try/catch`."
  },
  {
    id: "nodejs-basic-mcq-099",
    number: 99,
    refQuestionId: "nodejs-basic-098",
    topic: "HTTP & Networking Basics",
    question: "In a raw `node:http` server, why does `new URL(req.url, 'http://localhost')` include a base URL?",
    options: [
      "Because `node:http` only runs on localhost",
      "Because `req.url` is usually a relative path like `'/users?id=1'`, and `new URL()` throws without a base",
      "To force HTTPS redirects",
      "To parse POST JSON bodies"
    ],
    correctIndex: 1,
    explanation: "WHATWG `new URL()` requires an absolute URL or a valid second `base` argument when given a path like `'/users'`."
  },
  {
    id: "nodejs-basic-mcq-100",
    number: 100,
    refQuestionId: "nodejs-basic-104",
    topic: "HTTP & Networking Basics",
    question: "How does `http.get(url, cb)` differ from `http.request(url, cb)`?",
    options: [
      "`http.get()` automatically parses JSON responses",
      "`http.get()` bypasses TLS verification",
      "`http.get()` supports `POST` bodies",
      "`http.get()` sets method to `GET` and calls `req.end()` automatically"
    ],
    correctIndex: 3,
    explanation: "`http.get()` is a convenience shortcut for `http.request()` with `method: 'GET'` that invokes `req.end()` for you."
  }
];
