import {
  Component,
  ChangeDetectionStrategy,
  DOCUMENT,
  inject,
} from '@angular/core';
import type { SkillsConfig } from './skills.model';
import { SKILLS_CONFIG } from './skills.config';

const DEVICON_STYLESHEET_ID: string = 'devicon-stylesheet';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  protected readonly config: SkillsConfig = SKILLS_CONFIG;

  constructor() {
    this.loadDeviconStylesheet();
  }

  /** Devicon is only used here, so its stylesheet is not part of the global bundle. */
  private loadDeviconStylesheet(): void {
    const document: Document = inject(DOCUMENT);
    if (document.getElementById(DEVICON_STYLESHEET_ID)) {
      return;
    }
    const link: HTMLLinkElement = document.createElement('link');
    link.id = DEVICON_STYLESHEET_ID;
    link.rel = 'stylesheet';
    link.href = 'devicon.css';
    document.head.appendChild(link);
  }
}
