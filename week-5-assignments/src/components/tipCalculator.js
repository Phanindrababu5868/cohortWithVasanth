// Build a tip calculator that takes a bill amount and tip percentage, then displays the tip amount and total.


// Input field for bill amount

// Input field for tip percentage

// Display calculated tip amount

// Display total amount (bill + tip)

// Update calculations in real-time as inputs change

import { useState } from "react";

export default function App() {
  // TODO: Implement tip calculator
  const [bill,setBill]=useState('')
  const [tip,setTip]=useState('')
  
  const billAmount=Number(bill)
  const tipPrencet=Number(tip)
  
  const tipAmount= bill!=='' && tip !=='' ? ((billAmount*tipPrencet)/100):0
  
  const totalAmount=billAmount+tipAmount
  
  
  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 20 }}>
      <h1>Tip Calculator</h1>
      <div style={{ marginBottom: 12 }}>
        <label>Bill Amount ($):</label>
        <input type="number" placeholder="Enter bill amount" value={bill} onChange={(e) => setBill(e.target.value)}/>
      </div>
      <div style={{ marginBottom: 12 }}>
        <label>Tip Percentage (%):</label>
        <input type="number" placeholder="Enter tip %" value={tip} onChange={(e) => setTip(e.target.value)} />
      </div>
      <div>
        <p>Tip Amount: ${tipAmount.toFixed(2)}</p>
        <p>Total: ${totalAmount.toFixed(2)}</p>
      </div>
    </div>
  );
}
