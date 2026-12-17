import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BibliotecaService } from '../../servicios/biblioteca.service';
import { Libro } from '../../modelos';

// Un mismo componente sirve para crear (/libros/nuevo)
// y para editar (/libros/:id/editar).
@Component({
  selector: 'app-libro-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './libro-form.html'
})
export class LibroForm implements OnInit {
  private biblioteca = inject(BibliotecaService);
  private ruta = inject(ActivatedRoute);
  private router = inject(Router);

libro: Libro = { titulo: '', autor: '', anio: 0, existencia: 0 };
  id: number | null = null;
  listo = signal(false);
  mensaje = signal('');

  ngOnInit(): void {
    const parametro = this.ruta.snapshot.paramMap.get('id');
    if (parametro) {
      // Modo edición: se cargan los datos actuales del libro
      this.id = Number(parametro);
      this.biblioteca.obtenerLibro(this.id).subscribe({
        next: (datos) => {
          this.libro = datos;
          this.listo.set(true);
        },
        error: () => this.mensaje.set('No se encontró el libro')
      });
    } else {
      this.listo.set(true);   // Modo creación: el formulario comienza vacío
    }
  }

  guardar(): void {
    const peticion = this.id
      ? this.biblioteca.actualizarLibro(this.id, this.libro)
      : this.biblioteca.crearLibro(this.libro);

    peticion.subscribe({
      next: () => this.router.navigate(['/libros']),
      error: (e) => this.mensaje.set(e.error?.error ?? 'No se pudo guardar el libro')
    });
  }
}
