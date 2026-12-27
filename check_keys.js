const fs = require('fs');
const html = fs.readFileSync('D:/Website/index.html', 'utf8');
const js = fs.readFileSync('D:/Website/translations.js', 'utf8');
const htmlKeys = html.match(/data-i18n="([^"]+)"/g).map(m => m.replace('data-i18n="', '').replace('"', ''));
const jsKeys = js.match(/[a-zA-Z_]+(?=:\s*")/g);
const jsKeySet = new Set(jsKeys || []);
const missing = htmlKeys.filter(k => !jsKeySet.has(k));
console.log('HTML keys count:', htmlKeys.length);
console.log('JS keys count:', jsKeys ? jsKeys.length : 0);
console.log('Missing from JS:', missing.length);
if (missing.length > 0) {
  console.log('Examples:', missing.slice(0, 10));
} else {
  console.log('All HTML data-i18n keys have corresponding JS translations!');
}