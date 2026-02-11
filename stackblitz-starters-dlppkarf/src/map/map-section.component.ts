import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './map-section.component.html',
  styleUrls: ['./map-section.component.css']
})


export class MapSectionComponent {

  constructor(private router: Router) {}

  goTo(route: string) {
    this.router.navigate(['/' + route]);
  }

  openCodex() {
    this.router.navigate(['/codex']);
  }
}
