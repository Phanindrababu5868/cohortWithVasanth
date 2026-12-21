// Build a toggle switch that displays ON/OFF state with a visual indicator.

// Display current state as 'ON' or 'OFF' text

// A toggle button that switches between ON and OFF

// Visual state change (e.g., color change) when toggled

// Start in the OFF state

import { useState } from "react";

export default function App() {
  // TODO: Implement a toggle switch with ON/OFF state
  const[switchState,setSwitchState]=useState(false)
  
  const handleToggle=()=>{
    setSwitchState((prev)=>!prev)
  }
  return (
    <div style={{ textAlign: 'center', padding: 40 ,display:'flex',flexDirection:'column',gap:'10px'}}>
      <h1>Toggle Switch</h1>
      <div>
        <button onClick={handleToggle}>Toggle</button>
      </div>
      <p style={{
      fontSize:'18px',
      padding:'8px 12px',
      color:'white',
      width:'max-content',
      margin:'auto',
      borderRadius:'10px',
      backgroundColor:`${switchState?'green':'red'}`
      }}>{switchState?'ON':'OFF'}</p>
    </div>
  );
}

