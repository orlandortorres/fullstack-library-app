// Interfaces que describen los datos que envía y recibe la API.

// Tabla libros (MySQL)
export interface Libro {
  id?: number;
  titulo: string;
  autor: string;
  anio: number;
  existencia: number;
}

// Colección resenas (MongoDB)
export interface Resena {
  _id?: string;
  libro_id: number;
  socio: string;
  calificacion: number;
  comentario: string;
  fecha?: string;
}

// Colección bitacora (MongoDB)
export interface EventoBitacora {
  _id: string;
  accion: string;
  entidad: string;
  entidad_id: number | string | null;
  detalle: string;
  fecha: string;
}
