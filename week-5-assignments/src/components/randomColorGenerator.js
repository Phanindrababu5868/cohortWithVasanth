// Build a random color generator that generates a random hex color on button click and displays it.


// A button to generate a random color

// Display the hex color code (e.g., #A3F2B1)

// Change the background to the generated color

// Show the color code as text so users can copy it


import { useState } from "react";

export default function App() {
  // TODO: Implement random color generator
  const [color,setColor]=useState('#FFFFFF')
  
  const generateColor=()=>{
    const randomColor='#'+ Math.floor(Math.random() * (16**6 - 1)).toString(16).padStart(6,'0').toUpperCase()
     setColor(randomColor)
  }

  return (
    <div style={{ textAlign: 'center', padding: 40, minHeight: '100vh',backgroundColor:color }}>
      <h1>Random Color Generator</h1>
      <p style={{ fontSize: 24 }}>{color}</p>
      <button onClick={generateColor}>Generate Color</button>
    </div>
  );
}
