import { Component, OnInit, inject, signal } from '@angular/core';
import {  DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BibliotecaService } from '../../servicios/biblioteca.service';
import { Libro, Resena } from '../../modelos';

// Muestra un libro (MySQL) junto con sus reseñas (MongoDB).
@Component({
  selector: 'app-libro-detalle',
  imports: [ DatePipe, FormsModule, RouterLink],
  templateUrl: './libro-detalle.html'
})
export class LibroDetalle implements OnInit {
  private biblioteca = inject(BibliotecaService);
  private ruta = inject(ActivatedRoute);

  id = 0;
  libro = signal<Libro | null>(null);
  resenas = signal<Resena[]>([]);
  mensaje = signal('');

  // Datos del formulario de nueva reseña
  nueva = { socio: '', calificacion: 5, comentario: '' };
  opciones = [5, 4, 3, 2, 1];

  ngOnInit(): void {
    this.id = Number(this.ruta.snapshot.paramMap.get('id'));
    this.biblioteca.obtenerLibro(this.id).subscribe({
      next: (datos) => this.libro.set(datos),
      error: () => this.mensaje.set('No se encontró el libro')
    });
    this.cargarResenas();
  }

  cargarResenas(): void {
    this.biblioteca.obtenerResenas(this.id).subscribe({
      next: (datos) => this.resenas.set(datos)
    });
  }

  agregarResena(): void {
    const resena: Resena = { libro_id: this.id, ...this.nueva };
    this.biblioteca.crearResena(resena).subscribe({
      next: () => {
        this.nueva = { socio: '', calificacion: 5, comentario: '' };
        this.mensaje.set('');
        this.cargarResenas();
      },
      error: (e) => this.mensaje.set(e.error?.error ?? 'No se pudo guardar la reseña')
    });
  }

  eliminarResena(resena: Resena): void {
    this.biblioteca.eliminarResena(resena._id!).subscribe({
      next: () => this.cargarResenas()
    });
  }

  estrellas(n: number): string {
    return '★'.repeat(n) + '☆'.repeat(5 - n);
  }
}
