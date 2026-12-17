// Recurso /api/libros  -  CRUD completo sobre la tabla libros de MySQL.
const express = require("express");
const pool = require("../db/mysql");
const { obtenerDb } = require("../db/mongo");
const { registrarEvento } = require("../utils/bitacora");

const router = express.Router();

// Valida los datos que llegan en el cuerpo de la peticion
function validarLibro(body) {
  const { titulo, anio, existencia } = body;
  if (!titulo || titulo.trim() === "") return "El titulo es obligatorio";
  if (anio === undefined || isNaN(anio) || Number(anio) < 0) return "El anio no es válido";
  if (existencia !== undefined && (isNaN(existencia) || Number(existencia) < 0)) return "La existencia no es válida";
  return null;
}

// GET /api/libros  -> lista todos los libros
router.get("/", async (req, res) => {
  try {
    const [filas] = await pool.query("SELECT * FROM libros ORDER BY id");
    res.json(filas);
  } catch (error) {
    res.status(500).json({ error: "Error al consultar los libros" });
  }
});

// GET /api/libros/:id  -> un libro
router.get("/:id", async (req, res) => {
  try {
    const [filas] = await pool.execute("SELECT * FROM libros WHERE id = ?", [req.params.id]);
    if (filas.length === 0) {
      return res.status(404).json({ error: "Libro no encontrado" });
    }
    res.json(filas[0]);
  } catch (error) {
    res.status(500).json({ error: "Error al consultar el libro" });
  }
});

// POST /api/libros  -> crea un libro
router.post("/", async (req, res) => {
  const mensaje = validarLibro(req.body);
  if (mensaje) return res.status(400).json({ error: mensaje });

  const { titulo, autor = "", anio, existencia = 0 } = req.body;
  try {
    const [resultado] = await pool.execute(
      "INSERT INTO libros (titulo, autor, anio, existencia) VALUES (?, ?, ?, ?)",
      [titulo, autor, anio, existencia]
    );
    const nuevo = { id: resultado.insertId, titulo, autor, anio: Number(anio), existencia: Number(existencia) };
    await registrarEvento("CREAR", "libro", nuevo.id, `Se creó el libro "${titulo}"`);
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(500).json({ error: "No se pudo crear el libro" });
  }
});

// PUT /api/libros/:id  -> actualiza un libro
router.put("/:id", async (req, res) => {
  const mensaje = validarLibro(req.body);
  if (mensaje) return res.status(400).json({ error: mensaje });

  const { titulo, autor = "", anio, existencia = 0 } = req.body;
  try {
    const [resultado] = await pool.execute(
      "UPDATE libros SET titulo = ?, autor = ?, anio = ?, existencia = ? WHERE id = ?",
      [titulo, autor, anio, existencia, req.params.id]
    );
    if (resultado.affectedRows === 0) {
      return res.status(404).json({ error: "Libro no encontrado" });
    }
    await registrarEvento("ACTUALIZAR", "libro", Number(req.params.id), `Se actualizó el libro "${titulo}"`);
    res.json({ id: Number(req.params.id), titulo, autor, anio: Number(anio), existencia: Number(existencia) });
  } catch (error) {
    res.status(500).json({ error: "No se pudo actualizar el libro" });
  }
});

// DELETE /api/libros/:id  -> elimina un libro y sus reseñas
router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  try {
    const [resultado] = await pool.execute("DELETE FROM libros WHERE id = ?", [id]);
    if (resultado.affectedRows === 0) {
      return res.status(404).json({ error: "Libro no encontrado" });
    }
    // Las reseñas viven en MongoDB: se eliminan las que apuntan a este libro
    await obtenerDb().collection("resenas").deleteMany({ libro_id: id });
    await registrarEvento("ELIMINAR", "libro", id, `Se eliminó el libro con id ${id}`);
    res.status(204).end();
  } catch (error) {
    // La llave foranea de prestamos impide borrar un libro que ya se presto
    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      return res.status(409).json({ error: "No se puede eliminar: el libro tiene prestamos registrados" });
    }
    res.status(500).json({ error: "No se pudo eliminar el libro" });
  }
});

module.exports = router;
