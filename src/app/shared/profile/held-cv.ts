import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class HeldCvStore {
  readonly file = signal<File | null>(null);
}
