// Conexion a MongoDB con el controlador oficial (Leccion 10).
const { MongoClient } = require("mongodb");
const config = require("../config");

const cliente = new MongoClient(config.mongo.uri);
let db = null;

async function conectarMongo() {
  await cliente.connect();
  db = cliente.db(config.mongo.baseDatos);
  console.log("Conectado a MongoDB:", config.mongo.baseDatos);
}

function obtenerDb() {
  if (!db) {
    throw new Error("MongoDB no está conectado");
  }
  return db;
}

module.exports = { conectarMongo, obtenerDb };
