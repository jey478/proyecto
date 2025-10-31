import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-suscripcion',
  standalone: true,
  imports: [CommonModule, RouterOutlet], // ✅ Solo módulos puros
  template: `
    <main style="padding:16px">
      <router-outlet></router-outlet>
    </main>
  `
})
export class SuscripcionComponent { }