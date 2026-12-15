import { useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import TodoForm from './components/TodoForm';
import Todolist from './components/TodoList';
import TodoFilter from './components/TodoFilter';
// import useLocalStorage from './hook/useLocalStorage';
import StopWatch from './components/StopWatch';
import { TodoReducer } from "./todoReducer";  


const sampleTodos = [
  {id: 1, text:"Name 1", done: true},
  {id: 2, text:"Name 2", done: false},
  {id: 3, text:"Name 3", done: true},
];

function loadTodos(initial){
  const saved = localStorage.getItem("todos");
  return saved ? JSON.parse(saved) : initial

}


function App(){
  const [todos, dispatch] = useReducer(TodoReducer, sampleTodos, loadTodos )
  const [filter, setFilter] = useState("all")

  const handleToggle = useCallback((id) => {
     dispatch({ type: "TOGGLE", id });
  },[])

  const handleDelete = useCallback((id) => {
      dispatch({ type: "DELETE", id });
  },[])

  const handleEdit = useCallback((id, text) => {
    dispatch({ type: "EDIT", id, text });
  }, []);
  


  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  },[todos])

  const visibleTodos = useMemo(() => {
    return todos.filter((t) => {
    if(filter === "active") return !t.done;
    if(filter === "completed") return t.done;
    return true;
  });
  },[]);


  const remaining = todos.filter((t) => !t.done).length;



return(
  <>
    <div>
        <h1>📝 My Todos</h1>

        <p>📊 {todos.length} mein se {remaining} kaam baaki hain</p>
        <button onClick={() => dispatch({ type: "CLEAR_COMPLETED"})}>🧹 Clear Completed</button>
        <TodoFilter filter={filter} onChange={setFilter}/>
        <TodoForm onAdd={(text) => dispatch({ type: "ADD", text})}/>
        {
          visibleTodos.length === 0 ? ( <p>🎉 Yahan kuch nahi hai!</p> ) : (
            <Todolist todos={visibleTodos}  
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEdit={handleEdit}/>
          )
        }
        <StopWatch/>
    </div>  
  </>
)
}

export default App
