
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import { WorkspaceShell } from '../../shared/layout/workspace-shell';
import { AccountService } from '../../../service/account.service';
import { ProfileTab } from './profile-tab';
import { SecurityTab } from './security-tab';

type TabId = 'profile' | 'security';

@Component({
  selector: 'app-account',
  imports: [WorkspaceShell, ProfileTab, SecurityTab],
  template: `
    <app-workspace-shell crumb="Settings">
      <main class="mx-auto w-full max-w-7xl px-4 pb-12 sm:px-6 lg:px-8 xl:px-10">
        <header class="mb-8 border-b border-line pb-7 sm:mb-10 sm:pb-9">
          <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div class="max-w-3xl">
              <h1
                id="account-heading"
                class="font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
              >
                Settings
              </h1>
            </div>
          </div>
        </header>

        <div class="grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)]">
          <aside class="min-w-0 lg:sticky lg:top-6 lg:self-start">
            <nav
              role="tablist"
              aria-label="Account settings sections"
              aria-orientation="horizontal"
              class="flex w-full gap-2 overflow-x-auto rounded-2xl border border-line bg-white p-2 lg:flex-col lg:overflow-visible"
              (keydown)="onKey($event)"
            >
              @for (item of tabs; track item.id) {
                <button
                  type="button"
                  role="tab"
                  [id]="'tab-' + item.id"
                  [attr.aria-selected]="tab() === item.id"
                  [attr.aria-controls]="'panel-' + item.id"
                  [tabindex]="tab() === item.id ? 0 : -1"
                  [class]="tabClass(item.id)"
                  (click)="select(item.id)"
                >
                  <span
                    class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition"
                    [class]="tab() === item.id ? 'bg-green-50 text-green-800' : 'bg-slate-100 text-muted group-hover:text-navy'"
                  >
                    @if (item.id === 'profile') {
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.7"
                        class="h-5 w-5"
                      >
                        <circle cx="12" cy="8" r="3.5"/>
                        <path d="M5 20a7 7 0 0 1 14 0"/>
                      </svg>
                    } @else {
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.7"
                        class="h-5 w-5"
                      >
                        <rect x="5" y="10" width="14" height="11" rx="2"/>
                        <path d="M8 10V7a4 4 0 0 1 8 0v3"/>
                      </svg>
                    }
                  </span>

                  <span class="min-w-0 flex-1 text-left">
                    <span class="block text-sm font-semibold">
                      {{ item.label }}
                    </span>
                  </span>

                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    class="ml-auto hidden h-4 w-4 shrink-0 lg:block"
                    [class]="tab() === item.id ? 'text-green-700' : 'text-transparent'"
                  >
                    <path d="m9 18 6-6-6-6"/>
                  </svg>
                </button>
              }
            </nav>
          </aside>

          <section class="min-w-0">
            <div
              role="tabpanel"
              tabindex="0"
              [id]="'panel-' + tab()"
              [attr.aria-labelledby]="'tab-' + tab()"
              class="min-w-0 outline-none"
            >
              @if (account.loaded()) {
                @if (tab() === 'profile') {
                  <app-profile-tab />
                } @else {
                  <app-security-tab />
                }
              } @else {
                <div class="space-y-6" aria-busy="true">
                  <div class="space-y-2">
                    <div class="h-7 w-48 animate-pulse rounded-lg bg-line/70 motion-reduce:animate-none"></div>
                    <div class="h-4 w-72 max-w-full animate-pulse rounded-lg bg-line/50 motion-reduce:animate-none"></div>
                  </div>

                  @for (row of [1, 2, 3]; track row) {
                    <div class="rounded-2xl border border-line bg-white p-5 sm:p-7">
                      <div class="h-5 w-36 animate-pulse rounded-lg bg-line/70 motion-reduce:animate-none"></div>
                      <div class="mt-5 h-12 w-full animate-pulse rounded-xl bg-line/50 motion-reduce:animate-none"></div>
                    </div>
                  }
                </div>
              }
            </div>
          </section>
        </div>
      </main>

      <div
        role="status"
        aria-live="polite"
        class="pointer-events-none fixed inset-x-4 bottom-5 z-50 flex justify-center"
      >
        @if (account.notice()) {
          <p class="max-w-md rounded-xl border border-line bg-white px-5 py-3 text-sm font-medium text-navy shadow-lg">
            {{ account.notice() }}
          </p>
        }
      </div>
    </app-workspace-shell>
  `,
})
export class Account {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly account = inject(AccountService);

  protected readonly tabs: {
    id: TabId;
    label: string;
  }[] = [
    {
      id: 'profile',
      label: 'Profile',
    },
    {
      id: 'security',
      label: 'Security',
    },
  ];

  protected readonly tab = toSignal(
    this.route.queryParamMap.pipe(
      map(
        (params): TabId =>
          params.get('tab') === 'security' ? 'security' : 'profile',
      ),
    ),
    { initialValue: 'profile' as TabId },
  );

  protected tabClass(id: TabId) {
    const base =
      'group flex min-h-12 min-w-max flex-1 cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-navy outline-none transition focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 lg:w-full lg:min-w-0 lg:flex-none';

    return this.tab() === id
      ? `${base} bg-slate-50`
      : `${base} bg-transparent hover:bg-slate-50`;
  }

  protected select(id: TabId) {
    if (this.tab() === id) return;

    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        tab: id === 'profile' ? null : id,
      },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  protected onKey(event: KeyboardEvent) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
      return;
    }

    event.preventDefault();

    const next: TabId =
      this.tab() === 'profile' ? 'security' : 'profile';

    this.select(next);

    requestAnimationFrame(() => {
      document.getElementById(`tab-${next}`)?.focus();
    });
  }
}
