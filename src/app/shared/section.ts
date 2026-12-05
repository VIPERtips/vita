import { inject, signal } from '@angular/core';
import { AccountService } from "../../service/account.service";

export abstract class Section {
  protected readonly account = inject(AccountService);
  protected readonly busy = signal<string | null>(null);
  protected readonly error = signal<{ row: string; text: string } | null>(null);

  protected readonly field =
    'mt-1.5 block min-h-11 w-full rounded-xl border border-line bg-white px-3.5 text-base font-normal text-navy placeholder:text-muted/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy';
  protected readonly link =
    'inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-medium text-navy underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:opacity-40 disabled:no-underline';
  protected readonly danger =
    'inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-medium text-red-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 disabled:opacity-40 disabled:no-underline';
  protected readonly badge =
    'rounded-full bg-paper px-2.5 py-0.5 text-xs font-medium text-muted ring-1 ring-line';
  protected readonly warn =
    'rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-amber-200';

  protected async run<T>(row: string, action: () => Promise<T>, success?: string) {
    this.busy.set(row);
    this.error.set(null);
    const result = await this.account.attempt(action, success);
    if (result.error) this.error.set({ row, text: result.error });
    this.busy.set(null);
    return result;
  }

  protected message(prefix: string) {
    const current = this.error();
    return current && current.row.startsWith(prefix) ? current.text : null;
  }
}