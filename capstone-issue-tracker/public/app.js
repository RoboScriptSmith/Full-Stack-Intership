const taskListEl = document.getElementById("task-list");
const formEl = document.getElementById("task-form");

async function loadTasks() {
  const res = await fetch("/api/tasks");
  const data = await res.json();
  renderTasks(data.tasks || []);
}

function renderTasks(tasks) {
  taskListEl.innerHTML = "";
  for (const task of tasks) {
    const item = document.createElement("article");
    item.className = "task-item";
    item.innerHTML = `
      <div>
        <strong>${task.title}</strong>
        <p>${task.description || ""}</p>
        <span class="badge ${task.priority}">${task.priority}</span>
        <span class="badge">${task.status}</span>
      </div>
      <div>
        <button data-delete="${task.id}">Delete</button>
      </div>
    `;
    item.querySelector("[data-delete]").addEventListener("click", async () => {
      await fetch(`/api/tasks/${task.id}`, { method: "DELETE" });
      loadTasks();
    });
    taskListEl.appendChild(item);
  }
}

formEl.addEventListener("submit", async (e) => {
  e.preventDefault();
  await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: document.getElementById("title").value,
      description: document.getElementById("description").value,
      priority: document.getElementById("priority").value,
      assignee: document.getElementById("assignee").value,
    }),
  });
  formEl.reset();
  loadTasks();
});

loadTasks();
