const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Todo = require("./models/Todo");

const app = express();

// CLIENT_URL is the address of the React frontend. If it is not set, every origin is allowed.
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// The todo routes need MongoDB, so answer 503 when it is not connected.
function requireDatabase(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ error: "Database is not connected" });
  }
  next();
}

app.get("/api/todos", requireDatabase, async (req, res) => {
  const todos = await Todo.find().sort({ createdAt: -1 });
  res.json(todos);
});

function requireTitle(req, res, next) {
  const title = req.body?.title;
  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "Title is required" });
  }
  next();
}

app.post("/api/todos", requireTitle, requireDatabase, async (req, res) => {
  const todo = await Todo.create({ title: req.body.title });
  res.status(201).json(todo);
});

function requireValidId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "Invalid todo id" });
  }
  next();
}

app.patch("/api/todos/:id", requireValidId, requireDatabase, async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  todo.done = !todo.done;
  await todo.save();
  res.json(todo);
});

app.delete("/api/todos/:id", requireValidId, requireDatabase, async (req, res) => {
  const todo = await Todo.findByIdAndDelete(req.params.id);
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.json({ message: "Todo deleted" });
});

module.exports = app;
