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
        path: 'sso-continue',
        loadComponent: () => import('./pages/auth/sso-continue').then((module) => module.SsoContinue),
        title: 'Finishing sign-in · Vita',
      },
      {
        path: 'sign-in/protect-check',
        loadComponent: () => import('./pages/auth/protect-check').then((module) => module.ProtectCheck),
        title: 'Confirming account · Vita',
      },
      {
        path: 'sign-up/protect-check',
        loadComponent: () => import('./pages/auth/protect-check').then((module) => module.ProtectCheck),
        title: 'Confirming account · Vita',
      },
      {
        path: 'account',
        canActivate: [canActivateClerk],
        loadComponent: () => import('./pages/account/account').then((module) => module.Account),
        title: 'Account · Vita',
      },
      {
        path: 'onboarding',
        canActivate: [canActivateClerk],
        loadComponent: () => import('./pages/onboarding/onboarding').then((module) => module.Onboarding),
        title: 'Career profile · Vita',
      },
      {
        path: 'dashboard',
        canActivate: [canActivateClerk],
        loadComponent: () => import('./pages/dashboard/dashboard').then((module) => module.Dashboard),
        title: 'Dashboard · Vita',
      },
      {
        path: 'documents',
        canActivate: [canActivateClerk],
        loadComponent: () => import('./pages/documents/documents').then((module) => module.Documents),
        title: 'My documents · Vita',
      },
      {
        path: 'tailor',
        canActivate: [canActivateClerk],
        loadComponent: () => import('./pages/tailor/tailor').then((module) => module.Tailor),
        title: 'Tailor to a job · Vita',
      },
      {
        path: 'cover-letters',
        canActivate: [canActivateClerk],
        loadComponent: () => import('./pages/cover-letters/cover-letters').then((module) => module.CoverLetters),
        title: 'Cover letters · Vita',
      },
      {
        path: 'help',
        canActivate: [canActivateClerk],
        loadComponent: () => import('./pages/help/help').then((module) => module.Help),
        title: 'Help · Vita',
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
      {
        path: 'onboarding',
        loadComponent: () => import('./pages/auth/sign-in').then((module) => module.SignIn),
        title: 'Career profile · Vita',
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/auth/sign-in').then((module) => module.SignIn),
        title: 'Dashboard · Vita',
      },
      {
        path: 'documents',
        loadComponent: () => import('./pages/auth/sign-in').then((module) => module.SignIn),
        title: 'My documents · Vita',
      },
      {
        path: 'tailor',
        loadComponent: () => import('./pages/auth/sign-in').then((module) => module.SignIn),
        title: 'Tailor to a job · Vita',
      },
      {
        path: 'cover-letters',
        loadComponent: () => import('./pages/auth/sign-in').then((module) => module.SignIn),
        title: 'Cover letters · Vita',
      },
      {
        path: 'help',
        loadComponent: () => import('./pages/auth/sign-in').then((module) => module.SignIn),
        title: 'Help · Vita',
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
