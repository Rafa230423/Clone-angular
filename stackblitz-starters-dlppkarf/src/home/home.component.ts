import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  nombre: string = 'Usuario';
  progress: number = 45;
  activeRoute: string = 'home'; // 👈 ESTA LÍNEA FALTABA

  constructor(private router: Router) {
    this.router.events.subscribe(() => {
      const url = this.router.url.replace('/', '');
      this.activeRoute = url || 'home';
    });
  }

  ngOnInit(): void {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      this.nombre = user.nombre;
    }
  }

  goTo(route: string) {
    this.router.navigate([route]);

   
  }
}

