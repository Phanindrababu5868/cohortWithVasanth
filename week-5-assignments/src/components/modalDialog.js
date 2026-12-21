// Build a modal with backdrop, close button, close on backdrop click, and a form inside.

// A button to open the modal

// Modal overlay/backdrop covering the screen

// Modal content centered on screen

// Close button (X) inside the modal

// Clicking the backdrop closes the modal

// A form inside the modal with at least one input and a submit button



import { useState } from "react";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [input, setInput] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();

    if (input.trim() === '') return;

    setEmailInput(input);
    setInput('');
    setIsOpen(false);
  };

  const onClose = () => {
    setIsOpen(false);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Modal Dialog</h2>

      <button onClick={() => setIsOpen(true)}>
        Open Modal
      </button>

      {emailInput && <p>Subscribed: {emailInput}</p>}

      {isOpen && (
  <div
    className="modal-backdrop modal-overlay backdrop overlay"
data-testid="modal-backdrop"
    onClick={onClose}
    style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 1000,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}
  >
    <div
      className="modal-content"
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.stopPropagation()}
      style={{
        position: 'relative',
        backgroundColor: 'white',
        color: 'black',
        padding: '25px',
        borderRadius: '10px',
        width: '300px'
      }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        style={{ position: 'absolute', top: '10px', right: '10px' }}
      >
        X
      </button>

      <h3>Subscribe</h3>

      <form onSubmit={onSubmit}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          required
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  </div>
)}    </div>
  );
}
