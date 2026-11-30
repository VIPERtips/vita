import { Component, ElementRef, effect, inject, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ClerkService } from 'ngx-clerk';
import { TextLink } from '../../shared/ui/text-link';
import { finishSocialSignUp, oauthRedirectParams } from './finish-social';

type ProtectChallenge = {
  sdkUrl: string;
  token: string;
  uiHints?: Record<string, string>;
  expiresAt?: number;
};

type ProtectResource = {
  status: string | null;
  createdSessionId: string | null;
  protectCheck: ProtectChallenge | null;
  reload: () => Promise<unknown>;
  submitProtectCheck: (params: { proofToken: string }) => Promise<ProtectResource>;
};

type ProtectScript = (
  container: HTMLDivElement,
  options: {
    token: string;
    uiHints?: Record<string, string>;
    setWidgetVisible?: (visible: boolean) => Promise<void>;
  },
) => Promise<string>;

@Component({
  selector: 'app-protect-check',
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
      <div #challenge class="w-full max-w-md"></div>
      @if (failed()) {
        <a appTextLink routerLink="/sign-in">Back to sign in</a>
      }
    </div>
  `,
})
export class ProtectCheck {
  private readonly clerk = inject(ClerkService);
  private readonly router = inject(Router);
  private readonly challenge = viewChild<ElementRef<HTMLDivElement>>('challenge');
  private started = false;

  protected readonly message = signal('Confirming this account.');
  protected readonly loading = signal(true);
  protected readonly failed = signal(false);

  constructor() {
    effect(() => {
      const container = this.challenge()?.nativeElement;
      if (!this.clerk.isLoaded() || !container || this.started) {
        return;
      }
      this.started = true;
      void this.run(container);
    });
  }

  private async run(container: HTMLDivElement): Promise<void> {
    const client = this.clerk.client();
    const signUp = client?.signUp as ProtectResource | null | undefined;
    const signIn = client?.signIn as ProtectResource | null | undefined;
    const resource = signUp?.protectCheck ? signUp : signIn?.protectCheck ? signIn : null;
    if (!resource?.protectCheck) {
      if (this.clerk.session()) {
        await this.router.navigateByUrl('/dashboard');
        return;
      }
      this.loading.set(false);
      this.failed.set(true);
      this.message.set('This check expired. Go back and try again.');
      return;
    }

    try {
      let latest = resource;
      for (let attempt = 0; attempt < 3; attempt += 1) {
        const challenge = latest.protectCheck;
        if (!challenge) {
          break;
        }
        if (challenge.expiresAt !== undefined && challenge.expiresAt < Date.now()) {
          latest = await this.reload(latest);
          continue;
        }
        const proofToken = await this.loadProof(challenge, container);
        latest = await latest.submitProtectCheck({ proofToken });
        break;
      }

      if (latest.status === 'complete' && latest.createdSessionId) {
        await this.clerk.setActive({ session: latest.createdSessionId });
        await this.router.navigateByUrl('/dashboard');
        return;
      }
      const instance = this.clerk.clerk() as {
        __internal_resumeAfterProtectCheck?: (params: ReturnType<typeof oauthRedirectParams>) => Promise<unknown>;
      } | null;
      if (instance?.__internal_resumeAfterProtectCheck) {
        await instance.__internal_resumeAfterProtectCheck(oauthRedirectParams());
        if (this.clerk.session()) {
          await this.router.navigateByUrl('/dashboard');
        }
        return;
      }
      const finished = await finishSocialSignUp(this.clerk);
      if (finished.kind === 'done') {
        await this.router.navigateByUrl('/dashboard');
        return;
      }
      await this.router.navigateByUrl('/sso-continue');
    } catch {
      this.loading.set(false);
      this.failed.set(true);
      this.message.set('That check did not finish. Go back and try again.');
    }
  }

  private async loadProof(challenge: ProtectChallenge, container: HTMLDivElement): Promise<string> {
    const sdkUrl = new URL(challenge.sdkUrl);
    if (sdkUrl.protocol !== 'https:' || sdkUrl.username || sdkUrl.password) {
      throw new Error('The security check address is not valid.');
    }
    const loaded = (await import(/* @vite-ignore */ sdkUrl.toString())) as { default?: ProtectScript };
    if (typeof loaded.default !== 'function') {
      throw new Error('The security check could not start.');
    }
    return loaded.default(container, {
      token: challenge.token,
      uiHints: challenge.uiHints,
      setWidgetVisible: async (visible) => {
        this.loading.set(!visible);
        if (visible) {
          this.message.set('');
        }
      },
    });
  }

  private async reload(resource: ProtectResource): Promise<ProtectResource> {
    const reloaded = await resource.reload();
    if (reloaded && typeof reloaded === 'object' && 'submitProtectCheck' in reloaded) {
      return reloaded as ProtectResource;
    }
    return resource;
  }
}
