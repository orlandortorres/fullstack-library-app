// Recurso /api/bitacora  -  solo lectura de la coleccion "bitacora" de MongoDB.
const express = require("express");
const { obtenerDb } = require("../db/mongo");

const router = express.Router();

// GET /api/bitacora  -> los 50 eventos mas recientes
router.get("/", async (req, res) => {
  try {
    const eventos = await obtenerDb().collection("bitacora")
      .find()
      .sort({ fecha: -1 })
      .limit(50)
      .toArray();
    res.json(eventos);
  } catch (error) {
    res.status(500).json({ error: "Error al consultar la bitácora" });
  }
});

module.exports = router;
