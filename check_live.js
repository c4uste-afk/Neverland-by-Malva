const fs = require('fs');
const liveKeys = fs.readFileSync('/tmp/live_keys.txt', 'utf8').split('\n').sort();

// Get all translation keys from the JS file
const js = fs.readFileSync('D:/Website/translations.js', 'utf8');
const jsKeyMatches = js.match(/[a-zA-Z_]+\\s*:/g);
const existingInJS = new Set();
if (jsKeyMatches) {
  jsKeyMatches.forEach(k => existingInJS.add(k.replace(':', '').trim()));
}

const missing = liveKeys.filter(k => !existingInJS.has(k));
console.log('Live keys on page:', liveKeys.length);
console.log('Keys in JS file (any language):', existingInJS.size);
console.log('Missing from JS:', missing.length);
if (missing.length > 0) {
  console.log('Missing keys:', missing.slice(0, 30));
} else {
  console.log('All live keys have corresponding JS translation keys!');
}