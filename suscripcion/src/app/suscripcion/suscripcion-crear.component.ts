import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SuscripcionService, Suscripcion, } from './suscripcion.service';

@Component({
  selector: 'app-suscripcion-crear',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
<h2 class="mb-4">➕ Crear suscripcion</h2>
<form (ngSubmit)="guardar()">
  <div class="mb-3">
        <label class="form-label">id usuario</label>
        <input type="number" [(ngModel)]="suscripcion.usuarioid" name="usuarioid" class="form-control" required>
      </div>

      <div class="mb-3">
        <label class="form-label">plan</label>
        <input type="text" [(ngModel)]="suscripcion.plan" name="plan" class="form-control" required>
      </div>

      <div class="mb-3">
        <label class="form-label">fecha de inicio</label>
        <input type="date" [(ngModel)]="suscripcion.fechaInicio" name="fechainicio" class="form-control" required>
      </div>

      <div class="mb-3">
        <label class="form-label">fecha de fin</label>
        <input type="date" [(ngModel)]="suscripcion.fechaFin" name="fechafin" class="form-control" required>
      </div>
     <div class="mb-3">
        <label class="form-label">activa</label>
        <input type="boolean" [(ngModel)]="suscripcion.activa" name="activa" class="form-control" required>
      </div>
  
  <button type="submit" class="btn btn-primary">Guardar</button>
</form>
<a routerLink="" class="btn btn-link mt-3">🔙 Volver a la lista</a>
  `
})
export class suscripcionCrearComponent {
  suscripcion: Suscripcion = { usuarioid: 0, plan: '', fechaInicio: new Date(), fechaFin: new Date(), activa: false };

  constructor(private service: SuscripcionService, private router: Router) { }

  guardar() {
    this.service.crear(this.suscripcion).subscribe({
      next: () => {
        alert('suscripcion creada ✅');
        this.router.navigate(['']);
      },
      error: () => alert('Error al crear el producto ❌')
    });

  }

}
