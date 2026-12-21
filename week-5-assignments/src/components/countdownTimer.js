// Build a countdown timer where users input seconds, start the countdown, and see it in MM:SS format.


// Input field to enter number of seconds

// A 'Start' button to begin the countdown

// Display time in MM:SS format

// Timer counts down every second

// Timer stops at 00:00



import { useState, useEffect, useRef } from "react";

export default function App() {
  const [userInput, setUserInput] = useState('');
  const [minuts, setMinuts] = useState('0');
  const [seconds, setSeconds] = useState('0');

  const timerRef = useRef(null);

  const executeTime = () => {
    const input = Number(userInput);

    if (!userInput || input <= 0 || !Number.isInteger(input)) return;

    clearInterval(timerRef.current);

    const mins = Math.floor(input / 60);
    const secs = input % 60;

    setMinuts(String(mins));
    setSeconds(String(secs));
  };

  useEffect(() => {
    if (Number(minuts) === 0 && Number(seconds) === 0) {
      return;
    }

    function countDown() {
      const numSecs = Number(seconds);
      const numMins = Number(minuts);

      if (numSecs > 0) {
        setSeconds(String(numSecs - 1));
      } else if (numMins > 0) {
        setMinuts(String(numMins - 1));
        setSeconds('59');
      }
    }

    timerRef.current = setInterval(countDown, 1000);

    return () => {
      clearInterval(timerRef.current);
    };
  }, [seconds, minuts]);

  return (
    <div style={{ textAlign: 'center', padding: 40 }}>
      <h1>Countdown Timer</h1>

      <div style={{ marginBottom: 20 }}>
        <input
          type="number"
          placeholder="Enter seconds"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
        />

        <button onClick={executeTime}>Start</button>
      </div>

      <p style={{ fontSize: 48, fontFamily: 'monospace' }}>
        {String(minuts).padStart(2, '0')}:
        {String(seconds).padStart(2, '0')}
      </p>
    </div>
  );
}
