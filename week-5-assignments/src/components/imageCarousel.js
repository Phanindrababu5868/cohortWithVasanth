// Build an image carousel with next/prev buttons and dot indicators.

// Display one image/slide at a time

// Next button to show next slide

// Previous button to show previous slide

// Dot indicators showing which slide is active

// Clicking a dot jumps to that slide

// Wrap around (last->first on next, first->last on prev)

import { useState } from "react";

const SLIDES = [
  { id: 1, title: 'Slide 1', color: '#3b82f6' },
  { id: 2, title: 'Slide 2', color: '#10b981' },
  { id: 3, title: 'Slide 3', color: '#f59e0b' },
  { id: 4, title: 'Slide 4', color: '#ef4444' }
];

const arrowStyle = {
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  padding: '8px 12px',
  border: 'none',
  borderRadius: '4px',
  background: 'rgba(255,255,255,0.85)',
  color: 'black',
  cursor: 'pointer'
};

export default function App() {
  const [current, setCurrent] = useState(0);
  const slide = SLIDES[current];

  const goToNext = () => {
    setCurrent((i) => (i + 1) % SLIDES.length);
  };

  const goToPrev = () => {
    setCurrent((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>Image Carousel</h2>

      <div style={{ position: 'relative', height: '300px', borderRadius: '8px', overflow: 'hidden' }}>
        <div
          style={{
            height: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: slide.color,
            color: 'white',
            fontSize: '32px'
          }}
        >
          {slide.title}
        </div>

        <button type="button" onClick={goToPrev} style={{ ...arrowStyle, left: '10px' }}>
          Prev
        </button>
        <button type="button" onClick={goToNext} style={{ ...arrowStyle, right: '10px' }}>
          Next
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '12px' }}>
        {SLIDES.map((item, index) => (
          <button
            type="button"
            key={item.id}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === current ? 'true' : undefined}
            style={{
              width: '12px',
              height: '12px',
              padding: 0,
              border: 'none',
              borderRadius: '50%',
              backgroundColor: index === current ? '#2563eb' : '#ccc',
              cursor: 'pointer'
            }}
          />
        ))}
      </div>
    </div>
  );
}