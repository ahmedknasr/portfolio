import type { SkillsConfig } from './skills.model';

export const SKILLS_CONFIG: SkillsConfig = {
  pageTitle: 'Technical Skills',
  pageDescription: 'Technologies I use at work and in personal projects',
  categories: [
    {
      title: 'Frontend Development',
      icon: 'bi-display',
      description: 'Web interfaces and shared component libraries',
      skills: [
        {
          name: 'Angular',
          icon: 'devicon-angularjs-plain',
          category: 'Frontend',
        },
        {
          name: 'TypeScript',
          icon: 'devicon-typescript-plain',
          category: 'Frontend',
        },
        {
          name: 'JavaScript',
          icon: 'devicon-javascript-plain',
          category: 'Frontend',
        },
        {
          name: 'RxJS',
          icon: 'devicon-rxjs-plain',
          category: 'Frontend',
        },
        {
          name: 'HTML5',
          icon: 'devicon-html5-plain',
          category: 'Frontend',
        },
        {
          name: 'SCSS',
          icon: 'devicon-sass-original',
          category: 'Frontend',
        },
        {
          name: 'Tailwind CSS',
          icon: 'devicon-tailwindcss-plain',
          category: 'Frontend',
        },
        {
          name: 'Bootstrap',
          icon: 'devicon-bootstrap-plain',
          category: 'Frontend',
        },
        {
          name: 'Storybook',
          icon: 'devicon-storybook-plain',
          category: 'Frontend',
        },
        {
          name: 'Ionic',
          icon: 'devicon-ionic-original',
          category: 'Frontend',
        },
      ],
    },
    {
      title: 'Backend & Data',
      icon: 'bi-server',
      description: 'APIs, data access and authentication',
      skills: [
        {
          name: 'Python',
          icon: 'devicon-python-plain',
          category: 'Backend',
        },
        {
          name: 'FastAPI',
          icon: 'devicon-fastapi-plain',
          category: 'Backend',
        },
        {
          name: 'SQLAlchemy',
          icon: 'devicon-sqlalchemy-plain',
          category: 'Backend',
        },
        {
          name: 'PostgreSQL',
          icon: 'devicon-postgresql-plain',
          category: 'Backend',
        },
        {
          name: 'Redis',
          icon: 'devicon-redis-plain',
          category: 'Backend',
        },
        {
          name: 'OAuth 2.0 / OIDC',
          icon: 'devicon-oauth-plain',
          category: 'Backend',
        },
      ],
    },
    {
      title: 'Testing & Delivery',
      icon: 'bi-check-circle',
      description: 'Automated tests, builds and monitoring',
      skills: [
        {
          name: 'Vitest',
          icon: 'devicon-vitest-plain',
          category: 'Delivery',
        },
        {
          name: 'pytest',
          icon: 'devicon-pytest-plain',
          category: 'Delivery',
        },
        {
          name: 'Docker',
          icon: 'devicon-docker-plain',
          category: 'Delivery',
        },
        {
          name: 'Git',
          icon: 'devicon-git-plain',
          category: 'Delivery',
        },
        {
          name: 'Azure Pipelines',
          icon: 'devicon-azuredevops-plain',
          category: 'Delivery',
        },
        {
          name: 'OpenTelemetry',
          icon: 'devicon-opentelemetry-plain',
          category: 'Delivery',
        },
      ],
    },
    {
      title: 'Used in Personal Projects',
      icon: 'bi-code-slash',
      description: 'Technologies from my public repositories',
      skills: [
        {
          name: 'NestJS',
          icon: 'devicon-nestjs-plain',
          category: 'Personal',
        },
        {
          name: 'Next.js',
          icon: 'devicon-nextjs-plain',
          category: 'Personal',
        },
        {
          name: 'NgRx',
          icon: 'devicon-ngrx-plain',
          category: 'Personal',
        },
      ],
    },
  ],
};
