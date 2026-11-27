import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((module) => module.Home),
    title: 'CV Studio — Make your story count',
  },
  {
    path: 'start',
    loadComponent: () => import('./pages/start/start').then((module) => module.Start),
    title: 'Build my CV · CV Studio',
  },
];
