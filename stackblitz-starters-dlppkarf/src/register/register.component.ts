import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register.component.html'
})
export class RegisterComponent {

  nombre: string = '';
  email: string = '';
  password: string = '';
  error: string = '';

  constructor(private router: Router) {}

  register() {
    if (!this.nombre || !this.email || !this.password) {
      this.error = 'Todos los campos son obligatorios';
      return;
    }

    const user = {
      nombre: this.nombre,
      email: this.email,
      password: this.password
    };

    localStorage.setItem('user', JSON.stringify(user));
    this.router.navigate(['/login']);
  }

  // ✅ ESTE MÉTODO ES EL QUE FALTABA
  goToLogin() {
    this.router.navigate(['/login']);
  }
}
