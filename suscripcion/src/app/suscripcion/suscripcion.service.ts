import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Suscripcion {
  id?: number;
  usuarioid: number;
  plan: string;
  fechaInicio: Date;
  fechaFin?: Date;
  activa: boolean;
}

@Injectable({ providedIn: 'root' })
export class SuscripcionService {
  private apiUrl = 'http://localhost:3000/suscripcion'; // 👈 ajusta según tu API

  constructor(private http: HttpClient) { }

  listar(): Observable<Suscripcion[]> {
    return this.http.get<Suscripcion[]>(this.apiUrl);
  }

  obtener(id: Number): Observable<Suscripcion> {
    return this.http.get<Suscripcion>(`${this.apiUrl}/${id}`);
  }

  crear(suscripcion: Suscripcion): Observable<Suscripcion> {
    return this.http.post<Suscripcion>(this.apiUrl, suscripcion);
  }

  actualizar(id: number, suscripcion: Suscripcion): Observable<Suscripcion> {
    return this.http.put<Suscripcion>(`${this.apiUrl}/${id}`, suscripcion);
  }

  eliminar(id: Number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
