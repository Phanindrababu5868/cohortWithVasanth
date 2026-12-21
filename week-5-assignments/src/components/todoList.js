// Build a fully functional Todo List application with add, edit, complete/uncomplete, and delete functionality.


// An input field to type new todo text

// An 'Add' button to add the todo to the list

// Each todo should display its text

// Each todo should have a 'Complete' button/checkbox to mark it as done

// Completed todos should be visually distinct (strikethrough or different style)

// Clicking a completed todo's toggle should mark it as incomplete again

// Each todo should have an 'Edit' button that allows inline editing

// Each todo should have a 'Delete' button to remove it

// Empty todos should not be addable



import { useState } from "react";

let ID = 0;

export default function App() {
  const [todos, setTodos] = useState([]);
  const [userInput, setUserInput] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  // Add todo
  const addTodo = () => {
    const text = userInput.trim();

    if (!text) return;

    setTodos(prev => [
      ...prev,
      {
        id: ID++,
        text,
        completed: false
      }
    ]);

    setUserInput('');
  };

  // Toggle completion
  const handleCompleteToggle = (id) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Start editing
  const handleEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  // Save edited todo
  const handleSave = (id) => {
    const text = editText.trim();

    if (!text) return;

    setTodos(prev =>
      prev.map(todo =>
        todo.id === id
          ? { ...todo, text }
          : todo
      )
    );

    setEditingId(null);
    setEditText('');
  };

  // Cancel editing
  const handleCancel = () => {
    setEditingId(null);
    setEditText('');
  };

  // Delete todo
  const handleDelete = (id) => {
    setTodos(prev =>
      prev.filter(todo => todo.id !== id)
    );

    if (editingId === id) {
      handleCancel();
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: 'auto', padding: 20 }}>
      <h1>Todo List</h1>

      <div style={{ display: 'flex', gap: 10 }}>
        <input
          placeholder="Add a new todo..."
          value={userInput}
          onChange={e => setUserInput(e.target.value)}
        />

        <button
          onClick={addTodo}
          disabled={!userInput.trim()}
        >
          Add
        </button>
      </div>

      {todos.length >0 && <ul style={{
        listStyle: 'none',
        padding: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        border: '1px solid black',
        borderRadius: 14
      }}>
        {todos.map(todo => (
          <li
            key={todo.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: 12,
              border: '1px solid black',
              borderRadius: 10,
              flexWrap: 'wrap'
            }}
          >

            {editingId === todo.id ? (
              <>
                <input
                  value={editText}
                  onChange={e => setEditText(e.target.value)}
                  placeholder="Edit todo..."
                />

                <button
                  onClick={() => handleSave(todo.id)}
                  disabled={!editText.trim()}
                >
                  Save
                </button>

                <button onClick={handleCancel}>
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span style={{
                  flex: 1,
                  textDecoration: todo.completed
                    ? 'line-through'
                    : 'none',
                  color: todo.completed ? 'gray' : 'black'
                }}>
                  {todo.text}
                </span>

                <button
                  onClick={() => handleCompleteToggle(todo.id)}
                >
                  {todo.completed ? 'Incomplete' : 'Complete'}
                </button>

                <button
                  onClick={() => handleEdit(todo)}
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(todo.id)}
                >
                  Delete
                </button>
              </>
            )}

          </li>
        ))}
      </ul>}
    </div>
  );
}
