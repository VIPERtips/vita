import { Component, effect, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ClerkService } from 'ngx-clerk';
import { TextLink } from '../../shared/ui/text-link';
import { oauthRedirectParams } from './finish-social';

@Component({
  selector: 'app-sso-callback',
  imports: [RouterLink, TextLink],
  template: `
    <div class="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <div class="flex flex-col items-center gap-4" role="status" aria-live="polite">
        @if (loading()) {
          <span
            class="size-8 animate-spin rounded-full border-2 border-green-mist border-t-green motion-reduce:animate-none"
            aria-hidden="true"
          ></span>
        }
        <p class="text-base text-navy">{{ message() }}</p>
      </div>
      @if (failed()) {
        <a appTextLink routerLink="/sign-in">Back to sign in</a>
      }
    </div>
  `,
})
export class SsoCallback {
  private readonly clerk = inject(ClerkService);
  private readonly router = inject(Router);
  private started = false;

  protected readonly message = signal('Finishing sign-in.');
  protected readonly loading = signal(true);
  protected readonly failed = signal(false);

  constructor() {
    effect(() => {
      if (!this.clerk.isLoaded() || this.started) {
        return;
      }
      this.started = true;
      void this.finish();
    });
  }

  private async finish(): Promise<void> {
    try {
      await this.clerk.handleRedirectCallback(oauthRedirectParams());
    } catch {
      const signUp = this.clerk.client()?.signUp;
      if (this.clerk.session()) {
        await this.router.navigateByUrl('/dashboard');
        return;
      }
      if (signUp?.status === 'missing_requirements' || signUp?.status === 'complete') {
        await this.router.navigateByUrl('/sso-continue');
        return;
      }
      this.loading.set(false);
      this.failed.set(true);
      this.message.set('That sign-in did not finish. Go back and try again.');
    }
  }
}
