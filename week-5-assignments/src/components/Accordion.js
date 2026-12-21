// Build a single accordion panel that expands and collapses to show/hide content.


// A clickable header/title section

// Content that is hidden by default

// Clicking the header toggles the content visibility

// Visual indicator showing open/closed state (e.g., arrow or +/-)


import { useState } from "react";

export default function App() {
  // TODO: Implement an accordion panel
  const [open,setOpen]=useState(false)
  
  const handelOpen=()=>{
    setOpen((prev)=>!prev)
  }

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
      <h1>Accordion</h1>
      <div style={{ border: '1px solid #ddd', borderRadius: 8 }} >
        <div style={{ padding: 16, cursor: 'pointer' ,display:'flex',justifyContent:'space-between'}} onClick={handelOpen}>
          <span>What is React?</span>
          <span>{open ? '-':'+'}</span>
        </div>
        {/* Content goes here (hidden by default) */}
        {open && <div style={{ padding: 16 }}>
          <p>  React is a JavaScript library for building component-based user interfaces.</p>
        </div>}
      </div>
    </div>
  );
}
