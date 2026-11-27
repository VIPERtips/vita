import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Container } from '../ui/container';
import { Logo } from '../ui/logo';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, Container, Logo],
  template: `
    <footer class="border-t border-line bg-paper">
      <app-container>
        <div class="flex flex-wrap items-start justify-between gap-8 py-10">
          <div class="max-w-sm">
            <app-logo />
            <p class="mt-4 text-sm leading-7 text-muted">
              Built for Zimbabwe. Ready for the world. Career documents from experience you provide.
            </p>
          </div>

          <nav aria-label="Footer" class="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <a
              class="inline-flex min-h-11 items-center no-underline hover:text-green-ink"
              href="/#how-it-works"
            >
              How it works
            </a>
            <a
              class="inline-flex min-h-11 items-center no-underline hover:text-green-ink"
              href="/#about"
            >
              About
            </a>
            <a
              class="inline-flex min-h-11 items-center no-underline hover:text-green-ink"
              href="/#faq"
            >
              FAQ
            </a>
            <a
              class="inline-flex min-h-11 items-center no-underline hover:text-green-ink"
              routerLink="/start"
            >
              Start a CV
            </a>
            <a
              class="inline-flex min-h-11 items-center no-underline hover:text-green-ink"
              routerLink="/sign-in"
            >
              Sign in
            </a>
            <a
              class="inline-flex min-h-11 items-center no-underline hover:text-green-ink"
              routerLink="/privacy"
            >
              Privacy
            </a>
            <a
              class="inline-flex min-h-11 items-center no-underline hover:text-green-ink"
              routerLink="/terms"
            >
              Terms
            </a>
          </nav>
        </div>

        <div
          class="flex flex-wrap justify-between gap-4 border-t border-line py-6 text-sm text-muted"
        >
          <span>© {{ year }} CV Studio. Your story belongs to you.</span>
          <span>Privacy and Terms drafts await legal review.</span>
        </div>
      </app-container>
    </footer>
  `,
})
export class SiteFooter {
  protected readonly year = new Date().getFullYear();
}
