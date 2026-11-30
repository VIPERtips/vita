import { isClerkAPIResponseError, ClerkService } from 'ngx-clerk';
import { authMessage } from './auth-message';

type SocialSignUp = {
  status: 'missing_requirements' | 'complete' | 'abandoned' | null;
  missingFields: string[];
  unverifiedFields: string[];
  emailAddress: string | null;
  firstName: string | null;
  lastName: string | null;
  createdSessionId: string | null;
  protectCheck: unknown;
  update: (params: {
    username?: string;
    firstName?: string;
    lastName?: string;
    password?: string;
    legalAccepted?: boolean;
  }) => Promise<SocialSignUp>;
};

export type SocialDetails = {
  firstName?: string;
  lastName?: string;
  password?: string;
  legalAccepted?: boolean;
};

export type SocialFinish =
  | { kind: 'done' }
  | { kind: 'needs-details' }
  | { kind: 'failed'; message: string };

export function oauthRedirectParams() {
  return {
    signInUrl: '/sign-in',
    signUpUrl: '/sign-up',
    continueSignUpUrl: '/sso-continue',
    verifyEmailAddressUrl: '/sign-up',
    firstFactorUrl: '/sign-in',
    secondFactorUrl: '/sign-in',
    signInProtectCheckUrl: '/sign-in/protect-check',
    signUpProtectCheckUrl: '/sign-up/protect-check',
    signInForceRedirectUrl: '/dashboard',
    signUpForceRedirectUrl: '/dashboard',
    signInFallbackRedirectUrl: '/dashboard',
    signUpFallbackRedirectUrl: '/dashboard',
  };
}

export function socialPasswordMinimum(): number {
  return 8;
}

export async function finishSocialSignUp(
  clerk: ClerkService,
  details: SocialDetails = {},
): Promise<SocialFinish> {
  const signIn = clerk.client()?.signIn;
  if (signIn?.status === 'complete' && signIn.createdSessionId) {
    await clerk.setActive({ session: signIn.createdSessionId });
    return { kind: 'done' };
  }

  let signUp = clerk.client()?.signUp as SocialSignUp | null | undefined;
  if (!signUp) {
    return { kind: 'failed', message: 'That sign-in did not finish. Go back and try again.' };
  }
  if (signUp.status === 'complete' && signUp.createdSessionId) {
    await clerk.setActive({ session: signUp.createdSessionId });
    return { kind: 'done' };
  }
  if (signUp.missingFields.includes('protect_check')) {
    return { kind: 'failed', message: 'That sign-in did not finish. Go back and try again.' };
  }

  for (let attempt = 0; attempt < 3; attempt += 1) {
    signUp = clerk.client()?.signUp as SocialSignUp;
    if (signUp.status === 'complete' && signUp.createdSessionId) {
      await clerk.setActive({ session: signUp.createdSessionId });
      return { kind: 'done' };
    }

    const missing = new Set(signUp.missingFields);
    const firstName = missing.has('first_name') ? details.firstName?.trim() || signUp.firstName?.trim() || '' : '';
    const lastName = missing.has('last_name') ? details.lastName?.trim() || signUp.lastName?.trim() || '' : '';
    const password = missing.has('password') ? details.password ?? '' : '';
    if ((missing.has('first_name') && !firstName) || (missing.has('last_name') && !lastName)) {
      return { kind: 'needs-details' };
    }
    if (missing.has('legal_accepted') && !details.legalAccepted) {
      return { kind: 'needs-details' };
    }
    if (missing.has('password') && !password) {
      return { kind: 'needs-details' };
    }
    if (missing.has('phone_number') || missing.has('email_address')) {
      return { kind: 'failed', message: 'That sign-in did not finish. Go back and try again.' };
    }

    const username = missing.has('username') ? usernameFrom(signUp, attempt) : undefined;
    if (!username && !firstName && !lastName && !password && !(missing.has('legal_accepted') && details.legalAccepted)) {
      return { kind: 'failed', message: 'That sign-in did not finish. Go back and try again.' };
    }

    try {
      await signUp.update({
        ...(username ? { username } : {}),
        ...(firstName ? { firstName } : {}),
        ...(lastName ? { lastName } : {}),
        ...(password ? { password } : {}),
        ...(missing.has('legal_accepted') && details.legalAccepted ? { legalAccepted: true } : {}),
      });
    } catch (error) {
      const code = isClerkAPIResponseError(error) ? (error.errors[0]?.code ?? '') : '';
      if (code.startsWith('form_password') || code === 'form_password_validation_failed') {
        return { kind: 'failed', message: authMessage(error) };
      }
      if (!username || !code.startsWith('form_username')) {
        return { kind: 'failed', message: authMessage(error) };
      }
    }
  }

  signUp = clerk.client()?.signUp as SocialSignUp;
  if (signUp.status === 'complete' && signUp.createdSessionId) {
    await clerk.setActive({ session: signUp.createdSessionId });
    return { kind: 'done' };
  }
  return { kind: 'failed', message: 'That sign-in did not finish. Go back and try again.' };
}

function usernameFrom(signUp: SocialSignUp, attempt: number): string {
  const emailName = signUp.emailAddress?.split('@')[0] ?? '';
  const person = `${signUp.firstName ?? ''}${signUp.lastName ?? ''}`;
  let raw = (emailName || person || 'vita').toLowerCase().replace(/[^a-z0-9_]/g, '');
  if (!/[a-z]/.test(raw)) {
    raw = `${raw}user`;
  }
  if (raw.length < 4) {
    raw = `${raw}user`;
  }
  const base = raw.slice(0, 16);
  const suffix = attempt === 0 ? '' : Math.random().toString(36).slice(2, 6);
  return `${base}${suffix}`.slice(0, 32);
}
