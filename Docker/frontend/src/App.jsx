
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all todos
  const fetchTodos = async () => {
    try {
      const response = await fetch(`${API_URL}/todos`);

      if (!response.ok) {
        throw new Error("Failed to fetch todos");
      }

      const data = await response.json();
      setTodos(data.todos);
      setError("");
    } catch (err) {
      setError("Cannot connect to backend. Is FastAPI running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Add todo
  const addTodo = async (e) => {
    e.preventDefault();

    if (!newTodo.trim()) return;

    try {
      const response = await fetch(`${API_URL}/todos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ todo: newTodo }),
      });

      if (!response.ok) throw new Error("Failed to add todo");

      setNewTodo("");
      await fetchTodos();
    } catch (err) {
      setError("Could not add todo");
    }
  };

  // Delete todo
  const deleteTodo = async (index) => {
    try {
      const response = await fetch(`${API_URL}/todos/${index}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete todo");

      await fetchTodos();
    } catch (err) {
      setError("Could not delete todo");
    }
  };

  return (
    <div className="container">
      <div className="todo-card">
        <h1>My Todo App</h1>
        <p className="subtitle">Stay organized. Get things done.</p>

        <form onSubmit={addTodo}>
          <input
            type="text"
            placeholder="Enter a new todo..."
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
          />
          <button type="submit">Add</button>
        </form>

        {error && <p className="error">{error}</p>}

        {loading ? (
          <p>Loading todos...</p>
        ) : (
          <div className="todo-list">
            {todos.length === 0 ? (
              <p>No todos yet. Add one!</p>
            ) : (
              todos.map((todo, index) => (
                <div className="todo-item" key={index}>
                  <span>{todo}</span>
                  <button
                    className="delete-btn"
                    onClick={() => deleteTodo(index)}
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
