import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideBell,
  LucideChevronDown,
  LucideChevronRight,
  LucideCircleQuestionMark,
  LucideFileText,
  LucideLayoutGrid,
  LucideLayoutTemplate,
  LucideMail,
  LucideMenu,
  LucidePlus,
  LucideSettings,
  LucideSparkles,
  LucideUpload,
  LucideUserRound,
  LucideX,
} from '@lucide/angular';
import { ClerkService } from 'ngx-clerk';
import { Avatar } from '../ui/avatar';
import { CvImport, CvImportGate } from '../ui/cv-import';
import { Logo } from '../ui/logo';

@Component({
  selector: 'app-workspace-shell',
  imports: [
    RouterLink,
    RouterLinkActive,
    Logo,
    Avatar,
    CvImport,
    LucidePlus,
    LucideLayoutGrid,
    LucideUserRound,
    LucideFileText,
    LucideLayoutTemplate,
    LucideSparkles,
    LucideMail,
    LucideUpload,
    LucideCircleQuestionMark,
    LucideSettings,
    LucideChevronDown,
    LucideChevronRight,
    LucideBell,
    LucideMenu,
    LucideX,
  ],
  template: `
    @if (menuOpen()) {
      <button
        class="fixed inset-0 z-30 bg-navy/40 lg:hidden"
        type="button"
        aria-label="Close menu"
        (click)="menuOpen.set(false)"
      ></button>
    }

    <div class="min-h-dvh p-3 lg:grid lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:items-start lg:gap-4 lg:p-4">
      <aside id="workspace-nav" [class]="sidebarClass()">
        <div class="px-4 pt-4">
          <app-logo href="/dashboard" label="Vita, dashboard" />
        </div>

        <div class="px-3 pt-4">
          <a
            class="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-green text-sm font-semibold text-white no-underline hover:bg-green-dark"
            routerLink="/start"
            (click)="menuOpen.set(false)"
          >
            <svg lucidePlus aria-hidden="true" [size]="16"></svg>
            New document
          </a>
        </div>

        <p class="mt-6 px-5 text-[0.68rem] font-bold tracking-[0.16em] text-muted uppercase">Workspace</p>
        <nav class="mt-2 grid gap-0.5 px-3" aria-label="Workspace">
          @for (item of links; track item.href) {
            <a
              class="inline-flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-sm font-semibold text-navy no-underline hover:bg-[#f3faf5] aria-[current=page]:bg-[#e7f5ec] aria-[current=page]:text-[#157a42]"
              routerLinkActive
              [routerLink]="item.href"
              [routerLinkActiveOptions]="{ exact: item.exact }"
              (click)="menuOpen.set(false)"
            >
              @switch (item.icon) {
                @case ('overview') {
                  <svg lucideLayoutGrid aria-hidden="true" [size]="16"></svg>
                }
                @case ('profile') {
                  <svg lucideUserRound aria-hidden="true" [size]="16"></svg>
                }
                @case ('documents') {
                  <svg lucideFileText aria-hidden="true" [size]="16"></svg>
                }
                @case ('templates') {
                  <svg lucideLayoutTemplate aria-hidden="true" [size]="16"></svg>
                }
                @case ('tailor') {
                  <svg lucideSparkles aria-hidden="true" [size]="16"></svg>
                }
                @case ('letters') {
                  <svg lucideMail aria-hidden="true" [size]="16"></svg>
                }
              }
              <span class="truncate">{{ item.label }}</span>
              @if (item.dot) {
                <span class="ml-auto size-1.5 shrink-0 rounded-full bg-green" aria-hidden="true"></span>
              }
            </a>
          }
        </nav>

        <div class="mt-auto px-3 pt-6 pb-3">
          <div class="rounded-2xl bg-navy px-4 py-4 text-paper">
            <p class="text-sm font-semibold">Already have a CV?</p>
            <p class="mt-1 text-xs leading-5 text-paper/75">Upload a PDF and start from what you have.</p>
            <button
              class="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-paper text-sm font-semibold text-navy hover:bg-green-soft"
              type="button"
              (click)="openImport()"
            >
              <svg lucideUpload aria-hidden="true" [size]="15"></svg>
              Upload PDF
            </button>
          </div>

          <div class="mt-3 grid gap-0.5">
            <a
              class="inline-flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-sm font-medium text-navy no-underline hover:bg-[#f3faf5] aria-[current=page]:bg-[#e7f5ec] aria-[current=page]:text-[#157a42]"
              routerLink="/help"
              routerLinkActive
              (click)="menuOpen.set(false)"
            >
              <svg lucideCircleQuestionMark aria-hidden="true" [size]="16"></svg>
              Help & getting started
            </a>
            <a
              class="inline-flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-sm font-medium text-navy no-underline hover:bg-[#f3faf5] aria-[current=page]:bg-[#e7f5ec] aria-[current=page]:text-[#157a42]"
              routerLink="/account"
              routerLinkActive
              (click)="menuOpen.set(false)"
            >
              <svg lucideSettings aria-hidden="true" [size]="16"></svg>
              Settings
            </a>
          </div>

          <a
            class="mt-1 flex min-h-14 items-center gap-2.5 rounded-2xl px-2 no-underline hover:bg-green-soft"
            routerLink="/account"
            [attr.aria-label]="shownName() ? shownName() + ', account settings' : 'Account settings'"
            (click)="menuOpen.set(false)"
          >
            <app-avatar [imageUrl]="shownImage()" [name]="shownName()" alt="" />
            <span class="min-w-0 flex-1">
              <span class="block truncate text-sm font-semibold text-navy">{{ shownName() || 'Your account' }}</span>
              <span class="block text-xs text-muted">Free plan</span>
            </span>
            <svg lucideChevronDown class="shrink-0 text-muted" aria-hidden="true" [size]="16"></svg>
          </a>
        </div>
      </aside>

      <div class="flex min-w-0 flex-col">
        <header class="sticky top-3 z-20 lg:top-4">
          <div class="flex min-h-14 items-center gap-2 rounded-full bg-paper py-1.5 pr-1.5 pl-3 sm:pl-5">
          <button
            class="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-navy hover:bg-green-soft lg:hidden"
            type="button"
            aria-controls="workspace-nav"
            [attr.aria-expanded]="menuOpen()"
            [attr.aria-label]="menuOpen() ? 'Close menu' : 'Open menu'"
            (click)="menuOpen.update((open) => !open)"
          >
            @if (menuOpen()) {
              <svg lucideX aria-hidden="true" [size]="18"></svg>
            } @else {
              <svg lucideMenu aria-hidden="true" [size]="18"></svg>
            }
          </button>

          <p class="flex min-w-0 items-center gap-2 text-sm text-muted">
            <a class="shrink-0 font-semibold text-navy no-underline hover:text-green-ink" routerLink="/dashboard">Workspace</a>
            <svg lucideChevronRight class="shrink-0" aria-hidden="true" [size]="14"></svg>
            <span class="truncate font-semibold text-navy">{{ crumb() }}</span>
          </p>

          <div class="ml-auto flex shrink-0 items-center">
            <a
              class="inline-flex h-10 items-center gap-1.5 rounded-full px-2.5 text-sm font-semibold text-navy no-underline hover:bg-green-soft"
              routerLink="/pricing"
              title="Pricing preview"
            >
              <svg lucideSparkles class="text-green" aria-hidden="true" [size]="15"></svg>
              <span class="hidden sm:inline">3 free credits</span>
            </a>
            <button
              class="inline-flex h-10 items-center gap-2 rounded-full px-2.5 text-sm font-semibold text-navy hover:bg-green-soft"
              type="button"
              (click)="openImport()"
            >
              <svg lucideUpload aria-hidden="true" [size]="15"></svg>
              <span class="hidden md:inline">Upload PDF</span>
            </button>
            <div class="relative">
              <button
                class="inline-flex size-10 items-center justify-center rounded-full text-navy hover:bg-green-soft"
                type="button"
                aria-label="Notifications"
                [attr.aria-expanded]="notices()"
                (click)="notices.update((open) => !open)"
              >
                <svg lucideBell aria-hidden="true" [size]="16"></svg>
              </button>
              @if (notices()) {
                <button
                  class="fixed inset-0 z-10 cursor-default"
                  type="button"
                  aria-label="Close notifications"
                  (click)="notices.set(false)"
                ></button>
                <div class="absolute right-0 z-20 mt-2 w-64 rounded-2xl border border-line bg-paper p-4 shadow-lg">
                  <p class="text-sm font-semibold text-navy">Notifications</p>
                  <p class="mt-1 text-sm leading-6 text-muted">No notifications yet.</p>
                </div>
              }
            </div>
            <a
              class="inline-flex size-10 items-center justify-center rounded-full"
              routerLink="/account"
              [attr.aria-label]="shownName() ? shownName() + ', account settings' : 'Account settings'"
            >
              <app-avatar [imageUrl]="shownImage()" [name]="shownName()" [tone]="'solid'" alt="" />
            </a>
          </div>
          </div>
        </header>

        <main class="flex-1 px-1 pt-8 pb-16 sm:px-2">
          <ng-content />
        </main>
      </div>
    </div>

    <app-cv-import />
  `,
})
export class WorkspaceShell {
  private readonly clerk = inject(ClerkService, { optional: true });
  private readonly importer = inject(CvImportGate);

  readonly crumb = input.required<string>();
  readonly name = input('');
  readonly imageUrl = input('');

  protected readonly menuOpen = signal(false);
  protected readonly notices = signal(false);
  protected readonly sidebarClass = computed(() => {
    const base =
      'w-[17.5rem] flex-col self-start overflow-y-auto rounded-[1.75rem] bg-paper lg:sticky lg:top-4 lg:z-auto lg:flex lg:h-[calc(100dvh-2rem)]';
    return this.menuOpen()
      ? `${base} fixed top-3 left-3 z-40 flex h-[calc(100dvh-1.5rem)] shadow-xl`
      : `${base} hidden`;
  });

  private readonly accountName = computed(() => {
    const user = this.clerk?.user();
    if (!user) {
      return '';
    }
    return [user.firstName, user.lastName].filter(Boolean).join(' ');
  });

  private readonly accountImage = computed(() => {
    const user = this.clerk?.user();
    return user?.hasImage ? user.imageUrl : '';
  });

  protected readonly shownName = computed(() => this.name() || this.accountName());
  protected readonly shownImage = computed(() => this.imageUrl() || this.accountImage());

  protected readonly links = [
    { href: '/dashboard', label: 'Overview', icon: 'overview', exact: true, dot: false },
    { href: '/onboarding', label: 'Career profile', icon: 'profile', exact: true, dot: false },
    { href: '/documents', label: 'My documents', icon: 'documents', exact: true, dot: false },
    { href: '/templates', label: 'Templates', icon: 'templates', exact: true, dot: false },
    { href: '/tailor', label: 'Tailor to a job', icon: 'tailor', exact: true, dot: true },
    { href: '/cover-letters', label: 'Cover letters', icon: 'letters', exact: true, dot: false },
  ] as const;

  protected openImport(): void {
    this.menuOpen.set(false);
    this.notices.set(false);
    this.importer.open.set(true);
  }
}
