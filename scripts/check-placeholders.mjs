// Fails when the built site still contains TODO placeholders (acceptance criterion before listing submission).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const hits = [];
const walk = (d) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  if (statSync(p).isDirectory()) return walk(p);
  if (p.endsWith('.html') && /TODO[:_]/.test(readFileSync(p, 'utf8'))) hits.push(p);
});
walk('dist');
if (hits.length) { console.error(`Placeholders left in ${hits.length} pages:\n` + hits.join('\n')); process.exit(1); }
console.log('No placeholders.');
