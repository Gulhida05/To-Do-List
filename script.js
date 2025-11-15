const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");
const themeToggle = document.getElementById("themeToggle");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let theme = localStorage.getItem("theme") || "light";
document.documentElement.setAttribute("data-theme", theme);

// Saqlash funksiyasi
function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
  render();
}

// Render qilish
function render() {
  list.innerHTML = "";
  todos.forEach((todo) => {
    const li = document.createElement("li");
    if (todo.done) li.classList.add("done");

    const text = document.createElement("span");
    text.textContent = todo.text;
    text.addEventListener("click", () => {
      todo.done = !todo.done;
      save();
    });

    const actions = document.createElement("div");
    actions.classList.add("actions");

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    editBtn.classList.add("edit");
    editBtn.addEventListener("click", () => editTask(todo.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.classList.add("delete");
    deleteBtn.addEventListener("click", () => {
      todos = todos.filter((t) => t.id !== todo.id);
      save();
    });

    actions.append(editBtn, deleteBtn);
    li.append(text, actions);
    list.appendChild(li);
  });
}

// Tahrirlash
function editTask(id) {
  const todo = todos.find((t) => t.id === id);
  const newText = prompt("Yangi matn kiriting:", todo.text);
  if (newText !== null && newText.trim() !== "") {
    todo.text = newText.trim();
    save();
  }
}

// Qo‘shish
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text === "") return;
  todos.push({ id: Date.now(), text, done: false });
  input.value = "";
  save();
});

// Light / Dark mode
themeToggle.addEventListener("click", () => {
  theme = theme === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
});

// Dastlabki render
render();
