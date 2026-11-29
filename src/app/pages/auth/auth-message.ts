import { isClerkAPIResponseError } from 'ngx-clerk';

const known: Record<string, string> = {
  form_identifier_not_found: 'No account uses that email. Create one, or check the spelling.',
  form_password_incorrect: 'That password is not right. Try again.',
  form_identifier_exists: 'An account already uses that email. Sign in instead.',
  form_password_length_too_short: 'Use a password of at least 6 characters.',
  form_password_pwned: 'That password is too easy to guess. Choose another.',
  form_password_not_strong_enough: 'Choose a stronger password. Mix letters and numbers.',
  form_param_format_invalid: 'Enter a valid email address.',
  form_param_nil: 'Fill in every field.',
  form_code_incorrect: 'That code is not right. Check the email and try again.',
  verification_expired: 'That code has expired. Ask for a new one.',
  strategy_for_user_invalid: 'That option is not available. Use your email and password.',
  form_username_invalid_character:
    'Usernames can use letters, numbers, and underscores only.',
  form_username_invalid_length: 'Choose a longer username.',
  form_password_validation_failed: 'The password does not meet every requirement yet.',
};

export function authMessage(error: unknown): string {
  if (!isClerkAPIResponseError(error)) {
    return 'That did not work. Check your connection and try again.';
  }

  const code = error.errors[0]?.code ?? '';
  return known[code] ?? 'That did not work. Check the details and try again.';
}
