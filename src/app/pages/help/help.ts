import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WorkspaceShell } from '../../shared/layout/workspace-shell';

@Component({
  selector: 'app-help',
  imports: [WorkspaceShell, RouterLink],
  template: `
    <app-workspace-shell crumb="Help">
      <h1 class="font-display text-[2rem] leading-[1.12] font-medium tracking-tight text-navy sm:text-5xl">
        Help and getting started
      </h1>
      <p class="mt-3 max-w-xl text-base leading-7 text-muted">
        Vita writes a CV or cover letter only from notes you provide, then places a CV in the layout you pick.
      </p>
      <ul class="mt-6 grid max-w-xl gap-3">
        @for (item of links; track item.href) {
          <li>
            <a
              class="block rounded-2xl border border-line bg-paper px-4 py-3 no-underline hover:border-green"
              [routerLink]="item.href"
            >
              <span class="block text-sm font-semibold text-navy">{{ item.label }}</span>
              <span class="mt-1 block text-sm text-muted">{{ item.detail }}</span>
            </a>
          </li>
        }
      </ul>
    </app-workspace-shell>
  `,
})
export class Help {
  protected readonly links = [
    { href: '/onboarding', label: 'Career profile', detail: 'Name, role, and a short summary you can edit.' },
    { href: '/start', label: 'Build a CV', detail: 'No account needed. Add your notes, a job, and a layout.' },
    { href: '/templates', label: 'CV layouts', detail: 'Look through the page designs.' },
    { href: '/tailor', label: 'Tailor to a job', detail: 'Build a CV for one vacancy from your career profile.' },
    { href: '/account', label: 'Account', detail: 'Update how you sign in.' },
  ] as const;
}
