import { memo, useEffect, useState, useRef } from "react"

function Todoitem({todo, onToggle, onDelete, onEdit}){

    const [itEditing, setItEditing] = useState(false)
    const [editText, setEditText] = useState(todo.text)
    const inputRef = useRef(null)

    useEffect(() => {
      if(itEditing){
        inputRef.current.focus();
        inputRef.current.select()
      }
    },[itEditing])

    function handleSave (){
        if(editText.trim() === "") return
        onEdit(todo.id, editText.trim())
        setItEditing(false)
    }

    function handleCancel(){
        setEditText(todo.text);
        setItEditing(false)
    }

      if (itEditing) {
        return (
        <li>
            <input ref={inputRef} value={editText} onChange={(e) => setEditText(e.target.value)}  
            onKeyDown={(e) => {
                if (e.key === "Enter") handleSave();
                if (e.key === "Escape") handleCancel();
            }}/>
            <button onClick={handleSave}>💾 Save</button>
            <button onClick={handleCancel}>✖ Cancel</button>
        </li>
        );
    }
console.log("🔄 render:", todo.text);
     return (
    <li>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
      />
      <span style={{ textDecoration: todo.done ? "line-through" : "none" }}>
        {todo.text}
      </span>
      <button onClick={() => setItEditing(true)}>✏️</button>
      <button onClick={() => onDelete(todo.id)}>❌</button>
    </li>
  );
}

export default memo(Todoitem)