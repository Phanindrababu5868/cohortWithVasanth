// Build a tabs component with add, remove, and switch tab functionality.

// Display tab headers that can be clicked to switch content

// Active tab should be visually highlighted

// Add Tab button to create new tabs

// Each tab has a close (X) button to remove it

// Tab content area shows content of the active tab

// Start with at least 2 default tabs



import { useState, useRef } from "react";

const makeTab = (id) => ({
  id,
  title: `Tab ${id}`,
  content: `Content for Tab ${id}`
});

export default function App() {
  const [tabs, setTabs] = useState([makeTab(1), makeTab(2)]);
  const [activeId, setActiveId] = useState(1);
  const nextId = useRef(3);

  const activeTab = tabs.find((tab) => tab.id === activeId);

  const handleAddTab = () => {
    const newTab = makeTab(nextId.current++);
    setTabs((prev) => [...prev, newTab]);
    setActiveId(newTab.id);
  };

  const handleRemoveTab = (id) => {
    const index = tabs.findIndex((tab) => tab.id === id);
    const remaining = tabs.filter((tab) => tab.id !== id);
    setTabs(remaining);

    // Only change selection if the active tab was closed
    if (id === activeId) {
      const neighbor = remaining[index] || remaining[index - 1];
      setActiveId(neighbor ? neighbor.id : null);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Dynamic Tabs</h2>

      <div style={{ display: 'flex', overflowX: 'auto', borderBottom: '2px solid #e5e7eb' }}>
        {tabs.map((tab) => (
          <div
            key={tab.id}
            onClick={() => setActiveId(tab.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              flexShrink: 0,
              padding: '8px 12px',
              cursor: 'pointer',
              backgroundColor: tab.id === activeId ? '#aaaaaa' : 'transparent'
            }}
          >
            <span>{tab.title}</span>
            <button
              type="button"
              aria-label={`Close ${tab.title}`}
              onClick={(e) => {
                e.stopPropagation();
                handleRemoveTab(tab.id);
              }}
            >
              X
            </button>
          </div>
        ))}
        <button type="button" onClick={handleAddTab} style={{ flexShrink: 0 }}>
          + Add Tab
        </button>
      </div>

      <div style={{ padding: '16px', border: '1px solid #e5e7eb', borderTop: 'none' }}>
        <p>{activeTab ? activeTab.content : 'No tabs open. Add one to start.'}</p>
      </div>
    </div>
  );
}