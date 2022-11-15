const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");

function runFileWorkflow(tempDir) {
  const filePath = path.join(tempDir, "internship-notes.txt");
  fs.writeFileSync(filePath, "Day 1: Setup Node.js environment\n", "utf8");
  fs.appendFileSync(filePath, "Day 2: Practiced fs module CRUD operations\n", "utf8");
  const content = fs.readFileSync(filePath, "utf8");
  fs.unlinkSync(filePath);
  return content;
}

if (require.main === module) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "mod04-"));
  console.log(runFileWorkflow(tmp));
  fs.rmSync(tmp, { recursive: true, force: true });
}

module.exports = { runFileWorkflow };
