import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { ProjectsConfig } from './projects.model';
import { PROJECTS_CONFIG } from './projects.config';

@Component({
  selector: 'app-projects',
  imports: [RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  protected readonly config: ProjectsConfig = PROJECTS_CONFIG;
}
