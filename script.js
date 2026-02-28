const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const clearAllBtn = document.getElementById("clearAllBtn");

// Local storage se tasks load karna
let tasks = JSON.parse(localStorage.getItem("my_tasks")) || [];

// Page load hone par tasks dikhana
window.onload = () => renderTasks();

// Tasks ko DOM mein display karne ka main function
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    // Task text aur completed status
    li.innerHTML = `
            <span class="${task.done ? "completed" : ""}" onclick="toggleTask(${index})">
                ${task.text}
            </span>
            <div class="task-buttons">
                <button class="edit-btn" onclick="editTask(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
            </div>
        `;
    taskList.appendChild(li);
  });
  // Storage update karna
  localStorage.setItem("my_tasks", JSON.stringify(tasks));
}

// Task 1: Naya task add karna
addTaskBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text === "") {
    alert("Please enter a task!"); // Empty check
    return;
  }
  tasks.push({ text: text, done: false });
  taskInput.value = "";
  renderTasks();
});

// Task 2: Task complete mark karna
window.toggleTask = (index) => {
  tasks[index].done = !tasks[index].done; //
  renderTasks();
};

// Task 3: Task delete karna
window.deleteTask = (index) => {
  tasks.splice(index, 1); // Array se remove karna
  renderTasks();
};

// Task 4: Task edit karna
window.editTask = (index) => {
  const newText = prompt("Update your task:", tasks[index].text);
  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText.trim();
    renderTasks();
  }
};

// Task 6: Sab kuch clear karna
clearAllBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to delete all tasks?")) {
    tasks = [];
    localStorage.clear(); // [cite: 508]
    renderTasks();
  }
});
