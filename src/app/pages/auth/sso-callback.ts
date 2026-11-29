import { Component, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ClerkService } from 'ngx-clerk';
import { TextLink } from '../../shared/ui/text-link';

@Component({
  selector: 'app-sso-callback',
  imports: [RouterLink, TextLink],
  template: `
    <div class="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <p class="text-base text-navy">{{ message() }}</p>
      @if (failed()) {
        <a appTextLink routerLink="/sign-in">Back to sign in</a>
      }
    </div>
  `,
})
export class SsoCallback {
  private readonly clerk = inject(ClerkService);
  private started = false;

  protected readonly message = signal('Finishing sign-in.');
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
      await this.clerk.handleRedirectCallback({
        signInForceRedirectUrl: '/account',
        signUpForceRedirectUrl: '/account',
      });
    } catch {
      this.failed.set(true);
      this.message.set('That sign-in did not finish. Go back and try again.');
    }
  }
}
