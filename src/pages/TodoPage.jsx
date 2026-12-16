import { useMemo, useState } from "react";
import TodoForm from "../components/TodoForm";
import Todolist from "../components/TodoList";
import TodoFilter from "../components/TodoFilter";

export default function TodoPage({ todos, dispatch }) {
  const [filter, setFilter] = useState("all");

  const visibleTodos = useMemo(() => {
    return todos.filter((t) => {
      if (filter === "active") return !t.done;
      if (filter === "completed") return t.done;
      return true;
    });
  }, [todos, filter]);

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div>
      <h1>📝 My Todos</h1>
      <p>📊 {todos.length} mein se {remaining} kaam baaki hain</p>
      <button onClick={() => dispatch({ type: "CLEAR_COMPLETED" })}>🧹 Clear Completed</button>
      <TodoFilter filter={filter} onChange={setFilter} />
      <TodoForm onAdd={(text) => dispatch({ type: "ADD", text })} />

      {visibleTodos.length === 0 ? (
        <p>🎉 Yahan kuch nahi hai!</p>
      ) : (
        <Todolist
          todos={visibleTodos}
          onToggle={(id) => dispatch({ type: "TOGGLE", id })}
          onDelete={(id) => dispatch({ type: "DELETE", id })}
          onEdit={(id, text) => dispatch({ type: "EDIT", id, text })}
        />
      )}
    </div>
  );
}