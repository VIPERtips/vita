import { Component, computed, signal } from '@angular/core';
import { CvPaper, type CvPaperVariant } from '../../shared/ui/cv-paper';

interface TemplatePreview {
  name: string;
  label: string;
  file: string;
  variant: CvPaperVariant;
}

@Component({
  selector: 'app-hero-preview',
  imports: [CvPaper],
  template: `
    <div
      role="group"
      aria-label="Preview of CV templates"
      class="relative mx-auto w-full max-w-[560px] select-none pb-5"
    >
      <div
        class="overflow-hidden rounded-2xl border border-line-strong bg-paper shadow-[0_24px_60px_-24px_rgba(11,23,56,0.28)]"
      >
        <div class="flex h-11 items-center justify-between gap-3 border-b border-line px-4">
          <div class="flex min-w-0 items-center gap-2.5">
            <span
              class="flex size-6 shrink-0 items-center justify-center rounded-md bg-green-soft text-green-ink"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="size-3.5"
                aria-hidden="true"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <path d="M14 2v6h6"></path>
              </svg>
            </span>
            <span class="truncate text-xs font-semibold text-navy">{{ active().file }}</span>
          </div>

          <span class="shrink-0 text-xs text-muted">{{ active().label }}</span>
        </div>

        <div
          class="flex flex-col gap-5 bg-green-soft/50 p-4 pb-7 sm:flex-row sm:items-center sm:gap-5 sm:p-5 sm:pb-7"
        >
          <div class="relative min-w-0 flex-1">
            <div class="relative mx-auto w-full max-w-[320px]">
              <div
                aria-hidden="true"
                class="absolute inset-0 translate-x-2 translate-y-2 rounded-sm border border-line bg-paper"
              ></div>

              <div
                class="relative aspect-[210/297] overflow-hidden rounded-sm border border-line-strong bg-paper shadow-[0_20px_44px_-16px_rgba(11,23,56,0.3)]"
              >
                @for (template of templates; track template.name; let i = $index) {
                  <div
                    class="absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none"
                    [class]="selected() === i ? 'opacity-100' : 'opacity-0'"
                    [attr.aria-hidden]="selected() !== i"
                  >
                    <app-cv-paper class="block h-full w-full" [variant]="template.variant" />
                  </div>
                }
              </div>
            </div>
          </div>

          <div
            class="flex flex-row justify-center gap-4 sm:order-first sm:w-[76px] sm:shrink-0 sm:flex-col"
            role="group"
            aria-label="Select CV template"
          >
            @for (template of templates; track template.name; let i = $index) {
              <button
                type="button"
                class="group flex w-[76px] flex-col items-center gap-1.5 rounded-md p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green"
                [attr.aria-label]="'Preview ' + template.name + ' template'"
                [attr.aria-pressed]="selected() === i"
                (click)="selected.set(i)"
              >
                <span
                  class="relative block h-[102px] w-[72px] overflow-hidden rounded-[3px] bg-paper"
                  [class]="
                    selected() === i
                      ? 'ring-2 ring-green'
                      : 'ring-1 ring-line group-hover:ring-line-strong'
                  "
                >
                  <span
                    aria-hidden="true"
                    class="absolute left-0 top-0 block h-[481px] w-[340px] origin-top-left scale-[0.2118]"
                  >
                    <app-cv-paper class="block h-full w-full" [variant]="template.variant" />
                  </span>
                </span>

                <span
                  class="text-[11px] leading-none"
                  [class]="
                    selected() === i
                      ? 'font-semibold text-navy'
                      : 'font-medium text-muted group-hover:text-navy'
                  "
                >
                  {{ template.name }}
                </span>
              </button>
            }
          </div>
        </div>
      </div>


      <div
        class="absolute bottom-0 right-4 z-10 hidden items-center gap-2 rounded-full border border-line bg-paper py-1.5 pl-1.5 pr-3.5 text-xs font-semibold text-navy shadow-sm sm:right-6 sm:inline-flex"
      >
        <span
          class="flex size-6 items-center justify-center rounded-full bg-green text-white"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-3.5"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5"></path>
          </svg>
        </span>
        PDF ready to download
      </div>
    </div>
  `,
})
export class HeroPreview {
  protected readonly templates: readonly TemplatePreview[] = [
    {
      name: 'Professional',
      label: 'Classic professional',
      file: 'cv-professional.pdf',
      variant: 0,
    },
    {
      name: 'Modern',
      label: 'Modern layout',
      file: 'cv-modern.pdf',
      variant: 1,
    },
    {
      name: 'Graduate',
      label: 'Graduate CV',
      file: 'cv-graduate.pdf',
      variant: 2,
    },
  ];

  protected readonly selected = signal(0);

  protected readonly active = computed(
    () => this.templates[this.selected()]!,
  );
}