import { Component } from '@angular/core';
import { PROJECTS } from '../data/portfolio.data';
import { ProjectCardComponent } from './project-card.component';

@Component({
  selector: 'app-project-gallery',
  standalone: true,
  imports: [ProjectCardComponent],
  templateUrl: './project-gallery.component.html',
  styleUrl: './project-gallery.component.css',
})
export class ProjectGalleryComponent {
  protected readonly projects = PROJECTS;
}
