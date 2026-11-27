import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SiteFooter } from './shared/layout/site-footer';
import { SiteHeader } from './shared/layout/site-header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteHeader, SiteFooter],
  template: `
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-control focus:bg-paper focus:px-3 focus:py-2 focus:text-navy"
    >
      Skip to content
    </a>
    <div class="flex min-h-dvh flex-col">
      <app-site-header />
      <main id="main" class="flex-1" tabindex="-1">
        <router-outlet />
      </main>
      <app-site-footer />
    </div>
  `,
})
export class App {}
