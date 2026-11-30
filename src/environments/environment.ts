export const environment = {
  production: import.meta.env.NG_APP_ENV === 'production',
  clerkPublishableKey: (import.meta.env.NG_APP_CLERK_PUBLISHABLE_KEY as string | undefined) ?? '',
  supabaseUrl: (import.meta.env.NG_APP_SUPABASE_URL as string | undefined) ?? '',
  supabaseAnonKey: (import.meta.env.NG_APP_SUPABASE_ANON_KEY as string | undefined) ?? '',
};
