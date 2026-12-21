// Build a 5-star rating component where users can click to rate and see their selection.


// Display 5 clickable stars

// Clicking a star sets the rating to that star's position

// Selected stars should be visually filled/highlighted

// Display the current rating value as text (e.g., 'Rating: 3/5')



import { useState } from "react";

export default function App() {
  const [rating, setRating] = useState(0);

  return (
    <div style={{ textAlign: 'center', padding: 40 }}>
      <h1>Star Rating</h1>

      <div style={{ fontSize: 40 }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            onClick={() => setRating(star)}
            style={{
              cursor: 'pointer',
              color: star <= rating ? 'gold' : 'gray'
            }}
          >
            {star <= rating ? '★' : '☆'}
          </span>
        ))}
      </div>

      <p>Rating: {rating}/5</p>
    </div>
  );
}
