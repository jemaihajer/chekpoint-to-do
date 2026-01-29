// Todo App - Vanilla JavaScript

// State management
let todos = [];
let currentFilter = "all";

// DOM Elements
const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const filterBtns = document.querySelectorAll(".filter-btn");
const taskCount = document.getElementById("taskCount");

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  loadTodos();
  renderTodos();
  updateTaskCount();
});

// Event Listeners
addBtn.addEventListener("click", addTodo);
todoInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTodo();
  }
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTodos();
  });
});

// Add new todo
function addTodo() {
  const text = todoInput.value.trim();

  if (text === "") {
    todoInput.focus();
    return;
  }

  const todo = {
    id: Date.now(),
    text: text,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  todos.push(todo);
  todoInput.value = "";
  todoInput.focus();

  saveTodos();
  renderTodos();
  updateTaskCount();
}

// Toggle todo completion
function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );

  saveTodos();
  renderTodos();
  updateTaskCount();
}

// Delete todo
function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);

  saveTodos();
  renderTodos();
  updateTaskCount();
}

// Render todos based on current filter
function renderTodos() {
  const filteredTodos = getFilteredTodos();

  if (filteredTodos.length === 0) {
    todoList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📭</div>
                <p>${getEmptyStateMessage()}</p>
            </div>
        `;
    return;
  }

  todoList.innerHTML = filteredTodos
    .map(
      (todo) => `
        <li class="todo-item ${todo.completed ? "completed" : ""}" data-id="${
        todo.id
      }">
            <input 
                type="checkbox" 
                class="todo-checkbox" 
                ${todo.completed ? "checked" : ""}
                onchange="toggleTodo(${todo.id})"
            >
            <span class="todo-text">${escapeHtml(todo.text)}</span>
            <button class="delete-btn" onclick="deleteTodo(${
              todo.id
            })">Delete</button>
        </li>
    `
    )
    .join("");
}

// Get filtered todos based on current filter
function getFilteredTodos() {
  switch (currentFilter) {
    case "active":
      return todos.filter((todo) => !todo.completed);
    case "completed":
      return todos.filter((todo) => todo.completed);
    default:
      return todos;
  }
}

// Get empty state message based on filter
function getEmptyStateMessage() {
  switch (currentFilter) {
    case "active":
      return "No active tasks. Great job!";
    case "completed":
      return "No completed tasks yet.";
    default:
      return "No tasks yet. Add one above!";
  }
}

// Update task count
function updateTaskCount() {
  const activeTasks = todos.filter((todo) => !todo.completed).length;
  taskCount.textContent = `${activeTasks} ${
    activeTasks === 1 ? "task" : "tasks"
  } remaining`;
}

// LocalStorage functions
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos() {
  const stored = localStorage.getItem("todos");
  if (stored) {
    todos = JSON.parse(stored);
  }
}

// Utility function to escape HTML and prevent XSS
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
