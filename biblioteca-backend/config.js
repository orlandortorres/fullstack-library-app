// Configuracion de la aplicacion.
// The MySQL password comes from the MYSQL_PASSWORD environment variable (never stored here).
module.exports = {
  puerto: 3000,

  mysql: {
    host: "localhost",
    user: "root",
    password: process.env.MYSQL_PASSWORD || "",
    database: "biblioteca"
  },

  mongo: {
    uri: "mongodb://127.0.0.1:27017",
    baseDatos: "biblioteca"
  }
};
