const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "orders_api",
  password: "senha", //senha modificada para segurança
  port: 5432,
});

module.exports = pool;