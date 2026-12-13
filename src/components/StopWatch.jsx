import { useRef, useState } from "react";

export default function StopWatch(){

    const [second, setSecond] = useState(0);
    const timerRef = useRef(null);

    function start(){
        if(timerRef.current) return;
        timerRef.current = setInterval(() => {
            setSecond((s) => s + 1);
        }, 1000);
    }

    function stop(){
        clearInterval(timerRef.current)
        timerRef.current = null;
    }

    function reset() {
        clearInterval(timerRef.current)
        timerRef.current = null;
        setSecond(0)
    }


    return(
        <div>
            <h2>⏱️ {second}s</h2>
            <button onClick={start}>Start</button>
            <button onClick={stop}>Stop</button>
            <button onClick={reset}>Stop</button>
        </div>
    )

}