export default function TodoFilter({filter, onChange}){

    return(
        <div>
            <button onClick={() => onChange("all")}
                style={{fontWeight: filter === "all" ?  "bold" : "normal" }}
                >All
            </button>
            <button onClick={() => onChange("active")}
                style={{fontWeight: filter === "active" ?  "bold" : "normal" }}>
                Active
            </button>
            <button onClick={() => onChange("completed")}
                style={{fontWeight: filter === "completed" ?  "bold" : "normal" }}>
                Active
            </button>
        </div>
    )

}