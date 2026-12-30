import { useEffect, useState } from "react";
import { addTodo, deleteTodo, getHealth, getTodos, toggleTodo } from "./api.js";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("checking");
  const [error, setError] = useState("");

  // Runs an API call, then reloads the list so it always matches the database.
  async function run(action) {
    try {
      if (action) await action();
      setTodos(await getTodos());
      setError("");
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  useEffect(() => {
    getHealth()
      .then((data) => setStatus(data.status))
      .catch(() => setStatus("offline"));
    run();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) return;
    if (await run(() => addTodo(title))) setTitle("");
  }

  return (
    <main>
      <h1>Lab 10 Todos</h1>
      <p className="student">Marawan Ayman Khattab - 24P0364</p>
      <p>
        Backend status: <strong className={status}>{status}</strong>
      </p>

      <form onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Add a todo"
          aria-label="Todo title"
        />
        <button type="submit">Add</button>
      </form>

      {error && <p className="error">{error}</p>}
      {!error && todos.length === 0 && <p>No todos yet.</p>}

      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            <label className={todo.done ? "done" : ""}>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => run(() => toggleTodo(todo._id))}
              />
              {todo.title}
            </label>
            <button type="button" onClick={() => run(() => deleteTodo(todo._id))}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
