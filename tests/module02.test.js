const test = require("node:test");
const assert = require("node:assert/strict");
const { greetIntern, add, multiply, formatModuleTag } = require("../module-02-functions-and-modules/local-module");
const { stringsToUpperBuffer, bufferToArray } = require("../module-02-functions-and-modules/buffers-strings");

test("module-02 exports clean greeting and arithmetic helpers", () => {
  assert.equal(greetIntern("Aditya"), "Hello, Aditya! Role: Full-Stack Intern");
  assert.equal(add(12, 8), 20);
  assert.equal(multiply(4, 5), 20);
  assert.equal(formatModuleTag(2, "Modules"), "module-02: Modules");
});

test("module-02 converts strings to buffer and back", () => {
  const buf = stringsToUpperBuffer(["node", "express", "sql"]);
  assert.deepEqual(bufferToArray(buf), ["NODE", "EXPRESS", "SQL"]);
});
