// Build a bidirectional temperature converter between Celsius and Fahrenheit.


// Input field for Celsius value

// Input field for Fahrenheit value

// Typing in Celsius updates Fahrenheit in real-time

// Typing in Fahrenheit updates Celsius in real-time

// Formula: F = C × 9/5 + 32


import { useState } from "react";

export default function App() {
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');

  const handleCelsius = (e) => {
    const value = e.target.value;

    setCelsius(value);

    if (value === '') {
      setFahrenheit('');
      return;
    }

    const f = (Number(value) * 9) / 5 + 32;
    setFahrenheit(String(Number(f.toFixed(2))));
  };

  const handleFahrenheit = (e) => {
    const value = e.target.value;

    setFahrenheit(value);

    if (value === '') {
      setCelsius('');
      return;
    }

    const c = ((Number(value) - 32) * 5) / 9;
    setCelsius(String(Number(c.toFixed(2))));
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 20 }}>
      <h1>Temperature Converter</h1>

      <div style={{ marginBottom: 16 }}>
        <label>Celsius:</label>
        <input
          type="number"
          placeholder="Enter Celsius"
          value={celsius}
          onChange={handleCelsius}
        />
      </div>

      <div>
        <label>Fahrenheit:</label>
        <input
          type="number"
          placeholder="Enter Fahrenheit"
          value={fahrenheit}
          onChange={handleFahrenheit}
        />
      </div>
    </div>
  );
}
