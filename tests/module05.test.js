const test = require("node:test");
const assert = require("node:assert/strict");
const { concatBuffers, sliceUtf8, xorEncode } = require("../module-05-buffers/buffer-utils");

test("module-05 buffer concatenation, slicing, and symmetric XOR encoding", () => {
  const combined = concatBuffers(["Node", "-", "Intern"]);
  assert.equal(sliceUtf8(combined, 0, 4), "Node");
  const encoded = xorEncode(combined, 0x15);
  const decoded = xorEncode(encoded, 0x15);
  assert.equal(decoded.toString("utf8"), "Node-Intern");
});
