// Build a password input field with a button to toggle between showing and hiding the password.


// A password input field (type='password' by default)

// A toggle button to show/hide the password

// When shown, input type changes to 'text'

// When hidden, input type changes back to 'password'

// Button text should indicate the action (Show/Hide)

import { useState } from "react";

export default function App() {
  // TODO: Implement password visibility toggle
  const [type,setType]=useState('password')
  
  const handleToggle = ()=>{
    setType(()=> type==='password'? 'text':'password')
  }

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 40 }}>
      <h1>Password Toggle</h1>
      <div style={{ display: 'flex', gap: 8 }}>
        <input type={type} placeholder="Enter password" />
        <button onClick={handleToggle}> {type === 'password' ? 'Show' : 'Hide'}</button>
      </div>
    </div>
  );
}
