// Build a traffic light that cycles through Red, Yellow, and Green states on button click.


// Display a traffic light with three circles (Red, Yellow, Green)

// Only one light should be active/lit at a time

// A 'Next' button that cycles to the next color

// Cycle order: Red → Green → Yellow → Red



import { useState } from "react";

const lights={
  'Red':{next:'Green'},
  'Green':{next:'Yellow'},
  'Yellow':{next:'Red'}
}

export default function App() {
  // TODO: Implement traffic light cycling
  const [activeLight,setActiveLight]=useState('Red')
  
  const handleLights=()=>{
    setActiveLight((prev) => { return lights[prev].next} )
  }
  
  return (
    <div style={{ textAlign: 'center', padding: 40 }}>
      <h1>Traffic Light</h1>
      <div style={{ display: 'inline-block', backgroundColor: '#333', padding: 20, borderRadius: 12 }}>
      {['Red','Green','Yellow'].map((light)=>(
      <div style={{ width: 60, height: 60, borderRadius: '50%', margin: 8, backgroundColor:activeLight===light? light.toLowerCase() :'#555' }}></div>
      ))}
      </div>
      <div style={{ marginTop: 20 }}>
        <button onClick={handleLights}>Next</button>
      </div>
    </div>
  );
}
