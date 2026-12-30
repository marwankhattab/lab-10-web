const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(path, options) {
  const res = await fetch(`${API}${path}`, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

export const getHealth = () => request("/api/health");
export const getTodos = () => request("/api/todos");
export const addTodo = (title) =>
  request("/api/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
export const toggleTodo = (id) => request(`/api/todos/${id}`, { method: "PATCH" });
export const deleteTodo = (id) => request(`/api/todos/${id}`, { method: "DELETE" });
