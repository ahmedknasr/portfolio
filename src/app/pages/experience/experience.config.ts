import type { ExperienceConfig } from './experience.model';

export const EXPERIENCE_CONFIG: ExperienceConfig = {
  pageTitle: 'Professional Experience',
  pageDescription: 'What I have built and contributed to',
  experiences: [
    {
      company: 'Progressio Solutions',
      companyLogo: 'assets/images/progressio_solutions_logo.jpeg',
      position: 'Software Engineer',
      location: 'Cairo, Egypt',
      locationType: 'Hybrid',
      startDate: '2024-04',
      endDate: 'Present',
      description:
        'Building full-stack web products and the internal libraries they run on, from data access and permissions to payment flows and Arabic/English interfaces.',
      achievements: [
        'Set up the internal Python library and led development of its core: dependency injection, error handling, CRUD route generation and a generic async repository',
        'Co-developed, as top contributor, an Angular toolkit of 40+ UI components reused across five applications',
        'Wrote most of the toolkit’s typed data layer, with signal-based state, optimistic updates, page caching and 350+ unit tests',
        'Implemented the toolkit’s OpenID Connect sign-in service (Authorization Code flow with PKCE)',
        'Developed much of an Arabic/English ordering app for a distribution company, including most of its wallet and payment flow',
        'Planned and assigned work, reviewed pull requests and shared architecture decisions for both libraries',
      ],
      technologies: [
        'Angular',
        'TypeScript',
        'Python',
        'FastAPI',
        'SQLAlchemy',
        'PostgreSQL',
        'Redis',
        'Docker',
      ],
      link: 'https://progressiosolutions.com',
    },
  ],
};
