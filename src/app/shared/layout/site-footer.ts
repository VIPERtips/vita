import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight } from '@lucide/angular';
import { Button } from '../ui/button';
import { Container } from '../ui/container';
import { Logo } from '../ui/logo';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, Container, Logo, Button, LucideArrowRight],
  template: `
    <footer class="relative overflow-hidden border-t border-navy/10 bg-navy-deep text-paper">
      <div aria-hidden="true" class="surface-grid absolute inset-0 opacity-[0.07]"></div>
      <div
        aria-hidden="true"
        class="auth-glow pointer-events-none absolute -top-24 right-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,#36c66b33,transparent_70%)]"
      ></div>
      <div
        aria-hidden="true"
        class="pointer-events-none absolute bottom-0 left-0 h-48 w-48 rounded-full bg-[radial-gradient(circle,#1d9e5022,transparent_70%)]"
      ></div>

      <app-container class="relative">
        <div class="grid gap-10 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <app-logo tone="light" />
            <p class="mt-6 max-w-md font-display text-3xl leading-tight tracking-tight">
              Built for Zimbabwe.<br />
              Ready for the world.
            </p>
            <p class="mt-4 max-w-sm text-sm leading-7 text-[#c8d4c4]">
              Career documents from experience you provide — never invented.
            </p>
            <a appButton size="lg" class="mt-8" routerLink="/start">
              Start a CV
              <svg lucideArrowRight aria-hidden="true" [size]="16"></svg>
            </a>
          </div>

          <nav
            aria-label="Footer"
            class="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-[#c8d4c4] sm:justify-self-end"
          >
            @for (link of links; track link.href) {
              <a
                class="inline-flex min-h-11 items-center no-underline transition-colors hover:text-green-bright"
                [attr.href]="link.external ? link.href : null"
                [routerLink]="link.external ? null : link.href"
              >
                {{ link.label }}
              </a>
            }
          </nav>
        </div>

        <div
          class="flex flex-wrap justify-between gap-4 border-t border-white/10 py-6 text-sm text-[#9aab98]"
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
  protected readonly links = [
    { label: 'How it works', href: '/#how-it-works', external: true },
    { label: 'About', href: '/#about', external: true },
    { label: 'Pricing', href: '/#pricing', external: true },
    { label: 'FAQ', href: '/#faq', external: true },
    { label: 'Start a CV', href: '/start', external: false },
    { label: 'Sign in', href: '/sign-in', external: false },
    { label: 'Privacy', href: '/privacy', external: false },
    { label: 'Terms', href: '/terms', external: false },
  ] as const;
}
