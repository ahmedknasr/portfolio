import { Routes } from '@angular/router';
import type { Type } from '@angular/core';

type ComponentModule = Record<string, Type<unknown>>;

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then((m: ComponentModule) => m['Home']),
  },
  {
    path: 'skills',
    title: 'Technical Skills',
    data: {
      description:
        'Technologies Ahmed Khaled Nasr works with, including Angular, TypeScript, Python, FastAPI and PostgreSQL.',
    },
    loadComponent: () =>
      import('./pages/skills/skills').then((m: ComponentModule) => m['Skills']),
  },
  {
    path: 'projects',
    title: 'Projects',
    data: {
      description:
        'Public projects by Ahmed Khaled Nasr, a full-stack software engineer working with Angular, TypeScript and Python.',
    },
    loadComponent: () =>
      import('./pages/projects/projects').then(
        (m: ComponentModule) => m['Projects']
      ),
  },
  {
    path: 'experience',
    title: 'Professional Experience',
    data: {
      description:
        'Professional experience of Ahmed Khaled Nasr, Software Engineer at Progressio Solutions, working with Angular, Python and FastAPI.',
    },
    loadComponent: () =>
      import('./pages/experience/experience').then(
        (m: ComponentModule) => m['Experience']
      ),
  },
  {
    path: 'contact',
    title: 'Contact',
    data: {
      description:
        'Get in touch with Ahmed Khaled Nasr about projects, collaborations or new opportunities in full-stack software engineering.',
    },
    loadComponent: () =>
      import('./pages/contact/contact').then(
        (m: ComponentModule) => m['Contact']
      ),
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];
