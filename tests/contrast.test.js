const tokens = require('../docs/disseny/tokens.json');
const { contrast } = require('../scripts/contrast-lib');

// [color del text o element, color del fons, mínim exigit, criteri WCAG]
const parellesClar = [
  ['onPrimary', 'primary', 4.5, '1.4.3'],
  ['onSecondary', 'secondary', 4.5, '1.4.3'],
  ['onSurface', 'surface', 4.5, '1.4.3'],
  ['onError', 'error', 4.5, '1.4.3'],
  ['primary', 'surface', 3, '1.4.11'],
  ['outline', 'surface', 3, '1.4.11'],
];

const parellesFosc = [
  ['onPrimary', 'primary', 4.5, '1.4.3'],
  ['onSecondary', 'secondary', 4.5, '1.4.3'],
  ['onSurface', 'surface', 4.5, '1.4.3'],
  ['onError', 'error', 4.5, '1.4.3'],
  ['primary', 'surface', 3, '1.4.11'],
  ['outline', 'surface', 3, '1.4.11'],
];

describe('Contrast de la paleta de GymFlow (WCAG 2.2 AA)', () => {
  test.each(parellesClar)('clar: %s sobre %s >= %d:1 (%s)', (davant, fons, minim, criteri) => {
    const ratio = contrast(tokens.color[davant], tokens.color[fons]);
    expect(ratio).toBeGreaterThanOrEqual(minim);
  });

  test.each(parellesFosc)('fosc: %s sobre %s >= %d:1 (%s)', (davant, fons, minim, criteri) => {
    const colors = tokens.color.dark;
    const ratio = contrast(colors[davant], colors[fons]);
    expect(ratio).toBeGreaterThanOrEqual(minim);
  });
});
