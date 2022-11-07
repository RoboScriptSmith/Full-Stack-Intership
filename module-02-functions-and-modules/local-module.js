/**
 * Custom reusable helper module created in Module 02.
 */
function greetIntern(name, role = "Full-Stack Intern") {
  const cleanName = (name || "Guest").trim();
  return `Hello, ${cleanName}! Role: ${role}`;
}

const add = (a, b) => Number(a) + Number(b);
const multiply = (a, b) => Number(a) * Number(b);

function formatModuleTag(moduleNumber, topic) {
  const padded = String(moduleNumber).padStart(2, "0");
  return `module-${padded}: ${String(topic || "").trim()}`;
}

module.exports = {
  greetIntern,
  add,
  multiply,
  formatModuleTag,
};
