// Build two lists where selected items can be moved between them using transfer buttons.

// Two lists displayed side by side

// Items in each list are selectable (checkbox or click to highlight)

// Button to move selected items from left to right

// Button to move selected items from right to left

// Items removed from source list after transfer

// Start with some items in the left list


import { useState } from "react";

const INITIAL_LEFT = ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React'];
const INITIAL_RIGHT = ['Node.js', 'Express'];

function List({ title, items, selected, onToggle }) {
  return (
    <div style={{ flex: 1, border: '1px solid #ccc', borderRadius: '8px', padding: '12px', minHeight: '220px' }}>
      <h3>{title}</h3>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {items.map((item) => (
          <li key={item} style={{ padding: '4px 0' }}>
            <label style={{ cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={selected.includes(item)}
                onChange={() => onToggle(item)}
              />{' '}
              {item}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

const toggle = (item) => (prev) =>
  prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item];

export default function App() {
  const [left, setLeft] = useState(INITIAL_LEFT);
  const [right, setRight] = useState(INITIAL_RIGHT);
  const [selectedLeft, setSelectedLeft] = useState([]);
  const [selectedRight, setSelectedRight] = useState([]);

  const moveRight = () => {
    setRight((prev) => [...prev, ...left.filter((i) => selectedLeft.includes(i))]);
    setLeft((prev) => prev.filter((i) => !selectedLeft.includes(i)));
    setSelectedLeft([]);
  };

  const moveLeft = () => {
    setLeft((prev) => [...prev, ...right.filter((i) => selectedRight.includes(i))]);
    setRight((prev) => prev.filter((i) => !selectedRight.includes(i)));
    setSelectedRight([]);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Transfer List</h2>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <List
          title="Available"
          items={left}
          selected={selectedLeft}
          onToggle={(item) => setSelectedLeft(toggle(item))}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button type="button" onClick={moveRight} disabled={selectedLeft.length === 0}>
            &gt;
          </button>
          <button type="button" onClick={moveLeft} disabled={selectedRight.length === 0}>
            &lt;
          </button>
        </div>

        <List
          title="Selected"
          items={right}
          selected={selectedRight}
          onToggle={(item) => setSelectedRight(toggle(item))}
        />
      </div>
    </div>
  );
}