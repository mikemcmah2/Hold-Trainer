// Copies the web app into www/ for the iOS build (Capacitor serves www/).
import { rmSync, mkdirSync, cpSync } from 'node:fs';
const out = 'www';
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
['index.html', 'manifest.json', 'favicon.ico'].forEach(f => cpSync(f, `${out}/${f}`));
['fonts', 'icons'].forEach(d => cpSync(d, `${out}/${d}`, { recursive: true }));
console.log('Built www/');
