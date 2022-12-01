const { EventEmitter } = require("node:events");

class TaskNotifier extends EventEmitter {
  dispatch(taskTitle, status = "created") {
    const payload = { taskTitle, status, timestamp: new Date().toISOString() };
    this.emit("task:updated", payload);
    return payload;
  }
}

module.exports = { TaskNotifier };
