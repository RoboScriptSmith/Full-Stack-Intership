const ALLOWED_STATUSES = new Set(["open", "in_progress", "done"]);
const ALLOWED_PRIORITIES = new Set(["low", "medium", "high"]);

function validateCreateTask(payload) {
  if (!payload || typeof payload !== "object") {
    throw new Error("Request body must be a JSON object.");
  }
  const title = String(payload.title || "").trim();
  if (title.length < 3 || title.length > 120) {
    throw new Error("Task title must be between 3 and 120 characters.");
  }
  const description = String(payload.description || "").trim().slice(0, 500);
  const priority = String(payload.priority || "medium").trim().toLowerCase();
  if (!ALLOWED_PRIORITIES.has(priority)) {
    throw new Error("Priority must be one of: low, medium, high.");
  }
  const status = String(payload.status || "open").trim().toLowerCase();
  if (!ALLOWED_STATUSES.has(status)) {
    throw new Error("Status must be one of: open, in_progress, done.");
  }
  const assignee = String(payload.assignee || "Unassigned").trim().slice(0, 60) || "Unassigned";

  return { title, description, priority, status, assignee };
}

function validatePatchTask(payload) {
  if (!payload || typeof payload !== "object") {
    throw new Error("Update payload must be a JSON object.");
  }
  const updates = {};
  if (payload.title !== undefined) {
    const title = String(payload.title).trim();
    if (title.length < 3 || title.length > 120) {
      throw new Error("Task title must be between 3 and 120 characters.");
    }
    updates.title = title;
  }
  if (payload.description !== undefined) {
    updates.description = String(payload.description).trim().slice(0, 500);
  }
  if (payload.priority !== undefined) {
    const priority = String(payload.priority).trim().toLowerCase();
    if (!ALLOWED_PRIORITIES.has(priority)) {
      throw new Error("Priority must be one of: low, medium, high.");
    }
    updates.priority = priority;
  }
  if (payload.status !== undefined) {
    const status = String(payload.status).trim().toLowerCase();
    if (!ALLOWED_STATUSES.has(status)) {
      throw new Error("Status must be one of: open, in_progress, done.");
    }
    updates.status = status;
  }
  if (payload.assignee !== undefined) {
    updates.assignee = String(payload.assignee).trim().slice(0, 60) || "Unassigned";
  }
  if (Object.keys(updates).length === 0) {
    throw new Error("Provide at least one updatable field.");
  }
  return updates;
}

module.exports = {
  ALLOWED_STATUSES,
  ALLOWED_PRIORITIES,
  validateCreateTask,
  validatePatchTask,
};
