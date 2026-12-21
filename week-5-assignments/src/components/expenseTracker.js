// Build an expense tracker with add/delete expenses, categories, and total calculation.

// Input fields for expense description, amount, and category

// Add button to add a new expense

// Display list of expenses with description, amount, and category

// Delete button for each expense

// Show total of all expenses

// Category dropdown with at least 3 options (Food, Transport, Shopping)



import { useState } from "react";

const CATEGORIES = [
  'Food',
  'Transport',
  'Shopping',
  'Entertainment',
  'Other'
];

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);

  // Add a new expense
  const handleAdd = () => {
    if (!desc.trim() || amount === '' || Number(amount) <= 0) {
      return;
    }

    const newExpense = {
      id: Date.now(),
      desc: desc.trim(),
      amount: Number(amount),
      category: category
    };

    setExpenses(prev => [...prev, newExpense]);

    // Reset inputs
    setDesc('');
    setAmount('');
    setCategory(CATEGORIES[0]);
  };

  // Delete an expense
  const handleDelete = (id) => {
    setExpenses(prev =>
      prev.filter(expense => expense.id !== id)
    );
  };

  // Calculate total
  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  return (
    <div style={{
      padding: '20px',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
      <h2>Expense Tracker</h2>

      <div style={{
        display: 'flex',
        gap: '8px',
        marginBottom: '16px',
        flexWrap: 'wrap'
      }}>
        <input
          type="text"
          placeholder="Description"
          value={desc}
          onChange={e => setDesc(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={e => setAmount(e.target.value)}
        />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <button onClick={handleAdd}>
          Add
        </button>
      </div>

      <ul>
        {expenses.map(expense => (
          <li key={expense.id} style={{
            marginBottom: '10px'
          }}>
            <span>
              {expense.desc} - ${expense.amount.toFixed(2)}
              {' '}({expense.category})
            </span>

            <button
              onClick={() => handleDelete(expense.id)}
              style={{ marginLeft: '10px' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <p style={{ fontWeight: 'bold' }}>
        Total: ${total.toFixed(2)}
      </p>
    </div>
  );
}
