import { Component, input } from '@angular/core';
import { Project } from '../data/portfolio.data';

@Component({
  selector: 'app-project-card',
  standalone: true,
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.css',
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();
  readonly itemIndex = input.required<number>();
}
