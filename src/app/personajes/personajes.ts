import { Component, Inject, inject } from '@angular/core';
import { Personaje } from '../service/personaje';

@Component({
  selector: 'app-personajes',
  imports: [],
  templateUrl: './personajes.html',
  styleUrl: './personajes.css',
})
export class Personajes {
  private personajeService = inject(Personaje);
  personajes: any[] = [];
  
  ngOnInit() {
    this.personajeService.obtenerPersonajes().subscribe((data: any) => {
      this.personajes = data.results;
      console.log()
    });
  }
}
