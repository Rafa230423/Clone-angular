import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile-detail.component.html',
  styleUrls: ['./profile-detail.component.css']
})
export class ProfileDetailComponent implements OnInit {

  nombre: string = 'Usuario';
  email: string = 'correo@ejemplo.com';
  iconBack = 'https://i.ibb.co/RGHytWQQ/Flecha-atras.png';
  iconLike = 'https://i.ibb.co/R4DCJ4Vj/like.png';

  constructor(private router: Router) {}

  ngOnInit(): void {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      this.nombre = user.nombre;
      this.email = user.email;
    }
  }

  goBack() {
    this.router.navigate(['/home']);
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
