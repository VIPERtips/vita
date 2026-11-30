import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ClerkUserProfileComponent } from 'ngx-clerk';
import { WorkspaceShell } from '../../shared/layout/workspace-shell';
import { Button } from '../../shared/ui/button';

@Component({
  selector: 'app-account',
  imports: [WorkspaceShell, ClerkUserProfileComponent, Button, RouterLink],
  template: `
    <app-workspace-shell crumb="Settings">
      <div class="mx-auto max-w-3xl">
        <h1 id="account-heading" class="font-display text-3xl text-navy">Your account</h1>
        <p class="mt-3 max-w-xl text-base leading-7 text-muted">
          Update how you sign in. Your career profile is on the dashboard. This page does not build a CV yet.
        </p>

        <div
          class="relative mt-10 overflow-hidden rounded-[1.5rem] border border-line bg-paper/90 p-3 sm:p-5"
        >
          <div
            aria-hidden="true"
            class="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,#edf5e9,transparent_70%)]"
          ></div>
          <div class="relative clerk-theme">
            <clerk-user-profile />
          </div>
        </div>

        <div class="mt-8 flex flex-wrap gap-3">
          <a appButton routerLink="/dashboard">Open dashboard</a>
          <a appButton variant="secondary" routerLink="/">Back to home</a>
        </div>
      </div>
    </app-workspace-shell>
  `,
})
export class Account {}
