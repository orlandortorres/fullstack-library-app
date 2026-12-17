// =============================================================
// COMP 2053 - Proyecto biblioteca
// Script de MongoDB: crea las colecciones resenas y bitacora.
// En MongoDB Compass: boton "Open MongoDB shell" (>_ MONGOSH).
// Ejecute UNA linea a la vez presionando Enter despues de cada una.
// =============================================================

use biblioteca

db.resenas.drop()

db.bitacora.drop()

db.resenas.insertOne({ libro_id: 1, socio: "Ana Rivera", calificacion: 5, comentario: "Excelente libro. Te abre la mente a cómo funciona la economía y a las realidades de las proclamaciones de estos sistemas envuelta en un cuento de ficción. Ingeniosa manera de escribir un libro el cual el tema se habla siempre en no-ficción.", fecha: new Date() })

db.resenas.insertOne({ libro_id: 1, socio: "Luis Ortiz", calificacion: 4, comentario: "Buen libro, algo largo.", fecha: new Date() })

db.resenas.insertOne({ libro_id: 3, socio: "Carmen Diaz", calificacion: 5, comentario: "Muy buen libro. Te hace ver el presente y te hace realizar que se está perdiendo la cualidad de pensar a largo plazo.", fecha: new Date() })

db.bitacora.insertOne({ accion: "INICIAR", entidad: "sistema", entidad_id: null, detalle: "Datos de prueba cargados", fecha: new Date() })

db.resenas.find()
