import Todoitem from "./TodoItem";

export default function Todolist({todos, onToggle, onDelete, onEdit}){
    return(
            <>
                <ul style={{listStyle: 'none'}}>
                    {todos.map((todo) => (
                        <Todoitem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit}/>
                    ))}
                </ul>
            </>
    )
    
}