import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideX } from '@lucide/angular';
import { cvTemplates, type CvTemplate } from '../../shared/cv-templates';
import { Button } from '../../shared/ui/button';
import { CvPaper } from '../../shared/ui/cv-paper';

@Component({
  selector: 'app-templates',
  imports: [RouterLink, Button, CvPaper, LucideX],
  template: `
    <section class="px-5 py-12 sm:px-10 sm:py-16" aria-labelledby="templates-heading">
      <div class="mx-auto max-w-3xl text-center">
        <p class="type-kicker text-green-ink">CV layouts</p>
        <h1 id="templates-heading" class="type-title mt-4 text-balance">Choose a CV layout</h1>
        <p class="mx-auto mt-4 max-w-xl text-base leading-8 text-muted">
          Each layout suits a different application: a first job, a technical role, or a short
          one-page CV. The words on the samples are examples. Your CV uses your own details.
        </p>
      </div>

      <div class="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-2" role="group" aria-label="Filter layouts">
        @for (filter of filters; track filter) {
          <button
            type="button"
            class="inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium transition-colors"
            [class]="
              activeFilter() === filter
                ? 'border-navy bg-navy text-paper'
                : 'border-line bg-paper text-navy hover:border-green'
            "
            [attr.aria-pressed]="activeFilter() === filter"
            (click)="activeFilter.set(filter)"
          >
            {{ filter }}
          </button>
        }
      </div>

      <div class="mx-auto mt-10 grid max-w-[80rem] gap-6 sm:grid-cols-2 xl:grid-cols-3">
        @for (template of visible(); track template.id) {
          <article class="flex flex-col overflow-hidden rounded-[1.5rem] border border-line bg-paper">
            <button
              type="button"
              class="relative h-72 overflow-hidden bg-surface text-left"
              (click)="preview.set(template)"
            >
              <span class="absolute top-6 left-1/2 block h-[720px] w-[500px] origin-top -translate-x-1/2 scale-[0.46]">
                <app-cv-paper [variant]="template.variant" />
              </span>
              <span class="sr-only">Look closer at {{ template.name }}</span>
            </button>
            <div class="flex flex-1 flex-col px-5 pt-4 pb-5">
              <p class="text-xs font-semibold tracking-[0.14em] text-green-ink uppercase">
                {{ template.category }}
              </p>
              <h2 class="mt-2 text-xl font-semibold tracking-tight">{{ template.name }}</h2>
              <p class="mt-2 flex-1 text-sm leading-7 text-muted">{{ template.summary }}</p>
              <div class="mt-5 flex flex-wrap gap-2">
                <button appButton variant="secondary" type="button" (click)="preview.set(template)">
                  Look closer
                </button>
                <a appButton [routerLink]="['/start']" [queryParams]="{ template: template.id }">
                  Use this layout
                </a>
              </div>
            </div>
          </article>
        }
      </div>
    </section>

    @if (preview(); as template) {
      <div class="fixed inset-0 z-50 flex items-end justify-center bg-navy/55 p-4 sm:items-center" (click)="preview.set(null)">
        <div
          class="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-[1.5rem] bg-paper"
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="template.name"
          (click)="$event.stopPropagation()"
        >
          <div class="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
            <div>
              <p class="text-xs font-semibold tracking-[0.14em] text-green-ink uppercase">
                {{ template.category }}
              </p>
              <h2 class="text-lg font-semibold">{{ template.name }}</h2>
            </div>
            <button
              type="button"
              class="inline-flex size-11 items-center justify-center rounded-full hover:bg-green-soft"
              (click)="preview.set(null)"
            >
              <svg lucideX aria-hidden="true" [size]="18"></svg>
              <span class="sr-only">Close</span>
            </button>
          </div>
          <div class="overflow-y-auto bg-surface p-6">
            <div class="mx-auto h-[640px] max-w-md overflow-hidden rounded-xl bg-white shadow-[0_18px_40px_-28px_rgba(11,23,56,0.45)]">
              <app-cv-paper [variant]="template.variant" />
            </div>
            <p class="mx-auto mt-4 max-w-md text-center text-xs leading-6 text-muted">
              Sample wording only. Using this layout starts your draft and remembers the choice.
              You cannot edit the full page yet.
            </p>
          </div>
          <div class="flex justify-end gap-3 border-t border-line px-5 py-4">
            <a appButton [routerLink]="['/start']" [queryParams]="{ template: template.id }" (click)="preview.set(null)">
              Use this layout
            </a>
          </div>
        </div>
      </div>
    }
  `,
})
export class TemplatesPage {
  protected readonly filters = ['All layouts', ...new Set(cvTemplates.map((item) => item.category))];
  protected readonly activeFilter = signal('All layouts');
  protected readonly preview = signal<CvTemplate | null>(null);
  protected readonly visible = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'All layouts') {
      return cvTemplates;
    }
    return cvTemplates.filter((item) => item.category === filter);
  });
}
