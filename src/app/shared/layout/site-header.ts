import { isPlatformBrowser } from '@angular/common';
import { Component, ElementRef, PLATFORM_ID, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { LucideMenu, LucideX, LucideArrowRight } from '@lucide/angular';
import { filter } from 'rxjs';
import { Button } from '../ui/button';
import { Container } from '../ui/container';
import { Logo } from '../ui/logo';

interface NavItem {
  label: string;
  href: string;
  fragment?: boolean;
}

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, LucideMenu, LucideX, LucideArrowRight, Button, Container, Logo],
  template: `
    <header class="border-b border-line">
      <app-container>
        <div class="relative flex h-20 items-center gap-4">
          <app-logo />

          <nav aria-label="Main" class="ms-8 hidden items-center gap-7 lg:flex">
            @for (item of links; track item.href) {
              <a
                class="inline-flex min-h-11 items-center text-sm font-medium text-muted no-underline transition-colors hover:text-green-ink"
                [attr.href]="item.href"
                (click)="onNavClick($event, item)"
              >
                {{ item.label }}
              </a>
            }
          </nav>

          <div class="ms-auto hidden items-center gap-3 sm:flex">
            <a appButton routerLink="/start">
              Get started
              <svg lucideArrowRight aria-hidden="true" [size]="16"></svg>
            </a>
          </div>

          <button
            #menuButton
            type="button"
            class="ms-auto inline-flex size-11 items-center justify-center rounded-control text-navy lg:hidden"
            [attr.aria-expanded]="open()"
            aria-controls="site-nav"
            (click)="toggle($event)"
          >
            <span class="sr-only">{{ open() ? 'Close menu' : 'Open menu' }}</span>
            @if (open()) {
              <svg lucideX aria-hidden="true" [size]="22"></svg>
            } @else {
              <svg lucideMenu aria-hidden="true" [size]="22"></svg>
            }
          </button>

          <nav
            #nav
            id="site-nav"
            aria-label="Mobile"
            class="lg:hidden"
            [class]="open() ? openNavClass : closedNavClass"
          >
            @for (item of links; track item.href) {
              <a
                class="inline-flex min-h-12 items-center text-sm font-medium text-navy no-underline"
                [attr.href]="item.href"
                (click)="onNavClick($event, item)"
              >
                {{ item.label }}
              </a>
            }
            <a appButton class="w-full" routerLink="/start" (click)="close()">
              Get started
              <svg lucideArrowRight aria-hidden="true" [size]="16"></svg>
            </a>
          </nav>
        </div>
      </app-container>
    </header>
  `,
  host: {
    class: 'sticky top-0 z-40 block bg-surface/95 backdrop-blur-md',
    '(document:click)': 'close()',
    '(document:keydown.escape)': 'closeFromKeyboard()',
  },
})
export class SiteHeader {
  private readonly router = inject(Router);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly nav = viewChild<ElementRef<HTMLElement>>('nav');
  private readonly menuButton = viewChild<ElementRef<HTMLButtonElement>>('menuButton');

  protected readonly open = signal(false);
  protected readonly links: readonly NavItem[] = [
    { label: 'How it works', href: '/#how-it-works', fragment: true },
    { label: 'Start a CV', href: '/start' },
  ];
  protected readonly openNavClass =
    'fixed inset-x-0 top-20 z-20 flex flex-col gap-2 border-b border-line bg-paper px-5 py-4';
  protected readonly closedNavClass = 'hidden';

  constructor() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.open.set(false));
  }

  protected toggle(event: Event): void {
    event.stopPropagation();
    this.open.update((value) => !value);
    if (!this.open() || !this.isBrowser) {
      return;
    }
    setTimeout(() => this.nav()?.nativeElement.querySelector('a')?.focus());
  }

  protected close(): void {
    this.open.set(false);
  }

  protected closeFromKeyboard(): void {
    if (!this.open()) {
      return;
    }
    this.open.set(false);
    this.menuButton()?.nativeElement.focus();
  }

  protected onNavClick(event: Event, item: NavItem): void {
    this.close();
    if (!item.fragment || !this.isBrowser) {
      return;
    }
    const id = item.href.split('#')[1];
    if (!id) {
      return;
    }
    if (this.router.url.split('#')[0] === '/' || this.router.url === '') {
      event.preventDefault();
      document.getElementById(id)?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
    }
  }
}
