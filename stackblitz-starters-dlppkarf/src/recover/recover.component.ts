import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recover',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './recover.component.html'
})
export class RecoverComponent {

  email: string = '';
  newPassword: string = '';
  confirmPassword: string = '';
  error: string = '';
  success: string = '';

  constructor(private router: Router) {}

  recover() {
    if (!this.email || !this.newPassword || !this.confirmPassword) {
      this.error = 'Todos los campos son obligatorios';
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.error = 'Las contraseñas no coinciden';
      return;
    }

    const storedUser = localStorage.getItem('user');

    if (!storedUser) {
      this.error = 'No existe ningún usuario registrado';
      return;
    }

    const user = JSON.parse(storedUser);

    if (this.email.trim() !== user.email) {
      this.error = 'El correo no coincide con ningún usuario';
      return;
    }

    // 🔐 Actualizar contraseña
    user.password = this.newPassword.trim();
    localStorage.setItem('user', JSON.stringify(user));

    this.error = '';
    this.success = 'Contraseña actualizada correctamente';

    // Volver al login luego de 2 segundos
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 2000);
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
