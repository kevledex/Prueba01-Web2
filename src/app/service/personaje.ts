import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Personaje {
  private Http = inject(HttpClient);
  private apiUrl = 'https://rickandmortyapi.com/api/character';

  obtenerPersonajes(){
    return this.Http.get<any[]>(this.apiUrl);
  }
}