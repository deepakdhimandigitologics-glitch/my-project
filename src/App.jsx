import { useEffect, useState } from 'react';
import TodoForm from './components/TodoForm';
import Todolist from './components/TodoList';
import TodoFilter from './components/TodoFilter';
import useLocalStorage from './hook/useLocalStorage';
import StopWatch from './components/StopWatch';


function App(){

const sampleTodos = [
  {id: 1, text:"Name 1", done: true},
  {id: 2, text:"Name 2", done: false},
  {id: 3, text:"Name 3", done: true},
];

  const [todos, setTodos] = useLocalStorage("todos", sampleTodos);



  const [filter, setFilter] = useState("all")


  function addTodo(text){
    const newTodo = {id: Date.now(), text:text, done:false}
    setTodos([...todos, newTodo])
  }

  function toggleTodo(id){
    setTodos(todos.map((t) => (t.id === id ? {...t, done: !t.done} : t)))
  }

  function deleteTodo(id){
    setTodos(todos.filter((d) => d.id !== id ));
  }


  const visibleTodos = todos.filter((t) => {
    if(filter === "active") return !t.done;
    if(filter === "completed") return t.done;
    return true;
  })

  function editTodo(id, newText){
    setTodos(todos.map((t) => (t.id === id) ? {...t, text:newText} : t));
  }

  const remaining = todos.filter((t) => !t.done).length;

  function clearCompleted() {
    setTodos(todos.filter((t) => !t.done));
  }



return(
  <>
    <div>
        <h1>📝 My Todos</h1>

        <p>📊 {todos.length} mein se {remaining} kaam baaki hain</p>
        <button onClick={clearCompleted}>🧹 Clear Completed</button>
        <TodoFilter filter={filter} onChange={setFilter}/>
        <TodoForm onAdd={addTodo}/>
        {
          visibleTodos.length === 0 ? ( <p>🎉 Yahan kuch nahi hai!</p> ) : (
            <Todolist todos={visibleTodos} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo}/>
          )
        }


        <StopWatch/>
    </div>  
  </>
)
}

export default App
