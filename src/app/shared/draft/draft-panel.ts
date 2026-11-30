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
    <div class="grid min-w-0 gap-4">
      @if (kind() !== 'cover-letter') {
        <div class="min-w-0">
          <p class="text-sm font-semibold text-navy">Layout</p>
          <div
            class="-mx-4 mt-3 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 xl:grid-cols-3"
            role="radiogroup"
            aria-label="CV layout"
          >
            @for (template of templates; track template.id) {
              <button
                class="w-[11.25rem] shrink-0 snap-start rounded-2xl border px-3 py-3 text-left sm:w-auto"
                type="button"
                role="radio"
                [class]="
                  templateId() === template.id
                    ? 'border-green bg-green-soft text-navy'
                    : 'border-line bg-paper text-navy hover:border-green'
                "
                [attr.aria-checked]="templateId() === template.id"
                (click)="choose(template.id)"
              >
                <span class="block text-sm font-semibold">{{ template.name }}</span>
                <span class="mt-1 line-clamp-3 block text-xs leading-5 text-muted">{{ template.summary }}</span>
              </button>
            }
          </div>
        </div>
      }

      <button class="w-full !rounded-full sm:w-fit" appButton type="button" [disabled]="busy() || !ready()" (click)="write()">
        {{ busy() ? 'Writing from your notes' : label() }}
      </button>
      @if (!ready()) {
        <p class="text-sm leading-6 text-muted">{{ missing() }}</p>
      }
      @if (error()) {
        <p class="rounded-2xl border border-line bg-paper px-4 py-3 text-sm leading-6 text-navy" role="alert">{{ error() }}</p>
      }

      @if (draft(); as result) {
        <p class="rounded-2xl bg-green-soft px-4 py-3 text-sm leading-6 text-green-ink">{{ result.note }}</p>
        <div class="min-w-0 rounded-[1.35rem] bg-surface p-3 sm:p-5">
          @if (kind() === 'cover-letter') {
            <article class="mx-auto max-w-3xl rounded-[1.15rem] bg-white px-5 py-7 break-words shadow-[0_18px_50px_-28px_rgba(11,23,56,0.45)] sm:px-10 sm:py-8">
              <p class="text-sm text-[#657084]">{{ result.document.name }}</p>
              <div class="mt-6 grid gap-4">
                @for (paragraph of result.letter; track paragraph) {
                  <p class="text-sm leading-7 break-words text-[#172033]">{{ paragraph }}</p>
                }
              </div>
            </article>
          } @else {
            <app-cv-draft [document]="result.document" [variant]="result.variant" />
          }
        </div>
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

  protected readonly ready = computed(() => this.profile().trim().length > 1 && this.job().trim().length > 1);
  protected readonly missing = computed(() => {
    const hasNotes = this.profile().trim().length > 1;
    const hasJob = this.job().trim().length > 1;
    if (!hasNotes && !hasJob) {
      return 'Add your notes and the target job first. Vita will not invent the missing parts.';
    }
    if (!hasJob) {
      return 'Paste the job first. Vita will not invent the missing parts.';
    }
    return 'Add your notes first. Vita will not invent the missing parts.';
  });
  protected readonly label = computed(() => {
    if (this.kind() === 'cover-letter') {
      return 'Write the cover letter';
    }
    if (this.kind() === 'tailor') {
      return 'Tailor my CV to this job';
    }
    return 'Build my CV';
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
      this.draft.set(
        await this.api.generate({
          kind: this.kind(),
          templateId: this.kind() === 'cover-letter' ? 'editorial' : this.templateId(),
          name: this.name(),
          role: this.role(),
          focus: this.focus(),
          contact: this.contact(),
          profile: this.profile(),
          job: this.job(),
        }),
      );
    } catch (error) {
      this.draft.set(null);
      this.error.set(error instanceof Error ? error.message : 'The draft could not be written.');
    }
    this.busy.set(false);
  }
}
