import { copyFileSync, mkdirSync } from 'node:fs';

mkdirSync('../prototipo', { recursive: true });
copyFileSync('dist-prototipo/index.html', '../prototipo/travete-prototipo.html');
console.log('Protótipo salvo em prototipo/travete-prototipo.html');
