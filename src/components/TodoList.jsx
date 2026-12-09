import Todoitem from "./TodoItem";

export default function Todolist({todos, onToggle, onDelete}){
    return(
            <>
                <ul style={{listStyle: 'none'}}>
                    {todos.map((todo) => (
                        <Todoitem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete}/>
                    ))}
                </ul>
            </>
    )
}