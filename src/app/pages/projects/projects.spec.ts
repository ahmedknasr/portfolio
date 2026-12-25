import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { Projects } from './projects';
import { PROJECTS_CONFIG } from './projects.config';

describe('Projects', () => {
  let component: Projects;
  let fixture: ComponentFixture<Projects>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Projects);
    component = fixture.componentInstance;
    compiled = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the page title', () => {
    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe(
      PROJECTS_CONFIG.pageTitle
    );
  });

  it('should render a card with a repository link for each project', () => {
    const cards = compiled.querySelectorAll('.project-card');
    expect(cards.length).toBe(PROJECTS_CONFIG.projects.length);

    PROJECTS_CONFIG.projects.forEach((project, index) => {
      expect(cards[index].querySelector('h2')?.textContent?.trim()).toBe(
        project.name
      );
      const link = cards[index].querySelector('.btn-primary');
      expect(link?.getAttribute('href')).toBe(project.repositoryUrl);
      expect(link?.getAttribute('rel')).toBe('noopener noreferrer');
    });
  });

  it('should only render a live link when a project has one', () => {
    const cards = compiled.querySelectorAll('.project-card');
    PROJECTS_CONFIG.projects.forEach((project, index) => {
      const link = cards[index].querySelector('.btn-outline-primary');
      expect(link?.getAttribute('href')).toBe(project.liveUrl);
    });
  });

  it('should link to the experience page', () => {
    expect(compiled.querySelector('a[href="/experience"]')).toBeTruthy();
  });
});
