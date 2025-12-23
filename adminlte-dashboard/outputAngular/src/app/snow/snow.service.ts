// src/app/productos/productos.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Snow } from './snow.model';

@Injectable({
  providedIn: 'root',
})
export class SnowService {
  private apiUrl = 'http://localhost:8080/api/snow';

  constructor(private http: HttpClient) {}

  // Obtener todos los productos
  getSnow(): Observable<Snow[]> {
    return this.http.get<Snow[]>(`${this.apiUrl}/listarsnow`);
  }

  // Crear un nuevo producto
  createSnow(snow: Snow): Observable<Snow> {
    return this.http.post<Snow>(`${this.apiUrl}/crearsnow`, snow);
  }

  // Actualizar un producto existente
  updateSnow(item: Snow): Observable<Snow> {
    return this.http.put<Snow>(
      `${this.apiUrl}/actualizarsnow/${item.idSnow}`,
      item
    );
  }



  // Eliminar un producto
  deleteSnow(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/eliminarsnow/${id}`
    );
  }
}
