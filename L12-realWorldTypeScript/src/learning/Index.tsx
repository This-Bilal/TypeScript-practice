// React with TypeScript
// to make a project have React's TypeScript definitions, install using: npm install -D @types/react
import {
  useState,
  type ChangeEvent,
  type SubmitEvent,
  type ReactNode,
  createContext,
  useContext,
} from "react";

interface TaskCardProps {
  title: string;
  completed?: boolean;
  onToggle: () => void;
  children?: ReactNode; // Here, ReactNode allows the children prop to accept different types of content that React can render.
}

type User = {
  id: number;
  name: string;
  age: number;
};

interface Task {
  id?: number;
  title?: string;
  type?: string;
  completed: boolean;
}

export function TaskCard(props: TaskCardProps) {
  const { title, completed = false, onToggle, children } = props;
  return (
    <div>
      <h3>{title}</h3>
      <input type="checkbox" checked={completed} onChange={onToggle} />
      {children}
    </div>
  );
}

// Annotating the props parameter directly is the modern style; wrapping components in React. FC is no longer necessary. ReactNode accepts anything renderable (text, elemnets, arraus, null)

// ===
// State
const [count, setCount] = useState(0); // inferred number
const [user, setUser] = useState<User | null>(null); // needs an explicit type
const [tasks, setTasks] = useState<Task[]>([]); // empty array needs a type

// ===
// Events
function SearchForm() {
  const [text, setText] = useState("");
  const handleChange = (e: ChangeEvent<HTMLInputElement>) =>
    setText(e.target.value);
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(text);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input value={text} onChange={handleChange} />
    </form>
  );
}
// Hover over an inline handler(onClick={(e) => ...}) in your editor and TypeScript shows the exact event type, which you can then copy if you extract the handler.

// ===
// // useReducer with a discriminated union
type Action =
  | { type: "add"; title: string }
  | { type: "toggle"; id: number }
  | { type: "remove"; id: number };
function reducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case "add":
      return [
        ...state,
        { id: Date.now(), title: action.title, completed: false },
      ];
    case "toggle":
      return state.map((t) =>
        t.id === action.id ? { ...t, completed: !t.completed } : t,
      );
    case "remove":
      return state.filter((t) => t.id !== action.id);
  }
}

// ===
// Context
type Theme = "light" | "dark";
interface ThemeContextValue {
  theme: Theme;
  toggle: () => void;
}
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"));
  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
// The undefined default plus a checking hook means consumers never have to deal with undefined.
// ### React Context with TypeScript

// React Context allows us to share data across multiple components without passing props manually (prop drilling).

// - **`Theme`:** Defines the allowed theme values using a union type: `"light"` or `"dark"`.
// - **`ThemeContextValue`:** Defines the structure of the context, containing the current theme and a toggle function.
// - **`createContext`:** Creates a context with an initial value of `undefined`.
// - **`ThemeProvider`:** Provides the theme and toggle function to all child components.
// - **`useState`:** Stores the current theme, initially set to `"light"`.
// - **`toggle`:** Switches the theme between light and dark.
// - **`useContext`:** Retrieves the context value from the nearest `ThemeProvider`.
// - **`useTheme`:** A custom hook that checks whether the context exists before returning it. If the context is missing, it throws an error.

// **Note:** Using `undefined` as the default context value and checking it inside the custom hook ensures that components cannot accidentally use the context outside its provider.

// **In summary:** React Context allows components to share data globally, while TypeScript ensures that the shared data follows the expected structure.


// ===
// Generic custom hooks
function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : initial;
  });
  const update = (next: T) => {
    setValue(next);
    localStorage.setItem(key, JSON.stringify(next));
  };
  return [value, update] as const;   // as const keeps it a tuple
}
// Remember, the hook returns:value and update. Practical example:
function App() {
  const [name, updateName] = useLocalStorage("name", "");

  return (
    <div>
      <p>{name}</p>
      <button onClick={() => updateName("Fawas")}>
        Save Name
      </button>
    </div>
  );
}
// What happens when we click the button?
// 1. updateName("Fawas") calls the update function.
// 2. "Fawas" becomes the value of the next parameter.
// 3. setValue(next) updates the React state.
// 4. localStorage.setItem() saves "Fawas" in the browser's local storage.