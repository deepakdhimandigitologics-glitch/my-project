export function TodoReducer(state, action){


    switch(action.type){
        case "ADD":
            return [...state, { id: Date.now(), text: action.text, done: false}]


        case "TOGGLE":
            return state.map((t) => 
                t.id === action.id ? { ...t, done: !t.done } : t
            )

        case "DELETE":
            return  state.filter((t) => t.id !== action.id );
        

        case "EDIT":
            return state.map((t) => 
                t.id === action.id ? {...t, text: action.text} : t
            );

        case "CLEAR_COMPLETED":
            return state.filter((t) => 
                !t.done
            )
        default:
        return state;
    }
}