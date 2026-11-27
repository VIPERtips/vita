import { Component, signal } from '@angular/core';
import { LucideCheck, LucideSparkles, LucideUser } from '@lucide/angular';
import { CvPaper, type CvPaperVariant } from '../../shared/ui/cv-paper';

interface TemplatePreview {
  name: string;
  variant: CvPaperVariant;
}

@Component({
  selector: 'app-hero-preview',
  imports: [CvPaper, LucideCheck, LucideSparkles, LucideUser],
  template: `
    <div
      class="relative mx-auto h-[430px] w-full max-w-[540px] sm:h-[500px]"
      aria-label="Sample CV templates. Placeholder content only."
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 540 500"
        class="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <ellipse
          cx="270"
          cy="240"
          rx="245"
          ry="205"
          fill="none"
          stroke="#cbdcc0"
          stroke-width="1"
        />
        <ellipse
          cx="270"
          cy="240"
          rx="205"
          ry="245"
          fill="none"
          stroke="#cbdcc0"
          stroke-dasharray="3 9"
          transform="rotate(38 270 240)"
        />
        <g class="hero-orbit">
          <circle cx="270" cy="35" r="7" fill="#27874d" />
          <circle cx="270" cy="35" r="14" fill="#27874d" fill-opacity=".12" />
        </g>
      </svg>

      <div
        class="absolute top-5 right-7 h-[360px] w-[255px] rotate-[7deg] rounded bg-green-mist sm:right-12 sm:h-[420px] sm:w-[297px]"
        aria-hidden="true"
      ></div>

      <div
        class="hero-paper absolute top-2 right-10 h-[360px] w-[255px] -rotate-[5deg] shadow-[0_20px_60px_rgba(23,51,38,0.14)] transition-transform duration-500 hover:rotate-0 sm:right-16 sm:h-[420px] sm:w-[297px]"
      >
        <app-cv-paper [variant]="active().variant" />
        <span
          class="absolute -right-3 top-7 inline-flex items-center gap-2 rounded-full border border-line-strong bg-green-soft px-3 py-2 text-xs font-semibold text-green-ink shadow-sm"
        >
          <svg lucideSparkles aria-hidden="true" [size]="14"></svg>
          Made for your next move
        </span>
      </div>

      <div
        class="animate-rise-delay absolute top-20 left-0 flex max-w-[210px] gap-3 rounded-panel border border-line bg-paper p-4 shadow-[0_8px_32px_rgba(22,48,32,0.06)] sm:top-24"
      >
        <span
          class="flex size-10 shrink-0 items-center justify-center rounded-full bg-green-soft text-green-ink"
        >
          <svg lucideUser aria-hidden="true" [size]="18"></svg>
        </span>
        <div>
          <p class="text-sm font-semibold">Your career profile</p>
          <p class="mt-1 text-xs text-muted">The real you. All in one place.</p>
        </div>
      </div>

      <div
        class="animate-rise-delay absolute right-0 bottom-12 flex items-center gap-3 rounded-panel border border-line-strong bg-paper p-4 shadow-[0_8px_32px_rgba(22,48,32,0.08)]"
      >
        <span
          class="flex size-9 items-center justify-center rounded-full bg-green-soft text-green-ink"
        >
          <svg lucideCheck aria-hidden="true" [size]="16"></svg>
        </span>
        <div>
          <p class="text-sm font-semibold">A stronger first impression</p>
          <p class="mt-1 text-xs text-muted">Your experience, clearly presented.</p>
        </div>
      </div>

      <div
        class="absolute bottom-0 left-0 right-0 flex justify-center gap-1"
        role="group"
        aria-label="Preview template"
      >
        @for (template of templates; track template.name; let i = $index) {
          <button
            type="button"
            class="flex size-11 items-center justify-center rounded-full hover:bg-green-soft"
            [attr.aria-label]="'Preview ' + template.name"
            [attr.aria-pressed]="selected() === i"
            (click)="selected.set(i)"
          >
            <span
              class="h-2 rounded-full transition-all"
              [class]="selected() === i ? 'w-7 bg-green' : 'w-2 bg-[#aeb9ad]'"
            ></span>
          </button>
        }
      </div>
    </div>
  `,
})
export class HeroPreview {
  protected readonly templates: readonly TemplatePreview[] = [
    { name: 'The Professional', variant: 0 },
    { name: 'The Modern', variant: 1 },
    { name: 'The Graduate', variant: 2 },
  ];

  protected readonly selected = signal(0);

  protected readonly active = () => this.templates[this.selected()]!;
}
