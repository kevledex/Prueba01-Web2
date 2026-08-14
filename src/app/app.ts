import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './home/home';
import { Footer } from './footer/footer';
import { Header } from './header/header';
import { Personajes } from './personajes/personajes';
import { Contacto } from './contacto/contacto';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, Footer, Header, Personajes, Contacto],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('prueba01-web2');
}
