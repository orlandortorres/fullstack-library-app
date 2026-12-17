import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),   // habilita las rutas de la aplicación
    provideHttpClient()      // habilita HttpClient para consumir la API
  ]
};
