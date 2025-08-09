let todo = JSON.parse(localStorage.getItem("todo")) || [];
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const activeTasks = document.getElementById("activeTasks");
const addButton = document.querySelector(".btn");
const deleteButton = document.getElementById("deleteButton");
const categorySelect = document.getElementById("taskCategory");
const themeToggle = document.getElementById("themeToggle");

document.addEventListener("DOMContentLoaded", () => {
  addButton.addEventListener("click", addTask);
  todoInput.addEventListener("keydown", e => {
    if (e.key === "Enter") addTask();
  });
  deleteButton.addEventListener("click", deleteAllTasks);
  themeToggle.addEventListener("click", toggleTheme);
  displayTasks();
});

function addTask() {
  const newTask = todoInput.value.trim();
  const category = categorySelect.value;
  if (newTask) {
    todo.push({ text: newTask, disabled: false, category });
    saveToLocalStorage();
    todoInput.value = "";
    displayTasks();
  }
}

function displayTasks() {
  todoList.innerHTML = "";
  let completed = 0;

  todo.forEach((item, index) => {
    if (item.disabled) completed++;

    const li = document.createElement("li");
    li.innerHTML = `
      <input type="checkbox" ${item.disabled ? "checked" : ""}>
      <span class="${item.disabled ? "disabled" : ""}">${item.text} (${item.category})</span>
      <button class="update-btn">Update</button>
      <button class="delete-btn">Delete</button>
    `;

    // Toggle complete
    li.querySelector("input").addEventListener("change", () => toggleTask(index));

    // Update task
    li.querySelector(".update-btn").addEventListener("click", () => updateTask(index));

    // Delete single task
    li.querySelector(".delete-btn").addEventListener("click", () => deleteTask(index));

    todoList.appendChild(li);
  });

  totalTasks.textContent = todo.length;
  completedTasks.textContent = completed;
  activeTasks.textContent = todo.length - completed;
}

function toggleTask(index) {
  todo[index].disabled = !todo[index].disabled;
  saveToLocalStorage();
  displayTasks();
}

function updateTask(index) {
  const updatedText = prompt("Update your task:", todo[index].text);
  if (updatedText !== null && updatedText.trim() !== "") {
    todo[index].text = updatedText.trim();
    saveToLocalStorage();
    displayTasks();
  }
}

function deleteTask(index) {
  todo.splice(index, 1);
  saveToLocalStorage();
  displayTasks();
}

function deleteAllTasks() {
  todo = [];
  saveToLocalStorage();
  displayTasks();
}

function saveToLocalStorage() {
  localStorage.setItem("todo", JSON.stringify(todo));
}

function toggleTheme() {
  document.body.classList.toggle("dark-mode");
}
