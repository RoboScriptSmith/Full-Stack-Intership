const taskListEl = document.getElementById("task-list");
const formEl = document.getElementById("task-form");
const searchEl = document.getElementById("search-input");
const statusFilterEl = document.getElementById("filter-status");
const errEl = document.getElementById("form-error");

function showError(msg) {
  errEl.textContent = msg;
  errEl.hidden = !msg;
}

async function refreshDashboard() {
  const params = new URLSearchParams();
  if (searchEl.value.trim()) params.set("q", searchEl.value.trim());
  if (statusFilterEl.value) params.set("status", statusFilterEl.value);

  const [tasksResp, statsResp] = await Promise.all([
    fetch(`/api/tasks?${params.toString()}`),
    fetch("/api/stats"),
  ]);
  const tasksData = await tasksResp.json();
  const stats = await statsResp.json();

  document.getElementById("stat-total").textContent = stats.total || 0;
  document.getElementById("stat-open").textContent = stats.byStatus?.open || 0;
  document.getElementById("stat-progress").textContent = stats.byStatus?.in_progress || 0;
  document.getElementById("stat-done").textContent = stats.byStatus?.done || 0;
  renderTasks(tasksData.tasks || []);
}

function renderTasks(tasks) {
  taskListEl.innerHTML = "";
  if (!tasks.length) {
    const empty = document.createElement("p");
    empty.textContent = "No tasks match the active filter.";
    taskListEl.appendChild(empty);
    return;
  }
  for (const task of tasks) {
    const item = document.createElement("article");
    item.className = "task-item";

    const info = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = task.title;
    const desc = document.createElement("p");
    desc.textContent = task.description || "No description provided.";
    const meta = document.createElement("div");

    const pBadge = document.createElement("span");
    pBadge.className = `badge ${task.priority}`;
    pBadge.textContent = task.priority;

    const sBadge = document.createElement("span");
    sBadge.className = "badge";
    sBadge.textContent = `${task.status} • ${task.assignee}`;
    meta.append(pBadge, " ", sBadge);
    info.append(title, desc, meta);

    const actions = document.createElement("div");
    const nextStatus = task.status === "open" ? "in_progress" : task.status === "in_progress" ? "done" : "open";
    const advanceBtn = document.createElement("button");
    advanceBtn.textContent = `Move -> ${nextStatus}`;
    advanceBtn.addEventListener("click", async () => {
      await fetch(`/api/tasks/${task.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      refreshDashboard();
    });

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", async () => {
      await fetch(`/api/tasks/${task.id}`, { method: "DELETE" });
      refreshDashboard();
    });
    actions.append(advanceBtn, " ", delBtn);

    item.append(info, actions);
    taskListEl.appendChild(item);
  }
}

formEl.addEventListener("submit", async (e) => {
  e.preventDefault();
  showError("");
  const res = await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: document.getElementById("title").value,
      description: document.getElementById("description").value,
      priority: document.getElementById("priority").value,
      assignee: document.getElementById("assignee").value,
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    showError(data.error || "Could not save task. Check fields and try again.");
    return;
  }
  formEl.reset();
  refreshDashboard();
});

searchEl.addEventListener("input", refreshDashboard);
statusFilterEl.addEventListener("change", refreshDashboard);
refreshDashboard();
