/**
 * Replaces legacy `domain` usage with structured async/await error boundaries.
 */
async function safeExecute(taskName, fn) {
  try {
    const result = await fn();
    return { ok: true, task: taskName, result };
  } catch (err) {
    return { ok: false, task: taskName, error: err.message };
  }
}

module.exports = { safeExecute };
