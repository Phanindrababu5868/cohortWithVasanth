// Build a data table with clickable column headers to sort ascending/descending.

// Table with at least 3 columns (Name, Age, Score)

// Clicking a column header sorts by that column

// Clicking again toggles between ascending and descending

// Visual indicator showing sort direction (arrow or symbol)

// At least 5 rows of data

// Table has proper header row



import { useState } from "react";

const DATA = [
  { name: 'Alice', age: 28, score: 92 },
  { name: 'Bob', age: 34, score: 78 },
  { name: 'Charlie', age: 22, score: 95 },
  { name: 'Diana', age: 31, score: 88 },
  { name: 'Edward', age: 25, score: 71 }
];

export default function App() {
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState('asc');

  // Handle column header click
  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  // Sort data based on selected column
  const sortedData = [...DATA].sort((a, b) => {
    if (!sortKey) return 0;

    const valueA = a[sortKey];
    const valueB = b[sortKey];

    let result;

    if (typeof valueA === 'string') {
      result = valueA.localeCompare(valueB);
    } else {
      result = valueA - valueB;
    }

    return sortDir === 'asc' ? result : -result;
  });

  return (
    <div style={{ padding: '20px' }}>
      <h2>Sortable Table</h2>

      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        textAlign: 'left'
      }}>
        <thead>
          <tr>
            <th
              onClick={() => handleSort('name')}
              style={{ cursor: 'pointer', padding: '10px' }}
            >
              Name {sortKey === 'name' && (sortDir === 'asc' ? '↑' : '↓')}
            </th>

            <th
              onClick={() => handleSort('age')}
              style={{ cursor: 'pointer', padding: '10px' }}
            >
              Age {sortKey === 'age' && (sortDir === 'asc' ? '↑' : '↓')}
            </th>

            <th
              onClick={() => handleSort('score')}
              style={{ cursor: 'pointer', padding: '10px' }}
            >
              Score {sortKey === 'score' && (sortDir === 'asc' ? '↑' : '↓')}
            </th>
          </tr>
        </thead>

        <tbody>
          {sortedData.map((person, index) => (
            <tr key={person.name}>
              <td style={{ padding: '10px', borderTop: '1px solid #ddd' }}>
                {person.name}
              </td>

              <td style={{ padding: '10px', borderTop: '1px solid #ddd' }}>
                {person.age}
              </td>

              <td style={{ padding: '10px', borderTop: '1px solid #ddd' }}>
                {person.score}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
