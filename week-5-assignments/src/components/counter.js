// Build a counter with increment, decrement, and reset buttons.

// Display the current count value (starts at 0)
// An 'Increment' button that increases count by 1
// A 'Decrement' button that decreases count by 1
// A 'Reset' button that sets count back to 0

import { useState } from "react";

export default function App() {
  // TODO: Implement a counter with increment, decrement, reset
  const [count,setCount]=useState(0)
  const handleIncrement=(e)=>{
    setCount((prev)=>prev+1)
  }
  const handleDecrement=(e)=>{
    setCount((prev)=>prev-1)
  }
  
  const handleReset=()=>{
    setCount((prev)=>0)
  }

  return (
    <div style={{ textAlign: 'center', padding: 40 }}>
      <h1>Counter</h1>
      <p style={{ fontSize: 48 }}>{count}</p>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
        <button onClick={handleDecrement}>Decrement</button>
        <button onClick={handleReset}>Reset</button>
        <button onClick={handleIncrement}>Increment</button>
      </div>
    </div>
  );
}
