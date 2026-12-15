import { DOCUMENT } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideBell,
  LucideChevronDown,
  LucideChevronRight,
  LucideCircleQuestionMark,
  LucideFileText,
  LucideLayoutGrid,
  LucideLayoutTemplate,
  LucideLogOut,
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

type Panel = 'none' | 'notices' | 'user';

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
    LucideLogOut,
    LucideMenu,
    LucideX,
  ],
  template: `
    @if (menuOpen()) {
      <button
        class="fixed inset-0 z-30 bg-navy/40 backdrop-blur-[2px] lg:hidden"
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
          <button
            class="mt-1 inline-flex min-h-10 w-full items-center gap-2.5 rounded-xl px-3 text-sm font-medium text-muted hover:bg-green-soft hover:text-navy"
            type="button"
            (click)="openSignOut()"
          >
            <svg lucideLogOut aria-hidden="true" [size]="16"></svg>
            Sign out
          </button>
        </div>
      </aside>

      <div class="flex min-w-0 flex-col">
        <header class="sticky top-3 z-20 lg:top-4">
          @if (panel() !== 'none') {
            <button
              class="fixed inset-0 z-0 cursor-default"
              type="button"
              tabindex="-1"
              aria-hidden="true"
              (click)="panel.set('none')"
            ></button>
          }

          <div
            class="relative z-10 flex min-h-14 items-center gap-1 rounded-full border border-line bg-paper/90 py-1.5 pr-1.5 pl-1.5 shadow-sm backdrop-blur-md sm:gap-1.5 lg:pl-5"
          >
            <button
              class="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-navy hover:bg-green-soft focus-visible:ring-2 focus-visible:ring-green focus-visible:outline-none sm:size-10 lg:hidden"
              type="button"
              aria-controls="workspace-nav"
              [attr.aria-expanded]="menuOpen()"
              [attr.aria-label]="menuOpen() ? 'Close menu' : 'Open menu'"
              (click)="toggleMenu()"
            >
              @if (menuOpen()) {
                <svg lucideX aria-hidden="true" [size]="18"></svg>
              } @else {
                <svg lucideMenu aria-hidden="true" [size]="18"></svg>
              }
            </button>

            <nav class="flex min-w-0 flex-1 items-center gap-2 px-1 text-sm text-muted lg:px-0" aria-label="Breadcrumb">
              <a
                class="hidden shrink-0 font-semibold text-navy no-underline hover:text-green-ink sm:inline"
                routerLink="/dashboard"
              >
                Workspace
              </a>
              <svg lucideChevronRight class="hidden shrink-0 sm:block" aria-hidden="true" [size]="14"></svg>
              <span class="truncate text-base font-semibold text-navy sm:text-sm" aria-current="page">{{ crumb() }}</span>
            </nav>

            <div class="flex shrink-0 items-center gap-0.5 sm:gap-1">
              <a
                class="inline-flex h-11 items-center gap-1.5 rounded-full bg-green-soft px-3 text-sm font-semibold text-navy no-underline hover:bg-[#e7f5ec] focus-visible:ring-2 focus-visible:ring-green focus-visible:outline-none sm:h-10"
                routerLink="/pricing"
                [attr.aria-label]="credits() + ' free credits, view pricing'"
              >
                <svg lucideSparkles class="text-green" aria-hidden="true" [size]="15"></svg>
                <span>{{ credits() }}<span class="hidden sm:inline"> free credits</span></span>
              </a>

              <button
                class="hidden h-10 items-center gap-2 rounded-full border border-line px-3.5 text-sm font-semibold text-navy hover:bg-green-soft focus-visible:ring-2 focus-visible:ring-green focus-visible:outline-none md:inline-flex"
                type="button"
                (click)="openImport()"
              >
                <svg lucideUpload aria-hidden="true" [size]="15"></svg>
                Upload PDF
              </button>

              <button
                class="inline-flex size-11 items-center justify-center rounded-full text-navy hover:bg-green-soft focus-visible:ring-2 focus-visible:ring-green focus-visible:outline-none sm:size-10"
                type="button"
                aria-label="Notifications"
                aria-controls="notices-panel"
                [attr.aria-expanded]="panel() === 'notices'"
                (click)="toggle('notices')"
              >
                <svg lucideBell aria-hidden="true" [size]="17"></svg>
              </button>

              <button
                #userTrigger
                class="inline-flex h-11 items-center gap-1 rounded-full pr-1 pl-0.5 hover:bg-green-soft focus-visible:ring-2 focus-visible:ring-green focus-visible:outline-none sm:h-10 sm:pr-2"
                type="button"
                aria-controls="user-panel"
                [attr.aria-expanded]="panel() === 'user'"
                [attr.aria-label]="shownName() ? shownName() + ', account menu' : 'Account menu'"
                (click)="toggle('user')"
              >
                <app-avatar [imageUrl]="shownImage()" [name]="shownName()" [tone]="'solid'" alt="" />
                <svg lucideChevronDown class="hidden text-muted sm:block" aria-hidden="true" [size]="14"></svg>
              </button>
            </div>
          </div>

          @if (panel() === 'notices') {
            <div
              id="notices-panel"
              class="fixed inset-x-3 top-[4.75rem] z-20 rounded-2xl border border-line bg-paper p-4 shadow-xl sm:absolute sm:inset-x-auto sm:top-full sm:right-2 sm:mt-2 sm:w-80"
            >
              <p class="text-sm font-semibold text-navy">Notifications</p>
              <div class="mt-3 flex flex-col items-center rounded-xl bg-surface px-4 py-6 text-center">
                <span class="inline-flex size-10 items-center justify-center rounded-full bg-paper text-muted">
                  <svg lucideBell aria-hidden="true" [size]="18"></svg>
                </span>
                <p class="mt-3 text-sm font-semibold text-navy">You are all caught up</p>
                <p class="mt-1 text-sm leading-6 text-muted">Updates about your documents will show up here.</p>
              </div>
            </div>
          }

          @if (panel() === 'user') {
            <div
              id="user-panel"
              class="fixed inset-x-3 top-[4.75rem] z-20 rounded-2xl border border-line bg-paper p-2 shadow-xl sm:absolute sm:inset-x-auto sm:top-full sm:right-2 sm:mt-2 sm:w-72"
            >
              <div class="flex items-center gap-3 px-2 py-2">
                <app-avatar [imageUrl]="shownImage()" [name]="shownName()" alt="" />
                <span class="min-w-0 flex-1">
                  <span class="block truncate text-sm font-semibold text-navy">{{ shownName() || 'Your account' }}</span>
                  <span class="block text-xs text-muted">Free plan</span>
                </span>
              </div>
              <div class="mt-1 grid gap-0.5 border-t border-line pt-2">
                <a
                  class="flex min-h-11 items-center gap-2.5 rounded-xl px-3 text-sm font-medium text-navy no-underline hover:bg-green-soft"
                  routerLink="/account"
                  (click)="panel.set('none')"
                >
                  <svg lucideSettings aria-hidden="true" [size]="16"></svg>
                  Settings
                </a>
                <a
                  class="flex min-h-11 items-center gap-2.5 rounded-xl px-3 text-sm font-medium text-navy no-underline hover:bg-green-soft"
                  routerLink="/help"
                  (click)="panel.set('none')"
                >
                  <svg lucideCircleQuestionMark aria-hidden="true" [size]="16"></svg>
                  Help & getting started
                </a>
                <button
                  class="flex min-h-11 w-full items-center gap-2.5 rounded-xl px-3 text-sm font-medium text-navy hover:bg-green-soft"
                  type="button"
                  (click)="openSignOut(userTrigger)"
                >
                  <svg lucideLogOut aria-hidden="true" [size]="16"></svg>
                  Sign out
                </button>
              </div>
            </div>
          }
        </header>

        <main class="flex-1 px-1 pt-8 pb-16 sm:px-2">
          <ng-content />
        </main>
      </div>
    </div>

    <app-cv-import />

    @if (signOutOpen()) {
      <div
        class="fixed inset-0 z-[60] flex items-end justify-center bg-navy/50 backdrop-blur-[2px] sm:items-center sm:p-4"
        (click)="closeSignOut()"
      >
        <section
          class="w-full max-w-md rounded-t-3xl border border-line bg-paper px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl sm:p-7"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sign-out-title"
          aria-describedby="sign-out-description"
          [attr.aria-busy]="signingOut()"
          (click)="$event.stopPropagation()"
          (keydown)="trapFocus($event)"
        >
          <div class="mx-auto mb-4 h-1 w-10 rounded-full bg-line sm:hidden" aria-hidden="true"></div>

          <div class="flex items-start gap-4">
            <span class="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-green-soft text-green-ink">
              <svg lucideLogOut aria-hidden="true" [size]="22"></svg>
            </span>
            <div class="min-w-0 flex-1 pt-0.5">
              <h2 id="sign-out-title" class="text-xl font-semibold text-navy">Sign out of Vita?</h2>
              <p id="sign-out-description" class="mt-1.5 text-sm leading-6 text-muted">
                You will need to sign in again to access your workspace.
              </p>
            </div>
            <button
              class="-mt-1 -mr-2 hidden size-10 shrink-0 items-center justify-center rounded-full text-muted hover:bg-green-soft hover:text-navy focus-visible:ring-2 focus-visible:ring-green focus-visible:outline-none disabled:opacity-60 sm:inline-flex"
              type="button"
              aria-label="Close"
              [disabled]="signingOut()"
              (click)="closeSignOut()"
            >
              <svg lucideX aria-hidden="true" [size]="18"></svg>
            </button>
          </div>

          @if (shownName()) {
            <div class="mt-5 flex items-center gap-3 rounded-2xl bg-surface px-3 py-2.5">
              <app-avatar [imageUrl]="shownImage()" [name]="shownName()" alt="" />
              <span class="min-w-0 flex-1">
                <span class="block text-xs text-muted">Signed in as</span>
                <span class="block truncate text-sm font-semibold text-navy">{{ shownName() }}</span>
              </span>
            </div>
          }

          @if (signOutError()) {
            <p class="mt-4 rounded-xl bg-red-50 px-3 py-2.5 text-sm leading-6 text-red-700" role="alert">
              {{ signOutError() }}
            </p>
          }

          <div class="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-3">
            <button
              #cancelBtn
              class="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-line px-5 text-sm font-semibold text-navy hover:bg-surface focus-visible:ring-2 focus-visible:ring-green focus-visible:outline-none disabled:opacity-60 sm:min-h-11 sm:w-auto"
              type="button"
              [disabled]="signingOut()"
              (click)="closeSignOut()"
            >
              Cancel
            </button>
            <button
              class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-green px-5 text-sm font-semibold text-white hover:bg-green-dark focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-wait disabled:opacity-70 sm:min-h-11 sm:w-auto"
              type="button"
              [disabled]="signingOut()"
              (click)="confirmSignOut()"
            >
              @if (signingOut()) {
                <svg class="size-4 animate-spin motion-reduce:animate-none" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity="0.3" stroke-width="3" />
                  <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                </svg>
                Signing out
              } @else if (signOutError()) {
                Try again
              } @else {
                Sign out
              }
            </button>
          </div>
        </section>
      </div>
    }
  `,
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
})
export class WorkspaceShell {
  private readonly clerk = inject(ClerkService, { optional: true });
  private readonly importer = inject(CvImportGate);
  private readonly doc = inject(DOCUMENT);
  private readonly cancelButton = viewChild<ElementRef<HTMLButtonElement>>('cancelBtn');
  private opener: HTMLElement | null = null;

  readonly crumb = input.required<string>();
  readonly name = input('');
  readonly imageUrl = input('');
  readonly credits = input(3);

  protected readonly menuOpen = signal(false);
  protected readonly panel = signal<Panel>('none');
  protected readonly signOutOpen = signal(false);
  protected readonly signingOut = signal(false);
  protected readonly signOutError = signal('');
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

  constructor() {
    effect(() => {
      const locked = this.signOutOpen() || this.menuOpen();
      this.doc.body.classList.toggle('overflow-hidden', locked);
    });
    inject(DestroyRef).onDestroy(() => this.doc.body.classList.remove('overflow-hidden'));
  }

  protected onEscape(): void {
    if (this.signOutOpen()) {
      this.closeSignOut();
    } else if (this.panel() !== 'none') {
      this.panel.set('none');
    } else if (this.menuOpen()) {
      this.menuOpen.set(false);
    }
  }

  protected toggleMenu(): void {
    this.panel.set('none');
    this.menuOpen.update((open) => !open);
  }

  protected toggle(next: Exclude<Panel, 'none'>): void {
    this.menuOpen.set(false);
    this.panel.update((current) => (current === next ? 'none' : next));
  }

  protected openImport(): void {
    this.menuOpen.set(false);
    this.panel.set('none');
    this.importer.open.set(true);
  }

  protected openSignOut(opener?: HTMLElement): void {
    this.opener = opener ?? (this.doc.activeElement as HTMLElement | null);
    this.menuOpen.set(false);
    this.panel.set('none');
    this.signOutError.set('');
    this.signOutOpen.set(true);
    setTimeout(() => this.cancelButton()?.nativeElement.focus());
  }

  protected closeSignOut(): void {
    if (this.signingOut() || !this.signOutOpen()) {
      return;
    }
    this.signOutOpen.set(false);
    if (this.opener?.isConnected) {
      this.opener.focus();
    }
  }

  protected trapFocus(event: KeyboardEvent): void {
    if (event.key !== 'Tab') {
      return;
    }
    const nodes = Array.from(
      (event.currentTarget as HTMLElement).querySelectorAll<HTMLElement>('button:not([disabled])'),
    );
    if (!nodes.length) {
      event.preventDefault();
      return;
    }
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    const active = this.doc.activeElement;
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  protected async confirmSignOut(): Promise<void> {
    if (this.signingOut()) {
      return;
    }
    const clerk = this.clerk?.clerk();
    if (!clerk) {
      this.signOutError.set('Sign out is not ready yet. Refresh the page and try again.');
      return;
    }

    this.signingOut.set(true);
    this.signOutError.set('');
    try {
      await clerk.signOut({ redirectUrl: '/' });
    } catch {
      this.signOutError.set('We could not sign you out. Check your connection and try again.');
      this.signingOut.set(false);
    }
  }
}