import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(App, appConfig).catch((error: unknown) => {
  console.error(error);

  const root = document.querySelector('app-root');
  if (!root) {
    return;
  }

  const page = document.createElement('main');
  page.className = 'flex min-h-dvh items-center justify-center bg-surface px-5 py-12';
  page.innerHTML = `
    <section class="w-full max-w-lg border-t-4 border-green bg-paper px-6 py-8 shadow-[0_16px_40px_-28px_rgba(11,23,56,0.35)] sm:px-10" aria-labelledby="startup-error-title">
      <p class="text-sm font-semibold text-green-ink">Vita</p>
      <h1 id="startup-error-title" class="mt-5 text-2xl font-semibold text-navy">Vita could not start</h1>
      <p class="mt-3 text-base leading-7 text-muted">We couldn't connect to the sign-in service. Check your internet connection, then try again.</p>
      <button id="startup-retry" class="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-green px-5 text-sm font-semibold text-white hover:bg-green-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy" type="button">Try again</button>
    </section>
  `;
  root.replaceChildren(page);
  page.querySelector('#startup-retry')?.addEventListener('click', () => window.location.reload());
});
