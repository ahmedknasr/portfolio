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
        'Set up the internal Python library and developed core parts of it: dependency injection, error handling, CRUD route generation and a generic async repository',
        'Co-developed an Angular toolkit of 40+ UI components reused across five applications',
        'Developed the toolkit’s typed data layer, with signal-based state, optimistic updates, page caching and 350+ unit tests',
        'Implemented the toolkit’s OpenID Connect sign-in service (Authorization Code flow with PKCE)',
        'Developed features for a distribution company’s Arabic/English ordering app, including cart, checkout, wallet and payments',
        'Help plan work, review pull requests and take part in architecture decisions for both libraries',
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
