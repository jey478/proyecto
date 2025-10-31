import { Routes } from '@angular/router';
import { suscripcionListaComponent } from './suscripcion-lista.component';
import { suscripcionCrearComponent } from './suscripcion-crear.component';
import { suscripcionEditarComponent } from './suscripcion-editar.component';
import { suscripcionBorrarComponent } from './suscripcion-borrar.component';
export const suscripcion_ROUTES: Routes = [
  { path: '', component: suscripcionListaComponent },
  { path: 'crear', component: suscripcionCrearComponent },
  { path: 'editar/:id', component: suscripcionEditarComponent },
  { path: 'borrar/:id', component: suscripcionBorrarComponent },
];
