# Authentication (Clerk)

CV Studio uses [ngx-clerk](https://anagstef.github.io/ngx-clerk/) (community Clerk SDK for Angular 20+) with Clerk’s prebuilt sign-in and sign-up UI.

## Local setup

1. Create a Clerk application.
2. Copy `.env.example` to `.env`.
3. Set `NG_APP_CLERK_PUBLISHABLE_KEY` to your **publishable** key (`pk_…`).
4. Restart `ng serve`.

Do not put the secret key (`sk_…`) in the frontend.

## Google and LinkedIn

Social buttons appear on `/sign-in` and `/sign-up` when enabled in Clerk:

1. Clerk Dashboard → **SSO connections**
2. Add **Google** and **LinkedIn** for all users
3. Enable them for sign-up and sign-in
4. Development instances can use Clerk’s shared credentials; production needs your own OAuth client IDs and secrets in Clerk

No extra frontend code is required for those providers once they are enabled.

## Routes

| Path       | Purpose                                          |
| ---------- | ------------------------------------------------ |
| `/sign-in` | Clerk sign-in (email + enabled social providers) |
| `/sign-up` | Clerk sign-up                                    |
| `/account` | Signed-in account shell (guarded)                |

Without a publishable key, the app still builds. Auth pages show a configuration message instead of Clerk UI.
