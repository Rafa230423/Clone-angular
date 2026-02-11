import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {

  email: string = '';
  password: string = '';
  error: string = '';

  constructor(private router: Router) {}

  login() {
    if (!this.email || !this.password) {
      this.error = 'Por favor completa todos los campos';
      return;
    }
  
    const storedUser = localStorage.getItem('user');
  
    if (!storedUser) {
      this.error = 'No existe un usuario registrado';
      return;
    }
  
    const user = JSON.parse(storedUser);
  
    // 🔒 Normalizar datos (CLAVE)
    const emailIngresado = this.email.trim();
    const passwordIngresada = this.password.trim();
  
    if (
      emailIngresado !== user.email ||
      passwordIngresada !== user.password
    ) {
      this.error = 'Correo o contraseña incorrectos';
      return;
    }
  
    // ✅ LOGIN CORRECTO
    this.error = '';
    localStorage.setItem('isLoggedIn', 'true');
    this.router.navigate(['/home']);
  }
  

  goToRegister() {
    this.router.navigate(['/register']);

    
  }

  goToRecover() {
    this.router.navigate(['/recover']);
  }
  
}



