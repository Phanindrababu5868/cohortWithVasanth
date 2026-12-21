// Build a multi-question quiz with options, navigation, and score display at the end.

// Display one question at a time with multiple-choice options

// Highlight selected option

// Next button to advance to next question

// Show question number (e.g., Question 1 of 5)

// After last question, show final score

// Restart button to retake the quiz


import { useState } from "react";

const QUESTIONS = [
  { question: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlinks Text Mark Language'], answer: 0 },
  { question: 'Which language runs in a web browser?', options: ['Java', 'C', 'Python', 'JavaScript'], answer: 3 },
  { question: 'What does CSS stand for?', options: ['Central Style Sheets', 'Cascading Style Sheets', 'Creative Style System', 'Computer Style Sheets'], answer: 1 },
  { question: 'What year was JavaScript created?', options: ['1990', '1995', '2000', '2005'], answer: 1 },
  { question: 'Which is not a JavaScript framework?', options: ['React', 'Angular', 'Django', 'Vue'], answer: 2 }
];

export default function App() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showScore, setShowScore] = useState(false);

  const { question, options, answer } = QUESTIONS[currentQ];

  const handleNext = () => {
    if (selected === answer) setScore((prev) => prev + 1);

    if (currentQ === QUESTIONS.length - 1) {
      setShowScore(true);
    } else {
      setCurrentQ((prev) => prev + 1);
      setSelected(null);
    }
  };

  const handleRestart = () => {
    setCurrentQ(0);
    setScore(0);
    setSelected(null);
    setShowScore(false);
  };

  if (showScore) {
    return (
      <div style={{ padding: '20px' }}>
        <h2>Quiz App</h2>
        <p>Score: {score} / {QUESTIONS.length}</p>
        <button type="button" onClick={handleRestart}>Restart</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>Quiz App</h2>
      <p>Question {currentQ + 1} of {QUESTIONS.length}</p>
      <h3>{question}</h3>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {options.map((option, index) => {
          const isSelected = selected === index;
          const colors = {
            backgroundColor: isSelected ? '#2563eb' : 'white',
            color: isSelected ? 'white' : 'black'
          };

          return (
            <li
              key={option}
              className={isSelected ? 'option selected active' : 'option'}
              onClick={() => setSelected(index)}
              style={{ ...colors, marginBottom: '10px', border: '1px solid #999' }}
            >
              <button
                type="button"
                className={isSelected ? 'selected active' : ''}
                aria-pressed={isSelected}
                style={{ ...colors, width: '100%', padding: '10px', border: 'none', textAlign: 'left' }}
              >
                {option}
              </button>
            </li>
          );
        })}
      </ul>

      <button type="button" onClick={handleNext}>Next</button>
    </div>
  );
}