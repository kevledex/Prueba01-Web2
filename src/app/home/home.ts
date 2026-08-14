import { Component, inject } from '@angular/core';
import { Personaje } from '../service/personaje';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
private personajeService = inject(Personaje);
  personajes: any[] = [];
  
  ngOnInit() {
    this.personajeService.obtenerPersonajes().subscribe((data: any) => {
      this.personajes = data.results.slice(1, 5);
    });
  }
}
