import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WorkspaceShell } from '../../shared/layout/workspace-shell';
import { Button } from '../../shared/ui/button';

@Component({
  selector: 'app-cover-letters',
  imports: [WorkspaceShell, Button, RouterLink],
  template: `
    <app-workspace-shell crumb="Cover letters">
      <h1 class="font-display text-[2rem] leading-[1.12] font-medium tracking-tight text-navy sm:text-5xl">
        A letter that sounds like you.
      </h1>
      <p class="mt-3 max-w-xl text-base leading-7 text-muted">
        Cover letters are not written here yet. Your career profile is the source for anything you send. Tailor a
        vacancy when you want to see which of your own words meet the role.
      </p>
      <div class="mt-6 flex flex-wrap gap-3">
        <a class="!rounded-full" appButton routerLink="/onboarding">Open career profile</a>
        <a class="!rounded-full" appButton variant="secondary" routerLink="/tailor">Tailor to a job</a>
      </div>
    </app-workspace-shell>
  `,
})
export class CoverLetters {}
