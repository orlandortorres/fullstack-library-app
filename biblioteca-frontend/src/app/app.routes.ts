import { Routes } from '@angular/router';
import { LibroLista } from './paginas/libro-lista/libro-lista';
import { LibroForm } from './paginas/libro-form/libro-form';
import { LibroDetalle } from './paginas/libro-detalle/libro-detalle';
import { Bitacora } from './paginas/bitacora/bitacora';

export const routes: Routes = [
  { path: '', redirectTo: 'libros', pathMatch: 'full' },
  { path: 'libros', component: LibroLista },
  { path: 'libros/nuevo', component: LibroForm },
  { path: 'libros/:id', component: LibroDetalle },
  { path: 'libros/:id/editar', component: LibroForm },
  { path: 'bitacora', component: Bitacora },
  { path: '**', redirectTo: 'libros' }
];
