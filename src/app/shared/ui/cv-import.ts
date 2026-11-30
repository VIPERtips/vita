import { Component, Injectable, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideLock, LucideUpload, LucideX } from '@lucide/angular';
import { Button } from './button';
import { HeldCvStore } from '../profile/held-cv';

@Injectable({ providedIn: 'root' })
export class CvImportGate {
  readonly open = signal(false);
}

@Component({
  selector: 'app-cv-import',
  imports: [RouterLink, Button, LucideX, LucideUpload, LucideLock],
  template: `
    @if (gate.open()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center bg-navy/45 px-4 py-8" (click)="close()">
        <div
          class="w-full max-w-md rounded-[1.75rem] bg-paper p-6 shadow-2xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="import-cv-title"
          tabindex="-1"
          (click)="$event.stopPropagation()"
          (keydown.escape)="close()"
        >
          <div class="flex items-start justify-between gap-4">
            <div>
              <p class="text-[0.68rem] font-bold tracking-[0.16em] text-green-ink uppercase">Import a PDF</p>
              <h2 id="import-cv-title" class="mt-2 font-display text-3xl text-navy">Improve an existing CV</h2>
            </div>
            <button
              class="inline-flex size-10 items-center justify-center rounded-full border border-line text-navy hover:bg-green-soft"
              type="button"
              aria-label="Close"
              (click)="close()"
            >
              <svg lucideX aria-hidden="true" [size]="16"></svg>
            </button>
          </div>

          <ol class="mt-5 flex items-center gap-2" aria-label="Import steps">
            @for (label of steps; track label; let index = $index) {
              <li class="flex items-center gap-2">
                <span
                  class="inline-flex size-6 items-center justify-center rounded-full text-xs font-bold"
                  [class]="index === step() ? 'bg-navy text-white' : 'bg-green-mist text-muted'"
                >
                  {{ index + 1 }}
                </span>
                <span class="text-sm" [class]="index === step() ? 'font-semibold text-navy' : 'text-muted'">
                  {{ label }}
                </span>
              </li>
              @if (index < steps.length - 1) {
                <li class="h-px w-6 bg-line" aria-hidden="true"></li>
              }
            }
          </ol>

          @if (step() === 0) {
            <label
              class="mt-5 flex cursor-pointer flex-col items-center rounded-[1.25rem] border border-dashed border-green bg-[#f4faf2] px-6 py-10 text-center"
              (dragover)="allow($event)"
              (drop)="drop($event)"
            >
              <input class="sr-only" type="file" accept="application/pdf,.pdf" (change)="pick($event)" />
              <span class="inline-flex size-12 items-center justify-center rounded-2xl bg-green-soft text-green-ink">
                <svg lucideUpload aria-hidden="true" [size]="20"></svg>
              </span>
              <span class="mt-4 font-display text-2xl text-navy">Drop your CV here</span>
              <span class="mt-2 text-sm text-muted">
                or <span class="font-semibold text-green-ink underline">browse files</span> · PDF only · up to 5 MB
              </span>
            </label>
          } @else if (step() === 1) {
            <div class="mt-5 rounded-[1.25rem] border border-line bg-green-soft/50 px-5 py-6">
              <p class="font-semibold text-navy">{{ held.file()?.name }}</p>
              <p class="mt-1 text-sm text-muted">{{ sizeLabel() }}</p>
              <p class="mt-3 text-sm leading-6 text-muted">
                The file stays in this browser for this visit. Vita does not copy jobs, dates, or qualifications out of it.
              </p>
            </div>
            <div class="mt-4 flex flex-wrap gap-3">
              <button class="!rounded-full" appButton type="button" (click)="step.set(2)">Continue</button>
              <button class="!rounded-full" appButton type="button" variant="secondary" (click)="step.set(0)">
                Choose another file
              </button>
            </div>
          } @else {
            <div class="mt-5 rounded-[1.25rem] border border-line px-5 py-6">
              <p class="font-semibold text-navy">Pick a layout when you are ready.</p>
              <p class="mt-2 text-sm leading-6 text-muted">
                This PDF is not turned into a CV. Your career profile is still the source of what goes on the page.
              </p>
            </div>
            <div class="mt-4 flex flex-wrap gap-3">
              <a class="!rounded-full" appButton routerLink="/templates" (click)="close()">Browse templates</a>
              <button class="!rounded-full" appButton type="button" variant="secondary" (click)="close()">Done</button>
            </div>
          }

          @if (error()) {
            <p class="mt-3 text-sm text-navy" role="alert">{{ error() }}</p>
          }

          <p class="mt-4 flex items-center gap-2 text-xs leading-5 text-muted">
            <svg lucideLock aria-hidden="true" [size]="14"></svg>
            Your file stays in this browser. Nothing is uploaded in this preview.
          </p>
        </div>
      </div>
    }
  `,
})
export class CvImport {
  private readonly held = inject(HeldCvStore);
  protected readonly gate = inject(CvImportGate);
  private wasOpen = false;
  protected readonly step = signal(0);
  protected readonly error = signal('');
  protected readonly steps = ['Upload', 'Review', 'Design'];

  protected readonly sizeLabel = computed(() => {
    const file = this.held.file();
    if (!file) {
      return '';
    }
    if (file.size >= 1024 * 1024) {
      return `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
    }
    return `${Math.max(1, Math.round(file.size / 1024))} KB`;
  });

  constructor() {
    effect(() => {
      const isOpen = this.gate.open();
      if (isOpen && !this.wasOpen) {
        this.step.set(this.held.file() ? 1 : 0);
        this.error.set('');
      }
      this.wasOpen = isOpen;
    });
  }

  protected close(): void {
    this.gate.open.set(false);
  }

  protected allow(event: DragEvent): void {
    event.preventDefault();
  }

  protected drop(event: DragEvent): void {
    event.preventDefault();
    const file = event.dataTransfer?.files.item(0);
    if (file) {
      this.take(file);
    }
  }

  protected pick(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.item(0);
    if (file) {
      this.take(file);
    }
    input.value = '';
  }

  private take(file: File): void {
    const pdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!pdf) {
      this.error.set('Choose a PDF file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.error.set('That PDF is over 5 MB. Choose a smaller file.');
      return;
    }
    this.held.file.set(file);
    this.error.set('');
    this.step.set(1);
  }
}
