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
        'Technologies and tools Ahmed Khaled Nasr uses to build modern web applications, including Angular, TypeScript, JavaScript and Node.js.',
    },
    loadComponent: () =>
      import('./pages/skills/skills').then((m: ComponentModule) => m['Skills']),
  },
  {
    path: 'projects',
    title: 'Projects',
    data: {
      description:
        'Projects by Ahmed Khaled Nasr, a Full Stack Developer building scalable, performant web applications with Angular and TypeScript.',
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
        'Professional experience of Ahmed Khaled Nasr, Full Stack Developer at Progressio Solutions, building software with Angular and TypeScript.',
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
        'Get in touch with Ahmed Khaled Nasr about projects, collaborations or new opportunities in full stack and Angular development.',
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
