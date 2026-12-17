import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('mostra GymFlow, la propera classe i els botons', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const html = fixture.nativeElement as HTMLElement;
    expect(html.querySelector('h1')?.textContent).toContain('GymFlow');
    expect(html.textContent).toContain('Spinning');
    expect(html.querySelectorAll('app-boto button').length).toBe(5);
  });
});
