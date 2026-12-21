import { useState } from "react";

export default function App() {
  // TODO: Implement character counter with limit
  const [userInput,setUserInput]=useState('')
  const MAX_CHARS = 200;
  const waringThresold=MAX_CHARS-20-1
  const showWaring=userInput.length-waringThresold
  
  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
      <h1>Character Counter</h1>
      <textarea
        rows={5}
        value={userInput}
        style={{ width: '100%', padding: 8 }}
        placeholder="Start typing..."
        onChange={(e)=>{
        if(e.target.value.length>200) return 
        setUserInput(e.target.value)}
        }
      />
      
      <p>{userInput.length} / 200 {showWaring>0 && <span style={{color:'red'}}>{`Last ${MAX_CHARS-userInput.length}`}</span>}</p>
    </div>
  );
}
