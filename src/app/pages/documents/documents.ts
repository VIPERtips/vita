import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeldCvStore } from '../../shared/profile/held-cv';
import { WorkspaceShell } from '../../shared/layout/workspace-shell';
import { Button } from '../../shared/ui/button';
import { CvImportGate } from '../../shared/ui/cv-import';

@Component({
  selector: 'app-documents',
  imports: [WorkspaceShell, Button, RouterLink],
  template: `
    <app-workspace-shell crumb="My documents">
      <h1 class="font-display text-[2rem] leading-[1.12] font-medium tracking-tight text-navy sm:text-5xl">
        My documents
      </h1>
      <p class="mt-2 max-w-xl text-[15px] text-muted">
        CVs you build will be listed here. An uploaded PDF stays in this browser for this visit and is not read into
        your profile.
      </p>

      @if (cv.file(); as file) {
        <article class="mt-6 max-w-xl rounded-[1.5rem] border border-line bg-paper p-5">
          <p class="text-[0.68rem] font-bold tracking-[0.16em] text-green-ink uppercase">In this browser</p>
          <h2 class="mt-2 font-semibold text-navy">{{ file.name }}</h2>
          <p class="mt-1 text-sm text-muted">{{ sizeLabel() }}</p>
        </article>
      } @else {
        <article class="mt-6 max-w-xl rounded-[1.5rem] border border-dashed border-line bg-paper px-6 py-10">
          <h2 class="font-display text-2xl text-navy">Nothing saved yet.</h2>
          <p class="mt-2 text-sm leading-6 text-muted">
            Build a CV to start a document, or upload a PDF to keep it handy.
          </p>
        </article>
      }

      <div class="mt-6 flex flex-wrap gap-3">
        <a class="!rounded-full" appButton routerLink="/start">Build a CV</a>
        <button class="!rounded-full" appButton type="button" variant="secondary" (click)="importer.open.set(true)">
          Upload PDF
        </button>
      </div>
    </app-workspace-shell>
  `,
})
export class Documents {
  protected readonly cv = inject(HeldCvStore);
  protected readonly importer = inject(CvImportGate);

  protected readonly sizeLabel = computed(() => {
    const file = this.cv.file();
    if (!file) {
      return '';
    }
    if (file.size >= 1024 * 1024) {
      return `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
    }
    return `${Math.max(1, Math.round(file.size / 1024))} KB`;
  });
}
