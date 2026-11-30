import { isPlatformBrowser, NgTemplateOutlet } from '@angular/common';
import { Component, ElementRef, PLATFORM_ID, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { LucideMenu, LucideX } from '@lucide/angular';
import {
  ClerkSignedInDirective,
  ClerkSignedOutDirective,
  ClerkUserButtonComponent,
} from 'ngx-clerk';
import { filter } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Button } from '../ui/button';
import { Logo } from '../ui/logo';

interface NavItem {
  label: string;
  href: string;
}

@Component({
  selector: 'app-site-header',
  imports: [
    NgTemplateOutlet,
    RouterLink,
    RouterLinkActive,
    LucideMenu,
    LucideX,
    Button,
    Logo,
    ClerkSignedInDirective,
    ClerkSignedOutDirective,
    ClerkUserButtonComponent,
  ],
  template: `
    <div class="px-3 pt-4 sm:px-6" (click)="$event.stopPropagation()">
      <div
        class="relative mx-auto flex max-w-5xl items-center gap-2 rounded-full border border-line bg-paper/95 px-2.5 py-2 shadow-[0_16px_40px_-28px_rgba(11,23,56,0.55)] backdrop-blur-md sm:gap-3 sm:px-3"
      >
        <app-logo />

        <nav aria-label="Main" class="ms-2 hidden items-center gap-1 lg:flex">
          @for (item of links; track item.href) {
            <a
              class="inline-flex min-h-10 items-center rounded-full px-3.5 text-sm font-medium text-muted no-underline transition-colors hover:bg-green-soft hover:text-green-ink"
              [routerLink]="item.href"
              routerLinkActive="!bg-green-soft !text-green-ink"
            >
              {{ item.label }}
            </a>
          }
        </nav>

        <div class="ms-auto hidden items-center gap-2 sm:flex">
          <ng-container *ngTemplateOutlet="authActions; context: { mobile: false }" />
        </div>

        <button
          #menuButton
          type="button"
          class="ms-auto inline-flex size-11 items-center justify-center rounded-full text-navy lg:hidden"
          [attr.aria-expanded]="open()"
          aria-controls="site-nav"
          (click)="toggle($event)"
        >
          <span class="sr-only">{{ open() ? 'Close menu' : 'Open menu' }}</span>
          @if (open()) {
            <svg lucideX aria-hidden="true" [size]="20"></svg>
          } @else {
            <svg lucideMenu aria-hidden="true" [size]="20"></svg>
          }
        </button>

        <nav
          #nav
          id="site-nav"
          aria-label="Mobile"
          class="absolute inset-x-0 top-[calc(100%+0.6rem)] z-20 flex flex-col gap-1 rounded-[1.5rem] border border-line bg-paper p-3 shadow-[0_18px_40px_-24px_rgba(11,23,56,0.35)] lg:hidden"
          [class.hidden]="!open()"
        >
          @for (item of links; track item.href) {
            <a
              class="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-navy no-underline hover:bg-green-soft"
              [routerLink]="item.href"
              routerLinkActive="bg-green-soft text-green-ink"
              (click)="close()"
            >
              {{ item.label }}
            </a>
          }
          <ng-container *ngTemplateOutlet="authActions; context: { mobile: true }" />
        </nav>
      </div>
    </div>

    <ng-template #authActions let-mobile="mobile">
      @if (clerkConfigured) {
        <ng-container *clerkSignedOut>
          <a
            class="inline-flex min-h-10 items-center rounded-full px-3 text-sm font-semibold text-navy no-underline hover:text-green-ink"
            [class.w-full]="mobile"
            routerLink="/sign-in"
            (click)="close()"
          >
            Sign in
          </a>
          <a
            appButton
            class="!rounded-full"
            [class.w-full]="mobile"
            routerLink="/start"
            (click)="close()"
          >
            Build my CV
          </a>
        </ng-container>
        <ng-container *clerkSignedIn>
          <a
            class="inline-flex min-h-10 items-center rounded-full px-3 text-sm font-semibold text-navy no-underline hover:text-green-ink"
            routerLink="/dashboard"
            (click)="close()"
          >
            Dashboard
          </a>
          <a
            appButton
            class="!rounded-full"
            [class.w-full]="mobile"
            routerLink="/start"
            (click)="close()"
          >
            Build my CV
          </a>
          <clerk-user-button />
        </ng-container>
      } @else {
        <a
          class="inline-flex min-h-10 items-center rounded-full px-3 text-sm font-semibold text-navy no-underline hover:text-green-ink"
          [class.w-full]="mobile"
          routerLink="/sign-in"
          (click)="close()"
        >
          Sign in
        </a>
        <a
          appButton
          class="!rounded-full"
          [class.w-full]="mobile"
          routerLink="/start"
          (click)="close()"
        >
          Build my CV
        </a>
      }
    </ng-template>
  `,
  host: {
    class: 'sticky top-0 z-40 block',
    '(document:click)': 'close()',
    '(document:keydown.escape)': 'closeFromKeyboard()',
  },
})
export class SiteHeader {
  private readonly router = inject(Router);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly nav = viewChild<ElementRef<HTMLElement>>('nav');
  private readonly menuButton = viewChild<ElementRef<HTMLButtonElement>>('menuButton');

  protected readonly clerkConfigured = Boolean(environment.clerkPublishableKey);
  protected readonly open = signal(false);
  protected readonly links: readonly NavItem[] = [
    { label: 'Templates', href: '/templates' },
    { label: 'About us', href: '/about' },
    { label: 'Pricing', href: '/pricing' },
  ];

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
}
