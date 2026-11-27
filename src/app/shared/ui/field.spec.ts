import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Control, Field } from './field';

@Component({
  imports: [Field, Control],
  template: `
    <app-field label="Email" controlId="email" hint="Used only to reply.">
      <input id="email" appControl type="email" aria-describedby="email-hint" />
    </app-field>
  `,
})
class FieldHost {}

describe('Field', () => {
  it('connects the label and hint to the control', async () => {
    const fixture = TestBed.createComponent(FieldHost);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const label = element.querySelector('label');
    const hint = element.querySelector('#email-hint');

    expect(label?.getAttribute('for')).toBe('email');
    expect(label?.textContent).toContain('Email');
    expect(hint?.textContent).toContain('Used only to reply.');
  });
});
