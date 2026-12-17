import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { BibliotecaService } from '../../servicios/biblioteca.service';
import { EventoBitacora } from '../../modelos';

// Muestra los eventos registrados en la colección bitacora (MongoDB).
@Component({
  selector: 'app-bitacora',
  imports: [DatePipe],
  templateUrl: './bitacora.html'
})
export class Bitacora implements OnInit {
  private biblioteca = inject(BibliotecaService);
  eventos = signal<EventoBitacora[]>([]);

  ngOnInit(): void {
    this.biblioteca.obtenerBitacora().subscribe({
      next: (datos) => this.eventos.set(datos)
    });
  }
}
