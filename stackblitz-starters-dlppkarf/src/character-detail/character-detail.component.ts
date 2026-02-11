import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-character-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './character-detail.component.html',
  styleUrls: ['./character-detail.component.css']
})
export class CharacterDetailComponent {

  // ===== DATOS DEL PERSONAJE =====
  nombre = 'Gandalf';
  titulo = 'Mago (Istari)';

  raza = 'Maia espíritu inmortal';
  origen = 'Aman, Valinor';

  descripcion = `
  Gandalf es uno de los personajes más importantes y poderosos
  de El Señor de los Anillos y de toda la mitología creada por J.R.R. Tolkien.
  `;

  poder = 5; // estrellas 1–5

  // ===== IMÁGENES =====
  heroImage = 'https://i.ibb.co/d4SvxZNB/Banner-personajes.jpg';
  iconBack = 'https://i.ibb.co/RGHytWQQ/Flecha-atras.png';
  iconLike = 'https://i.ibb.co/R4DCJ4Vj/like.png';
  iconPower = 'https://i.ibb.co/LhvDKxGh/Poder.png';
  iconVideo = 'https://i.ibb.co/7dBhGJqR/Video-completo.png';

  videoUrl = 'https://www.youtube.com/watch?v=U-FWq0uGpcY';

  constructor(private router: Router) {}

  goBack() {
    this.router.navigate(['/codex']);
  }

  goToVideo() {
    window.open(this.videoUrl, '_blank');
  }
}
