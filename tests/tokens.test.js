const tokens = require('../docs/disseny/tokens.json');

describe('Design tokens de GymFlow', () => {
  test('totes les mides d espai són múltiples de 4', () => {
    Object.entries(tokens.space).forEach(([nom, valor]) => {
      expect(valor % 4).toBe(0);
    });
  });

  test('la graella compleix les mides de la guia', () => {
    expect(tokens.grid.mobile).toMatchObject({ width: 360, columns: 4, margin: 16 });
    expect(tokens.grid.desktop).toMatchObject({ width: 1440, columns: 12, margin: 24 });
  });

  test('els objectius tàctils compleixen WCAG 2.5.8', () => {
    expect(tokens.target.min).toBeGreaterThanOrEqual(24);
    expect(tokens.target.recommended).toBeGreaterThanOrEqual(48);
  });

  test('tots els colors són hexadecimal vàlids', () => {
    const recollir = (obj, prefix = '') => Object.entries(obj).flatMap(([k, v]) =>
      typeof v === 'object' ? recollir(v, `${prefix}${k}.`) : [[`${prefix}${k}`, v]]);
    recollir(tokens.color).forEach(([nom, valor]) => {
      expect(`${nom}=${valor}`).toMatch(/#[0-9A-Fa-f]{6}$/);
    });
  });
});
