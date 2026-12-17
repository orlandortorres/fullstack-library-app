import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Libro, Resena, EventoBitacora } from '../modelos';

// Servicio único que concentra todas las peticiones a la API REST.
@Injectable({ providedIn: 'root' })
export class BibliotecaService {
  private http = inject(HttpClient);
  private api = 'http://localhost:3000/api';

  // ---------- Libros (MySQL) ----------
  obtenerLibros(): Observable<Libro[]> {
    return this.http.get<Libro[]>(`${this.api}/libros`);
  }

  obtenerLibro(id: number): Observable<Libro> {
    return this.http.get<Libro>(`${this.api}/libros/${id}`);
  }

  crearLibro(libro: Libro): Observable<Libro> {
    return this.http.post<Libro>(`${this.api}/libros`, libro);
  }

  actualizarLibro(id: number, libro: Libro): Observable<Libro> {
    return this.http.put<Libro>(`${this.api}/libros/${id}`, libro);
  }

  eliminarLibro(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/libros/${id}`);
  }

  // ---------- Reseñas (MongoDB) ----------
  obtenerResenas(libroId: number): Observable<Resena[]> {
    return this.http.get<Resena[]>(`${this.api}/resenas?libro_id=${libroId}`);
  }

  crearResena(resena: Resena): Observable<Resena> {
    return this.http.post<Resena>(`${this.api}/resenas`, resena);
  }

  eliminarResena(id: string): Observable<void> {
    return this.http.delete<void>(`${this.api}/resenas/${id}`);
  }

  // ---------- Bitácora (MongoDB) ----------
  obtenerBitacora(): Observable<EventoBitacora[]> {
    return this.http.get<EventoBitacora[]>(`${this.api}/bitacora`);
  }
}
