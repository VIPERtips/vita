
import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { cvTemplates } from '../cv-templates';
import { Button } from '../ui/button';
import { CvDraft } from '../ui/cv-draft';
import { DraftApi, type DraftKind, type GeneratedDraft } from './draft';

@Component({
  selector: 'app-draft-panel',
  imports: [Button, CvDraft],
  host: { class: 'block min-w-0' },
  template: `
    <div class="grid min-w-0 gap-5">

      @if (kind() !== 'cover-letter') {
        <section class="min-w-0">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p class="text-sm font-semibold text-navy">Choose your design</p>
              <p class="mt-1 text-xs text-muted">
                Switch layouts without changing your career information.
              </p>
            </div>
            <span class="text-xs text-muted">{{ selectedTemplate()?.name }}</span>
          </div>

          <div
            class="-mx-4 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 xl:grid-cols-3"
            role="radiogroup"
            aria-label="CV layout"
          >
            @for (template of templates; track template.id) {
              <button
                class="w-52 shrink-0 snap-start rounded-2xl border p-4 text-left transition-colors sm:w-auto"
                type="button"
                role="radio"
                [class]="templateId() === template.id
                  ? 'border-green bg-green-soft'
                  : 'border-line bg-paper hover:border-green/50'"
                [attr.aria-checked]="templateId() === template.id"
                (click)="choose(template.id)"
              >
                <span class="flex items-center justify-between gap-2">
                  <span class="text-sm font-semibold text-navy">
                    {{ template.name }}
                  </span>
                  @if (templateId() === template.id) {
                    <span class="text-xs font-semibold text-green-ink">Selected</span>
                  }
                </span>
                <span class="mt-2 block text-xs leading-5 text-muted">
                  {{ template.summary }}
                </span>
              </button>
            }
          </div>
        </section>
      }

      <section class="rounded-2xl border border-line bg-surface p-4 sm:p-5">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p class="text-sm font-semibold text-navy">
              {{ generationTitle() }}
            </p>
            <p class="mt-1 max-w-xl text-sm leading-6 text-muted">
              {{ generationDescription() }}
            </p>
          </div>

          @if (job().trim()) {
            <span class="rounded-full bg-green-soft px-3 py-1.5 text-xs font-semibold text-green-ink">
              Job targeted
            </span>
          } @else {
            <span class="rounded-full bg-paper px-3 py-1.5 text-xs font-semibold text-muted">
              General CV
            </span>
          }
        </div>

        <div class="mt-4">
          <button
            appButton
            class="w-full !rounded-full sm:w-auto"
            type="button"
            [disabled]="busy() || !ready()"
            (click)="write()"
          >
            {{ busy() ? 'Creating your CV...' : label() }}
          </button>
        </div>

        @if (!ready()) {
          <p class="mt-3 text-sm text-muted" role="status">
            {{ missing() }}
          </p>
        }

        @if (busy()) {
          <div class="mt-5 space-y-3" role="status" aria-live="polite">
            <div class="h-2 overflow-hidden rounded-full bg-line">
              <div class="h-full w-2/3 animate-pulse rounded-full bg-green"></div>
            </div>
            <p class="text-xs text-muted">
              Vita is organising your experience and preparing your document.
            </p>
          </div>
        }

        @if (error()) {
          <div
            class="mt-4 rounded-xl border border-line bg-paper p-4 text-sm leading-6 text-navy"
            role="alert"
          >
            {{ error() }}
            <button
              type="button"
              class="ml-2 font-semibold text-green-ink underline"
              (click)="write()"
            >
              Try again
            </button>
          </div>
        }
      </section>

      @if (draft(); as result) {
        <section class="min-w-0 space-y-4" aria-live="polite">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p class="type-kicker text-green-ink">YOUR DOCUMENT</p>
              <h3 class="mt-2 text-xl font-semibold text-navy">
                Your CV is ready.
              </h3>
              <p class="mt-1 text-sm text-muted">
                Review the content before using it in an application.
              </p>
            </div>

            <span class="rounded-full bg-green-soft px-3 py-1.5 text-xs font-semibold text-green-ink">
              Draft generated
            </span>
          </div>

          <div class="rounded-2xl border border-line bg-surface p-4 text-sm leading-6 text-navy">
            {{ result.note }}
          </div>

          <div class="min-w-0 overflow-hidden rounded-[1.35rem] bg-surface p-3 sm:p-5">
            @if (kind() === 'cover-letter') {
              <article class="mx-auto max-w-3xl break-words rounded-xl bg-white px-5 py-7 shadow-sm sm:px-10 sm:py-8">
                <p class="text-sm text-[#657084]">
                  {{ result.document.name }}
                </p>

                <div class="mt-6 grid gap-4">
                  @for (paragraph of result.letter; track $index) {
                    <p class="break-words text-sm leading-7 text-[#172033]">
                      {{ paragraph }}
                    </p>
                  }
                </div>
              </article>
            } @else {
              <app-cv-draft
                [document]="result.document"
                [variant]="result.variant"
              />
            }
          </div>

          <div class="rounded-2xl border border-line bg-paper p-4">
            <h4 class="text-sm font-semibold text-navy">What next?</h4>
            <p class="mt-1 text-sm leading-6 text-muted">
              Check your contact details, dates, qualifications and experience before submitting your CV.
            </p>
            <button
              appButton
              class="mt-4 w-full !rounded-full sm:w-auto"
              variant="ghost"
              type="button"
              (click)="write()"
              [disabled]="busy()"
            >
              Regenerate document
            </button>
          </div>
        </section>
      }
    </div>
  `,
})
export class DraftPanel {
  private readonly api = inject(DraftApi);

  readonly kind = input.required<DraftKind>();
  readonly profile = input('');
  readonly name = input('');
  readonly role = input('');
  readonly focus = input('');
  readonly contact = input('');
  readonly job = input('');
  readonly initialTemplate = input('professional');

  protected readonly templates = cvTemplates;
  protected readonly templateId = signal('professional');
  protected readonly busy = signal(false);
  protected readonly error = signal('');
  protected readonly draft = signal<GeneratedDraft | null>(null);

  private picked = false;

  protected readonly selectedTemplate = computed(() =>
    this.templates.find(item => item.id === this.templateId())
      ?? this.templates[0]
  );

  protected readonly ready = computed(() =>
    this.name().trim().length > 1 &&
    this.profile().trim().length > 10
  );

  protected readonly missing = computed(() => {
    if (!this.name().trim()) {
      return 'Add your name to your career profile first.';
    }

    if (this.profile().trim().length <= 10) {
      return 'Add some career information, education, skills or experience first.';
    }

    return '';
  });

  protected readonly generationTitle = computed(() => {
    if (this.kind() === 'cover-letter') {
      return 'Create your cover letter';
    }

    if (this.job().trim()) {
      return 'Create a job-tailored CV';
    }

    return 'Create your professional CV';
  });

  protected readonly generationDescription = computed(() => {
    if (this.kind() === 'cover-letter') {
      return 'Use your career profile to prepare a cover letter.';
    }

    if (this.job().trim()) {
      return 'Vita will prioritise relevant information from your profile against the requirements of this vacancy.';
    }

    return 'Vita will organise your education, experience, skills and achievements into a professional CV.';
  });

  protected readonly label = computed(() => {
    if (this.busy()) {
      return 'Creating your document...';
    }

    if (this.kind() === 'cover-letter') {
      return 'Create cover letter';
    }

    if (this.job().trim()) {
      return this.kind() === 'tailor'
        ? 'Tailor my CV'
        : 'Generate tailored CV';
    }

    return 'Generate my CV';
  });

  constructor() {
    effect(() => {
      const id = this.initialTemplate();

      if (!this.picked && id) {
        this.templateId.set(id);
      }
    });
  }

  protected choose(id: string): void {
    this.picked = true;
    this.templateId.set(id);
  }

  protected async write(): Promise<void> {
    if (!this.ready() || this.busy()) {
      return;
    }

    this.busy.set(true);
    this.error.set('');

    try {
      const result = await this.api.generate({
        kind: this.kind(),
        templateId: this.kind() === 'cover-letter'
          ? 'editorial'
          : this.templateId(),
        name: this.name(),
        role: this.role(),
        focus: this.focus(),
        contact: this.contact(),
        profile: this.profile(),
        job: this.job().trim(),
      });

      this.draft.set(result);
    } catch (error) {
      this.draft.set(null);
      this.error.set(
        error instanceof Error
          ? error.message
          : 'Your document could not be generated. Please try again.'
      );
    } finally {
      this.busy.set(false);
    }
  }
}
