// Genera app/src/tokens.css a partir de docs/disseny/tokens.json.
// El CSS generat no s'edita mai a mà: la font de veritat és el JSON.
const fs = require('node:fs');
const path = require('node:path');

const tokens = require('../docs/disseny/tokens.json');

const aKebab = (nom) => nom.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

const linies = [
  '/* Generat per scripts/generate-tokens.js. NO EDITAR A MÀ. */',
  '/* Font: docs/disseny/tokens.json · setmana 10. */',
  '',
  '@theme {',
];

for (const [nom, valor] of Object.entries(tokens.color)) {
  if (typeof valor === 'string') {
    linies.push(`  --color-${aKebab(nom)}: ${valor};`);
  }
}

linies.push('}', '');

const desti = path.join(__dirname, '..', 'app', 'src', 'tokens.css');
fs.mkdirSync(path.dirname(desti), { recursive: true });
fs.writeFileSync(desti, linies.join('\n'), 'utf8');
console.log(`${linies.length - 5} tokens de color escrits a ${path.relative(process.cwd(), desti)}`);
