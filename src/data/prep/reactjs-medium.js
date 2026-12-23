export const QUESTIONS = [
  {
    id: "reactjs-medium-001",
    number: 1,
    topic: "useRef & Refs",
    question: "What are the two primary use cases for `useRef` in React?",
    answer: "1. **Accessing DOM nodes imperatively** (e.g., focusing an `<input>`, scrolling an element into view, measuring dimensions, or playing `<video>`). 2. **Storing a mutable value across re-renders** (such as timer IDs, previous values, or WebSocket instances) whose changes should NOT trigger a re-render.",
    code: `function TextInputWithFocus() {
  const inputRef = useRef(null);
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current?.focus()}>Focus</button>
    </>
  );
}`,
    language: "jsx",
    keyTakeaway: "`useRef` gives you a persistent `{ current }` container for DOM access or non-rendering mutable values."
  },
  {
    id: "reactjs-medium-002",
    number: 2,
    topic: "useRef & Refs",
    question: "How does `useRef` differ from `useState`?",
    answer: "Updating `useState` via its setter is asynchronous (queued) and schedules a re-render, and its value stays constant within a single render snapshot. Mutating `ref.current` is synchronous (readable immediately), persists across renders, and never triggers a re-render.",
    language: "javascript",
    keyTakeaway: "Use `useState` for data shown in the UI; use `useRef` for data that must persist without re-rendering."
  },
  {
    id: "reactjs-medium-003",
    number: 3,
    topic: "useRef & Refs",
    question: "Why is `ref.current` initially `null` during the first render when attached to a JSX element?",
    answer: "During the render phase, React only creates Virtual DOM elements—the real DOM nodes haven't been created or mounted yet. React assigns the DOM node to `ref.current` during the **commit phase** (right before `useLayoutEffect` and `useEffect`), and resets it back to `null` when unmounted.",
    language: "javascript",
    keyTakeaway: "DOM refs are populated after commit; access `ref.current` in event handlers or effects, not during render."
  },
  {
    id: "reactjs-medium-004",
    number: 4,
    topic: "useRef & Refs",
    question: "Why use `useRef` instead of a plain `let` variable inside a component or outside the component?",
    answer: "A plain `let` variable inside the component body resets on every re-render. A module-level variable outside the component is shared across *all* instances of that component (and across requests in SSR!). `useRef` scopes the mutable box uniquely to each mounted component instance.",
    language: "javascript",
    keyTakeaway: "`useRef` provides per-instance persistence across renders, unlike local `let` (resets) or module globals (shared)."
  },
  {
    id: "reactjs-medium-005",
    number: 5,
    topic: "useRef & Refs",
    question: "How does passing a `ref` to a custom component work in React 18 (`forwardRef`) vs React 19?",
    answer: "In React 18 and earlier, `ref` was a reserved prop not passed inside `props`, so custom components had to wrap themselves in `React.forwardRef((props, ref) => ...)`. In **React 19**, function components receive `ref` directly as a regular prop, deprecating `forwardRef`.",
    code: `// React 18
const Input18 = forwardRef(function Input18(props, ref) {
  return <input ref={ref} {...props} />;
});

// React 19
function Input19({ ref, ...props }) {
  return <input ref={ref} {...props} />;
}`,
    language: "jsx",
    keyTakeaway: "React 18 requires `forwardRef` to pass refs into custom components; React 19 passes `ref` as a normal prop."
  },
  {
    id: "reactjs-medium-006",
    number: 6,
    topic: "useRef & Refs",
    question: "What is `useImperativeHandle`, and when should you use it?",
    answer: "`useImperativeHandle(ref, createHandle, deps)` customizes the instance value exposed to a parent ref. Instead of exposing the entire underlying DOM node (allowing parents to mutate styles or attributes arbitrarily), you expose only a controlled API like `{ focus, reset }`.",
    code: `function CustomInput({ ref }) {
  const realInputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focus() { realInputRef.current?.focus(); },
    clear() { if (realInputRef.current) realInputRef.current.value = ""; }
  }), []);

  return <input ref={realInputRef} />;
}`,
    language: "jsx",
    keyTakeaway: "Use `useImperativeHandle` to expose a minimal, safe imperative API instead of the raw DOM element."
  },
  {
    id: "reactjs-medium-007",
    number: 7,
    topic: "useRef & Refs",
    question: "What is a callback ref, and when is it better than `useRef`?",
    answer: "Instead of passing a ref object, you pass a function `ref={(node) => ...}`. React calls it with the DOM node when mounted and with `null` when unmounted (or in React 19, you can return a cleanup function from the callback ref!). Callback refs are ideal for measuring elements immediately on mount or managing dynamic lists of refs.",
    code: `function MeasuredBox() {
  const [height, setHeight] = useState(0);
  const measureRef = useCallback((node) => {
    if (node) setHeight(node.getBoundingClientRect().height);
  }, []);
  return <div ref={measureRef}>Height: {height}px</div>;
}`,
    language: "jsx",
    keyTakeaway: "Callback refs run immediately when a node attaches/detaches, making them ideal for dynamic measurements or list refs."
  },
  {
    id: "reactjs-medium-008",
    number: 8,
    topic: "useRef & Refs",
    question: "How can you track the previous value of a prop or state using `useRef`?",
    answer: "Store the value in a ref inside `useEffect`. Because `useEffect` runs *after* the current render finishes, reading `prevRef.current` during render yields the value from the previous render, and `useEffect` then updates it for the next render.",
    code: `function usePrevious(value) {
  const ref = useRef(undefined);
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}`,
    language: "javascript",
    keyTakeaway: "Updating `ref.current` inside `useEffect` lets render read the previous render's value."
  },
  {
    id: "reactjs-medium-009",
    number: 9,
    topic: "useRef & Refs",
    question: "How do you manage refs for a dynamic list of elements rendered with `.map()`?",
    answer: "Calling `useRef` inside `.map()` violates the Rules of Hooks. Instead, store a single `Map` inside `useRef(new Map())` and attach a callback ref to each list item that adds or removes the DOM node in that `Map` by item ID.",
    code: `function ItemList({ items }) {
  const itemsRef = useRef(new Map());

  function scrollToId(id) {
    itemsRef.current.get(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return items.map(item => (
    <li
      key={item.id}
      ref={(node) => {
        if (node) itemsRef.current.set(item.id, node);
        else itemsRef.current.delete(item.id);
      }}
    >
      {item.name}
    </li>
  ));
}`,
    language: "jsx",
    keyTakeaway: "Store a `Map` in one `useRef` and populate/clean it with callback refs inside `.map()`."
  },
  {
    id: "reactjs-medium-010",
    number: 10,
    topic: "useRef & Refs",
    question: "Why is reading or writing `ref.current` during rendering considered an anti-pattern?",
    answer: "Rendering in React must be pure and idempotent (especially in Concurrent mode and `StrictMode`, where render may run multiple times or be discarded). Mutating `ref.current` during render breaks purity, and reading a mutable `ref.current` in JSX causes UI inconsistencies because React doesn't know to re-render when a ref changes.",
    language: "javascript",
    keyTakeaway: "Except for lazy ref initialization (`if (!ref.current)`), only read/write `ref.current` in effects and event handlers."
  },
  {
    id: "reactjs-medium-011",
    number: 11,
    topic: "useRef & Refs",
    question: "How do you lazily initialize an expensive object in `useRef` so it isn't recreated every render?",
    answer: "`useRef(new ExpensiveThing())` constructs `new ExpensiveThing()` on every render and discards it after mount. Instead, initialize with `useRef(null)` and assign `if (ref.current === null) ref.current = new ExpensiveThing();` (or create it inside `useEffect`).",
    code: `function Player() {
  const audioCtxRef = useRef(null);
  function getAudioContext() {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContext();
    }
    return audioCtxRef.current;
  }
  return <button onClick={() => getAudioContext().resume()}>Play</button>;
}`,
    language: "jsx",
    keyTakeaway: "Check `if (ref.current === null)` before instantiating expensive ref objects."
  },
  {
    id: "reactjs-medium-012",
    number: 12,
    topic: "useRef & Refs",
    question: "How do React 19 ref cleanup functions work?",
    answer: "In React 19, a callback ref can return a cleanup function that React invokes when the element unmounts or the ref changes—replacing the old pattern of checking `if (node === null)` inside the callback ref.",
    code: `// React 19 callback ref with cleanup
<div
  ref={(node) => {
    const observer = new ResizeObserver(handleResize);
    observer.observe(node);
    return () => observer.disconnect();
  }}
/>`,
    language: "jsx",
    keyTakeaway: "React 19 supports returning a cleanup function directly from callback refs."
  },
  {
    id: "reactjs-medium-013",
    number: 13,
    topic: "useRef & Refs",
    question: "How do you merge two refs (e.g., an internal ref and a parent-forwarded ref) onto a single DOM element?",
    answer: "Pass a callback ref that assigns the DOM `node` to both your internal `localRef.current` and the external `forwardedRef` (handling both function callback refs and `{ current }` object refs).",
    code: `function mergeRefs(...refs) {
  return (node) => {
    refs.forEach((ref) => {
      if (typeof ref === "function") ref(node);
      else if (ref != null) ref.current = node;
    });
  };
}`,
    language: "javascript",
    keyTakeaway: "Use a callback ref helper to forward a DOM node to multiple object or function refs."
  },
  {
    id: "reactjs-medium-014",
    number: 14,
    topic: "useRef & Refs",
    question: "How does `useRef` compare to `React.createRef()`?",
    answer: "`React.createRef()` creates a brand-new ref object every time it is called, so in a function component it resets on every re-render (it was designed for class component instance fields). `useRef()` returns the *exact same* ref object across all renders of a function component.",
    language: "javascript",
    keyTakeaway: "Always use `useRef` in function components; `createRef` creates a new ref on every render."
  },
  {
    id: "reactjs-medium-015",
    number: 15,
    topic: "Memoization & Performance",
    question: "Why does referential equality matter so much in React optimization?",
    answer: "React checks `Object.is` for `useEffect`/`useMemo`/`useCallback` dependencies and shallowly checks `Object.is` on props in `React.memo`. Creating a fresh `{}` object, `[]` array, or `() => {}` function during render produces a new reference every time, invalidating memoization and re-triggering effects.",
    code: `Object.is({ id: 1 }, { id: 1 }); // false (different references)
Object.is(() => {}, () => {});   // false
Object.is("abc", "abc");         // true (primitives compare by value)`,
    language: "javascript",
    keyTakeaway: "New object/array/function literals on each render fail `Object.is` reference checks even if their contents look identical."
  },
  {
    id: "reactjs-medium-016",
    number: 16,
    topic: "Memoization & Performance",
    question: "What does `React.memo` do, and when does it skip a re-render?",
    answer: "`React.memo(Component)` is a higher-order component that memoizes the rendered output of a component. When its parent re-renders, React shallowly compares the new props with the previous props using `Object.is`; if all props are equal, React skips re-rendering that child and reuses the last result.",
    code: `const ExpensiveRow = React.memo(function ExpensiveRow({ item, onSelect }) {
  return <li onClick={() => onSelect(item.id)}>{item.name}</li>;
});`,
    language: "jsx",
    keyTakeaway: "`React.memo` skips re-renders triggered by a parent when props pass shallow `Object.is` equality."
  },
  {
    id: "reactjs-medium-017",
    number: 17,
    topic: "Memoization & Performance",
    question: "Does `React.memo` prevent a component from re-rendering when its own state or Context changes?",
    answer: "No. `React.memo` only guards against re-renders caused by a parent component passing unchanged props. If the memoized component updates its own `useState`/`useReducer` or consumes a `useContext` whose value changed, it will still re-render.",
    language: "javascript",
    keyTakeaway: "`React.memo` only skips parent-driven re-renders—internal state and Context updates still trigger renders."
  },
  {
    id: "reactjs-medium-018",
    number: 18,
    topic: "Memoization & Performance",
    question: "Why does passing an inline arrow function or object literal break `React.memo`?",
    answer: "Passing `onClick={() => doSomething()}` or `style={{ color: 'red' }}` creates a brand-new function/object reference on every parent render. `React.memo` sees `prevProps.onClick !== nextProps.onClick` and re-renders the child anyway. Fix it by stabilizing props with `useCallback` / `useMemo` or hoisting constants outside the component.",
    code: `// Breaks React.memo on Child:
// <MemoChild config={{ theme: "dark" }} onSave={() => save()} />

// Preserves React.memo:
const CONFIG = { theme: "dark" };
// + const handleSave = useCallback(() => save(), []);
<MemoChild config={CONFIG} onSave={handleSave} />`,
    language: "jsx",
    keyTakeaway: "Keep prop references stable (`useMemo`, `useCallback`, or module constants) so `React.memo` works."
  },
  {
    id: "reactjs-medium-019",
    number: 19,
    topic: "Memoization & Performance",
    question: "How does `useMemo` work, and what are its two valid use cases?",
    answer: "`useMemo(() => compute(), [deps])` caches the returned value between renders and only recomputes when a dependency changes. Its two valid uses are: (1) skipping genuinely expensive calculations (e.g., filtering/sorting thousands of items), and (2) preserving a stable object/array reference passed to a `React.memo` child or `useEffect` dependency.",
    code: `const visibleTodos = useMemo(
  () => todos.filter(t => t.category === filter && !t.archived),
  [todos, filter]
);`,
    language: "javascript",
    keyTakeaway: "Use `useMemo` only for expensive computations or stabilizing object/array references for downstream memoization/effects."
  },
  {
    id: "reactjs-medium-020",
    number: 20,
    topic: "Memoization & Performance",
    question: "What is `useCallback`, and how does it relate to `useMemo`?",
    answer: "`useCallback(fn, deps)` caches the function definition itself across re-renders until one of `deps` changes. It is functionally equivalent to `useMemo(() => fn, deps)`—the difference is that `useCallback` returns the function directly without calling it, whereas `useMemo` invokes the factory function and caches its return value.",
    code: `const handleDelete = useCallback((id) => {
  setItems(prev => prev.filter(item => item.id !== id));
}, []); // Empty deps because functional updater needs no external state`,
    language: "javascript",
    keyTakeaway: "`useCallback(fn, deps)` memoizes a function reference; `useMemo(() => val, deps)` memoizes a computed result."
  },
  {
    id: "reactjs-medium-021",
    number: 21,
    topic: "Memoization & Performance",
    question: "Why can overusing `useMemo` and `useCallback` everywhere actually hurt performance or code quality?",
    answer: "Memoization is not free: React must allocate memory for cached closures and dependency arrays and run dependency comparisons on every render. Wrapping trivial calculations (like string concatenation or `a + b`) or un-memoized child callbacks adds cognitive clutter and overhead without preventing any work.",
    language: "javascript",
    keyTakeaway: "Avoid premature `useMemo`/`useCallback`; measure slow renders with Profiler or stabilize proven memo/effect dependencies."
  },
  {
    id: "reactjs-medium-022",
    number: 22,
    topic: "Memoization & Performance",
    question: "Why does `<MemoCard><Icon /></MemoCard>` still re-render `MemoCard` when the parent re-renders?",
    answer: "In JSX, `<Icon />` compiles to `jsx(Icon, {})`, creating a brand-new React element object passed as the `children` prop on every parent render. Since `prevProps.children !== nextProps.children`, `React.memo(Card)` fails its shallow comparison unless `children` itself is memoized.",
    code: `// Parent creates a new <Icon /> element object every render:
<MemoCard>
  <Icon />
</MemoCard>
// Fix: const icon = useMemo(() => <Icon />, []); -> <MemoCard>{icon}</MemoCard>`,
    language: "jsx",
    keyTakeaway: "Passing JSX as `children` creates a new element object each render, breaking `React.memo` unless the element is memoized."
  },
  {
    id: "reactjs-medium-023",
    number: 23,
    topic: "Memoization & Performance",
    question: "How can 'moving state down' or 'lifting content up (`children`)' optimize renders without `React.memo`?",
    answer: "1. **Move state down**: Isolate rapidly changing state (like an open tooltip or input text) into a smaller child component so the heavy sibling/parent components don't re-render. 2. **Lift content up**: Pass expensive JSX from a grandparent via `children` into a stateful wrapper; when the wrapper's state changes, `children` comes from the parent's unchanged render and is skipped automatically.",
    code: `function ScrollTracker({ children }) {
  const [scrollY, setScrollY] = useState(0);
  return (
    <div onScroll={(e) => setScrollY(e.currentTarget.scrollTop)}>
      <span>{scrollY}</span>
      {children} {/* Not re-rendered when scrollY changes! */}
    </div>
  );
}`,
    language: "jsx",
    keyTakeaway: "Composition (`children` prop) and isolating local state often eliminate unnecessary renders cleaner than `React.memo`."
  },
  {
    id: "reactjs-medium-024",
    number: 24,
    topic: "Memoization & Performance",
    question: "What are the risks of writing a custom comparator in `React.memo(Comp, arePropsEqual)`?",
    answer: "If your custom `arePropsEqual(prevProps, nextProps)` compares only data props (like `prev.id === next.id`) and forgets to compare callback props (like `onClick`), the memoized component can keep invoking an outdated `onClick` closure holding stale state from an earlier render.",
    code: `// Risky: ignores onClick changes -> can invoke stale closure!
const Row = React.memo(RowView, (prev, next) => prev.id === next.id);`,
    language: "javascript",
    keyTakeaway: "Custom `React.memo` comparators must account for function props or risk stale closure bugs."
  },
  {
    id: "reactjs-medium-025",
    number: 25,
    topic: "Memoization & Performance",
    question: "How do you prevent a Context Provider's `value` object from forcing unnecessary re-renders?",
    answer: "Writing `<AuthContext.Provider value={{ user, login }}>` creates a new object reference on every render of the Provider's parent, re-rendering every `useContext(AuthContext)` consumer. Wrap the `value` object in `useMemo` and stabilize callbacks like `login` with `useCallback`.",
    code: `function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const login = useCallback((u) => setUser(u), []);
  const value = useMemo(() => ({ user, login }), [user, login]);
  return <AuthContext value={value}>{children}</AuthContext>;
}`,
    language: "jsx",
    keyTakeaway: "Always memoize object `value` props passed to Context Providers with `useMemo`."
  },
  {
    id: "reactjs-medium-026",
    number: 26,
    topic: "Memoization & Performance",
    question: "How does the React Compiler (introduced alongside React 19) change manual memoization?",
    answer: "The React Compiler (`babel-plugin-react-compiler`) is a build-time tool that analyzes components/hooks following the Rules of React and automatically inserts fine-grained memoization for values, callbacks, and JSX elements—greatly reducing the need for manual `useMemo`, `useCallback`, and `React.memo`.",
    language: "javascript",
    keyTakeaway: "React Compiler automates memoization at compile time for code that follows the Rules of React."
  },
  {
    id: "reactjs-medium-027",
    number: 27,
    topic: "Memoization & Performance",
    question: "Why does `useCallback` still depend on state values it reads unless you use a functional updater?",
    answer: "If `const inc = useCallback(() => setCount(count + 1), [count])` reads `count`, `count` must be in its deps, meaning `inc` still gets a new reference on every increment! Switching to `setCount(c => c + 1)` removes `count` from the dependency array so `inc` stays permanently stable.",
    code: `// Re-created on every count change:
// const inc = useCallback(() => setCount(count + 1), [count]);

// Permanently stable reference:
const inc = useCallback(() => setCount(c => c + 1), []);`,
    language: "javascript",
    keyTakeaway: "Pair `useCallback` with functional state updaters (`c => c + 1`) to eliminate state dependencies."
  },
  {
    id: "reactjs-medium-028",
    number: 28,
    topic: "Memoization & Performance",
    question: "Is `useMemo` guaranteed to keep a cached value forever in memory?",
    answer: "React documentation notes that `useMemo` is a performance optimization, not a semantic guarantee: in future React features (like offscreen/activity pre-rendering or memory pressure eviction), React may discard cached values and recompute them. Code should still work correctly if `useMemo` recomputes.",
    language: "javascript",
    keyTakeaway: "Treat `useMemo` purely as a performance hint, never as guaranteed persistent storage."
  },
  {
    id: "reactjs-medium-029",
    number: 29,
    topic: "Memoization & Performance",
    question: "How do you diagnose whether a component is slow because of too many re-renders vs an expensive single render?",
    answer: "Record an interaction in React DevTools Profiler: look at the **Ranked** chart to find components with high self-render duration (expensive calculation/DOM size), and inspect the **Flamegraph** + 'Why did this render?' to spot components re-rendering repeatedly when their props didn't meaningfully change.",
    language: "javascript",
    keyTakeaway: "Profile first: fix expensive renders with `useMemo`/virtualization, and fix frequent wasted renders with state isolation/`React.memo`."
  },
  {
    id: "reactjs-medium-030",
    number: 30,
    topic: "Memoization & Performance",
    question: "When should a function used inside `useEffect` be moved inside `useEffect` instead of wrapped in `useCallback`?",
    answer: "If the helper function is only called inside that single `useEffect` (like `async function fetchUser()`), define it directly inside `useEffect` rather than wrapping it in `useCallback` at component scope. That keeps dependencies local and eliminates unnecessary `useCallback` boilerplate.",
    code: `useEffect(() => {
  async function loadUser() {
    const res = await fetch(\`/api/users/\${userId}\`);
    setUser(await res.json());
  }
  loadUser();
}, [userId]);`,
    language: "javascript",
    keyTakeaway: "Move effect-only helper functions inside `useEffect` instead of wrapping them in `useCallback`."
  },
  {
    id: "reactjs-medium-031",
    number: 31,
    topic: "useReducer & State Patterns",
    question: "How does `useReducer` work, and what are its arguments and return value?",
    answer: "`useReducer(reducer, initialArg, init?)` takes a pure `(state, action) => nextState` reducer function, an initial argument, and an optional lazy `init` function. It returns `[state, dispatch]`, where calling `dispatch(action)` invokes the reducer and queues a re-render with the returned state.",
    code: `function reducer(state, action) {
  switch (action.type) {
    case "increment": return { count: state.count + 1 };
    case "reset": return { count: 0 };
    default: return state;
  }
}
const [state, dispatch] = useReducer(reducer, { count: 0 });`,
    language: "javascript",
    keyTakeaway: "`useReducer` centralizes state transitions in a pure `(state, action) => newState` function."
  },
  {
    id: "reactjs-medium-032",
    number: 32,
    topic: "useReducer & State Patterns",
    question: "When should you choose `useReducer` over `useState`?",
    answer: "Choose `useReducer` when: (1) state has multiple sub-values that transition together in complex ways, (2) the next state depends intricately on the previous state, (3) multiple event handlers express named business actions (`ADD_ITEM`, `APPLY_COUPON`), or (4) you want to pass a stable `dispatch` down deep trees or unit-test state transitions as a pure function.",
    language: "javascript",
    keyTakeaway: "Prefer `useReducer` for coupled multi-field state transitions and named action workflows."
  },
  {
    id: "reactjs-medium-033",
    number: 33,
    topic: "useReducer & State Patterns",
    question: "Why is React's `dispatch` function from `useReducer` safe to omit from `useEffect` and `useCallback` dependency arrays?",
    answer: "React guarantees that the `dispatch` function identity returned by `useReducer` is completely stable across the entire lifetime of the component (just like `useState` setters), so it never changes between re-renders.",
    language: "javascript",
    keyTakeaway: "`dispatch` has a guaranteed stable identity and doesn't need `useCallback` when passed to memoized children."
  },
  {
    id: "reactjs-medium-034",
    number: 34,
    topic: "useReducer & State Patterns",
    question: "How does lazy initialization work with the third argument of `useReducer`?",
    answer: "Passing an `init` function as the third argument—`useReducer(reducer, initialArg, init)`—runs `init(initialArg)` only once during mount to compute the initial state, avoiding recomputing initial data on re-renders and allowing a `RESET` action to reuse `init(initialArg)`.",
    code: `function init(initialCount) {
  return { count: initialCount, history: [] };
}
const [state, dispatch] = useReducer(reducer, props.start, init);`,
    language: "javascript",
    keyTakeaway: "Use `useReducer(reducer, arg, init)` for one-time lazy initial state setup and reusable reset logic."
  },
  {
    id: "reactjs-medium-035",
    number: 35,
    topic: "useReducer & State Patterns",
    question: "What rules must a `useReducer` reducer function obey?",
    answer: "A reducer must be **pure**: given the same `state` and `action`, it must return the exact same next state without mutating `state` or `action` in place, and without triggering side effects like API calls, `localStorage` writes, or timers inside the reducer.",
    language: "javascript",
    keyTakeaway: "Reducers must be pure and immutable—never mutate state or run side effects inside them."
  },
  {
    id: "reactjs-medium-036",
    number: 36,
    topic: "useReducer & State Patterns",
    question: "How can `useReducer` prevent 'impossible UI states' during async data fetching?",
    answer: "Instead of separate booleans (`isLoading`, `isError`, `isSuccess`) that can accidentally be `true` simultaneously, model a single `status` field (`'idle' | 'loading' | 'success' | 'error'`) inside a reducer so each dispatched action transitions cleanly into one valid state.",
    code: `function fetchReducer(state, action) {
  switch (action.type) {
    case "FETCH_START": return { status: "loading", data: null, error: null };
    case "FETCH_SUCCESS": return { status: "success", data: action.payload, error: null };
    case "FETCH_ERROR": return { status: "error", data: null, error: action.error };
    default: return state;
  }
}`,
    language: "javascript",
    keyTakeaway: "Replace multiple boolean flags with an explicit `status` state machine inside `useReducer`."
  },
  {
    id: "reactjs-medium-037",
    number: 37,
    topic: "useReducer & State Patterns",
    question: "Why is splitting `StateContext` and `DispatchContext` a recommended pattern when combining `useReducer` + `useContext`?",
    answer: "If both `state` and `dispatch` live in one context, components that only trigger actions (like an 'Add to Cart' button) still re-render whenever `state` changes. Splitting them into `StateContext` and `DispatchContext` lets dispatch-only consumers stay untouched when state updates because `dispatch` never changes.",
    code: `const TasksContext = createContext(null);
const TasksDispatchContext = createContext(null);

export function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, []);
  return (
    <TasksContext value={tasks}>
      <TasksDispatchContext value={dispatch}>
        {children}
      </TasksDispatchContext>
    </TasksContext>
  );
}`,
    language: "jsx",
    keyTakeaway: "Put `state` and `dispatch` in separate contexts so action-only components skip re-renders when state changes."
  },
  {
    id: "reactjs-medium-038",
    number: 38,
    topic: "useReducer & State Patterns",
    question: "How does `StrictMode` interact with `useReducer` in development?",
    answer: "In development `<StrictMode>`, React calls your reducer function twice for each dispatched action and discards the second result. If your reducer accidentally mutates `state.items.push(...)` instead of returning a new array, the double invocation immediately surfaces the bug.",
    language: "javascript",
    keyTakeaway: "`StrictMode` double-invokes reducers in dev to catch accidental state mutations."
  },
  {
    id: "reactjs-medium-039",
    number: 39,
    topic: "useReducer & State Patterns",
    question: "How can you implement Undo/Redo cleanly using `useReducer`?",
    answer: "Store `{ past: [], present, future: [] }` in reducer state. Normal edit actions push `present` onto `past` and clear `future`. `UNDO` pops the last item from `past` into `present` and pushes old `present` to `future`; `REDO` reverses it.",
    code: `case "UNDO": {
  if (state.past.length === 0) return state;
  const previous = state.past[state.past.length - 1];
  return {
    past: state.past.slice(0, -1),
    present: previous,
    future: [state.present, ...state.future]
  };
}`,
    language: "javascript",
    keyTakeaway: "Past/present/future history arrays inside a pure reducer make undo/redo trivial and deterministic."
  },
  {
    id: "reactjs-medium-040",
    number: 40,
    topic: "useReducer & State Patterns",
    question: "What happens if a reducer returns the exact same `state` reference (`return state;`)?",
    answer: "React checks `Object.is(prevState, nextState)`. Returning the exact unchanged `state` reference tells React that nothing changed, so it bails out without re-rendering the component.",
    language: "javascript",
    keyTakeaway: "Returning the original `state` reference in a reducer no-ops and skips re-rendering."
  },
  {
    id: "reactjs-medium-041",
    number: 41,
    topic: "useReducer & State Patterns",
    question: "How does `useImmer` / `useImmerReducer` simplify nested immutable state updates?",
    answer: "Libraries like Immer wrap the current state in a `Proxy` draft so you can write readable mutative-looking code (`draft.user.address.city = 'NYC'`), and Immer produces a structurally shared, truly immutable new state object behind the scenes.",
    code: `import { useImmer } from "use-immer";

const [profile, updateProfile] = useImmer({ user: { name: "Ada", city: "LDN" } });
updateProfile((draft) => {
  draft.user.city = "NYC"; // Produces new immutable state cleanly
});`,
    language: "javascript",
    keyTakeaway: "Immer lets you write clear draft updates while automatically preserving immutability and structural sharing."
  },
  {
    id: "reactjs-medium-042",
    number: 42,
    topic: "useReducer & State Patterns",
    question: "What is 'lifting state up' and when should you do it?",
    answer: "When two sibling components need to stay synchronized or share data, remove the state from both siblings, move it up to their closest common parent component, and pass the shared value and updater callbacks back down via props.",
    code: `function Accordion() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <>
      <Panel isOpen={openIndex === 0} onShow={() => setOpenIndex(0)} />
      <Panel isOpen={openIndex === 1} onShow={() => setOpenIndex(1)} />
    </>
  );
}`,
    language: "jsx",
    keyTakeaway: "Lift shared state to the lowest common ancestor when multiple sibling components must coordinate."
  },
  {
    id: "reactjs-medium-043",
    number: 43,
    topic: "useReducer & State Patterns",
    question: "How do you decide whether state should live locally in a component, be lifted up, or go into global state/URL?",
    answer: "Keep state as local as possible first. Lift it to a parent when siblings need it, move it to URL search params (`useSearchParams`) if filters/tabs should survive refresh and be shareable, or place it in Context/external store when distant parts of the app (like auth or theme) depend on it.",
    language: "javascript",
    keyTakeaway: "Start with local state; escalate to lifted state, URL params, or Context/store only as sharing needs grow."
  },
  {
    id: "reactjs-medium-044",
    number: 44,
    topic: "useContext & Communication",
    question: "What is 'prop drilling', and how does React Context solve it?",
    answer: "Prop drilling happens when you pass data through several intermediate components that don't need the data themselves just to reach a deeply nested child. React Context (`createContext` + Provider + `useContext`) lets an ancestor provide data directly to any descendant without threading props through intermediate layers.",
    language: "jsx",
    keyTakeaway: "Context broadcasts values directly to deep descendants without passing props through every middle layer."
  },
  {
    id: "reactjs-medium-045",
    number: 45,
    topic: "useContext & Communication",
    question: "When is the `defaultValue` passed to `createContext(defaultValue)` actually used?",
    answer: "`defaultValue` is ONLY used when a component calls `useContext(MyContext)` and there is **no matching Provider** above it in the component tree. If a Provider exists above it—even if it passes `value={undefined}`—React uses the Provider's `value`, not `defaultValue`.",
    code: `const ThemeContext = createContext("light");
// Uses "light" ONLY if rendered outside <ThemeContext.Provider>`,
    language: "javascript",
    keyTakeaway: "`createContext(defaultValue)` is a fallback solely for consumers rendered without an ancestor Provider."
  },
  {
    id: "reactjs-medium-046",
    number: 46,
    topic: "useContext & Communication",
    question: "How does Context Provider syntax change in React 19?",
    answer: "In React 18 and earlier, you render `<ThemeContext.Provider value={theme}>`. In **React 19**, you can render `<ThemeContext value={theme}>` directly as a provider component (`Context.Provider` is deprecated for future removal).",
    code: `// React 19
<ThemeContext value="dark">
  <Toolbar />
</ThemeContext>`,
    language: "jsx",
    keyTakeaway: "React 19 allows `<MyContext value={...}>` directly instead of `<MyContext.Provider>`."
  },
  {
    id: "reactjs-medium-047",
    number: 47,
    topic: "useContext & Communication",
    question: "Why does wrapping a `useContext` call inside a custom hook like `useAuth()` improve developer experience?",
    answer: "A custom hook wrapper hides the raw Context object, provides clear autocomplete, and lets you throw an explicit, helpful error if someone forgets to wrap the tree in `<AuthProvider>` instead of silently crashing on `undefined`.",
    code: `const AuthContext = createContext(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an <AuthProvider>");
  }
  return ctx;
}`,
    language: "javascript",
    keyTakeaway: "Wrap `useContext` in a custom hook with a null-guard to fail fast when a Provider is missing."
  },
  {
    id: "reactjs-medium-048",
    number: 48,
    topic: "useContext & Communication",
    question: "What happens when a Context Provider's `value` changes—even if intermediate components use `React.memo`?",
    answer: "When a Provider's `value` changes (`Object.is`), **every** component calling `useContext` for that context re-renders—even if an ancestor between the Provider and consumer is wrapped in `React.memo`. However, components that don't call `useContext` are unaffected.",
    language: "javascript",
    keyTakeaway: "Context updates bypass `React.memo` boundaries straight to all `useContext` consumers."
  },
  {
    id: "reactjs-medium-049",
    number: 49,
    topic: "useContext & Communication",
    question: "Can you override a Context value for a specific subtree of components?",
    answer: "Yes. Nest another Provider for the same Context deeper in the tree. Any `useContext` call reads from the **closest** matching Provider above it, letting a sidebar or modal override the app-wide theme or heading level locally.",
    code: `<ThemeContext value="light">
  <Header />
  <ThemeContext value="dark">
    <Sidebar /> {/* Sees "dark" */}
  </ThemeContext>
</ThemeContext>`,
    language: "jsx",
    keyTakeaway: "Consumers always read the nearest ancestor Provider, enabling clean subtree overrides."
  },
  {
    id: "reactjs-medium-050",
    number: 50,
    topic: "useContext & Communication",
    question: "When is component composition (`children` / prop slots) a better choice than React Context?",
    answer: "If you only need to avoid passing a prop through 2–3 layout components (like `<Page>` -> `<Layout>` -> `<Header user={user} />`), simply creating `<Avatar user={user} />` at the top and passing it down as `children` or a `headerSlot` prop keeps components decoupled without introducing Context indirection.",
    code: `function Page({ user }) {
  return <Layout sidebar={<UserBadge user={user} />}><Dashboard /></Layout>;
}`,
    language: "jsx",
    keyTakeaway: "Prefer passing pre-built JSX via `children` or slot props before reaching for Context just to avoid prop drilling."
  },
  {
    id: "reactjs-medium-051",
    number: 51,
    topic: "useContext & Communication",
    question: "When should you reach for Zustand or Redux instead of `useContext` + `useReducer`?",
    answer: "Context is a dependency-injection mechanism, not a selector-based store: every consumer re-renders whenever any field in the context value changes. For high-frequency updates (like real-time cursor coordinates, big tables, or granular slice subscriptions), Zustand/Redux provides selector subscriptions (`useStore(s => s.count)`) and devtools/middleware.",
    language: "javascript",
    keyTakeaway: "Use Context for low-frequency shared config/auth; use Zustand/Redux when components need fine-grained selector subscriptions."
  },
  {
    id: "reactjs-medium-052",
    number: 52,
    topic: "useContext & Communication",
    question: "Why is putting unrelated app state into a single giant `AppContext` an anti-pattern?",
    answer: "If `theme`, `cart`, `notifications`, and `userProfile` all live in one context object, changing a notification count creates a new value reference and forces every component consuming `theme` or `userProfile` to re-render unnecessarily. Split contexts by domain and update frequency.",
    language: "javascript",
    keyTakeaway: "Split contexts by domain and update frequency instead of creating one monolithic `AppContext`."
  },
  {
    id: "reactjs-medium-053",
    number: 53,
    topic: "useContext & Communication",
    question: "How does React 19's `use(Context)` differ from `useContext(Context)`?",
    answer: "Unlike `useContext`, which must obey top-level hook rules, React 19's `use(MyContext)` can be called conditionally inside `if` statements or loops (and after early returns), allowing components to subscribe to a context only when a condition requires it.",
    code: `function Banner({ showTheme }) {
  if (!showTheme) return <p>Plain banner</p>;
  const theme = use(ThemeContext); // Allowed conditionally in React 19!
  return <p className={theme}>Themed banner</p>;
}`,
    language: "jsx",
    keyTakeaway: "React 19's `use(Context)` can be called conditionally, unlike `useContext`."
  },
  {
    id: "reactjs-medium-054",
    number: 54,
    topic: "useContext & Communication",
    question: "How can a memoized component still benefit from `React.memo` if it consumes Context indirectly via a wrapper?",
    answer: "If a component reads only `theme` via `useContext`, and its expensive child `<HeavyChart data={data} />` is wrapped in `React.memo` without calling `useContext`, then when `theme` changes, the parent re-renders but `<HeavyChart />` skips re-rendering.",
    language: "jsx",
    keyTakeaway: "Keep `useContext` calls as close to the leaf components that need them as possible, or guard heavy children with `React.memo`."
  },
  {
    id: "reactjs-medium-055",
    number: 55,
    topic: "useContext & Communication",
    question: "How do you test a component that relies on Context?",
    answer: "Render the component wrapped in the real Provider (or a custom test wrapper helper `renderWithProviders(<Comp />, { value })`) rather than mocking `useContext` directly, so tests exercise real provider/consumer integration.",
    language: "jsx",
    keyTakeaway: "Wrap tested components in a test Provider (via a custom `render` helper) instead of mocking `useContext`."
  },
  {
    id: "reactjs-medium-056",
    number: 56,
    topic: "useContext & Communication",
    question: "Why should a Context consumer never directly mutate the object received from `useContext`?",
    answer: "Mutating a context object directly won't notify React to re-render other consumers and causes out-of-sync UI across the tree. Always update context data by calling a setter or `dispatch` function exposed by the Provider.",
    language: "javascript",
    keyTakeaway: "Treat context values as read-only and update them only through Provider-supplied setters or `dispatch`."
  },
  {
    id: "reactjs-medium-057",
    number: 57,
    topic: "Custom Hooks",
    question: "What is a custom hook in React, and why must its name start with `use`?",
    answer: "A custom hook is a reusable JavaScript function whose name starts with `use` (e.g., `useDebounce`) and that calls built-in hooks (`useState`, `useEffect`, etc.). The `use` prefix lets React's ESLint plugin (`react-hooks/rules-of-hooks`) enforce the Rules of Hooks inside it and recognize hook calls at call sites.",
    language: "javascript",
    keyTakeaway: "Custom hooks extract reusable stateful logic; the `use` prefix enables React's hook linter enforcement."
  },
  {
    id: "reactjs-medium-058",
    number: 58,
    topic: "Custom Hooks",
    question: "If two components call the same custom hook, do they share the same state?",
    answer: "No. Custom hooks share **stateful logic**, not state itself. Each component calling `useCounter()` gets its own completely independent `useState` and `useEffect` instances attached to that component's Fiber.",
    language: "javascript",
    keyTakeaway: "Custom hooks isolate state per component call site—they share logic, not state values."
  },
  {
    id: "reactjs-medium-059",
    number: 59,
    topic: "Custom Hooks",
    question: "How do you implement a `useDebounce` custom hook in React?",
    answer: "Store the debounced value in `useState` and schedule a `setTimeout` inside `useEffect` whenever `value` or `delay` changes, returning `() => clearTimeout(timer)` in cleanup so rapid changes cancel previous timers.",
    code: `function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}`,
    language: "javascript",
    keyTakeaway: "`useDebounce` pairs `useState` with a `setTimeout` + `clearTimeout` cleanup in `useEffect`."
  },
  {
    id: "reactjs-medium-060",
    number: 60,
    topic: "Custom Hooks",
    question: "How do you write a safe `useLocalStorage` custom hook?",
    answer: "Use lazy initialization in `useState` wrapped in `try/catch` (in case `localStorage` is unavailable in SSR/private mode or JSON is malformed), and sync updates back to `localStorage.setItem` via `useEffect` or the custom setter.",
    code: `function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);

  return [value, setValue];
}`,
    language: "javascript",
    keyTakeaway: "Guard `localStorage` reads/writes with `try/catch` and lazy `useState` initialization."
  },
  {
    id: "reactjs-medium-061",
    number: 61,
    topic: "Custom Hooks",
    question: "How do you design a `useFetch` hook that handles loading, errors, and cancellation cleanly?",
    answer: "Maintain `{ data, error, isLoading }` state, create an `AbortController` inside `useEffect`, pass `controller.signal` to `fetch`, ignore `AbortError` in `catch`, and call `controller.abort()` in the cleanup function.",
    code: `function useFetch(url) {
  const [state, setState] = useState({ data: null, error: null, isLoading: true });

  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, error: null, isLoading: true });

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        return res.json();
      })
      .then((data) => setState({ data, error: null, isLoading: false }))
      .catch((err) => {
        if (err.name !== "AbortError") {
          setState({ data: null, error: err, isLoading: false });
        }
      });

    return () => controller.abort();
  }, [url]);

  return state;
}`,
    language: "javascript",
    keyTakeaway: "Check `res.ok`, abort stale requests in cleanup, and ignore `AbortError` in `useFetch`."
  },
  {
    id: "reactjs-medium-062",
    number: 62,
    topic: "Custom Hooks",
    question: "How do you implement a `useClickOutside` hook for closing dropdowns or modals?",
    answer: "Accept a `ref` and an `onOutsideClick` handler; attach a `mousedown` (or `pointerdown`) listener on `document` in `useEffect`, check `if (ref.current && !ref.current.contains(e.target))`, and remove the listener in cleanup.",
    code: `function useClickOutside(ref, handler) {
  useEffect(() => {
    function listener(e) {
      if (!ref.current || ref.current.contains(e.target)) return;
      handler(e);
    }
    document.addEventListener("pointerdown", listener);
    return () => document.removeEventListener("pointerdown", listener);
  }, [ref, handler]);
}`,
    language: "javascript",
    keyTakeaway: "Use `ref.current.contains(e.target)` on `document` pointer events with proper cleanup."
  },
  {
    id: "reactjs-medium-063",
    number: 63,
    topic: "Custom Hooks",
    question: "How do you build a `useMediaQuery` hook that stays synchronized with browser viewport changes?",
    answer: "Use `window.matchMedia(query)` to initialize boolean state and subscribe to its `'change'` event inside `useEffect`, removing the listener in cleanup (or use `useSyncExternalStore` for tear-free SSR support).",
    code: `function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    setMatches(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}`,
    language: "javascript",
    keyTakeaway: "Subscribe to `matchMedia(query)` `'change'` events and clean up when `query` changes or component unmounts."
  },
  {
    id: "reactjs-medium-064",
    number: 64,
    topic: "Custom Hooks",
    question: "When should a custom hook return a tuple `[a, b]` vs an object `{ a, b }`?",
    answer: "Return an array/tuple `[value, toggle]` when returning 2 items that callers often rename freely (just like `useState`). Return an object `{ data, isLoading, error, refetch }` when returning 3+ items or optional fields so callers can destructure only what they need without positional order bugs.",
    language: "javascript",
    keyTakeaway: "Use tuples for 2-item hooks users rename; use objects for 3+ fields or partial destructuring."
  },
  {
    id: "reactjs-medium-065",
    number: 65,
    topic: "Custom Hooks",
    question: "How do you prevent a callback passed into a custom hook from needlessly restarting an effect?",
    answer: "If a user passes an inline callback `useInterval(fn, 1000)`, putting `fn` in `useEffect` deps resets the timer every render. Storing the latest `fn` in a `useRef` (`savedCallback.current = fn`) lets the interval read the newest callback without restarting the timer.",
    code: `function useInterval(callback, delay) {
  const savedCallback = useRef(callback);
  useEffect(() => { savedCallback.current = callback; }, [callback]);

  useEffect(() => {
    if (delay == null) return;
    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}`,
    language: "javascript",
    keyTakeaway: "Store latest callback props in a ref when an effect shouldn't tear down and restart whenever the callback identity changes."
  },
  {
    id: "reactjs-medium-066",
    number: 66,
    topic: "Custom Hooks",
    question: "Why did Custom Hooks largely replace Higher-Order Components (HOCs) and Render Props?",
    answer: "HOCs and Render Props forced extra wrapper components into the React tree ('wrapper hell'), risked prop-name collisions, and required manual ref forwarding. Custom hooks compose stateful logic flatly in JavaScript without altering JSX hierarchy.",
    language: "javascript",
    keyTakeaway: "Custom hooks compose logic linearly without adding wrapper nodes to the component tree."
  },
  {
    id: "reactjs-medium-067",
    number: 67,
    topic: "Custom Hooks",
    question: "How do you unit test a custom hook using React Testing Library?",
    answer: "Hooks cannot run outside a React component, so use `renderHook(() => useMyHook())` from `@testing-library/react`. Wrap state-updating calls in `act(() => result.current.increment())` and assert on `result.current`.",
    code: `import { renderHook, act } from "@testing-library/react";

const { result } = renderHook(() => useToggle(false));
act(() => result.current[1]());
expect(result.current[0]).toBe(true);`,
    language: "javascript",
    keyTakeaway: "Use `renderHook` + `act` from `@testing-library/react` to test custom hooks cleanly."
  },
  {
    id: "reactjs-medium-068",
    number: 68,
    topic: "Custom Hooks",
    question: "How does returning a `useCallback`-stabilized setter from a custom hook help consumers?",
    answer: "When a custom hook like `useToggle` returns `[value, toggle]`, wrapping `toggle` in `useCallback(() => setValue(v => !v), [])` ensures consumers can safely pass `toggle` to `React.memo` children or `useEffect` dependency arrays without causing extra renders.",
    code: `function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = useCallback(() => setOn(v => !v), []);
  return [on, toggle];
}`,
    language: "javascript",
    keyTakeaway: "Memoize functions returned from custom hooks with `useCallback` so consumers get stable references."
  },
  {
    id: "reactjs-medium-069",
    number: 69,
    topic: "Custom Hooks",
    question: "Can custom hooks call other custom hooks?",
    answer: "Yes. Custom hooks compose naturally—for example, `useAutosave` can call `useDebounce` and `useEffect`, as long as every hook call remains unconditional at the top level.",
    language: "javascript",
    keyTakeaway: "Custom hooks can freely compose other custom hooks following the Rules of Hooks."
  },
  {
    id: "reactjs-medium-070",
    number: 70,
    topic: "Custom Hooks",
    question: "When should logic be a plain utility function instead of a custom hook?",
    answer: "If a function does NOT call any React hooks (`useState`, `useEffect`, `useContext`, `useRef`, etc.)—such as formatting dates or calculating totals—make it a plain JavaScript utility function without the `use` prefix so it can be called anywhere, including inside loops and conditions.",
    language: "javascript",
    keyTakeaway: "Only prefix functions with `use` if they actually call React hooks."
  },
  {
    id: "reactjs-medium-071",
    number: 71,
    topic: "Stale Closures & Async Patterns",
    question: "What is a stale closure in React hooks, and what causes it?",
    answer: "Each render creates its own closure over that render's props and state. A stale closure occurs when an effect, timer, or async callback created in an earlier render keeps running later and reads captured variables from that old render because dependencies were omitted or memoized with incomplete deps.",
    code: `// Bug: logs 0 every second forever!
useEffect(() => {
  const id = setInterval(() => console.log(count), 1000);
  return () => clearInterval(id);
}, []);`,
    language: "javascript",
    keyTakeaway: "Stale closures capture outdated render snapshots when effects/callbacks omit reactive dependencies."
  },
  {
    id: "reactjs-medium-072",
    number: 72,
    topic: "Stale Closures & Async Patterns",
    question: "How do you fix a stale closure inside a `setInterval` that increments a counter?",
    answer: "Pass a functional updater `setCount(c => c + 1)` instead of `setCount(count + 1)`. Because the updater receives the latest queued state from React at execution time, it no longer needs to read `count` from the stale closure.",
    code: `useEffect(() => {
  const id = setInterval(() => {
    setCount(c => c + 1); // Always reads latest state
  }, 1000);
  return () => clearInterval(id);
}, []);`,
    language: "javascript",
    keyTakeaway: "Functional state updaters (`prev => ...`) eliminate stale state closures in timers and listeners."
  },
  {
    id: "reactjs-medium-073",
    number: 73,
    topic: "Stale Closures & Async Patterns",
    question: "What is a race condition in React search/autocomplete fetching, and how do you solve it?",
    answer: "If the user types `\"re\"` then `\"react\"`, two requests are in flight. If the slower `\"re\"` response resolves *after* `\"react\"`, it overwrites the newer UI results with stale data. Fix it by aborting the previous request with `AbortController` or discarding outdated responses with a cleanup `ignore` flag.",
    language: "javascript",
    keyTakeaway: "Use `AbortController` or a cleanup `ignore` boolean so out-of-order responses never overwrite newer queries."
  },
  {
    id: "reactjs-medium-074",
    number: 74,
    topic: "Stale Closures & Async Patterns",
    question: "Why is disabling `eslint-disable-next-line react-hooks/exhaustive-deps` usually dangerous?",
    answer: "Suppressing `exhaustive-deps` hides missing dependencies from React, leaving your effect executing with stale props or state from an earlier render. Instead of suppressing the warning, fix the root cause: add the dep, use a functional updater, move static objects/functions outside or inside the effect, or use a ref for non-reactive reads.",
    language: "javascript",
    keyTakeaway: "Fix `exhaustive-deps` warnings structurally rather than silencing ESLint and introducing stale closures."
  },
  {
    id: "reactjs-medium-075",
    number: 75,
    topic: "Stale Closures & Async Patterns",
    question: "How do you fix a `useEffect` infinite loop caused by an object or function dependency?",
    answer: "If `options = { sort }` is created inside the component body, its reference changes every render, re-running `useEffect(..., [options])`. Fix it by: (1) passing primitive properties `[sort]` instead of the object, (2) creating `options` inside `useEffect`, or (3) wrapping `options` in `useMemo`.",
    code: `// Instead of depending on inline object filters:
useEffect(() => {
  fetchList({ status, page });
}, [status, page]); // Primitives compare by value!`,
    language: "javascript",
    keyTakeaway: "Depend on primitive fields or memoized/in-effect values rather than inline objects created every render."
  },
  {
    id: "reactjs-medium-076",
    number: 76,
    topic: "Stale Closures & Async Patterns",
    question: "Why should a POST request triggered by clicking 'Submit' live in an event handler rather than `useEffect`?",
    answer: "Form submission is an **event**, not synchronization with state. Putting a POST inside `useEffect` makes it harder to trace, risks re-firing if dependencies change or during StrictMode double-mounting, and mixes event logic with render synchronization.",
    language: "javascript",
    keyTakeaway: "Execute user-triggered mutations (POST/PUT/DELETE) directly inside event handlers, not `useEffect`."
  },
  {
    id: "reactjs-medium-077",
    number: 77,
    topic: "Stale Closures & Async Patterns",
    question: "What is a network request waterfall in React, and how do you avoid it?",
    answer: "A request waterfall occurs when a parent fetches data and waits to render a child, and only once mounted does the child start its own fetch—serializing requests sequentially. Avoid waterfalls by hoisting fetches up and running independent requests in parallel with `Promise.all()`, prefetching at route level, or using Server Components.",
    code: `// Parallel instead of sequential waterfall
const [user, posts] = await Promise.all([
  fetch(\`/api/users/\${id}\`).then(r => r.json()),
  fetch(\`/api/users/\${id}/posts\`).then(r => r.json())
]);`,
    language: "javascript",
    keyTakeaway: "Eliminate component-tree waterfalls with `Promise.all()` or route-level data loading."
  },
  {
    id: "reactjs-medium-078",
    number: 78,
    topic: "Stale Closures & Async Patterns",
    question: "What is an Optimistic UI update, and how do you handle failure rollback?",
    answer: "An optimistic update immediately updates local state as if the server request succeeded (making likes or toggles feel instant) while sending the API request in the background. If the request fails, you restore the snapshot of the previous state and show an error message.",
    code: `async function toggleLike(id) {
  const prevLiked = liked;
  setLiked(!prevLiked); // Optimistic update
  try {
    await api.toggleLike(id);
  } catch {
    setLiked(prevLiked); // Rollback on failure
  }
}`,
    language: "javascript",
    keyTakeaway: "Save the previous state snapshot before applying optimistic updates so you can roll back on API errors."
  },
  {
    id: "reactjs-medium-079",
    number: 79,
    topic: "Stale Closures & Async Patterns",
    question: "Why is recursive `setTimeout` often better than `setInterval` for polling an API in `useEffect`?",
    answer: "With `setInterval`, if a slow network request takes longer than the interval, requests overlap and pile up. Scheduling the next `setTimeout` inside `finally` after the previous `fetch` completes guarantees sequential polling without overlapping requests, and `cancelled` + `clearTimeout` stops it cleanly.",
    code: `useEffect(() => {
  let timerId;
  let cancelled = false;
  async function poll() {
    try { await fetchStatus(); }
    finally {
      if (!cancelled) timerId = setTimeout(poll, 5000);
    }
  }
  poll();
  return () => { cancelled = true; clearTimeout(timerId); };
}, []);`,
    language: "javascript",
    keyTakeaway: "Recursive `setTimeout` after `fetch` completion prevents overlapping polling requests."
  },
  {
    id: "reactjs-medium-080",
    number: 80,
    topic: "Stale Closures & Async Patterns",
    question: "What problems do libraries like TanStack Query (React Query) or SWR solve over raw `useEffect` fetching?",
    answer: "Raw `useEffect` fetching lacks caching, request deduplication across components, stale-while-revalidate background refreshing, automatic retries, pagination/infinite query state, and focus/reconnect refetching. TanStack Query and SWR handle all of those declaratively out of the box.",
    language: "javascript",
    keyTakeaway: "Use TanStack Query or SWR for server-state caching, deduplication, retries, and background revalidation."
  },
  {
    id: "reactjs-medium-081",
    number: 81,
    topic: "Stale Closures & Async Patterns",
    question: "Is 'Can't perform a React state update on an unmounted component' still a warning in React 18+?",
    answer: "React 18 removed that console warning because checking an `isMounted` ref just to silence it often masked real bugs (like uncancelled subscriptions). You should still clean up timers, WebSockets, and `AbortController` requests in `useEffect` cleanup to avoid actual memory leaks and wasted work.",
    language: "javascript",
    keyTakeaway: "Don't use `isMounted` refs to suppress warnings—properly abort fetches and unsubscribe in `useEffect` cleanup."
  },
  {
    id: "reactjs-medium-082",
    number: 82,
    topic: "Stale Closures & Async Patterns",
    question: "How do you synchronize a React component with `IntersectionObserver` for lazy loading or infinite scroll?",
    answer: "Attach a `ref` to the sentinel element, instantiate `new IntersectionObserver(...)` inside `useEffect`, call `observer.observe(el)`, and call `observer.disconnect()` in the cleanup function.",
    code: `useEffect(() => {
  const el = sentinelRef.current;
  if (!el) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) loadMore();
  });
  observer.observe(el);
  return () => observer.disconnect();
}, [loadMore]);`,
    language: "javascript",
    keyTakeaway: "Create browser observers inside `useEffect` and always call `.disconnect()` in cleanup."
  },
  {
    id: "reactjs-medium-083",
    number: 83,
    topic: "Stale Closures & Async Patterns",
    question: "How do you debounce an API search request triggered as the user types?",
    answer: "Either debounce the query string with `useDebounce(query, 300)` and run `useEffect` with `AbortController` on `debouncedQuery`, or schedule a debounced handler with cleanup so keystrokes within 300ms cancel the pending timer.",
    language: "javascript",
    keyTakeaway: "Combine debouncing with `AbortController` so both redundant requests and out-of-order responses are prevented."
  },
  {
    id: "reactjs-medium-084",
    number: 84,
    topic: "Stale Closures & Async Patterns",
    question: "What is URL search-param state (`useSearchParams`), and when is it better than `useState`?",
    answer: "Storing UI filters, sorting, search queries, and pagination in the URL query string (`?page=2&sort=price`) via `useSearchParams` lets users bookmark, refresh, share links, and navigate with the browser Back/Forward buttons—things ephemeral `useState` loses on reload.",
    language: "javascript",
    keyTakeaway: "Put shareable, bookmarkable view state (filters, tabs, pagination) in URL search params instead of `useState`."
  },
  {
    id: "reactjs-medium-085",
    number: 85,
    topic: "Error Boundaries, Portals & Suspense",
    question: "What is an Error Boundary in React, and what types of errors does it catch vs NOT catch?",
    answer: "An Error Boundary is a React component that catches JavaScript errors anywhere in its child component tree during **rendering**, **lifecycle methods**, and **constructors**, displaying a fallback UI instead of crashing the whole app. It does NOT catch errors in event handlers, asynchronous callbacks (`setTimeout`, Promises), SSR, or errors thrown inside the Error Boundary itself.",
    code: `class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    logErrorToService(error, info.componentStack);
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}`,
    language: "jsx",
    keyTakeaway: "Error Boundaries catch render/lifecycle errors in descendants, not event handlers or async errors."
  },
  {
    id: "reactjs-medium-086",
    number: 86,
    topic: "Error Boundaries, Portals & Suspense",
    question: "Why must Error Boundaries still be written as class components (or via `react-error-boundary`)?",
    answer: "React has not yet shipped hook equivalents for `static getDerivedStateFromError` and `componentDidCatch`. You either write a small class wrapper once or use the community-standard `react-error-boundary` package.",
    language: "javascript",
    keyTakeaway: "Error Boundaries still require `getDerivedStateFromError`/`componentDidCatch` on a class component under the hood."
  },
  {
    id: "reactjs-medium-087",
    number: 87,
    topic: "Error Boundaries, Portals & Suspense",
    question: "What is the difference between `getDerivedStateFromError` and `componentDidCatch`?",
    answer: "`static getDerivedStateFromError(error)` runs during the render phase and must be pure—it returns the updated state to render the fallback UI. `componentDidCatch(error, info)` runs during the commit phase and is used for side effects like reporting the error and `info.componentStack` to Sentry.",
    language: "javascript",
    keyTakeaway: "Use `getDerivedStateFromError` to render fallback UI and `componentDidCatch` to log errors."
  },
  {
    id: "reactjs-medium-088",
    number: 88,
    topic: "Error Boundaries, Portals & Suspense",
    question: "How do you allow users to recover/retry after an Error Boundary catches an error?",
    answer: "Expose a 'Try again' button that resets `hasError` state back to `false` (or use `resetKeys` in `react-error-boundary` so changing route/ID props automatically resets the boundary).",
    language: "jsx",
    keyTakeaway: "Provide a reset mechanism (`resetErrorBoundary` or `resetKeys`) so users can recover without a full page reload."
  },
  {
    id: "reactjs-medium-089",
    number: 89,
    topic: "Error Boundaries, Portals & Suspense",
    question: "How do you handle errors inside event handlers or async callbacks if Error Boundaries don't catch them?",
    answer: "Use standard `try/catch` inside the event handler or async function and store the error in `useState` to show inline error UI—or rethrow during render (`if (error) throw error`) if you explicitly want an Error Boundary to handle it.",
    language: "javascript",
    keyTakeaway: "Handle event/async errors with `try/catch` + local error state."
  },
  {
    id: "reactjs-medium-090",
    number: 90,
    topic: "Error Boundaries, Portals & Suspense",
    question: "What is `createPortal` in React, and when should you use it?",
    answer: "`createPortal(children, domNode)` from `react-dom` renders React children into a DOM element outside the parent component's DOM hierarchy (such as `document.body`). It is ideal for modals, tooltips, toast notifications, and popovers that need to escape a parent's `overflow: hidden` or `z-index` stacking context.",
    code: `import { createPortal } from "react-dom";

function Modal({ isOpen, children }) {
  if (!isOpen) return null;
  return createPortal(
    <div className="modal-backdrop">{children}</div>,
    document.body
  );
}`,
    language: "jsx",
    keyTakeaway: "`createPortal` mounts UI into a different DOM container while keeping it in the React component tree."
  },
  {
    id: "reactjs-medium-091",
    number: 91,
    topic: "Error Boundaries, Portals & Suspense",
    question: "How does event bubbling work with React Portals?",
    answer: "Even though a Portal's DOM node lives elsewhere in the HTML document (like `document.body`), it remains a child in the **React component tree**. Therefore, React events (like `onClick`) fired inside a Portal still bubble up through its React ancestors, and Context still flows into the Portal seamlessly.",
    language: "javascript",
    keyTakeaway: "Events and Context inside a Portal follow the React tree hierarchy, not the physical DOM hierarchy."
  },
  {
    id: "reactjs-medium-092",
    number: 92,
    topic: "Error Boundaries, Portals & Suspense",
    question: "What accessibility requirements must you implement when building a Modal with `createPortal`?",
    answer: "Use `role=\"dialog\"` and `aria-modal=\"true\"`, label it with `aria-labelledby`, move keyboard focus inside the modal on open, trap `Tab` focus inside, support closing via `Escape`, and restore focus back to the trigger button when closed.",
    language: "jsx",
    keyTakeaway: "Accessible portal modals need ARIA dialog attributes, `Escape` handling, focus trapping, and focus restoration."
  },
  {
    id: "reactjs-medium-093",
    number: 93,
    topic: "Error Boundaries, Portals & Suspense",
    question: "How do `React.lazy` and `<Suspense>` enable code splitting?",
    answer: "`React.lazy(() => import('./HeavyChart'))` defers downloading a component's JavaScript bundle until it is first rendered. Wrapping it in `<Suspense fallback={<Spinner />}>` tells React what loading UI to display while the dynamic chunk is fetched over the network.",
    code: `import { lazy, Suspense } from "react";

const AdminChart = lazy(() => import("./AdminChart"));

function Dashboard() {
  return (
    <Suspense fallback={<p>Loading chart...</p>}>
      <AdminChart />
    </Suspense>
  );
}`,
    language: "jsx",
    keyTakeaway: "`React.lazy` + `<Suspense>` split heavy routes or widgets into on-demand JS chunks with declarative loading fallbacks."
  },
  {
    id: "reactjs-medium-094",
    number: 94,
    topic: "Error Boundaries, Portals & Suspense",
    question: "How can you use `React.lazy` with a module that uses named exports instead of a default export?",
    answer: "`React.lazy` requires the dynamically imported module to have a `default` export. For a named export, map it in the `.then()` chain: `lazy(() => import('./Charts').then(m => ({ default: m.BarChart })))`.",
    code: `const BarChart = lazy(() =>
  import("./Charts").then((mod) => ({ default: mod.BarChart }))
);`,
    language: "javascript",
    keyTakeaway: "Transform named exports to `{ default: mod.NamedExport }` inside `lazy()`'s import promise."
  },
  {
    id: "reactjs-medium-095",
    number: 95,
    topic: "Error Boundaries, Portals & Suspense",
    question: "Why shouldn't you call `React.lazy()` inside another component's render body?",
    answer: "Calling `lazy()` inside a component creates a brand-new lazy wrapper component on every render, causing React to unmount and remount the subtree (and reset all state) whenever the parent re-renders. Always declare `lazy()` components at module top level.",
    language: "javascript",
    keyTakeaway: "Always declare `React.lazy` components at module level, never inside component functions."
  },
  {
    id: "reactjs-medium-096",
    number: 96,
    topic: "Error Boundaries, Portals & Suspense",
    question: "How can you preload a `React.lazy` component before the user clicks to open it?",
    answer: "Extract the dynamic `import()` function so you can invoke it early on `onMouseEnter` or `onFocus` of the trigger button; the browser caches the chunk before the click renders the lazy component.",
    code: `const loadSettings = () => import("./SettingsModal");
const SettingsModal = lazy(loadSettings);

<button onMouseEnter={loadSettings} onClick={() => setOpen(true)}>
  Settings
</button>`,
    language: "jsx",
    keyTakeaway: "Trigger the dynamic `import()` on hover/focus to warm the browser cache before rendering."
  },
  {
    id: "reactjs-medium-097",
    number: 97,
    topic: "Error Boundaries, Portals & Suspense",
    question: "Why should you wrap `<Suspense>` inside an `ErrorBoundary`?",
    answer: "If a lazy-loaded chunk fails to download (due to offline network or a new deployment removing old hashed chunks), the dynamic `import()` Promise rejects. Wrapping `<Suspense>` inside an `<ErrorBoundary>` catches that network failure and displays a retry/reload UI instead of crashing.",
    code: `<ErrorBoundary fallback={<button onClick={() => location.reload()}>Reload</button>}>
  <Suspense fallback={<Spinner />}>
    <LazyPage />
  </Suspense>
</ErrorBoundary>`,
    language: "jsx",
    keyTakeaway: "Pair `<ErrorBoundary>` around `<Suspense>` to gracefully handle chunk-loading network errors."
  },
  {
    id: "reactjs-medium-098",
    number: 98,
    topic: "Error Boundaries, Portals & Suspense",
    question: "How does placing multiple `<Suspense>` boundaries improve perceived performance?",
    answer: "Instead of wrapping the entire app in one top-level `<Suspense>` (which hides the whole page if one slow widget suspends), place granular `<Suspense>` boundaries around independent sections (sidebar, feed, comments) so fast sections appear immediately while slower ones stream/load independently.",
    language: "jsx",
    keyTakeaway: "Use granular `<Suspense>` boundaries so slow panels don't block fast UI sections."
  },
  {
    id: "reactjs-medium-099",
    number: 99,
    topic: "Error Boundaries, Portals & Suspense",
    question: "What are the tradeoffs between CSS Modules, Tailwind CSS, and runtime CSS-in-JS in React?",
    answer: "CSS Modules scope class names at build time with zero runtime overhead. Tailwind provides utility classes with tiny purged CSS bundles and fast iteration. Runtime CSS-in-JS (like Styled Components/Emotion) offers dynamic JS-driven styles but adds bundle/runtime style-injection overhead and complicates React Server Components.",
    language: "javascript",
    keyTakeaway: "CSS Modules and Tailwind have zero runtime styling cost and work smoothly with React 18/19 Server Components."
  },
  {
    id: "reactjs-medium-100",
    number: 100,
    topic: "Error Boundaries, Portals & Suspense",
    question: "What is the core philosophy of React Testing Library (RTL)?",
    answer: "RTL encourages testing components the way real users interact with them—querying DOM elements by accessible roles, labels, and text (`getByRole`, `getByLabelText`) and firing user events (`userEvent.click`)—rather than inspecting internal component state, class names, or hook implementation details.",
    code: `render(<Counter />);
await userEvent.click(screen.getByRole("button", { name: /increment/i }));
expect(screen.getByText("Count: 1")).toBeInTheDocument();`,
    language: "javascript",
    keyTakeaway: "Test observable behavior via accessible roles and user events, not internal implementation details."
  },
  {
    id: "reactjs-medium-101",
    number: 101,
    topic: "Error Boundaries, Portals & Suspense",
    question: "Why is Mock Service Worker (MSW) often preferred over mocking `global.fetch` directly in React tests?",
    answer: "MSW intercepts actual HTTP requests at the network/Service Worker level, allowing your real `fetch`/Axios/TanStack Query client code, headers, status codes, and serialization logic to run untouched without brittle manual `fetch` stubs.",
    language: "javascript",
    keyTakeaway: "MSW tests your real networking stack by intercepting HTTP requests rather than stubbing `fetch`."
  },
  {
    id: "reactjs-medium-102",
    number: 102,
    topic: "Error Boundaries, Portals & Suspense",
    question: "When should you wrap an external non-React DOM library (like Chart.js or Leaflet) inside a React component?",
    answer: "Render an empty container `<div ref={containerRef} />` (never let React render children inside the same node the library mutates), initialize the library inside `useEffect`, update it via its imperative API in another `useEffect`, and call `instance.destroy()` in cleanup.",
    code: `useEffect(() => {
  const chart = new Chart(canvasRef.current, config);
  return () => chart.destroy();
}, [config]);`,
    language: "javascript",
    keyTakeaway: "Isolate third-party DOM libraries in a ref-backed element with `useEffect` creation and cleanup."
  },
  {
    id: "reactjs-medium-103",
    number: 103,
    topic: "Error Boundaries, Portals & Suspense",
    question: "How do you prevent duplicate form submissions when a user double-clicks a Submit button quickly?",
    answer: "Track an `isSubmitting` state (or use React 19 `useActionState` / `useFormStatus` `pending`), guard the handler early with `if (isSubmitting) return`, and set `disabled={isSubmitting}` on the submit button until the request resolves in `finally`.",
    language: "javascript",
    keyTakeaway: "Disable the submit button and guard the handler with `isSubmitting` / `pending` state."
  },
  {
    id: "reactjs-medium-104",
    number: 104,
    topic: "Error Boundaries, Portals & Suspense",
    question: "How do you handle controlled vs uncontrolled input resetting cleanly across different records (like editing User A vs User B)?",
    answer: "Pass `key={selectedUser.id}` to the `<UserEditor key={selectedUser.id} user={selectedUser} />` component. Whenever `selectedUser.id` changes, React unmounts the old editor and mounts a fresh one with initial state derived from the new `user` prop.",
    language: "jsx",
    keyTakeaway: "Changing `key={record.id}` cleanly resets all form state when switching between edited records."
  },
  {
    id: "reactjs-medium-105",
    number: 105,
    topic: "Error Boundaries, Portals & Suspense",
    question: "What is the difference between `useEffect` cleanup on dependency change vs `useEffect` cleanup on unmount?",
    answer: "It is the exact same cleanup function: when dependencies change, React runs the previous render's cleanup *first* (using the previous render's closed-over values) and then runs the new effect; on unmount, React runs the final render's cleanup one last time.",
    language: "javascript",
    keyTakeaway: "Cleanup functions always close over the values from the render that created that specific effect."
  },
  {
    id: "reactjs-medium-106",
    number: 106,
    topic: "Class Components & Legacy",
    question: "What is `React.PureComponent`, and how does `shouldComponentUpdate` optimize class components?",
    answer: "`React.PureComponent` automatically implements `shouldComponentUpdate()` with a shallow comparison of `props` and `state`, skipping re-renders when shallow values haven't changed (the class equivalent of `React.memo`). Overriding `shouldComponentUpdate(nextProps, nextState)` manually lets you customize that bailout check.",
    code: `class PriceTag extends React.PureComponent {
  render() {
    return <span>\${this.props.price}</span>;
  }
}`,
    language: "jsx",
    keyTakeaway: "`PureComponent` shallow-compares props/state in `shouldComponentUpdate`; functional components use `React.memo`."
  },
  {
    id: "reactjs-medium-107",
    number: 107,
    topic: "Component Patterns",
    question: "What is a Higher-Order Component (HOC) in React, and when are custom hooks preferred today?",
    answer: "An HOC is a function `(WrappedComponent) => EnhancedComponent` that wraps a component to inject cross-cutting props or behavior (auth guards, loading spinners, logging). Today, custom hooks replace most HOCs because hooks compose cleanly without wrapper hell or prop-name collisions.",
    code: `function withLoading(Component) {
  return function Enhanced({ isLoading, ...props }) {
    if (isLoading) return <p>Loading...</p>;
    return <Component {...props} />;
  };
}`,
    language: "jsx",
    keyTakeaway: "HOCs wrap components to share logic, though custom hooks are now preferred for cleaner composition."
  },
  {
    id: "reactjs-medium-108",
    number: 108,
    topic: "Class Components & Legacy",
    question: "Which React class lifecycle methods were deprecated in React 16/17, and what replaced them?",
    answer: "`componentWillMount`, `componentWillReceiveProps`, and `componentWillUpdate` were deprecated (prefixed `UNSAFE_`) because they could fire multiple times or cause memory leaks under async/concurrent rendering. Replace them with `componentDidMount`, `static getDerivedStateFromProps` (or keyed resets), and `getSnapshotBeforeUpdate` + `componentDidUpdate`.",
    language: "javascript",
    keyTakeaway: "Avoid `componentWillMount/ReceiveProps/Update`; use `componentDidMount` or functional `useEffect` hooks."
  },
  {
    id: "reactjs-medium-109",
    number: 109,
    topic: "State Management",
    question: "What are the three core principles of Redux (Store, Actions, Reducers), and how does `redux-thunk` handle async logic?",
    answer: "Redux relies on: (1) a **Single Source of Truth** store, (2) **Read-only State** changed only by dispatching plain action objects, and (3) **Pure Reducers** `(state, action) => newState`. Middleware like `redux-thunk` lets action creators return async functions `(dispatch) => ...` so API calls can dispatch loading/success/error actions.",
    code: `const fetchUser = (id) => async (dispatch) => {
  dispatch({ type: "USER_LOADING" });
  const user = await fetch(\`/api/users/\${id}\`).then((r) => r.json());
  dispatch({ type: "USER_LOADED", payload: user });
};`,
    language: "javascript",
    keyTakeaway: "Redux updates state via pure reducers and dispatched actions; `redux-thunk` middleware handles async side effects."
  },
  {
    id: "reactjs-medium-110",
    number: 110,
    topic: "State Management",
    question: "How do you write custom Redux middleware?",
    answer: "Redux middleware uses a curried signature `store => next => action => { ... }`. It intercepts every dispatched action before it hits the reducer—useful for logging, analytics, crash reporting, or auth token injection—and passes control forward by returning `next(action)`.",
    code: `const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Dispatching:", action.type);
  const result = next(action);
  console.log("Next state:", store.getState());
  return result;
};`,
    language: "javascript",
    keyTakeaway: "Redux middleware wraps `next(action)` in `store => next => action` to intercept dispatches."
  },
  {
    id: "reactjs-medium-111",
    number: 111,
    topic: "Routing & Navigation",
    question: "How do dynamic routes, nested routes, and programmatic navigation work in React Router?",
    answer: "React Router maps URL patterns like `/users/:userId` to components and exposes `useParams()` to read `:userId`. Nested routes render child routes inside `<Outlet />`, and `useNavigate()` (replacing legacy `useHistory()`) handles programmatic redirects after form submissions or auth checks.",
    code: `import { useParams, useNavigate } from "react-router-dom";

function UserProfile() {
  const { userId } = useParams();
  const navigate = useNavigate();
  return <button onClick={() => navigate("/dashboard")}>User {userId}</button>;
}`,
    language: "jsx",
    keyTakeaway: "Use `useParams()` for URL params, `<Outlet />` for nested layouts, and `useNavigate()` for programmatic redirects."
  },
  {
    id: "reactjs-medium-112",
    number: 112,
    topic: "Animations & UI",
    question: "How do you animate mounting and unmounting elements cleanly in React?",
    answer: "Because React immediately removes unmounted DOM nodes, pure CSS transitions can't animate exit states alone. Libraries like **Framer Motion** (`<AnimatePresence>` + `motion.div` `exit`) or **React Transition Group** (`CSSTransition`) hold the DOM node until the exit animation completes.",
    code: `import { AnimatePresence, motion } from "framer-motion";

<AnimatePresence>
  {isOpen && (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      Panel
    </motion.div>
  )}
</AnimatePresence>`,
    language: "jsx",
    keyTakeaway: "Use `<AnimatePresence>` (Framer Motion) or `TransitionGroup` to keep unmounting elements alive until exit animations finish."
  },
  {
    id: "reactjs-medium-113",
    number: 113,
    topic: "Integrations",
    question: "How do you integrate GraphQL (Apollo Client) into a React application?",
    answer: "Wrap your app in `<ApolloProvider client={client}>` configured with an `InMemoryCache`, define queries with `gql`, and use the `useQuery(QUERY)` hook inside components to get `{ loading, error, data }` with automatic normalized caching.",
    code: `const { loading, error, data } = useQuery(GET_USERS);
if (loading) return <p>Loading...</p>;
if (error) return <p>Error: {error.message}</p>;`,
    language: "jsx",
    keyTakeaway: "Apollo Client pairs `<ApolloProvider>` + `InMemoryCache` with `useQuery` / `useMutation` hooks."
  },
  {
    id: "reactjs-medium-114",
    number: 114,
    topic: "TypeScript & React",
    question: "What are the best practices for typing React component props, children, and event handlers in TypeScript?",
    answer: "Define an explicit `interface` or `type` for props (`{ title: string; children?: React.ReactNode }`), type event handlers with `React.ChangeEvent<HTMLInputElement>` or `React.FormEvent`, and prefer plain typed functions over `React.FC` for cleaner generics and explicit `children`.",
    code: `interface CardProps {
  title: string;
  onSave: (val: string) => void;
}
function Card({ title, onSave }: CardProps) {
  return <button onClick={() => onSave(title)}>{title}</button>;
}`,
    language: "javascript",
    keyTakeaway: "Type props explicitly with `React.ReactNode` for children and specific `React.*Event` types for DOM events."
  },
  {
    id: "reactjs-medium-115",
    number: 115,
    topic: "React Ecosystem",
    question: "How does React Native differ from React.js for web?",
    answer: "Both share React's component model, hooks, and reconciliation, but React.js renders HTML/CSS into a browser DOM, whereas **React Native** renders native iOS/Android UI primitives (`<View>`, `<Text>`), uses `StyleSheet.create` JS objects (Flexbox by default), and navigates via `react-navigation` instead of browser URLs.",
    language: "jsx",
    keyTakeaway: "React Native swaps browser DOM and CSS for native mobile components (`View`, `Text`) and JS `StyleSheet` objects."
  }
];
