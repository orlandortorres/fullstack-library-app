// Recurso /api/resenas  -  coleccion "resenas" de MongoDB.
// Cada reseña guarda en libro_id el id del libro en MySQL.
const express = require("express");
const { ObjectId } = require("mongodb");
const pool = require("../db/mysql");
const { obtenerDb } = require("../db/mongo");
const { registrarEvento } = require("../utils/bitacora");

const router = express.Router();

// GET /api/resenas?libro_id=1  -> reseñas de un libro (o todas)
router.get("/", async (req, res) => {
  try {
    const filtro = {};
    if (req.query.libro_id) {
      filtro.libro_id = Number(req.query.libro_id);
    }
    const resenas = await obtenerDb().collection("resenas")
      .find(filtro)
      .sort({ fecha: -1 })
      .toArray();
    res.json(resenas);
  } catch (error) {
    res.status(500).json({ error: "Error al consultar las reseñas" });
  }
});

// POST /api/resenas  -> crea una reseña (combina MySQL y MongoDB)
router.post("/", async (req, res) => {
  const { libro_id, socio, calificacion, comentario } = req.body;

  if (!libro_id || !socio || !comentario) {
    return res.status(400).json({ error: "Faltan datos obligatorios" });
  }
  const estrellas = Number(calificacion);
  if (!Number.isInteger(estrellas) || estrellas < 1 || estrellas > 5) {
    return res.status(400).json({ error: "La calificación debe ser de 1 a 5" });
  }

  try {
    // 1. Verificar en MySQL que el libro exista
    const [filas] = await pool.execute("SELECT id FROM libros WHERE id = ?", [libro_id]);
    if (filas.length === 0) {
      return res.status(404).json({ error: "El libro no existe" });
    }

    // 2. Guardar la reseña en MongoDB
    const nueva = {
      libro_id: Number(libro_id),
      socio,
      calificacion: estrellas,
      comentario,
      fecha: new Date()
    };
    const resultado = await obtenerDb().collection("resenas").insertOne(nueva);

    // 3. Registrar el evento en la bitacora
    await registrarEvento("CREAR", "resena", resultado.insertedId.toString(),
      `Reseña de ${socio} para el libro ${libro_id}`);

    res.status(201).json({ _id: resultado.insertedId, ...nueva });
  } catch (error) {
    res.status(500).json({ error: "No se pudo crear la reseña" });
  }
});

// DELETE /api/resenas/:id  -> elimina una reseña
router.delete("/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: "Identificador no válido" });
  }
  try {
    const resultado = await obtenerDb().collection("resenas")
      .deleteOne({ _id: new ObjectId(req.params.id) });
    if (resultado.deletedCount === 0) {
      return res.status(404).json({ error: "Reseña no encontrada" });
    }
    await registrarEvento("ELIMINAR", "resena", req.params.id, "Se eliminó una reseña");
    res.status(204).end();
  } catch (error) {
    res.status(500).json({ error: "No se pudo eliminar la reseña" });
  }
});

module.exports = router;
