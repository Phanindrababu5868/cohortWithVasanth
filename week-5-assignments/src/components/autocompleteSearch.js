// Build an input with a dropdown of suggestions that filters as the user types.


// Text input field for searching

// Dropdown appears below input when typing

// Suggestions filter based on input text (case-insensitive)

// Clicking a suggestion fills the input with that value

// Dropdown hides when input is empty or a suggestion is selected

// Use a predefined list of items to filter from



import { useState } from "react";

const ITEMS = [
  'Apple', 'Banana', 'Cherry', 'Date',
  'Elderberry', 'Fig', 'Grape', 'Honeydew',
  'Kiwi', 'Lemon', 'Mango', 'Nectarine',
  'Orange', 'Papaya', 'Quince'
];

export default function App() {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  const updateSuggestions = (str) => {
    const items = ITEMS.filter(item =>
      item.toLowerCase().includes(str.toLowerCase())
    );

    setSuggestions(items);
    setShowSuggestions(items.length > 0);
  };

  const handleInputChange = (e) => {
    const input = e.target.value;

    setQuery(input);

    if (!input.trim()) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    updateSuggestions(input.trim());
  };

  const handleSuggestionClick = (item) => {
    setQuery(item);
    setShowSuggestions(false);
  };

  return (
    <div style={{
      padding: '20px',
      maxWidth: '400px',
      margin: '0 auto'
    }}>
      <h2>Autocomplete Search</h2>

      <div style={{ position: 'relative' }}>
        <input
          style={{
            width: '100%',
            padding: '10px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            boxSizing: 'border-box'
          }}
          placeholder="Search fruits..."
          value={query}
          onChange={handleInputChange}
        />

        {showSuggestions && (
          <ul style={{
            padding: '10px',
            margin: 0,
            listStyle: 'none',
            border: '1px solid #ccc',
            borderRadius: '8px'
          }}>
            {suggestions.map((item, index) => (
              <li key={item} onClick={() => handleSuggestionClick(item)}>
                <div
                  style={{
                    padding: '10px',
                    cursor: 'pointer'
                  }}
                >
                  {item}
                </div>

                {index < suggestions.length - 1 && (
                  <div style={{
                    height: '1px',
                    background: '#ddd'
                  }} />
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
