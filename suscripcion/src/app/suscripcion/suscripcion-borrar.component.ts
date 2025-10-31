import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SuscripcionService, Suscripcion } from './suscripcion.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-suscripcion-borrar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h2>🗑️ Borrar suscripcion</h2>

    <div *ngIf="suscripcion">
      <p>¿Seguro que quieres borrar <strong>{{ suscripcion.usuarioid }}</strong>?</p>
      <ul>
        <li>plan: {{ suscripcion.plan }}</li>
        <li>fecha de inicio {{ suscripcion.fechaInicio}}</li>
        <li>fecha de fin {{ suscripcion.fechaFin}}</li>
          <li>activa {{ suscripcion.activa}}</li>
      </ul>
      <button (click)="borrar()">Sí, borrar</button>
      <a routerLink="">Cancelar</a>
    </div>

    <div *ngIf="!suscripcion">Cargando suscripcion...</div>
  `
})
export class suscripcionBorrarComponent implements OnInit {
  suscripcion: Suscripcion | null = null;
  private id: number = 0;

  constructor(
    private service: SuscripcionService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    this.id = get('id') ?? '';
    if (!this.id) {
      alert('ID inválido ❌');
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

  borrar() {
    if (!this.id) return;
    this.service.eliminar(this.id).subscribe({
      next: () => {
        alert('suscripcion eliminada ✅');
        this.router.navigate(['']);
      },
      error: () => alert('Error al eliminar ❌')
    });
  }
}
function get(arg0: string): number {
  throw new Error('Function not implemented.');
}

