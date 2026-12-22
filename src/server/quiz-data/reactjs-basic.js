export const MCQS = [
  {
    id: "reactjs-basic-mcq-001",
    number: 1,
    refQuestionId: "reactjs-basic-001",
    topic: "JSX & Rendering",
    question: "What does JSX compile into at build time in the classic React transform?",
    code: `const el = <h1 className="hero">Hi</h1>;`,
    language: "jsx",
    options: [
      "A raw HTML string inserted with innerHTML",
      "A React.createElement() call returning a plain JS object",
      "A Web Component shadow DOM node",
      "A direct document.createElement() DOM mutation"
    ],
    correctIndex: 1,
    explanation: "JSX compiles to `React.createElement(...)` (or `_jsx(...)` in the automatic runtime), which returns a plain React element object."
  },
  {
    id: "reactjs-basic-mcq-002",
    number: 2,
    refQuestionId: "reactjs-basic-002",
    topic: "JSX & Rendering",
    question: "What does `<>...</>` (`React.Fragment`) render into the real browser DOM?",
    code: `function Columns() {
  return (
    <>
      <td>A</td>
      <td>B</td>
    </>
  );
}`,
    language: "jsx",
    options: [
      "A <div> wrapper around the <td> elements",
      "A <fragment> custom HTML tag",
      "No extra wrapper DOM node; only <td>A</td> and <td>B</td>",
      "A <span> tag with display: contents"
    ],
    correctIndex: 2,
    explanation: "Fragments group sibling JSX elements without adding any extra node to the real DOM."
  },
  {
    id: "reactjs-basic-mcq-003",
    number: 3,
    refQuestionId: "reactjs-basic-003",
    topic: "JSX & Rendering",
    question: "Which JSX attributes correctly mirror HTML `class`, `for`, and `data-id`?",
    code: "",
    language: "jsx",
    options: [
      "className, htmlFor, data-id",
      "class, for, dataId",
      "cssClass, labelFor, dataId",
      "className, labelFor, data-id"
    ],
    correctIndex: 0,
    explanation: "JSX uses `className` and `htmlFor` to avoid JS reserved keywords, while `data-*` and `aria-*` stay hyphenated."
  },
  {
    id: "reactjs-basic-mcq-004",
    number: 4,
    refQuestionId: "reactjs-basic-004",
    topic: "JSX & Rendering",
    question: "Which of the following is INVALID directly inside JSX curly braces `{}`?",
    code: "",
    language: "jsx",
    options: [
      "A ternary expression like `isOpen ? 'Yes' : 'No'`",
      "An `if (isOpen) { return 'Yes'; }` statement",
      "An `items.map(...)` expression",
      "A function call like `formatDate(date)`"
    ],
    correctIndex: 1,
    explanation: "JSX `{}` only accepts JavaScript expressions that produce a value, not statements like `if` or `for`."
  },
  {
    id: "reactjs-basic-mcq-005",
    number: 5,
    refQuestionId: "reactjs-basic-005",
    topic: "JSX & Rendering",
    question: "What does React render on screen for the following JSX?",
    code: `const bio = "<b>Hello</b>";
return <p>{bio}</p>;`,
    language: "jsx",
    options: [
      "Bold text saying Hello",
      "Nothing, because HTML tags are stripped",
      "A runtime SyntaxError",
      "Literal text showing `<b>Hello</b>`"
    ],
    correctIndex: 3,
    explanation: "React automatically escapes strings embedded in `{}` so HTML tags display as plain text rather than executing."
  },
  {
    id: "reactjs-basic-mcq-006",
    number: 6,
    refQuestionId: "reactjs-basic-006",
    topic: "JSX & Rendering",
    question: "Which JSX `style` prop syntax is valid in React?",
    code: "",
    language: "jsx",
    options: [
      "<div style=\"background-color: red; padding: 8px\" />",
      "<div style={{ backgroundColor: \"red\", padding: 8 }} />",
      "<div style={{ \"background-color\": \"red\", padding: 8 }} />",
      "<div style={\"backgroundColor: red\"} />"
    ],
    correctIndex: 1,
    explanation: "The `style` prop takes a JS object with camelCase CSS property names; numeric lengths default to `px`."
  },
  {
    id: "reactjs-basic-mcq-007",
    number: 7,
    refQuestionId: "reactjs-basic-007",
    topic: "JSX & Rendering",
    question: "What does this JSX render when `count` is `0`?",
    code: `const count = 0;
return <div>{count && <span>items</span>}</div>;`,
    language: "jsx",
    options: [
      "<div>0</div>",
      "<div></div> (nothing inside)",
      "<div><span>items</span></div>",
      "<div>false</div>"
    ],
    correctIndex: 0,
    explanation: "`0 && <span...>` evaluates to `0`, and React renders the number `0` visibly inside the `<div>`."
  },
  {
    id: "reactjs-basic-mcq-008",
    number: 8,
    refQuestionId: "reactjs-basic-008",
    topic: "JSX & Rendering",
    question: "What happens if you write `<input type=\"text\">` without closing it in JSX?",
    code: "",
    language: "jsx",
    options: [
      "React auto-closes it at runtime",
      "It renders only in browsers with HTML5 quirks mode",
      "Compilation fails with a JSX syntax error",
      "It renders as a `<textarea>`"
    ],
    correctIndex: 2,
    explanation: "JSX requires every tag, including HTML void tags like `<input />` and `<img />`, to be explicitly closed."
  },
  {
    id: "reactjs-basic-mcq-009",
    number: 9,
    refQuestionId: "reactjs-basic-009",
    topic: "JSX & Rendering",
    question: "Which syntax is a valid comment inside JSX markup?",
    code: "",
    language: "jsx",
    options: [
      "<!-- Header comment -->",
      "// Header comment",
      "/* Header comment */",
      "{/* Header comment */}"
    ],
    correctIndex: 3,
    explanation: "Comments inside JSX element trees must be wrapped in curly braces: `{/* ... */}`."
  },
  {
    id: "reactjs-basic-mcq-010",
    number: 10,
    refQuestionId: "reactjs-basic-010",
    topic: "JSX & Rendering",
    question: "What is the relationship between a React Component and a React Element?",
    code: "",
    language: "jsx",
    options: [
      "A Component is a function/class that returns React Elements",
      "A React Element is a class that instantiates Components",
      "They are identical synonyms for DOM nodes",
      "A React Element compiles into a Component at runtime"
    ],
    correctIndex: 0,
    explanation: "Components are functions/classes taking props and returning lightweight React Element objects."
  },
  {
    id: "reactjs-basic-mcq-011",
    number: 11,
    refQuestionId: "reactjs-basic-011",
    topic: "JSX & Rendering",
    question: "Which API mounts a React 18+ application into the DOM?",
    code: "",
    language: "jsx",
    options: [
      "ReactDOM.render(<App />, rootEl)",
      "createRoot(rootEl).render(<App />)",
      "React.mount(<App />, rootEl)",
      "hydrate(<App />, rootEl)"
    ],
    correctIndex: 1,
    explanation: "React 18 introduced `createRoot(container).render(<App />)` from `react-dom/client`."
  },
  {
    id: "reactjs-basic-mcq-012",
    number: 12,
    refQuestionId: "reactjs-basic-012",
    topic: "JSX & Rendering",
    question: "How does `<React.StrictMode>` behave in a production build?",
    code: "",
    language: "jsx",
    options: [
      "It continues double-invoking effects to verify purity",
      "It throws errors instead of console warnings",
      "It acts as a no-op with zero double-rendering overhead",
      "It blocks the app from rendering if warnings exist"
    ],
    correctIndex: 2,
    explanation: "`StrictMode` checks (double renders, double effects, deprecation warnings) run strictly in development mode only."
  },
  {
    id: "reactjs-basic-mcq-013",
    number: 13,
    refQuestionId: "reactjs-basic-013",
    topic: "JSX & Rendering",
    question: "What will `<Box><p>Hello</p></Box>` pass to `Box`?",
    code: `function Box({ children }) {
  return <div className="box">{children}</div>;
}`,
    language: "jsx",
    options: [
      "`props.slot` containing the `<p>` element",
      "`props.innerHTML` as a string",
      "`props.content` containing the `<p>` element",
      "`props.children` containing the `<p>` React element"
    ],
    correctIndex: 3,
    explanation: "Any JSX nested between `<Box>` and `</Box>` is passed automatically as `props.children`."
  },
  {
    id: "reactjs-basic-mcq-014",
    number: 14,
    refQuestionId: "reactjs-basic-014",
    topic: "JSX & Rendering",
    question: "What happens if you name a React component `card` (lowercase) and render `<card />` in JSX?",
    code: `function card() {
  return <div>Hello</div>;
}
// Rendered as <card />`,
    language: "jsx",
    options: [
      "JSX treats `<card />` as an HTML `<card>` tag string, ignoring your function",
      "React automatically capitalizes it and calls `card()`",
      "Babel throws a strict PascalCase compilation error",
      "It renders `<div>Hello</div>` normally"
    ],
    correctIndex: 0,
    explanation: "Lowercase JSX tags compile to string tag names like `'card'`, whereas PascalCase tags reference JS identifiers."
  },
  {
    id: "reactjs-basic-mcq-015",
    number: 15,
    refQuestionId: "reactjs-basic-015",
    topic: "JSX & Rendering",
    question: "In React 18+, what happens when a component returns `null` or `undefined`?",
    code: "",
    language: "jsx",
    options: [
      "React throws an Error for `undefined` and renders nothing for `null`",
      "Both render nothing into the DOM",
      "Both render the literal text `'null'` or `'undefined'`",
      "React unmounts the parent component"
    ],
    correctIndex: 1,
    explanation: "Since React 18, returning either `null` or `undefined` from a component renders nothing."
  },
  {
    id: "reactjs-basic-mcq-016",
    number: 16,
    refQuestionId: "reactjs-basic-016",
    topic: "JSX & Rendering",
    question: "In `<Button type=\"submit\" {...props} />`, what happens if `props` contains `{ type: \"button\" }`?",
    code: "",
    language: "jsx",
    options: [
      "`type=\"submit\"` wins because it comes first",
      "React merges both values into an array",
      "`type=\"button\"` overwrites `type=\"submit\"` because `{...props}` comes later",
      "JSX throws a duplicate attribute error"
    ],
    correctIndex: 2,
    explanation: "In JSX prop spreading, later props overwrite earlier props with the same name."
  },
  {
    id: "reactjs-basic-mcq-017",
    number: 17,
    refQuestionId: "reactjs-basic-018",
    topic: "JSX & Rendering",
    question: "Why don't modern React 17+ files need `import React from 'react'` solely for writing JSX?",
    code: "",
    language: "jsx",
    options: [
      "Browsers now parse JSX natively without compilation",
      "React injects a global `window.React` script automatically",
      "`React.createElement` was renamed to `window.jsx`",
      "The automatic JSX transform imports `_jsx` from `react/jsx-runtime` automatically"
    ],
    correctIndex: 3,
    explanation: "The automatic JSX runtime compiler automatically imports `jsx` from `react/jsx-runtime`."
  },
  {
    id: "reactjs-basic-mcq-018",
    number: 18,
    refQuestionId: "reactjs-basic-019",
    topic: "Virtual DOM & Components",
    question: "Why does React use a Virtual DOM instead of recreating the entire real DOM on every state change?",
    code: "",
    language: "javascript",
    options: [
      "Diffing lightweight JS objects in memory lets React apply only minimal necessary mutations to the real DOM",
      "The Virtual DOM bypasses the browser's CSS engine completely",
      "Real DOM nodes cannot store event listeners",
      "Virtual DOM runs on a separate GPU thread"
    ],
    correctIndex: 0,
    explanation: "Real DOM manipulation and layout recalculation are expensive; Virtual DOM diffing computes minimal patches in memory."
  },
  {
    id: "reactjs-basic-mcq-019",
    number: 19,
    refQuestionId: "reactjs-basic-020",
    topic: "Virtual DOM & Components",
    question: "How does the Shadow DOM differ from React's Virtual DOM?",
    code: "",
    language: "javascript",
    options: [
      "Shadow DOM is React's internal Fiber tree",
      "Shadow DOM is a native browser API for encapsulating Web Component DOM and CSS",
      "Virtual DOM only exists in Server Components",
      "Shadow DOM is used by `React.memo` to cache components"
    ],
    correctIndex: 1,
    explanation: "Shadow DOM is a native Web Components browser encapsulation standard, completely separate from React's Virtual DOM."
  },
  {
    id: "reactjs-basic-mcq-020",
    number: 20,
    refQuestionId: "reactjs-basic-022",
    topic: "Virtual DOM & Components",
    question: "Which action violates React's rule of keeping rendering pure?",
    code: "",
    language: "jsx",
    options: [
      "Computing `const total = price * qty` during render",
      "Filtering a prop array with `.filter()` into a new variable",
      "Pushing an item into a prop array (`items.push('x')`) directly in the component body",
      "Returning `null` when `isVisible` is false"
    ],
    correctIndex: 2,
    explanation: "Mutating external arrays/objects or props directly in the render body is an impure side effect."
  },
  {
    id: "reactjs-basic-mcq-021",
    number: 21,
    refQuestionId: "reactjs-basic-024",
    topic: "Virtual DOM & Components",
    question: "What does unidirectional data flow mean in React?",
    code: "",
    language: "jsx",
    options: [
      "State can only flow from child components up to parent components",
      "Components can only render once and never update",
      "Events cannot bubble up the DOM tree",
      "Data flows down via props, while parents pass callbacks for children to report events upward"
    ],
    correctIndex: 3,
    explanation: "Props flow down from parent to child; children notify parents using callback props."
  },
  {
    id: "reactjs-basic-mcq-022",
    number: 22,
    refQuestionId: "reactjs-basic-026",
    topic: "Virtual DOM & Components",
    question: "When `Parent` updates its state and re-renders, what happens to a standard `<Child name=\"Ada\" />` whose props did not change?",
    code: "",
    language: "jsx",
    options: [
      "`Child` re-renders too by default, unless wrapped in `React.memo` (or passed via `children`)",
      "`Child` automatically skips re-rendering because `name` is unchanged",
      "`Child` unmounts and remounts with fresh state",
      "`Child` only re-renders if it has `useEffect`"
    ],
    correctIndex: 0,
    explanation: "By default, a parent re-render recursively re-renders all children regardless of whether props changed."
  },
  {
    id: "reactjs-basic-mcq-023",
    number: 23,
    refQuestionId: "reactjs-basic-029",
    topic: "Virtual DOM & Components",
    question: "What bug occurs when `Child` is defined inside `Parent`'s function body?",
    code: `function Parent() {
  const [count, setCount] = useState(0);
  function Child() {
    const [text, setText] = useState("");
    return <input value={text} onChange={e => setText(e.target.value)} />;
  }
  return <><button onClick={() => setCount(c => c + 1)}>{count}</button><Child /></>;
}`,
    language: "jsx",
    options: [
      "Hooks inside `Child` throw a syntax error",
      "Clicking the button recreates `Child` as a new type, unmounting it and wiping `text`",
      "`Child` shares `count` state automatically with `Parent`",
      "`Parent` stops re-rendering after the first click"
    ],
    correctIndex: 1,
    explanation: "Defining `Child` inside `Parent` creates a new function reference every render, causing React to unmount/remount `Child` and lose `text`."
  },
  {
    id: "reactjs-basic-mcq-024",
    number: 24,
    refQuestionId: "reactjs-basic-031",
    topic: "Props & State",
    question: "Which statement accurately contrasts `props` and `state`?",
    code: "",
    language: "javascript",
    options: [
      "Props are mutable by the child; state is read-only",
      "State is passed from parent; props are initialized with `useState`",
      "Props are read-only inputs from a parent; state is mutable internal data managed by the component",
      "Props persist across page reloads; state resets on re-renders"
    ],
    correctIndex: 2,
    explanation: "Props are external read-only inputs; state is local memory owned and updated via state setters."
  },
  {
    id: "reactjs-basic-mcq-025",
    number: 25,
    refQuestionId: "reactjs-basic-033",
    topic: "Props & State",
    question: "What is the recommended way to specify default prop values in modern function components?",
    code: "",
    language: "jsx",
    options: [
      "`Component.defaultProps = { size: 'md' }`",
      "Calling `useDefaultProps({ size: 'md' })`",
      "Mutating `props.size = 'md'` inside the component",
      "ES6 destructuring defaults in the parameter list: `function Btn({ size = 'md' })`"
    ],
    correctIndex: 3,
    explanation: "ES6 parameter defaults are standard; `defaultProps` on function components was deprecated and removed in React 19."
  },
  {
    id: "reactjs-basic-mcq-026",
    number: 26,
    refQuestionId: "reactjs-basic-035",
    topic: "Props & State",
    question: "When is passing a function `useState(() => readStorage())` better than `useState(readStorage())`?",
    code: "",
    language: "javascript",
    options: [
      "When `readStorage()` is expensive, so it executes only once on initial mount instead of every render",
      "When you want `readStorage()` to re-run on every state update",
      "When `readStorage()` is an `async` function returning a Promise",
      "Whenever the initial state is a primitive number like `0`"
    ],
    correctIndex: 0,
    explanation: "Passing an initializer function runs it lazily once on mount, avoiding repeated work on re-renders."
  },
  {
    id: "reactjs-basic-mcq-027",
    number: 27,
    refQuestionId: "reactjs-basic-036",
    topic: "Props & State",
    question: "If `count` starts at `0`, what will `count` be after clicking the button once?",
    code: `function Counter() {
  const [count, setCount] = useState(0);
  function handleClick() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }
  return <button onClick={handleClick}>{count}</button>;
}`,
    language: "jsx",
    options: [
      "3",
      "1",
      "0",
      "2"
    ],
    correctIndex: 1,
    explanation: "All three calls read the same `count` snapshot (`0`) in that render, queueing `0 + 1 = 1` three times."
  },
  {
    id: "reactjs-basic-mcq-028",
    number: 28,
    refQuestionId: "reactjs-basic-036",
    topic: "Props & State",
    question: "If `count` starts at `0`, what will `count` be after clicking once using functional updaters?",
    code: `function handleClick() {
  setCount(c => c + 1);
  setCount(c => c + 1);
  setCount(c => c + 1);
}`,
    language: "javascript",
    options: [
      "1",
      "0",
      "3",
      "Throws a batching error"
    ],
    correctIndex: 2,
    explanation: "Each updater `c => c + 1` receives the previous queued result (`0 -> 1 -> 2 -> 3`)."
  },
  {
    id: "reactjs-basic-mcq-029",
    number: 29,
    refQuestionId: "reactjs-basic-037",
    topic: "Props & State",
    question: "If `score` is `10`, what does `console.log(score)` print?",
    code: `function addBonus() {
  setScore(score + 5);
  console.log(score);
}`,
    language: "javascript",
    options: [
      "15",
      "undefined",
      "NaN",
      "10"
    ],
    correctIndex: 3,
    explanation: "`setScore` schedules the next render; the local `score` variable in the current render closure remains `10`."
  },
  {
    id: "reactjs-basic-mcq-030",
    number: 30,
    refQuestionId: "reactjs-basic-038",
    topic: "Props & State",
    question: "Why does the UI NOT update when clicking 'Rename' in this snippet?",
    code: `const [user, setUser] = useState({ name: "Ada" });
function rename() {
  user.name = "Grace";
  setUser(user);
}`,
    language: "javascript",
    options: [
      "`setUser(user)` passes the exact same object reference, so `Object.is` bails out of re-rendering",
      "`useState` objects are frozen with `Object.freeze` in production",
      "Strings inside objects cannot trigger renders",
      "`setUser` only accepts arrays"
    ],
    correctIndex: 0,
    explanation: "Mutating `user.name` keeps the same object reference; React's `Object.is(prev, next)` sees no change and skips rendering."
  },
  {
    id: "reactjs-basic-mcq-031",
    number: 31,
    refQuestionId: "reactjs-basic-039",
    topic: "Props & State",
    question: "Which way removes an item with `id === targetId` from a `useState` array cleanly?",
    code: "",
    language: "javascript",
    options: [
      "`items.splice(index, 1); setItems(items);`",
      "`setItems(prev => prev.filter(item => item.id !== targetId));`",
      "`delete items[index]; setItems(items);`",
      "`setItems(prev => prev.pop());`"
    ],
    correctIndex: 1,
    explanation: "`.filter()` returns a brand-new array without mutating existing state."
  },
  {
    id: "reactjs-basic-mcq-032",
    number: 32,
    refQuestionId: "reactjs-basic-040",
    topic: "Props & State",
    question: "What comparison algorithm does `useState` use to check whether new state equals current state?",
    code: "",
    language: "javascript",
    options: [
      "Deep recursive JSON equality",
      "Loose equality (`==`)",
      "`Object.is` comparison",
      "`Array.isArray` shallow property diff"
    ],
    correctIndex: 2,
    explanation: "React compares the previous and next state values with `Object.is`, bailing out if identical."
  },
  {
    id: "reactjs-basic-mcq-033",
    number: 33,
    refQuestionId: "reactjs-basic-042",
    topic: "Props & State",
    question: "Which hook call violates the Rules of Hooks?",
    code: "",
    language: "jsx",
    options: [
      "Calling `useState` at the top of a custom hook `useForm`",
      "Calling two `useEffect` hooks unconditionally in one component",
      "Using an `if` condition inside a `useEffect` callback",
      "Calling `useState` inside an `if (isAdmin)` block before the return"
    ],
    correctIndex: 3,
    explanation: "Hooks must always be called unconditionally at the top level of components or custom hooks."
  },
  {
    id: "reactjs-basic-mcq-034",
    number: 34,
    refQuestionId: "reactjs-basic-043",
    topic: "Props & State",
    question: "Why does React require hooks to be called in the exact same order on every render?",
    code: "",
    language: "javascript",
    options: [
      "React tracks hooks internally by call order (linked list), not by variable name",
      "JavaScript engines hoist hooks alphabetically",
      "Babel rewrites hook variable names to `h1`, `h2`",
      "Calling hooks conditionally creates duplicate DOM elements"
    ],
    correctIndex: 0,
    explanation: "React matches each hook call to its saved Fiber slot strictly by sequential call order."
  },
  {
    id: "reactjs-basic-mcq-035",
    number: 35,
    refQuestionId: "reactjs-basic-044",
    topic: "Props & State",
    question: "A component receives `firstName` and `lastName` as props. How should `fullName` be handled?",
    code: "",
    language: "jsx",
    options: [
      "Store `fullName` in `useState` and sync it with `useEffect`",
      "Compute `const fullName = firstName + ' ' + lastName` directly during render",
      "Store `fullName` in `useRef` and mutate it on mount",
      "Dispatch an action in `useReducer` on every prop change"
    ],
    correctIndex: 1,
    explanation: "Derived values should be computed directly during render rather than duplicated in state."
  },
  {
    id: "reactjs-basic-mcq-036",
    number: 36,
    refQuestionId: "reactjs-basic-045",
    topic: "Props & State",
    question: "In `<Greeting initialName={name} />`, if `Greeting` runs `const [val, setVal] = useState(initialName)` and `name` later changes from `'Ada'` to `'Grace'`, what is `val`?",
    code: "",
    language: "jsx",
    options: [
      "`'Grace'` immediately",
      "`undefined`",
      "`'Ada'`, because `useState` ignores `initialValue` changes after mount",
      "Throws a prop-sync warning"
    ],
    correctIndex: 2,
    explanation: "`useState` only reads its initial argument on the very first mount render."
  },
  {
    id: "reactjs-basic-mcq-037",
    number: 37,
    refQuestionId: "reactjs-basic-046",
    topic: "Props & State",
    question: "How does a child component notify its parent to delete an item?",
    code: "",
    language: "jsx",
    options: [
      "By directly calling `parent.setState()`",
      "By mutating `props.items` inside the child",
      "By dispatching a DOM `alert`",
      "By calling a callback prop like `props.onDelete(item.id)` passed down by the parent"
    ],
    correctIndex: 3,
    explanation: "Parents pass handler callbacks via props so children can communicate events upward."
  },
  {
    id: "reactjs-basic-mcq-038",
    number: 38,
    refQuestionId: "reactjs-basic-048",
    topic: "Props & State",
    question: "If you render `<Counter /><Counter />` side by side and click the first counter twice, what does the second counter display?",
    code: "",
    language: "jsx",
    options: [
      "Its own independent initial count (e.g., `0`)",
      "`2`, because all instances of `Counter` share state",
      "`1`, because React alternates updates",
      "`undefined`"
    ],
    correctIndex: 0,
    explanation: "Each mounted component instance in the React tree owns isolated local state."
  },
  {
    id: "reactjs-basic-mcq-039",
    number: 39,
    refQuestionId: "reactjs-basic-049",
    topic: "Conditional Rendering & Lists",
    question: "Which expression renders `<AdminPanel />` only when `isAdmin` is truthy and renders nothing otherwise?",
    code: "",
    language: "jsx",
    options: [
      "`{if (isAdmin) <AdminPanel />}`",
      "`{isAdmin && <AdminPanel />}`",
      "`{isAdmin || <AdminPanel />}`",
      "`{isAdmin ? <AdminPanel />}`"
    ],
    correctIndex: 1,
    explanation: "`isAdmin && <AdminPanel />` evaluates to `<AdminPanel />` when `isAdmin` is true, and `false` (rendered as nothing) when `false`."
  },
  {
    id: "reactjs-basic-mcq-040",
    number: 40,
    refQuestionId: "reactjs-basic-050",
    topic: "Conditional Rendering & Lists",
    question: "How should you fix `{items.length && <ItemList items={items} />}` so `0` never appears on screen?",
    code: "",
    language: "jsx",
    options: [
      "`{items && <ItemList items={items} />}`",
      "`{!items.length && <ItemList items={items} />}`",
      "`{items.length > 0 && <ItemList items={items} />}`",
      "`{Number(items.length) && <ItemList items={items} />}`"
    ],
    correctIndex: 2,
    explanation: "Ensuring the left operand is strictly a boolean (`items.length > 0`) prevents React from rendering `0`."
  },
  {
    id: "reactjs-basic-mcq-041",
    number: 41,
    refQuestionId: "reactjs-basic-051",
    topic: "Conditional Rendering & Lists",
    question: "Why does `items.forEach(item => <li>{item}</li>)` fail to render a list in JSX?",
    code: "",
    language: "jsx",
    options: [
      "`forEach` does not accept JSX callbacks",
      "`forEach` strips the `key` prop",
      "`forEach` runs asynchronously",
      "`forEach` returns `undefined`, whereas `.map()` returns a new array of JSX elements"
    ],
    correctIndex: 3,
    explanation: "JSX needs an array of React elements returned by `.map()`; `.forEach()` returns `undefined`."
  },
  {
    id: "reactjs-basic-mcq-042",
    number: 42,
    refQuestionId: "reactjs-basic-052",
    topic: "Conditional Rendering & Lists",
    question: "What is the primary purpose of the `key` prop on list items?",
    code: "",
    language: "jsx",
    options: [
      "Helping React identify which items changed, moved, were added, or removed across renders",
      "Adding a unique HTML `id` attribute to each DOM element",
      "Sorting the array automatically in alphabetical order",
      "Making list items accessible to screen readers"
    ],
    correctIndex: 0,
    explanation: "Keys give list items stable identity across renders so React reconciles DOM nodes and state accurately."
  },
  {
    id: "reactjs-basic-mcq-043",
    number: 43,
    refQuestionId: "reactjs-basic-053",
    topic: "Conditional Rendering & Lists",
    question: "When is using the array `index` as a `key` actually safe?",
    code: "",
    language: "jsx",
    options: [
      "Whenever items have stateful `<input>` children",
      "Only when the list is static and items are never reordered, inserted, or deleted",
      "Whenever the list is sorted by the user",
      "Never under any circumstances"
    ],
    correctIndex: 1,
    explanation: "`index` keys are only safe for static lists whose order and membership never change."
  },
  {
    id: "reactjs-basic-mcq-044",
    number: 44,
    refQuestionId: "reactjs-basic-054",
    topic: "Conditional Rendering & Lists",
    question: "What happens if you use `key={Math.random()}` inside `.map()`?",
    code: "",
    language: "jsx",
    options: [
      "It optimizes list diffing by guaranteeing uniqueness",
      "React caches the random number after the first render",
      "Every item unmounts and remounts from scratch on every re-render, losing DOM & child state",
      "It causes a `TypeError` because keys must be integers"
    ],
    correctIndex: 2,
    explanation: "Changing keys on every render forces React to destroy and recreate all list DOM nodes and state each time."
  },
  {
    id: "reactjs-basic-mcq-045",
    number: 45,
    refQuestionId: "reactjs-basic-055",
    topic: "Conditional Rendering & Lists",
    question: "How unique must `key` values be in a React application?",
    code: "",
    language: "javascript",
    options: [
      "Globally unique across the entire HTML document",
      "Unique across all components rendered by the same parent even across separate arrays",
      "Unique across browser tabs",
      "Unique only among sibling elements within the same list/array"
    ],
    correctIndex: 3,
    explanation: "Keys only need to be unique among siblings in the same array."
  },
  {
    id: "reactjs-basic-mcq-046",
    number: 46,
    refQuestionId: "reactjs-basic-056",
    topic: "Conditional Rendering & Lists",
    question: "What does `console.log(props.key)` print inside `UserCard`?",
    code: `<UserCard key={user.id} name={user.name} />`,
    language: "jsx",
    options: [
      "`undefined`",
      "`user.id`",
      "`\"key\"`",
      "Throws a ReferenceError"
    ],
    correctIndex: 0,
    explanation: "React strips `key` internally and does not forward it in `props`; pass `id={user.id}` explicitly if needed."
  },
  {
    id: "reactjs-basic-mcq-047",
    number: 47,
    refQuestionId: "reactjs-basic-057",
    topic: "Conditional Rendering & Lists",
    question: "How do you pass a `key` to a Fragment returned from `.map()`?",
    code: "",
    language: "jsx",
    options: [
      "`<key={item.id}>...</>`",
      "`<Fragment key={item.id}>...</Fragment>`",
      "`<div key={item.id} fragment />`",
      "`<>key={item.id}...</>`"
    ],
    correctIndex: 1,
    explanation: "The shorthand `<>...</>` does not support attributes; use `<Fragment key={...}>` imported from `react`."
  },
  {
    id: "reactjs-basic-mcq-048",
    number: 48,
    refQuestionId: "reactjs-basic-058",
    topic: "Conditional Rendering & Lists",
    question: "Why is calling `items.sort(...)` directly inside a component dangerous if `items` comes from props or state?",
    code: "",
    language: "javascript",
    options: [
      "`.sort()` returns a Promise in React",
      "`.sort()` cannot sort arrays of objects",
      "`.sort()` mutates the array in place, violating React immutability/render purity",
      "`.sort()` removes `key` properties from objects"
    ],
    correctIndex: 2,
    explanation: "`Array.prototype.sort` mutates the original array in place; copy first with `[...items].sort()` or use `.toSorted()`."
  },
  {
    id: "reactjs-basic-mcq-049",
    number: 49,
    refQuestionId: "reactjs-basic-061",
    topic: "Conditional Rendering & Lists",
    question: "What happens when `activeChatId` changes in `<ChatBox key={activeChatId} chatId={activeChatId} />`?",
    code: "",
    language: "jsx",
    options: [
      "Draft message state inside `ChatBox` stays intact from the previous chat",
      "React throws a duplicate key warning",
      "Only `chatId` prop updates while internal hooks stay untouched",
      "React unmounts the old `ChatBox` and mounts a new one with reset state"
    ],
    correctIndex: 3,
    explanation: "Changing `key` on a component forces React to unmount the previous instance and mount a fresh one."
  },
  {
    id: "reactjs-basic-mcq-050",
    number: 50,
    refQuestionId: "reactjs-basic-062",
    topic: "Conditional Rendering & Lists",
    question: "If `isFancy` toggles from `true` to `false`, what happens to `Counter`'s internal `count` state?",
    code: `return isFancy ? <Counter isFancy={true} /> : <Counter isFancy={false} />;`,
    language: "jsx",
    options: [
      "State is preserved because the same component type `<Counter />` stays at the same position",
      "State resets to `0` because the JSX branches are different",
      "State becomes `undefined`",
      "React unmounts the parent component"
    ],
    correctIndex: 0,
    explanation: "Same component type at the same position in the tree preserves state unless given distinct `key` props."
  },
  {
    id: "reactjs-basic-mcq-051",
    number: 51,
    refQuestionId: "reactjs-basic-065",
    topic: "Event Handling",
    question: "How do you access the browser's underlying native DOM event inside a React event handler?",
    code: "",
    language: "javascript",
    options: [
      "`e.domEvent`",
      "`e.nativeEvent`",
      "`e.originalEvent`",
      "`window.event`"
    ],
    correctIndex: 1,
    explanation: "React's `SyntheticEvent` exposes the browser's raw DOM event via `e.nativeEvent`."
  },
  {
    id: "reactjs-basic-mcq-052",
    number: 52,
    refQuestionId: "reactjs-basic-066",
    topic: "Event Handling",
    question: "What happens immediately when `<button onClick={handleDelete(id)}>Delete</button>` renders?",
    code: "",
    language: "jsx",
    options: [
      "Nothing until the user clicks the button",
      "React wraps `handleDelete(id)` in an arrow function automatically",
      "`handleDelete(id)` runs immediately during render, and `onClick` receives its return value",
      "JSX refuses to compile"
    ],
    correctIndex: 2,
    explanation: "Adding `()` invokes the function during render; wrap it as `onClick={() => handleDelete(id)}`."
  },
  {
    id: "reactjs-basic-mcq-053",
    number: 53,
    refQuestionId: "reactjs-basic-067",
    topic: "Event Handling",
    question: "How do you stop a `<form>` submission from reloading the browser page in React?",
    code: "",
    language: "jsx",
    options: [
      "Return `false` from the `onSubmit` function",
      "Add `preventDefault=\"true\"` on `<form>`",
      "Call `e.stopPropagation()` inside `onSubmit`",
      "Call `e.preventDefault()` inside the `onSubmit` handler"
    ],
    correctIndex: 3,
    explanation: "Unlike HTML `onsubmit=\"return false\"`, React requires explicitly calling `e.preventDefault()`."
  },
  {
    id: "reactjs-basic-mcq-054",
    number: 54,
    refQuestionId: "reactjs-basic-068",
    topic: "Event Handling",
    question: "When a user clicks the `<button>` inside the `<div>`, what logs to the console?",
    code: `<div onClick={() => console.log("div")}>
  <button onClick={(e) => { e.stopPropagation(); console.log("btn"); }}>
    Click
  </button>
</div>`,
    language: "jsx",
    options: [
      "Only `\"btn\"`",
      "`\"btn\"` then `\"div\"`",
      "`\"div\"` then `\"btn\"`",
      "Only `\"div\"`"
    ],
    correctIndex: 0,
    explanation: "`e.stopPropagation()` prevents the click event from bubbling up to the parent `<div>`'s `onClick`."
  },
  {
    id: "reactjs-basic-mcq-055",
    number: 55,
    refQuestionId: "reactjs-basic-069",
    topic: "Event Handling",
    question: "A user clicks the `<span>` inside `<button onClick={handleClick}><span>Save</span></button>`. What are `e.target` and `e.currentTarget`?",
    code: "",
    language: "jsx",
    options: [
      "Both are the `<button>`",
      "`e.target` is `<span>`, and `e.currentTarget` is `<button>`",
      "`e.target` is `<button>`, and `e.currentTarget` is `<span>`",
      "Both are `<span>`"
    ],
    correctIndex: 1,
    explanation: "`e.target` is the originating clicked element (`<span>`); `e.currentTarget` is the element with the handler (`<button>`)."
  },
  {
    id: "reactjs-basic-mcq-056",
    number: 56,
    refQuestionId: "reactjs-basic-070",
    topic: "Event Handling",
    question: "In React 17+, what happens if you access `e.target.value` inside a `setTimeout` in an event handler without calling `e.persist()`?",
    code: "",
    language: "javascript",
    options: [
      "It throws a null reference error because of event pooling",
      "`e.target` becomes `null`",
      "It works normally because React 17+ removed event pooling",
      "React logs a deprecation warning unless `e.persist()` is called"
    ],
    correctIndex: 2,
    explanation: "React 17 removed `SyntheticEvent` pooling, so event properties persist asynchronously without `e.persist()`."
  },
  {
    id: "reactjs-basic-mcq-057",
    number: 57,
    refQuestionId: "reactjs-basic-071",
    topic: "Event Handling",
    question: "When does React's `onChange` fire on a text `<input>`?",
    code: "",
    language: "jsx",
    options: [
      "Only when the input loses focus (`blur`)",
      "Only when the user presses `Enter`",
      "Every 300ms via built-in debouncing",
      "Immediately on every keystroke or value change (like native `oninput`)"
    ],
    correctIndex: 3,
    explanation: "Unlike HTML `onchange`, React's `onChange` triggers on every input value modification."
  },
  {
    id: "reactjs-basic-mcq-058",
    number: 58,
    refQuestionId: "reactjs-basic-073",
    topic: "Event Handling",
    question: "What logs first when the user clicks the `<button>`?",
    code: `<div onClickCapture={() => console.log("A")} onClick={() => console.log("B")}>
  <button onClick={() => console.log("C")}>Go</button>
</div>`,
    language: "jsx",
    options: [
      "A, then C, then B",
      "C, then B, then A",
      "B, then C, then A",
      "A, then B, then C"
    ],
    correctIndex: 0,
    explanation: "Capture handlers (`onClickCapture`) run top-down (`A`) before the target (`C`) and bubbling (`B`) phases."
  },
  {
    id: "reactjs-basic-mcq-059",
    number: 59,
    refQuestionId: "reactjs-basic-074",
    topic: "Event Handling",
    question: "Which mouse hover pair in React does NOT bubble across child elements?",
    code: "",
    language: "jsx",
    options: [
      "`onMouseOver` / `onMouseOut`",
      "`onMouseEnter` / `onMouseLeave`",
      "`onPointerMove` / `onMouseMove`",
      "`onClick` / `onDoubleClick`"
    ],
    correctIndex: 1,
    explanation: "`onMouseEnter` and `onMouseLeave` do not bubble, avoiding spurious triggers when moving across child tags."
  },
  {
    id: "reactjs-basic-mcq-060",
    number: 60,
    refQuestionId: "reactjs-basic-076",
    topic: "Event Handling",
    question: "In React 17+, where does React attach its delegated event listeners?",
    code: "",
    language: "javascript",
    options: [
      "Directly on every individual DOM node",
      "On `window`",
      "On the root DOM container passed to `createRoot(container)`",
      "On `document.body` only"
    ],
    correctIndex: 2,
    explanation: "React 17+ attaches delegated listeners at the `createRoot` container rather than `document`."
  },
  {
    id: "reactjs-basic-mcq-061",
    number: 61,
    refQuestionId: "reactjs-basic-078",
    topic: "Forms & Inputs",
    question: "What defines a 'controlled' input in React?",
    code: "",
    language: "jsx",
    options: [
      "An input using `defaultValue` and a `ref`",
      "An input inside a `<form>` tag with `required`",
      "An input wrapped in `React.memo`",
      "An input whose `value` (or `checked`) is driven by React state and updated via `onChange`"
    ],
    correctIndex: 3,
    explanation: "Controlled inputs have React state as their single source of truth via `value` + `onChange`."
  },
  {
    id: "reactjs-basic-mcq-062",
    number: 62,
    refQuestionId: "reactjs-basic-079",
    topic: "Forms & Inputs",
    question: "What happens if you render `<input value=\"Alice\" />` with no `onChange` or `readOnly` prop?",
    code: "",
    language: "jsx",
    options: [
      "The input is locked/uneditable and React logs a warning in dev",
      "The user can type normally as an uncontrolled input",
      "The input automatically becomes `defaultValue=\"Alice\"`",
      "React throws an uncaught TypeError"
    ],
    correctIndex: 0,
    explanation: "Providing `value` without `onChange` or `readOnly` locks the input to `'Alice'` and warns in development."
  },
  {
    id: "reactjs-basic-mcq-063",
    number: 63,
    refQuestionId: "reactjs-basic-080",
    topic: "Forms & Inputs",
    question: "Which prop controls whether a `<input type=\"checkbox\" />` is ticked in a controlled form?",
    code: "",
    language: "jsx",
    options: [
      "`value={isChecked}`",
      "`checked={isChecked}`",
      "`selected={isChecked}`",
      "`active={isChecked}`"
    ],
    correctIndex: 1,
    explanation: "Checkboxes and radio buttons use `checked` (boolean) rather than `value` for controlled state."
  },
  {
    id: "reactjs-basic-mcq-064",
    number: 64,
    refQuestionId: "reactjs-basic-081",
    topic: "Forms & Inputs",
    question: "How should you select the active option on a controlled `<select>` in React?",
    code: "",
    language: "jsx",
    options: [
      "Put `selected={true}` on the matching `<option>`",
      "Pass `children={selectedValue}` to `<select>`",
      "Pass `value={selectedValue}` and `onChange` on the `<select>` tag",
      "Use `defaultChecked` on `<option>`"
    ],
    correctIndex: 2,
    explanation: "React controls `<select>` via `value` on `<select>` itself rather than `selected` on `<option>`."
  },
  {
    id: "reactjs-basic-mcq-065",
    number: 65,
    refQuestionId: "reactjs-basic-082",
    topic: "Forms & Inputs",
    question: "How does a single `handleChange` update multiple fields `{ email, city }` in state?",
    code: `function handleChange(e) {
  const { name, value } = e.target;
  setForm(prev => ({ ...prev, /* ??? */ }));
}`,
    language: "javascript",
    options: [
      "`name: value`",
      "`...name: value`",
      "`form[name] = value`",
      "`[name]: value`"
    ],
    correctIndex: 3,
    explanation: "ES6 computed property name `[name]: value` dynamically updates the property matching `e.target.name`."
  },
  {
    id: "reactjs-basic-mcq-066",
    number: 66,
    refQuestionId: "reactjs-basic-083",
    topic: "Forms & Inputs",
    question: "Why is `<input type=\"file\" />` always uncontrolled in React?",
    code: "",
    language: "jsx",
    options: [
      "Browser security forbids JS from setting a file input's `value` programmatically",
      "React lacks an `onChange` event for file inputs",
      "`e.target.files` only exists on `<form>`",
      "File inputs only work in class components"
    ],
    correctIndex: 0,
    explanation: "For security, browsers only let users pick files manually; React reads `e.target.files` or a ref."
  },
  {
    id: "reactjs-basic-mcq-067",
    number: 67,
    refQuestionId: "reactjs-basic-084",
    topic: "Forms & Inputs",
    question: "What causes React's 'changing an uncontrolled input to be controlled' warning?",
    code: `const [email, setEmail] = useState();
return <input value={email} onChange={e => setEmail(e.target.value)} />;`,
    language: "jsx",
    options: [
      "Passing `onChange` with an arrow function",
      "`email` starts as `undefined` on mount and later becomes a string",
      "Missing the `name` attribute on `<input>`",
      "Calling `useState` without a `key`"
    ],
    correctIndex: 1,
    explanation: "An input with `value={undefined}` starts uncontrolled; later passing a string switches it to controlled. Initialize with `useState(\"\")`."
  },
  {
    id: "reactjs-basic-mcq-068",
    number: 68,
    refQuestionId: "reactjs-basic-086",
    topic: "Forms & Inputs",
    question: "Inside a `<form>`, what happens if you click `<button onClick={clearForm}>Clear</button>` without specifying `type`?",
    code: "",
    language: "jsx",
    options: [
      "It only runs `clearForm` without submitting",
      "React sets `type=\"button\"` automatically",
      "It defaults to `type=\"submit\"` and submits the form too",
      "HTML disables buttons without a `type`"
    ],
    correctIndex: 2,
    explanation: "In HTML, a `<button>` inside a `<form>` defaults to `type=\"submit\"` unless `type=\"button\"` is specified."
  },
  {
    id: "reactjs-basic-mcq-069",
    number: 69,
    refQuestionId: "reactjs-basic-087",
    topic: "Forms & Inputs",
    question: "How can you read all named uncontrolled inputs inside a `<form onSubmit={handleSubmit}>` without `useState` per field?",
    code: "",
    language: "javascript",
    options: [
      "`JSON.parse(e.currentTarget)`",
      "`React.getFormValues(e)`",
      "`e.target.children.values()`",
      "`Object.fromEntries(new FormData(e.currentTarget))`"
    ],
    correctIndex: 3,
    explanation: "Browser `FormData` collects every named form control value cleanly on submit."
  },
  {
    id: "reactjs-basic-mcq-070",
    number: 70,
    refQuestionId: "reactjs-basic-089",
    topic: "Forms & Inputs",
    question: "How do you clear all fields of an uncontrolled `<form>` after submission?",
    code: "",
    language: "javascript",
    options: [
      "Call `e.currentTarget.reset()` inside `onSubmit`",
      "Call `setForm(\"\")`",
      "Pass `defaultValue=\"\"` again on re-render",
      "Call `e.preventDefault()` twice"
    ],
    correctIndex: 0,
    explanation: "`formElement.reset()` restores all uncontrolled inputs to their `defaultValue`/`defaultChecked`."
  },
  {
    id: "reactjs-basic-mcq-071",
    number: 71,
    refQuestionId: "reactjs-basic-091",
    topic: "useEffect Basics & Lifecycle",
    question: "What is the primary purpose of `useEffect` in React?",
    code: "",
    language: "javascript",
    options: [
      "Computing derived values like `fullName` from props",
      "Synchronizing a component with external systems (network, timers, DOM APIs, subscriptions)",
      "Replacing `useState` for storing UI data",
      "Compiling JSX into HTML"
    ],
    correctIndex: 1,
    explanation: "`useEffect` runs side effects to synchronize with external systems after React updates the DOM."
  },
  {
    id: "reactjs-basic-mcq-072",
    number: 72,
    refQuestionId: "reactjs-basic-092",
    topic: "useEffect Basics & Lifecycle",
    question: "When does a `useEffect` callback execute relative to rendering and browser painting?",
    code: "",
    language: "javascript",
    options: [
      "Before the component function returns JSX",
      "Synchronously before React updates the DOM",
      "Asynchronously after React updates the DOM and the browser paints",
      "Only when the user clicks a button"
    ],
    correctIndex: 2,
    explanation: "`useEffect` is deferred until after DOM commit and browser paint so it does not block visual rendering."
  },
  {
    id: "reactjs-basic-mcq-073",
    number: 73,
    refQuestionId: "reactjs-basic-093",
    topic: "useEffect Basics & Lifecycle",
    question: "How often does `useEffect(() => { ... })` (with NO dependency array) run?",
    code: "",
    language: "javascript",
    options: [
      "Only once on mount",
      "Never—React throws an error without a dependency array",
      "Only when props change",
      "After the initial render and after every single re-render"
    ],
    correctIndex: 3,
    explanation: "Omitting the dependency array tells React to run the effect after every render."
  },
  {
    id: "reactjs-basic-mcq-074",
    number: 74,
    refQuestionId: "reactjs-basic-093",
    topic: "useEffect Basics & Lifecycle",
    question: "When does `useEffect(() => { ... }, [])` run in production?",
    code: "",
    language: "javascript",
    options: [
      "Only once after the component mounts",
      "After every state update",
      "Only on unmount",
      "Before the first render"
    ],
    correctIndex: 0,
    explanation: "An empty `[]` dependency array means the effect depends on no reactive values and runs once after mount."
  },
  {
    id: "reactjs-basic-mcq-075",
    number: 75,
    refQuestionId: "reactjs-basic-095",
    topic: "useEffect Basics & Lifecycle",
    question: "When `userId` changes from `1` to `2`, what order do setup and cleanup run in?",
    code: `useEffect(() => {
  console.log("setup", userId);
  return () => console.log("cleanup", userId);
}, [userId]);`,
    language: "javascript",
    options: [
      "`setup 2` then `cleanup 1`",
      "`cleanup 1` then `setup 2`",
      "`cleanup 2` then `setup 2`",
      "Only `setup 2` (cleanup runs only on unmount)"
    ],
    correctIndex: 1,
    explanation: "React runs the previous render's cleanup (`cleanup 1`) right before executing the new render's setup (`setup 2`)."
  },
  {
    id: "reactjs-basic-mcq-076",
    number: 76,
    refQuestionId: "reactjs-basic-096",
    topic: "useEffect Basics & Lifecycle",
    question: "Why should you NOT write `useEffect(async () => { ... }, [])` directly?",
    code: "",
    language: "javascript",
    options: [
      "JavaScript forbids `await` inside React files",
      "`async` functions block browser painting",
      "An `async` function returns a Promise instead of `undefined` or a cleanup function",
      "`useEffect` cannot make `fetch` calls"
    ],
    correctIndex: 2,
    explanation: "`useEffect` expects either nothing or a synchronous cleanup function, not a Promise."
  },
  {
    id: "reactjs-basic-mcq-077",
    number: 77,
    refQuestionId: "reactjs-basic-097",
    topic: "useEffect Basics & Lifecycle",
    question: "How does returning `() => controller.abort()` in `useEffect` help when fetching data?",
    code: "",
    language: "javascript",
    options: [
      "It caches the response in `localStorage`",
      "It pauses `useState` batching",
      "It retries failed HTTP requests three times",
      "It cancels in-flight requests when dependencies change or the component unmounts, avoiding stale responses"
    ],
    correctIndex: 3,
    explanation: "Aborting stale requests prevents outdated responses from overwriting newer state and stops unnecessary work."
  },
  {
    id: "reactjs-basic-mcq-078",
    number: 78,
    refQuestionId: "reactjs-basic-098",
    topic: "useEffect Basics & Lifecycle",
    question: "What happens when this component mounts?",
    code: `function Broken() {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(n + 1);
  }, [n]);
  return <p>{n}</p>;
}`,
    language: "jsx",
    options: [
      "An infinite loop of re-renders because updating `n` triggers the effect again",
      "It stops at `1` automatically",
      "React throws 'Too many re-renders' before mounting",
      "It renders `0` and never runs `useEffect`"
    ],
    correctIndex: 0,
    explanation: "Each update to `n` re-runs the effect, which sets `n + 1`, creating an infinite render-effect cycle."
  },
  {
    id: "reactjs-basic-mcq-079",
    number: 79,
    refQuestionId: "reactjs-basic-099",
    topic: "useEffect Basics & Lifecycle",
    question: "Why does `useEffect(..., [])` log setup -> cleanup -> setup in React 18+ development mode?",
    code: "",
    language: "javascript",
    options: [
      "A browser bug with ES modules",
      "`<StrictMode>` intentionally simulates mount -> unmount -> remount in dev to catch missing cleanups",
      "Empty dependency arrays actually mean 'run twice'",
      "`useState` always renders twice in production too"
    ],
    correctIndex: 1,
    explanation: "`StrictMode` in dev stress-tests effect setup+cleanup symmetry by mounting, cleaning up, and remounting once."
  },
  {
    id: "reactjs-basic-mcq-080",
    number: 80,
    refQuestionId: "reactjs-basic-100",
    topic: "useEffect Basics & Lifecycle",
    question: "What is missing in this `window` event listener effect?",
    code: `useEffect(() => {
  const onKey = (e) => console.log(e.key);
  window.addEventListener("keydown", onKey);
}, []);`,
    language: "javascript",
    options: [
      "`window` must be passed in the dependency array",
      "Event listeners must be added with `useState`",
      "A cleanup function calling `window.removeEventListener(\"keydown\", onKey)`",
      "`e.preventDefault()` inside `useEffect`"
    ],
    correctIndex: 2,
    explanation: "Without `removeEventListener` in cleanup, each mount/remount leaks another active listener on `window`."
  },
  {
    id: "reactjs-basic-mcq-081",
    number: 81,
    refQuestionId: "reactjs-basic-101",
    topic: "useEffect Basics & Lifecycle",
    question: "Which task does NOT belong in `useEffect`?",
    code: "",
    language: "javascript",
    options: [
      "Subscribing to a WebSocket channel",
      "Syncing `document.title` with a `unreadCount` prop",
      "Setting up a `setInterval` timer with cleanup",
      "Calculating `filteredItems` from `items` and `searchText` props"
    ],
    correctIndex: 3,
    explanation: "Filtering props for display is pure derived data—compute it directly during render."
  },
  {
    id: "reactjs-basic-mcq-082",
    number: 82,
    refQuestionId: "reactjs-basic-103",
    topic: "useEffect Basics & Lifecycle",
    question: "Why does `useEffect(fn, [{ id: 1 }])` re-run on EVERY render of the component?",
    code: "",
    language: "javascript",
    options: [
      "The inline `{ id: 1 }` literal creates a new object reference each render, failing `Object.is`",
      "React forbids objects inside dependency arrays",
      "`Object.is` returns `false` for numbers inside objects",
      "Inline objects disable component state"
    ],
    correctIndex: 0,
    explanation: "`Object.is` checks object references; a newly created `{ id: 1 }` object is never reference-equal to the previous one."
  },
  {
    id: "reactjs-basic-mcq-083",
    number: 83,
    refQuestionId: "reactjs-basic-002",
    topic: "JSX & Rendering",
    question: "Which element renders cleanly inside a `<table>` without producing invalid HTML?",
    code: "",
    language: "jsx",
    options: [
      "`<tbody><div><tr><td>1</td></tr></div></tbody>`",
      "`<tbody><><tr><td>1</td></tr></></tbody>`",
      "`<table><span><tr><td>1</td></tr></span></table>`",
      "`<tr><p><td>1</td></p></tr>`"
    ],
    correctIndex: 1,
    explanation: "Fragments (`<>...</>`) emit no DOM element, preserving valid `<table> -> <tbody> -> <tr> -> <td>` nesting."
  },
  {
    id: "reactjs-basic-mcq-084",
    number: 84,
    refQuestionId: "reactjs-basic-017",
    topic: "JSX & Rendering",
    question: "Which statement describes React's declarative approach?",
    code: "",
    language: "javascript",
    options: [
      "Manually calling `el.classList.toggle('open')` whenever state changes",
      "Querying DOM nodes with `document.querySelector` inside event handlers",
      "Describing the desired JSX output for a given state and letting React update the DOM",
      "Writing imperative DOM mutation batches in `useEffect`"
    ],
    correctIndex: 2,
    explanation: "Declarative UI specifies what should be rendered for any state; React computes the DOM transitions."
  },
  {
    id: "reactjs-basic-mcq-085",
    number: 85,
    refQuestionId: "reactjs-basic-021",
    topic: "Virtual DOM & Components",
    question: "In modern React applications, when is a class component still required?",
    code: "",
    language: "javascript",
    options: [
      "Whenever using `useState`",
      "For optimizing list rendering",
      "For handling `<form>` submissions",
      "For implementing Error Boundaries (`getDerivedStateFromError` / `componentDidCatch`)"
    ],
    correctIndex: 3,
    explanation: "Function components with hooks handle everything except Error Boundaries, which still need class lifecycle methods."
  },
  {
    id: "reactjs-basic-mcq-086",
    number: 86,
    refQuestionId: "reactjs-basic-025",
    topic: "Virtual DOM & Components",
    question: "Which of the following does NOT trigger a React component to re-render?",
    code: "",
    language: "javascript",
    options: [
      "Mutating a local `let` variable inside an event handler",
      "Calling `setState` with a new value",
      "The parent component re-rendering",
      "A consumed `useContext` value changing"
    ],
    correctIndex: 0,
    explanation: "Mutating plain local variables never notifies React to schedule a re-render."
  },
  {
    id: "reactjs-basic-mcq-087",
    number: 87,
    refQuestionId: "reactjs-basic-032",
    topic: "Props & State",
    question: "What happens if a child component tries to reassign `props.title = \"New\"` in strict ES module mode?",
    code: "",
    language: "javascript",
    options: [
      "The parent component re-renders with the new title",
      "It throws a `TypeError` because React freezes the `props` object in development",
      "It updates the child's local state automatically",
      "Nothing, and React ignores it silently"
    ],
    correctIndex: 1,
    explanation: "React freezes the `props` object in development (`Object.freeze`), throwing a `TypeError` in strict mode on mutation."
  },
  {
    id: "reactjs-basic-mcq-088",
    number: 88,
    refQuestionId: "reactjs-basic-039",
    topic: "Props & State",
    question: "Which expression updates the `done` flag of only the todo matching `targetId` in state?",
    code: "",
    language: "javascript",
    options: [
      "`todos.find(t => t.id === targetId).done = true; setTodos(todos);`",
      "`setTodos(todos.filter(t => t.id === targetId));`",
      "`setTodos(prev => prev.map(t => t.id === targetId ? { ...t, done: !t.done } : t));`",
      "`setTodos([...todos, { id: targetId, done: true }]);`"
    ],
    correctIndex: 2,
    explanation: "`.map()` creates a new array and copies only the matching item with `{ ...t, done: !t.done }`."
  },
  {
    id: "reactjs-basic-mcq-089",
    number: 89,
    refQuestionId: "reactjs-basic-041",
    topic: "Props & State",
    question: "When is combining multiple values into a single `useState` object preferable to separate `useState` hooks?",
    code: "",
    language: "javascript",
    options: [
      "Always, to minimize total hook calls",
      "When fields are completely unrelated (like `isDark` and `searchQuery`)",
      "Only when storing primitive booleans",
      "When multiple values always update together as one unit (like `{ x, y }` pointer coordinates)"
    ],
    correctIndex: 3,
    explanation: "Group values that change together (`{ x, y }`); keep independent states separate."
  },
  {
    id: "reactjs-basic-mcq-090",
    number: 90,
    refQuestionId: "reactjs-basic-059",
    topic: "Conditional Rendering & Lists",
    question: "Why does `<props.icon />` work whereas `<icon />` fails when rendering a dynamic icon component?",
    code: `function Button({ icon: Icon }) {
  return <button><Icon /></button>;
}`,
    language: "jsx",
    options: [
      "JSX treats `<Icon />` (capitalized) as a component variable, whereas `<icon />` compiles to the HTML tag string `'icon'`",
      "Lowercase tags cannot be self-closing",
      "JSX forbids variables inside tags",
      "React strips lowercase components in production"
    ],
    correctIndex: 0,
    explanation: "Only capitalized identifiers (or property accesses like `props.Icon`) compile as component references in JSX."
  },
  {
    id: "reactjs-basic-mcq-091",
    number: 91,
    refQuestionId: "reactjs-basic-064",
    topic: "Conditional Rendering & Lists",
    question: "Where should `key` be placed when extracting a `<ListItem />` component inside `.map()`?",
    code: "",
    language: "jsx",
    options: [
      "Inside `<ListItem>` on the returned `<li>` element",
      "On `<ListItem key={item.id} ... />` directly inside the `.map()` callback",
      "On the parent `<ul>` element",
      "Passed inside `useState(item.id)`"
    ],
    correctIndex: 1,
    explanation: "Keys belong directly on the top-level JSX elements returned inside the `.map()` array."
  },
  {
    id: "reactjs-basic-mcq-092",
    number: 92,
    refQuestionId: "reactjs-basic-072",
    topic: "Event Handling",
    question: "Which property on a React keyboard event tells you which key was pressed in modern code?",
    code: "",
    language: "javascript",
    options: [
      "`e.which`",
      "`e.keyCode`",
      "`e.key` (e.g., `'Enter'`, `'Escape'`)",
      "`e.charValue`"
    ],
    correctIndex: 2,
    explanation: "`e.key` is the modern standard property; `e.keyCode` and `e.which` are deprecated."
  },
  {
    id: "reactjs-basic-mcq-093",
    number: 93,
    refQuestionId: "reactjs-basic-075",
    topic: "Event Handling",
    question: "Do `onFocus` and `onBlur` bubble up to parent components in React?",
    code: "",
    language: "jsx",
    options: [
      "No, just like native DOM `focus` and `blur`",
      "Only on `<form>` tags",
      "Only when `useCapture` is enabled",
      "Yes, React implements them via bubbling `focusin`/`focusout` events"
    ],
    correctIndex: 3,
    explanation: "React normalizes `onFocus` and `onBlur` so both bubble up through the React tree."
  },
  {
    id: "reactjs-basic-mcq-094",
    number: 94,
    refQuestionId: "reactjs-basic-085",
    topic: "Forms & Inputs",
    question: "Why attach submission logic to `<form onSubmit={...}>` instead of `<button onClick={...}>`?",
    code: "",
    language: "jsx",
    options: [
      "`onSubmit` handles both button clicks and pressing `Enter` inside inputs automatically",
      "`onClick` does not work on `<button>` elements",
      "`onSubmit` automatically calls `e.preventDefault()`",
      "`onClick` cannot read React state"
    ],
    correctIndex: 0,
    explanation: "Form `onSubmit` supports keyboard `Enter` submission natively in addition to button clicks."
  },
  {
    id: "reactjs-basic-mcq-095",
    number: 95,
    refQuestionId: "reactjs-basic-088",
    topic: "Forms & Inputs",
    question: "When is a controlled input clearly better than an uncontrolled `FormData` input?",
    code: "",
    language: "javascript",
    options: [
      "When reading `<input type=\"file\" />`",
      "When you need instant per-keystroke validation, formatting, or live disabled button states",
      "When the form has 50 static inputs validated only on submit",
      "When using `<form>` without JavaScript"
    ],
    correctIndex: 1,
    explanation: "Controlled inputs react on every keystroke, enabling live validation, formatting, and dynamic UI feedback."
  },
  {
    id: "reactjs-basic-mcq-096",
    number: 96,
    refQuestionId: "reactjs-basic-094",
    topic: "useEffect Basics & Lifecycle",
    question: "Which hook pattern mirrors `componentWillUnmount` from class components?",
    code: "",
    language: "javascript",
    options: [
      "`useEffect(fn)` with no dependencies",
      "`useState(() => cleanup)`",
      "Returning a cleanup function `return () => { ... }` from `useEffect(fn, [])`",
      "`useEffect(fn, [null])`"
    ],
    correctIndex: 2,
    explanation: "The cleanup function returned from `useEffect(..., [])` runs when the component unmounts."
  },
  {
    id: "reactjs-basic-mcq-097",
    number: 97,
    refQuestionId: "reactjs-basic-102",
    topic: "useEffect Basics & Lifecycle",
    question: "Why should two unrelated side effects (syncing `document.title` and subscribing to a chat room) live in two separate `useEffect` calls?",
    code: "",
    language: "javascript",
    options: [
      "React forbids calling more than one API inside a `useEffect`",
      "Each component can only clean up one listener per `useEffect`",
      "Multiple `useEffect` hooks run in parallel background threads",
      "Each effect declares only its own dependencies so changing `title` doesn't reconnect the chat room"
    ],
    correctIndex: 3,
    explanation: "Splitting effects by synchronization concern avoids re-running unrelated setup/cleanup."
  },
  {
    id: "reactjs-basic-mcq-098",
    number: 98,
    refQuestionId: "reactjs-basic-104",
    topic: "useEffect Basics & Lifecycle",
    question: "What happens if `userId` is used inside `useEffect` to fetch data, but `[]` is passed as the dependency array?",
    code: `useEffect(() => {
  fetchUser(userId).then(setUser);
}, []);`,
    language: "javascript",
    options: [
      "Changing `userId` later will NOT re-fetch; the effect keeps the initial `userId` only",
      "React automatically detects `userId` and adds it at runtime",
      "It throws an infinite loop error",
      "It fetches on every render anyway"
    ],
    correctIndex: 0,
    explanation: "With `[]`, the effect runs only on mount and never re-synchronizes when `userId` updates."
  },
  {
    id: "reactjs-basic-mcq-099",
    number: 99,
    refQuestionId: "reactjs-basic-030",
    topic: "Virtual DOM & Components",
    question: "Which React DevTools feature visually flashes borders around components as they re-render on screen?",
    code: "",
    language: "javascript",
    options: [
      "StrictMode Overlay",
      "'Highlight updates when components render' in Components settings",
      "JSX Inspector",
      "Shadow DOM Viewer"
    ],
    correctIndex: 1,
    explanation: "React DevTools Components settings has 'Highlight updates when components render' to spot frequent re-renders visually."
  },
  {
    id: "reactjs-basic-mcq-100",
    number: 100,
    refQuestionId: "reactjs-basic-105",
    topic: "useEffect Basics & Lifecycle",
    question: "Where should updating `document.title = ...` based on `unreadCount` be placed?",
    code: "",
    language: "javascript",
    options: [
      "Directly in the component render body",
      "Inside `useState(() => ...)` initializer",
      "Inside `useEffect(() => { document.title = ...; }, [unreadCount])`",
      "Inside `React.Fragment`"
    ],
    correctIndex: 2,
    explanation: "Mutating `document.title` is an external DOM side effect and belongs in `useEffect` with `[unreadCount]`."
  }
];
