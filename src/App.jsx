import { useEffect, useReducer } from "react";
import { Routes, Route, NavLink } from "react-router";
import { TodoReducer } from "./TodoReducer";
import TodoPage from "./pages/TodoPage";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import StopWatch from "./components/StopWatch";

const sampleTodos = [
  { id: 1, text: "Name 1", done: true },
  { id: 2, text: "Name 2", done: false },
];

function loadTodos(initial) {
  const saved = localStorage.getItem("todos");
  return saved ? JSON.parse(saved) : initial;
}

export default function App() {
  const [todos, dispatch] = useReducer(TodoReducer, sampleTodos, loadTodos);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div>
      <nav style={{ display: "flex", gap: "12px", marginBottom: "20px" }}>
        <NavLink to="/">📝 Todos</NavLink>
        <NavLink to="/stopwatch">⏱️ Stopwatch</NavLink>
        <NavLink to="/about">🙋‍♂️ About</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<TodoPage todos={todos} dispatch={dispatch} />} />
        <Route path="/stopwatch" element={<StopWatch />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}