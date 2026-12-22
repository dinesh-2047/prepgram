export const MCQS = [
  {
    id: "reactjs-hard-mcq-001",
    number: 1,
    refQuestionId: "reactjs-hard-001",
    topic: "React Fiber & Internals",
    question: "Why did React 16 replace the Stack Reconciler with React Fiber?",
    code: "",
    language: "javascript",
    options: [
      "The Stack Reconciler couldn't run in Node.js for SSR",
      "Recursive call-stack reconciliation couldn't pause or prioritize large renders, starving browser input and animations",
      "Fiber moved all React components into Web Workers",
      "Stack Reconciler didn't support JSX syntax"
    ],
    correctIndex: 1,
    explanation: "Fiber replaces synchronous recursion with an iterative linked-list work loop that can pause, prioritize, and resume work."
  },
  {
    id: "reactjs-hard-mcq-002",
    number: 2,
    refQuestionId: "reactjs-hard-002",
    topic: "React Fiber & Internals",
    question: "Which three structural pointers on a Fiber node enable iterative depth-first traversal without recursion?",
    code: "",
    language: "javascript",
    options: [
      "`prev`, `next`, `root`",
      "`parent`, `children[]`, `index`",
      "`child`, `sibling`, `return`",
      "`head`, `tail`, `alternate`"
    ],
    correctIndex: 2,
    explanation: "Each Fiber links to its first `child`, next `sibling`, and parent via `return`."
  },
  {
    id: "reactjs-hard-003",
    number: 3,
    refQuestionId: "reactjs-hard-003",
    topic: "React Fiber & Internals",
    question: "How does React Fiber's double buffering (`current` vs `workInProgress` linked by `.alternate`) keep the UI consistent if a render is interrupted?",
    code: "",
    language: "javascript",
    options: [
      "It renders directly into `document.createDocumentFragment()` during render",
      "It rolls back real DOM mutations line by line",
      "It freezes all browser events until render finishes",
      "Updates are prepared off-screen in `workInProgress` and `root.current` is swapped atomically only at Commit"
    ],
    correctIndex: 3,
    explanation: "Building updates on `workInProgress` leaves the live `current` tree untouched until commit completes."
  },
  {
    id: "reactjs-hard-004",
    number: 4,
    refQuestionId: "reactjs-hard-004",
    topic: "React Fiber & Internals",
    question: "Which phase in React is interruptible in Concurrent mode, and which phase runs synchronously without interruption?",
    code: "",
    language: "javascript",
    options: [
      "Render phase is interruptible and pure; Commit phase is synchronous and mutates the DOM",
      "Commit phase is interruptible; Render phase is synchronous",
      "Both phases are interruptible across frames",
      "Neither phase can pause once `createRoot` runs"
    ],
    correctIndex: 0,
    explanation: "React can pause/restart the Render phase safely because only the synchronous Commit phase mutates the real DOM."
  },
  {
    id: "reactjs-hard-005",
    number: 5,
    refQuestionId: "reactjs-hard-005",
    topic: "React Fiber & Internals",
    question: "In what order do the three Commit sub-phases execute?",
    code: "",
    language: "javascript",
    options: [
      "Layout -> Mutation -> BeforeMutation",
      "BeforeMutation -> Mutation -> Layout",
      "Mutation -> BeforeMutation -> Layout",
      "Passive -> Layout -> Mutation"
    ],
    correctIndex: 1,
    explanation: "Commit executes BeforeMutation, then Mutation (DOM writes), then Layout (new refs & `useLayoutEffect`)."
  },
  {
    id: "reactjs-hard-006",
    number: 6,
    refQuestionId: "reactjs-hard-006",
    topic: "React Fiber & Internals",
    question: "How are a component's hooks stored internally on its Fiber node?",
    code: "",
    language: "javascript",
    options: [
      "In a global `Map` keyed by variable name",
      "Inside `props.__hooks`",
      "As a singly-linked list on `fiber.memoizedState` connected via `.next` pointers",
      "In a `WeakSet` on `window`"
    ],
    correctIndex: 2,
    explanation: "React stores hooks sequentially as a linked list on `fiber.memoizedState`, which is why hook call order must never change."
  },
  {
    id: "reactjs-hard-007",
    number: 7,
    refQuestionId: "reactjs-hard-007",
    topic: "React Fiber & Internals",
    question: "How does React 18+'s Lanes model represent update priorities?",
    code: "",
    language: "javascript",
    options: [
      "Floating-point timestamps only",
      "String priority labels (`'high'`, `'low'`) stored in `localStorage`",
      "A single global FIFO array",
      "Bitmask integers allowing O(1) bitwise priority checks and batching of multiple lanes"
    ],
    correctIndex: 3,
    explanation: "Lanes use 31-bit bitmasks (`SyncLane`, `TransitionLane`, etc.) for fast bitwise scheduling and batching."
  },
  {
    id: "reactjs-hard-008",
    number: 8,
    refQuestionId: "reactjs-hard-008",
    topic: "React Fiber & Internals",
    question: "Why does React's `scheduler` package prefer `MessageChannel` over `setTimeout(fn, 0)` when yielding to the main thread?",
    code: "",
    language: "javascript",
    options: [
      "Nested `setTimeout(..., 0)` is clamped by browsers to >= 4ms, whereas `MessageChannel` resumes immediately after paint",
      "`MessageChannel` spawns a parallel CPU thread for rendering JSX",
      "`setTimeout` cannot invoke React callbacks",
      "`MessageChannel` works on the server during SSR"
    ],
    correctIndex: 0,
    explanation: "`MessageChannel` schedules a macrotask without the browser's 4ms nested-timer clamping penalty."
  },
  {
    id: "reactjs-hard-009",
    number: 9,
    refQuestionId: "reactjs-hard-010",
    topic: "React Fiber & Internals",
    question: "Which timing difference between `useLayoutEffect` and `useEffect` is exact?",
    code: "",
    language: "javascript",
    options: [
      "`useEffect` runs before DOM updates; `useLayoutEffect` runs after browser paint",
      "`useLayoutEffect` runs synchronously after DOM mutations before browser paint; `useEffect` runs asynchronously after paint",
      "`useLayoutEffect` runs only during SSR; `useEffect` runs only in the browser",
      "Both run synchronously before browser paint"
    ],
    correctIndex: 1,
    explanation: "`useLayoutEffect` blocks browser painting until finished; passive `useEffect` runs after paint."
  },
  {
    id: "reactjs-hard-010",
    number: 10,
    refQuestionId: "reactjs-hard-012",
    topic: "React Fiber & Internals",
    question: "What is 'tearing' in Concurrent React?",
    code: "",
    language: "javascript",
    options: [
      "An animation frame dropping below 30fps",
      "CSS Grid collapsing when Fragments are used",
      "Different parts of the UI showing inconsistent values from a mutable external store because it changed mid-paused render",
      "A hydration mismatch caused by `Math.random()`"
    ],
    correctIndex: 2,
    explanation: "If React yields mid-render and an external store mutates before rendering resumes, components see two different snapshots."
  },
  {
    id: "reactjs-hard-011",
    number: 11,
    refQuestionId: "reactjs-hard-018",
    topic: "React Fiber & Internals",
    question: "What does `flushSync(() => setItems(...))` from `react-dom` guarantee?",
    code: `flushSync(() => {
  setItems(prev => [...prev, item]);
});
listRef.current.lastElementChild.scrollIntoView();`,
    language: "javascript",
    options: [
      "It defers the update as a low-priority transition",
      "It runs the update inside a Web Worker",
      "It skips calling `useEffect` permanently",
      "It forces React to render and commit the DOM synchronously before `flushSync` returns"
    ],
    correctIndex: 3,
    explanation: "`flushSync` opts out of batching and flushes the DOM update synchronously so DOM measurements/scrolling work right after."
  },
  {
    id: "reactjs-hard-012",
    number: 12,
    refQuestionId: "reactjs-hard-019",
    topic: "Reconciliation & Diffing",
    question: "Which two assumptions allow React's diffing algorithm to run in O(n) instead of O(n³)?",
    code: "",
    language: "javascript",
    options: [
      "Different element types produce different trees (teardown+remount), and developers provide stable `key`s for list items",
      "Every component uses `React.memo` and `useCallback`",
      "All DOM trees are flat arrays without nesting",
      "React diffs raw HTML strings character by character"
    ],
    correctIndex: 0,
    explanation: "Type-based subtree replacement and list `key` hints bring reconciliation down to linear O(n) complexity."
  },
  {
    id: "reactjs-hard-013",
    number: 13,
    refQuestionId: "reactjs-hard-020",
    topic: "Reconciliation & Diffing",
    question: "When `isCard` changes from `true` to `false`, what happens to `<Counter />`'s internal state?",
    code: `return isCard ? <div className="box"><Counter /></div> : <section className="box"><Counter /></section>;`,
    language: "jsx",
    options: [
      "State is preserved because `<Counter />` is still inside `.box`",
      "State is destroyed and `<Counter />` remounts from scratch because `div` changed to `section`",
      "Only `Counter`'s `useEffect` re-runs while `useState` stays",
      "React moves the existing DOM node into `<section>`"
    ],
    correctIndex: 1,
    explanation: "Changing root element type (`div` -> `section`) destroys the entire old Fiber subtree including `<Counter />`."
  },
  {
    id: "reactjs-hard-014",
    number: 14,
    refQuestionId: "reactjs-hard-022",
    topic: "Reconciliation & Diffing",
    question: "How does React efficiently match reordered keyed list items during `reconcileChildrenArray`?",
    code: "",
    language: "javascript",
    options: [
      "By comparing every item against every other item in O(n²)",
      "By sorting both arrays alphabetically first",
      "By fast-pathing matching prefixes by index, then indexing remaining old Fibers in a `Map` by key for O(1) lookup",
      "By deleting all DOM nodes and recreating the entire list"
    ],
    correctIndex: 2,
    explanation: "React walks matching keys linearly, then builds a `Map` of remaining old Fibers for O(1) key reuse on reorder."
  },
  {
    id: "reactjs-hard-015",
    number: 15,
    refQuestionId: "reactjs-hard-024",
    topic: "Reconciliation & Diffing",
    question: "In JSX, you move `<VideoPlayer />` from inside `<Sidebar>` to inside `<MainContent>`. Does React move the existing DOM `<video>` node without restarting playback?",
    code: "",
    language: "jsx",
    options: [
      "Yes, if you pass `key=\"main-video\"` on both",
      "Yes, React moves DOM nodes across any component in the tree",
      "Only if `<VideoPlayer />` uses `React.memo`",
      "No, moving a component to a different parent in standard reconciliation always unmounts and remounts it"
    ],
    correctIndex: 3,
    explanation: "Standard reconciliation only reuses Fibers among siblings of the *same* parent; moving across parents remounts."
  },
  {
    id: "reactjs-hard-016",
    number: 16,
    refQuestionId: "reactjs-hard-027",
    topic: "Reconciliation & Diffing",
    question: "Why is `<Editor key={docId} docId={docId} />` preferred over resetting 5 state fields inside `useEffect(..., [docId])`?",
    code: "",
    language: "jsx",
    options: [
      "Changing `key` resets the component and all nested child states cleanly in one pass without a stale intermediate render",
      "`useEffect` cannot call `setState` when a prop changes",
      "`key` automatically persists unsaved drafts to `localStorage`",
      "`useEffect` only works on mount"
    ],
    correctIndex: 0,
    explanation: "Resetting via `key` avoids an extra render with stale data and automatically resets every descendant component."
  },
  {
    id: "reactjs-hard-017",
    number: 17,
    refQuestionId: "reactjs-hard-029",
    topic: "Concurrent React & Hooks",
    question: "Which statement is TRUE about React 18+ Concurrent Rendering?",
    code: "",
    language: "javascript",
    options: [
      "React runs component render functions in parallel across multiple OS threads",
      "Rendering remains single-threaded on the main thread, using interruptible priority scheduling and time slicing",
      "Every `useState` update runs inside a Web Worker",
      "Concurrent React removes the need for `key` props"
    ],
    correctIndex: 1,
    explanation: "Concurrent React is cooperative main-thread time-slicing and priority interruption, not multi-threading."
  },
  {
    id: "reactjs-hard-018",
    number: 18,
    refQuestionId: "reactjs-hard-030",
    topic: "Concurrent React & Hooks",
    question: "In React 18+ (`createRoot`), how many times does `App` re-render after the `setTimeout` callback executes?",
    code: `setTimeout(() => {
  setCount(c => c + 1);
  setFlag(f => !f);
}, 100);`,
    language: "javascript",
    options: [
      "Twice, because updates inside `setTimeout` are not batched",
      "Three times (including `StrictMode`)",
      "Once, because React 18+ automatically batches updates inside timeouts, promises, and native listeners",
      "Zero times unless `flushSync` is called"
    ],
    correctIndex: 2,
    explanation: "React 18+ automatic batching batches multiple `setState` calls even inside `setTimeout` and `.then()`."
  },
  {
    id: "reactjs-hard-019",
    number: 19,
    refQuestionId: "reactjs-hard-032",
    topic: "Concurrent React & Hooks",
    question: "Why should you NOT wrap a controlled text input's `setInputValue(e.target.value)` inside `startTransition`?",
    code: "",
    language: "javascript",
    options: [
      "`startTransition` throws an error if given a string state",
      "`startTransition` only runs on unmount",
      "`startTransition` forces synchronous DOM painting",
      "Typing must be urgent/synchronous; deferring the input's own state makes keystrokes lag or drop"
    ],
    correctIndex: 3,
    explanation: "Keep the input's `value` state urgent and wrap only the expensive downstream derived/list state in `startTransition`."
  },
  {
    id: "reactjs-hard-020",
    number: 20,
    refQuestionId: "reactjs-hard-033",
    topic: "Concurrent React & Hooks",
    question: "What new `useTransition` capability did React 19 introduce?",
    code: `startTransition(async () => {
  const err = await saveProfile(name);
  if (err) setError(err);
});`,
    language: "javascript",
    options: [
      "`startTransition` accepts `async` functions and keeps `isPending` `true` until the async action completes",
      "`useTransition` can now run inside loops",
      "`isPending` automatically cancels the HTTP request on click",
      "`startTransition` blocks user clicks until the server responds"
    ],
    correctIndex: 0,
    explanation: "React 19 async transitions track `isPending` across `await` boundaries automatically."
  },
  {
    id: "reactjs-hard-021",
    number: 21,
    refQuestionId: "reactjs-hard-034",
    topic: "Concurrent React & Hooks",
    question: "How does `useDeferredValue(query)` differ from a traditional 300ms `useDebounce(query, 300)`?",
    code: "",
    language: "javascript",
    options: [
      "`useDeferredValue` always waits at least 300ms",
      "`useDeferredValue` has no fixed delay—it starts rendering immediately after the urgent frame and yields if interrupted, adapting to CPU speed",
      "`useDeferredValue` cancels `fetch()` requests automatically",
      "They are identical aliases"
    ],
    correctIndex: 1,
    explanation: "`useDeferredValue` is interruptible and device-adaptive without imposing an artificial timer delay on fast devices."
  },
  {
    id: "reactjs-hard-022",
    number: 22,
    refQuestionId: "reactjs-hard-035",
    topic: "Concurrent React & Hooks",
    question: "Why does `useDeferredValue` usually fail to speed up typing unless `<SlowList query={deferredQuery} />` is wrapped in `React.memo`?",
    code: "",
    language: "jsx",
    options: [
      "`useDeferredValue` requires `React.memo` to compile",
      "Without `React.memo`, `deferredQuery` becomes `undefined`",
      "During the urgent render pass, the parent re-renders and would re-render `SlowList` anyway unless `React.memo` lets it bail out on unchanged `deferredQuery`",
      "`React.memo` converts `useDeferredValue` into a Web Worker"
    ],
    correctIndex: 2,
    explanation: "`React.memo` lets `SlowList` skip the urgent render when `deferredQuery` hasn't changed yet."
  },
  {
    id: "reactjs-hard-023",
    number: 23,
    refQuestionId: "reactjs-hard-036",
    topic: "Concurrent React & Hooks",
    question: "You receive `filterText` as a prop from an external router you cannot modify, and rendering `<BigTable filterText={filterText} />` lags. Which hook fits best?",
    code: "",
    language: "jsx",
    options: [
      "`useLayoutEffect`",
      "`useId`",
      "`useImperativeHandle`",
      "`useDeferredValue(filterText)` paired with `React.memo` on `BigTable`"
    ],
    correctIndex: 3,
    explanation: "Use `useDeferredValue` when you don't own the upstream `setState` call to wrap in `useTransition`."
  },
  {
    id: "reactjs-hard-024",
    number: 24,
    refQuestionId: "reactjs-hard-037",
    topic: "Concurrent React & Hooks",
    question: "Why use `useLayoutEffect` instead of `useEffect` when measuring a tooltip's `getBoundingClientRect()` to adjust its `top`/`left` position?",
    code: "",
    language: "javascript",
    options: [
      "`useLayoutEffect` measures and commits the corrected position synchronously *before* the browser paints, preventing visual flicker",
      "`getBoundingClientRect()` returns `0` inside `useEffect`",
      "`useLayoutEffect` runs on the server during SSR",
      "`useEffect` cannot call `setState`"
    ],
    correctIndex: 0,
    explanation: "Adjusting layout inside `useLayoutEffect` prevents the user from seeing the unpositioned tooltip flash for one frame."
  },
  {
    id: "reactjs-hard-025",
    number: 25,
    refQuestionId: "reactjs-hard-039",
    topic: "Concurrent React & Hooks",
    question: "What is the primary intended audience and purpose of `useInsertionEffect`?",
    code: "",
    language: "javascript",
    options: [
      "Data fetching before initial mount",
      "CSS-in-JS libraries injecting `<style>` rules before `useLayoutEffect` reads DOM layout metrics",
      "Inserting portal DOM nodes into `document.body`",
      "Handling form validation errors"
    ],
    correctIndex: 1,
    explanation: "`useInsertionEffect` runs before DOM mutations/layout effects so dynamically injected `<style>` tags don't trigger layout recalculation."
  },
  {
    id: "reactjs-hard-026",
    number: 26,
    refQuestionId: "reactjs-hard-040",
    topic: "Concurrent React & Hooks",
    question: "Which hook solves concurrent tearing when subscribing to an external non-React store or browser API like `navigator.onLine`?",
    code: "",
    language: "javascript",
    options: [
      "`useReducer`",
      "`useTransition`",
      "`useSyncExternalStore`",
      "`useDeferredValue`"
    ],
    correctIndex: 2,
    explanation: "`useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)` guarantees tear-free reads and safe SSR hydration."
  },
  {
    id: "reactjs-hard-027",
    number: 27,
    refQuestionId: "reactjs-hard-041",
    topic: "Concurrent React & Hooks",
    question: "Why should `useId()` NEVER be used to generate `key` props in `.map()` lists?",
    code: "",
    language: "jsx",
    options: [
      "`useId()` returns a random UUID on every render",
      "`useId()` only works inside Client-only SPAs",
      "`useId()` throws if called more than once per file",
      "`useId()` generates IDs from tree position, not data identity—whereas list `key`s must come from stable item data IDs"
    ],
    correctIndex: 3,
    explanation: "`useId()` creates deterministic SSR-safe accessibility IDs (`htmlFor`, `aria-*`), not data-item keys."
  },
  {
    id: "reactjs-hard-028",
    number: 28,
    refQuestionId: "reactjs-hard-042",
    topic: "Concurrent React & Hooks",
    question: "What does React 19's `useActionState(fn, initialState)` return?",
    code: "",
    language: "javascript",
    options: [
      "`[state, formAction, isPending]`",
      "`[data, error, isLoading]`",
      "`[state, dispatch]`",
      "`[pending, startAction]`"
    ],
    correctIndex: 0,
    explanation: "`useActionState` returns `[state, formAction, isPending]` for managing async form/transition actions."
  },
  {
    id: "reactjs-hard-029",
    number: 29,
    refQuestionId: "reactjs-hard-043",
    topic: "Concurrent React & Hooks",
    question: "Why does `pending` from `useFormStatus()` stay `false` here?",
    code: `function SignupForm() {
  const { pending } = useFormStatus();
  return (
    <form action={submitAction}>
      <button disabled={pending}>Submit</button>
    </form>
  );
}`,
    language: "jsx",
    options: [
      "`useFormStatus` only works with `onSubmit`, not `action`",
      "`useFormStatus` only reports status for a **parent** `<form>`, not a `<form>` rendered inside the same component",
      "`pending` is named `isPending` in `useFormStatus`",
      "`useFormStatus` requires `useTransition`"
    ],
    correctIndex: 1,
    explanation: "Move `<SubmitButton />` into a child component rendered *inside* `<form>` so `useFormStatus()` finds the parent `<form>`."
  },
  {
    id: "reactjs-hard-030",
    number: 30,
    refQuestionId: "reactjs-hard-044",
    topic: "Concurrent React & Hooks",
    question: "How does React 19's `useOptimistic(sourceState, updateFn)` behave when the async action finishes (or fails)?",
    code: "",
    language: "javascript",
    options: [
      "It permanently overwrites `sourceState` even if the server fails",
      "It requires calling `rollbackOptimistic()` manually in `catch`",
      "It displays the optimistic state only while the async action/transition is pending, then automatically syncs back to `sourceState`",
      "It writes optimistic entries into `sessionStorage`"
    ],
    correctIndex: 2,
    explanation: "`useOptimistic` automatically switches back to `sourceState` once the pending transition/action finishes."
  },
  {
    id: "reactjs-hard-031",
    number: 31,
    refQuestionId: "reactjs-hard-045",
    topic: "Concurrent React & Hooks",
    question: "What happens if a component calls `const data = use(fetchDataPromise)` before `fetchDataPromise` resolves?",
    code: "",
    language: "javascript",
    options: [
      "`data` is `undefined` until a `useEffect` updates it",
      "`use()` blocks the entire browser main thread synchronously",
      "`use()` returns the raw Promise object",
      "The component suspends so the nearest `<Suspense>` boundary renders its fallback until the Promise settles"
    ],
    correctIndex: 3,
    explanation: "React 19's `use(promise)` suspends rendering cleanly to `<Suspense>` and propagates rejections to `<ErrorBoundary>`."
  },
  {
    id: "reactjs-hard-032",
    number: 32,
    refQuestionId: "reactjs-hard-050",
    topic: "RSC, SSR & Hydration",
    question: "What does `hydrateRoot(container, <App />)` do on the client in an SSR application?",
    code: "",
    language: "javascript",
    options: [
      "Reuses the server-rendered DOM nodes, verifies structure matches, attaches event listeners, and initializes interactive state",
      "Deletes all server HTML and re-renders the entire page from scratch",
      "Streams HTML from the client back to the server",
      "Disables `useEffect` on the client"
    ],
    correctIndex: 0,
    explanation: "`hydrateRoot` attaches React's event system and fiber tree to existing server-generated DOM nodes."
  },
  {
    id: "reactjs-hard-033",
    number: 33,
    refQuestionId: "reactjs-hard-051",
    topic: "RSC, SSR & Hydration",
    question: "Which expression directly in a component's JSX is almost guaranteed to cause a Hydration Mismatch?",
    code: "",
    language: "jsx",
    options: [
      "`<span>{user.displayName}</span>`",
      "`<span>{Math.random()}</span>`",
      "`<span>{items.length}</span>`",
      "`<label htmlFor={useId()}>Email</label>`"
    ],
    correctIndex: 1,
    explanation: "`Math.random()` returns a different value on the server vs the client's first hydration pass."
  },
  {
    id: "reactjs-hard-034",
    number: 34,
    refQuestionId: "reactjs-hard-052",
    topic: "RSC, SSR & Hydration",
    question: "How do you safely render a user's browser-local `new Date(ts).toLocaleTimeString()` without an SSR hydration mismatch?",
    code: "",
    language: "jsx",
    options: [
      "Wrap the whole `<App />` in `suppressHydrationWarning`",
      "Compute `new Date().toLocaleTimeString()` directly in JSX",
      "Render a matching placeholder initially (`null` or ISO/UTC) and populate the local-formatted string inside `useEffect`",
      "Use `useLayoutEffect` on the server"
    ],
    correctIndex: 2,
    explanation: "Deferring browser-specific formatting to `useEffect` ensures server HTML and initial client render match."
  },
  {
    id: "reactjs-hard-035",
    number: 35,
    refQuestionId: "reactjs-hard-054",
    topic: "RSC, SSR & Hydration",
    question: "In React 18+ Streaming SSR with Selective Hydration, what happens if a user clicks a `<Suspense>`-wrapped sidebar before its JS chunk finishes hydrating other panels?",
    code: "",
    language: "javascript",
    options: [
      "The click is lost completely",
      "The browser blocks until every component on the entire page hydrates",
      "React falls back to CSR and reloads the page",
      "React prioritizes hydrating the clicked `<Suspense>` boundary first so the interaction can be handled promptly"
    ],
    correctIndex: 3,
    explanation: "Selective Hydration lets React prioritize hydrating whichever `<Suspense>` boundary receives user interaction."
  },
  {
    id: "reactjs-hard-036",
    number: 36,
    refQuestionId: "reactjs-hard-055",
    topic: "RSC, SSR & Hydration",
    question: "What is the fundamental difference between React Server Components (RSC) and Traditional SSR?",
    code: "",
    language: "javascript",
    options: [
      "Traditional SSR still ships component JS to the client for hydration; RSCs execute only on the server and ship zero component JS to the browser",
      "RSCs cannot access databases, whereas Traditional SSR can",
      "Traditional SSR doesn't render HTML on the server",
      "RSCs use `useState` and `useEffect` on the server"
    ],
    correctIndex: 0,
    explanation: "RSCs never ship their own component JS or server-only dependencies to the browser bundle."
  },
  {
    id: "reactjs-hard-037",
    number: 37,
    refQuestionId: "reactjs-hard-056",
    topic: "RSC, SSR & Hydration",
    question: "True or False: A component in a file marked `\"use client\"` skips Server-Side Rendering and only renders in the browser.",
    code: "",
    language: "javascript",
    options: [
      "True—`\"use client\"` disables SSR completely",
      "False—`\"use client\"` marks the client JS bundle boundary, and Client Components still SSR initial HTML on the server",
      "True, unless `useEffect` is omitted",
      "False—`\"use client\"` means the component runs only on the server"
    ],
    correctIndex: 1,
    explanation: "`\"use client\"` defines the bundle/network boundary; Client Components still pre-render HTML during SSR and hydrate on the client."
  },
  {
    id: "reactjs-hard-038",
    number: 38,
    refQuestionId: "reactjs-hard-057",
    topic: "RSC, SSR & Hydration",
    question: "How can an interactive Client Component (`Modal.jsx` with `\"use client\"`) wrap and display a Server Component (`UserBio.jsx`)?",
    code: "",
    language: "jsx",
    options: [
      "By writing `import UserBio from './UserBio'` directly inside `Modal.jsx`",
      "By rendering `UserBio` inside `Modal`'s `useEffect`",
      "By rendering `<Modal><UserBio /></Modal>` inside a parent Server Component so `UserBio` is passed as `children`",
      "Server Components can never appear inside Client Components"
    ],
    correctIndex: 2,
    explanation: "Passing Server Components as `children` (or prop slots) from a Server parent avoids bundling server code into `\"use client\"`."
  },
  {
    id: "reactjs-hard-039",
    number: 39,
    refQuestionId: "reactjs-hard-058",
    topic: "RSC, SSR & Hydration",
    question: "Which prop CANNOT be passed directly from a Server Component to a `\"use client\"` Client Component?",
    code: "",
    language: "javascript",
    options: [
      "A plain object `{ id: 1, tags: ['react'] }`",
      "A JSX element `<ServerBadge />`",
      "A `\"use server\"` Server Function reference",
      "A plain inline JS callback `(x) => x * 2` or class instance"
    ],
    correctIndex: 3,
    explanation: "Props crossing the RSC boundary must be serializable; non-Server-Action functions and class instances cannot be serialized."
  },
  {
    id: "reactjs-hard-040",
    number: 40,
    refQuestionId: "reactjs-hard-059",
    topic: "RSC, SSR & Hydration",
    question: "What does the `\"use server\"` directive mark?",
    code: "",
    language: "javascript",
    options: [
      "Async Server Functions (Server Actions) that run on the server and can be invoked via RPC from Client Components",
      "Every React Server Component file (required at the top of all RSCs)",
      "Client-only hooks that access `localStorage`",
      "CSS files compiled on the server"
    ],
    correctIndex: 0,
    explanation: "`\"use server\"` marks server-side RPC functions (Server Actions), NOT Server Components themselves."
  },
  {
    id: "reactjs-hard-041",
    number: 41,
    refQuestionId: "reactjs-hard-060",
    topic: "RSC, SSR & Hydration",
    question: "What is the scope of `React.cache(fetchUser)` memoization in Server Components?",
    code: "",
    language: "javascript",
    options: [
      "Permanent across all users until the Node server restarts",
      "Scoped to a single server render request, deduplicating calls within that request without leaking across users",
      "Shared in browser `localStorage`",
      "Cached for 60 seconds globally"
    ],
    correctIndex: 1,
    explanation: "`React.cache` creates a per-request memoization cache so multiple components in one render share one fetch cleanly."
  },
  {
    id: "reactjs-hard-042",
    number: 42,
    refQuestionId: "reactjs-hard-061",
    topic: "RSC, SSR & Hydration",
    question: "Why is `let currentSessionUser = null;` at module top level a critical security/correctness bug in a Node.js SSR server?",
    code: "",
    language: "javascript",
    options: [
      "Node.js throws an error on module-level `let`",
      "Module variables reset before `useEffect` runs",
      "Concurrent requests share the same Node module scope, risking User A's data leaking into User B's SSR HTML",
      "`let` blocks `renderToPipeableStream`"
    ],
    correctIndex: 2,
    explanation: "Module singletons persist across requests on a shared Node server—always scope request state per request."
  },
  {
    id: "reactjs-hard-043",
    number: 43,
    refQuestionId: "reactjs-hard-063",
    topic: "RSC, SSR & Hydration",
    question: "Which feature IS allowed inside an async React Server Component?",
    code: "",
    language: "javascript",
    options: [
      "`useState`",
      "`useEffect`",
      "`useContext`",
      "`await db.posts.findMany()` directly inside the component body"
    ],
    correctIndex: 3,
    explanation: "Server Components can be `async` and `await` data directly, but cannot use interactive client hooks."
  },
  {
    id: "reactjs-hard-044",
    number: 44,
    refQuestionId: "reactjs-hard-064",
    topic: "RSC, SSR & Hydration",
    question: "How does importing `'server-only'` in `lib/secrets.js` protect your React Server Component app?",
    code: "",
    language: "javascript",
    options: [
      "It triggers a build-time error if any `\"use client\"` module accidentally imports `lib/secrets.js`",
      "It encrypts props sent to Client Components automatically",
      "It strips all functions from the file at runtime",
      "It converts Client Components into Server Components"
    ],
    correctIndex: 0,
    explanation: "`import 'server-only'` enforces a hard build-time guard preventing server-only code from entering client bundles."
  },
  {
    id: "reactjs-hard-045",
    number: 45,
    refQuestionId: "reactjs-hard-065",
    topic: "RSC, SSR & Hydration",
    question: "How does React 19 handle rendering `<title>Dashboard</title>` and `<meta name=\"description\" ... />` inside a component?",
    code: "",
    language: "jsx",
    options: [
      "They remain inside `<div>` in `<body>`",
      "React automatically hoists them into `<head>` during both SSR and client rendering",
      "React throws an invalid nesting error unless you use `react-helmet`",
      "They are stripped in production"
    ],
    correctIndex: 1,
    explanation: "React 19 natively hoists `<title>`, `<meta>`, and `<link>` metadata elements rendered in components into `<head>`."
  },
  {
    id: "reactjs-hard-046",
    number: 46,
    refQuestionId: "reactjs-hard-068",
    topic: "RSC, SSR & Hydration",
    question: "What happens if you call `useSyncExternalStore(subscribe, getSnapshot)` without the 3rd `getServerSnapshot` argument during SSR?",
    code: "",
    language: "javascript",
    options: [
      "React falls back to `getSnapshot` on the server silently",
      "React skips rendering the entire component on the server",
      "React throws an error because `getServerSnapshot` is required for server rendering and hydration",
      "`subscribe` runs on the server instead"
    ],
    correctIndex: 2,
    explanation: "`useSyncExternalStore` requires `getServerSnapshot` when rendered on the server or hydrated."
  },
  {
    id: "reactjs-hard-047",
    number: 47,
    refQuestionId: "reactjs-hard-071",
    topic: "Advanced Patterns & Architecture",
    question: "How do Compound Components (`<Tabs>`, `<Tabs.List>`, `<Tabs.Panel>`) share state cleanly even when wrapped in extra layout `<div>`s?",
    code: "",
    language: "jsx",
    options: [
      "By scanning `props.children` recursively with `React.Children.map`",
      "By storing active tab state in `window.tabsState`",
      "By requiring users to pass `activeTab` and `setActiveTab` to every subcomponent",
      "By sharing state through an internal React Context provided by `<Tabs>`"
    ],
    correctIndex: 3,
    explanation: "Internal Context lets compound subcomponents live at arbitrary nesting depths without `cloneElement` fragility."
  },
  {
    id: "reactjs-hard-048",
    number: 48,
    refQuestionId: "reactjs-hard-072",
    topic: "Advanced Patterns & Architecture",
    question: "Why is `React.cloneElement` discouraged in modern React architectures?",
    code: "",
    language: "javascript",
    options: [
      "It breaks if the child is wrapped in another component/Fragment, obscures prop provenance, and doesn't work across RSC boundaries",
      "It was deleted completely in React 18",
      "It causes infinite loops in `useEffect`",
      "It prevents CSS classes from applying"
    ],
    correctIndex: 0,
    explanation: "Context and render props provide explicit, wrapper-safe composition without `cloneElement`'s fragility."
  },
  {
    id: "reactjs-hard-049",
    number: 49,
    refQuestionId: "reactjs-hard-074",
    topic: "Advanced Patterns & Architecture",
    question: "In a UI library component supporting both `value` (controlled) and `defaultValue` (uncontrolled), how does it detect controlled mode?",
    code: "",
    language: "javascript",
    options: [
      "By checking `typeof onChange === 'function'`",
      "By checking `const isControlled = value !== undefined`",
      "By checking `defaultValue === null`",
      "By calling `useRef(value)`"
    ],
    correctIndex: 1,
    explanation: "Checking `controlledValue !== undefined` lets the component read external `value` when controlled and internal state when uncontrolled."
  },
  {
    id: "reactjs-hard-050",
    number: 50,
    refQuestionId: "reactjs-hard-075",
    topic: "Advanced Patterns & Architecture",
    question: "What problem does the State Reducer pattern solve in reusable headless hooks?",
    code: "",
    language: "javascript",
    options: [
      "It compiles reducers into WebAssembly",
      "It prevents `useReducer` from re-rendering",
      "It lets consumers intercept and customize internal state transitions without adding dozens of configuration props",
      "It automatically syncs state to Redux DevTools"
    ],
    correctIndex: 2,
    explanation: "Passing an optional `stateReducer(state, action)` gives consumers inversion-of-control over state transitions."
  },
  {
    id: "reactjs-hard-051",
    number: 51,
    refQuestionId: "reactjs-hard-076",
    topic: "Advanced Patterns & Architecture",
    question: "What must a Prop Getter like `getButtonProps({ onClick: userOnClick })` do with `onClick`?",
    code: "",
    language: "javascript",
    options: [
      "Ignore `userOnClick` completely",
      "Replace internal `toggle()` with `userOnClick`",
      "Pass `userOnClick` as `aria-click`",
      "Compose both handlers so both `userOnClick(e)` and the library's internal handler execute"
    ],
    correctIndex: 3,
    explanation: "Prop getters merge accessibility props and compose user event handlers alongside internal handlers."
  },
  {
    id: "reactjs-hard-052",
    number: 52,
    refQuestionId: "reactjs-hard-081",
    topic: "Advanced Patterns & Architecture",
    question: "Two separate `createRoot` React widgets on one micro-frontend page need shared auth/cart state. Why can't React Context connect them directly?",
    code: "",
    language: "javascript",
    options: [
      "React Context only propagates within a single React tree; separate `createRoot` trees must bridge via an external store + `useSyncExternalStore`",
      "Context doesn't support objects",
      "`createRoot` freezes all Providers",
      "Micro-frontends cannot call `useContext`"
    ],
    correctIndex: 0,
    explanation: "Context stops at root boundaries; share state across separate React roots using an external store subscribed with `useSyncExternalStore`."
  },
  {
    id: "reactjs-hard-053",
    number: 53,
    refQuestionId: "reactjs-hard-084",
    topic: "Advanced Patterns & Architecture",
    question: "How does the 'Roving TabIndex' pattern work in an accessible `<TabList>`?",
    code: "",
    language: "jsx",
    options: [
      "Every tab has `tabIndex={0}` so users press `Tab` through all tabs",
      "Only the active/focused tab has `tabIndex={0}`, others have `tabIndex={-1}`, and arrow keys move focus between tabs",
      "All tabs have `tabIndex={-1}` including the active one",
      "Tab order is randomized on arrow press"
    ],
    correctIndex: 1,
    explanation: "Roving `tabIndex` keeps a composite widget as a single `Tab` stop while supporting arrow-key navigation inside."
  },
  {
    id: "reactjs-hard-054",
    number: 54,
    refQuestionId: "reactjs-hard-085",
    topic: "Performance, Security & Testing",
    question: "In `<Profiler onRender={(id, phase, actualDuration, baseDuration) => ...}>`, what does a much smaller `actualDuration` than `baseDuration` indicate?",
    code: "",
    language: "javascript",
    options: [
      "A memory leak in `useEffect`",
      "A hydration mismatch occurred",
      "Memoization (`React.memo` / `useMemo` / bailouts) successfully skipped significant subtree work during that render",
      "The browser throttled `requestAnimationFrame`"
    ],
    correctIndex: 2,
    explanation: "`baseDuration` estimates un-memoized worst-case cost; `actualDuration` reflects real time spent including memoization hits."
  },
  {
    id: "reactjs-hard-055",
    number: 55,
    refQuestionId: "reactjs-hard-086",
    topic: "Performance, Security & Testing",
    question: "Why is list virtualization (`@tanstack/react-virtual` / `react-window`) necessary for 20,000 rows even when every row is wrapped in `React.memo`?",
    code: "",
    language: "javascript",
    options: [
      "`React.memo` stops working above 1,000 children",
      "JavaScript arrays max out at 10,000 elements in JSX",
      "Context cannot reach more than 5,000 elements",
      "20,000 real DOM nodes still consume huge memory and slow browser layout/paint; virtualization mounts only ~20 visible rows"
    ],
    correctIndex: 3,
    explanation: "Virtualization keeps the live DOM count O(viewport height) rather than O(total items)."
  },
  {
    id: "reactjs-hard-056",
    number: 56,
    refQuestionId: "reactjs-hard-087",
    topic: "Performance, Security & Testing",
    question: "If a single `AppContext` holds `{ user, theme, metrics }` and `metrics` updates every second, how can a component reading only `user.name` avoid re-rendering every second?",
    code: "",
    language: "jsx",
    options: [
      "Split `metrics` into its own Context (or move to `useSyncExternalStore` with selectors / wrap an inner `React.memo` child receiving `name={user.name}`)",
      "Destructure `{ user }` inside `useContext(AppContext)`",
      "Wrap the component reading `useContext` directly in `React.memo`",
      "Pass `useCallback` to `useContext`"
    ],
    correctIndex: 0,
    explanation: "Destructuring doesn't stop `useContext` re-renders, and `React.memo` on the *caller* doesn't stop context updates—split contexts or pass the slice down to a `React.memo` child."
  },
  {
    id: "reactjs-hard-057",
    number: 57,
    refQuestionId: "reactjs-hard-089",
    topic: "Performance, Security & Testing",
    question: "What causes 'layout thrashing' inside a `useLayoutEffect` loop?",
    code: `items.forEach(el => {
  el.style.width = "100px";      // write
  const h = el.offsetHeight;     // read -> forces synchronous reflow!
});`,
    language: "javascript",
    options: [
      "Reading `offsetHeight` is asynchronous",
      "Alternating DOM style writes and geometric reads inside a loop forces synchronous layout recalculation on every iteration",
      "Setting `style.width` inside `useLayoutEffect` triggers `useEffect`",
      "`forEach` runs on every animation frame"
    ],
    correctIndex: 1,
    explanation: "Batch all DOM geometry reads first, then perform all DOM writes together."
  },
  {
    id: "reactjs-hard-058",
    number: 58,
    refQuestionId: "reactjs-hard-090",
    topic: "Performance, Security & Testing",
    question: "How can a huge barrel file (`src/components/index.js` exporting 100 modules) degrade a React app?",
    code: "",
    language: "javascript",
    options: [
      "It breaks JSX compilation",
      "It prevents `React.memo` from comparing props",
      "Importing 1 component can force bundlers/test runners to load and parse all 100 modules, slowing dev/tests and hurting tree-shaking",
      "It disables React Fast Refresh completely"
    ],
    correctIndex: 2,
    explanation: "Large barrel files slow module resolution, Vitest/Jest runs, and can pull unintended side effects into bundles."
  },
  {
    id: "reactjs-hard-059",
    number: 59,
    refQuestionId: "reactjs-hard-091",
    topic: "Performance, Security & Testing",
    question: "A single component runs a synchronous 500ms `parseHugeCsv(raw)` calculation on render. Will wrapping its state update in `useTransition` keep typing smooth?",
    code: "",
    language: "javascript",
    options: [
      "Yes, `useTransition` interrupts mid-loop inside `parseHugeCsv`",
      "Yes, `useTransition` runs `parseHugeCsv` in a background thread",
      "Yes, if combined with `useDeferredValue`",
      "No—React only yields between components, so a single 500ms synchronous function still blocks the main thread; move it to a Web Worker"
    ],
    correctIndex: 3,
    explanation: "Time-slicing yields between Fiber units of work, not inside one long synchronous JS computation."
  },
  {
    id: "reactjs-hard-060",
    number: 60,
    refQuestionId: "reactjs-hard-092",
    topic: "Performance, Security & Testing",
    question: "Which practice violates the Rules of React and can break React Compiler automatic memoization?",
    code: "",
    language: "javascript",
    options: [
      "Mutating a prop or newly created state object after it has been passed to JSX or hooks",
      "Using `useMemo` inside a custom hook",
      "Returning `null` conditionally",
      "Passing a callback prop to a child component"
    ],
    correctIndex: 0,
    explanation: "React Compiler relies on props/state immutability, render purity, and hook rules to optimize safely."
  },
  {
    id: "reactjs-hard-061",
    number: 61,
    refQuestionId: "reactjs-hard-093",
    topic: "Performance, Security & Testing",
    question: "Why is `<a href={userProvidedUrl}>Website</a>` a potential XSS vulnerability if `userProvidedUrl` isn't validated?",
    code: "",
    language: "jsx",
    options: [
      "React does not escape `<a>` tag children",
      "JSX text escaping does not block `javascript:...` URLs in `href`, which can execute JS when clicked",
      "`href` executes automatically on page load",
      "Browsers evaluate `href` as raw HTML"
    ],
    correctIndex: 1,
    explanation: "Always validate user URLs against an allowlist like `https:` / `http:` before placing them in `href` or `src`."
  },
  {
    id: "reactjs-hard-062",
    number: 62,
    refQuestionId: "reactjs-hard-094",
    topic: "Performance, Security & Testing",
    question: "What XSS vector opens if you write `<div {...untrustedServerJson} />`?",
    code: "",
    language: "jsx",
    options: [
      "The JSON automatically turns into a React Server Component",
      "`...` mutates `Object.prototype` in the browser",
      "The JSON could contain `{ \"dangerouslySetInnerHTML\": { \"__html\": \"<img src=x onerror=...>\" } }`",
      "JSX refuses to render objects with string keys"
    ],
    correctIndex: 2,
    explanation: "Spreading unvalidated JSON objects onto JSX elements allows injecting `dangerouslySetInnerHTML` or arbitrary event props."
  },
  {
    id: "reactjs-hard-063",
    number: 63,
    refQuestionId: "reactjs-hard-096",
    topic: "Performance, Security & Testing",
    question: "What causes React Testing Library's `Warning: An update to Component inside a test was not wrapped in act(...)`?",
    code: "",
    language: "javascript",
    options: [
      "Using `getByRole` instead of `getByTestId`",
      "Testing a component that uses `React.memo`",
      "Calling `render()` without `<StrictMode>`",
      "An async state update (e.g., resolved `fetch` in `useEffect`) fired after the test finished or outside an `act()`-wrapped assertion like `findBy*`/`waitFor`"
    ],
    correctIndex: 3,
    explanation: "Use `await screen.findBy*` or `waitFor` so async `useEffect` state updates settle inside `act()` before the test exits."
  },
  {
    id: "reactjs-hard-064",
    number: 64,
    refQuestionId: "reactjs-hard-097",
    topic: "Performance, Security & Testing",
    question: "What triggers React's immediate `'Too many re-renders'` error vs an asynchronous `useEffect` infinite loop?",
    code: "",
    language: "javascript",
    options: [
      "Calling `setState` unconditionally synchronously *during render* triggers 'Too many re-renders'; updating a dependency inside `useEffect` creates a post-commit loop",
      "Both produce the exact same `'Too many re-renders'` throw synchronously",
      "`useEffect` loops throw `'Too many re-renders'` before mount",
      "Only `useReducer` can trigger `'Too many re-renders'`"
    ],
    correctIndex: 0,
    explanation: "Synchronous render-time `setState` hits React's nested-render limit immediately, whereas `useEffect` loops repeat post-commit."
  },
  {
    id: "reactjs-hard-065",
    number: 65,
    refQuestionId: "reactjs-hard-009",
    topic: "React Fiber & Internals",
    question: "Which condition lets Fiber's `beginWork` bail out of re-rendering a component automatically without `React.memo`?",
    code: "",
    language: "javascript",
    options: [
      "`props` only contain primitive strings",
      "`oldProps === newProps` (exact same object reference), no pending local `lanes`, and no consumed Context changes",
      "The component has zero hooks",
      "The parent uses `useCallback`"
    ],
    correctIndex: 1,
    explanation: "When `oldProps === newProps` (such as passing unchanged `props.children`), Fiber takes the fast bailout path."
  },
  {
    id: "reactjs-hard-066",
    number: 66,
    refQuestionId: "reactjs-hard-011",
    topic: "React Fiber & Internals",
    question: "Why did React 17 change event delegation from `document` to the `createRoot` container?",
    code: "",
    language: "javascript",
    options: [
      "`document.addEventListener` was deprecated in browsers",
      "To disable event bubbling in portals",
      "To isolate multiple React roots/versions on the same page so `e.stopPropagation()` works predictably between them",
      "To run event handlers before render"
    ],
    correctIndex: 2,
    explanation: "Root-container delegation prevents `stopPropagation` and event-listener clashes across nested/multiple React roots."
  },
  {
    id: "reactjs-hard-067",
    number: 67,
    refQuestionId: "reactjs-hard-013",
    topic: "React Fiber & Internals",
    question: "Why can calling `analytics.track('viewed')` directly in a component's render body fire duplicate or phantom events in Concurrent React?",
    code: "",
    language: "javascript",
    options: [
      "`analytics.track` blocks `MessageChannel`",
      "React calls every function component twice in production",
      "Render runs inside a Web Worker without network access",
      "Concurrent React can pause, abort, and restart a render multiple times before (or without ever) committing it"
    ],
    correctIndex: 3,
    explanation: "An interrupted render may execute and get thrown away without committing—put tracking side effects in `useEffect` or handlers."
  },
  {
    id: "reactjs-hard-068",
    number: 68,
    refQuestionId: "reactjs-hard-015",
    topic: "React Fiber & Internals",
    question: "In Fiber traversal, what happens during `completeWork` as the cursor walks back up via `.return`?",
    code: "",
    language: "javascript",
    options: [
      "Host DOM nodes/props are prepared off-screen and `subtreeFlags` / `childLanes` bubble upward to ancestors",
      "Component functions are invoked for the first time",
      "Browser paint executes on each node",
      "`useEffect` callbacks execute synchronously"
    ],
    correctIndex: 0,
    explanation: "`beginWork` descends calling components; `completeWork` ascends preparing host DOM nodes and bubbling `subtreeFlags`."
  },
  {
    id: "reactjs-hard-069",
    number: 69,
    refQuestionId: "reactjs-hard-016",
    topic: "React Fiber & Internals",
    question: "How did React 18's `subtreeFlags` bitmask improve the Commit phase over React 17's `nextEffect` linked list?",
    code: "",
    language: "javascript",
    options: [
      "It eliminated the Commit phase entirely",
      "Commit can skip entire unaffected subtrees in O(1) via bitmask checks without maintaining a separate effect list",
      "It moved DOM writes into the Render phase",
      "It automatically parallelizes DOM mutations"
    ],
    correctIndex: 1,
    explanation: "`subtreeFlags` tells Commit immediately whether any descendant needs mutation/layout work."
  },
  {
    id: "reactjs-hard-070",
    number: 70,
    refQuestionId: "reactjs-hard-017",
    topic: "React Fiber & Internals",
    question: "Where does a function component's state actually live between renders if the JS function runs fresh every time?",
    code: "",
    language: "javascript",
    options: [
      "On `Function.prototype`",
      "Inside `window.__REACT_STATE__`",
      "On the component's persistent Fiber node (`fiber.memoizedState`) inside React's reconciler",
      "Inside the DOM element's `dataset`"
    ],
    correctIndex: 2,
    explanation: "React keeps the Fiber node alive across renders and attaches hook state to `fiber.memoizedState`."
  },
  {
    id: "reactjs-hard-071",
    number: 71,
    refQuestionId: "reactjs-hard-025",
    topic: "Reconciliation & Diffing",
    question: "At the Fiber diffing level, why does defining `function Inner() {}` inside `Outer` force a full remount on every `Outer` render?",
    code: "",
    language: "jsx",
    options: [
      "Fiber forbids nested closures in JSX",
      "Inner components get assigned random `key`s",
      "Fiber puts inner functions on `IdleLane`",
      "`oldFiber.type !== newElement.type` because each render allocates a brand-new `Inner` function reference"
    ],
    correctIndex: 3,
    explanation: "A new function reference fails `oldFiber.type === newElement.type`, triggering unmount + remount."
  },
  {
    id: "reactjs-hard-072",
    number: 72,
    refQuestionId: "reactjs-hard-026",
    topic: "Reconciliation & Diffing",
    question: "When `style` changes from `{ color: 'red', fontSize: 14 }` to `{ color: 'blue' }`, what does React do to `fontSize` on the DOM node?",
    code: "",
    language: "javascript",
    options: [
      "React sets `domNode.style.fontSize = \"\"` because `fontSize` was removed from the new `style` object",
      "React leaves `fontSize: 14px` intact forever",
      "React destroys and recreates the DOM node",
      "React throws a missing style property error"
    ],
    correctIndex: 0,
    explanation: "React diffs old vs new `style` keys and clears properties omitted from the new `style` object."
  },
  {
    id: "reactjs-hard-073",
    number: 73,
    refQuestionId: "reactjs-hard-031",
    topic: "Concurrent React & Hooks",
    question: "How does `isPending` from `useTransition` behave while switching to a heavy or Suspense-wrapped tab?",
    code: "",
    language: "jsx",
    options: [
      "It immediately replaces the current tab with `<Suspense>` fallback",
      "It stays `true` while keeping the current tab visible and interactive until the new tab finishes rendering",
      "It blocks all clicks on the page until complete",
      "It only becomes `true` after the transition commits"
    ],
    correctIndex: 1,
    explanation: "`useTransition` keeps existing UI visible (showing `isPending` feedback) rather than flashing a jarring Suspense fallback."
  },
  {
    id: "reactjs-hard-074",
    number: 74,
    refQuestionId: "reactjs-hard-038",
    topic: "Concurrent React & Hooks",
    question: "Why does React log a warning when a component using `useLayoutEffect` is Server-Side Rendered?",
    code: "",
    language: "javascript",
    options: [
      "`useLayoutEffect` crashes Node.js processes",
      "`useLayoutEffect` leaks across SSR requests",
      "`useLayoutEffect` cannot run on the server (no DOM/layout), so initial server HTML can diverge from client layout effects",
      "`useLayoutEffect` disables `hydrateRoot`"
    ],
    correctIndex: 2,
    explanation: "Move non-critical DOM reads to `useEffect` or defer layout-dependent UI until after client hydration."
  },
  {
    id: "reactjs-hard-075",
    number: 75,
    refQuestionId: "reactjs-hard-046",
    topic: "Concurrent React & Hooks",
    question: "What future React capability is `<StrictMode>`'s double mount -> cleanup -> remount of `useEffect` preparing components for?",
    code: "",
    language: "javascript",
    options: [
      "Replacing `useState` with `localStorage`",
      "Running React inside WebAssembly",
      "Disabling `ErrorBoundary` in production",
      "Reusable state / Offscreen (`<Activity>`) where React preserves component state while unmounting/remounting effects (e.g., cached tabs)"
    ],
    correctIndex: 3,
    explanation: "Reusable state requires effects to cleanly tear down and re-setup multiple times for a single component state lifetime."
  },
  {
    id: "reactjs-hard-076",
    number: 76,
    refQuestionId: "reactjs-hard-047",
    topic: "Concurrent React & Hooks",
    question: "When should you import standalone `startTransition` from `'react'` instead of calling `useTransition()`?",
    code: "",
    language: "javascript",
    options: [
      "When triggering a transition outside a React component/hook (e.g., in a router or store callback) and you don't need `isPending`",
      "Whenever you need `isPending` spinner state",
      "Whenever wrapping `async` functions in React 19",
      "When running inside a Server Component"
    ],
    correctIndex: 0,
    explanation: "Standalone `startTransition` works outside component scope where hooks can't be called, though it provides no `isPending` flag."
  },
  {
    id: "reactjs-hard-077",
    number: 77,
    refQuestionId: "reactjs-hard-053",
    topic: "RSC, SSR & Hydration",
    question: "What is the scope and intended use of `suppressHydrationWarning={true}`?",
    code: "",
    language: "jsx",
    options: [
      "Silencing all hydration errors across an entire subtree",
      "Silencing unavoidable 1-level-deep text mismatches (like a live timestamp) on that specific element only",
      "Skipping client hydration for a component completely",
      "Fixing invalid `<table>` HTML nesting"
    ],
    correctIndex: 1,
    explanation: "`suppressHydrationWarning` applies only one level deep on text content of that single element."
  },
  {
    id: "reactjs-hard-078",
    number: 78,
    refQuestionId: "reactjs-hard-062",
    topic: "RSC, SSR & Hydration",
    question: "In an RSC architecture, why might a Server Component pass an *un-awaited* `commentsPromise` into `<Suspense><Comments commentsPromise={commentsPromise} /></Suspense>` instead of `await`ing it at the page top?",
    code: "",
    language: "jsx",
    options: [
      "Server Components cannot `await` promises",
      "Client Components cannot receive resolved arrays",
      "So the fast page shell streams immediately without blocking on slow comments, while `Comments` unwraps `use(commentsPromise)` as it streams",
      "Because `use()` only works with rejected promises"
    ],
    correctIndex: 2,
    explanation: "Starting the fetch on the server without blocking the shell lets fast content paint immediately while slow `<Suspense>` data streams in."
  },
  {
    id: "reactjs-hard-079",
    number: 79,
    refQuestionId: "reactjs-hard-066",
    topic: "RSC, SSR & Hydration",
    question: "In `renderToPipeableStream`, when should you pipe the response in `onAllReady` instead of `onShellReady`?",
    code: "",
    language: "javascript",
    options: [
      "Always for human users to maximize streaming speed",
      "Only when `Suspense` is not used",
      "Whenever Client Components contain `useState`",
      "For SEO crawlers or static HTML generation that need the complete resolved HTML rather than streaming `<Suspense>` placeholders"
    ],
    correctIndex: 3,
    explanation: "Use `onShellReady` for progressive streaming to human browsers and `onAllReady` for bots/static generation."
  },
  {
    id: "reactjs-hard-080",
    number: 80,
    refQuestionId: "reactjs-hard-069",
    topic: "RSC, SSR & Hydration",
    question: "What does a Server Component emit into the RSC payload when it renders a `\"use client\"` component?",
    code: "",
    language: "javascript",
    options: [
      "A Client Reference marker (module ID + serialized props) instructing the browser which client chunk to load and hydrate",
      "The raw source code of `useState`",
      "Only plain HTML with zero interactivity",
      "A compiled WebAssembly binary"
    ],
    correctIndex: 0,
    explanation: "RSC payloads embed Client Reference placeholders for `\"use client\"` boundaries alongside serialized props."
  },
  {
    id: "reactjs-hard-081",
    number: 81,
    refQuestionId: "reactjs-hard-070",
    topic: "RSC, SSR & Hydration",
    question: "How do React Server Components reduce client-server data waterfalls compared to CSR?",
    code: "",
    language: "javascript",
    options: [
      "By caching every component in IndexedDB",
      "By fetching data directly next to the database on the server and streaming the resolved tree in one client round-trip",
      "By running `useEffect` on the server",
      "By disabling `Suspense`"
    ],
    correctIndex: 1,
    explanation: "RSCs execute data queries close to data sources on the server before streaming UI, avoiding sequential browser round-trips."
  },
  {
    id: "reactjs-hard-082",
    number: 82,
    refQuestionId: "reactjs-hard-073",
    topic: "Advanced Patterns & Architecture",
    question: "Which use case still strongly justifies the Render Props pattern in modern React?",
    code: "",
    language: "jsx",
    options: [
      "Replacing `useState` in a simple counter",
      "Fetching a single user profile",
      "Inversion-of-control UI rendering in list virtualization or custom item templates (`renderRow={(item, style) => ...}`)",
      "Creating an Error Boundary"
    ],
    correctIndex: 2,
    explanation: "Render props excel when a reusable container/virtualizer controls layout metrics and delegates per-item JSX to callers."
  },
  {
    id: "reactjs-hard-083",
    number: 83,
    refQuestionId: "reactjs-hard-077",
    topic: "Advanced Patterns & Architecture",
    question: "In a Polymorphic `<Text as=\"a\" href=\"/docs\">` component, what ensures JSX renders an `<a>` tag instead of a literal `<as>` tag?",
    code: `function Text({ as: Component = "p", children, ...rest }) {
  return <Component {...rest}>{children}</Component>;
}`,
    language: "jsx",
    options: [
      "Passing `as` directly as `<as>`",
      "Wrapping `as` in `useMemo`",
      "Calling `React.createElement('as')`",
      "Aliasing `as` to a PascalCase variable (`as: Component`) before rendering `<Component />`"
    ],
    correctIndex: 3,
    explanation: "JSX requires PascalCase identifiers for dynamic element/component types."
  },
  {
    id: "reactjs-hard-084",
    number: 84,
    refQuestionId: "reactjs-hard-078",
    topic: "Advanced Patterns & Architecture",
    question: "When maintaining a legacy Higher-Order Component `withTracking(WrappedComponent)`, why should you set `WithTracking.displayName`?",
    code: "",
    language: "javascript",
    options: [
      "So React DevTools and stack traces show `WithTracking(Profile)` instead of an anonymous wrapper name",
      "Because React throws a syntax error without `displayName`",
      "To forward `ref` automatically",
      "To enable `React.memo`"
    ],
    correctIndex: 0,
    explanation: "Setting `displayName` makes debugging wrapped components in React DevTools and error stacks clear."
  },
  {
    id: "reactjs-hard-085",
    number: 85,
    refQuestionId: "reactjs-hard-080",
    topic: "Advanced Patterns & Architecture",
    question: "In a Radix-style `<Trigger asChild><Button onClick={track} /></Trigger>` Slot component, how must props be combined?",
    code: "",
    language: "jsx",
    options: [
      "The child's `onClick` should overwrite the trigger's `onClick`",
      "Both handlers should be chained, `className`s concatenated, `style`s merged, and `ref`s merged",
      "The trigger should wrap `<Button>` in a second `<button>`",
      "Only `aria-*` attributes are copied"
    ],
    correctIndex: 1,
    explanation: "A proper `Slot` merges event handlers (calling both), styles, classes, and refs cleanly."
  },
  {
    id: "reactjs-hard-086",
    number: 86,
    refQuestionId: "reactjs-hard-088",
    topic: "Performance, Security & Testing",
    question: "Which scenario creates a memory leak in a React SPA after a component unmounts?",
    code: "",
    language: "javascript",
    options: [
      "Returning JSX from a `React.memo` component",
      "Using `useId()` inside a modal",
      "Attaching a `window.addEventListener('scroll', handler)` in `useEffect` without removing it in cleanup",
      "Passing a callback prop to a child"
    ],
    correctIndex: 2,
    explanation: "Uncleaned global listeners retain closures (and any referenced state/DOM nodes) indefinitely after unmount."
  },
  {
    id: "reactjs-hard-087",
    number: 87,
    refQuestionId: "reactjs-hard-095",
    topic: "Performance, Security & Testing",
    question: "If you must render user-authored rich HTML via `dangerouslySetInnerHTML`, what step is mandatory first?",
    code: "",
    language: "javascript",
    options: [
      "Wrap the string in `encodeURIComponent()`",
      "Pass it through `JSON.stringify()`",
      "Render it inside `React.Fragment`",
      "Sanitize the HTML with a trusted sanitizer like `DOMPurify.sanitize(html)`"
    ],
    correctIndex: 3,
    explanation: "Sanitize untrusted HTML with `DOMPurify` (or render safe ASTs like `react-markdown`) before `dangerouslySetInnerHTML`."
  },
  {
    id: "reactjs-hard-088",
    number: 88,
    refQuestionId: "reactjs-hard-098",
    topic: "Performance, Security & Testing",
    question: "Why do CSS enter/exit animations on a prepended list break when using array `index` as `key`?",
    code: "",
    language: "javascript",
    options: [
      "React reuses DOM node `0` for the new item and appends/removes the DOM node at the end instead of the prepended item",
      "CSS transitions ignore elements with numeric keys",
      "`index` keys disable `className` updates",
      "React removes all CSS rules on reorder"
    ],
    correctIndex: 0,
    explanation: "Positional keys map old DOM nodes to new items at shifted indices, triggering transitions on the wrong DOM elements."
  },
  {
    id: "reactjs-hard-089",
    number: 89,
    refQuestionId: "reactjs-hard-099",
    topic: "Performance, Security & Testing",
    question: "Under the hood, how do `<Suspense>` and `<ErrorBoundary>` distinguish between a loading suspension and a crash during render?",
    code: "",
    language: "javascript",
    options: [
      "Both catch standard `Error` objects based on `err.message`",
      "`<Suspense>` catches thrown Promises (thenables), while `<ErrorBoundary>` catches thrown Errors and rejected Suspense promises",
      "`<Suspense>` inspects `useState` booleans",
      "`<ErrorBoundary>` only runs in `useEffect`"
    ],
    correctIndex: 1,
    explanation: "Suspense handles thrown thenables until settled; Error Boundaries handle thrown Errors and promise rejections."
  },
  {
    id: "reactjs-hard-090",
    number: 90,
    refQuestionId: "reactjs-hard-100",
    topic: "Performance, Security & Testing",
    question: "Why use an Effect Event pattern (`useEffectEvent` / latest-ref callback) inside a chat-connection `useEffect(..., [roomId])`?",
    code: "",
    language: "javascript",
    options: [
      "To make `useEffect` run synchronously before paint",
      "To disable `StrictMode` double execution",
      "To read the latest `theme` or `onMessage` callback when an event arrives without reconnecting the chat room every time `theme` changes",
      "To cache WebSocket messages in `localStorage`"
    ],
    correctIndex: 2,
    explanation: "Effect Events separate reactive connection triggers (`roomId`) from non-reactive callbacks read inside the effect."
  },
  {
    id: "reactjs-hard-091",
    number: 91,
    refQuestionId: "reactjs-hard-101",
    topic: "Performance, Security & Testing",
    question: "When is `renderToStaticMarkup` appropriate instead of `renderToString` / `renderToPipeableStream`?",
    code: "",
    language: "javascript",
    options: [
      "For interactive dashboards hydrated with `hydrateRoot`",
      "For Client Components using `useTransition`",
      "For streaming Suspense boundaries",
      "For generating non-interactive HTML (like HTML emails) where React hydration markers aren't needed"
    ],
    correctIndex: 3,
    explanation: "`renderToStaticMarkup` omits React hydration markers, making it ideal for static emails/documents, not hydrated apps."
  },
  {
    id: "reactjs-hard-092",
    number: 92,
    refQuestionId: "reactjs-hard-103",
    topic: "Performance, Security & Testing",
    question: "What happens if a component performs heavy CPU work or unconditionally calls `setState` inside `useLayoutEffect`?",
    code: "",
    language: "javascript",
    options: [
      "It blocks browser painting and causes jank or a synchronous freeze until `useLayoutEffect` finishes",
      "React yields automatically every 5ms via `MessageChannel`",
      "The browser paints frame 1 immediately anyway",
      "It switches automatically to `useEffect`"
    ],
    correctIndex: 0,
    explanation: "`useLayoutEffect` runs synchronously before paint, so slow code or loops inside it directly block visual painting."
  },
  {
    id: "reactjs-hard-093",
    number: 93,
    refQuestionId: "reactjs-hard-104",
    topic: "Performance, Security & Testing",
    question: "In a test for `<Suspense fallback={<Spinner />}><LazyChart /></Suspense>`, which assertion waits for the lazy chunk to resolve?",
    code: "",
    language: "javascript",
    options: [
      "`screen.getByText('Chart Ready')` immediately after `render()`",
      "`await screen.findByText('Chart Ready')`",
      "`screen.queryByText('Chart Ready')` synchronously",
      "`expect(LazyChart).toBeDefined()`"
    ],
    correctIndex: 1,
    explanation: "`findBy*` returns a Promise that retries inside `act()` until the lazy module loads and mounts."
  },
  {
    id: "reactjs-hard-094",
    number: 94,
    refQuestionId: "reactjs-hard-105",
    topic: "Performance, Security & Testing",
    question: "In React 18+, if two `setState` calls happen inside the same `Promise.then()` microtask, how many renders occur?",
    code: `Promise.resolve().then(() => {
  setA(1);
  setB(2);
});`,
    language: "javascript",
    options: [
      "Two separate renders",
      "Zero renders until a click occurs",
      "One batched render",
      "Four renders in production"
    ],
    correctIndex: 2,
    explanation: "Automatic batching in React 18+ coalesces all updates within the same microtask/macrotask into a single render."
  },
  {
    id: "reactjs-hard-095",
    number: 95,
    refQuestionId: "reactjs-hard-014",
    topic: "React Fiber & Internals",
    question: "When a high-priority `SyncLane` update interrupts a queued `TransitionLane` update in Fiber's `updateQueue`, what happens to the skipped transition update?",
    code: "",
    language: "javascript",
    options: [
      "It is permanently discarded and lost",
      "It is moved into `localStorage`",
      "It converts into an `ErrorBoundary` error",
      "It remains in `baseQueue` and is rebased cleanly on top of the committed `baseState` when the transition lane renders"
    ],
    correctIndex: 3,
    explanation: "Fiber preserves skipped low-priority updates in `baseQueue` so later transitions rebase on top of committed urgent updates without losing state."
  },
  {
    id: "reactjs-hard-096",
    number: 96,
    refQuestionId: "reactjs-hard-028",
    topic: "Reconciliation & Diffing",
    question: "What happens during list reconciliation if two sibling `<li key=\"dup\">` elements accidentally share the same `key`?",
    code: "",
    language: "jsx",
    options: [
      "React warns in dev and the Fiber `Map` lookup collides, causing duplicated, skipped, or mismatched DOM elements on updates",
      "React appends `-1` and `-2` automatically in production so no bugs occur",
      "Both items merge into a single `<li>`",
      "React refuses to mount the parent `<ul>`"
    ],
    correctIndex: 0,
    explanation: "Duplicate sibling keys corrupt Fiber Map matching during `reconcileChildrenArray`."
  },
  {
    id: "reactjs-hard-097",
    number: 97,
    refQuestionId: "reactjs-hard-048",
    topic: "Concurrent React & Hooks",
    question: "If a user clicks Tab A, then immediately clicks Tab B before Tab A's slow `startTransition` finishes, what does Concurrent React do?",
    code: "",
    language: "javascript",
    options: [
      "It commits Tab A first, waits 1 frame, then renders Tab B",
      "It abandons the unfinished Tab A transition render and switches straight to rendering Tab B",
      "It ignores the click on Tab B until Tab A finishes",
      "It renders both Tab A and Tab B side by side"
    ],
    correctIndex: 1,
    explanation: "Interruptible transitions can be discarded mid-flight so the UI jumps directly to the latest requested state."
  },
  {
    id: "reactjs-hard-098",
    number: 98,
    refQuestionId: "reactjs-hard-067",
    topic: "RSC, SSR & Hydration",
    question: "During Streaming SSR, if a component inside a nested `<Suspense>` throws an Error on the server, what happens to the rest of the page?",
    code: "",
    language: "javascript",
    options: [
      "The entire HTTP response crashes with a 500 blank screen",
      "The server ignores the error and renders the loading spinner forever",
      "The outer page continues streaming, and the client `<ErrorBoundary>` around that `<Suspense>` catches it and shows its fallback",
      "React retries the request 10 times on the server"
    ],
    correctIndex: 2,
    explanation: "Streaming SSR isolates errors inside `<Suspense>` boundaries so client `<ErrorBoundary>` fallbacks recover gracefully."
  },
  {
    id: "reactjs-hard-099",
    number: 99,
    refQuestionId: "reactjs-hard-079",
    topic: "Advanced Patterns & Architecture",
    question: "How does providing an API client via Context act as Dependency Injection (DI) in React?",
    code: "",
    language: "javascript",
    options: [
      "It bypasses HTTP using WebSockets",
      "It compiles services at build time with Babel",
      "It stores API keys securely in browser cookies",
      "Components consume `useApiClient()` so tests or Storybook can swap in a mock client via `<ApiProvider>` without module mocking"
    ],
    correctIndex: 3,
    explanation: "Context-based DI decouples components from concrete service imports and makes testing clean."
  },
  {
    id: "reactjs-hard-100",
    number: 100,
    refQuestionId: "reactjs-hard-102",
    topic: "Performance, Security & Testing",
    question: "What is the most effective way to prevent a heavy 400KB PDF viewer or charting library from slowing down initial app load?",
    code: "",
    language: "jsx",
    options: [
      "Isolate it behind `React.lazy(() => import('./PdfViewer'))` + `<Suspense>` so it downloads only when rendered",
      "Wrap it in `React.memo`",
      "Import it inside `useEffect` without `Suspense`",
      "Store the library inside `useRef`"
    ],
    correctIndex: 0,
    explanation: "`React.lazy` splits heavy third-party dependencies into separate chunks loaded only on demand."
  }
];
