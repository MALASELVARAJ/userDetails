import React, { useState,useCallback } from "react";
import Child from "./child";

export default function UseCallbackExample() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

 
//   const increment = () => {
//     setCount(count + 1);
//   };

   const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  console.log("Parent rendered");

  return (
    <div>
        <h2>useCallback Example</h2>
      <h3>Count: {count}</h3>
      <button onClick={increment}>Parent Increment</button>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
      />

     
      <Child onClick={increment} />
    </div>
  );
}
