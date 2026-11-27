import { Routes } from '@angular/router';
import { canActivateClerk, catchAllRoute } from 'ngx-clerk';
import { environment } from '../environments/environment';

const clerkRoutes: Routes = environment.clerkPublishableKey
  ? [
      {
        matcher: catchAllRoute('sign-in'),
        loadComponent: () => import('./pages/auth/sign-in').then((module) => module.SignIn),
        title: 'Sign in · CV Studio',
      },
      {
        matcher: catchAllRoute('sign-up'),
        loadComponent: () => import('./pages/auth/sign-up').then((module) => module.SignUp),
        title: 'Create account · CV Studio',
      },
      {
        path: 'account',
        canActivate: [canActivateClerk],
        loadComponent: () => import('./pages/account/account').then((module) => module.Account),
        title: 'Account · CV Studio',
      },
    ]
  : [
      {
        path: 'sign-in',
        loadComponent: () => import('./pages/auth/sign-in').then((module) => module.SignIn),
        title: 'Sign in · CV Studio',
      },
      {
        path: 'sign-up',
        loadComponent: () => import('./pages/auth/sign-up').then((module) => module.SignUp),
        title: 'Create account · CV Studio',
      },
      {
        path: 'account',
        loadComponent: () => import('./pages/auth/sign-in').then((module) => module.SignIn),
        title: 'Account · CV Studio',
      },
    ];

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
  {
    path: 'privacy',
    loadComponent: () => import('./pages/legal/privacy').then((module) => module.Privacy),
    title: 'Privacy Policy · CV Studio',
  },
  {
    path: 'terms',
    loadComponent: () => import('./pages/legal/terms').then((module) => module.Terms),
    title: 'Terms and Conditions · CV Studio',
  },
  ...clerkRoutes,
];
