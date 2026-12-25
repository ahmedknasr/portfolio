import { HeroConfig } from './hero.model';

export const HERO_CONFIG: HeroConfig = {
  personalInfo: {
    name: 'Ahmed Khaled Nasr',
    title: 'Software Engineer | Full-Stack (Angular, Python/FastAPI)',
    description:
      'I build web products across the stack and the shared libraries that make them faster to build. 3+ years of experience with Angular, TypeScript, Python and FastAPI.',
    profileImage: {
      src: 'assets/images/profile.jpg',
      alt: 'ahmedknasr - Ahmed Khaled Nasr - Software Engineer',
      width: 400,
      height: 400,
    },
  },
  skills: [
    { name: 'Angular' },
    { name: 'TypeScript' },
    { name: 'Python' },
    { name: 'FastAPI' },
    { name: 'PostgreSQL' },
  ],
  actions: [
    {
      label: 'Download Resume',
      href: 'assets/files/ahmed-khaled.pdf',
      download: 'Ahmed_Khaled_Nasr_Software_Engineer.pdf',
    },
    {
      label: 'Get In Touch',
      routerLink: '/contact',
    },
  ],
  floatingIcons: [
    {
      icon: 'bi bi-code-slash',
      position: { top: '15%', left: '5%' },
      animationDelay: '0s',
    },
    {
      icon: 'bi bi-laptop',
      position: { top: '10%', right: '15%' },
      animationDelay: '-1s',
    },
    {
      icon: 'bi bi-database',
      position: { bottom: '30%', right: '5%' },
      animationDelay: '-2s',
    },
    {
      icon: 'bi bi-gear',
      position: { bottom: '15%', left: '15%' },
      animationDelay: '-0.5s',
    },
  ],
};
