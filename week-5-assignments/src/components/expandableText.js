// Build an expandable text component that truncates long text with a 'Read more'/'Read less' toggle.


// Display a long paragraph of text

// Text should be truncated (e.g., first 100 characters) by default

// A 'Read more' button/link to expand the full text

// After expanding, show a 'Read less' button/link to collapse

// Toggle between truncated and full views


import { useState } from "react";

export default function App() {
  // TODO: Implement expandable text
  const [expand,setExpand]=useState(false)
  const fullText = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.';
  
  const handelExpand=()=>{
    setExpand(prev => !prev)
  }
  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
      <h1>Expandable Text</h1>
      <p>{expand ?fullText : `${fullText.slice(0, 100)}...`}</p>
      <button onClick={handelExpand}>{expand ? 'Read less': 'Read more'}</button>
    </div>
  );
}
