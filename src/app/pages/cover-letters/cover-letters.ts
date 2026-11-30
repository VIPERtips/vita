import { Component, computed, effect, inject, signal } from '@angular/core';
import { ClerkService } from 'ngx-clerk';
import { WorkspaceShell } from '../../shared/layout/workspace-shell';
import { DraftPanel } from '../../shared/draft/draft-panel';
import { profileFacts } from '../../shared/draft/draft';
import { displayName, situationLabel, type CareerProfile } from '../../shared/profile/career-profile';
import { ProfileStore } from '../../shared/profile/profile-store';

@Component({
  selector: 'app-cover-letters',
  imports: [WorkspaceShell, DraftPanel],
  template: `
    <app-workspace-shell crumb="Cover letters" [name]="name()" [imageUrl]="imageUrl()">
      @if (!ready()) {
        <p class="text-base text-navy">Opening cover letters.</p>
      } @else {
        <h1 class="font-display text-[2rem] leading-[1.12] font-medium tracking-tight text-navy sm:text-5xl">
          A letter that sounds like you.
        </h1>
        <p class="mt-3 max-w-xl text-base leading-7 text-muted">
          The letter uses your career profile and the vacancy. It does not add employers, dates, or results you did
          not write.
        </p>
        @if (loadError()) {
          <p class="mt-4 text-sm text-navy" role="alert">{{ loadError() }}</p>
        }
        <label class="mt-6 block max-w-2xl text-sm font-semibold text-navy" for="letter-job">Job description</label>
        <textarea
          id="letter-job"
          class="mt-2 min-h-40 w-full max-w-2xl rounded-2xl border border-line bg-paper px-4 py-3 text-sm leading-6 text-navy"
          placeholder="Paste the role you are writing to."
          [value]="job()"
          (input)="job.set(text($event))"
        ></textarea>
        <div class="mt-6 max-w-2xl">
          <app-draft-panel
            kind="cover-letter"
            [profile]="facts()"
            [name]="name()"
            [role]="profile()?.targetRole ?? ''"
            [focus]="focus()"
            [contact]="contact()"
            [job]="job()"
          />
        </div>
      }
    </app-workspace-shell>
  `,
})
export class CoverLetters {
  private readonly clerk = inject(ClerkService, { optional: true });
  private readonly store = inject(ProfileStore);
  private started = false;

  protected readonly ready = signal(false);
  protected readonly loadError = signal('');
  protected readonly job = signal('');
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
      void this.open(user.id, user.hasImage ? user.imageUrl : '');
    });
  }

  protected text(event: Event): string {
    return (event.target as HTMLTextAreaElement).value;
  }

  private async open(userId: string, photo: string): Promise<void> {
    try {
      const saved = await this.store.load(userId);
      if (saved) {
        this.profile.set({ ...saved, avatarUrl: photo || saved.avatarUrl });
      }
    } catch (error) {
      this.loadError.set(error instanceof Error ? error.message : 'Your profile could not be loaded.');
    }
    this.ready.set(true);
  }
}
