import { Component, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideSearch, LucideSparkles } from '@lucide/angular';
import { ClerkService } from 'ngx-clerk';
import { WorkspaceShell } from '../../shared/layout/workspace-shell';
import {
  displayName,
  situationLabel,
  type CareerProfile,
} from '../../shared/profile/career-profile';
import { ProfileStore } from '../../shared/profile/profile-store';
import { DraftPanel } from '../../shared/draft/draft-panel';
import { profileFacts } from '../../shared/draft/draft';
import { Button } from '../../shared/ui/button';

const stopWords = new Set([
  'the',
  'and',
  'for',
  'with',
  'you',
  'your',
  'our',
  'are',
  'was',
  'were',
  'this',
  'that',
  'from',
  'have',
  'has',
  'will',
  'not',
  'but',
  'all',
  'any',
  'can',
  'into',
  'about',
  'their',
  'they',
  'them',
  'who',
  'what',
  'when',
  'where',
  'which',
  'while',
  'using',
  'use',
  'able',
  'per',
  'via',
  'job',
  'role',
  'work',
]);

function tokens(value: string): string[] {
  const found = value.toLowerCase().match(/[a-z][a-z+#.]{2,}/g) ?? [];
  const seen = new Set<string>();
  const words: string[] = [];
  for (const word of found) {
    if (stopWords.has(word) || seen.has(word)) {
      continue;
    }
    seen.add(word);
    words.push(word);
  }
  return words;
}

@Component({
  selector: 'app-tailor',
  imports: [WorkspaceShell, Button, RouterLink, DraftPanel, LucideSearch, LucideSparkles],
  template: `
    <app-workspace-shell crumb="Tailor to a job" [name]="name()" [imageUrl]="imageUrl()">
      @if (!ready()) {
        <p class="text-base text-navy">Opening tailor.</p>
      } @else {
        <h1 class="max-w-3xl font-display text-[2rem] leading-[1.12] font-medium tracking-tight text-navy sm:text-[2.65rem]">
          Same story. A more relevant introduction.
        </h1>
        <p class="mt-2 max-w-2xl text-[15px] text-muted">
          See where your experience meets the opportunity, and where it doesn't.
        </p>

        @if (loadError()) {
          <p class="mt-4 text-sm text-navy" role="alert">{{ loadError() }}</p>
        }

        <ol class="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2" aria-label="Tailor steps">
          @for (label of steps; track label; let index = $index) {
            <li class="flex items-center gap-3">
              <button class="inline-flex min-h-11 items-center gap-2" type="button" (click)="go(index + 1)">
                <span
                  class="inline-flex size-7 items-center justify-center rounded-full text-xs font-bold"
                  [class]="stage() === index + 1 ? 'bg-navy text-white' : 'bg-[#eef2ea] text-muted'"
                >
                  {{ index + 1 }}
                </span>
                <span class="text-sm" [class]="stage() === index + 1 ? 'font-semibold text-navy' : 'text-muted'">
                  {{ label }}
                </span>
              </button>
              @if (index < steps.length - 1) {
                <span class="hidden h-px w-8 bg-line sm:block" aria-hidden="true"></span>
              }
            </li>
          }
        </ol>

        <div class="mt-6 grid items-stretch gap-4" [class]="stage() === 3 ? '' : 'lg:grid-cols-2'">
          <form class="rounded-[1.5rem] border border-line bg-paper p-5 sm:p-6" (submit)="compare($event)">
            <p class="text-[0.68rem] font-bold tracking-[0.16em] text-green-ink uppercase">01 / The opportunity</p>
            <h2 class="mt-3 font-display text-3xl text-navy">Tell us about the role</h2>
            <p class="mt-2 text-sm leading-6 text-muted">
              Paste the vacancy below. This preview compares words against your current profile, without AI processing.
            </p>
            <label class="mt-5 block text-sm font-semibold text-navy" for="vacancy">Job description</label>
            <textarea
              id="vacancy"
              class="mt-2 min-h-52 w-full resize-y rounded-2xl border border-line bg-paper px-4 py-3 text-sm leading-6 text-navy placeholder:text-muted"
              placeholder="Paste the full job description, including requirements and responsibilities..."
              [value]="vacancy()"
              (input)="vacancy.set(text($event))"
            ></textarea>
            @if (formError()) {
              <p class="mt-3 text-sm text-navy" role="alert">{{ formError() }}</p>
            }
            <button class="mt-4 w-full !rounded-full" appButton type="submit">
              <svg lucideSearch aria-hidden="true" [size]="16"></svg>
              Compare with my profile
            </button>
          </form>

          <aside class="rounded-[1.5rem] border border-line bg-paper p-5 sm:p-8">
            @switch (stage()) {
              @case (1) {
                <div class="flex h-full flex-col items-center justify-center px-2 py-10 text-center">
                  <span class="inline-flex size-12 items-center justify-center rounded-2xl bg-green-soft text-green">
                    <svg lucideSparkles aria-hidden="true" [size]="20"></svg>
                  </span>
                  <h2 class="mt-5 font-display text-3xl text-navy">Clarity before you apply.</h2>
                  <p class="mt-3 max-w-xs text-sm leading-6 text-muted">
                    Compare the vacancy with your real skills. Highlight the right evidence. Keep your master CV
                    untouched.
                  </p>
                </div>
              }
              @case (2) {
                <p class="text-[0.68rem] font-bold tracking-[0.16em] text-green-ink uppercase">02 / The evidence</p>
                <h2 class="mt-3 font-display text-3xl text-navy">Words in both places.</h2>
                @if (!profile()) {
                  <p class="mt-3 text-sm leading-6 text-muted">
                    Your career profile is empty, so nothing can match yet.
                    <a class="font-semibold text-green-ink" routerLink="/onboarding">Add it first.</a>
                  </p>
                } @else if (shared().length === 0) {
                  <p class="mt-3 text-sm leading-6 text-muted">
                    No shared words yet. That does not mean the experience is missing. Add only what you have actually
                    done.
                  </p>
                } @else {
                  <ul class="mt-4 flex flex-wrap gap-2">
                    @for (word of shared(); track word) {
                      <li class="rounded-full bg-green-soft px-3 py-1 text-sm font-medium text-green-ink">{{ word }}</li>
                    }
                  </ul>
                }
                <h3 class="mt-6 text-sm font-semibold text-navy">In the vacancy, not in your profile</h3>
                @if (onlyVacancy().length === 0) {
                  <p class="mt-2 text-sm text-muted">Every kept word from the vacancy is already in your profile.</p>
                } @else {
                  <ul class="mt-3 flex flex-wrap gap-2">
                    @for (word of onlyVacancy(); track word) {
                      <li class="rounded-full border border-line px-3 py-1 text-sm text-navy">{{ word }}</li>
                    }
                  </ul>
                  <p class="mt-3 text-sm leading-6 text-muted">
                    These are words from the vacancy. They are not skills Vita has given you.
                  </p>
                }
              }
              @case (3) {
                <p class="text-[0.68rem] font-bold tracking-[0.16em] text-green-ink uppercase">03 / Your draft</p>
                <h2 class="mt-3 font-display text-3xl text-navy">A CV for this role.</h2>
                <p class="mt-3 text-sm leading-6 text-muted">
                  The layout you pick is the page. Keywords from the vacancy are used only when your profile already
                  says them.
                </p>
                <div class="mt-5 text-left">
                  <app-draft-panel
                    kind="tailor"
                    [profile]="facts()"
                    [name]="name()"
                    [role]="profile()?.targetRole ?? ''"
                    [focus]="focus()"
                    [contact]="contact()"
                    [job]="vacancy()"
                  />
                </div>
              }
            }
          </aside>
        </div>
      }
    </app-workspace-shell>
  `,
})
export class Tailor {
  private readonly clerk = inject(ClerkService, { optional: true });
  private readonly store = inject(ProfileStore);
  private started = false;

  protected readonly steps = ['The role', 'The evidence', 'Your draft'];
  protected readonly ready = signal(false);
  protected readonly loadError = signal('');
  protected readonly formError = signal('');
  protected readonly stage = signal(1);
  protected readonly vacancy = signal('');
  protected readonly compared = signal(false);
  protected readonly profile = signal<CareerProfile | null>(null);

  protected readonly name = computed(() => {
    const profile = this.profile();
    return profile ? displayName(profile) : '';
  });
  protected readonly imageUrl = computed(() => this.profile()?.avatarUrl ?? '');
  protected readonly facts = computed(() => {
    const profile = this.profile();
    return profile ? profileFacts(profile) : '';
  });
  protected readonly focus = computed(() => situationLabel(this.profile()?.situation ?? ''));
  protected readonly contact = computed(() => {
    const profile = this.profile();
    if (!profile) {
      return '';
    }
    return [profile.email.trim(), profile.location.trim()].filter(Boolean).join(' · ');
  });

  private readonly profileWords = computed(() => {
    const profile = this.profile();
    if (!profile) {
      return [];
    }
    return tokens(
      [
        profile.firstName,
        profile.lastName,
        situationLabel(profile.situation),
        profile.targetRole,
        profile.location,
        profile.summary,
      ].join(' '),
    );
  });

  private readonly vacancyWords = computed(() => tokens(this.vacancy()));

  protected readonly shared = computed(() => {
    if (!this.compared()) {
      return [];
    }
    const known = new Set(this.profileWords());
    return this.vacancyWords().filter((word) => known.has(word)).slice(0, 18);
  });

  protected readonly onlyVacancy = computed(() => {
    if (!this.compared()) {
      return [];
    }
    const known = new Set(this.profileWords());
    return this.vacancyWords().filter((word) => !known.has(word)).slice(0, 18);
  });

  constructor() {
    effect(() => {
      if (!this.clerk?.isLoaded() || this.started) {
        return;
      }
      const user = this.clerk.user();
      if (!user) {
        return;
      }
      this.started = true;
      void this.open();
    });
  }

  protected text(event: Event): string {
    return (event.target as HTMLTextAreaElement).value;
  }

  protected go(step: number): void {
    if (step === 2 && !this.compared()) {
      this.formError.set('Paste a job description and compare it first.');
      return;
    }
    this.stage.set(step);
  }

  protected compare(event: Event): void {
    event.preventDefault();
    if (!this.vacancy().trim()) {
      this.formError.set('Paste a job description first.');
      return;
    }
    this.formError.set('');
    this.compared.set(true);
    this.stage.set(2);
  }

  private async open(): Promise<void> {
    const user = this.clerk?.user();
    if (!user) {
      return;
    }
    try {
      const saved = await this.store.load(user.id);
      if (saved) {
        const photo = user.hasImage ? user.imageUrl : saved.avatarUrl;
        this.profile.set({ ...saved, avatarUrl: photo });
      }
    } catch (error) {
      this.loadError.set(error instanceof Error ? error.message : 'Your profile could not be loaded.');
    }
    this.ready.set(true);
  }
}
