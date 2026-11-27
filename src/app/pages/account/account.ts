import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight } from '@lucide/angular';
import { ClerkUserProfileComponent } from 'ngx-clerk';
import { Button } from '../../shared/ui/button';

@Component({
  selector: 'app-account',
  imports: [ClerkUserProfileComponent, Button, RouterLink, LucideArrowRight],
  template: `
    <div class="relative min-h-[calc(100dvh-5rem)] overflow-hidden">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute top-10 right-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,#dcebd1_0%,transparent_70%)]"
      ></div>

      <div class="relative mx-auto max-w-3xl px-5 py-14 sm:px-10">
        <p class="type-kicker text-green-ink">Signed in</p>
        <h1 id="account-heading" class="type-title mt-4 text-balance">Your account</h1>
        <p class="mt-4 max-w-xl text-base leading-8 text-muted">
          Manage your signed-in profile here. Career documents and the full editor come in later
          phases.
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
          <a appButton routerLink="/start">
            Continue a CV draft
            <svg lucideArrowRight aria-hidden="true" [size]="16"></svg>
          </a>
          <a appButton variant="secondary" routerLink="/">Back to homepage</a>
        </div>
      </div>
    </div>
  `,
})
export class Account {}
