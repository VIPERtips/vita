import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ClerkService } from 'ngx-clerk';
import { map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { cvTemplates } from '../../shared/cv-templates';
import { DraftPanel } from '../../shared/draft/draft-panel';
import { displayName, situationLabel } from '../../shared/profile/career-profile';
import { ProfileStore } from '../../shared/profile/profile-store';
import { Button } from '../../shared/ui/button';
import { Control, Field } from '../../shared/ui/field';
import { TextLink } from '../../shared/ui/text-link';

@Component({
  selector: 'app-start',
  imports: [FormsModule, RouterLink, Button, Field, Control, TextLink, DraftPanel],
  template: `
    <main class="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <a appTextLink routerLink="/">Back to home</a>
        <span class="text-xs font-semibold tracking-wider text-muted">VITA DOCUMENT STUDIO</span>
      </div>

      <header class="mt-8 max-w-3xl">
        <p class="type-kicker text-green-ink">YOUR NEXT OPPORTUNITY STARTS HERE</p>
        <h1 class="mt-3 font-display text-3xl leading-tight text-navy sm:text-5xl">
          Let's build a CV that gets you noticed.
        </h1>
        <p class="mt-4 max-w-2xl text-base leading-7 text-muted">
          Start with your career profile, tell us what you're applying for, and let Vita organise your experience into a CV that fits.
        </p>
      </header>

      @if (profileLoading()) {
        <div class="mt-8 rounded-3xl border border-line bg-paper p-6 sm:p-8" role="status" aria-live="polite">
          <div class="animate-pulse space-y-4 motion-reduce:animate-none">
            <div class="h-5 w-40 rounded bg-line"></div>
            <div class="h-12 w-full rounded-xl bg-line"></div>
            <div class="h-12 w-3/4 rounded-xl bg-line"></div>
          </div>
          <p class="mt-4 text-sm text-muted">Preparing your career profile...</p>
        </div>
      } @else {
        @if (profileError()) {
          <p class="mt-8 rounded-2xl border border-line bg-surface p-4 text-sm leading-6 text-navy" role="status">
            {{ profileError() }}
          </p>
        }

        <div class="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <div class="min-w-0 space-y-6">
            <section class="overflow-hidden rounded-3xl border border-line bg-paper">
              <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-5 sm:px-7">
                <div class="min-w-0">
                  <p class="type-kicker text-green-ink">01 / YOUR CAREER PROFILE</p>
                  <h2 class="mt-2 text-xl font-semibold text-navy">Your information</h2>
                  <p class="mt-1 text-sm text-muted">Everything Vita needs to understand your experience.</p>
                </div>

                @if (hasSavedProfile()) {
                  <span class="rounded-full bg-green-soft px-3 py-1.5 text-xs font-semibold text-green-ink">
                    Saved profile
                  </span>
                } @else {
                  <span class="rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-muted">
                    New profile
                  </span>
                }
              </div>

              <div class="p-5 sm:p-7">
                @if (hasSavedProfile() && !editingProfile()) {
                  <div class="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div class="grid size-14 shrink-0 place-items-center rounded-2xl bg-green-soft text-xl font-bold text-green-ink">
                      {{ initials() }}
                    </div>

                    <div class="min-w-0 flex-1">
                      <h3 class="break-words text-lg font-semibold text-navy">{{ fullName() }}</h3>
                      <p class="mt-1 text-sm text-muted">{{ headline() || path() || 'Career profile' }}</p>
                      <p class="mt-2 break-words text-xs text-muted">
                        {{ contact() || 'No contact details provided' }}
                      </p>
                    </div>

                    <button
                      appButton
                      type="button"
                      variant="ghost"
                      class="w-full !rounded-full sm:w-auto cursor-pointer"
                      (click)="editingProfile.set(true)"
                    >
                      Edit profile details
                    </button>
                  </div>

                  <div class="mt-6 grid gap-3 sm:grid-cols-3">
                    <div class="rounded-2xl bg-surface p-4">
                      <p class="text-xs text-muted">Profile</p>
                      <p class="mt-1 text-sm font-semibold text-navy">Available</p>
                    </div>
                    <div class="rounded-2xl bg-surface p-4">
                      <p class="text-xs text-muted">Career details</p>
                      <p class="mt-1 text-sm font-semibold text-navy">
                        {{ notes().trim() ? 'Added' : 'Not added' }}
                      </p>
                    </div>
                    <div class="rounded-2xl bg-surface p-4">
                      <p class="text-xs text-muted">CV layout</p>
                      <p class="mt-1 text-sm font-semibold text-navy">{{ layoutName() }}</p>
                    </div>
                  </div>
                } @else {
                  <div class="grid gap-5 sm:grid-cols-2">
                    <app-field label="Full name" controlId="full-name">
                      <input
                        id="full-name"
                        appControl
                        name="fullName"
                        autocomplete="name"
                        required
                        placeholder="Your full name"
                        [ngModel]="fullName()"
                        (ngModelChange)="fullName.set($event)"
                      />
                    </app-field>

                    <app-field label="Email address" controlId="email">
                      <input
                        id="email"
                        appControl
                        name="email"
                        type="email"
                        autocomplete="email"
                        placeholder="you@example.com"
                        [ngModel]="email()"
                        (ngModelChange)="email.set($event)"
                      />
                    </app-field>

                    <app-field label="Phone number" controlId="phone">
                      <input
                        id="phone"
                        appControl
                        name="phone"
                        type="tel"
                        autocomplete="tel"
                        placeholder="+263..."
                        [ngModel]="phone()"
                        (ngModelChange)="phone.set($event)"
                      />
                    </app-field>

                    <app-field label="Location" controlId="location">
                      <input
                        id="location"
                        appControl
                        name="location"
                        autocomplete="address-level2"
                        placeholder="Harare, Zimbabwe"
                        [ngModel]="location()"
                        (ngModelChange)="location.set($event)"
                      />
                    </app-field>

                    <app-field label="Professional headline" controlId="headline">
                      <input
                        id="headline"
                        appControl
                        name="headline"
                        placeholder="Business Systems Student"
                        [ngModel]="headline()"
                        (ngModelChange)="headline.set($event)"
                      />
                    </app-field>

                    <app-field label="Career stage" controlId="focus">
                      <select
                        id="focus"
                        appControl
                        name="focus"
                        [ngModel]="path()"
                        (ngModelChange)="path.set($event)"
                      >
                        <option value="">Choose your career stage</option>
                        <option value="Student or attachment">Student or attachment</option>
                        <option value="Recent graduate">Recent graduate</option>
                        <option value="Working professional">Working professional</option>
                        <option value="Changing careers">Changing careers</option>
                      </select>
                    </app-field>

                    <div class="sm:col-span-2">
                      <app-field
                        label="Experience, education, skills and projects"
                        controlId="notes"
                        hint="Include organisations, qualifications, dates, responsibilities and achievements. You can write naturally."
                      >
                        <textarea
                          id="notes"
                          appControl
                          name="notes"
                          rows="8"
                          class="min-h-48 resize-y"
                          placeholder="I am studying Business Management Systems Design and Applications at the University of Zimbabwe. I have experience developing Java and Spring Boot applications during my software development internship. I have worked with REST APIs, Angular, React and database systems..."
                          [ngModel]="notes()"
                          (ngModelChange)="notes.set($event)"
                        ></textarea>
                      </app-field>
                    </div>
                  </div>

                  @if (hasSavedProfile()) {
                    <div class="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <p class="text-xs text-muted">Your changes will be used for this CV.</p>
                      <button appButton variant="ghost" type="button" (click)="editingProfile.set(false)" class="w-full !rounded-full sm:w-auto cursor-pointer">
                        Done editing
                      </button>
                    </div>
                  }
                }
              </div>
            </section>

            <section class="rounded-3xl border border-line bg-paper p-5 sm:p-7">
              <p class="type-kicker text-green-ink">02 / YOUR OPPORTUNITY</p>
              <h2 id="opportunity-title" class="mt-2 text-xl font-semibold text-navy">What are you applying for?</h2>
              <p class="mt-2 text-sm leading-6 text-muted">
                Tailor your CV to a specific opportunity or create a general CV for your next application.
              </p>

              <div class="mt-5 grid gap-3 sm:grid-cols-2" role="group" aria-labelledby="opportunity-title">
                <button
                  type="button"
                  class="rounded-2xl border p-4 text-left transition-colors focus-visible:ring-2 focus-visible:ring-green focus-visible:outline-none"
                  [class]="mode() === 'tailored' ? 'border-green bg-green-soft' : 'border-line hover:border-green/50'"
                  [attr.aria-pressed]="mode() === 'tailored'"
                  (click)="mode.set('tailored')"
                >
                  <span class="text-sm font-semibold text-navy">Specific job</span>
                  <span class="mt-1 block text-xs leading-5 text-muted">Adapt your CV to a particular vacancy.</span>
                </button>

                <button
                  type="button"
                  class="rounded-2xl border p-4 text-left transition-colors focus-visible:ring-2 focus-visible:ring-green focus-visible:outline-none"
                  [class]="mode() === 'general' ? 'border-green bg-green-soft' : 'border-line hover:border-green/50'"
                  [attr.aria-pressed]="mode() === 'general'"
                  (click)="mode.set('general')"
                >
                  <span class="text-sm font-semibold text-navy">General CV</span>
                  <span class="mt-1 block text-xs leading-5 text-muted">Build a CV without a specific vacancy.</span>
                </button>
              </div>

              @if (mode() === 'tailored') {
                <div class="mt-5 grid gap-5 sm:grid-cols-2">
                  <app-field label="Target job title" controlId="target-role">
                    <input
                      id="target-role"
                      appControl
                      name="targetRole"
                      placeholder="Graduate Business Analyst"
                      [ngModel]="targetRole()"
                      (ngModelChange)="targetRole.set($event)"
                    />
                  </app-field>

                  <app-field label="Company name" controlId="company">
                    <input
                      id="company"
                      appControl
                      name="company"
                      placeholder="Company name (optional)"
                      [ngModel]="company()"
                      (ngModelChange)="company.set($event)"
                    />
                  </app-field>

                  <div class="sm:col-span-2">
                    <app-field
                      label="Job description"
                      controlId="job"
                      hint="Paste the vacancy to help Vita identify relevant requirements. You can also continue without it."
                    >
                      <textarea
                        id="job"
                        appControl
                        name="job"
                        rows="7"
                        class="min-h-40 resize-y"
                        placeholder="We are looking for a graduate business analyst with experience in business processes, data analysis, communication and systems development..."
                        [ngModel]="job()"
                        (ngModelChange)="job.set($event)"
                      ></textarea>
                    </app-field>
                  </div>
                </div>
              } @else {
                <div class="mt-5 rounded-2xl bg-surface p-4">
                  <p class="text-sm font-semibold text-navy">Building a general CV</p>
                  <p class="mt-1 text-sm leading-6 text-muted">
                    Vita will organise your experience around your career stage, qualifications, skills and achievements without targeting a specific vacancy.
                  </p>
                </div>
              }
            </section>

            <section class="rounded-3xl border border-line bg-paper p-5 sm:p-7">
              <div class="flex flex-wrap items-end justify-between gap-3">
                <div class="min-w-0">
                  <p class="type-kicker text-green-ink">03 / YOUR DESIGN</p>
                  <h2 id="layout-title" class="mt-2 text-xl font-semibold text-navy">Choose your CV layout</h2>
                  <p class="mt-1 text-sm leading-6 text-muted">You can change this later without losing your details.</p>
                </div>
                <p class="rounded-full bg-green-soft px-3 py-1.5 text-xs font-semibold text-green-ink" aria-live="polite">
                  Selected: {{ layoutName() }}
                </p>
              </div>

              <div class="mt-5 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-labelledby="layout-title">
                @for (template of templates; track template.id) {
                  <label class="relative block cursor-pointer">
                    <input
                      class="peer sr-only"
                      type="radio"
                      name="cv-layout"
                      [value]="template.id"
                      [checked]="templateId() === template.id"
                      (change)="selectTemplate(template.id)"
                    />
                    <span
                      class="flex gap-3 rounded-2xl border p-3 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-green peer-focus-visible:ring-offset-2 sm:flex-col sm:p-3.5"
                      [class]="templateId() === template.id
                        ? 'border-green bg-green-soft'
                        : 'border-line bg-paper hover:border-green/50 hover:bg-surface'"
                    >
                      <span
                        class="grid h-24 w-[4.5rem] shrink-0 place-items-center rounded-xl bg-surface sm:h-32 sm:w-full"
                        aria-hidden="true"
                      >
                        <span class="flex h-[4.5rem] w-12 flex-col gap-1 rounded-sm bg-paper p-1.5 shadow-sm ring-1 ring-line sm:h-24 sm:w-[4.5rem] sm:gap-1.5 sm:p-2">
                          <span
                            class="h-1.5 w-8 rounded-full sm:h-2 sm:w-12"
                            [class]="templateId() === template.id ? 'bg-green' : 'bg-navy/60'"
                          ></span>
                          <span class="h-1 w-full rounded-full bg-line"></span>
                          <span class="h-1 w-5/6 rounded-full bg-line"></span>
                          <span class="h-1 w-full rounded-full bg-line"></span>
                          <span class="h-1 w-2/3 rounded-full bg-line"></span>
                        </span>
                      </span>

                      <span class="min-w-0 flex-1 pr-6 sm:pr-0">
                        <span class="block text-sm font-semibold text-navy">{{ template.name }}</span>
                        <span class="mt-1 block text-xs leading-5 text-muted">{{ template.summary }}</span>
                      </span>
                    </span>

                    @if (templateId() === template.id) {
                      <span
                        class="absolute top-3 right-3 grid size-5 place-items-center rounded-full bg-green text-white"
                        aria-hidden="true"
                      >
                        <svg class="size-3" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                          <path d="m5 10 3.5 3.5L15 6.5" />
                        </svg>
                      </span>
                    }
                  </label>
                }
              </div>
            </section>

            <section class="rounded-3xl border border-line bg-paper p-5 sm:p-7">
              <div>
                <p class="type-kicker text-green-ink">04 / GENERATE</p>
                <h2 class="mt-2 text-xl font-semibold text-navy">Ready when you are.</h2>
                <p class="mt-1 text-sm leading-6 text-muted">Review your details and generate your CV.</p>
              </div>

              @if (validationMessage()) {
                <p class="mt-4 rounded-xl border border-line bg-surface p-3 text-sm leading-6 text-navy" role="status">
                  {{ validationMessage() }}
                </p>
              }

              <div
                class="mt-5 transition-opacity"
                [class.opacity-60]="validationMessage()"
                [attr.inert]="validationMessage() ? '' : null"
              >
                <app-draft-panel
                  kind="cv"
                  [profile]="facts()"
                  [name]="fullName()"
                  [role]="draftRole()"
                  [focus]="path()"
                  [contact]="contact()"
                  [job]="mode() === 'tailored' ? job() : ''"
                  [initialTemplate]="templateId()"
                />
              </div>
            </section>
          </div>

          <aside class="space-y-4 lg:sticky lg:top-8">
            <section class="rounded-3xl border border-line bg-paper p-5">
              <p class="type-kicker text-green-ink">YOUR APPLICATION</p>
              <h2 class="mt-3 text-lg font-semibold text-navy">CV overview</h2>

              <div class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div>
                  <p class="text-xs text-muted">Candidate</p>
                  <p class="mt-1 break-words text-sm font-semibold text-navy">{{ fullName().trim() || 'Your name' }}</p>
                </div>
                <div>
                  <p class="text-xs text-muted">Career stage</p>
                  <p class="mt-1 text-sm font-semibold text-navy">{{ path() || 'Not specified' }}</p>
                </div>
                <div>
                  <p class="text-xs text-muted">Target opportunity</p>
                  <p class="mt-1 break-words text-sm font-semibold text-navy">
                    {{ mode() === 'general' ? 'General CV' : (targetRole() || 'Not specified') }}
                  </p>
                </div>
                <div>
                  <p class="text-xs text-muted">Document design</p>
                  <p class="mt-1 text-sm font-semibold text-navy">{{ layoutName() }}</p>
                </div>
              </div>
            </section>

            <section class="rounded-3xl border border-line bg-surface p-5">
              <h3 class="text-sm font-semibold text-navy">A note about accuracy</h3>
              <p class="mt-2 text-sm leading-6 text-muted">
                Vita uses the information you provide. It can improve how your experience is presented, but it should never invent qualifications, employment history or achievements.
              </p>
            </section>

            <section class="rounded-3xl border border-line bg-paper p-5">
              <h3 class="text-sm font-semibold text-navy">Your next steps</h3>
              <ol class="mt-4 space-y-3 text-sm text-muted">
                <li class="flex gap-2"><span class="font-semibold text-green-ink">01</span>Review your profile</li>
                <li class="flex gap-2"><span class="font-semibold text-green-ink">02</span>Choose your opportunity</li>
                <li class="flex gap-2"><span class="font-semibold text-green-ink">03</span>Generate your CV</li>
                <li class="flex gap-2"><span class="font-semibold text-green-ink">04</span>Review and export</li>
              </ol>
            </section>
          </aside>
        </div>
      }
    </main>
  `,
})
export class Start {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly clerk = inject(ClerkService, { optional: true });
  private readonly profiles = inject(ProfileStore);
  private filled = false;

  protected readonly templates = cvTemplates;

  protected readonly profileLoading = signal(true);
  protected readonly profileError = signal('');
  protected readonly hasSavedProfile = signal(false);
  protected readonly editingProfile = signal(true);

  protected readonly fullName = signal('');
  protected readonly email = signal('');
  protected readonly phone = signal('');
  protected readonly location = signal('');
  protected readonly headline = signal('');
  protected readonly targetRole = signal('');
  protected readonly path = signal('');
  protected readonly notes = signal('');
  protected readonly company = signal('');
  protected readonly job = signal('');
  protected readonly mode = signal<'tailored' | 'general'>('tailored');

  private readonly queryTemplate = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('template'))),
    { initialValue: null as string | null },
  );
  private readonly pickedTemplate = signal<string | null>(null);

  protected readonly templateId = computed(() => {
    const wanted = this.pickedTemplate() ?? this.queryTemplate();
    const match =
      this.templates.find((item) => item.id === wanted) ??
      this.templates.find((item) => item.id === 'professional') ??
      this.templates[0];
    return match?.id ?? 'professional';
  });

  protected readonly layoutName = computed(
    () => this.templates.find((item) => item.id === this.templateId())?.name ?? 'The Professional',
  );

  protected readonly contact = computed(() =>
    [this.email().trim(), this.phone().trim(), this.location().trim()].filter(Boolean).join(' · '),
  );

  protected readonly initials = computed(
    () =>
      this.fullName()
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join('') || 'V',
  );

  protected readonly draftRole = computed(() =>
    this.mode() === 'tailored' && this.targetRole().trim() ? this.targetRole() : this.headline(),
  );

  protected readonly facts = computed(() =>
    [
      `Name: ${this.fullName().trim()}`,
      this.email().trim() ? `Email: ${this.email().trim()}` : '',
      this.phone().trim() ? `Phone: ${this.phone().trim()}` : '',
      this.location().trim() ? `Location: ${this.location().trim()}` : '',
      this.headline().trim() ? `Headline: ${this.headline().trim()}` : '',
      this.mode() === 'tailored' && this.targetRole().trim() ? `Target role: ${this.targetRole().trim()}` : '',
      this.mode() === 'tailored' && this.company().trim() ? `Target company: ${this.company().trim()}` : '',
      this.path().trim() ? `Career stage: ${this.path().trim()}` : '',
      this.notes().trim(),
    ]
      .filter(Boolean)
      .join('\n'),
  );

  protected readonly validationMessage = computed(() => {
    if (this.fullName().trim().length < 2) {
      return 'Add your full name before generating your CV.';
    }

    if (this.notes().trim().length < 10) {
      return 'Add some information about your education, experience, skills or projects before generating your CV.';
    }

    return '';
  });

  constructor() {
    effect(() => {
      const loaded = this.clerk?.isLoaded();

      if (this.clerk && !loaded) {
        return;
      }

      if (this.filled) {
        return;
      }

      this.filled = true;

      const user = this.clerk?.user();

      if (!user) {
        this.profileLoading.set(false);
        this.editingProfile.set(true);
        return;
      }

      const id = user.id;
      const first = user.firstName ?? '';
      const last = user.lastName ?? '';
      const email = user.primaryEmailAddress?.emailAddress ?? '';

      untracked(() => void this.prefill(id, first, last, email));
    });
  }

  protected selectTemplate(id: string): void {
    this.pickedTemplate.set(id);
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { template: id },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  private async prefill(userId: string, first: string, last: string, email: string): Promise<void> {
    const accountName = [first, last].filter(Boolean).join(' ');

    try {
      const saved = await this.profiles.load(userId);

      if (saved) {
        this.hasSavedProfile.set(true);
        this.editingProfile.set(false);

        this.fullName.set(displayName(saved) || accountName);
        this.email.set(saved.email || email);
        this.location.set(saved.location || '');
        this.headline.set(saved.targetRole || '');
        this.notes.set(saved.summary || '');

        const label = situationLabel(saved.situation);

        if (label) {
          this.path.set(label);
        }
      } else {
        this.fullName.set(accountName);
        this.email.set(email);
        this.editingProfile.set(true);
      }
    } catch {
      this.fullName.set(accountName);
      this.email.set(email);
      this.editingProfile.set(true);
      this.profileError.set('We could not load your saved profile. You can still fill in your details below.');
    } finally {
      this.profileLoading.set(false);
    }
  }
}