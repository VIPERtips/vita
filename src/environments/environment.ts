export const environment = {
  production: import.meta.env.NG_APP_ENV === 'production',
  clerkPublishableKey: (import.meta.env.NG_APP_CLERK_PUBLISHABLE_KEY as string | undefined) ?? '',
};
