const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { validateCreateTask, validatePatchTask } = require("./validator");

class TaskStore {
  constructor(dbFilePath, seedFilePath = null) {
    this.dbFilePath = dbFilePath;
    this.seedFilePath = seedFilePath;
    this._ensureInitialized();
  }

  _ensureInitialized() {
    fs.mkdirSync(path.dirname(this.dbFilePath), { recursive: true });
    if (!fs.existsSync(this.dbFilePath)) {
      let initial = [];
      if (this.seedFilePath && fs.existsSync(this.seedFilePath)) {
        initial = JSON.parse(fs.readFileSync(this.seedFilePath, "utf8"));
      }
      this._writeAll(initial);
    }
  }

  _readAll() {
    return JSON.parse(fs.readFileSync(this.dbFilePath, "utf8"));
  }

  _writeAll(tasks) {
    const tmpPath = `${this.dbFilePath}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(tasks, null, 2), "utf8");
    fs.renameSync(tmpPath, this.dbFilePath);
  }

  create(payload) {
    const clean = validateCreateTask(payload);
    const now = new Date().toISOString();
    const task = {
      id: crypto.randomUUID().slice(0, 8),
      ...clean,
      createdAt: now,
      updatedAt: now,
    };
    const tasks = this._readAll();
    tasks.unshift(task);
    this._writeAll(tasks);
    return task;
  }

  list({ status = "", priority = "", q = "" } = {}) {
    const tasks = this._readAll();
    const s = String(status).trim().toLowerCase();
    const p = String(priority).trim().toLowerCase();
    const query = String(q).trim().toLowerCase();
    return tasks.filter((task) => {
      if (s && task.status !== s) return false;
      if (p && task.priority !== p) return false;
      if (query) {
        const haystack = `${task.title} ${task.description} ${task.assignee}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }

  getStats() {
    const tasks = this._readAll();
    const byStatus = { open: 0, in_progress: 0, done: 0 };
    const byPriority = { low: 0, medium: 0, high: 0 };
    for (const task of tasks) {
      if (byStatus[task.status] !== undefined) byStatus[task.status] += 1;
      if (byPriority[task.priority] !== undefined) byPriority[task.priority] += 1;
    }
    return { total: tasks.length, byStatus, byPriority };
  }

  getById(id) {
    return this._readAll().find((t) => t.id === id) || null;
  }

  update(id, payload) {
    const updates = validatePatchTask(payload);
    const tasks = this._readAll();
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    tasks[idx] = {
      ...tasks[idx],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this._writeAll(tasks);
    return tasks[idx];
  }

  remove(id) {
    const tasks = this._readAll();
    const filtered = tasks.filter((t) => t.id !== id);
    if (filtered.length === tasks.length) return false;
    this._writeAll(filtered);
    return true;
  }
}

module.exports = { TaskStore };
