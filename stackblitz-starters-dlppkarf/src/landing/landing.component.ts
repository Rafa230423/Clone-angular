import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  templateUrl: './landing.component.html'
})
export class LandingComponent {

  titulo = 'The Fellowship of Middle-earth';

  descripcion = 'Explora Tierra Media como nunca antes...';

  constructor(private router: Router) {}

  iniciarAventura() {
    this.router.navigate(['/login']);
  }
}



