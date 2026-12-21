// Build a textarea that displays a live word count and character count as the user types.


// A textarea for user input

// Display the current word count

// Display the current character count

// Update counts in real-time

// Handle edge cases (multiple spaces, empty input)



import { useState } from "react";

export default function App() {
  const [inputStr, setInputStr] = useState('');

  const characters = inputStr.length;

  const words = inputStr.trim()
    ? inputStr.trim().split(/\s+/).length
    : 0;

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
      <h1>Word Counter</h1>

      <textarea
        rows={6}
        style={{ width: '100%', padding: 8 }}
        placeholder="Start typing..."
        value={inputStr}
        onChange={(e) => setInputStr(e.target.value)}
      />

      <div>
        <p>Words: {words}</p>
        <p>Characters: {characters}</p>
      </div>
    </div>
  );
}
