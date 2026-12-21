// Build a paginated list with page numbers, prev/next buttons, and configurable items per page.

// Display a list of items (at least 20)

// Show only a subset based on current page and items per page

// Page number buttons to jump to a specific page

// Previous and Next buttons for navigation

// Disable Prev on first page and Next on last page

// Show current page indicator


import { useState } from "react";

const ALL_ITEMS = Array.from({ length: 25 }, (_, i) => `Item ${i + 1}`);

export default function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const totalPages = Math.ceil(ALL_ITEMS.length / itemsPerPage);
  const start = (currentPage - 1) * itemsPerPage;
  const visibleItems = ALL_ITEMS.slice(start, start + itemsPerPage);

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <h2>Pagination</h2>

      <label>
        Items per page:{' '}
        <select value={itemsPerPage} onChange={handleItemsPerPageChange}>
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
        </select>
      </label>

      <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', listStyle: 'none', margin: '15px 0', padding: 0 }}>
        {visibleItems.map((item) => (
          <li key={item} style={{ padding: '10px', border: '1px solid #999' }}>
            {item}
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((page) => page - 1)}
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            type="button"
            key={page}
            onClick={() => setCurrentPage(page)}
            aria-current={page === currentPage ? 'page' : undefined}
            style={{
              fontWeight: page === currentPage ? 'bold' : 'normal',
              backgroundColor: page === currentPage ? '#2563eb' : '#eee',
              color: page === currentPage ? 'white' : 'black'
            }}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((page) => page + 1)}
        >
          Next
        </button>
      </div>

      <p>Page {currentPage} of {totalPages}</p>
    </div>
  );
}