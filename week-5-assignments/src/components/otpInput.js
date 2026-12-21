// Build a 4-digit OTP input where each digit has its own field with auto-focus to next on type.

// 4 single-character input fields side by side

// Typing a digit auto-focuses the next input

// Backspace on empty field focuses the previous input

// Only allow numeric input (0-9)

// Display the combined OTP value below the inputs

// Each input accepts max 1 character


import { useState, useRef } from "react";

export default function App() {
  const [otp, setOtp] = useState(['', '', '', '']);
  const inputRefs = useRef([]);

  const focusInput = (index) => {
    inputRefs.current[index]?.focus();
  };

  const handleChange = (e, index) => {
    const digit = e.target.value.slice(-1);

    // Allow only 0-9, or empty when deleting
    if (!/^[0-9]?$/.test(digit)) return;

    setOtp((prev) => prev.map((value, i) => (i === index ? digit : value)));

    if (digit) focusInput(index + 1);
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      e.preventDefault();
      focusInput(index - 1);
    } else if (otp[index] && e.key === otp[index]) {
      // Retyping the same digit doesn't fire onChange
      e.preventDefault();
      focusInput(index + 1);
    }
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>OTP Input</h2>

      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            aria-label={`Digit ${index + 1}`}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onFocus={(e) => e.target.select()}
            style={{
              width: '48px',
              height: '48px',
              fontSize: '24px',
              textAlign: 'center'
            }}
          />
        ))}
      </div>

      <p style={{ marginTop: '16px' }}>OTP: {otp.join('')}</p>
    </div>
  );
}