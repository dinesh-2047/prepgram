export const QUESTIONS = [
  {
    id: "reactjs-basic-001",
    number: 1,
    topic: "JSX & Rendering",
    question: "What is JSX in React, and how does the browser execute it?",
    answer: "JSX (JavaScript XML) is a syntax extension for JavaScript that lets you write HTML-like markup inside JavaScript files. Browsers cannot understand JSX natively, so build tools like Babel, SWC, or Vite compile JSX into standard JavaScript function calls (`jsx()` in the modern automatic runtime or `React.createElement()` in the classic runtime) that return plain React element objects.",
    code: `// JSX
const greeting = <h1 className="title">Hello, React!</h1>;

// Compiled (classic runtime)
const compiled = React.createElement("h1", { className: "title" }, "Hello, React!");`,
    language: "jsx",
    keyTakeaway: "JSX is syntactic sugar for `jsx()` / `React.createElement()` calls compiled at build time."
  },
  {
    id: "reactjs-basic-002",
    number: 2,
    topic: "JSX & Rendering",
    question: "Why must a React component return a single root element, and how do Fragments solve this?",
    answer: "Because JSX compiles to a JavaScript function call, a component can only return one expression (a single React element object), not two adjacent elements side by side. Wrapping siblings in a `<div>` adds an extra DOM node, which can break CSS Flexbox/Grid layouts or HTML table structure. `React.Fragment` (`<>...</>`) groups siblings without adding any node to the real DOM.",
    code: `function UserRow() {
  return (
    <>
      <td>Ada Lovelace</td>
      <td>Engineer</td>
    </>
  );
}`,
    language: "jsx",
    keyTakeaway: "Use `<>...</>` (or `<React.Fragment key={...}>` in lists) to group siblings without extra DOM wrappers."
  },
  {
    id: "reactjs-basic-003",
    number: 3,
    topic: "JSX & Rendering",
    question: "Why does JSX use `className` and `htmlFor` instead of `class` and `for`?",
    answer: "JSX compiles directly to JavaScript, where `class` and `for` are reserved keywords. Using them as property names in compiled objects or destructuring can conflict with JavaScript syntax. React mirrors DOM element property names in camelCase (`className`, `htmlFor`, `tabIndex`, `readOnly`), while `data-*` and `aria-*` attributes keep their hyphenated names.",
    code: `function EmailField() {
  return (
    <div>
      <label htmlFor="email">Email</label>
      <input id="email" className="input-box" tabIndex={1} aria-required="true" />
    </div>
  );
}`,
    language: "jsx",
    keyTakeaway: "JSX attributes follow camelCase DOM property naming (`className`, `htmlFor`) except `data-*` and `aria-*`."
  },
  {
    id: "reactjs-basic-004",
    number: 4,
    topic: "JSX & Rendering",
    question: "What can you put inside curly braces `{}` in JSX?",
    answer: "Curly braces `{}` in JSX evaluate any JavaScript expression that produces a value—such as variables, function calls, arithmetic, ternary operators, or `.map()`. You cannot place JavaScript statements like `if/else`, `for`, or `switch` directly inside `{}`.",
    code: `function Welcome({ user, items }) {
  return (
    <div>
      <h2>{user ? \`Hi, \${user.name}\` : "Guest"}</h2>
      <p>Items: {items.length * 2}</p>
    </div>
  );
}`,
    language: "jsx",
    keyTakeaway: "JSX `{}` accepts JavaScript expressions, not control-flow statements like `if` or `for`."
  },
  {
    id: "reactjs-basic-005",
    number: 5,
    topic: "JSX & Rendering",
    question: "How does React protect against XSS attacks in JSX, and what is `dangerouslySetInnerHTML`?",
    answer: "React automatically escapes any string values embedded in `{}` before rendering them to the DOM, treating them as plain text rather than executable HTML or `<script>` tags. If you intentionally need to render raw HTML (such as CMS content), you must use `dangerouslySetInnerHTML={{ __html: htmlString }}`, and you should sanitize the HTML first (e.g., with DOMPurify) to prevent XSS.",
    code: `// Safe: React escapes <script> as literal text
const userInput = '<img src=x onerror="alert(1)" />';
const safe = <p>{userInput}</p>;

// Dangerous unless sanitized first
const richText = <div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />;`,
    language: "jsx",
    keyTakeaway: "JSX escapes text by default; sanitize any HTML passed to `dangerouslySetInnerHTML`."
  },
  {
    id: "reactjs-basic-006",
    number: 6,
    topic: "JSX & Rendering",
    question: "How do inline styles work in JSX?",
    answer: "The `style` prop in JSX accepts a JavaScript object—not a CSS string—with camelCased CSS property names (`backgroundColor`, `fontSize`). Numeric values default to pixels (`px`) for dimensional properties like `width` or `padding`, while unitless CSS properties like `opacity`, `zIndex`, and `lineHeight` stay unitless.",
    code: `function AlertBox() {
  return (
    <div style={{ backgroundColor: "#fef2f2", padding: 16, lineHeight: 1.5 }}>
      Warning message
    </div>
  );
}`,
    language: "jsx",
    keyTakeaway: "Pass a camelCase style object (`style={{ ... }}`) in JSX; numeric length values default to `px`."
  },
  {
    id: "reactjs-basic-007",
    number: 7,
    topic: "JSX & Rendering",
    question: "How does JSX render `true`, `false`, `null`, `undefined`, and `0`?",
    answer: "React ignores `true`, `false`, `null`, and `undefined` in JSX and renders nothing for them. However, `0` (and `NaN`) ARE rendered as visible text (`\"0\"`). This is why writing `{count && <Badge />}` displays `0` on screen when `count` is `0`.",
    code: `function Cart({ count }) {
  return (
    <div>
      {false} {/* renders nothing */}
      {null}  {/* renders nothing */}
      {count > 0 && <span>{count} items</span>} {/* safe */}
    </div>
  );
}`,
    language: "jsx",
    keyTakeaway: "Booleans, `null`, and `undefined` render nothing in JSX, whereas `0` renders visibly."
  },
  {
    id: "reactjs-basic-008",
    number: 8,
    topic: "JSX & Rendering",
    question: "Why must all tags be explicitly closed in JSX, including void HTML tags?",
    answer: "HTML allows unclosed void tags like `<br>`, `<hr>`, `<img>`, and `<input>`, but JSX follows stricter XML-like syntax rules because every tag compiles into a function call. Leaving a tag unclosed causes a syntax error at compile time, so void elements must be self-closed (`<input />`, `<img />`).",
    language: "jsx",
    keyTakeaway: "Every tag in JSX must be closed, either with a closing tag or self-closing `/>`."
  },
  {
    id: "reactjs-basic-009",
    number: 9,
    topic: "JSX & Rendering",
    question: "How do you write comments inside JSX?",
    answer: "HTML comments (`<!-- -->`) are invalid in JSX. Instead, wrap standard JavaScript block comments inside curly braces: `{/* comment */}`.",
    code: `function Header() {
  return (
    <header>
      {/* Main navigation bar */}
      <nav>Home</nav>
    </header>
  );
}`,
    language: "jsx",
    keyTakeaway: "Use `{/* ... */}` inside JSX markup for comments."
  },
  {
    id: "reactjs-basic-010",
    number: 10,
    topic: "JSX & Rendering",
    question: "What is a React Element, and how is it different from a React Component?",
    answer: "A React Element is a plain, immutable JavaScript object describing what should appear on screen (containing `type`, `props`, `key`, etc.). A React Component is a function (or class) that accepts props and returns React Elements.",
    code: `// Component (function)
function Button({ label }) {
  return <button>{label}</button>;
}

// Element (plain object produced by JSX)
const element = <Button label="Save" />;`,
    language: "jsx",
    keyTakeaway: "Components are functions/classes that return Elements; Elements are lightweight UI descriptions."
  },
  {
    id: "reactjs-basic-011",
    number: 11,
    topic: "JSX & Rendering",
    question: "How do you mount a React 18+ application into the DOM?",
    answer: "React 18 replaced `ReactDOM.render()` with `createRoot(container)` from `react-dom/client`, followed by `root.render(<App />)`. `createRoot` enables concurrent React features such as automatic batching, transitions, and streaming Suspense.",
    code: `import { createRoot } from "react-dom/client";
import App from "./App";

const root = createRoot(document.getElementById("root"));
root.render(<App />);`,
    language: "jsx",
    keyTakeaway: "Use `createRoot(domNode).render(<App />)` from `react-dom/client` in React 18+."
  },
  {
    id: "reactjs-basic-012",
    number: 12,
    topic: "JSX & Rendering",
    question: "What does `<React.StrictMode>` do, and does it affect production builds?",
    answer: "`StrictMode` is a development-only wrapper that highlights potential bugs without rendering any visible UI. In development, it intentionally double-invokes component render functions, state initializers/updaters, and `useEffect` setup+cleanup cycles to surface impure renders and missing cleanups, and warns about deprecated APIs. It has zero runtime overhead in production.",
    code: `import { StrictMode } from "react";

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);`,
    language: "jsx",
    keyTakeaway: "`StrictMode` double-runs renders and effects only in development to catch impure code and missing cleanups."
  },
  {
    id: "reactjs-basic-013",
    number: 13,
    topic: "JSX & Rendering",
    question: "What is the `children` prop in React?",
    answer: "`children` is a special prop automatically populated with whatever JSX, text, components, or expressions you nest between a component's opening and closing tags. It enables flexible composition patterns like layout wrappers, modals, and cards.",
    code: `function Card({ title, children }) {
  return (
    <section className="card">
      <h3>{title}</h3>
      <div className="card-body">{children}</div>
    </section>
  );
}

// Usage: <Card title="Profile"><p>Bio text</p></Card>`,
    language: "jsx",
    keyTakeaway: "Nesting JSX inside `<Comp>...</Comp>` passes that content as `props.children`."
  },
  {
    id: "reactjs-basic-014",
    number: 14,
    topic: "JSX & Rendering",
    question: "Why must React component names start with an uppercase letter?",
    answer: "JSX treats tags starting with a lowercase letter (like `<div>` or `<card>`) as built-in HTML/SVG element strings (`\"div\"`), whereas tags starting with an uppercase letter (like `<Card />`) are compiled as references to JavaScript component variables (`Card`).",
    code: `function button() { return <button>Click</button>; }
// <button /> renders an HTML <button>, NOT your function!
// Rename to function CustomButton() and render <CustomButton />.`,
    language: "jsx",
    keyTakeaway: "Lowercase tags compile to DOM tag strings; PascalCase tags compile to component references."
  },
  {
    id: "reactjs-basic-015",
    number: 15,
    topic: "JSX & Rendering",
    question: "What happens if a React component returns `null` or `undefined`?",
    answer: "Returning `null` tells React to render nothing into the DOM while keeping the component mounted in the React tree (its hooks and state still persist). Since React 18, returning `undefined` is also allowed and renders nothing instead of throwing an error as React 17 did.",
    language: "jsx",
    keyTakeaway: "Returning `null` (or `undefined` in React 18+) renders no DOM output for that component."
  },
  {
    id: "reactjs-basic-016",
    number: 16,
    topic: "JSX & Rendering",
    question: "What are the pros and cons of spreading props with `{...props}` in JSX?",
    answer: "Spreading `{...props}` is convenient for thin wrapper components (like a custom `<Button>` forwarding `disabled`, `aria-*`, or `onClick` to `<button>`). However, blindly spreading unknown props onto DOM elements can leak non-HTML props (causing React DOM warnings), overwrite explicit props if ordered carelessly, and obscure which props a component actually accepts.",
    code: `function IconButton({ icon, children, ...rest }) {
  return (
    <button type="button" {...rest}>
      {icon} {children}
    </button>
  );
}`,
    language: "jsx",
    keyTakeaway: "Destructure known custom props first and spread `...rest` intentionally onto base elements."
  },
  {
    id: "reactjs-basic-017",
    number: 17,
    topic: "JSX & Rendering",
    question: "What does it mean that React uses a declarative UI model instead of an imperative one?",
    answer: "In an imperative approach (like vanilla DOM or jQuery), you manually instruct the browser step by step how to mutate nodes (`el.classList.add`, `appendChild`). In React's declarative model, you describe what the UI should look like for a given state, and React figures out the minimal DOM updates needed when state changes.",
    language: "javascript",
    keyTakeaway: "Describe *what* the UI should look like for each state; React handles *how* to update the DOM."
  },
  {
    id: "reactjs-basic-018",
    number: 18,
    topic: "JSX & Rendering",
    question: "How does React's modern JSX transform (React 17+) differ from the classic transform?",
    answer: "With the classic transform, every file containing JSX had to `import React from 'react'` because JSX compiled to `React.createElement(...)`. The modern automatic JSX runtime imports `_jsx` from `react/jsx-runtime` automatically at compile time, so you no longer need to import `React` just to write JSX.",
    language: "jsx",
    keyTakeaway: "The automatic JSX runtime eliminates the need to `import React` in files that only use JSX."
  },
  {
    id: "reactjs-basic-019",
    number: 19,
    topic: "Virtual DOM & Components",
    question: "What is the Virtual DOM in React and why is it used?",
    answer: "The Virtual DOM is an in-memory tree representation of lightweight JavaScript objects (React Elements / Fibers) that mirrors the UI. Directly reading and mutating real DOM nodes is slow and triggers browser layout/paint work; React diffs the new Virtual DOM tree against the previous one (reconciliation) and batches only the necessary updates to the real DOM.",
    language: "javascript",
    keyTakeaway: "The Virtual DOM lets React compute minimal DOM changes in memory before touching the real DOM."
  },
  {
    id: "reactjs-basic-020",
    number: 20,
    topic: "Virtual DOM & Components",
    question: "How does the Virtual DOM differ from the Real DOM and the Shadow DOM?",
    answer: "The Real DOM is the browser's live HTML node tree. The Virtual DOM is React's in-memory JavaScript abstraction used for diffing and declarative updates. The Shadow DOM is a native Web Components browser API that encapsulates a component's DOM and CSS scope from the rest of the document.",
    language: "javascript",
    keyTakeaway: "Virtual DOM is a React diffing abstraction; Shadow DOM is a browser encapsulation standard."
  },
  {
    id: "reactjs-basic-021",
    number: 21,
    topic: "Virtual DOM & Components",
    question: "How do functional components compare to class components in modern React?",
    answer: "Functional components are plain JavaScript functions that use Hooks (`useState`, `useEffect`) for state and side effects. They are shorter, avoid `this` binding pitfalls, make stateful logic reusable via custom hooks, and work seamlessly with modern React features. Class components are legacy except for Error Boundaries.",
    code: `function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}`,
    language: "jsx",
    keyTakeaway: "Use functional components with Hooks for all new code; classes remain only for legacy code and Error Boundaries."
  },
  {
    id: "reactjs-basic-022",
    number: 22,
    topic: "Virtual DOM & Components",
    question: "What does it mean for a React component to be 'pure' during rendering?",
    answer: "A pure component always returns the same JSX for the same props, state, and context, and never causes side effects during render—meaning it does not mutate preexisting objects/arrays, modify global variables, update the DOM directly, or fire network requests in the component body.",
    code: `// Impure: mutates external array during render
let items = [];
function BadList({ name }) {
  items.push(name); // Runs twice in StrictMode!
  return <li>{name}</li>;
}`,
    language: "jsx",
    keyTakeaway: "Keep rendering pure: no mutations or side effects in the component body; put side effects in handlers or `useEffect`."
  },
  {
    id: "reactjs-basic-023",
    number: 23,
    topic: "Virtual DOM & Components",
    question: "Why does React recommend composition over inheritance?",
    answer: "Instead of creating class inheritance hierarchies (`class SpecialDialog extends Dialog`), React components reuse layout and behavior by passing JSX via `children`, named props (`header`, `footer`), or custom hooks. Composition is simpler, avoids fragile base-class coupling, and fits functional components naturally.",
    code: `function Dialog({ title, children }) {
  return (
    <div className="dialog">
      <h2>{title}</h2>
      {children}
    </div>
  );
}`,
    language: "jsx",
    keyTakeaway: "Share UI structure with `children`/prop slots and share logic with custom hooks instead of inheritance."
  },
  {
    id: "reactjs-basic-024",
    number: 24,
    topic: "Virtual DOM & Components",
    question: "What is unidirectional (one-way) data flow in React?",
    answer: "In React, data flows downward from parent components to child components via props. A child cannot directly mutate its parent's state; instead, the parent passes down callback functions as props so the child can notify the parent to update state, making state changes predictable and easier to debug.",
    language: "jsx",
    keyTakeaway: "Data flows down via props; events/notifications flow up via callbacks."
  },
  {
    id: "reactjs-basic-025",
    number: 25,
    topic: "Virtual DOM & Components",
    question: "What are the main triggers that cause a React component to re-render?",
    answer: "A component re-renders when: (1) its own state setter (`useState` / `useReducer`) schedules an update with a new value, (2) its parent component re-renders (unless wrapped in `React.memo` with unchanged props), or (3) a `Context` value it consumes via `useContext` changes.",
    language: "javascript",
    keyTakeaway: "Own state changes, parent re-renders, and consumed context changes trigger re-renders."
  },
  {
    id: "reactjs-basic-026",
    number: 26,
    topic: "Virtual DOM & Components",
    question: "Does a child component re-render when its parent re-renders even if the child's props did not change?",
    answer: "Yes, by default. When a parent re-renders, React recursively re-renders all of its child components regardless of whether their props changed. Note that re-rendering means calling the component function to diff Virtual DOM—React still only updates the real DOM if the output actually changed.",
    language: "javascript",
    keyTakeaway: "Parent re-renders re-run child functions by default unless optimized with `React.memo` or `children` composition."
  },
  {
    id: "reactjs-basic-027",
    number: 27,
    topic: "Virtual DOM & Components",
    question: "What is the difference between named exports and default exports for React components?",
    answer: "A module can have only one `export default` (imported with any local name, e.g. `import MyBtn from './Button'`) and any number of named exports (`export function Button() {}`, imported with exact braces `import { Button } from './Button'`). Named exports improve IDE refactoring, autocomplete, and consistency across a codebase.",
    code: `// Named export
export function Badge({ text }) {
  return <span>{text}</span>;
}

// Import
import { Badge } from "./Badge";`,
    language: "jsx",
    keyTakeaway: "Named exports enforce consistent naming and better tooling support; default exports allow one main export per file."
  },
  {
    id: "reactjs-basic-028",
    number: 28,
    topic: "Virtual DOM & Components",
    question: "What is the difference between 'mounting', 'updating', and 'unmounting' in a component's lifecycle?",
    answer: "Mounting is when a component is created and inserted into the DOM for the first time. Updating occurs when a component re-renders due to state, props, or context changes. Unmounting happens when the component is removed from the DOM (e.g., hidden via conditional rendering), triggering cleanup functions and discarding its state.",
    language: "javascript",
    keyTakeaway: "Mount = first DOM insertion; Update = subsequent re-renders; Unmount = removal and state destruction."
  },
  {
    id: "reactjs-basic-029",
    number: 29,
    topic: "Virtual DOM & Components",
    question: "Why should you avoid defining one React component inside the body of another component?",
    answer: "If component `Child` is declared inside `Parent`, every time `Parent` re-renders, a brand-new `Child` function reference is created. React sees a different component type during reconciliation, so it unmounts the previous `Child` DOM and destroys all its internal state on every render.",
    code: `// BAD: Child loses state on every Parent re-render
function Parent() {
  const [n, setN] = useState(0);
  function Child() {
    const [text, setText] = useState("");
    return <input value={text} onChange={e => setText(e.target.value)} />;
  }
  return <><button onClick={() => setN(n + 1)}>{n}</button><Child /></>;
}`,
    language: "jsx",
    keyTakeaway: "Always declare components at module top level so React preserves their identity and state across renders."
  },
  {
    id: "reactjs-basic-030",
    number: 30,
    topic: "Virtual DOM & Components",
    question: "How do React DevTools help during basic React debugging?",
    answer: "The React DevTools browser extension adds two tabs: **Components** (inspect the component tree, view/edit live props, state, hooks, and highlight re-renders on screen) and **Profiler** (record renders to see which components rendered, how long they took, and why they rendered).",
    language: "javascript",
    keyTakeaway: "Use React DevTools' Components tab to inspect live props/hooks/state and highlight updates."
  },
  {
    id: "reactjs-basic-031",
    number: 31,
    topic: "Props & State",
    question: "What is the difference between `props` and `state` in React?",
    answer: "`props` (properties) are external inputs passed from a parent component and are read-only inside the receiving component. `state` is internal data owned and managed by the component itself via `useState` or `useReducer`, which triggers a re-render when updated.",
    language: "javascript",
    keyTakeaway: "Props are read-only inputs from parents; state is mutable internal memory managed by the component."
  },
  {
    id: "reactjs-basic-032",
    number: 32,
    topic: "Props & State",
    question: "Why must a component never mutate its `props` directly?",
    answer: "React expects components to behave like pure functions with respect to their props. Mutating `props` directly breaks unidirectional data flow, does not trigger a re-render, causes hard-to-trace bugs in sibling/parent components sharing the same object reference, and can violate React Compiler assumptions.",
    language: "javascript",
    keyTakeaway: "Treat props as immutable; request changes via callback props or derive local state if intentionally copying."
  },
  {
    id: "reactjs-basic-033",
    number: 33,
    topic: "Props & State",
    question: "How should you define default prop values in modern function components?",
    answer: "Use ES6 default parameter values right in the component's destructured parameter list. Note that `Component.defaultProps` on function components is deprecated and removed in React 19.",
    code: `function Alert({ variant = "info", dismissible = true, children }) {
  return (
    <div className={\`alert-\${variant}\`}>
      {children}
      {dismissible && <button>Close</button>}
    </div>
  );
}`,
    language: "jsx",
    keyTakeaway: "Use ES6 destructuring defaults (`{ size = 'md' }`) instead of `defaultProps` on function components."
  },
  {
    id: "reactjs-basic-034",
    number: 34,
    topic: "Props & State",
    question: "How does `useState` work, and what does it return?",
    answer: "`useState(initialValue)` declares a state variable preserved across re-renders. It returns a two-element array: `[currentState, setStateFunction]`, which you unpack via array destructuring. Calling the setter schedules a re-render with the new state.",
    code: `import { useState } from "react";

function LikeButton() {
  const [likes, setLikes] = useState(0);
  return <button onClick={() => setLikes(likes + 1)}>Likes: {likes}</button>;
}`,
    language: "jsx",
    keyTakeaway: "`useState` returns `[value, setValue]`; calling `setValue` triggers a re-render with the updated value."
  },
  {
    id: "reactjs-basic-035",
    number: 35,
    topic: "Props & State",
    question: "What is lazy state initialization in `useState`, and when should you use it?",
    answer: "If you pass a value directly (`useState(expensiveCompute())`), JavaScript calls `expensiveCompute()` on every render even though React ignores it after mount. Passing a function (`useState(() => expensiveCompute())`) tells React to invoke the initializer function only once during the initial mount.",
    code: `function Settings() {
  // Runs JSON.parse only on first render
  const [prefs, setPrefs] = useState(() => {
    const saved = localStorage.getItem("prefs");
    return saved ? JSON.parse(saved) : { dark: false };
  });
  return <div>{prefs.dark ? "Dark" : "Light"}</div>;
}`,
    language: "jsx",
    keyTakeaway: "Pass a function `useState(() => ...)` when the initial state requires expensive computation or `localStorage` reads."
  },
  {
    id: "reactjs-basic-036",
    number: 36,
    topic: "Props & State",
    question: "When should you use a functional updater `setCount(prev => prev + 1)` instead of `setCount(count + 1)`?",
    answer: "State inside a render is a fixed snapshot. Calling `setCount(count + 1)` three times in the same event handler reads the same `count` snapshot each time and only increments by 1. Using an updater function `prev => prev + 1` queues updates sequentially based on the latest pending state, incrementing by 3.",
    code: `function TripleCounter() {
  const [count, setCount] = useState(0);

  function addThree() {
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
  }

  return <button onClick={addThree}>Count: {count}</button>;
}`,
    language: "jsx",
    keyTakeaway: "Use `setState(prev => ...)` whenever the next state depends on the previous state, especially across multiple queued updates."
  },
  {
    id: "reactjs-basic-037",
    number: 37,
    topic: "Props & State",
    question: "Why does `console.log(count)` right after `setCount(count + 1)` log the old value?",
    answer: "Calling `setCount` does not mutate the `count` variable in the current render closure; it schedules a future re-render with the new value. All code remaining in the current event handler still sees the state snapshot from the render in which that handler was created.",
    code: `function handleClick() {
  setCount(count + 1); // Schedules next render
  console.log(count);  // Logs OLD value from current snapshot
}`,
    language: "javascript",
    keyTakeaway: "State updates are asynchronous/queued for the next render; the current render's variables stay constant."
  },
  {
    id: "reactjs-basic-038",
    number: 38,
    topic: "Props & State",
    question: "How do you properly update an object stored in `useState`?",
    answer: "Never mutate the existing state object directly (`user.name = 'Ada'; setUser(user)`), because React compares references with `Object.is` and will skip re-rendering. Instead, create a new object copy using the spread syntax `{ ...user, name: 'Ada' }` and pass that new object to the setter.",
    code: `const [user, setUser] = useState({ name: "Ada", role: "Dev" });

function promote() {
  setUser(prev => ({ ...prev, role: "Senior Dev" }));
}`,
    language: "javascript",
    keyTakeaway: "Replace state objects immutably using object spread `{ ...prev, key: newValue }`."
  },
  {
    id: "reactjs-basic-039",
    number: 39,
    topic: "Props & State",
    question: "How should you add, remove, and update items in an array stored in `useState`?",
    answer: "Avoid mutating methods like `.push()`, `.pop()`, `.splice()`, or `.sort()` directly on state arrays. Instead, create a new array: spread `[...items, newItem]` to add, `.filter()` to remove, `.map()` to update a specific item, and `[...items].sort(...)` (or `.toSorted()`) to sort.",
    code: `const [todos, setTodos] = useState([]);

const addTodo = (todo) => setTodos(prev => [...prev, todo]);
const removeTodo = (id) => setTodos(prev => prev.filter(t => t.id !== id));
const toggleTodo = (id) =>
  setTodos(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)));`,
    language: "javascript",
    keyTakeaway: "Update state arrays immutably with `[...arr]`, `.filter()`, and `.map()`—never `.push()` or `.splice()`."
  },
  {
    id: "reactjs-basic-040",
    number: 40,
    topic: "Props & State",
    question: "What happens if you call a `useState` setter with the exact same value as the current state?",
    answer: "React compares the new value with the current state using `Object.is`. If they are identical (for example, `setCount(5)` when `count` is already `5`, or passing the same mutated object reference), React bails out and skips re-rendering the component and its children.",
    language: "javascript",
    keyTakeaway: "React uses `Object.is` to bail out of re-renders when the new state is identical to the current state."
  },
  {
    id: "reactjs-basic-041",
    number: 41,
    topic: "Props & State",
    question: "Should you use multiple `useState` calls or one big object in `useState`?",
    answer: "Prefer splitting unrelated state (like `searchQuery` and `isModalOpen`) into separate `useState` calls for simpler updates and cleaner code. Group values into a single object (or `useReducer`) only when they always change together, such as form fields or `x`/`y` coordinates.",
    language: "javascript",
    keyTakeaway: "Use separate `useState` hooks for independent values; group values that always change together."
  },
  {
    id: "reactjs-basic-042",
    number: 42,
    topic: "Props & State",
    question: "What are the two fundamental Rules of Hooks?",
    answer: "1. **Only call Hooks at the top level**: Never call hooks inside loops, conditions, nested functions, or after early returns. 2. **Only call Hooks from React functions**: Call them inside React function components or custom hooks (starting with `use`), never in regular utility functions.",
    language: "javascript",
    keyTakeaway: "Call hooks only at the top level of React components or custom hooks so call order stays identical every render."
  },
  {
    id: "reactjs-basic-043",
    number: 43,
    topic: "Props & State",
    question: "Why cannot hooks be called conditionally inside an `if` block?",
    answer: "React does not identify hooks by variable name—it tracks them by the exact sequential order in which they are called during render (an internal linked list per component). If a conditional hook is skipped on one render, every subsequent hook shifts index and reads the wrong state or effect.",
    code: `// BAD: Breaks hook call order when isLoggedIn changes
function Profile({ isLoggedIn }) {
  if (isLoggedIn) {
    const [bio, setBio] = useState("");
  }
  const [theme, setTheme] = useState("light");
}`,
    language: "jsx",
    keyTakeaway: "React relies on consistent hook call order on every render; put conditions *inside* hooks, not around them."
  },
  {
    id: "reactjs-basic-044",
    number: 44,
    topic: "Props & State",
    question: "What is derived state, and why should you compute it during render instead of storing it in `useState`?",
    answer: "Derived state is any value that can be calculated directly from existing props or state (such as `fullName` from `firstName` + `lastName`, or `cartTotal` from `items`). Storing derived values in a separate `useState` creates duplication and risks out-of-sync bugs; compute them directly during render instead.",
    code: `function CartSummary({ items }) {
  // Derived directly during render—always in sync
  const total = items.reduce((sum, item) => sum + item.price, 0);
  return <p>Total: \${total}</p>;
}`,
    language: "jsx",
    keyTakeaway: "Compute values derivable from props or state during render rather than mirroring them in `useState`."
  },
  {
    id: "reactjs-basic-045",
    number: 45,
    topic: "Props & State",
    question: "What happens if you initialize `useState(props.initialName)` and `props.initialName` changes later?",
    answer: "The argument passed to `useState(initialValue)` is only used on the very first render (mount) and ignored on subsequent renders. If `props.initialName` updates later, the state variable will NOT automatically update unless you reset the component with a `key` prop or derive the value instead.",
    code: `// Parent forces a fresh state reset whenever userId changes:
<EditProfile key={user.id} initialName={user.name} />`,
    language: "jsx",
    keyTakeaway: "`useState` ignores initialValue changes after mount; change the component's `key` to reset state cleanly."
  },
  {
    id: "reactjs-basic-046",
    number: 46,
    topic: "Props & State",
    question: "How does a child component send data or events back up to its parent?",
    answer: "Because props flow only downward, the parent defines a state-updating callback function and passes it to the child as a prop (e.g., `onSelect`). The child invokes that callback with the relevant arguments when an event occurs.",
    code: `function SearchBar({ onSearch }) {
  return <input onChange={(e) => onSearch(e.target.value)} />;
}

function Page() {
  const [query, setQuery] = useState("");
  return <SearchBar onSearch={setQuery} />;
}`,
    language: "jsx",
    keyTakeaway: "Pass callback functions from parent to child via props to communicate events upward."
  },
  {
    id: "reactjs-basic-047",
    number: 47,
    topic: "Props & State",
    question: "How do you update deeply nested properties in React state cleanly?",
    answer: "When using plain `useState`, every object level along the path to the changed property must be shallow-copied with spread syntax so React detects a new reference without mutating old state. Alternatively, flatten your state shape or use `useImmer` for deep updates.",
    code: `setUser(prev => ({
  ...prev,
  address: {
    ...prev.address,
    city: "Seattle"
  }
}));`,
    language: "javascript",
    keyTakeaway: "Deep immutable updates require copying each nested level, or flattening state structure."
  },
  {
    id: "reactjs-basic-048",
    number: 48,
    topic: "Props & State",
    question: "What does 'state is isolated and local' mean when rendering the same component twice?",
    answer: "Each rendered instance of a component in the tree has its own independent state. Rendering `<Counter />` twice side by side creates two separate state slots; clicking one counter does not affect the other unless you lift state up to their common parent.",
    language: "jsx",
    keyTakeaway: "Every component instance in the tree maintains its own isolated state."
  },
  {
    id: "reactjs-basic-049",
    number: 49,
    topic: "Conditional Rendering & Lists",
    question: "What are the three common ways to conditionally render JSX in React?",
    answer: "1. Early `return` with `if/else` before the main JSX. 2. Inline ternary operator `condition ? <A /> : <B />` (or `: null`). 3. Logical AND `condition && <A />` when rendering something only on truthy conditions.",
    code: `function Status({ isOnline, hasAlert }) {
  if (!isOnline) return <p>Offline</p>;
  return (
    <div>
      {isOnline ? <span>Online</span> : <span>Away</span>}
      {hasAlert && <AlertBanner />}
    </div>
  );
}`,
    language: "jsx",
    keyTakeaway: "Use `if` for early returns, `? :` for two branches, and `&&` for show-or-nothing conditions."
  },
  {
    id: "reactjs-basic-050",
    number: 50,
    topic: "Conditional Rendering & Lists",
    question: "Why is `{items.length && <List />}` a classic React bug, and how do you fix it?",
    answer: "In JavaScript, `0 && <List />` short-circuits and evaluates to `0` (not `false`). Because React renders numbers like `0` as text, the user sees a stray `0` on screen when `items` is empty. Fix it by ensuring the left side is strictly boolean: `items.length > 0 && <List />` or `Boolean(items.length) && <List />`.",
    code: `// Bug: renders "0" when notifications is []
{notifications.length && <Badge count={notifications.length} />}

// Fix: left side evaluates to boolean false
{notifications.length > 0 && <Badge count={notifications.length} />}`,
    language: "jsx",
    keyTakeaway: "Never put a number on the left side of `&&` in JSX; use `count > 0 && ...` or a ternary."
  },
  {
    id: "reactjs-basic-051",
    number: 51,
    topic: "Conditional Rendering & Lists",
    question: "How do you render a list of items from an array in React?",
    answer: "Use `Array.prototype.map()` inside JSX `{}` to transform each data item into a React element with a unique `key` prop.",
    code: `function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>{todo.title}</li>
      ))}
    </ul>
  );
}`,
    language: "jsx",
    keyTakeaway: "Use `.map()` to turn data arrays into arrays of keyed React elements."
  },
  {
    id: "reactjs-basic-052",
    number: 52,
    topic: "Conditional Rendering & Lists",
    question: "What is the `key` prop in React lists and why is it important?",
    answer: "`key` is a special string/number identifier that tells React which item in a list corresponds to which element across re-renders. Without stable keys, React falls back to matching by position index, which can mix up component state, input values, or DOM animations when items are added, removed, or reordered.",
    language: "jsx",
    keyTakeaway: "Keys give list items stable identity across renders so React reconciles additions, deletions, and reorders accurately."
  },
  {
    id: "reactjs-basic-053",
    number: 53,
    topic: "Conditional Rendering & Lists",
    question: "Why is using the array `index` as a `key` often problematic?",
    answer: "If items can be inserted at the start, deleted from the middle, or reordered, the indices shift. React matches the old DOM/state at index `0` to the new item at index `0`, causing wrong checkboxes, uncontrolled input text, or animation glitches. `index` is only safe for static lists that never reorder, insert, or delete.",
    language: "jsx",
    keyTakeaway: "Avoid array `index` as `key` whenever list items can be reordered, inserted, or deleted."
  },
  {
    id: "reactjs-basic-054",
    number: 54,
    topic: "Conditional Rendering & Lists",
    question: "Why should you never generate `key={Math.random()}` during render?",
    answer: "Generating a random key on every render gives each item a brand-new key on every update. React treats every item as completely new, unmounting and remounting every DOM node and wiping out all child component state and input focus on every render.",
    language: "jsx",
    keyTakeaway: "Keys must be stable across renders; never generate them dynamically with `Math.random()` during render."
  },
  {
    id: "reactjs-basic-055",
    number: 55,
    topic: "Conditional Rendering & Lists",
    question: "Do `key` values need to be globally unique across the entire application?",
    answer: "No. Keys only need to be unique among sibling elements inside the same array/list. Two separate lists in the same component can safely reuse the same keys.",
    language: "javascript",
    keyTakeaway: "Keys only need uniqueness among siblings in the same list, not globally."
  },
  {
    id: "reactjs-basic-056",
    number: 56,
    topic: "Conditional Rendering & Lists",
    question: "Can a child component read `props.key`?",
    answer: "No. React consumes `key` internally for reconciliation and does not pass it down in `props` (accessing `props.key` returns `undefined`). If the child component needs the ID, pass it explicitly as another prop like `id={item.id}`.",
    code: `// Child receives id, NOT key
{users.map(user => (
  <UserCard key={user.id} id={user.id} name={user.name} />
))}`,
    language: "jsx",
    keyTakeaway: "`key` is reserved for React and stripped from `props`; pass `id={...}` separately if the child needs it."
  },
  {
    id: "reactjs-basic-057",
    number: 57,
    topic: "Conditional Rendering & Lists",
    question: "How do you attach a `key` when each list item must return multiple sibling elements without a wrapper `<div>`?",
    answer: "The shorthand `<>...</>` syntax does not accept props. Instead, use the explicit `<Fragment key={item.id}>...</Fragment>` imported from `react`.",
    code: `import { Fragment } from "react";

function Glossary({ terms }) {
  return (
    <dl>
      {terms.map(term => (
        <Fragment key={term.id}>
          <dt>{term.word}</dt>
          <dd>{term.definition}</dd>
        </Fragment>
      ))}
    </dl>
  );
}`,
    language: "jsx",
    keyTakeaway: "Use `<Fragment key={...}>` instead of `<>...</>` whenever a Fragment needs a `key`."
  },
  {
    id: "reactjs-basic-058",
    number: 58,
    topic: "Conditional Rendering & Lists",
    question: "How do you filter and sort a list in React without mutating state?",
    answer: "Chain `.filter()` (which returns a new array) before `.map()`, and if sorting, copy the array first with `[...items].sort(...)` or use `.toSorted(...)` because `.sort()` mutates the array in place.",
    code: `function ActiveUsers({ users }) {
  const sortedActive = users
    .filter(u => u.active)
    .toSorted((a, b) => a.name.localeCompare(b.name));

  return (
    <ul>
      {sortedActive.map(u => <li key={u.id}>{u.name}</li>)}
    </ul>
  );
}`,
    language: "jsx",
    keyTakeaway: "Always copy before `.sort()` (or use `.toSorted()`) so you never mutate state/prop arrays during render."
  },
  {
    id: "reactjs-basic-059",
    number: 59,
    topic: "Conditional Rendering & Lists",
    question: "How do you dynamically render a component type stored in a variable or lookup map?",
    answer: "Assign the component reference to a PascalCase variable (e.g., `const Component = map[type]`) and render it as `<Component />`. Lowercase variable names like `<component />` will be treated as unknown HTML tags.",
    code: `const ICONS = { info: InfoIcon, warn: WarnIcon };

function Banner({ type, text }) {
  const Icon = ICONS[type] || InfoIcon;
  return <div><Icon /> {text}</div>;
}`,
    language: "jsx",
    keyTakeaway: "Store dynamic component types in a PascalCase variable before rendering them in JSX."
  },
  {
    id: "reactjs-basic-060",
    number: 60,
    topic: "Conditional Rendering & Lists",
    question: "How do you toggle CSS classes conditionally in JSX?",
    answer: "Compute the `className` string using a ternary expression, template literal, or array `.filter(Boolean).join(' ')` (or a utility like `clsx`). Make sure never to leave literal `\"undefined\"` or `\"false\"` strings in `className`.",
    code: `function Tab({ active, disabled, label }) {
  const classes = ["tab", active && "tab-active", disabled && "tab-disabled"]
    .filter(Boolean)
    .join(" ");
  return <button className={classes}>{label}</button>;
}`,
    language: "jsx",
    keyTakeaway: "Join truthy class names cleanly using `.filter(Boolean).join(' ')` or `clsx`."
  },
  {
    id: "reactjs-basic-061",
    number: 61,
    topic: "Conditional Rendering & Lists",
    question: "How can changing a `key` prop on a single non-list component be useful?",
    answer: "When a component's `key` changes, React treats it as a completely different instance—unmounting the old one and mounting a fresh one. This is the cleanest way to reset all internal state (like switching between two different user edit forms or restarting a timer) without writing manual reset `useEffect` logic.",
    code: `<ChatWindow key={activeRoomId} roomId={activeRoomId} />`,
    language: "jsx",
    keyTakeaway: "Changing `key` forces a full remount and state reset without `useEffect` cleanup hacks."
  },
  {
    id: "reactjs-basic-062",
    number: 62,
    topic: "Conditional Rendering & Lists",
    question: "How does React preserve vs reset state when conditionally rendering two instances of the same component?",
    answer: "If `<Counter />` stays in the exact same position in the JSX tree across a condition (`isRed ? <Counter color='red' /> : <Counter color='blue' />`), React preserves its state and only updates `color`. To reset state between branches, give them different `key` props or place them in distinct positions.",
    code: `{isPlayerA
  ? <Scoreboard key="player-a" name="Alice" />
  : <Scoreboard key="player-b" name="Bob" />}`,
    language: "jsx",
    keyTakeaway: "Same component type at the same tree position preserves state unless differentiated by `key`."
  },
  {
    id: "reactjs-basic-063",
    number: 63,
    topic: "Conditional Rendering & Lists",
    question: "How should you handle empty states when rendering a filtered list?",
    answer: "Check `items.length === 0` before mapping and render a meaningful fallback message or CTA, keeping the UI informative instead of rendering an empty `<ul></ul>`.",
    code: `function SearchResults({ results }) {
  if (results.length === 0) {
    return <p className="empty">No matching results found.</p>;
  }
  return <ul>{results.map(r => <li key={r.id}>{r.name}</li>)}</ul>;
}`,
    language: "jsx",
    keyTakeaway: "Guard empty arrays with an explicit fallback UI before calling `.map()`."
  },
  {
    id: "reactjs-basic-064",
    number: 64,
    topic: "Conditional Rendering & Lists",
    question: "How do keys work when rendering nested lists?",
    answer: "Each `.map()` level defines its own array of siblings, so the outer list needs keys unique among outer siblings, and each inner `.map()` needs keys unique among that inner list's siblings.",
    code: `{categories.map(cat => (
  <section key={cat.id}>
    <h3>{cat.name}</h3>
    <ul>
      {cat.items.map(item => (
        <li key={item.id}>{item.label}</li>
      ))}
    </ul>
  </section>
))}`,
    language: "jsx",
    keyTakeaway: "Every `.map()` call produces its own sibling array and requires its own `key` on the returned root element."
  },
  {
    id: "reactjs-basic-065",
    number: 65,
    topic: "Event Handling",
    question: "What is a `SyntheticEvent` in React?",
    answer: "A `SyntheticEvent` is React's cross-browser wrapper around the browser's native DOM event. It provides a consistent API across browsers (`e.preventDefault()`, `e.stopPropagation()`, `e.target`) and exposes the underlying browser event via `e.nativeEvent`.",
    language: "javascript",
    keyTakeaway: "React passes a cross-browser `SyntheticEvent` wrapper to event handlers; `e.nativeEvent` accesses the raw DOM event."
  },
  {
    id: "reactjs-basic-066",
    number: 66,
    topic: "Event Handling",
    question: "What is the bug in `<button onClick={handleSave()}>Save</button>`?",
    answer: "Adding parentheses `()` invokes `handleSave` immediately during render instead of passing the function reference to `onClick`. If `handleSave` calls `setState`, this triggers an infinite re-render loop. Pass the function itself (`onClick={handleSave}`) or wrap it in an arrow function (`onClick={() => handleSave(id)}`).",
    code: `// Wrong: executes immediately on render
// <button onClick={handleDelete(item.id)}>Delete</button>

// Right: passes a callback function
<button onClick={() => handleDelete(item.id)}>Delete</button>`,
    language: "jsx",
    keyTakeaway: "Pass a function reference to event props—never invoke the handler directly during render."
  },
  {
    id: "reactjs-basic-067",
    number: 67,
    topic: "Event Handling",
    question: "How do you prevent default browser behavior (like form submission page reload) in React?",
    answer: "Call `e.preventDefault()` explicitly inside the event handler. Unlike inline HTML (`onsubmit=\"return false\"`), returning `false` from a React event handler does NOT prevent default browser behavior.",
    code: `function LoginForm() {
  function handleSubmit(e) {
    e.preventDefault();
    // Handle login via fetch
  }
  return <form onSubmit={handleSubmit}><button type="submit">Log in</button></form>;
}`,
    language: "jsx",
    keyTakeaway: "Always call `e.preventDefault()`; returning `false` has no effect in React event handlers."
  },
  {
    id: "reactjs-basic-068",
    number: 68,
    topic: "Event Handling",
    question: "What does `e.stopPropagation()` do in a React event handler?",
    answer: "Most React events bubble upward through parent JSX elements (except `onScroll` and `onFocus`/`onBlur` nuances). Calling `e.stopPropagation()` stops the event from triggering parent handlers—for example, preventing a card's `onClick` from firing when clicking a delete button inside the card.",
    code: `<div className="card" onClick={openDetails}>
  <button onClick={(e) => { e.stopPropagation(); deleteItem(); }}>
    Delete
  </button>
</div>`,
    language: "jsx",
    keyTakeaway: "Use `e.stopPropagation()` to keep nested interactive clicks from bubbling to ancestor handlers."
  },
  {
    id: "reactjs-basic-069",
    number: 69,
    topic: "Event Handling",
    question: "What is the difference between `e.target` and `e.currentTarget`?",
    answer: "`e.target` is the deepest DOM element where the event actually originated (e.g., an `<span>` icon inside a button). `e.currentTarget` is the element to which the React event handler is attached (e.g., the `<button>` itself).",
    code: `<button data-action="save" onClick={(e) => console.log(e.currentTarget.dataset.action)}>
  <span>Save</span>
</button>`,
    language: "jsx",
    keyTakeaway: "`e.target` is the clicked element; `e.currentTarget` is the element owning the handler."
  },
  {
    id: "reactjs-basic-070",
    number: 70,
    topic: "Event Handling",
    question: "Why was `e.persist()` needed in older React versions, and is it still needed in React 17+?",
    answer: "Before React 17, React reused `SyntheticEvent` objects via event pooling and nullified their properties after the handler finished, requiring `e.persist()` before async access. React 17 removed event pooling completely, so event properties remain valid inside `setTimeout` or `await` without calling `e.persist()`.",
    language: "javascript",
    keyTakeaway: "React 17+ removed event pooling, making `e.persist()` unnecessary."
  },
  {
    id: "reactjs-basic-071",
    number: 71,
    topic: "Event Handling",
    question: "How does React's `onChange` on `<input>` differ from the native DOM `onchange` event?",
    answer: "In standard HTML/DOM, `onchange` on a text input fires only after the input loses focus (`blur`). In React, `onChange` behaves like the native `oninput` event and fires immediately on every keystroke or value modification.",
    language: "jsx",
    keyTakeaway: "React's `onChange` fires on every keystroke, enabling live controlled inputs."
  },
  {
    id: "reactjs-basic-072",
    number: 72,
    topic: "Event Handling",
    question: "How do you handle keyboard shortcuts like pressing `Enter` or `Escape` in React?",
    answer: "Attach an `onKeyDown` handler and inspect `e.key` (avoid deprecated `e.keyCode`). For example, submit when `e.key === 'Enter'` or close a modal when `e.key === 'Escape'`.",
    code: `function TagInput({ onAdd }) {
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      onAdd(e.currentTarget.value);
    }
  }
  return <input onKeyDown={handleKeyDown} />;
}`,
    language: "jsx",
    keyTakeaway: "Use `onKeyDown` with `e.key` (e.g., `'Enter'`, `'Escape'`) for modern keyboard handling."
  },
  {
    id: "reactjs-basic-073",
    number: 73,
    topic: "Event Handling",
    question: "How do you attach a capture-phase event handler in React?",
    answer: "Append `Capture` to any event prop name, such as `onClickCapture` or `onKeyDownCapture`. Capture handlers execute top-down from outer ancestors to the target before bubbling handlers run.",
    code: `<div onClickCapture={() => console.log("1. Capture parent")}>
  <button onClick={() => console.log("2. Target button")}>Click</button>
</div>`,
    language: "jsx",
    keyTakeaway: "Add `Capture` to event names (`onClickCapture`) to intercept events top-down before bubbling."
  },
  {
    id: "reactjs-basic-074",
    number: 74,
    topic: "Event Handling",
    question: "How do `onMouseEnter`/`onMouseLeave` differ from `onMouseOver`/`onMouseOut` in React?",
    answer: "`onMouseEnter` and `onMouseLeave` do not bubble and only fire when entering/leaving the element that owns the handler. `onMouseOver` and `onMouseOut` bubble and fire repeatedly whenever the pointer crosses between child elements inside the container.",
    language: "jsx",
    keyTakeaway: "Prefer `onMouseEnter`/`onMouseLeave` for hover states to avoid noisy bubbling across child elements."
  },
  {
    id: "reactjs-basic-075",
    number: 75,
    topic: "Event Handling",
    question: "How do `onFocus` and `onBlur` behave in React compared to native DOM `focus`/`blur`?",
    answer: "In native DOM, `focus` and `blur` events do not bubble (you need `focusin`/`focusout`). In React, `onFocus` and `onBlur` are implemented using `focusin`/`focusout` under the hood, so they DO bubble up to parent containers.",
    language: "jsx",
    keyTakeaway: "React's `onFocus` and `onBlur` bubble up through parent components."
  },
  {
    id: "reactjs-basic-076",
    number: 76,
    topic: "Event Handling",
    question: "Where does React attach its event listeners in React 17 and newer?",
    answer: "Rather than attaching thousands of individual listeners to every DOM node, React uses event delegation. Starting in React 17+, React attaches delegated listeners to the root DOM container passed to `createRoot(rootNode)` instead of `document`, making multiple React versions and micro-frontends on one page safer.",
    language: "javascript",
    keyTakeaway: "React 17+ delegates events at the `createRoot` container rather than `document`."
  },
  {
    id: "reactjs-basic-077",
    number: 77,
    topic: "Event Handling",
    question: "How do you pass custom event handler props cleanly to a reusable child component?",
    answer: "Name event props with the `on` prefix (e.g., `onConfirm`, `onClose`) in the child's API, and name the implementation functions in the parent with the `handle` prefix (e.g., `handleConfirm`, `handleClose`). This is a standard React naming convention.",
    code: `function Modal({ onClose, children }) {
  return (
    <div className="modal">
      {children}
      <button onClick={onClose}>Close</button>
    </div>
  );
}`,
    language: "jsx",
    keyTakeaway: "Convention: use `onX` for event prop names and `handleX` for handler functions."
  },
  {
    id: "reactjs-basic-078",
    number: 78,
    topic: "Forms & Inputs",
    question: "What is the difference between a controlled component and an uncontrolled component?",
    answer: "In a controlled component, React state is the single source of truth: the form input receives `value={state}` and updates it via `onChange`. In an uncontrolled component, the DOM itself holds the input's value, initialized optionally with `defaultValue`, and read when needed via `useRef` or `FormData`.",
    code: `// Controlled
const [name, setName] = useState("");
<input value={name} onChange={(e) => setName(e.target.value)} />

// Uncontrolled
const inputRef = useRef(null);
<input defaultValue="Ada" ref={inputRef} />`,
    language: "jsx",
    keyTakeaway: "Controlled inputs are driven by React state (`value` + `onChange`); uncontrolled inputs live in the DOM (`defaultValue` + `ref`/`FormData`)."
  },
  {
    id: "reactjs-basic-079",
    number: 79,
    topic: "Forms & Inputs",
    question: "What happens if you render `<input value={text} />` without an `onChange` handler (or `readOnly`)?",
    answer: "React locks the input to the `value` prop so the user cannot type into it, and logs a warning in the console telling you to provide either an `onChange` handler or `readOnly` (or switch to `defaultValue` if you want an uncontrolled input).",
    language: "jsx",
    keyTakeaway: "Passing `value` without `onChange` or `readOnly` makes the input uneditable and triggers a React warning."
  },
  {
    id: "reactjs-basic-080",
    number: 80,
    topic: "Forms & Inputs",
    question: "How do you handle a controlled checkbox and radio button group in React?",
    answer: "For checkboxes and radio buttons, use the `checked` prop (boolean) instead of `value`, and read `e.target.checked` for checkboxes or `e.target.value` for radio groups.",
    code: `function Preferences() {
  const [agree, setAgree] = useState(false);
  const [plan, setPlan] = useState("free");
  return (
    <>
      <input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} />
      <input type="radio" name="plan" value="free" checked={plan === "free"} onChange={e => setPlan(e.target.value)} />
      <input type="radio" name="plan" value="pro" checked={plan === "pro"} onChange={e => setPlan(e.target.value)} />
    </>
  );
}`,
    language: "jsx",
    keyTakeaway: "Checkboxes and radios are controlled via `checked={bool}` rather than `value`."
  },
  {
    id: "reactjs-basic-081",
    number: 81,
    topic: "Forms & Inputs",
    question: "How do `<select>` and `<textarea>` work differently in React compared to plain HTML?",
    answer: "In plain HTML, `<textarea>` takes its initial text as children and `<select>` uses `selected` on an `<option>`. In React, both `<textarea>` and `<select>` accept a standard `value` (or `defaultValue`) prop and `onChange`, unifying all form controls.",
    code: `function CountryPicker() {
  const [country, setCountry] = useState("in");
  return (
    <select value={country} onChange={(e) => setCountry(e.target.value)}>
      <option value="in">India</option>
      <option value="us">United States</option>
    </select>
  );
}`,
    language: "jsx",
    keyTakeaway: "Control `<select>` and `<textarea>` with `value` and `onChange`, not `selected` or inner text."
  },
  {
    id: "reactjs-basic-082",
    number: 82,
    topic: "Forms & Inputs",
    question: "How can you manage multiple form inputs using a single `onChange` handler?",
    answer: "Give each input a `name` attribute matching the corresponding property in your state object, then use computed property syntax `[e.target.name]: value` inside one shared handler.",
    code: `function SignupForm() {
  const [form, setForm] = useState({ email: "", username: "" });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  return (
    <>
      <input name="email" value={form.email} onChange={handleChange} />
      <input name="username" value={form.username} onChange={handleChange} />
    </>
  );
}`,
    language: "jsx",
    keyTakeaway: "Match input `name` attributes to state keys and update with `[e.target.name]: e.target.value`."
  },
  {
    id: "reactjs-basic-083",
    number: 83,
    topic: "Forms & Inputs",
    question: "Why is `<input type=\"file\" />` always an uncontrolled component in React?",
    answer: "For browser security reasons, JavaScript cannot programmatically set the value of a file input—its value can only be set by the user picking a file. You read selected files via `e.target.files` in `onChange` or through a `ref`.",
    code: `<input type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />`,
    language: "jsx",
    keyTakeaway: "File inputs cannot accept a controlled `value` prop; read `e.target.files` or use a ref."
  },
  {
    id: "reactjs-basic-084",
    number: 84,
    topic: "Forms & Inputs",
    question: "What causes the warning 'A component is changing an uncontrolled input to be controlled'?",
    answer: "This happens when an input's `value` prop starts as `undefined` (or `null`) on initial render—making React treat it as uncontrolled—and later becomes a string (e.g., `\"\"` or API data). Always initialize controlled input state with a defined string like `\"\"` (or fallback `value={name ?? \"\"}`).",
    code: `// Wrong: useState() initializes name as undefined
// const [name, setName] = useState();

// Right: always initialize with a string
const [name, setName] = useState("");`,
    language: "jsx",
    keyTakeaway: "Always initialize controlled input values to `\"\"` (never `undefined`) so they stay controlled from mount."
  },
  {
    id: "reactjs-basic-085",
    number: 85,
    topic: "Forms & Inputs",
    question: "Why should you use `<form onSubmit={...}>` instead of only putting `onClick` on the submit button?",
    answer: "Handling `onSubmit` on `<form>` supports both clicking the submit button and pressing the `Enter` key inside text inputs automatically, improving keyboard accessibility and HTML semantics.",
    language: "jsx",
    keyTakeaway: "Handle form submission via `<form onSubmit>` so Enter-key submission works natively."
  },
  {
    id: "reactjs-basic-086",
    number: 86,
    topic: "Forms & Inputs",
    question: "What is the default `type` of a `<button>` inside a `<form>`, and why does it matter?",
    answer: "Inside a `<form>`, a `<button>` without an explicit `type` defaults to `type=\"submit\"`. Any non-submit button (like 'Cancel', 'Show password', or 'Add item') inside a form must explicitly specify `type=\"button\"` so clicking it doesn't accidentally submit the form.",
    code: `<form onSubmit={handleSubmit}>
  <button type="button" onClick={togglePassword}>Show</button>
  <button type="submit">Save</button>
</form>`,
    language: "jsx",
    keyTakeaway: "Always add `type=\"button\"` to non-submit buttons inside a `<form>`."
  },
  {
    id: "reactjs-basic-087",
    number: 87,
    topic: "Forms & Inputs",
    question: "How can you read an uncontrolled form's values on submit without creating `useState` for every field?",
    answer: "Give each input a `name` attribute and pass `e.currentTarget` to the browser's `new FormData(e.currentTarget)` inside `onSubmit`, then extract fields with `Object.fromEntries(formData)`.",
    code: `function ContactForm() {
  function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    console.log(data.email, data.message);
  }
  return (
    <form onSubmit={handleSubmit}>
      <input name="email" type="email" required />
      <textarea name="message" required />
      <button type="submit">Send</button>
    </form>
  );
}`,
    language: "jsx",
    keyTakeaway: "`new FormData(e.currentTarget)` reads all named fields on submit without per-keystroke state."
  },
  {
    id: "reactjs-basic-088",
    number: 88,
    topic: "Forms & Inputs",
    question: "When should you prefer controlled inputs over uncontrolled inputs?",
    answer: "Choose controlled inputs when you need instant validation while typing, conditional disabling of a submit button, input formatting/masking, or synchronized fields (like password + confirm password). Use uncontrolled inputs with `FormData` for simple forms that only validate on submit.",
    language: "javascript",
    keyTakeaway: "Use controlled inputs for live validation/formatting and uncontrolled `FormData` for submit-only forms."
  },
  {
    id: "reactjs-basic-089",
    number: 89,
    topic: "Forms & Inputs",
    question: "How do you reset controlled vs uncontrolled forms after submission?",
    answer: "For a controlled form, reset your React state back to its initial object (e.g., `setForm(INITIAL_STATE)`). For an uncontrolled form, call `e.currentTarget.reset()` inside `onSubmit`.",
    language: "javascript",
    keyTakeaway: "Reset controlled forms by resetting state; reset uncontrolled forms with `formEl.reset()`."
  },
  {
    id: "reactjs-basic-090",
    number: 90,
    topic: "Forms & Inputs",
    question: "How can you disable a form submit button while validation fails or submission is in flight?",
    answer: "Compute `isValid` from current controlled state (or track `isSubmitting` boolean state) and bind `disabled={!isValid || isSubmitting}` on the submit `<button>`.",
    code: `const canSubmit = email.includes("@") && !isSubmitting;
<button type="submit" disabled={!canSubmit}>
  {isSubmitting ? "Saving..." : "Submit"}
</button>`,
    language: "jsx",
    keyTakeaway: "Derive `canSubmit` from controlled values and `isSubmitting` state to prevent invalid or duplicate submits."
  },
  {
    id: "reactjs-basic-091",
    number: 91,
    topic: "useEffect Basics & Lifecycle",
    question: "What is a side effect in React, and what is `useEffect` used for?",
    answer: "A side effect is anything that interacts with the world outside React's pure render calculation—such as fetching data, subscribing to WebSockets/DOM events, setting timers, or updating `document.title`. `useEffect` lets you synchronize your component with those external systems after rendering.",
    language: "javascript",
    keyTakeaway: "`useEffect` synchronizes a component with external systems (network, timers, browser APIs) after render."
  },
  {
    id: "reactjs-basic-092",
    number: 92,
    topic: "useEffect Basics & Lifecycle",
    question: "When does `useEffect` run relative to component rendering and browser painting?",
    answer: "First, React renders the component and updates the DOM. Then the browser paints the updated screen so the user sees the UI immediately. After paint, React runs the `useEffect` callback asynchronously so effects don't block visual painting.",
    language: "javascript",
    keyTakeaway: "`useEffect` runs *after* React commits DOM changes and the browser paints the screen."
  },
  {
    id: "reactjs-basic-093",
    number: 93,
    topic: "useEffect Basics & Lifecycle",
    question: "What are the three dependency array forms of `useEffect` and how do they behave?",
    answer: "1. **Omitted** (`useEffect(fn)`): runs after every single render. 2. **Empty array** (`useEffect(fn, [])`): runs only once after initial mount (plus StrictMode dev check). 3. **With dependencies** (`useEffect(fn, [a, b])`): runs on mount and whenever any dependency changes according to `Object.is`.",
    code: `useEffect(() => { /* runs after every render */ });
useEffect(() => { /* runs once on mount */ }, []);
useEffect(() => { /* runs on mount & when userId changes */ }, [userId]);`,
    language: "javascript",
    keyTakeaway: "No array = every render; `[]` = mount only; `[deps]` = mount + whenever a dependency changes."
  },
  {
    id: "reactjs-basic-094",
    number: 94,
    topic: "useEffect Basics & Lifecycle",
    question: "How do class component lifecycle methods (`componentDidMount`, `componentDidUpdate`, `componentWillUnmount`) relate to `useEffect`?",
    answer: "`useEffect(fn, [])` approximates `componentDidMount`. `useEffect(fn, [dep])` covers both mount and `componentDidUpdate` for that dependency. Returning a cleanup function `return () => { ... }` from `useEffect` replaces `componentWillUnmount` (and also cleans up before re-running the effect).",
    language: "javascript",
    keyTakeaway: "`useEffect` combines mount, dependency-driven updates, and cleanup (unmount) into a single synchronization hook."
  },
  {
    id: "reactjs-basic-095",
    number: 95,
    topic: "useEffect Basics & Lifecycle",
    question: "When does the cleanup function returned from `useEffect` execute?",
    answer: "React runs the previous effect's cleanup function at two times: (1) right before re-running the effect after dependencies change, and (2) when the component unmounts from the tree. This prevents leaked timers, listeners, or stale subscriptions.",
    code: `useEffect(() => {
  const id = setInterval(() => setSeconds(s => s + 1), 1000);
  return () => clearInterval(id); // Runs before re-run & on unmount
}, []);`,
    language: "javascript",
    keyTakeaway: "`useEffect` cleanup runs before every re-execution of that effect and once on unmount."
  },
  {
    id: "reactjs-basic-096",
    number: 96,
    topic: "useEffect Basics & Lifecycle",
    question: "Why can't you pass an `async` function directly as the callback to `useEffect`?",
    answer: "An `async` function implicitly returns a `Promise`, whereas `useEffect` expects either `undefined` or a synchronous cleanup function. Instead, define an inner `async` function inside `useEffect` and call it immediately.",
    code: `useEffect(() => {
  const controller = new AbortController();
  async function loadUser() {
    const res = await fetch(\`/api/users/\${id}\`, { signal: controller.signal });
    setUser(await res.json());
  }
  loadUser().catch(err => {
    if (err.name !== "AbortError") setError(err);
  });
  return () => controller.abort();
}, [id]);`,
    language: "javascript",
    keyTakeaway: "Define and invoke an `async` function inside `useEffect` so the effect itself only returns a cleanup function."
  },
  {
    id: "reactjs-basic-097",
    number: 97,
    topic: "useEffect Basics & Lifecycle",
    question: "How do you prevent an old `fetch` response inside `useEffect` from overwriting newer state?",
    answer: "Use `AbortController` (passing `signal` to `fetch` and calling `controller.abort()` in cleanup) or a boolean `let ignore = false` flag set to `true` in cleanup so stale responses are discarded when `id` changes or the component unmounts.",
    code: `useEffect(() => {
  let ignore = false;
  fetch(\`/api/items?q=\${query}\`)
    .then(r => r.json())
    .then(data => {
      if (!ignore) setResults(data);
    });
  return () => { ignore = true; };
}, [query]);`,
    language: "javascript",
    keyTakeaway: "Always use `AbortController` or an `ignore` cleanup flag to cancel/discard stale async results."
  },
  {
    id: "reactjs-basic-098",
    number: 98,
    topic: "useEffect Basics & Lifecycle",
    question: "What causes an infinite re-render loop in `useEffect`?",
    answer: "Calling `setState` unconditionally inside a `useEffect` that either has no dependency array or lists that same state variable in its dependency array (e.g., `useEffect(() => { setCount(count + 1); }, [count])`), or listing an inline object/array created on every render as a dependency.",
    code: `// Infinite loop: updates count, which triggers effect again
useEffect(() => {
  setCount(count + 1);
}, [count]);`,
    language: "javascript",
    keyTakeaway: "Never unconditionally update a state variable inside an effect that depends on that same variable (or omits deps)."
  },
  {
    id: "reactjs-basic-099",
    number: 99,
    topic: "useEffect Basics & Lifecycle",
    question: "Why does `useEffect(..., [])` run twice in development when using `<StrictMode>`?",
    answer: "In React 18+ development mode, `StrictMode` intentionally mounts, runs setup, immediately runs cleanup, and mounts/runs setup again. This stress-tests whether your cleanup function properly undoes your setup (closing sockets, aborting fetches, removing listeners) before production.",
    language: "javascript",
    keyTakeaway: "Double effect execution in StrictMode dev exposes missing or broken cleanup functions."
  },
  {
    id: "reactjs-basic-100",
    number: 100,
    topic: "useEffect Basics & Lifecycle",
    question: "How do you safely add and remove a `window` event listener in a React component?",
    answer: "Attach the listener with `window.addEventListener` inside `useEffect` and remove the exact same function reference with `window.removeEventListener` in the returned cleanup function.",
    code: `useEffect(() => {
  function onResize() {
    setWidth(window.innerWidth);
  }
  window.addEventListener("resize", onResize);
  return () => window.removeEventListener("resize", onResize);
}, []);`,
    language: "javascript",
    keyTakeaway: "Always pair `addEventListener` inside `useEffect` with `removeEventListener` in the cleanup function."
  },
  {
    id: "reactjs-basic-101",
    number: 101,
    topic: "useEffect Basics & Lifecycle",
    question: "When should you NOT use `useEffect`?",
    answer: "Avoid `useEffect` for: (1) transforming data for rendering (compute derived values directly during render), (2) resetting state when a prop changes (use a `key` prop instead), and (3) handling user-triggered actions like form submissions or button clicks (put those directly inside event handlers).",
    language: "javascript",
    keyTakeaway: "Don't use `useEffect` for derived render data or direct user-event logic—keep those in render and event handlers."
  },
  {
    id: "reactjs-basic-102",
    number: 102,
    topic: "useEffect Basics & Lifecycle",
    question: "Should unrelated side effects go into one big `useEffect` or separate `useEffect` calls?",
    answer: "Split unrelated side effects into separate `useEffect` hooks. That way each effect declares only its own relevant dependencies, runs only when those specific dependencies change, and stays easier to read and maintain.",
    code: `useEffect(() => {
  document.title = \`Chat: \${roomId}\`;
}, [roomId]);

useEffect(() => {
  const conn = connectAnalytics(userId);
  return () => conn.close();
}, [userId]);`,
    language: "javascript",
    keyTakeaway: "Group effects by synchronization concern—one `useEffect` per independent external process."
  },
  {
    id: "reactjs-basic-103",
    number: 103,
    topic: "useEffect Basics & Lifecycle",
    question: "How does React decide whether a dependency in `useEffect` has changed?",
    answer: "React compares each element in the new dependency array against its corresponding element from the previous render using `Object.is`. For primitives (numbers, strings, booleans) it compares by value; for objects, arrays, and functions it compares by reference.",
    language: "javascript",
    keyTakeaway: "`useEffect` compares dependencies with `Object.is`, so object/function references created during render always look 'changed'."
  },
  {
    id: "reactjs-basic-104",
    number: 104,
    topic: "useEffect Basics & Lifecycle",
    question: "What happens if you omit a prop or state value used inside `useEffect` from its dependency array?",
    answer: "The effect closes over the old value from the render when it last ran, creating a **stale closure** bug where the effect continues reading outdated data even after the component re-renders with new values.",
    language: "javascript",
    keyTakeaway: "Include all reactive values read inside `useEffect` in its dependency array to prevent stale closures."
  },
  {
    id: "reactjs-basic-105",
    number: 105,
    topic: "useEffect Basics & Lifecycle",
    question: "How do you synchronize `document.title` with component state?",
    answer: "Update `document.title` inside a `useEffect` whose dependency array contains the title string or count, so the browser tab title stays in sync whenever that state updates.",
    code: `function Inbox({ unreadCount }) {
  useEffect(() => {
    document.title = unreadCount > 0 ? \`(\${unreadCount}) Inbox\` : "Inbox";
  }, [unreadCount]);

  return <h1>Inbox ({unreadCount})</h1>;
}`,
    language: "jsx",
    keyTakeaway: "Updating `document.title` is a DOM side effect outside React's tree and belongs in `useEffect`."
  }
];
