import { TestBed } from '@angular/core/testing';
import { Boto } from './boto';

describe('Boto', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Boto] }).compileComponents();
  });

  it("usa primary per defecte i secondary quan s'indica", async () => {
    const primari = TestBed.createComponent(Boto);
    await primari.whenStable();
    const boto1 = primari.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(boto1.className).toContain('bg-primary');

    const secundari = TestBed.createComponent(Boto);
    secundari.componentRef.setInput('variant', 'secondary');
    await secundari.whenStable();
    const boto2 = secundari.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(boto2.className).toContain('bg-secondary');
  });

  it('desactiva el botó i manté el focus visible', async () => {
    const fixture = TestBed.createComponent(Boto);
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();
    const boto = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(boto.disabled).toBe(true);
    expect(boto.className).toContain('focus-visible:outline-3');
    expect(boto.className).toContain('disabled:opacity-40');
  });
});
