export const QUESTIONS = [
  {
    id: "reactjs-hard-001",
    number: 1,
    topic: "React Fiber & Internals",
    question: "What is React Fiber, and why did it replace the legacy Stack Reconciler?",
    answer: "Before React 16, the Stack Reconciler traversed the Virtual DOM recursively on the JavaScript call stack; once started, a large tree update could not be paused, starving animations and user input. React Fiber re-architected reconciliation around a mutable linked-list tree of **Fiber nodes** processed in an iterative work loop that can pause, abort, prioritize, and resume work across frames.",
    language: "javascript",
    keyTakeaway: "Fiber replaced recursive stack reconciliation with an interruptible, priority-scheduled linked-list work loop."
  },
  {
    id: "reactjs-hard-002",
    number: 2,
    topic: "React Fiber & Internals",
    question: "How is a Fiber tree structured in memory, and how does React traverse it without recursion?",
    answer: "Each Fiber node holds three structural pointers: `child` (first child), `sibling` (next sibling), and `return` (parent Fiber). React walks the tree iteratively depth-first: descend via `.child`, move horizontally via `.sibling`, and walk back up via `.return` when siblings are exhausted—maintaining a `workInProgress` cursor instead of JS stack frames.",
    code: `// Simplified Fiber node pointers
const fiberNode = {
  type: MyComponent,
  stateNode: null,       // DOM node or class instance
  return: parentFiber,   // Parent
  child: firstChild,     // First child
  sibling: nextSibling,  // Next sibling
  alternate: currentFiber
};`,
    language: "javascript",
    keyTakeaway: "Fiber uses `child`, `sibling`, and `return` pointers for pauseable iterative depth-first traversal."
  },
  {
    id: "reactjs-hard-003",
    number: 3,
    topic: "React Fiber & Internals",
    question: "Explain double buffering (`current` vs `workInProgress` / `alternate`) in React Fiber.",
    answer: "React maintains two Fiber trees: the `current` tree (representing what is currently committed on screen) and the `workInProgress` (WIP) tree being built in the background, linked via `.alternate`. Once the WIP tree finishes rendering cleanly, React atomically flips `root.current = finishedWork` during commit—discarding partial work cleanly if interrupted.",
    language: "javascript",
    keyTakeaway: "Double buffering builds updates off-screen in `workInProgress` and swaps `root.current` atomically at commit."
  },
  {
    id: "reactjs-hard-004",
    number: 4,
    topic: "React Fiber & Internals",
    question: "What are the key differences between the Render phase and the Commit phase in React?",
    answer: "The **Render phase** (`beginWork` / `completeWork`) computes the `workInProgress` Fiber tree and effect flags; it must be pure because Concurrent React can pause, restart, or discard it without touching the DOM. The **Commit phase** applies all DOM mutations, updates refs, and invokes layout/passive effects synchronously in one uninterruptible pass so the UI is never half-updated.",
    language: "javascript",
    keyTakeaway: "Render is pure and interruptible; Commit is synchronous and mutates the real DOM."
  },
  {
    id: "reactjs-hard-005",
    number: 5,
    topic: "React Fiber & Internals",
    question: "What are the three sub-phases of the Commit phase in React?",
    answer: "1. **BeforeMutation**: Reads pre-mutation DOM state (e.g., `getSnapshotBeforeUpdate`) and schedules async `useEffect` callbacks. 2. **Mutation**: Performs real DOM insertions, updates, and deletions, detaches old refs, and runs `useLayoutEffect` cleanup functions. 3. **Layout**: Assigns new refs, runs `useLayoutEffect` setup callbacks and `componentDidMount`/`Update` synchronously after DOM updates.",
    language: "javascript",
    keyTakeaway: "Commit runs BeforeMutation -> Mutation (DOM writes) -> Layout (refs & `useLayoutEffect`)."
  },
  {
    id: "reactjs-hard-006",
    number: 6,
    topic: "React Fiber & Internals",
    question: "How does React store Hooks internally on a Fiber node?",
    answer: "Hooks for a function component are stored as a singly-linked list on `fiber.memoizedState`. Each hook node stores its own `memoizedState`, update `queue`, and a `next` pointer to the next hook. During re-renders, React walks this linked list cursor in exact call order—which is why conditional or looped hook calls break state mapping.",
    code: `// Conceptual Fiber hook linked list
fiber.memoizedState = {
  memoizedState: 0,       // 1st useState value
  queue: updateQueue1,
  next: {
    memoizedState: "Ada", // 2nd useState value
    queue: updateQueue2,
    next: null
  }
};`,
    language: "javascript",
    keyTakeaway: "Hooks live in a `next`-linked list on `fiber.memoizedState`, requiring identical call order every render."
  },
  {
    id: "reactjs-hard-007",
    number: 7,
    topic: "React Fiber & Internals",
    question: "What is the Lanes priority model in React 18+?",
    answer: "Lanes represent update priorities using a 31-bit integer bitmask (replacing the older scalar `expirationTime`). Using bitmasks (`SyncLane`, `InputContinuousLane`, `DefaultLane`, `TransitionLane`, `IdleLane`), React can efficiently batch multiple updates of varying priorities, check subset membership with bitwise `&`, and prevent starvation by upgrading stale low-priority lanes.",
    language: "javascript",
    keyTakeaway: "Lanes use bitmasks to group, prioritize, and preempt concurrent updates efficiently."
  },
  {
    id: "reactjs-hard-008",
    number: 8,
    topic: "React Fiber & Internals",
    question: "How does React's Scheduler yield to the browser main thread without `setTimeout(0)` clamping?",
    answer: "Browsers clamp nested `setTimeout(..., 0)` callbacks to a minimum 4ms delay, wasting frame budget (16.6ms at 60fps). React's `scheduler` package instead uses `MessageChannel` (`port.postMessage(null)`) to yield control after ~5ms time slices so the browser can handle paint/input and immediately resume React work in the next macrotask without a 4ms penalty.",
    language: "javascript",
    keyTakeaway: "React's Scheduler yields ~5ms time slices via `MessageChannel` to keep 60fps responsiveness without 4ms timer clamping."
  },
  {
    id: "reactjs-hard-009",
    number: 9,
    topic: "React Fiber & Internals",
    question: "What is 'bailout' optimization inside Fiber's `beginWork`, and when does React skip subtrees automatically?",
    answer: "When `oldProps === newProps` (exact reference equality—for example when a parent reuses `props.children`), no context consumed by the Fiber changed, and `fiber.lanes` has no scheduled updates for that node, React takes the bailout path: it skips invoking the component function and jumps straight to cloning or skipping child work via `childLanes`.",
    language: "javascript",
    keyTakeaway: "Fiber bails out when `oldProps === newProps`, no local/context updates are pending, and `childLanes` is empty."
  },
  {
    id: "reactjs-hard-010",
    number: 10,
    topic: "React Fiber & Internals",
    question: "How do `useEffect` (passive effects) and `useLayoutEffect` (layout effects) differ in scheduling inside Fiber?",
    answer: "`useLayoutEffect` callbacks run **synchronously** during the Commit phase's Layout sub-phase right after DOM mutations, blocking browser paint until finished. `useEffect` callbacks are marked as passive effects and scheduled asynchronously via Scheduler *after* the browser has painted the frame.",
    language: "javascript",
    keyTakeaway: "`useLayoutEffect` runs synchronously before paint; `useEffect` is scheduled asynchronously after paint."
  },
  {
    id: "reactjs-hard-011",
    number: 11,
    topic: "React Fiber & Internals",
    question: "Why did React 17 move delegated event listeners from `document` to the `createRoot` container?",
    answer: "Attaching listeners to `document` caused conflicts when nesting multiple React versions on the same page or embedding React inside non-React shells (calling `e.stopPropagation()` in one React root still bubbled to outer `document` listeners). Delegating at the `createRoot` container isolates each React tree's event system cleanly.",
    language: "javascript",
    keyTakeaway: "Root-level event delegation isolates multiple React roots and fixes `stopPropagation` across micro-frontends."
  },
  {
    id: "reactjs-hard-012",
    number: 12,
    topic: "React Fiber & Internals",
    question: "What is 'tearing' in concurrent rendering, and why does it occur?",
    answer: "Tearing happens when the UI renders two different values for the same external state during a single render pass. Because Concurrent React can pause mid-render to let browser events mutate an external non-React store (like a global variable or un-subscribed Redux store), components rendered before the pause see the old value while components rendered after see the new value.",
    language: "javascript",
    keyTakeaway: "Tearing occurs when an external mutable store changes while React pauses mid-render."
  },
  {
    id: "reactjs-hard-013",
    number: 13,
    topic: "React Fiber & Internals",
    question: "Why are side effects during the Render phase especially dangerous in Concurrent React?",
    answer: "In synchronous React, a render ran once and immediately committed. In Concurrent React, a low-priority render can start, execute half the tree, get interrupted by a high-priority click, get thrown away, and restart from scratch. Any side effects in render (like mutating variables or sending analytics) would fire multiple times or for renders that never appeared on screen.",
    language: "javascript",
    keyTakeaway: "Concurrent renders can be paused, aborted, and restarted—never put side effects in render."
  },
  {
    id: "reactjs-hard-014",
    number: 14,
    topic: "React Fiber & Internals",
    question: "How does `updateQueue` work for `useState` / `useReducer` updates across different priority lanes?",
    answer: "Queued updates form a circular linked list tagged with their priority `lane`. During a render for a given `renderLanes`, React processes updates matching `renderLanes` and skips lower-priority updates—keeping them in `baseQueue` so they are rebased cleanly on top of the committed `baseState` later without losing updates.",
    language: "javascript",
    keyTakeaway: "Skipped low-priority updates stay in `baseQueue` and rebase accurately when their lane renders."
  },
  {
    id: "reactjs-hard-015",
    number: 15,
    topic: "React Fiber & Internals",
    question: "What is the role of `completeWork` vs `beginWork` during Fiber traversal?",
    answer: "`beginWork` moves **downward** from parent to child, calling components and reconciling new React elements into child Fibers. Once a branch hits a leaf (`child === null`), `completeWork` walks **upward** via `return`, creating/diffing actual DOM nodes off-screen, bubbling `subtreeFlags` and `childLanes`, and preparing the Mutation list.",
    language: "javascript",
    keyTakeaway: "`beginWork` descends and diffs Fibers; `completeWork` ascends, prepares DOM nodes, and bubbles `subtreeFlags`."
  },
  {
    id: "reactjs-hard-016",
    number: 16,
    topic: "React Fiber & Internals",
    question: "How did `subtreeFlags` replace linked `effectTag` effect lists in React 18 Fiber?",
    answer: "In React 16/17, Fibers maintained a separate linked list (`firstEffect` -> `nextEffect`) of Fibers with side effects. React 18 replaced this with a bitmask `subtreeFlags` bubbled upward during `completeWork`, letting the commit phase skip entire clean subtrees in O(1) while keeping traversal deterministic.",
    language: "javascript",
    keyTakeaway: "Bitmask `subtreeFlags` let Commit skip unaffected subtrees without maintaining a separate effect linked list."
  },
  {
    id: "reactjs-hard-017",
    number: 17,
    topic: "React Fiber & Internals",
    question: "How does React preserve component state across re-renders if the component function itself runs fresh every time?",
    answer: "A function component has no `this` instance—its state and hooks live on its persistent **Fiber node** (`fiber.memoizedState`) stored inside React's runtime. When the function re-executes, React binds hook calls to that Fiber's existing hook list.",
    language: "javascript",
    keyTakeaway: "State persists across function re-executions because React stores it on the Fiber node, not inside the function scope."
  },
  {
    id: "reactjs-hard-018",
    number: 18,
    topic: "React Fiber & Internals",
    question: "How does React handle `flushSync` internally with Fiber lanes?",
    answer: "`flushSync(callback)` temporarily forces updates triggered inside `callback` onto `SyncLane` and synchronously flushes the work loop and commit phase immediately before `flushSync` returns, guaranteeing the DOM is already updated on the next line of code.",
    code: `import { flushSync } from "react-dom";

function addItem() {
  flushSync(() => {
    setItems(prev => [...prev, newItem]);
  });
  // DOM is already updated here—safe to scroll to last item
  listRef.current.lastElementChild?.scrollIntoView();
}`,
    language: "javascript",
    keyTakeaway: "`flushSync` forces synchronous rendering and DOM commit immediately, bypassing batching."
  },
  {
    id: "reactjs-hard-019",
    number: 19,
    topic: "Reconciliation & Diffing",
    question: "How does React achieve O(n) tree diffing instead of the classic O(n³) general tree edit-distance algorithm?",
    answer: "React applies two pragmatic O(n) heuristics: (1) **Elements of different types** produce completely different trees (React tears down the old tree and mounts the new one rather than diffing across types); (2) **Keys** provided by developers hint which child elements remain stable across renders in lists.",
    language: "javascript",
    keyTakeaway: "Type-based subtree replacement + developer-supplied list `key`s reduce diffing from O(n³) to O(n)."
  },
  {
    id: "reactjs-hard-020",
    number: 20,
    topic: "Reconciliation & Diffing",
    question: "What happens during reconciliation when an element's `type` changes at the same position (e.g., `<div>` to `<span>` or `<A />` to `<B />`)?",
    answer: "React destroys the entire old subtree at that position: it unmounts all child components, invokes all cleanup functions (`useEffect`, `componentWillUnmount`), discards their state and DOM nodes (`stateNode`), and mounts a brand-new subtree from scratch.",
    code: `{isEditing
  ? <section><UserForm /></section>
  : <div><UserForm /></div>}
// Switching section <-> div unmounts and resets UserForm completely!`,
    language: "jsx",
    keyTakeaway: "Changing an element's type (even a wrapper tag like `div` -> `section`) unmounts and resets all descendants."
  },
  {
    id: "reactjs-hard-021",
    number: 21,
    topic: "Reconciliation & Diffing",
    question: "What happens when the element `type` stays the same at the same position?",
    answer: "For host elements (`<div className='a'>` -> `<div className='b'>`), React keeps the underlying DOM node and patches only the changed attributes/styles. For component elements (`<Counter step={1} />` -> `<Counter step={2} />`), React preserves the Fiber and its hook state, updates props, and re-renders the component.",
    code: `// Same type at the same position: DOM node & Counter state persist
<Counter step={isFast ? 5 : 1} />`,
    language: "jsx",
    keyTakeaway: "Same `type` at the same tree position preserves DOM nodes and component state."
  },
  {
    id: "reactjs-hard-022",
    number: 22,
    topic: "Reconciliation & Diffing",
    question: "How does React reconcile keyed children lists in `reconcileChildrenArray`?",
    answer: "React first walks the old Fiber list and new children array together by index as long as keys match. On the first key mismatch, it puts remaining old Fibers into a `Map<keyOrIndex, Fiber>`, loops through remaining new children looking up matching Fibers in O(1) to reuse/move, and marks unused old Fibers for deletion.",
    language: "javascript",
    keyTakeaway: "React fast-paths matching prefixes by index, then uses a `Map` of keys for O(1) Fiber reuse on reorders."
  },
  {
    id: "reactjs-hard-023",
    number: 23,
    topic: "Reconciliation & Diffing",
    question: "Why does `{cond && <Comp />}` preserve `Comp` position differently than `{cond ? <Comp /> : null}`?",
    answer: "Actually, both `{cond && <Comp />}` and `{cond ? <Comp /> : null}` reserve the same child slot index inside the parent's `children` array (`false` or `null` occupies the slot), so siblings after it keep their exact positional identity. Contrast that with conditional wrapping (`cond ? <div><Comp /></div> : <Comp />`), which shifts position/type and resets state.",
    language: "jsx",
    keyTakeaway: "Boolean `false`/`null` holes preserve sibling positional indices in JSX children arrays."
  },
  {
    id: "reactjs-hard-024",
    number: 24,
    topic: "Reconciliation & Diffing",
    question: "Can React move an existing DOM node to a different parent component without unmounting it?",
    answer: "No. Standard React reconciliation only reuses and moves Fibers/DOM nodes among siblings under the **same parent Fiber**. Moving an element to a different parent component in the JSX tree always unmounts the old instance and mounts a fresh one.",
    language: "javascript",
    keyTakeaway: "React reconciliation only moves nodes among siblings of the same parent—moving across parents remounts."
  },
  {
    id: "reactjs-hard-025",
    number: 25,
    topic: "Reconciliation & Diffing",
    question: "Why does defining `const Row = () => ...` inside a parent component defeat reconciliation?",
    answer: "Each render of the parent allocates a new `Row` function object. During diffing, `oldFiber.type !== newElement.type` (different function references), so React treats it as a brand-new component type, tearing down the DOM and resetting state every single render.",
    code: `function Table({ rows }) {
  // BAD: new function identity every render -> remounts every Row!
  const Row = ({ item }) => <input defaultValue={item.name} />;
  return rows.map(r => <Row key={r.id} item={r} />);
}`,
    language: "jsx",
    keyTakeaway: "Inner component definitions change reference every render, forcing `type !== type` remounts."
  },
  {
    id: "reactjs-hard-026",
    number: 26,
    topic: "Reconciliation & Diffing",
    question: "How does React diff `style` objects on DOM elements during reconciliation?",
    answer: "React compares the previous `style` object and the new `style` object: any CSS property present in the old object but missing in the new object is reset to `\"\"`, and changed properties are updated on `domNode.style` without rewriting unchanged styles.",
    code: `// Render 1: <div style={{ color: "red", opacity: 0.5 }} />
// Render 2: <div style={{ color: "blue" }} />
// React runs: div.style.opacity = ""; div.style.color = "blue";`,
    language: "javascript",
    keyTakeaway: "React diffs `style` keys incrementally and clears properties removed from the new `style` object."
  },
  {
    id: "reactjs-hard-027",
    number: 27,
    topic: "Reconciliation & Diffing",
    question: "Why is changing `key` better than writing a `useEffect` to reset state when a `userId` prop changes?",
    answer: "Resetting state inside `useEffect` causes an extra stale render (rendering the old user's state with the new `userId` first, then wiping state and re-rendering) and misses nested child states unless every child also writes reset effects. Passing `<Profile key={userId} userId={userId} />` resets the whole subtree cleanly in a single pass.",
    code: `// Clean single-pass reset of Profile and all its child states:
<Profile key={selectedUserId} userId={selectedUserId} />`,
    language: "jsx",
    keyTakeaway: "Prefer `key={id}` over `useEffect` state resets to avoid stale intermediate renders and reset nested children automatically."
  },
  {
    id: "reactjs-hard-028",
    number: 28,
    topic: "Reconciliation & Diffing",
    question: "What happens if two sibling elements in a list accidentally share the same `key`?",
    answer: "React logs a duplicate-key warning in development, and reconciliation breaks: the `Map` lookup overwrites or matches the wrong Fiber, causing duplicated, skipped, or frozen DOM elements when the list updates.",
    language: "javascript",
    keyTakeaway: "Duplicate sibling keys corrupt Fiber Map lookup and cause erratic DOM updates."
  },
  {
    id: "reactjs-hard-029",
    number: 29,
    topic: "Concurrent React & Hooks",
    question: "What does 'Concurrent Rendering' mean in React 18+, and does it use multiple CPU threads?",
    answer: "Concurrent React does **not** run components on multiple threads/Web Workers; it runs on the browser's single main thread using cooperative **time-slicing** and priority scheduling. 'Concurrent' means multiple versions of the UI (e.g., an urgent input update and a background transition tree) can be prepared, paused, and interleaved without blocking user responsiveness.",
    language: "javascript",
    keyTakeaway: "Concurrent React is cooperative, interruptible priority scheduling on the main thread—not multi-threading."
  },
  {
    id: "reactjs-hard-030",
    number: 30,
    topic: "Concurrent React & Hooks",
    question: "How did Automatic Batching change in React 18 compared to React 17?",
    answer: "In React 17, state updates were only batched inside React synthetic event handlers; updates inside `setTimeout`, `Promise.then()`, or native event listeners triggered separate re-renders per `setState`. In React 18+ (`createRoot`), **all** state updates—including promises, timeouts, and native events—are automatically batched into a single re-render.",
    code: `// React 18+: Only ONE re-render after fetch resolves!
fetch("/api/data").then(() => {
  setData(result);
  setLoading(false);
});`,
    language: "javascript",
    keyTakeaway: "React 18+ `createRoot` batches state updates everywhere, including inside promises and `setTimeout`."
  },
  {
    id: "reactjs-hard-031",
    number: 31,
    topic: "Concurrent React & Hooks",
    question: "How does `useTransition` keep the UI responsive during heavy state updates?",
    answer: "`const [isPending, startTransition] = useTransition()` lets you mark state updates inside `startTransition(() => setTab(...))` as non-urgent transitions. React keeps high-priority updates (like typing or clicking another tab) responsive by interrupting the transition render if needed, while `isPending` lets you show a subtle pending indicator without hiding existing UI behind a Suspense fallback.",
    code: `const [isPending, startTransition] = useTransition();

function selectTab(nextTab) {
  startTransition(() => {
    setTab(nextTab); // Interruptible non-urgent transition
  });
}`,
    language: "javascript",
    keyTakeaway: "`useTransition` marks updates as interruptible low-priority transitions and exposes `isPending`."
  },
  {
    id: "reactjs-hard-032",
    number: 32,
    topic: "Concurrent React & Hooks",
    question: "Why must a controlled `<input>`'s `value` state NEVER be updated inside `startTransition`?",
    answer: "Typing in an input must feel instantaneous (synchronous/urgent). Wrapping the input's own `setQuery(e.target.value)` in `startTransition` lets React delay updating the input value behind other work, causing dropped characters or laggy typing. Instead, update `query` urgently and put only the heavy filtered results state inside `startTransition`.",
    code: `function handleChange(e) {
  setInput(e.target.value); // Urgent: updates input immediately
  startTransition(() => {
    setFilterQuery(e.target.value); // Transition: updates heavy list
  });
}`,
    language: "javascript",
    keyTakeaway: "Keep controlled input state urgent; wrap only the expensive downstream state update in `startTransition`."
  },
  {
    id: "reactjs-hard-033",
    number: 33,
    topic: "Concurrent React & Hooks",
    question: "How do Async Actions in `useTransition` work in React 19?",
    answer: "In React 18, `startTransition` only accepted synchronous functions. **React 19** allows passing an `async` function directly to `startTransition(async () => { await save(); ... })`: `isPending` stays `true` automatically throughout the async work and resets when the transition finishes.",
    code: `// React 19 async transition
const [isPending, startTransition] = useTransition();

function handleSubmit() {
  startTransition(async () => {
    const err = await updateProfile(name);
    if (err) setError(err);
  });
}`,
    language: "javascript",
    keyTakeaway: "React 19 supports `async` callbacks in `startTransition`, automatically tracking `isPending` until completion."
  },
  {
    id: "reactjs-hard-034",
    number: 34,
    topic: "Concurrent React & Hooks",
    question: "How does `useDeferredValue` work, and how is it different from debouncing/throttling?",
    answer: "`const deferredQuery = useDeferredValue(query)` returns a lagged copy of `query` during urgent updates. Unlike debouncing (which enforces a fixed artificial wait like 300ms even on fast devices), `useDeferredValue` starts rendering the background value immediately after the urgent render and yields only if the user keeps interacting—adapting automatically to device speed.",
    code: `const [query, setQuery] = useState("");
const deferredQuery = useDeferredValue(query);
const isStale = query !== deferredQuery;
// Pass deferredQuery to a React.memo expensive list!`,
    language: "javascript",
    keyTakeaway: "`useDeferredValue` adapts dynamically to CPU speed and is interruptible, unlike fixed-timer debouncing."
  },
  {
    id: "reactjs-hard-035",
    number: 35,
    topic: "Concurrent React & Hooks",
    question: "Why must a component receiving a `useDeferredValue` typically be wrapped in `React.memo`?",
    answer: "When `query` updates urgently, `deferredQuery` still holds the old value during that urgent render. If the expensive child `<SlowList query={deferredQuery} />` is NOT wrapped in `React.memo`, it still re-renders anyway because its parent re-rendered! `React.memo` lets React bail out of `SlowList` during the urgent pass and render it later in the deferred pass.",
    code: `const SlowList = React.memo(function SlowList({ query }) {
  // Expensive rendering of filtered items
});`,
    language: "jsx",
    keyTakeaway: "Pair `useDeferredValue` with `React.memo` on the expensive child so urgent renders skip it."
  },
  {
    id: "reactjs-hard-036",
    number: 36,
    topic: "Concurrent React & Hooks",
    question: "When should you choose `useTransition` vs `useDeferredValue`?",
    answer: "Use `useTransition` when you **own the state setter** causing the slow update (e.g., `setTab`). Use `useDeferredValue` when you receive a value **via props** from a parent or external library and cannot wrap the upstream `setState` call in `startTransition`.",
    code: `// Owned state -> useTransition
const [isPending, startTransition] = useTransition();
// External prop -> useDeferredValue
const deferredFilter = useDeferredValue(props.filter);`,
    language: "javascript",
    keyTakeaway: "Use `useTransition` around state updates you control; use `useDeferredValue` for incoming props/values you don't control."
  },
  {
    id: "reactjs-hard-037",
    number: 37,
    topic: "Concurrent React & Hooks",
    question: "Explain `useLayoutEffect` vs `useEffect` and give a concrete example where `useLayoutEffect` is required.",
    answer: "`useLayoutEffect` fires synchronously after DOM mutations but **before the browser paints**, whereas `useEffect` runs after paint. If you render a tooltip at `(0, 0)`, measure its `getBoundingClientRect()`, and reposition it above a button, doing so in `useEffect` causes a visible flicker; `useLayoutEffect` measures and repositions it before the user ever sees frame 1.",
    code: `useLayoutEffect(() => {
  const { height } = tooltipRef.current.getBoundingClientRect();
  setTop(anchorTop - height); // Repositioned before browser paint
}, [anchorTop]);`,
    language: "javascript",
    keyTakeaway: "Use `useLayoutEffect` only when you must measure DOM layout and mutate/re-render before the browser paints."
  },
  {
    id: "reactjs-hard-038",
    number: 38,
    topic: "Concurrent React & Hooks",
    question: "Why does `useLayoutEffect` trigger a warning during Server-Side Rendering (SSR)?",
    answer: "There is no DOM or browser layout on the server, so `useLayoutEffect` cannot run during SSR. If a component relies on `useLayoutEffect` for visible layout, the initial server HTML won't match what `useLayoutEffect` computes on the client. Fix it by delaying client-only measurement until after mount (`useEffect`), using CSS, or rendering a placeholder until hydrated.",
    code: `// Safe client-only measurement without SSR useLayoutEffect warnings
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;`,
    language: "javascript",
    keyTakeaway: "`useLayoutEffect` doesn't run on the server; move non-critical measurements to `useEffect` or guard client-only UI."
  },
  {
    id: "reactjs-hard-039",
    number: 39,
    topic: "Concurrent React & Hooks",
    question: "What is `useInsertionEffect`, and who is it meant for?",
    answer: "`useInsertionEffect` runs even earlier than `useLayoutEffect`—before any DOM mutations or refs are attached. It is designed specifically for **CSS-in-JS library authors** to inject `<style>` tags before `useLayoutEffect` reads layout metrics (`getComputedStyle` / `getBoundingClientRect`), preventing forced style recalculation.",
    language: "javascript",
    keyTakeaway: "`useInsertionEffect` is for CSS-in-JS libraries to insert `<style>` tags before DOM layout reads occur."
  },
  {
    id: "reactjs-hard-040",
    number: 40,
    topic: "Concurrent React & Hooks",
    question: "How does `useSyncExternalStore` solve tearing for external state libraries?",
    answer: "`useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot?)` integrates non-React stores (Redux, Zustand, browser APIs like `navigator.onLine`) safely with Concurrent React. If the external store mutates mid-concurrent render, React detects the snapshot mismatch (`!Object.is`) and restarts synchronously to guarantee a consistent, tear-free UI—and `getServerSnapshot` ensures safe SSR hydration.",
    code: `function useOnlineStatus() {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener("online", cb);
      window.addEventListener("offline", cb);
      return () => {
        window.removeEventListener("online", cb);
        window.removeEventListener("offline", cb);
      };
    },
    () => navigator.onLine,
    () => true // Server snapshot
  );
}`,
    language: "javascript",
    keyTakeaway: "`useSyncExternalStore` prevents concurrent tearing and provides a deterministic `getServerSnapshot` for SSR."
  },
  {
    id: "reactjs-hard-041",
    number: 41,
    topic: "Concurrent React & Hooks",
    question: "Why does `useId` exist, and why shouldn't you use it for list `key` props?",
    answer: "`useId()` generates deterministic, unique IDs tied to a component's position in the React tree, guaranteeing identical IDs on server and client during SSR hydration for accessibility links (`htmlFor`, `aria-describedby`). Never use `useId()` for list `key`s—keys must come from stable data IDs, whereas `useId` tracks tree position.",
    code: `function PasswordField() {
  const id = useId();
  return (
    <>
      <label htmlFor={id}>Password</label>
      <input id={id} type="password" aria-describedby={\`\${id}-hint\`} />
      <p id={\`\${id}-hint\`}>Must be 12+ characters.</p>
    </>
  );
}`,
    language: "jsx",
    keyTakeaway: "`useId` produces hydration-safe accessibility IDs, never list `key`s."
  },
  {
    id: "reactjs-hard-042",
    number: 42,
    topic: "Concurrent React & Hooks",
    question: "How does React 19's `useActionState` simplify form mutations?",
    answer: "`const [state, formAction, isPending] = useActionState(actionFn, initialState)` wraps an async form action, tracks `isPending` automatically, passes `(previousState, formData)` to `actionFn`, and stores whatever `actionFn` returns (e.g., validation errors or success messages) in `state`—even supporting progressive enhancement before JS loads.",
    code: `// React 19
async function submitComment(prevState, formData) {
  const text = formData.get("text");
  if (!text) return { error: "Comment required" };
  await api.postComment(text);
  return { error: null };
}

function CommentForm() {
  const [state, formAction, isPending] = useActionState(submitComment, { error: null });
  return (
    <form action={formAction}>
      <input name="text" />
      {state.error && <p>{state.error}</p>}
      <button disabled={isPending}>{isPending ? "Posting..." : "Post"}</button>
    </form>
  );
}`,
    language: "jsx",
    keyTakeaway: "React 19's `useActionState` unifies async form state, returned errors, and `isPending` tracking."
  },
  {
    id: "reactjs-hard-043",
    number: 43,
    topic: "Concurrent React & Hooks",
    question: "What does React 19's `useFormStatus` do, and what common gotcha must you avoid with it?",
    answer: "`useFormStatus()` (from `react-dom`) lets a deeply nested child component (like a reusable `<SubmitButton />`) read `{ pending, data, method, action }` of its ancestor `<form>`. Gotcha: `useFormStatus` only reads the status of a **parent** `<form>`—calling it in the same component that renders `<form>` always returns `pending: false`.",
    code: `import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending}>{pending ? "Saving..." : "Save"}</button>;
}`,
    language: "jsx",
    keyTakeaway: "`useFormStatus` must be called inside a child component rendered beneath `<form>`, not in the form's own component."
  },
  {
    id: "reactjs-hard-044",
    number: 44,
    topic: "Concurrent React & Hooks",
    question: "How does React 19's `useOptimistic` work during async actions?",
    answer: "`const [optimisticState, addOptimistic] = useOptimistic(actualState, updateFn)` shows `optimisticState` immediately while an async Transition or Form Action is pending, and automatically reverts back to `actualState` once the async action finishes (either committing the real server update or rolling back cleanly on failure).",
    code: `const [optimisticMsgs, addOptimisticMsg] = useOptimistic(
  messages,
  (state, newText) => [...state, { text: newText, sending: true }]
);

async function sendAction(formData) {
  const text = formData.get("msg");
  addOptimisticMsg(text);
  await saveMessageToServer(text);
}`,
    language: "javascript",
    keyTakeaway: "`useOptimistic` displays instant temporary state during async actions and automatically syncs back to source state."
  },
  {
    id: "reactjs-hard-045",
    number: 45,
    topic: "Concurrent React & Hooks",
    question: "How does React 19's `use(resource)` API work with Promises and Suspense?",
    answer: "Calling `const data = use(promise)` inside a component suspends rendering until the Promise resolves, letting the nearest `<Suspense>` boundary show its fallback (and `<ErrorBoundary>` catch rejections). Unlike hooks, `use()` can be called conditionally, and works best with Promises created outside render (cached or passed from a Server Component) so the Promise isn't recreated every render.",
    code: `function Comments({ commentsPromise }) {
  const comments = use(commentsPromise); // Suspends until resolved
  return <ul>{comments.map(c => <li key={c.id}>{c.text}</li>)}</ul>;
}`,
    language: "jsx",
    keyTakeaway: "React 19's `use(promise)` integrates Promises directly with `<Suspense>` and `<ErrorBoundary>`."
  },
  {
    id: "reactjs-hard-046",
    number: 46,
    topic: "Concurrent React & Hooks",
    question: "What is the purpose of `<StrictMode>`'s double-invocation of `useEffect` in React 18/19?",
    answer: "It prepares components for future React features (like Offscreen / `<Activity>` / state preservation across tab switches) where React may unmount/remount effects while keeping component state alive. If an effect breaks when mounted -> cleaned up -> remounted once in dev, it has a real cleanup bug.",
    language: "javascript",
    keyTakeaway: "StrictMode's mount-unmount-remount cycle verifies effects are idempotent and resilient to reusable state."
  },
  {
    id: "reactjs-hard-047",
    number: 47,
    topic: "Concurrent React & Hooks",
    question: "What is the `startTransition` standalone import vs `useTransition`?",
    answer: "Both mark updates as non-urgent transitions. Use `useTransition()` inside components when you also want the `isPending` boolean. Import `startTransition` directly from `'react'` when you are outside a component/hook (e.g., inside a router store or library callback) and don't need `isPending`.",
    code: `import { startTransition } from "react";

// Inside a store or router listener outside component scope:
router.listen((nextRoute) => {
  startTransition(() => setRoute(nextRoute));
});`,
    language: "javascript",
    keyTakeaway: "Use `useTransition` when you need `isPending` inside components; use standalone `startTransition` outside React components."
  },
  {
    id: "reactjs-hard-048",
    number: 48,
    topic: "Concurrent React & Hooks",
    question: "What happens if multiple `startTransition` updates occur rapidly—how does React handle them?",
    answer: "Because transitions are non-urgent and interruptible, React can batch or abandon an outdated in-progress transition render whenever a newer transition or urgent update arrives, jumping straight to rendering the latest state without committing intermediate stale UI.",
    language: "javascript",
    keyTakeaway: "Rapid transitions interrupt and supersede older unfinished transition renders cleanly."
  },
  {
    id: "reactjs-hard-049",
    number: 49,
    topic: "RSC, SSR & Hydration",
    question: "Compare Client-Side Rendering (CSR), Traditional SSR, and Static Site Generation (SSG).",
    answer: "In **CSR**, the server sends a minimal empty HTML shell and the browser downloads/executes JS before rendering content. In **SSR**, the server renders full HTML per request (fast First Contentful Paint + SEO), then the client downloads JS to hydrate interactivity. In **SSG**, HTML is pre-rendered once at build time and served from a CDN.",
    language: "javascript",
    keyTakeaway: "CSR renders in browser; SSR renders HTML per request + hydrates; SSG pre-renders HTML at build time."
  },
  {
    id: "reactjs-hard-050",
    number: 50,
    topic: "RSC, SSR & Hydration",
    question: "What happens step-by-step during SSR Hydration (`hydrateRoot`)?",
    answer: "1. The server renders React components to HTML and sends it immediately to the browser for fast paint. 2. Browser loads the JS bundle. 3. `hydrateRoot(domNode, <App />)` runs React on the client, walks the existing DOM nodes instead of recreating them, verifies markup matches, attaches event listeners, and runs `useEffect`s to make the page interactive.",
    code: `import { hydrateRoot } from "react-dom/client";
hydrateRoot(document.getElementById("root"), <App />);`,
    language: "jsx",
    keyTakeaway: "`hydrateRoot` attaches React event handlers and state to existing server-rendered DOM nodes without recreating them."
  },
  {
    id: "reactjs-hard-051",
    number: 51,
    topic: "RSC, SSR & Hydration",
    question: "What causes a Hydration Mismatch error, and what are the most common culprits?",
    answer: "A hydration mismatch occurs when the HTML generated on the server differs from what React renders on the client's first pass. Common culprits: reading `typeof window !== 'undefined'` differently on server vs client, `Date.now()` / `Math.random()` / locale formatting differences (`toLocaleDateString()` without fixed locale/timezone), invalid HTML nesting (`<p>` inside `<p>`), or browser extensions injecting DOM nodes.",
    language: "javascript",
    keyTakeaway: "Server and initial client render must produce identical markup; defer browser-only values until after hydration."
  },
  {
    id: "reactjs-hard-052",
    number: 52,
    topic: "RSC, SSR & Hydration",
    question: "How do you fix a hydration mismatch for client-only values like `window.innerWidth` or user timezone?",
    answer: "Use a two-pass render: initialize state identically on server and first client render (e.g., `null` or placeholder), then update it inside `useEffect` (which never runs on the server and runs only after hydration), OR use `useSyncExternalStore` with an explicit `getServerSnapshot`.",
    code: `function ClientTime({ timestamp }) {
  const [formatted, setFormatted] = useState(null);
  useEffect(() => {
    setFormatted(new Date(timestamp).toLocaleString());
  }, [timestamp]);
  return <time>{formatted ?? "Loading..."}</time>;
}`,
    language: "jsx",
    keyTakeaway: "Keep initial client render identical to SSR, then populate browser-specific values in `useEffect` or `useSyncExternalStore`."
  },
  {
    id: "reactjs-hard-053",
    number: 53,
    topic: "RSC, SSR & Hydration",
    question: "When is `suppressHydrationWarning={true}` valid to use, and what are its limits?",
    answer: "`suppressHydrationWarning` silences hydration text mismatch warnings **only one level deep** on that specific element (e.g., `<time suppressHydrationWarning>{new Date().toLocaleTimeString()}</time>`). It does not fix mismatches in child components or mismatched HTML structure, and should never be slapped onto whole containers to hide real bugs.",
    code: `<time dateTime={isoDate} suppressHydrationWarning>
  {new Date(isoDate).toLocaleTimeString()}
</time>`,
    language: "jsx",
    keyTakeaway: "Use `suppressHydrationWarning` sparingly on single leaf elements like live timestamps, never to mask structural bugs."
  },
  {
    id: "reactjs-hard-054",
    number: 54,
    topic: "RSC, SSR & Hydration",
    question: "How do Streaming SSR (`renderToPipeableStream`) and Selective Hydration improve SSR performance?",
    answer: "Legacy `renderToString` forced the server to wait for ALL data before sending a single byte, and forced the client to download/hydrate the entire app before anything became interactive. With React 18+ Streaming SSR + `<Suspense>`, the server streams fast shell HTML immediately and streams slow `<Suspense>` chunks as they resolve, while **Selective Hydration** hydrates visible chunks independently and prioritizes whichever `<Suspense>` boundary the user clicks first!",
    language: "javascript",
    keyTakeaway: "Streaming SSR sends HTML incrementally, and Selective Hydration prioritizes interactive hydration where the user clicks."
  },
  {
    id: "reactjs-hard-055",
    number: 55,
    topic: "RSC, SSR & Hydration",
    question: "How do React Server Components (RSC) differ fundamentally from Traditional SSR?",
    answer: "Traditional SSR renders components on the server to HTML, but still ships *every* component's JavaScript bundle to the browser for hydration. **React Server Components** execute *only* on the server (or at build time), never hydrate on the client, and send zero component JS or server-only dependencies (DB clients, markdown parsers) to the browser—delivering a serialized RSC Payload instead.",
    language: "javascript",
    keyTakeaway: "SSR still ships component JS for hydration; RSCs run exclusively on the server with zero client bundle cost."
  },
  {
    id: "reactjs-hard-056",
    number: 56,
    topic: "RSC, SSR & Hydration",
    question: "What does the `\"use client\"` directive actually mean in React Server Components?",
    answer: "`\"use client\"` does NOT mean 'this component only runs in the browser'—Client Components still pre-render HTML during SSR! Instead, `\"use client\"` marks the **network/bundle boundary** between Server and Client modules: any file marked `\"use client\"` (and everything it imports) is included in the client JS bundle so it can use `useState`, `useEffect`, and DOM event handlers.",
    code: `"use client";
import { useState } from "react";

export function LikeButton({ initialCount }) {
  const [count, setCount] = useState(initialCount);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}`,
    language: "jsx",
    keyTakeaway: "`\"use client\"` defines the client bundle boundary for interactive components (which still SSR for initial HTML)."
  },
  {
    id: "reactjs-hard-057",
    number: 57,
    topic: "RSC, SSR & Hydration",
    question: "Why can't you import a Server Component directly into a `\"use client\"` file, and how do you compose them instead?",
    answer: "Everything imported by a `\"use client\"` module gets bundled for the browser, where server-only code (`fs`, DB queries) cannot run. Instead, pass a Server Component into a Client Component as `children` (or another JSX prop) from a parent Server Component—the Server Component renders on the server and passes serialized UI into the Client wrapper's slot.",
    code: `// ServerParent.jsx (Server Component)
import ModalClient from "./ModalClient"; // "use client"
import ServerDetails from "./ServerDetails"; // Server Component

export default function Page() {
  return (
    <ModalClient>
      <ServerDetails />
    </ModalClient>
  );
}`,
    language: "jsx",
    keyTakeaway: "Pass Server Components as `children`/props into Client Components rather than importing them inside `\"use client\"` files."
  },
  {
    id: "reactjs-hard-058",
    number: 58,
    topic: "RSC, SSR & Hydration",
    question: "What serialization constraints apply to props passed from a Server Component to a Client Component?",
    answer: "Props crossing the Server-to-Client boundary must be serializable across the network (RSC Flight format): primitives, plain objects, arrays, `Date`, `Map`/`Set`, typed arrays, JSX elements, and `\"use server\"` Server Function references are allowed; plain functions, class instances, symbols, and DOM nodes cannot be passed.",
    language: "javascript",
    keyTakeaway: "Props passed from Server Components to Client Components must be serializable—no plain functions or class instances."
  },
  {
    id: "reactjs-hard-059",
    number: 59,
    topic: "RSC, SSR & Hydration",
    question: "What is the `\"use server\"` directive, and how do Server Functions (Server Actions) work?",
    answer: "`\"use server\"` marks async functions that execute securely on the server and can be invoked directly by Client Components (via `<form action={fn}>` or an event handler). React/the framework compiles a POST RPC endpoint reference behind the scenes, letting mutations run on the server with database/secret access and return updated UI or state.",
    code: `// actions.js
"use server";
export async function createNote(formData) {
  await db.notes.insert({ title: formData.get("title") });
}`,
    language: "javascript",
    keyTakeaway: "`\"use server\"` exposes server-side async RPC endpoints callable safely from Client Components."
  },
  {
    id: "reactjs-hard-060",
    number: 60,
    topic: "RSC, SSR & Hydration",
    question: "How does `React.cache(fn)` help inside React Server Components?",
    answer: "`cache(fn)` memoizes the return value of a data-fetching function **for the duration of a single server render request**. If multiple Server Components in the same request call `getUser(id)` independently, `cache` deduplicates them to one DB/fetch call without leaking cached data across different users' requests.",
    code: `import { cache } from "react";

export const getUser = cache(async (id) => {
  return await db.users.findUnique({ where: { id } });
});`,
    language: "javascript",
    keyTakeaway: "`React.cache` deduplicates identical async data calls per server request without cross-request data leaks."
  },
  {
    id: "reactjs-hard-061",
    number: 61,
    topic: "RSC, SSR & Hydration",
    question: "Why are module-level mutable variables dangerous in SSR and RSC Node.js servers?",
    answer: "On a long-running Node.js SSR server, module-level variables (like a global `let currentUser` or global Redux store singleton) persist across **all concurrent user requests**. Storing per-user data in module scope can leak User A's session data into User B's rendered HTML. Always instantiate per-request state inside the request handler.",
    language: "javascript",
    keyTakeaway: "Never store per-request or user-specific state in module-level globals on an SSR server."
  },
  {
    id: "reactjs-hard-062",
    number: 62,
    topic: "RSC, SSR & Hydration",
    question: "How does streaming RSC payloads with `<Suspense>` + `use()` avoid blocking server rendering?",
    answer: "A Server Component can initiate a slow database Promise without `await`ing it, pass that Promise down to a Client Component wrapped in `<Suspense>`, and let the Client Component unwrap it with `use(promise)`. The server streams the rest of the page immediately and streams the resolved Promise data when ready.",
    code: `// Server Component
export default function Page() {
  const statsPromise = fetchSlowStats(); // Not awaited here!
  return (
    <Suspense fallback={<Skeleton />}>
      <StatsPanel statsPromise={statsPromise} />
    </Suspense>
  );
}`,
    language: "jsx",
    keyTakeaway: "Pass un-awaited Promises from Server Components into `<Suspense>` + `use()` to stream slow sections non-blockingly."
  },
  {
    id: "reactjs-hard-063",
    number: 63,
    topic: "RSC, SSR & Hydration",
    question: "Which React hooks and APIs are unavailable inside React Server Components?",
    answer: "Because RSCs render once on the server without client interactivity or lifecycle, they cannot use `useState`, `useReducer`, `useEffect`, `useLayoutEffect`, `useRef`, `useContext`/`createContext`, or browser globals (`window`, `document`, `localStorage`). They CAN be `async` functions and await promises directly.",
    language: "javascript",
    keyTakeaway: "RSCs can `async/await` directly but cannot use interactive hooks (`useState`, `useEffect`, `useContext`) or browser APIs."
  },
  {
    id: "reactjs-hard-064",
    number: 64,
    topic: "RSC, SSR & Hydration",
    question: "How do you prevent accidental import of server secrets into Client bundles in RSC apps?",
    answer: "Use the `server-only` marker package (`import 'server-only'`) at the top of modules accessing DB credentials or private API keys. If a Client Component accidentally imports that module, the bundler immediately fails the build instead of leaking secrets into browser JS.",
    code: `// lib/db.js
import "server-only";

export async function getSecretOrders() {
  return db.query("SELECT * FROM orders", { apiKey: process.env.SECRET_KEY });
}`,
    language: "javascript",
    keyTakeaway: "Add `import 'server-only'` to sensitive server modules to cause a build error if imported by Client Components."
  },
  {
    id: "reactjs-hard-065",
    number: 65,
    topic: "RSC, SSR & Hydration",
    question: "How does React 19 improve `<title>`, `<meta>`, and `<link>` document metadata handling?",
    answer: "React 19 natively supports rendering `<title>`, `<meta>`, and `<link>` tags anywhere inside React components; React automatically hoists them into the document `<head>` during both SSR streaming and client rendering, and manages `<link rel='stylesheet' precedence='...'>` ordering.",
    code: `function BlogPost({ post }) {
  return (
    <article>
      <title>{post.title}</title>
      <meta name="description" content={post.summary} />
      <h1>{post.title}</h1>
    </article>
  );
}`,
    language: "jsx",
    keyTakeaway: "React 19 automatically hoists `<title>`, `<meta>`, and `<link>` tags rendered in components into `<head>`."
  },
  {
    id: "reactjs-hard-066",
    number: 66,
    topic: "RSC, SSR & Hydration",
    question: "How does `renderToPipeableStream` handle bots/crawlers vs human browsers in Streaming SSR?",
    answer: "`renderToPipeableStream` exposes `onShellReady` (fires as soon as the outer non-suspending shell is ready—ideal for human users so streaming starts fast) and `onAllReady` (fires only after all `<Suspense>` boundaries resolve—ideal for SEO crawlers or static generation).",
    code: `const { pipe } = renderToPipeableStream(<App />, {
  onShellReady() {
    if (!isBot) pipe(res);
  },
  onAllReady() {
    if (isBot) pipe(res);
  }
});`,
    language: "javascript",
    keyTakeaway: "Stream immediately on `onShellReady` for users; wait for `onAllReady` when serving crawlers or generating static HTML."
  },
  {
    id: "reactjs-hard-067",
    number: 67,
    topic: "RSC, SSR & Hydration",
    question: "What happens if an error is thrown inside a `<Suspense>` boundary during Streaming SSR?",
    answer: "React catches it on the server, emits a fallback template in the stream, and sends failure metadata to the client so the nearest client-side `<ErrorBoundary>` recovers and renders its fallback UI—keeping the rest of the streamed page intact.",
    language: "javascript",
    keyTakeaway: "Streaming SSR isolates failures inside `<Suspense>` so Error Boundaries can recover on the client without crashing the whole response."
  },
  {
    id: "reactjs-hard-068",
    number: 68,
    topic: "RSC, SSR & Hydration",
    question: "Why does `useSyncExternalStore` require a third `getServerSnapshot` argument when used in SSR?",
    answer: "Without `getServerSnapshot`, React doesn't know what snapshot value to use on the server (where browser APIs like `window.matchMedia` don't exist) or during hydration, and throws an error. Providing `getServerSnapshot` ensures deterministic initial HTML matching hydration.",
    language: "javascript",
    keyTakeaway: "Always supply `getServerSnapshot` to `useSyncExternalStore` in SSR/Next.js apps for consistent hydration."
  },
  {
    id: "reactjs-hard-069",
    number: 69,
    topic: "RSC, SSR & Hydration",
    question: "What is the 'Client Reference' in React Server Components?",
    answer: "When a Server Component renders a `\"use client\"` component, the server does not execute the Client Component inside the RSC payload itself; it inserts a serialized Client Reference marker (`moduleId` + `props`) telling the browser which JS chunk to load and hydrate at that slot.",
    language: "javascript",
    keyTakeaway: "Server Components emit Client Reference placeholders for `\"use client\"` boundaries in the RSC payload."
  },
  {
    id: "reactjs-hard-070",
    number: 70,
    topic: "RSC, SSR & Hydration",
    question: "How do RSCs eliminate client-server data-fetching waterfalls?",
    answer: "In CSR, JS must download -> render parent -> fetch parent -> render child -> fetch child over multiple client round-trips. RSCs fetch data right next to the database on the server in parallel and stream the resolved component tree down in a single round-trip.",
    language: "javascript",
    keyTakeaway: "RSCs colocate data fetching on the server next to data sources, removing multi-round-trip client waterfalls."
  },
  {
    id: "reactjs-hard-071",
    number: 71,
    topic: "Advanced Patterns & Architecture",
    question: "How does the Compound Components pattern work in React, and why use Context inside it?",
    answer: "Compound Components (like `<Tabs>`, `<Tabs.List>`, `<Tabs.Tab>`, `<Tabs.Panel>`) share implicit state through a private Context owned by the root `<Tabs>` component. Consumers compose subcomponents freely in any layout markup without passing `activeTab` and `setActiveTab` props to every subcomponent manually.",
    code: `const TabsContext = createContext(null);

function Tabs({ defaultTab, children }) {
  const [active, setActive] = useState(defaultTab);
  return <TabsContext value={{ active, setActive }}>{children}</TabsContext>;
}
Tabs.Tab = function Tab({ id, children }) {
  const { active, setActive } = useContext(TabsContext);
  return <button aria-selected={active === id} onClick={() => setActive(id)}>{children}</button>;
};`,
    language: "jsx",
    keyTakeaway: "Compound components pair composable subcomponents with internal Context for flexible, low-boilerplate APIs."
  },
  {
    id: "reactjs-hard-072",
    number: 72,
    topic: "Advanced Patterns & Architecture",
    question: "Why is `React.cloneElement` discouraged in modern React, and what are the better alternatives?",
    answer: "`cloneElement` is fragile: it hides where props come from, fails if the child is wrapped in another component or Fragment, breaks RSC boundaries, and loses TypeScript safety. Prefer passing explicit data via **Context** (for compound components) or **render props** (`renderItem={(props) => ...}`).",
    code: `// Prefer explicit render prop over React.cloneElement:
<List items={users} renderItem={(user, { isSelected }) => (
  <UserRow key={user.id} user={user} selected={isSelected} />
)} />`,
    language: "jsx",
    keyTakeaway: "Replace `cloneElement` with Context or render props for explicit, composable data flow."
  },
  {
    id: "reactjs-hard-073",
    number: 73,
    topic: "Advanced Patterns & Architecture",
    question: "When is the Render Props pattern still uniquely useful even in the era of Hooks?",
    answer: "Render props remain ideal when a library manages complex UI mechanics or virtualization (like `@tanstack/react-virtual` or drag-and-drop lists) and wants the caller to control exact JSX rendering per item or inject dynamic row props/styles cleanly.",
    code: `<VirtualList
  items={rows}
  renderRow={(item, style) => <div key={item.id} style={style}>{item.name}</div>}
/>`,
    language: "jsx",
    keyTakeaway: "Render props still shine for inversion-of-control UI rendering in virtualization and headless components."
  },
  {
    id: "reactjs-hard-074",
    number: 74,
    topic: "Advanced Patterns & Architecture",
    question: "What is the Controlled + Uncontrolled hybrid pattern (`useControllableState`) in UI component libraries?",
    answer: "Design-system components (like `<Accordion>` or `<Dialog>`) often support both uncontrolled usage (`defaultOpen={true}`) and controlled usage (`open={isOpen} onOpenChange={setIsOpen}`). Internally, check `const isControlled = value !== undefined`: if controlled, read `value` and call `onChange`; otherwise read internal `useState` and call both.",
    code: `function useControllable(controlledVal, defaultVal, onChange) {
  const [internal, setInternal] = useState(defaultVal);
  const isControlled = controlledVal !== undefined;
  const value = isControlled ? controlledVal : internal;
  const setValue = (next) => {
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };
  return [value, setValue];
}`,
    language: "javascript",
    keyTakeaway: "Check `controlledProp !== undefined` to seamlessly support both controlled and uncontrolled consumers."
  },
  {
    id: "reactjs-hard-075",
    number: 75,
    topic: "Advanced Patterns & Architecture",
    question: "What is the State Reducer pattern (Inversion of Control) for reusable hooks/components?",
    answer: "Instead of adding dozens of boolean props for edge cases, a reusable hook accepts an optional custom `stateReducer(state, action)` parameter (defaulting to the library's built-in reducer). Consumers intercept specific actions (e.g., capping max clicks or preventing close) and modify the resulting state cleanly.",
    code: `function useToggle({ reducer = defaultReducer } = {}) {
  const [state, dispatch] = useReducer(reducer, { on: false });
  return { on: state.on, toggle: () => dispatch({ type: "TOGGLE" }) };
}`,
    language: "javascript",
    keyTakeaway: "The State Reducer pattern gives consumers fine-grained behavioral override without prop bloat."
  },
  {
    id: "reactjs-hard-076",
    number: 76,
    topic: "Advanced Patterns & Architecture",
    question: "What is the Prop Getters pattern used in headless UI libraries?",
    answer: "A headless hook returns helper functions like `getToggleProps({ onClick })` and `getMenuProps()` that merge required accessibility attributes (`aria-expanded`, `role`, `id`) and internal event handlers with any custom props/handlers passed by the consumer.",
    code: `function getToggleProps({ onClick, ...userProps } = {}) {
  return {
    "aria-expanded": isOpen,
    onClick: (e) => { onClick?.(e); toggle(); },
    ...userProps
  };
}`,
    language: "javascript",
    keyTakeaway: "Prop Getters compose accessibility attributes and chained event handlers safely in headless UI hooks."
  },
  {
    id: "reactjs-hard-077",
    number: 77,
    topic: "Advanced Patterns & Architecture",
    question: "What pitfalls occur when building Polymorphic Components (`as=\"a\"` or `as={Link}`)?",
    answer: "Polymorphic components must: (1) assign the `as` prop to a PascalCase variable (`const Component = as || 'button'`), (2) forward `ref` correctly to the underlying element, (3) avoid spreading custom styling props onto native HTML tags, and (4) manage complex TypeScript generic prop inference if typed.",
    code: `function Text({ as: Component = "p", ref, children, ...props }) {
  return <Component ref={ref} {...props}>{children}</Component>;
}`,
    language: "jsx",
    keyTakeaway: "Assign `as` to a capitalized variable, forward refs, and avoid leaking custom props to DOM nodes."
  },
  {
    id: "reactjs-hard-078",
    number: 78,
    topic: "Advanced Patterns & Architecture",
    question: "What caveats must Higher-Order Components (HOCs) still handle when maintained in older codebases?",
    answer: "HOCs must: (1) pass through unrelated props to the wrapped component, (2) forward `ref`s (`forwardRef` in React 18), (3) copy non-React static methods if needed (`hoist-non-react-statics`), (4) set a descriptive `displayName` (`WithAuth(Profile)`) for DevTools, and (5) never invoke the HOC inside `render`.",
    code: `function withAuth(Wrapped) {
  function WithAuth(props) {
    return <Wrapped {...props} />;
  }
  WithAuth.displayName = \`WithAuth(\${Wrapped.displayName || Wrapped.name})\`;
  return WithAuth;
}`,
    language: "jsx",
    keyTakeaway: "HOCs require `displayName`, prop pass-through, ref forwarding, and top-level invocation."
  },
  {
    id: "reactjs-hard-079",
    number: 79,
    topic: "Advanced Patterns & Architecture",
    question: "How can React Context act as a lightweight Dependency Injection (DI) container?",
    answer: "Providing services (like an API client, logger, analytics tracker, or clock) via Context lets components consume `useServices().api` instead of hardcoding `import api from './api'`. In tests or Storybook, you swap in a mock service Provider without fragile module mocking.",
    language: "javascript",
    keyTakeaway: "Injecting clients/services through Context decouples UI components from concrete implementations for easier testing."
  },
  {
    id: "reactjs-hard-080",
    number: 80,
    topic: "Advanced Patterns & Architecture",
    question: "How do you prevent 'prop collision' or unexpected overrides in the `asChild` / Slot pattern?",
    answer: "In Radix-style `Slot` composition (`<Dialog.Trigger asChild><Button /></Dialog.Trigger>`), merging props must combine `className` strings, merge `style` objects, chain both `onClick` handlers in sequence, and merge `ref`s rather than letting one overwrite the other.",
    code: `// Merging handlers in a Slot helper:
onClick: (e) => {
  childProps.onClick?.(e);
  slotProps.onClick?.(e);
}`,
    language: "javascript",
    keyTakeaway: "Slot merging must compose event handlers, `className`, `style`, and `ref`s rather than overwriting them."
  },
  {
    id: "reactjs-hard-081",
    number: 81,
    topic: "Advanced Patterns & Architecture",
    question: "How do multiple isolated React roots (e.g., micro-frontends on one page) share state cleanly?",
    answer: "Since React Context cannot cross separate `createRoot` boundaries, share cross-root state via an external framework-agnostic store (Zustand vanilla store, Redux store, or browser `CustomEvent` / `BroadcastChannel`) subscribed in each root with `useSyncExternalStore`.",
    language: "javascript",
    keyTakeaway: "Bridge separate `createRoot` trees using an external store subscribed via `useSyncExternalStore`."
  },
  {
    id: "reactjs-hard-082",
    number: 82,
    topic: "Advanced Patterns & Architecture",
    question: "Why should you warn or enforce an invariant if a controlled component switches to uncontrolled (or vice versa) mid-lifecycle?",
    answer: "Switching from `value={undefined}` to `value=\"abc\"` (or vice versa) breaks component expectations and React's own DOM input warnings. Explicitly warn in dev when `isControlled` changes between renders so bugs are caught immediately.",
    language: "javascript",
    keyTakeaway: "Keep controlled vs uncontrolled mode constant for the entire mounted lifetime of an input or widget."
  },
  {
    id: "reactjs-hard-083",
    number: 83,
    topic: "Advanced Patterns & Architecture",
    question: "How do you design resilient nested Error Boundaries + Suspense for a dashboard layout?",
    answer: "Place a global fallback `ErrorBoundary` at the app root, route-level `ErrorBoundary` + `Suspense` around pages, and widget-level `ErrorBoundary` + `Suspense` around non-critical panels (e.g., recommendations widget) so one failing chart doesn't break the whole dashboard.",
    code: `<PageLayout>
  <ErrorBoundary fallback={<WidgetError />}>
    <Suspense fallback={<WidgetSkeleton />}>
      <RecommendationsWidget />
    </Suspense>
  </ErrorBoundary>
</PageLayout>`,
    language: "jsx",
    keyTakeaway: "Layer Error Boundaries and Suspense at app, route, and widget levels to isolate failures."
  },
  {
    id: "reactjs-hard-084",
    number: 84,
    topic: "Advanced Patterns & Architecture",
    question: "What is the 'Roving TabIndex' accessibility pattern for custom toolbars, menus, or tab lists?",
    answer: "In composite widgets (like a `<TabList>` or `<Toolbar>`), only the currently active item has `tabIndex={0}` while all other items have `tabIndex={-1}`; arrow keys move focus and update which item gets `tabIndex={0}`. This lets users `Tab` cleanly into and out of the entire widget in one stop.",
    code: `tabs.map((tab, i) => (
  <button
    key={tab.id}
    role="tab"
    tabIndex={i === activeIndex ? 0 : -1}
    onKeyDown={handleArrowKeys}
  >
    {tab.label}
  </button>
))`,
    language: "jsx",
    keyTakeaway: "Use `tabIndex={0}` on one active item and `tabIndex={-1}` on siblings, navigating internally with arrow keys."
  },
  {
    id: "reactjs-hard-085",
    number: 85,
    topic: "Performance, Security & Testing",
    question: "What metrics does `<React.Profiler id=\"...\" onRender={...}>` provide?",
    answer: "`onRender(id, phase, actualDuration, baseDuration, startTime, commitTime)` reports whether the render was `'mount'`, `'update'`, or `'nested-update'`, `actualDuration` (time spent rendering this commit including memoization hits), and `baseDuration` (estimated worst-case render time without memoization).",
    code: `<Profiler
  id="DataGrid"
  onRender={(id, phase, actualDuration, baseDuration) => {
    analytics.trackRender({ id, phase, actualDuration, baseDuration });
  }}
>
  <DataGrid rows={rows} />
</Profiler>`,
    language: "jsx",
    keyTakeaway: "Compare `actualDuration` vs `baseDuration` in `<Profiler>` to measure memoization effectiveness in real renders."
  },
  {
    id: "reactjs-hard-086",
    number: 86,
    topic: "Performance, Security & Testing",
    question: "How does list virtualization (windowing) solve rendering 10,000+ rows in React?",
    answer: "Even with `React.memo`, creating 10,000 DOM nodes overwhelms browser layout and memory. Virtualization libraries (`@tanstack/react-virtual`, `react-window`) calculate which rows intersect the scroll viewport and mount only ~20 visible DOM nodes plus a small overscan buffer, translating them smoothly as the user scrolls.",
    code: `const rowVirtualizer = useVirtualizer({
  count: 10000,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 40,
});`,
    language: "javascript",
    keyTakeaway: "Virtualization renders only the visible viewport slice of large lists, keeping DOM size constant O(1)."
  },
  {
    id: "reactjs-hard-087",
    number: 87,
    topic: "Performance, Security & Testing",
    question: "How can you prevent Context consumers from re-rendering when an unrelated slice of a large store changes?",
    answer: "Because standard `useContext` has no selector mechanism, either: (1) split the context into smaller contexts by domain/update rate, (2) split the consumer into a wrapper reading Context + a `React.memo` inner view receiving only the needed primitive slice, or (3) store data externally and subscribe to slices via `useSyncExternalStore` (like Zustand).",
    code: `// Wrapper reads context; MemoInner bails out unless user.name changed!
function UserNameBadge() {
  const { user } = useAppContext();
  return <MemoBadge name={user.name} />;
}`,
    language: "jsx",
    keyTakeaway: "Bypass Context's lack of selectors by splitting contexts, wrapping leaf views in `React.memo`, or using `useSyncExternalStore`."
  },
  {
    id: "reactjs-hard-088",
    number: 88,
    topic: "Performance, Security & Testing",
    question: "What are the most common causes of memory leaks in React SPAs?",
    answer: "1. Unremoved `window`/`document` event listeners or `ResizeObserver`/`IntersectionObserver`. 2. Uncancelled `setInterval` or open WebSocket connections on unmount. 3. Module-level caches/arrays growing unboundedly. 4. Detached DOM nodes kept alive inside long-lived closures or refs after unmount.",
    language: "javascript",
    keyTakeaway: "Always clean up listeners, timers, observers, sockets, and abortable requests in `useEffect` cleanup."
  },
  {
    id: "reactjs-hard-089",
    number: 89,
    topic: "Performance, Security & Testing",
    question: "What is layout thrashing (forced synchronous reflow) in React, and how do you avoid it?",
    answer: "Interleaving DOM style writes and geometric reads (`el.style.width = ...; const h = el.offsetHeight;`) inside loops or `useLayoutEffect` forces the browser to recalculate layout synchronously multiple times per frame. Batch all DOM reads first, then batch all writes (or rely on CSS/transforms).",
    code: `// Batch reads first, then writes (avoids N forced reflows)
const heights = els.map(el => el.offsetHeight);
els.forEach((el, i) => { el.style.minHeight = \`\${heights[i]}px\`; });`,
    language: "javascript",
    keyTakeaway: "Batch DOM measurements before DOM writes so the browser computes layout at most once per frame."
  },
  {
    id: "reactjs-hard-090",
    number: 90,
    topic: "Performance, Security & Testing",
    question: "Why can barrel files (`index.js` re-exporting 50 components) hurt React bundle size and dev speed?",
    answer: "Importing `{ Button } from './components'` often forces bundlers or test runners (especially with side-effectful modules or CJS packages) to parse and execute all 50 re-exported files, bloating dev startup, slowing HMR/Vitest, and sometimes defeating tree shaking. Prefer direct imports (`./components/Button`).",
    language: "javascript",
    keyTakeaway: "Avoid huge barrel `index.js` files when tree-shaking or dev/test startup speed suffers; import modules directly."
  },
  {
    id: "reactjs-hard-091",
    number: 91,
    topic: "Performance, Security & Testing",
    question: "When does Concurrent React (`useTransition`) NOT help performance, and when should you use Web Workers instead?",
    answer: "Concurrent React yields only *between* component fiber units of work (~5ms). If a **single component** runs a synchronous 400ms CPU loop (like parsing huge CSVs, image filters, or complex graph layout), React cannot interrupt inside that single function call. Offload heavy pure computation to a **Web Worker**.",
    language: "javascript",
    keyTakeaway: "React can only yield between components; move single-task heavy CPU loops to a Web Worker."
  },
  {
    id: "reactjs-hard-092",
    number: 92,
    topic: "Performance, Security & Testing",
    question: "What rules of React can break the React Compiler (`babel-plugin-react-compiler`) if violated?",
    answer: "React Compiler assumes code follows the Rules of React: components/hooks are pure, props and state values are **never mutated** after creation (even before returning JSX), hooks are never called conditionally or passed as normal functions, and `ref.current` is not read/written during render.",
    language: "javascript",
    keyTakeaway: "React Compiler requires strict immutability of props/state, pure renders, and standard Rules of Hooks."
  },
  {
    id: "reactjs-hard-093",
    number: 93,
    topic: "Performance, Security & Testing",
    question: "Does React's automatic JSX escaping protect against `<a href={userWebsite}>Profile</a>` XSS?",
    answer: "No! React escapes text content, NOT URL schemes inside `href` or `src` attributes. If a malicious user submits `javascript:alert(document.cookie)`, clicking that `<a href={...}>` executes arbitrary JavaScript in React 18 (React 19 blocks `javascript:` URLs in many cases, or logs/errors, but you should always explicitly validate allowed protocols like `https:`/`http:` using `new URL()`).",
    code: `function safeUrl(raw) {
  try {
    const u = new URL(raw);
    return u.protocol === "https:" || u.protocol === "http:" ? u.href : "#";
  } catch {
    return "#";
  }
}`,
    language: "javascript",
    keyTakeaway: "JSX escaping does not sanitize URL protocols—always validate `http:`/`https:` before rendering user-supplied `href`s."
  },
  {
    id: "reactjs-hard-094",
    number: 94,
    topic: "Performance, Security & Testing",
    question: "What security risk exists when spreading untrusted JSON props (`<div {...serverJson} />`)?",
    answer: "If an attacker controls keys in `serverJson`, they could inject `dangerouslySetInnerHTML: { __html: '<script>...' }`, event handlers, or unexpected DOM attributes. Always validate and pick explicit props instead of spreading unvalidated external objects into JSX.",
    language: "jsx",
    keyTakeaway: "Never spread untrusted external JSON objects onto JSX elements (`dangerouslySetInnerHTML` injection risk)."
  },
  {
    id: "reactjs-hard-095",
    number: 95,
    topic: "Performance, Security & Testing",
    question: "How do you safely render user-authored HTML or Markdown in React?",
    answer: "Prefer rendering Markdown into safe React elements via AST libraries like `react-markdown` (without raw HTML plugins). If you must pass raw HTML to `dangerouslySetInnerHTML`, sanitize it first through a battle-tested HTML sanitizer like `DOMPurify.sanitize(dirtyHtml)`.",
    language: "javascript",
    keyTakeaway: "Use AST Markdown renderers or sanitize raw HTML with `DOMPurify` before using `dangerouslySetInnerHTML`."
  },
  {
    id: "reactjs-hard-096",
    number: 96,
    topic: "Performance, Security & Testing",
    question: "What causes the `Warning: An update to Component inside a test was not wrapped in act(...)` message?",
    answer: "`act(...)` tells React to flush all pending state updates, effects, and microtasks before your test runs assertions. The warning appears when an async operation (e.g., a resolved `fetch` promise or `setTimeout` inside `useEffect`) calls `setState` *after* the test moved on outside `act`. Fix it by awaiting UI updates with `findBy*` or `waitFor`, or using `userEvent`.",
    code: `render(<UserProfile id={1} />);
// Awaits async fetch + state update cleanly inside RTL's act wrapper:
expect(await screen.findByText("Ada Lovelace")).toBeInTheDocument();`,
    language: "javascript",
    keyTakeaway: "Use `await screen.findBy*` or `waitFor` so async state updates flush inside `act()` before assertions."
  },
  {
    id: "reactjs-hard-097",
    number: 97,
    topic: "Performance, Security & Testing",
    question: "How do you distinguish between the 'Too many re-renders' error vs a `useEffect` infinite loop?",
    answer: "'Too many re-renders' happens synchronously **during render** (e.g., calling `setCount(1)` directly in the component body or `onClick={setCount(1)}` without an arrow wrapper), hitting React's ~50 nested render limit immediately. A `useEffect` infinite loop commits DOM changes on every tick and continuously re-triggers `useEffect` after paint.",
    language: "javascript",
    keyTakeaway: "'Too many re-renders' is a synchronous render-time `setState` call; effect loops happen post-commit in `useEffect`."
  },
  {
    id: "reactjs-hard-098",
    number: 98,
    topic: "Performance, Security & Testing",
    question: "Why can React animations/CSS transitions break if a list uses array `index` as `key`?",
    answer: "When you prepend or delete an item in a keyed-by-index list, React reuses the DOM node at index `0` for the new item and deletes the trailing DOM node at the end. CSS transitions trigger on the wrong elements or fail to animate the inserted/removed element cleanly. Stable entity IDs move/remove the exact DOM node.",
    language: "javascript",
    keyTakeaway: "Animations and CSS transitions require stable entity `key`s so the right DOM nodes mount, move, and exit."
  },
  {
    id: "reactjs-hard-099",
    number: 99,
    topic: "Performance, Security & Testing",
    question: "What happens if a component throws a Promise (other than via React 19 `use()`) vs throws an Error?",
    answer: "Internally, React's `<Suspense>` works by catching thrown Promises (thenables) emitted by Suspense-enabled data libraries or `React.lazy` during render, suspending that subtree until the Promise settles, whereas thrown `Error` instances (and rejected Suspense promises) propagate to the nearest `<ErrorBoundary>`. Application code should never throw raw Promises manually—use `React.lazy`, `use()`, or Suspense libraries.",
    language: "javascript",
    keyTakeaway: "Suspense catches thrown Promises to pause rendering; Error Boundaries catch thrown Errors and rejected promises."
  },
  {
    id: "reactjs-hard-100",
    number: 100,
    topic: "Performance, Security & Testing",
    question: "How does `useEffectEvent` (experimental/React 19.2 concept & ref-callback pattern) solve non-reactive logic inside `useEffect`?",
    answer: "Often an effect should re-run when `roomId` changes, yet also read the latest `theme` or `onMessage` callback without reconnecting the chat room whenever `theme` changes. `useEffectEvent` (or storing the callback in a ref synced via `useLayoutEffect`) extracts non-reactive reads out of the effect's dependency array without stale closures.",
    code: `// Ref-based equivalent of Effect Event
function useLatestCallback(fn) {
  const ref = useRef(fn);
  useLayoutEffect(() => { ref.current = fn; });
  return useCallback((...args) => ref.current(...args), []);
}`,
    language: "javascript",
    keyTakeaway: "Separate reactive synchronization triggers from non-reactive callbacks read inside effects."
  },
  {
    id: "reactjs-hard-101",
    number: 101,
    topic: "Performance, Security & Testing",
    question: "How does React's `renderToString` vs `renderToStaticMarkup` differ?",
    answer: "`renderToString` includes React hydration markers (`<!--$-->`, etc.) so `hydrateRoot` can attach interactivity on the client. `renderToStaticMarkup` strips React's internal hydration attributes to produce minimal static HTML—ideal for generating emails or static PDFs, not interactive hydrated apps.",
    language: "javascript",
    keyTakeaway: "Use `renderToStaticMarkup` only for non-interactive HTML like emails; hydrated apps require streaming SSR or `renderToString`."
  },
  {
    id: "reactjs-hard-102",
    number: 102,
    topic: "Performance, Security & Testing",
    question: "How do you optimize heavy third-party library bundles (e.g., charting, PDF, syntax highlighting) in React?",
    answer: "Combine `React.lazy(() => import('./HeavyChart'))` with `<Suspense>` so the library is excluded from the initial JS bundle and loaded only when that tab/route mounts, and use named dynamic imports (`import('lucide-react')` or direct icon paths) that tree-shake unused modules.",
    language: "javascript",
    keyTakeaway: "Split heavy third-party components via `React.lazy` so initial page load stays fast."
  },
  {
    id: "reactjs-hard-103",
    number: 103,
    topic: "Performance, Security & Testing",
    question: "Why does `setState` inside `useLayoutEffect` run synchronously before paint, and what is the risk if done unconditionally?",
    answer: "Updating state inside `useLayoutEffect` forces React to synchronously re-render and commit the second pass *before* the browser paints frame 1. While useful for layout correction (like tooltip positioning), doing heavy work or looping updates in `useLayoutEffect` freezes browser painting and blocks user interactions.",
    language: "javascript",
    keyTakeaway: "Keep `useLayoutEffect` fast and guarded—synchronous re-renders inside it block browser painting."
  },
  {
    id: "reactjs-hard-104",
    number: 104,
    topic: "Performance, Security & Testing",
    question: "How do you test `React.lazy` + `<Suspense>` components reliably in unit/integration tests?",
    answer: "Render the component wrapped in `<Suspense fallback={<div>Loading</div>}>` and use `await screen.findBy...` (which polls inside `act()` until the dynamic `import()` resolves and the lazy component renders) rather than synchronous `getBy...` assertions.",
    code: `render(
  <Suspense fallback={<span>Loading...</span>}>
    <LazySettings />
  </Suspense>
);
expect(screen.getByText("Loading...")).toBeInTheDocument();
expect(await screen.findByRole("heading", { name: "Settings" })).toBeInTheDocument();`,
    language: "jsx",
    keyTakeaway: "Assert the Suspense fallback synchronously with `getBy*`, then await the lazy module with `findBy*`."
  },
  {
    id: "reactjs-hard-105",
    number: 105,
    topic: "Performance, Security & Testing",
    question: "What is React's `queueMicrotask` vs `setState` batching behavior in React 18+?",
    answer: "React 18+ schedules a microtask (`Promise.resolve().then(...)` or `queueMicrotask`) to flush batched updates produced outside synchronous React event boundaries (or at the end of a microtask/macrotask). Multiple `setState` calls inside the same `setTimeout` or `Promise.then` block coalesce into one render at the end of that task.",
    language: "javascript",
    keyTakeaway: "React 18+ coalesces all `setState` calls within the same synchronous task or microtask into a single render."
  }
];
