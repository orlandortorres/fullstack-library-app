// Conexion a MySQL mediante un "pool" de conexiones reutilizables (Leccion 10).
const mysql = require("mysql2/promise");
const config = require("../config");

const pool = mysql.createPool({
  ...config.mysql,
  waitForConnections: true,
  connectionLimit: 10,
  decimalNumbers: true   // devuelve DECIMAL (precio) como numero y no como texto
});

module.exports = pool;
