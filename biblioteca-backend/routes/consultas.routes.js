// Recursos de solo lectura sobre socios y prestamos (MySQL).
// Sirven como punto de partida para extender el proyecto.
const express = require("express");
const pool = require("../db/mysql");

const router = express.Router();

// GET /api/socios
router.get("/socios", async (req, res) => {
  try {
    const [filas] = await pool.query("SELECT * FROM socios ORDER BY nombre");
    res.json(filas);
  } catch (error) {
    res.status(500).json({ error: "Error al consultar los socios" });
  }
});

// GET /api/prestamos  -> prestamos con el nombre del socio y del libro (JOIN)
router.get("/prestamos", async (req, res) => {
  try {
    const [filas] = await pool.query(`
      SELECT p.id, p.fecha_prestamo,
             s.nombre AS socio, l.titulo AS libro
      FROM prestamos p
      JOIN socios  s  ON s.id  = p.socio_id
      JOIN libros l ON l.id = p.libro_id
      ORDER BY p.fecha_prestamo DESC`);
    res.json(filas);
  } catch (error) {
    res.status(500).json({ error: "Error al consultar los prestamos" });
  }
});

module.exports = router;
