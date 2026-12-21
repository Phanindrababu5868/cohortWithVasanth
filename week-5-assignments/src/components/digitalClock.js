// Build a real-time digital clock that displays the current time in HH:MM:SS format.


// Display the current time in HH:MM:SS format

// Update every second in real-time

// Use 24-hour or 12-hour format

// Show leading zeros (e.g., 09:05:03)


import { useState, useEffect } from "react";

export default function App() {
  // TODO: Implement a real-time digital clock
  const [time,setTime]=useState('')
  
 
  
  useEffect(()=>{
   const updateTime=()=>{
    const now=new Date()
    const hours=String(now.getHours()%12 || 12 ).padStart(2,'0')
    const minutes=String(now.getMinutes()).padStart(2,'0')
    const seconds=String(now.getSeconds()).padStart(2,'0')
    
    setTime(()=>`${hours}:${minutes}:${seconds}`)
  }
  updateTime()
  
  let timer=setInterval(updateTime,1000)
  
  return ()=>clearInterval(timer)
  },[time])

  return (
    <div style={{ textAlign: 'center', padding: 40 }}>
      <h1>Digital Clock</h1>
      <p style={{ fontSize: 64, fontFamily: 'monospace' }}>{time}</p>
    </div>
  );
}
