import React, { useState, useMemo } from "react";
import UseCallbackExample from "./useCallback";

export default function UseMemoExample() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState("");


    const expensiveCalculation = (num) => {
        console.log("Calculating...");
        for (let i = 0; i < 1000000000; i++) { }
        return num * 2;
    };
    // const doubleCount = expensiveCalculation(count)

      const doubleCount = useMemo(() => expensiveCalculation(count), [count]);

    return (
        <div>
            <h3>Count: {count}</h3>
            <p>Double Count: {doubleCount}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type something" />
            <UseCallbackExample />
        </div>
    );
}
