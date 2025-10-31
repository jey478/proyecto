// main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { InventarioComponent } from './app/suscripcion/suscripcion.component';
import { INVENTARIO_ROUTES } from './app/suscripcion/suscripcion.routes';

bootstrapApplication(InventarioComponent, {
  providers: [
    provideRouter(INVENTARIO_ROUTES),
    provideHttpClient(),
  ],
}).catch(err => console.error(err));
