import { Injectable, computed, inject, signal } from '@angular/core';
import { ClerkService } from 'ngx-clerk';
import type {
  EmailAddressResource,
  OAuthStrategy,
  SessionWithActivitiesResource,
} from '../clerk-types';

export interface Provider {
  provider: string;
  strategy: OAuthStrategy;
  label: string;
}

export const PROVIDERS: Provider[] = [
  { provider: 'google', strategy: 'oauth_google', label: 'Google' },
  { provider: 'linkedin_oidc', strategy: 'oauth_linkedin_oidc', label: 'LinkedIn' },
];

export function clerkMessage(error: unknown): string {
  const first = (error as { errors?: { longMessage?: string; message?: string }[] })?.errors?.[0];
  return first?.longMessage ?? first?.message ?? 'Something went wrong. Try again.';
}

@Injectable({ providedIn: 'root' })
export class AccountService {
  private readonly clerk = inject(ClerkService).clerk;
  private readonly version = signal(0);
  private noticeTimer: ReturnType<typeof setTimeout> | undefined;

  readonly notice = signal('');
  readonly sessions = signal<SessionWithActivitiesResource[] | null>(null);

  readonly user = computed(
    () => {
      this.version();
      return this.clerk()?.user ?? null;
    },
    { equal: () => false },
  );
  readonly loaded = computed(() => this.user() !== null);
  readonly emails = computed(() => [...(this.user()?.emailAddresses ?? [])]);
  readonly primaryEmailId = computed(() => this.user()?.primaryEmailAddressId ?? null);
  readonly accounts = computed(() => [...(this.user()?.externalAccounts ?? [])]);
  readonly hasPassword = computed(() => this.user()?.passwordEnabled ?? false);
  readonly currentSessionId = computed(() => this.clerk()?.session?.id ?? null);

  private get target() {
    const user = this.user();
    if (!user) throw new Error('You are signed out. Sign in again.');
    return user;
  }

  async attempt<T>(
    action: () => Promise<T>,
    success?: string,
  ): Promise<{ value?: T; error?: string }> {
    try {
      const value = await action();
      await this.refresh();
      if (success) this.announce(success);
      return { value };
    } catch (error) {
      return { error: clerkMessage(error) };
    }
  }

  updateName(firstName: string, lastName: string) {
    return this.target.update({ firstName, lastName });
  }

  updateUsername(username: string) {
    return this.target.update({ username });
  }

  setPhoto(file: File | null) {
    return this.target.setProfileImage({ file });
  }

  async addEmail(email: string) {
    const address = await this.target.createEmailAddress({ email });
    await address.prepareVerification({ strategy: 'email_code' });
    return address;
  }

  sendCode(address: EmailAddressResource) {
    return address.prepareVerification({ strategy: 'email_code' });
  }

  verifyEmail(address: EmailAddressResource, code: string) {
    return address.attemptVerification({ code });
  }

  makePrimary(address: EmailAddressResource) {
    return this.target.update({ primaryEmailAddressId: address.id });
  }

  removeEmail(address: EmailAddressResource) {
    return address.destroy();
  }

  async connect(strategy: OAuthStrategy) {
    const linked = await this.target.createExternalAccount({
      strategy,
      redirectUrl: window.location.href,
    });
    const redirect = linked.verification?.externalVerificationRedirectURL;
    if (redirect) window.location.href = redirect.toString();
  }

  changePassword(currentPassword: string | undefined, newPassword: string, signOutOthers: boolean) {
    return this.target.updatePassword({
      currentPassword,
      newPassword,
      signOutOfOtherSessions: signOutOthers,
    });
  }

  async loadSessions() {
    this.sessions.set(await this.target.getSessions());
  }

  async revokeSession(session: SessionWithActivitiesResource) {
    await session.revoke();
    await this.loadSessions();
  }

  async revokeOthers() {
    const current = this.currentSessionId();
    const others = (this.sessions() ?? []).filter((s) => s.id !== current);
    await Promise.all(others.map((s) => s.revoke()));
    await this.loadSessions();
  }

  async deleteAccount() {
    await this.target.delete();
    window.location.assign('/');
  }

  private async refresh() {
    await this.clerk()?.user?.reload().catch(() => undefined);
    this.version.update((n) => n + 1);
  }

  private announce(text: string) {
    clearTimeout(this.noticeTimer);
    this.notice.set(text);
    this.noticeTimer = setTimeout(() => this.notice.set(''), 4000);
  }
}