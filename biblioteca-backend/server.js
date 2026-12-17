// Punto de entrada del back-end del proyecto biblioteca.
const express = require("express");
const cors = require("cors");
const config = require("./config");
const pool = require("./db/mysql");
const { conectarMongo } = require("./db/mongo");

const app = express();

// Middleware
app.use(cors());           // permite peticiones desde Angular (localhost:4200)
app.use(express.json());   // convierte el cuerpo JSON en req.body

// Rutas de la API
app.get("/api", (req, res) => {
  res.json({ mensaje: "API de biblioteca funcionando" });
});
app.use("/api/libros", require("./routes/libros.routes"));
app.use("/api/resenas",   require("./routes/resenas.routes"));
app.use("/api/bitacora",  require("./routes/bitacora.routes"));
app.use("/api",           require("./routes/consultas.routes"));

// Cualquier otra ruta responde 404 en JSON
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

// Arranque: primero se verifican ambas bases de datos
async function iniciar() {
  try {
    await pool.query("SELECT 1");
    console.log("Conectado a MySQL:", config.mysql.database);
    await conectarMongo();
    app.listen(config.puerto, () => {
      console.log(`API escuchando en http://localhost:${config.puerto}/api`);
    });
  } catch (error) {
    console.error("No se pudo iniciar el servidor:", error.message);
    process.exit(1);
  }
}

iniciar();
