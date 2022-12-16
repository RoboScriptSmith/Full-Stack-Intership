const mongoose = require("mongoose");
const mysql = require("mysql");

const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/internship_demo";
const mysqlConfig = {
  host: process.env.MYSQL_HOST || "localhost",
  user: process.env.MYSQL_USER || "intern_user",
  password: process.env.MYSQL_PASSWORD || "",
  database: process.env.MYSQL_DB || "internship_db",
};

function createMySqlConnection() {
  return mysql.createConnection(mysqlConfig);
}

async function connectMongo() {
  return mongoose.connect(mongoUri);
}

module.exports = { createMySqlConnection, connectMongo, mongoUri, mysqlConfig };
