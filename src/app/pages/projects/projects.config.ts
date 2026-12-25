import type { ProjectsConfig } from './projects.model';

export const PROJECTS_CONFIG: ProjectsConfig = {
  pageTitle: 'Projects',
  pageDescription:
    'Public projects you can open and read. Most of my professional work is in private company repositories.',
  projects: [
    {
      name: 'Apartment Listing App',
      description:
        'Full-stack apartment listings with a REST API, a web app and shared types. The whole system runs with Docker Compose.',
      technologies: ['NestJS', 'Next.js', 'PostgreSQL', 'TypeScript', 'Docker'],
      repositoryUrl: 'https://github.com/ahmedknasr/apartment-listing-app',
    },
    {
      name: 'NgRx E-commerce',
      description:
        'Online store with product filters, a shopping cart and login, using NgRx for state management.',
      technologies: ['Angular', 'NgRx', 'RxJS', 'Bootstrap'],
      repositoryUrl: 'https://github.com/ahmedknasr/ngrx-ecommerce',
    },
    {
      name: 'Portfolio',
      description:
        'This website, prerendered with Angular and deployed to GitHub Pages with GitHub Actions.',
      technologies: ['Angular', 'Signals', 'Bootstrap', 'Vitest'],
      repositoryUrl: 'https://github.com/ahmedknasr/portfolio',
      liveUrl: 'https://ahmedknasr.github.io/portfolio/',
    },
  ],
};
