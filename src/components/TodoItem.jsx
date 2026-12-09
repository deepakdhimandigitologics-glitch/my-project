export default function Todoitem({todo, onToggle, onDelete }){
    return(
        <>


            <li>
                <input type="checkbox" checked={todo.done}  onChange={() => onToggle(todo.id)}/>
                <span style={{ textDecoration: todo.done ? "line-through" : "none"}}>{todo.text}</span>
                <button type="submit" onClick={() => onDelete(todo.id)}>❌</button>
            </li>
        </>
    )
}