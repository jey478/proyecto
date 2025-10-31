import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SuscripcionService, Suscripcion } from './suscripcion.service';

@Component({
  selector: 'app-suscripcion-editar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <h2 class="mb-4">✏️ Editar suscripcion</h2>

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
      <button type="submit" class="btn btn-primary">Guardar cambios</button>
    </form>

    <a routerLink="" class="btn btn-link mt-3">🔙 Volver a la lista</a>
  `
})
export class suscripcionEditarComponent implements OnInit {
  suscripcion: Suscripcion = {
    id: 0,
    usuarioid: 0,
    plan: '',
    fechaInicio: new Date(),
    fechaFin: new Date(),
    activa: false
  };
  private id: number = 0;

  constructor(
    private service: SuscripcionService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    this.id = get('id') ?? 0;
    if (!this.id) {
      alert('suscripcion no encontrada ❌');
      this.router.navigate(['']);
      return;
    }


    this.service.obtener(this.id).subscribe({
      next: data => (this.suscripcion = data),
      error: () => {
        alert('suscripcion no encontrado ❌');
        this.router.navigate(['']);
      }
    });
  }

  guardar() {
    if (!this.id) return;
    this.service.actualizar(this.id, this.suscripcion).subscribe({
      next: () => {
        alert('Suscripcion actualizada ✅');
        this.router.navigate(['']);
      },
      error: () => alert('Error al actualizar ❌')
    });
  }
}
function get(arg0: string): number {
  throw new Error('Function not implemented.');
}

