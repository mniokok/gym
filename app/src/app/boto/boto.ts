import { Component, computed, input } from '@angular/core';

/**
 * Botó reutilitzable de GymFlow.
 * Les propietats són signals d'input amb valor per defecte (CA 3.3):
 * un <app-boto> sense variant és primary i un sense disabled està actiu.
 */
@Component({
  selector: 'app-boto',
  standalone: true,
  templateUrl: './boto.html',
  styleUrl: './boto.css',
})
export class Boto {
  variant = input<'primary' | 'secondary'>('primary');
  disabled = input(false);
  type = input<'button' | 'submit'>('button');

  // Es recalcula automàticament quan canvia la variant.
  colors = computed(() =>
    this.variant() === 'primary'
      ? 'bg-primary text-on-primary'
      : 'bg-secondary text-on-secondary',
  );

  classes = computed(
    () =>
      `${this.colors()} min-h-12 rounded-full px-6 text-sm font-bold ` +
      'transition duration-150 hover:brightness-110 active:scale-[0.98] ' +
      'focus-visible:outline-3 focus-visible:outline-primary ' +
      'disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:brightness-100',
  );
}
