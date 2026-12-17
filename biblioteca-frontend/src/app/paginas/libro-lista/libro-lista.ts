import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BibliotecaService } from '../../servicios/biblioteca.service';
import { Libro } from '../../modelos';

@Component({
  selector: 'app-libro-lista',
  imports: [RouterLink],
  templateUrl: './libro-lista.html'
})
export class LibroLista implements OnInit {
  private biblioteca = inject(BibliotecaService);

  // signal(): al cambiar su valor, Angular actualiza la vista automáticamente
  libros = signal<Libro[]>([]);
  mensaje = signal('');

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.biblioteca.obtenerLibros().subscribe({
      next: (datos) => this.libros.set(datos),
      error: () => this.mensaje.set('No se pudo conectar con la API. ¿Está corriendo el back-end en el puerto 3000?')
    });
  }

  eliminar(libro: Libro): void {
    if (!confirm(`¿Desea eliminar el libro "${libro.titulo}"?`)) {
      return;
    }
    this.biblioteca.eliminarLibro(libro.id!).subscribe({
      next: () => this.cargar(),
      error: (e) => this.mensaje.set(e.error?.error ?? 'No se pudo eliminar el libro')
    });
  }
}
