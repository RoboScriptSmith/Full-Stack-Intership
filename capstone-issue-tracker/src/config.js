const path = require("node:path");

const DEFAULT_PORT = Number(process.env.PORT || 3030);
const DATA_DIR = path.resolve(__dirname, "..", "data");
const DEFAULT_DB_FILE = path.join(DATA_DIR, "tasks.runtime.json");
const SEED_DB_FILE = path.join(DATA_DIR, "tasks.seed.json");
const PUBLIC_DIR = path.resolve(__dirname, "..", "public");

module.exports = {
  DEFAULT_PORT,
  DATA_DIR,
  DEFAULT_DB_FILE,
  SEED_DB_FILE,
  PUBLIC_DIR,
};
