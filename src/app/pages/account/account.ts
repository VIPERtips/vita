import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ClerkUserProfileComponent } from 'ngx-clerk';
import { Button } from '../../shared/ui/button';
import { Section } from '../../shared/ui/section';

@Component({
  selector: 'app-account',
  imports: [ClerkUserProfileComponent, Section, Button, RouterLink],
  template: `
    <section
      appSection
      tone="surface"
      class="min-h-[calc(100dvh-5rem)]"
      aria-labelledby="account-heading"
    >
      <div class="mx-auto max-w-3xl py-4">
        <h1 id="account-heading" class="type-title text-balance">Your account</h1>
        <p class="mt-3 max-w-xl text-base leading-8 text-muted">
          Manage your signed-in profile here. Career documents and the full editor come in later
          phases.
        </p>

        <div class="mt-8 overflow-hidden rounded-panel border border-line bg-paper p-2 sm:p-4">
          <clerk-user-profile />
        </div>

        <div class="mt-8 flex flex-wrap gap-3">
          <a appButton routerLink="/start">Continue a CV draft</a>
          <a appButton variant="secondary" routerLink="/">Back to homepage</a>
        </div>
      </div>
    </section>
  `,
})
export class Account {}
