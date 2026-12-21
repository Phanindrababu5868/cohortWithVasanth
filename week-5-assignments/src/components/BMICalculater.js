// Build a BMI calculator that takes height and weight inputs and displays the calculated BMI with category.


// Input field for weight (in kg)

// Input field for height (in cm)

// A 'Calculate' button to compute BMI

// Display the calculated BMI value

// Display the BMI category (Underweight, Normal, Overweight, Obese)

// Formula: BMI = weight(kg) / (height(m))²



import { useState } from "react";

export default function App() {
// TODO: Implement BMI Calculator
  // BMI = weight(kg) / (height(m))^2
  // Categories: <18.5 Underweight, 18.5-24.9 Normal, 25-29.9 Overweight, >=30 Obese
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [error, setError] = useState('');
  const [answer, setAnswer] = useState(null);

  const handleCalculate = () => {
    setError('');
    setAnswer(null);

    if (!weight || !height) {
      setError('Please enter both Weight and Height');
      return;
    }

    const w = Number(weight);
    const h = Number(height) / 100;

    if (w <= 0 || h <= 0) {
      setError('Please enter valid positive values');
      return;
    }

    const bmi = w / (h ** 2);

    setAnswer(bmi.toFixed(2));
  };

  const getCategory = (bmi) => {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 20 }}>
      <h1>BMI Calculator</h1>

      <div style={{ marginBottom: 12 }}>
        <label>Weight (kg):</label>
        <input
          type="number"
          value={weight}
          placeholder="Enter weight"
          onChange={(e) => setWeight(e.target.value)}
        />
      </div>

      <div style={{ marginBottom: 12 }}>
        <label>Height (cm):</label>
        <input
          type="number"
          placeholder="Enter height"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
      </div>

      <button onClick={handleCalculate}>Calculate</button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {answer !== null && (
        <div>
          <p>Your BMI: {answer}</p>
          <p>Category: {getCategory(Number(answer))}</p>
        </div>
      )}
    </div>
  );
}

