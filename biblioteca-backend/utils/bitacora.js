// Registra en la coleccion "bitacora" de MongoDB cada cambio hecho en MySQL.
const { obtenerDb } = require("../db/mongo");

async function registrarEvento(accion, entidad, entidadId, detalle) {
  try {
    await obtenerDb().collection("bitacora").insertOne({
      accion,                 // CREAR, ACTUALIZAR o ELIMINAR
      entidad,                // por ejemplo: "producto" o "resena"
      entidad_id: entidadId,
      detalle,
      fecha: new Date()
    });
  } catch (error) {
    // Un fallo en la bitacora no debe impedir la operacion principal
    console.error("No se pudo registrar en la bitácora:", error.message);
  }
}

module.exports = { registrarEvento };
