import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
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
      @if (showShell()) {
        <app-site-header />
      }
      <main id="main" class="flex-1" tabindex="-1">
        <router-outlet />
      </main>
      @if (showShell()) {
        <app-site-footer />
      }
    </div>
  `,
})
export class App {
  private readonly router = inject(Router);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.router.url),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  protected readonly showShell = computed(() => {
    const path = this.url().split('?')[0] ?? '';
    return !(
      path.startsWith('/sign-in') ||
      path.startsWith('/sign-up') ||
      path.startsWith('/sso-callback') ||
      path.startsWith('/sso-continue') ||
      path.startsWith('/onboarding') ||
      path.startsWith('/dashboard') ||
      path.startsWith('/documents') ||
      path.startsWith('/tailor') ||
      path.startsWith('/cover-letters') ||
      path.startsWith('/help') ||
      path.startsWith('/account')
    );
  });
}
