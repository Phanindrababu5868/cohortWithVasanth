// Build a playable 3x3 tic-tac-toe game with X/O turns, winner detection, and reset.

// 3x3 grid of clickable cells

// Alternating X and O turns

// Display whose turn it is

// Detect and display the winner

// Detect draw when all cells are filled

// Reset button to start a new game


import { useState } from "react";

const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

function getWinner(board) {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);

  const winner = getWinner(board);
  const isDraw = !winner && board.every(Boolean);

  const handleClick = (index) => {
    if (board[index] || winner) return;

    setBoard(board.map((cell, i) => (i === index ? (isXTurn ? 'X' : 'O') : cell)));
    setIsXTurn(!isXTurn);
  };

  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
  };

  let status = `Turn: ${isXTurn ? 'X' : 'O'}`;
  if (winner) status = `Winner: ${winner}`;
  else if (isDraw) status = "It's a draw!";

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>Tic Tac Toe</h2>
      <p>{status}</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 80px)', gap: '4px', justifyContent: 'center' }}>
        {board.map((cell, index) => (
          <button
            type="button"
            key={index}
            onClick={() => handleClick(index)}
            aria-label={`Cell ${index + 1}${cell ? `, ${cell}` : ''}`}
            style={{ width: '80px', height: '80px', fontSize: '32px', cursor: 'pointer' }}
          >
            {cell}
          </button>
        ))}
      </div>

      <button type="button" onClick={handleReset} style={{ marginTop: '16px' }}>
        Reset
      </button>
    </div>
  );
}