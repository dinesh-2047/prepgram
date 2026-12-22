export const MCQS = [
  {
    id: "reactjs-medium-mcq-001",
    number: 1,
    refQuestionId: "reactjs-medium-001",
    topic: "useRef & Refs",
    question: "What happens in React when you mutate `countRef.current += 1` inside an event handler?",
    code: `const countRef = useRef(0);
function handleClick() {
  countRef.current += 1;
}`,
    language: "javascript",
    options: [
      "The component immediately re-renders",
      "The component re-renders asynchronously after paint",
      "React throws a state-mutation error",
      "The updated value persists across renders without triggering a re-render"
    ],
    correctIndex: 3,
    explanation: "Mutating `ref.current` updates synchronously and persists across renders without scheduling a re-render."
  },
  {
    id: "reactjs-medium-mcq-002",
    number: 2,
    refQuestionId: "reactjs-medium-003",
    topic: "useRef & Refs",
    question: "What does `console.log(divRef.current)` print during the initial render before JSX returns?",
    code: `function Box() {
  const divRef = useRef(null);
  console.log(divRef.current);
  return <div ref={divRef}>Hello</div>;
}`,
    language: "jsx",
    options: [
      "`null`",
      "The `<div>` DOM element",
      "`undefined`",
      "A React Element object"
    ],
    correctIndex: 0,
    explanation: "During initial render, the DOM node does not exist yet; `divRef.current` is assigned during the commit phase after render."
  },
  {
    id: "reactjs-medium-mcq-003",
    number: 3,
    refQuestionId: "reactjs-medium-004",
    topic: "useRef & Refs",
    question: "Why is a module-level `let timerId` variable dangerous compared to `useRef`?",
    code: "",
    language: "javascript",
    options: [
      "Module-level variables cannot store numbers",
      "All mounted instances of the component (and SSR requests) share and overwrite the exact same variable",
      "Module-level variables reset on every re-render",
      "React freezes module-level variables"
    ],
    correctIndex: 1,
    explanation: "Each component instance gets its own isolated `useRef` box, whereas module-level variables are shared globally."
  },
  {
    id: "reactjs-medium-mcq-004",
    number: 4,
    refQuestionId: "reactjs-medium-005",
    topic: "useRef & Refs",
    question: "How did passing a `ref` prop to a custom function component change in React 19?",
    code: "",
    language: "jsx",
    options: [
      "React 19 requires `createRef` inside function components",
      "`ref` is still stripped from `props` and requires `forwardRef` forever",
      "Function components can accept `ref` directly as a regular prop, making `forwardRef` unnecessary",
      "Custom components can no longer receive refs"
    ],
    correctIndex: 2,
    explanation: "React 19 passes `ref` as a standard prop to function components, deprecating `forwardRef`."
  },
  {
    id: "reactjs-medium-mcq-005",
    number: 5,
    refQuestionId: "reactjs-medium-006",
    topic: "useRef & Refs",
    question: "What is `useImperativeHandle` used for?",
    code: "",
    language: "javascript",
    options: [
      "Converting an uncontrolled input into a controlled one",
      "Memoizing expensive calculations inside `useRef`",
      "Forcing a child component to re-render synchronously",
      "Exposing a restricted custom imperative API (like `{ focus }`) on a forwarded `ref` instead of the raw DOM node"
    ],
    correctIndex: 3,
    explanation: "`useImperativeHandle` lets a child component customize what `parentRef.current` exposes."
  },
  {
    id: "reactjs-medium-mcq-006",
    number: 6,
    refQuestionId: "reactjs-medium-007",
    topic: "useRef & Refs",
    question: "In React 18, what argument does React pass to a callback ref `ref={(node) => ...}` when the element unmounts?",
    code: "",
    language: "jsx",
    options: [
      "`null`",
      "`undefined`",
      "The detached DOM node again",
      "A boolean `false`"
    ],
    correctIndex: 0,
    explanation: "In React 18, callback refs receive the DOM element on mount and `null` on unmount (React 19 also supports returning a cleanup function)."
  },
  {
    id: "reactjs-medium-mcq-007",
    number: 7,
    refQuestionId: "reactjs-medium-008",
    topic: "useRef & Refs",
    question: "In a `usePrevious(value)` hook using `useRef` + `useEffect`, why does it return the *previous* render's value?",
    code: `function usePrevious(value) {
  const ref = useRef(undefined);
  useEffect(() => { ref.current = value; }, [value]);
  return ref.current;
}`,
    language: "javascript",
    options: [
      "Because `useRef` automatically lags by one render",
      "Because `return ref.current` runs during render *before* `useEffect` updates `ref.current` post-commit",
      "Because `useEffect` executes before the function returns",
      "Because `value` is cloned asynchronously"
    ],
    correctIndex: 1,
    explanation: "Render reads the old `ref.current` first, then `useEffect` updates `ref.current` after commit for the next render."
  },
  {
    id: "reactjs-medium-mcq-008",
    number: 8,
    refQuestionId: "reactjs-medium-009",
    topic: "useRef & Refs",
    question: "How should you store refs to a dynamic `.map()` list of `<li>` elements without violating Rules of Hooks?",
    code: "",
    language: "jsx",
    options: [
      "Call `useRef(null)` inside the `.map()` callback",
      "Create `useState([])` and push DOM nodes during render",
      "Store a `Map` in a single `useRef(new Map())` and populate/delete entries via callback refs",
      "Use `document.querySelectorAll('li')` during render"
    ],
    correctIndex: 2,
    explanation: "A single `useRef` holding a `Map` paired with callback refs cleanly manages dynamic list refs."
  },
  {
    id: "reactjs-medium-mcq-009",
    number: 9,
    refQuestionId: "reactjs-medium-012",
    topic: "useRef & Refs",
    question: "What new capability did React 19 add to callback refs?",
    code: "",
    language: "jsx",
    options: [
      "Callback refs can call `useState` inside them",
      "Callback refs run only on the server",
      "Callback refs automatically wrap children in `React.memo`",
      "Callback refs can return a cleanup function invoked when the element unmounts or the ref changes"
    ],
    correctIndex: 3,
    explanation: "React 19 lets callback refs return a cleanup function instead of checking `if (node === null)`."
  },
  {
    id: "reactjs-medium-mcq-010",
    number: 10,
    refQuestionId: "reactjs-medium-014",
    topic: "useRef & Refs",
    question: "What happens if you use `React.createRef()` inside a function component instead of `useRef()`?",
    code: "",
    language: "javascript",
    options: [
      "A brand-new `{ current: null }` ref object is created on every re-render, losing stored non-DOM values",
      "`createRef` behaves identically to `useRef` in function components",
      "React throws an invalid hook error",
      "`createRef` persists values globally across all components"
    ],
    correctIndex: 0,
    explanation: "`createRef()` has no hook state slot, so it allocates a fresh ref object on every render."
  },
  {
    id: "reactjs-medium-mcq-011",
    number: 11,
    refQuestionId: "reactjs-medium-016",
    topic: "Memoization & Performance",
    question: "How does `React.memo(MyComponent)` compare incoming props with previous props by default?",
    code: "",
    language: "javascript",
    options: [
      "Deep recursive structural comparison of every nested object",
      "Shallow comparison of each prop key using `Object.is`",
      "`JSON.stringify(prev) === JSON.stringify(next)`",
      "Only compares `props.id` and `props.key`"
    ],
    correctIndex: 1,
    explanation: "`React.memo` checks shallow prop equality using `Object.is` unless a custom comparator is passed."
  },
  {
    id: "reactjs-medium-mcq-012",
    number: 12,
    refQuestionId: "reactjs-medium-017",
    topic: "Memoization & Performance",
    question: "When will a component wrapped in `React.memo` STILL re-render even if its props did not change?",
    code: "",
    language: "javascript",
    options: [
      "When its parent re-renders with identical primitive props",
      "When a sibling component updates its own local state",
      "When its own internal `useState` updates or a `useContext` value it consumes changes",
      "Never—`React.memo` blocks all re-renders"
    ],
    correctIndex: 2,
    explanation: "`React.memo` only skips parent-triggered re-renders; internal state and consumed Context updates still trigger renders."
  },
  {
    id: "reactjs-medium-mcq-013",
    number: 13,
    refQuestionId: "reactjs-medium-018",
    topic: "Memoization & Performance",
    question: "Why does `MemoButton` re-render on every `App` render here?",
    code: `const MemoButton = React.memo(Button);
function App() {
  const [n, setN] = useState(0);
  return <MemoButton onClick={() => setN(x => x + 1)} label="Add" />;
}`,
    language: "jsx",
    options: [
      "`label=\"Add\"` creates a new string reference every render",
      "`React.memo` doesn't support arrow-function components",
      "`useState` disables `React.memo` on all children",
      "The inline `() => setN(...)` creates a new function reference on every `App` render"
    ],
    correctIndex: 3,
    explanation: "Each render allocates a new inline arrow function, causing `prevProps.onClick !== nextProps.onClick`."
  },
  {
    id: "reactjs-medium-mcq-014",
    number: 14,
    refQuestionId: "reactjs-medium-020",
    topic: "Memoization & Performance",
    question: "Which statement accurately relates `useCallback(fn, deps)` and `useMemo`?",
    code: "",
    language: "javascript",
    options: [
      "`useCallback(fn, deps)` is equivalent to `useMemo(() => fn, deps)`",
      "`useCallback` runs `fn` during render, while `useMemo` does not",
      "`useMemo` only caches functions, while `useCallback` caches numbers",
      "`useCallback` automatically memoizes child JSX elements"
    ],
    correctIndex: 0,
    explanation: "`useCallback(fn, deps)` returns the memoized function `fn` itself; `useMemo(() => val, deps)` calls the factory and caches the result."
  },
  {
    id: "reactjs-medium-mcq-015",
    number: 15,
    refQuestionId: "reactjs-medium-022",
    topic: "Memoization & Performance",
    question: "Why does `<MemoPanel><Header /></MemoPanel>` re-render `MemoPanel` whenever the parent re-renders?",
    code: "",
    language: "jsx",
    options: [
      "`React.memo` ignores components that accept `children`",
      "`<Header />` creates a new React element object for `props.children` on every parent render",
      "JSX children are always mutated in place",
      "`Header` automatically subscribes `MemoPanel` to parent state"
    ],
    correctIndex: 1,
    explanation: "`<Header />` evaluates to a fresh `{ type: Header, ... }` object each render, failing shallow `Object.is` on `children`."
  },
  {
    id: "reactjs-medium-mcq-016",
    number: 16,
    refQuestionId: "reactjs-medium-023",
    topic: "Memoization & Performance",
    question: "When `hover` changes in `Wrapper`, does `<ExpensiveTree />` re-render?",
    code: `function Wrapper({ children }) {
  const [hover, setHover] = useState(false);
  return <div onMouseEnter={() => setHover(true)}>{children}</div>;
}
// Usage in App: <Wrapper><ExpensiveTree /></Wrapper>`,
    language: "jsx",
    options: [
      "Yes, because `Wrapper` re-renders every child inside its JSX",
      "Yes, unless `Wrapper` uses `useCallback`",
      "No, because `children` is the unchanged React element created earlier by `App`",
      "No, because `onMouseEnter` never triggers re-renders"
    ],
    correctIndex: 2,
    explanation: "`App` did not re-render, so `Wrapper` receives the exact same `children` element reference and React bails out of `<ExpensiveTree />`."
  },
  {
    id: "reactjs-medium-mcq-017",
    number: 17,
    refQuestionId: "reactjs-medium-025",
    topic: "Memoization & Performance",
    question: "What problem occurs in `<AuthContext value={{ user, logout }}>{children}</AuthContext>`?",
    code: "",
    language: "jsx",
    options: [
      "Context values cannot hold functions like `logout`",
      "Context throws an error if `user` is `null`",
      "Child components cannot destructure `user`",
      "A new `{ user, logout }` object reference is created every time the parent renders, forcing all consumers to re-render"
    ],
    correctIndex: 3,
    explanation: "Wrap the provider's object `value` in `useMemo` (and callbacks in `useCallback`) so unrelated parent renders don't re-render consumers."
  },
  {
    id: "reactjs-medium-mcq-018",
    number: 18,
    refQuestionId: "reactjs-medium-026",
    topic: "Memoization & Performance",
    question: "What does the React Compiler (`babel-plugin-react-compiler`) primarily automate?",
    code: "",
    language: "javascript",
    options: [
      "Automatic fine-grained memoization of values, callbacks, and JSX at build time",
      "Converting class components into Web Components",
      "Generating REST APIs from `useEffect` hooks",
      "Removing the Virtual DOM from React"
    ],
    correctIndex: 0,
    explanation: "The React Compiler analyzes Rules-of-React-compliant code and inserts automatic memoization at compile time."
  },
  {
    id: "reactjs-medium-mcq-019",
    number: 19,
    refQuestionId: "reactjs-medium-027",
    topic: "Memoization & Performance",
    question: "How can you make `handleAdd` keep a completely stable identity (`[]` deps) while still incrementing `count`?",
    code: `// Currently breaks stability because [count] changes:
const handleAdd = useCallback(() => setCount(count + 1), [count]);`,
    language: "javascript",
    options: [
      "Remove `count` from deps and keep `setCount(count + 1)`",
      "Use a functional updater: `useCallback(() => setCount(c => c + 1), [])`",
      "Wrap `count` in `useMemo`",
      "Replace `useCallback` with `useEffect`"
    ],
    correctIndex: 1,
    explanation: "`setCount(c => c + 1)` doesn't read `count` from closure, allowing an empty `[]` dependency array."
  },
  {
    id: "reactjs-medium-mcq-020",
    number: 20,
    refQuestionId: "reactjs-medium-031",
    topic: "useReducer & State Patterns",
    question: "What are the three arguments accepted by `useReducer(reducer, initialArg, init)`?",
    code: "",
    language: "javascript",
    options: [
      "Current state, action object, and callback",
      "State key, default value, and context",
      "Pure reducer function, initial argument, and optional lazy `init` function",
      "Initial state, dispatch function, and dependency array"
    ],
    correctIndex: 2,
    explanation: "`useReducer` takes `(reducer, initialArg, init?)` and returns `[state, dispatch]`."
  },
  {
    id: "reactjs-medium-mcq-021",
    number: 21,
    refQuestionId: "reactjs-medium-033",
    topic: "useReducer & State Patterns",
    question: "Why can you safely omit `dispatch` from `useEffect` and `useCallback` dependency arrays?",
    code: "",
    language: "javascript",
    options: [
      "ESLint disables checking `dispatch`",
      "`dispatch` is recreated only when state becomes `null`",
      "`dispatch` is a global function on `window`",
      "React guarantees `dispatch` has a stable function identity across the component's lifetime"
    ],
    correctIndex: 3,
    explanation: "React guarantees `dispatch` identity never changes between renders."
  },
  {
    id: "reactjs-medium-mcq-022",
    number: 22,
    refQuestionId: "reactjs-medium-035",
    topic: "useReducer & State Patterns",
    question: "Which action inside a `useReducer` reducer function is a bug?",
    code: "",
    language: "javascript",
    options: [
      "Calling `state.items.push(action.item); return state;`",
      "Returning `{ ...state, items: [...state.items, action.item] }`",
      "Returning `state` unchanged for an unknown action type",
      "Computing `nextCount` purely from `state.count + action.step`"
    ],
    correctIndex: 0,
    explanation: "Mutating `state.items` in place violates reducer purity and keeps the same `state` reference, preventing re-renders."
  },
  {
    id: "reactjs-medium-mcq-023",
    number: 23,
    refQuestionId: "reactjs-medium-037",
    topic: "useReducer & State Patterns",
    question: "When pairing `useReducer` with `useContext`, why put `state` and `dispatch` into two separate Contexts?",
    code: "",
    language: "javascript",
    options: [
      "React Context only allows one value per Provider",
      "Components that only call `dispatch` won't re-render whenever `state` changes",
      "`dispatch` cannot be serialized inside objects",
      "Putting them together causes an infinite loop"
    ],
    correctIndex: 1,
    explanation: "Separating `StateContext` and `DispatchContext` prevents action-only consumers from re-rendering on state updates."
  },
  {
    id: "reactjs-medium-mcq-024",
    number: 24,
    refQuestionId: "reactjs-medium-040",
    topic: "useReducer & State Patterns",
    question: "What happens if a `useReducer` reducer returns the exact same `state` reference (`return state;`)?",
    code: "",
    language: "javascript",
    options: [
      "React re-renders the component and all its children anyway",
      "React resets state to `initialState`",
      "React bails out via `Object.is` and skips re-rendering",
      "React logs a warning in `StrictMode`"
    ],
    correctIndex: 2,
    explanation: "Returning the identical `state` reference tells React nothing changed, skipping the re-render."
  },
  {
    id: "reactjs-medium-mcq-025",
    number: 25,
    refQuestionId: "reactjs-medium-042",
    topic: "useReducer & State Patterns",
    question: "Two sibling `<Panel>` components must ensure only one panel is open at a time. What is the idiomatic React solution?",
    code: "",
    language: "jsx",
    options: [
      "Store `openId` in `window.openPanelId`",
      "Have each `<Panel>` query the DOM to close the other",
      "Synchronize them with `localStorage` and `setInterval`",
      "Lift the `activeIndex` state up to their common parent and pass `isOpen` + `onToggle` props down"
    ],
    correctIndex: 3,
    explanation: "Lifting shared state up to the lowest common ancestor keeps sibling components cleanly synchronized."
  },
  {
    id: "reactjs-medium-mcq-026",
    number: 26,
    refQuestionId: "reactjs-medium-045",
    topic: "useContext & Communication",
    question: "When does `useContext(ThemeContext)` return `\"light\"` here?",
    code: `const ThemeContext = createContext("light");
// Tree: <ThemeContext.Provider value={undefined}><Child /></ThemeContext.Provider>`,
    language: "jsx",
    options: [
      "Only when `Child` has NO ancestor `ThemeContext` Provider above it (here it receives `undefined`)",
      "Whenever the Provider passes `value={undefined}`",
      "Whenever `Child` passes `\"light\"` to `useContext`",
      "Never; `createContext` ignores its argument"
    ],
    correctIndex: 0,
    explanation: "`createContext(defaultValue)` is only used when no matching Provider exists above the consumer in the tree."
  },
  {
    id: "reactjs-medium-mcq-027",
    number: 27,
    refQuestionId: "reactjs-medium-046",
    topic: "useContext & Communication",
    question: "Which Context provider syntax was introduced in React 19?",
    code: "",
    language: "jsx",
    options: [
      "`<ThemeContext.Provide value=\"dark\">`",
      "`<ThemeContext value=\"dark\">` directly without `.Provider`",
      "`useProvider(ThemeContext, \"dark\")`",
      "`<Context.Set ctx={ThemeContext} value=\"dark\">`"
    ],
    correctIndex: 1,
    explanation: "React 19 lets you render `<MyContext value={...}>` directly instead of `<MyContext.Provider>`."
  },
  {
    id: "reactjs-medium-mcq-028",
    number: 28,
    refQuestionId: "reactjs-medium-047",
    topic: "useContext & Communication",
    question: "What is the main advantage of wrapping `useContext(AuthContext)` in a `useAuth()` custom hook?",
    code: "",
    language: "javascript",
    options: [
      "It prevents consumers from re-rendering when `AuthContext` changes",
      "It caches context values across browser reloads",
      "It lets you throw an informative error immediately if rendered outside `<AuthProvider>`",
      "It allows Context to work without a Provider"
    ],
    correctIndex: 2,
    explanation: "A `useAuth()` hook encapsulates null-checking and throws a clear developer error when `<AuthProvider>` is missing."
  },
  {
    id: "reactjs-medium-mcq-029",
    number: 29,
    refQuestionId: "reactjs-medium-048",
    topic: "useContext & Communication",
    question: "In `<Provider value={val}><MemoMiddle><Leaf /></MemoMiddle></Provider>`, if `Leaf` calls `useContext` and `val` changes, what happens?",
    code: "",
    language: "jsx",
    options: [
      "`React.memo` on `MemoMiddle` blocks `Leaf` from receiving the new context",
      "Both `MemoMiddle` and `Leaf` skip re-rendering",
      "Only `MemoMiddle` re-renders",
      "`Leaf` still re-renders directly because Context updates bypass `React.memo` ancestors"
    ],
    correctIndex: 3,
    explanation: "Context propagates directly to `useContext` subscribers regardless of intermediate `React.memo` wrappers."
  },
  {
    id: "reactjs-medium-mcq-030",
    number: 30,
    refQuestionId: "reactjs-medium-049",
    topic: "useContext & Communication",
    question: "What does `useContext(ThemeContext)` return inside `<Sidebar />`?",
    code: `<ThemeContext value="light">
  <ThemeContext value="dark">
    <Sidebar />
  </ThemeContext>
</ThemeContext>`,
    language: "jsx",
    options: [
      "`\"dark\"`, from the nearest ancestor Provider",
      "`\"light\"`, from the outermost Provider",
      "An array `[\"light\", \"dark\"]`",
      "`undefined`, because nested Providers conflict"
    ],
    correctIndex: 0,
    explanation: "React reads from the closest matching Provider above the consumer in the component tree."
  },
  {
    id: "reactjs-medium-mcq-031",
    number: 31,
    refQuestionId: "reactjs-medium-051",
    topic: "useContext & Communication",
    question: "Why might Zustand or Redux outperform `useContext` for large frequently-updated app stores?",
    code: "",
    language: "javascript",
    options: [
      "Context cannot store nested arrays",
      "External stores support selector subscriptions so components only re-render when their selected slice changes",
      "Context runs synchronously on the server only",
      "Redux skips the Virtual DOM completely"
    ],
    correctIndex: 1,
    explanation: "Context has no built-in selector mechanism, so any value change re-renders every consumer."
  },
  {
    id: "reactjs-medium-mcq-032",
    number: 32,
    refQuestionId: "reactjs-medium-053",
    topic: "useContext & Communication",
    question: "How does React 19's `use(MyContext)` differ from `useContext(MyContext)`?",
    code: "",
    language: "javascript",
    options: [
      "`use()` only works in class components",
      "`use()` automatically memoizes the context value",
      "`use()` can be called conditionally inside `if` blocks or after early returns",
      "`use()` mutates context synchronously"
    ],
    correctIndex: 2,
    explanation: "Unlike `useContext`, React 19's `use(Context)` is not restricted to unconditional top-level calls."
  },
  {
    id: "reactjs-medium-mcq-033",
    number: 33,
    refQuestionId: "reactjs-medium-057",
    topic: "Custom Hooks",
    question: "Why must custom React hooks always begin with the prefix `use` (e.g., `useWindowSize`)?",
    code: "",
    language: "javascript",
    options: [
      "The JavaScript runtime rejects any function calling `useState` unless named `use*`",
      "Babel turns `use*` functions into Web Workers",
      "It makes the function return a Promise automatically",
      "It signals to React's ESLint plugin and compiler that the function calls hooks and obeys the Rules of Hooks"
    ],
    correctIndex: 3,
    explanation: "The `use` naming convention allows static linting/compiler tools to verify Rules of Hooks inside and around the function."
  },
  {
    id: "reactjs-medium-mcq-034",
    number: 34,
    refQuestionId: "reactjs-medium-058",
    topic: "Custom Hooks",
    question: "Two separate `<SearchBox />` components both call `useDebounce(text, 300)`. Do they share state?",
    code: "",
    language: "javascript",
    options: [
      "No, each component instance gets its own isolated state inside `useDebounce`",
      "Yes, custom hooks act as global singletons",
      "Yes, unless passed a unique `key` to `useDebounce`",
      "Only if they share the same parent component"
    ],
    correctIndex: 0,
    explanation: "Custom hooks reuse stateful logic, not state—each component call site gets independent hook instances."
  },
  {
    id: "reactjs-medium-mcq-035",
    number: 35,
    refQuestionId: "reactjs-medium-059",
    topic: "Custom Hooks",
    question: "In `useDebounce(value, delay)`, what does the cleanup `return () => clearTimeout(id)` accomplish?",
    code: "",
    language: "javascript",
    options: [
      "It immediately forces `debounced` to update synchronously",
      "It cancels the previous timer whenever `value` changes before `delay` elapses",
      "It prevents `useEffect` from running on mount",
      "It clears `value` back to `\"\"`"
    ],
    correctIndex: 1,
    explanation: "Clearing the old timeout before scheduling a new one ensures only the final pause after typing triggers `setDebounced`."
  },
  {
    id: "reactjs-medium-mcq-036",
    number: 36,
    refQuestionId: "reactjs-medium-062",
    topic: "Custom Hooks",
    question: "In a `useClickOutside(ref, onClose)` hook, which condition detects a click *outside* the referenced element?",
    code: "",
    language: "javascript",
    options: [
      "`if (e.target === ref.current) onClose();`",
      "`if (ref.current.parentNode === e.target) onClose();`",
      "`if (ref.current && !ref.current.contains(e.target)) onClose();`",
      "`if (!ref.current.contains(document.body)) onClose();`"
    ],
    correctIndex: 2,
    explanation: "`Node.contains(e.target)` returns `false` when the clicked target is outside `ref.current` and its descendants."
  },
  {
    id: "reactjs-medium-mcq-037",
    number: 37,
    refQuestionId: "reactjs-medium-065",
    topic: "Custom Hooks",
    question: "In `useInterval(callback, delay)`, why store `callback` in a `useRef` instead of putting `callback` in the interval `useEffect` deps?",
    code: "",
    language: "javascript",
    options: [
      "Functions cannot be placed in `useEffect` dependency arrays",
      "`useRef` executes callbacks faster than closures",
      "`setInterval` ignores closures unless wrapped in `useRef`",
      "So an inline `callback` changing every render reads latest state without clearing and restarting the interval"
    ],
    correctIndex: 3,
    explanation: "Syncing the latest callback into a ref lets the running interval invoke the freshest closure without resetting the timer."
  },
  {
    id: "reactjs-medium-mcq-038",
    number: 38,
    refQuestionId: "reactjs-medium-067",
    topic: "Custom Hooks",
    question: "Which React Testing Library utility lets you test a custom hook directly without manually writing a dummy component?",
    code: "",
    language: "javascript",
    options: [
      "`renderHook`",
      "`testHook`",
      "`mountHook`",
      "`shallowHook`"
    ],
    correctIndex: 0,
    explanation: "`renderHook(() => useMyHook())` from `@testing-library/react` mounts a test harness and exposes `result.current`."
  },
  {
    id: "reactjs-medium-mcq-039",
    number: 39,
    refQuestionId: "reactjs-medium-070",
    topic: "Custom Hooks",
    question: "You extract `formatCurrency(amount, currency)` into a helper file. It calls no hooks. Should it be named `useFormatCurrency`?",
    code: "",
    language: "javascript",
    options: [
      "Yes, every React helper should start with `use`",
      "No, functions that don't call hooks should be plain functions so they can run inside conditions or loops",
      "Yes, so `React.memo` caches it automatically",
      "Only if it returns JSX"
    ],
    correctIndex: 1,
    explanation: "Reserve the `use` prefix strictly for functions that call React hooks so callers aren't restricted by Rules of Hooks."
  },
  {
    id: "reactjs-medium-mcq-040",
    number: 40,
    refQuestionId: "reactjs-medium-071",
    topic: "Stale Closures & Async Patterns",
    question: "What does the interval log every second after `count` is incremented to `5` via a button?",
    code: `function Timer() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => console.log(count), 1000);
    return () => clearInterval(id);
  }, []);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}`,
    language: "jsx",
    options: [
      "`5` every second",
      "`0, 1, 2, 3, 4, 5`",
      "`0` forever because the interval callback closed over the initial render's `count`",
      "`undefined`"
    ],
    correctIndex: 2,
    explanation: "With `[]` deps, the `setInterval` callback captures `count = 0` from mount and never sees later values."
  },
  {
    id: "reactjs-medium-mcq-041",
    number: 41,
    refQuestionId: "reactjs-medium-072",
    topic: "Stale Closures & Async Patterns",
    question: "How do you fix a `setInterval(..., [])` effect that must increment `count` every second?",
    code: "",
    language: "javascript",
    options: [
      "Call `setCount(count + 1)` with `[]`",
      "Mutate `count++` directly inside `setInterval`",
      "Pass `count` to `useMemo`",
      "Use `setCount(c => c + 1)` so the updater doesn't depend on the stale `count` closure"
    ],
    correctIndex: 3,
    explanation: "Functional updaters receive the latest queued state from React at update time."
  },
  {
    id: "reactjs-medium-mcq-042",
    number: 42,
    refQuestionId: "reactjs-medium-073",
    topic: "Stale Closures & Async Patterns",
    question: "A user types `'a'`, then `'ab'` quickly. The fetch for `'a'` resolves *after* `'ab'`. Without cleanup, what happens?",
    code: "",
    language: "javascript",
    options: [
      "A race condition where stale `'a'` results overwrite `'ab'` results",
      "React automatically cancels the older `fetch` call",
      "Both result lists are merged by React",
      "`useState` rejects the older promise"
    ],
    correctIndex: 0,
    explanation: "React does not auto-cancel network requests; you must use `AbortController` or an `ignore` cleanup flag."
  },
  {
    id: "reactjs-medium-mcq-043",
    number: 43,
    refQuestionId: "reactjs-medium-075",
    topic: "Stale Closures & Async Patterns",
    question: "Why does this `useEffect` fetch endlessly even when `page` never changes?",
    code: `function Users({ page }) {
  const options = { page, limit: 10 };
  useEffect(() => {
    fetchUsers(options).then(setUsers);
  }, [options]);
}`,
    language: "javascript",
    options: [
      "`fetchUsers` mutates `page`",
      "`options` is recreated on every render, so `[options]` sees a new reference after `setUsers` re-renders",
      "Objects cannot be passed to `fetchUsers`",
      "`limit: 10` is not in the dependency array"
    ],
    correctIndex: 1,
    explanation: "Creating `options` during render produces a new object reference each render, re-triggering the effect on every `setUsers`."
  },
  {
    id: "reactjs-medium-mcq-044",
    number: 44,
    refQuestionId: "reactjs-medium-077",
    topic: "Stale Closures & Async Patterns",
    question: "What is a 'request waterfall' in React components?",
    code: "",
    language: "javascript",
    options: [
      "Aborting multiple parallel requests at once",
      "Caching responses in IndexedDB",
      "Sequential fetching where a parent waits for its fetch to finish before mounting a child that starts its own fetch",
      "Retrying a 500 error with exponential backoff"
    ],
    correctIndex: 2,
    explanation: "Waterfalls serialize independent requests across mount boundaries; hoist and parallelize with `Promise.all` or route loaders."
  },
  {
    id: "reactjs-medium-mcq-045",
    number: 45,
    refQuestionId: "reactjs-medium-078",
    topic: "Stale Closures & Async Patterns",
    question: "When implementing an Optimistic UI toggle for a 'Like' button, what must you do in the `catch` block if the API fails?",
    code: "",
    language: "javascript",
    options: [
      "Reload the browser tab immediately",
      "Leave the optimistic state in place and retry silently forever",
      "Clear all React state",
      "Roll back the state to its previous snapshot and inform the user"
    ],
    correctIndex: 3,
    explanation: "Optimistic UI requires saving the prior state snapshot so failures can cleanly revert the UI."
  },
  {
    id: "reactjs-medium-mcq-046",
    number: 46,
    refQuestionId: "reactjs-medium-079",
    topic: "Stale Closures & Async Patterns",
    question: "Why is recursive `setTimeout` after `fetch` completes often safer for polling than `setInterval`?",
    code: "",
    language: "javascript",
    options: [
      "If a request is slower than the poll delay, recursive `setTimeout` prevents overlapping requests from piling up",
      "`setInterval` cannot be cleared in `useEffect` cleanup",
      "`setTimeout` runs on a background Web Worker",
      "`setInterval` pauses when state updates"
    ],
    correctIndex: 0,
    explanation: "Scheduling the next timeout in `finally` guarantees at least `delay` ms between the end of one request and the start of the next."
  },
  {
    id: "reactjs-medium-mcq-047",
    number: 47,
    refQuestionId: "reactjs-medium-080",
    topic: "Stale Closures & Async Patterns",
    question: "Which capability do TanStack Query and SWR provide that raw `useEffect` fetching lacks out of the box?",
    code: "",
    language: "javascript",
    options: [
      "Compiling JSX markup",
      "Request deduplication, caching, stale-while-revalidate background refetching, and retries",
      "Replacing the browser's `fetch` API with WebSockets",
      "Eliminating the need for `useState` anywhere in the app"
    ],
    correctIndex: 1,
    explanation: "Server-state libraries manage caching, deduping identical requests, retries, and background synchronization automatically."
  },
  {
    id: "reactjs-medium-mcq-048",
    number: 48,
    refQuestionId: "reactjs-medium-084",
    topic: "Stale Closures & Async Patterns",
    question: "When is storing filter/sort/page state in URL search params (`useSearchParams`) better than `useState`?",
    code: "",
    language: "javascript",
    options: [
      "For ephemeral hover tooltips",
      "For sensitive passwords and credit card numbers",
      "When users should be able to bookmark, refresh, share links, and use Back/Forward navigation",
      "Whenever state updates 60 times per second during drag-and-drop"
    ],
    correctIndex: 2,
    explanation: "URL search params persist across refreshes and make filtered/paginated views shareable."
  },
  {
    id: "reactjs-medium-mcq-049",
    number: 49,
    refQuestionId: "reactjs-medium-085",
    topic: "Error Boundaries, Portals & Suspense",
    question: "Which error will an Error Boundary **NOT** catch?",
    code: "",
    language: "jsx",
    options: [
      "An error thrown inside a child component's render function",
      "An error thrown inside a child component's `useLayoutEffect`",
      "An error thrown inside a child component's constructor",
      "An uncaught error thrown inside an `onClick` event handler"
    ],
    correctIndex: 3,
    explanation: "Error Boundaries catch render/lifecycle errors in descendants, not errors inside event handlers or async callbacks."
  },
  {
    id: "reactjs-medium-mcq-050",
    number: 50,
    refQuestionId: "reactjs-medium-087",
    topic: "Error Boundaries, Portals & Suspense",
    question: "What are the distinct roles of `getDerivedStateFromError` and `componentDidCatch` in an Error Boundary?",
    code: "",
    language: "javascript",
    options: [
      "`getDerivedStateFromError` returns fallback UI state during render; `componentDidCatch` logs errors during commit",
      "`componentDidCatch` prevents errors in event handlers; `getDerivedStateFromError` logs them",
      "Both run synchronously before render and must be pure",
      "`getDerivedStateFromError` is only for development mode"
    ],
    correctIndex: 0,
    explanation: "`getDerivedStateFromError` updates state to show fallback UI, while `componentDidCatch` handles logging side effects."
  },
  {
    id: "reactjs-medium-mcq-051",
    number: 51,
    refQuestionId: "reactjs-medium-090",
    topic: "Error Boundaries, Portals & Suspense",
    question: "Why use `createPortal(modalJsx, document.body)` instead of rendering the modal directly inside a card component?",
    code: "",
    language: "jsx",
    options: [
      "Portals automatically add keyboard focus trapping",
      "It renders the DOM into `document.body`, escaping parent `overflow: hidden` or `z-index` stacking contexts",
      "Portals skip React's Virtual DOM reconciliation",
      "Modals inside normal components cannot use `useState`"
    ],
    correctIndex: 1,
    explanation: "Portals physically mount DOM output in another container (like `document.body`) while staying logically in the React tree."
  },
  {
    id: "reactjs-medium-mcq-052",
    number: 52,
    refQuestionId: "reactjs-medium-091",
    topic: "Error Boundaries, Portals & Suspense",
    question: "When a `<button>` inside a Portal mounted on `document.body` is clicked, how does the React `onClick` event bubble?",
    code: `<div onClick={handleParentClick}>
  {createPortal(<button>Click</button>, document.body)}
</div>`,
    language: "jsx",
    options: [
      "It does NOT trigger `handleParentClick` because `document.body` is outside the `<div>` in the DOM",
      "It bubbles only to `window`",
      "It STILL bubbles up to `handleParentClick` because React events bubble through the React component tree",
      "React throws a cross-tree event error"
    ],
    correctIndex: 2,
    explanation: "Portals preserve React tree hierarchy for both Context and SyntheticEvent bubbling."
  },
  {
    id: "reactjs-medium-mcq-053",
    number: 53,
    refQuestionId: "reactjs-medium-093",
    topic: "Error Boundaries, Portals & Suspense",
    question: "What happens when `AdminChart = lazy(() => import('./AdminChart'))` is rendered inside `<Suspense fallback={<Spinner />}>` for the first time?",
    code: "",
    language: "jsx",
    options: [
      "React blocks rendering the entire app until the file downloads",
      "React renders `null` until reload",
      "React downloads the chunk synchronously via XHR",
      "React displays `<Spinner />` while fetching the chunk, then swaps in `<AdminChart />` once loaded"
    ],
    correctIndex: 3,
    explanation: "`<Suspense>` displays its `fallback` while lazy dynamic imports are loading and reveals the component once ready."
  },
  {
    id: "reactjs-medium-mcq-054",
    number: 54,
    refQuestionId: "reactjs-medium-094",
    topic: "Error Boundaries, Portals & Suspense",
    question: "How do you load a named export `export function Report()` using `React.lazy`?",
    code: "",
    language: "javascript",
    options: [
      "`lazy(() => import('./Reports').then(m => ({ default: m.Report })))`",
      "`lazy(() => import('./Reports').Report)`",
      "`lazy('./Reports', 'Report')`",
      "`lazy(() => require('./Reports').Report)`"
    ],
    correctIndex: 0,
    explanation: "`React.lazy` expects a module object with a `default` export, so map named exports to `{ default: m.Report }`."
  },
  {
    id: "reactjs-medium-mcq-055",
    number: 55,
    refQuestionId: "reactjs-medium-095",
    topic: "Error Boundaries, Portals & Suspense",
    question: "What bug occurs if you call `const LazyModal = lazy(() => import('./Modal'))` *inside* a component function?",
    code: "",
    language: "jsx",
    options: [
      "Bundlers refuse to split the chunk",
      "Every parent re-render creates a new `LazyModal` component identity, unmounting/remounting and resetting state",
      "`Suspense` ignores lazy components declared inside functions",
      "It leaks memory into `localStorage`"
    ],
    correctIndex: 1,
    explanation: "Always declare `React.lazy` components outside components at module scope so their identity stays stable."
  },
  {
    id: "reactjs-medium-mcq-056",
    number: 56,
    refQuestionId: "reactjs-medium-097",
    topic: "Error Boundaries, Portals & Suspense",
    question: "What happens if a `React.lazy` chunk fails to load due to an offline network and there is NO `ErrorBoundary` above `<Suspense>`?",
    code: "",
    language: "jsx",
    options: [
      "`<Suspense>` automatically retries 5 times and renders its `fallback`",
      "React silently renders `null`",
      "The rejected import Promise triggers an uncaught error that crashes the React tree",
      "The browser refreshes automatically"
    ],
    correctIndex: 2,
    explanation: "Always wrap `<Suspense>` in an `<ErrorBoundary>` to catch network/chunk-load rejections gracefully."
  },
  {
    id: "reactjs-medium-mcq-057",
    number: 57,
    refQuestionId: "reactjs-medium-098",
    topic: "Error Boundaries, Portals & Suspense",
    question: "Why place separate `<Suspense>` boundaries around independent dashboard widgets instead of one giant `<Suspense>` at the root?",
    code: "",
    language: "jsx",
    options: [
      "Multiple `<Suspense>` boundaries reduce bundle size",
      "React only allows 1 lazy component per `<Suspense>`",
      "Root `<Suspense>` breaks `useContext`",
      "Granular `<Suspense>` lets fast widgets render immediately without being hidden behind a single slow widget's spinner"
    ],
    correctIndex: 3,
    explanation: "Granular `<Suspense>` boundaries isolate loading fallbacks to the slow subtrees."
  },
  {
    id: "reactjs-medium-mcq-058",
    number: 58,
    refQuestionId: "reactjs-medium-100",
    topic: "Error Boundaries, Portals & Suspense",
    question: "Which React Testing Library query best aligns with testing accessibility and user behavior?",
    code: "",
    language: "javascript",
    options: [
      "`screen.getByRole('button', { name: /save/i })`",
      "`container.querySelector('.btn-primary-123')`",
      "`wrapper.state('isSaved')`",
      "`screen.getByTestId('save-btn')` as the very first choice"
    ],
    correctIndex: 0,
    explanation: "RTL recommends querying by accessible role and visible label (`getByRole`) first."
  },
  {
    id: "reactjs-medium-mcq-059",
    number: 59,
    refQuestionId: "reactjs-medium-002",
    topic: "useRef & Refs",
    question: "Which statement correctly compares `useState` and `useRef`?",
    code: "",
    language: "javascript",
    options: [
      "`useState` updates synchronously; `useRef` updates asynchronously",
      "`useState` triggers a re-render on update; mutating `ref.current` does not trigger a re-render",
      "`useRef` resets on every re-render; `useState` persists",
      "`useRef` can only hold DOM elements"
    ],
    correctIndex: 1,
    explanation: "`useState` drives UI re-renders; `useRef` stores persistent mutable values without re-rendering."
  },
  {
    id: "reactjs-medium-mcq-060",
    number: 60,
    refQuestionId: "reactjs-medium-010",
    topic: "useRef & Refs",
    question: "Why shouldn't you display `{renderCountRef.current}` inside returned JSX as UI state?",
    code: "",
    language: "jsx",
    options: [
      "JSX throws an error if you access `.current`",
      "`ref.current` is always `null` in JSX",
      "Because changing `ref.current` doesn't schedule a re-render, and reading/writing mutable refs during render breaks Concurrent purity",
      "`useRef` values are hidden in production builds"
    ],
    correctIndex: 2,
    explanation: "UI values that should reflect updates belong in `useState`/`useReducer`, not mutable refs read during render."
  },
  {
    id: "reactjs-medium-mcq-061",
    number: 61,
    refQuestionId: "reactjs-medium-011",
    topic: "useRef & Refs",
    question: "What is inefficient about `const playerRef = useRef(new VideoEngine())`?",
    code: "",
    language: "javascript",
    options: [
      "`useRef` cannot accept class instances",
      "It throws an error in `StrictMode`",
      "`playerRef.current` becomes `undefined` after the first render",
      "`new VideoEngine()` is constructed and discarded on every re-render even though `useRef` only uses the first value"
    ],
    correctIndex: 3,
    explanation: "Just like `useState`, passing an expression to `useRef(...)` evaluates it every render; initialize lazily with `if (!ref.current)`."
  },
  {
    id: "reactjs-medium-mcq-062",
    number: 62,
    refQuestionId: "reactjs-medium-013",
    topic: "useRef & Refs",
    question: "How can a component assign the same DOM `<input>` element to both an internal `localRef` and an external `forwardedRef`?",
    code: "",
    language: "jsx",
    options: [
      "Pass a callback ref `ref={(node) => { localRef.current = node; assignRef(forwardedRef, node); }}`",
      "Pass `ref={[localRef, forwardedRef]}`",
      "Pass two `ref` props on `<input>`",
      "Copy `localRef` inside `useState`"
    ],
    correctIndex: 0,
    explanation: "A single callback ref (or `mergeRefs` helper) can update both object refs and function refs."
  },
  {
    id: "reactjs-medium-mcq-063",
    number: 63,
    refQuestionId: "reactjs-medium-019",
    topic: "Memoization & Performance",
    question: "When is `useMemo` genuinely justified?",
    code: "",
    language: "javascript",
    options: [
      "On simple arithmetic like `const sum = a + b`",
      "For an expensive calculation (e.g., filtering/aggregating thousands of items) or stabilizing an object passed to `React.memo`/`useEffect`",
      "Around every single string template in JSX",
      "To prevent a component's own `useState` from updating"
    ],
    correctIndex: 1,
    explanation: "`useMemo` has memory and comparison overhead; use it for costly computations or reference stability."
  },
  {
    id: "reactjs-medium-mcq-064",
    number: 64,
    refQuestionId: "reactjs-medium-024",
    topic: "Memoization & Performance",
    question: "What subtle bug can happen with `React.memo(Item, (prev, next) => prev.id === next.id)` if `Item` also receives an `onClick` prop?",
    code: "",
    language: "javascript",
    options: [
      "It forces `Item` to re-render twice",
      "`prev.id === next.id` throws when `id` is a string",
      "`Item` skips updates when `onClick` changes, leaving it invoking a stale closure from an earlier render",
      "`React.memo` ignores custom comparators on function components"
    ],
    correctIndex: 2,
    explanation: "Ignoring callback props in a custom `arePropsEqual` function can trap stale closures inside the memoized child."
  },
  {
    id: "reactjs-medium-mcq-065",
    number: 65,
    refQuestionId: "reactjs-medium-028",
    topic: "Memoization & Performance",
    question: "Should your application logic break if React discards a `useMemo` cache entry and recomputes it?",
    code: "",
    language: "javascript",
    options: [
      "Yes, `useMemo` guarantees permanent caching for the component's lifetime",
      "Yes, unless `useRef` is used inside `useMemo`",
      "Only in `StrictMode`",
      "No, `useMemo` is strictly a performance optimization, so recomputation must always produce the same valid result"
    ],
    correctIndex: 3,
    explanation: "React may discard `useMemo` caches in future versions (e.g., offscreen memory reclamation), so it must remain pure."
  },
  {
    id: "reactjs-medium-mcq-066",
    number: 66,
    refQuestionId: "reactjs-medium-030",
    topic: "Memoization & Performance",
    question: "If `loadProfile` is an async helper used ONLY inside one `useEffect`, what is the cleanest way to avoid `useCallback`?",
    code: "",
    language: "javascript",
    options: [
      "Define `async function loadProfile()` directly inside the `useEffect` callback",
      "Move `loadProfile` to `window`",
      "Suppress `exhaustive-deps` with an ESLint comment",
      "Wrap `loadProfile` in `useRef`"
    ],
    correctIndex: 0,
    explanation: "Defining effect-only functions inside `useEffect` eliminates unnecessary `useCallback` wrappers and keeps dependencies clear."
  },
  {
    id: "reactjs-medium-mcq-067",
    number: 67,
    refQuestionId: "reactjs-medium-032",
    topic: "useReducer & State Patterns",
    question: "Which scenario is the strongest fit for `useReducer` over `useState`?",
    code: "",
    language: "javascript",
    options: [
      "A single boolean `isOpen` toggle",
      "Complex state with coupled fields and multiple named transitions (e.g., multi-step checkout or undo/redo)",
      "Storing a DOM node reference",
      "Tracking a simple controlled text input"
    ],
    correctIndex: 1,
    explanation: "`useReducer` shines when multiple sub-values transition together through explicit named actions."
  },
  {
    id: "reactjs-medium-mcq-068",
    number: 68,
    refQuestionId: "reactjs-medium-034",
    topic: "useReducer & State Patterns",
    question: "What does passing a third `init` function to `useReducer(reducer, initialArg, init)` do?",
    code: "",
    language: "javascript",
    options: [
      "Runs `init` after every dispatched action",
      "Validates every action payload",
      "Runs `init(initialArg)` lazily once on mount to compute the initial state",
      "Persists state to `sessionStorage`"
    ],
    correctIndex: 2,
    explanation: "The 3rd `init` argument lazily computes initial state once from `initialArg` on mount."
  },
  {
    id: "reactjs-medium-mcq-069",
    number: 69,
    refQuestionId: "reactjs-medium-036",
    topic: "useReducer & State Patterns",
    question: "How does using `status: 'idle' | 'loading' | 'success' | 'error'` in a reducer improve upon separate `isLoading`, `isError`, `isSuccess` booleans?",
    code: "",
    language: "javascript",
    options: [
      "Strings serialize faster than booleans",
      "Booleans cannot be updated in `useReducer`",
      "It automatically cancels `fetch` requests",
      "It prevents impossible states where `isLoading` and `isError` are both `true` at once"
    ],
    correctIndex: 3,
    explanation: "A single discriminated `status` string enforces mutually exclusive states by construction."
  },
  {
    id: "reactjs-medium-mcq-070",
    number: 70,
    refQuestionId: "reactjs-medium-038",
    topic: "useReducer & State Patterns",
    question: "Why does `<StrictMode>` call your `useReducer` reducer twice per dispatch in development?",
    code: "",
    language: "javascript",
    options: [
      "To verify your reducer is pure and catch accidental in-place state mutations",
      "Because `dispatch` always queues two actions in React 18+",
      "To double-check `localStorage` writes",
      "To simulate slow network latency"
    ],
    correctIndex: 0,
    explanation: "Double invocation in dev exposes impure reducers that mutate `state` instead of returning a new copy."
  },
  {
    id: "reactjs-medium-mcq-071",
    number: 71,
    refQuestionId: "reactjs-medium-044",
    topic: "useContext & Communication",
    question: "What problem is React Context primarily designed to solve?",
    code: "",
    language: "jsx",
    options: [
      "Making synchronous HTTP calls during render",
      "Avoiding prop drilling when many components at different nesting levels need shared data (theme, auth, locale)",
      "Replacing `useState` for single-component counters",
      "Preventing all child re-renders"
    ],
    correctIndex: 1,
    explanation: "Context passes data down deep component trees without manually threading props through every intermediate component."
  },
  {
    id: "reactjs-medium-mcq-072",
    number: 72,
    refQuestionId: "reactjs-medium-050",
    topic: "useContext & Communication",
    question: "Instead of creating Context just to pass `user` down 2 wrapper layers (`Layout` -> `Header` -> `Avatar`), what simpler pattern avoids prop drilling?",
    code: "",
    language: "jsx",
    options: [
      "Store `user` in `window.currentUser`",
      "Use `useReducer` inside `Layout`",
      "Compose `<Avatar user={user} />` at the top and pass it via `children` or a `headerSlot` prop",
      "Fetch `user` separately inside `Avatar`"
    ],
    correctIndex: 2,
    explanation: "Component composition (`children` or slot props) avoids prop drilling cleanly without Context indirection."
  },
  {
    id: "reactjs-medium-mcq-073",
    number: 73,
    refQuestionId: "reactjs-medium-052",
    topic: "useContext & Communication",
    question: "Why should you split `ThemeContext` and `NotificationsContext` instead of putting both into a single `AppContext`?",
    code: "",
    language: "javascript",
    options: [
      "Context values cannot hold more than 3 keys",
      "Having two contexts halves bundle size",
      "React forbids nested objects inside Context",
      "So frequent notification updates don't force theme-only consumers to re-render"
    ],
    correctIndex: 3,
    explanation: "Splitting contexts by update frequency limits re-renders only to consumers of the data that actually changed."
  },
  {
    id: "reactjs-medium-mcq-074",
    number: 74,
    refQuestionId: "reactjs-medium-060",
    topic: "Custom Hooks",
    question: "In a `useLocalStorage(key, defaultValue)` hook, why wrap `localStorage.getItem` / `JSON.parse` in `try/catch` inside a lazy `useState` initializer?",
    code: "",
    language: "javascript",
    options: [
      "Corrupted JSON, blocked storage in private browsing, or missing `window` in SSR won't crash the app, and parsing runs only once",
      "`JSON.parse` is asynchronous",
      "`useState` automatically catches errors otherwise",
      "`try/catch` makes `localStorage` reactive across tabs"
    ],
    correctIndex: 0,
    explanation: "Storage access and `JSON.parse` can throw; lazy initialization avoids parsing on every render and `try/catch` handles errors safely."
  },
  {
    id: "reactjs-medium-mcq-075",
    number: 75,
    refQuestionId: "reactjs-medium-061",
    topic: "Custom Hooks",
    question: "In `useFetch`, why check `if (err.name !== 'AbortError')` inside `.catch()`?",
    code: "",
    language: "javascript",
    options: [
      "Browsers throw `AbortError` when JSON is invalid",
      "Intentional request cancellations during cleanup reject with `AbortError`, which shouldn't be shown as a user-facing fetch failure",
      "`AbortError` means HTTP 404",
      "`AbortController` retries `AbortError` automatically"
    ],
    correctIndex: 1,
    explanation: "Aborting a stale request intentionally throws `AbortError`; ignoring it prevents spurious error states."
  },
  {
    id: "reactjs-medium-mcq-076",
    number: 76,
    refQuestionId: "reactjs-medium-064",
    topic: "Custom Hooks",
    question: "When a custom hook returns 5 fields (`data`, `error`, `isLoading`, `refetch`, `isFetching`), what return shape is most ergonomic?",
    code: "",
    language: "javascript",
    options: [
      "A 5-element array tuple",
      "A `Map` instance",
      "An object `{ data, error, isLoading, refetch, isFetching }`",
      "A JSON string"
    ],
    correctIndex: 2,
    explanation: "Returning an object lets callers destructure only the properties they need in any order."
  },
  {
    id: "reactjs-medium-mcq-077",
    number: 77,
    refQuestionId: "reactjs-medium-066",
    topic: "Custom Hooks",
    question: "What problem with Higher-Order Components (HOCs) and Render Props did Custom Hooks eliminate?",
    code: "",
    language: "jsx",
    options: [
      "Using JSX inside components",
      "Handling `onClick` events",
      "Requiring `key` props in lists",
      "Deep 'wrapper hell' nesting in the component tree and prop-name collisions"
    ],
    correctIndex: 3,
    explanation: "Custom hooks compose stateful logic flatly without wrapping components in extra tree layers."
  },
  {
    id: "reactjs-medium-mcq-078",
    number: 78,
    refQuestionId: "reactjs-medium-068",
    topic: "Custom Hooks",
    question: "Why wrap functions returned from a custom hook (like `toggle` in `useToggle`) in `useCallback`?",
    code: "",
    language: "javascript",
    options: [
      "So consumers can pass `toggle` into `React.memo` children or `useEffect` deps without breaking reference stability",
      "Because un-memoized functions cannot be returned from custom hooks",
      "To make `toggle` run on a background thread",
      "To prevent `useToggle` from using `useState`"
    ],
    correctIndex: 0,
    explanation: "Returning `useCallback`-stabilized helpers prevents unnecessary re-renders or effect re-runs in consumer components."
  },
  {
    id: "reactjs-medium-mcq-079",
    number: 79,
    refQuestionId: "reactjs-medium-074",
    topic: "Stale Closures & Async Patterns",
    question: "What is the real risk of adding `// eslint-disable-next-line react-hooks/exhaustive-deps` to silence a `useEffect` warning?",
    code: "",
    language: "javascript",
    options: [
      "It breaks production builds in Vite",
      "The effect keeps reading stale values from old renders when the omitted dependencies change",
      "It forces `useEffect` to run after every render",
      "It disables `StrictMode`"
    ],
    correctIndex: 1,
    explanation: "Ignoring missing dependencies masks stale closure bugs; fix the dependency design instead."
  },
  {
    id: "reactjs-medium-mcq-080",
    number: 80,
    refQuestionId: "reactjs-medium-076",
    topic: "Stale Closures & Async Patterns",
    question: "Where should a POST request triggered when the user clicks 'Submit Order' be executed?",
    code: "",
    language: "javascript",
    options: [
      "Inside `useEffect` watching `[submitted]` boolean state",
      "Inside `useMemo`",
      "Directly inside the form's `onSubmit` event handler",
      "Inside the component's render body"
    ],
    correctIndex: 2,
    explanation: "User-initiated actions like submitting a form belong directly in event handlers, not `useEffect`."
  },
  {
    id: "reactjs-medium-mcq-081",
    number: 81,
    refQuestionId: "reactjs-medium-081",
    topic: "Stale Closures & Async Patterns",
    question: "In React 18+, how should you handle async fetches that might resolve after a component unmounts?",
    code: "",
    language: "javascript",
    options: [
      "Keep an `isMountedRef` solely to silence console warnings",
      "Store fetched data in `window.cache`",
      "Disable cleanup functions in production",
      "Use `AbortController` (or an `ignore` flag) in `useEffect` cleanup to cancel/discard stale work"
    ],
    correctIndex: 3,
    explanation: "React 18 removed the unmounted warning; proper `AbortController` / `ignore` cleanup avoids wasted work and race conditions."
  },
  {
    id: "reactjs-medium-mcq-082",
    number: 82,
    refQuestionId: "reactjs-medium-082",
    topic: "Stale Closures & Async Patterns",
    question: "When integrating `IntersectionObserver` inside `useEffect`, what must the cleanup function call?",
    code: "",
    language: "javascript",
    options: [
      "`observer.disconnect()`",
      "`observer.clear()`",
      "`ref.current = null`",
      "`window.removeObserver(observer)`"
    ],
    correctIndex: 0,
    explanation: "Calling `observer.disconnect()` in cleanup stops observing targets and prevents memory leaks on unmount."
  },
  {
    id: "reactjs-medium-mcq-083",
    number: 83,
    refQuestionId: "reactjs-medium-088",
    topic: "Error Boundaries, Portals & Suspense",
    question: "How do you allow a user to recover from a caught error in an Error Boundary without reloading the entire browser tab?",
    code: "",
    language: "jsx",
    options: [
      "Call `throw null` in `componentDidCatch`",
      "Provide a retry handler that resets the boundary's error state back to `false` (or use `resetKeys`)",
      "Wrap the Error Boundary in `React.memo`",
      "Call `window.history.replaceState`"
    ],
    correctIndex: 1,
    explanation: "Resetting `hasError` back to `false` (manually or via `resetKeys`) lets the subtree attempt rendering again."
  },
  {
    id: "reactjs-medium-mcq-084",
    number: 84,
    refQuestionId: "reactjs-medium-089",
    topic: "Error Boundaries, Portals & Suspense",
    question: "How should you handle an error thrown inside an `async` button click handler?",
    code: "",
    language: "javascript",
    options: [
      "Rely on a parent `ErrorBoundary` to catch it automatically",
      "Wrap the `<button>` in `<Suspense>`",
      "Use `try/catch` inside the handler and store the error in `useState` for inline display",
      "Use `componentDidCatch` inside the same function component"
    ],
    correctIndex: 2,
    explanation: "Error Boundaries do not catch event handler errors; handle them with `try/catch` and local error state."
  },
  {
    id: "reactjs-medium-mcq-085",
    number: 85,
    refQuestionId: "reactjs-medium-092",
    topic: "Error Boundaries, Portals & Suspense",
    question: "Which accessibility feature is critical when rendering a Modal via `createPortal`?",
    code: "",
    language: "jsx",
    options: [
      "Removing all `aria-*` attributes because it is in `document.body`",
      "Disabling keyboard navigation inside the modal",
      "Rendering the modal with `display: inline`",
      "Setting `role=\"dialog\"` + `aria-modal=\"true\"`, managing focus inside, supporting `Escape`, and restoring focus on close"
    ],
    correctIndex: 3,
    explanation: "Accessible portal modals require proper dialog semantics, focus management/trapping, Escape closing, and focus restoration."
  },
  {
    id: "reactjs-medium-mcq-086",
    number: 86,
    refQuestionId: "reactjs-medium-096",
    topic: "Error Boundaries, Portals & Suspense",
    question: "How can you preload a `React.lazy` modal chunk before the user clicks to open it?",
    code: "",
    language: "jsx",
    options: [
      "Invoke the dynamic `import('./Modal')` function on `onMouseEnter` or `onFocus` of the trigger button",
      "Pass `preload={true}` to `<Suspense>`",
      "Call `React.lazy` inside `useState`",
      "Use a static `import './Modal'` at the top of the file"
    ],
    correctIndex: 0,
    explanation: "Calling the dynamic `import()` function on hover/focus starts fetching the chunk early so it is cached when clicked."
  },
  {
    id: "reactjs-medium-mcq-087",
    number: 87,
    refQuestionId: "reactjs-medium-099",
    topic: "Error Boundaries, Portals & Suspense",
    question: "What is a key runtime advantage of CSS Modules or Tailwind CSS compared to traditional runtime CSS-in-JS?",
    code: "",
    language: "javascript",
    options: [
      "CSS Modules automatically inject inline `style` objects",
      "They generate static CSS at build time with zero runtime style-injection overhead and full RSC compatibility",
      "Tailwind removes the need for JSX `className`",
      "Runtime CSS-in-JS cannot style `<button>` elements"
    ],
    correctIndex: 1,
    explanation: "Zero-runtime CSS approaches (CSS Modules, Tailwind) avoid JS runtime style parsing/injection costs."
  },
  {
    id: "reactjs-medium-mcq-088",
    number: 88,
    refQuestionId: "reactjs-medium-101",
    topic: "Error Boundaries, Portals & Suspense",
    question: "Why do many React teams prefer Mock Service Worker (MSW) over stubbing `global.fetch` in tests?",
    code: "",
    language: "javascript",
    options: [
      "MSW replaces React Testing Library",
      "MSW skips running `useEffect`",
      "MSW intercepts HTTP at the network boundary so your real `fetch`/Axios client and status handling execute intact",
      "`global.fetch` cannot return JSON in tests"
    ],
    correctIndex: 2,
    explanation: "MSW tests your actual client request/response pipeline without brittle manual `fetch` mocks."
  },
  {
    id: "reactjs-medium-mcq-089",
    number: 89,
    refQuestionId: "reactjs-medium-102",
    topic: "Error Boundaries, Portals & Suspense",
    question: "When integrating a third-party imperative DOM library (like Chart.js or Leaflet) in React, what should you do?",
    code: "",
    language: "jsx",
    options: [
      "Render JSX children inside the same `<canvas>`/`<div>` that Chart.js mutates",
      "Instantiate `new Chart(...)` directly in the component render body",
      "Let Chart.js manage React state via `document.querySelector`",
      "Mount an empty ref-backed container element, initialize in `useEffect`, and call `.destroy()` in cleanup"
    ],
    correctIndex: 3,
    explanation: "Keep React out of the library-owned DOM node's children and pair `useEffect` setup with `.destroy()` cleanup."
  },
  {
    id: "reactjs-medium-mcq-090",
    number: 90,
    refQuestionId: "reactjs-medium-104",
    topic: "Error Boundaries, Portals & Suspense",
    question: "You have `<ProfileEditor user={selectedUser} />` with internal `useState` for draft fields. What is the cleanest way to reset all draft state when `selectedUser` changes?",
    code: "",
    language: "jsx",
    options: [
      "Pass `key={selectedUser.id}` to `<ProfileEditor key={selectedUser.id} user={selectedUser} />`",
      "Write a `useEffect` resetting every single field whenever `user` changes",
      "Mutate `user` directly instead of using `useState`",
      "Reload the browser window"
    ],
    correctIndex: 0,
    explanation: "Changing `key={selectedUser.id}` unmounts the previous editor and mounts a clean instance in one render."
  },
  {
    id: "reactjs-medium-mcq-091",
    number: 91,
    refQuestionId: "reactjs-medium-015",
    topic: "Memoization & Performance",
    question: "What does `Object.is({ a: 1 }, { a: 1 })` evaluate to, and why does React care?",
    code: "",
    language: "javascript",
    options: [
      "`true`, so inline objects never cause re-renders",
      "`false`, because two distinct object literals have different memory references",
      "`true` in production and `false` in `StrictMode`",
      "`undefined`"
    ],
    correctIndex: 1,
    explanation: "`Object.is` compares objects by reference identity; fresh `{}` literals during render always fail equality checks."
  },
  {
    id: "reactjs-medium-mcq-092",
    number: 92,
    refQuestionId: "reactjs-medium-021",
    topic: "Memoization & Performance",
    question: "What happens if you wrap a trivial expression like `useMemo(() => first + ' ' + last, [first, last])` everywhere?",
    code: "",
    language: "javascript",
    options: [
      "It always speeds up rendering by 10x",
      "React refuses to compile the component",
      "You add memory/comparison overhead and code noise for negligible or negative gain",
      "`first` and `last` become immutable"
    ],
    correctIndex: 2,
    explanation: "Unnecessary `useMemo` costs allocation and dependency checking every render without saving meaningful CPU."
  },
  {
    id: "reactjs-medium-mcq-093",
    number: 93,
    refQuestionId: "reactjs-medium-039",
    topic: "useReducer & State Patterns",
    question: "Which state shape makes implementing Undo/Redo cleanest inside `useReducer`?",
    code: "",
    language: "javascript",
    options: [
      "Three separate `useEffect` hooks syncing arrays",
      "Mutating a single `history` array with `.pop()` in render",
      "Calling `window.history.back()` on every action",
      "`{ past: [], present: initial, future: [] }` updated immutably per action"
    ],
    correctIndex: 3,
    explanation: "Past/present/future stacks inside a pure reducer handle undo and redo deterministically."
  },
  {
    id: "reactjs-medium-mcq-094",
    number: 94,
    refQuestionId: "reactjs-medium-054",
    topic: "useContext & Communication",
    question: "How can `<PageLayout>` consume `ThemeContext` without re-rendering `<ExpensiveMap />` when the theme changes?",
    code: "",
    language: "jsx",
    options: [
      "Wrap `<ExpensiveMap />` in `React.memo` (or pass it as `children` from above `<ThemeProvider>`) and avoid calling `useContext(ThemeContext)` inside `ExpensiveMap`",
      "Call `useContext` inside `useEffect`",
      "Pass `theme` in `useRef`",
      "`useContext` never re-renders children"
    ],
    correctIndex: 0,
    explanation: "Only components calling `useContext` re-render on context changes; memoized or composition-lifted children bail out."
  },
  {
    id: "reactjs-medium-mcq-095",
    number: 95,
    refQuestionId: "reactjs-medium-063",
    topic: "Custom Hooks",
    question: "When building `useMediaQuery(query)`, what cleanup is required in `useEffect`?",
    code: "",
    language: "javascript",
    options: [
      "`window.matchMedia = null`",
      "`mql.removeEventListener('change', onChange)`",
      "`clearTimeout(mql)`",
      "No cleanup is needed for `MediaQueryList`"
    ],
    correctIndex: 1,
    explanation: "Always remove the `'change'` listener from the `MediaQueryList` when `query` changes or on unmount."
  },
  {
    id: "reactjs-medium-mcq-096",
    number: 96,
    refQuestionId: "reactjs-medium-069",
    topic: "Custom Hooks",
    question: "Can a custom hook like `useAuthForm` call `useState`, `useContext`, and another custom hook `useDebounce`?",
    code: "",
    language: "javascript",
    options: [
      "No, custom hooks cannot call other custom hooks",
      "Only if wrapped in `React.memo`",
      "Yes, as long as all hook calls remain unconditional at the top level",
      "Only in React 19"
    ],
    correctIndex: 2,
    explanation: "Custom hooks compose freely with built-in hooks and other custom hooks while respecting the Rules of Hooks."
  },
  {
    id: "reactjs-medium-mcq-097",
    number: 97,
    refQuestionId: "reactjs-medium-086",
    topic: "Error Boundaries, Portals & Suspense",
    question: "Why can't you write an Error Boundary directly using `useState` and `useEffect` today?",
    code: "",
    language: "javascript",
    options: [
      "`useEffect` catches render errors automatically",
      "Hooks are deprecated for error handling",
      "React forbids `try/catch` in function components",
      "React does not yet provide hook equivalents for `getDerivedStateFromError` and `componentDidCatch`"
    ],
    correctIndex: 3,
    explanation: "Error Boundaries still require a class component implementing `getDerivedStateFromError` / `componentDidCatch`."
  },
  {
    id: "reactjs-medium-mcq-098",
    number: 98,
    refQuestionId: "reactjs-medium-103",
    topic: "Error Boundaries, Portals & Suspense",
    question: "How do you prevent a user from triggering duplicate API calls by double-clicking a Submit button?",
    code: "",
    language: "jsx",
    options: [
      "Disable the button (`disabled={isSubmitting}`) and return early if `isSubmitting` is true until `finally` resets it",
      "Use `e.stopPropagation()` inside `onSubmit`",
      "Wrap the button in `<React.Fragment>`",
      "Remove `type=\"submit\"` from the button"
    ],
    correctIndex: 0,
    explanation: "Combining `disabled={isSubmitting}` with an early guard prevents duplicate in-flight submissions."
  },
  {
    id: "reactjs-medium-mcq-099",
    number: 99,
    refQuestionId: "reactjs-medium-105",
    topic: "Stale Closures & Async Patterns",
    question: "When `userId` updates from `1` to `2`, which `userId` value does the *cleanup* function read before the new effect runs?",
    code: `useEffect(() => {
  const conn = connect(userId);
  return () => conn.close(userId);
}, [userId]);`,
    language: "javascript",
    options: [
      "`2` (the new render's value)",
      "`1` (the old render's closed-over value)",
      "`undefined`",
      "`null`"
    ],
    correctIndex: 1,
    explanation: "The cleanup function was created during the render where `userId` was `1`, so its closure still sees `1`."
  },
  {
    id: "reactjs-medium-mcq-100",
    number: 100,
    refQuestionId: "reactjs-medium-055",
    topic: "useContext & Communication",
    question: "What is the best practice when writing a unit test for a component that calls `useAuth()`?",
    code: "",
    language: "jsx",
    options: [
      "Always mock `React.useContext` globally",
      "Delete the `useAuth()` check in test builds",
      "Render the component wrapped inside `<AuthContext value={mockAuth}>` (via a test helper)",
      "Pass context values via `window`"
    ],
    correctIndex: 2,
    explanation: "Rendering inside the real Provider (or a custom `renderWithProviders` helper) tests realistic Context integration."
  }
];
