import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideClerk } from 'ngx-clerk';
import { environment } from '../environments/environment';
import { routes } from './app.routes';

const clerkProviders = environment.clerkPublishableKey
  ? [
      provideClerk({
        publishableKey: environment.clerkPublishableKey,
        signInUrl: '/sign-in',
        signUpUrl: '/sign-up',
      }),
    ]
  : [];

export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(), provideRouter(routes), ...clerkProviders],
};
