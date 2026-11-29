import { Routes } from '@angular/router';
import { canActivateClerk } from 'ngx-clerk';
import { environment } from '../environments/environment';

const clerkRoutes: Routes = environment.clerkPublishableKey
  ? [
      {
        path: 'sign-in',
        loadComponent: () => import('./pages/auth/sign-in').then((module) => module.SignIn),
        title: 'Sign in · Vita',
      },
      {
        path: 'sign-up',
        loadComponent: () => import('./pages/auth/sign-up').then((module) => module.SignUp),
        title: 'Create account · Vita',
      },
      {
        path: 'sso-callback',
        loadComponent: () => import('./pages/auth/sso-callback').then((module) => module.SsoCallback),
        title: 'Signing in · Vita',
      },
      {
        path: 'account',
        canActivate: [canActivateClerk],
        loadComponent: () => import('./pages/account/account').then((module) => module.Account),
        title: 'Account · Vita',
      },
    ]
  : [
      {
        path: 'sign-in',
        loadComponent: () => import('./pages/auth/sign-in').then((module) => module.SignIn),
        title: 'Sign in · Vita',
      },
      {
        path: 'sign-up',
        loadComponent: () => import('./pages/auth/sign-up').then((module) => module.SignUp),
        title: 'Create account · Vita',
      },
      {
        path: 'account',
        loadComponent: () => import('./pages/auth/sign-in').then((module) => module.SignIn),
        title: 'Account · Vita',
      },
    ];

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((module) => module.Home),
    title: 'Vita: A professional CV from your real experience',
  },
  {
    path: 'templates',
    loadComponent: () => import('./pages/templates/templates').then((module) => module.TemplatesPage),
    title: 'CV layouts · Vita',
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/home/about').then((module) => module.About),
    title: 'About us · Vita',
  },
  {
    path: 'pricing',
    loadComponent: () => import('./pages/home/pricing').then((module) => module.Pricing),
    title: 'Pricing · Vita',
  },
  {
    path: 'start',
    loadComponent: () => import('./pages/start/start').then((module) => module.Start),
    title: 'Build my CV · Vita',
  },
  {
    path: 'privacy',
    loadComponent: () => import('./pages/legal/privacy').then((module) => module.Privacy),
    title: 'Privacy Policy · Vita',
  },
  {
    path: 'terms',
    loadComponent: () => import('./pages/legal/terms').then((module) => module.Terms),
    title: 'Terms and Conditions · Vita',
  },
  ...clerkRoutes,
];
