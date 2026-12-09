import { useState } from "react"

export default function TodoForm({onAdd}){

    const [text, setText] = useState("");

    function handleSubmit(e){
        e.preventDefault();
        if(text.trim() === ""){
            alert("Dono fields bharo!");
            return;
        }
        onAdd(text)
        setText("")

    }

    return(
        <>
            <form onSubmit={handleSubmit}>
                <input placeholder="Enter a Value" value={text} onChange={(e) => setText(e.target.value)} />
                <button type="submit">Add</button>
            </form>
        </>
    )
}