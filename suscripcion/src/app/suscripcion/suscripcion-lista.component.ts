import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SuscripcionService, Suscripcion } from './suscripcion.service';

@Component({
  selector: 'app-suscripcion-lista',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
<h2>📋 Lista de Suscripciones</h2>
<a routerLink="crear" class="btn btn-primary mb-3">➕ Nueva suscripcion</a>
<div class="table-responsive">
  <table class="table table-bordered table-striped table-hover">
    <thead class="table-dark">
      <tr>
        <th>id usuario</th>
        <th>plan</th>
        <th>fecha de inicio</th>
        <th>fecha de fin</th>
        <th>activa</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let p of suscripcion">
        <td>{{ p.usuarioid }}</td>
        <td>{{ p.plan }}</td>
        <td>{{ p.fechainicio }}</td>
        <td>{{ p.fechafin  }}</td>
        <td>
          <a [routerLink]="['/editar', p.id]" class="btn btn-sm btn-warning me-1">✏️ Editar</a>
          <a [routerLink]="['/borrar', p.id]" class="btn btn-sm btn-danger">🗑️ Borrar</a>
        </td>
      </tr>
    </tbody>
  </table>
</div>

  `
})
export class suscripcionListaComponent implements OnInit {
  suscripciones: Suscripcion[] = [];

  constructor(private service: SuscripcionService) { }

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.service.listar().subscribe({
      next: data => (this.suscripciones = data),
      error: () => alert('Error al cargar productos ❌')
    });
  }
}
