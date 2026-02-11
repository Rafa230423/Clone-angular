import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-codex',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './codex.component.html',
  styleUrls: ['./codex.component.css']
})
export class CodexComponent {

  activeRoute = 'codex';

  constructor(private router: Router) {
    this.router.events.subscribe(() => {
      const url = this.router.url.replace('/', '');
      this.activeRoute = url || 'home';
    });
  }


  goToCharacter(id: string) {
    this.router.navigate(['/character', id]);
  }
  
  goTo(route: string) {
    this.router.navigate([route]);
  }
}
