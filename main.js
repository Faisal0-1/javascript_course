// ===== DOM ELEMENTS =====
const input = document.querySelector("#taskInput");
const list = document.querySelector("#list");
const popup = document.querySelector("#popup");
const addBtn = document.querySelector("#addBtn");
const clearBtn = document.querySelector("#clearBtn");

// ===== DATA =====
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ===== POPUP FUNCTION =====
function showPopup(message) {
  popup.textContent = message;
  popup.style.display = "block";
  popup.style.opacity = "1";

  setTimeout(() => {
    popup.style.opacity = "0";
    popup.style.display = "none";
  }, 1500);
}

// ===== RENDER TASKS =====
function renderTasks() {
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${task}</span>
      <button class="deleteBtn">x</button>
    `;

    // delete task using addEventListener
    li.querySelector(".deleteBtn").addEventListener("click", () => {
      tasks.splice(index, 1);
      updateStorage();
      renderTasks();
      showPopup("Task removed");
    });

    list.appendChild(li);
  });
}

// ===== ADD TASK =====
addBtn.addEventListener("click", () => {
  const text = input.value.trim();

  if (text === "") {
    showPopup("Enter a task first!");
    return;
  }

  tasks.push(text);
  input.value = "";

  updateStorage();
  renderTasks();
  showPopup("Task added!");
});

// ===== CLEAR ALL =====
clearBtn.addEventListener("click", () => {
  tasks = [];
  updateStorage();
  renderTasks();
  showPopup("All cleared!");
});

// ===== SAVE =====
function updateStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ===== INITIAL LOAD =====
renderTasks();