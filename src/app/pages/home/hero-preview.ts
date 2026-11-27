import { Component, signal } from '@angular/core';
import { CvPaper, type CvPaperVariant } from '../../shared/ui/cv-paper';

interface TemplatePreview {
  name: string;
  variant: CvPaperVariant;
}

@Component({
  selector: 'app-hero-preview',
  imports: [CvPaper],
  template: `
    <div
      class="relative mx-auto h-[440px] w-full max-w-[520px] sm:h-[520px]"
      aria-label="Sample CV templates. Placeholder content only."
    >
      <div
        aria-hidden="true"
        class="absolute top-10 left-6 h-64 w-64 rounded-full bg-[radial-gradient(circle,#dcebd1_0%,transparent_70%)]"
      ></div>

      <svg
        aria-hidden="true"
        viewBox="0 0 520 500"
        class="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <ellipse
          cx="270"
          cy="250"
          rx="230"
          ry="195"
          fill="none"
          stroke="#b7c9b0"
          stroke-width="1"
          opacity="0.7"
        />
        <ellipse
          cx="270"
          cy="250"
          rx="190"
          ry="230"
          fill="none"
          stroke="#b7c9b0"
          stroke-dasharray="2 8"
          transform="rotate(28 270 250)"
          opacity="0.7"
        />
        <g class="hero-orbit">
          <circle cx="270" cy="45" r="6" fill="#1d9e50" />
          <circle cx="270" cy="45" r="14" fill="#1d9e50" fill-opacity=".12" />
        </g>
      </svg>

      <div
        class="absolute top-8 right-8 h-[360px] w-[250px] rotate-[8deg] rounded-panel bg-green-mist sm:right-12 sm:h-[420px] sm:w-[290px]"
        aria-hidden="true"
      ></div>

      <div
        class="hero-paper absolute top-4 right-12 h-[360px] w-[250px] -rotate-[5deg] sm:right-16 sm:h-[420px] sm:w-[290px]"
      >
        <app-cv-paper [variant]="active().variant" />
      </div>

      <div
        class="absolute bottom-2 left-0 right-0 flex justify-center gap-1"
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
              class="h-2 rounded-full transition-all duration-300"
              [class]="selected() === i ? 'w-8 bg-green' : 'w-2 bg-[#aeb9ad]'"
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
