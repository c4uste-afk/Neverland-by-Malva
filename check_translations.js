const fs = require('fs');
const html = fs.readFileSync('D:/Website/index.html', 'utf8');
const js = fs.readFileSync('D:/Website/translations.js', 'utf8');

// Get all HTML data-i18n keys
const htmlKeys = html.match(/data-i18n="([^"]+)"/g)
  .map(m => m.replace('data-i18n="', '').replace('"', ''))
  .sort();

// Get all JS translation keys (from all three languages)
const jsKeysEn = js.match(/en:\s*\{(.*?)\}\s*,\s*fr:/s) || [];
const jsKeysFr = js.match(/fr:\s*\{(.*?)\}\s*,\s*ua:/s) || [];
const jsKeysUa = js.match(/ua:\s*\{(.*?)\}\s*\}\s*$/s) || [];

// Extract keys from each language block
function extractKeys(block) {
  const matches = block.match(/[a-zA-Z_]+\\s*:/g);
  if (matches) return matches.map(k => k.replace(':', '').trim()).sort();
  return [];
}

// Actually, let's use a simpler approach - just check if the value exists for each key
// by looking for "key:" pattern in each language section

// Let's just check the en section for each key
const enSection = js.match(/en:\s*\{(.*?)\}\s*,\s*fr:/s);
const frSection = js.match(/fr:\s*\{(.*?)\}\s*,\s*ua:/s);
const uaSection = js.match(/ua:\s*\{(.*?)\}\s*\}\s*$/s);

function getKeySet(section) {
  if (!section) return new Set();
  const content = section[1];
  // Match "key: " patterns (with possible space after colon)
  const matches = content.match(/[a-zA-Z_]+:\s*"/g);
  if (matches) return new Set(matches.map(m => m.replace(':', '').replace('"', '').trim()));
  return new Set();
}

const enKeys = getKeySet(enSection);
const frKeys = getKeySet(frSection);
const uaKeys = getKeySet(uaSection);

// Check which HTML keys are missing from each language
const missingEn = htmlKeys.filter(k => !enKeys.has(k));
const missingFr = htmlKeys.filter(k => !frKeys.has(k));
const missingUa = htmlKeys.filter(k => !uaKeys.has(k));

console.log('HTML data-i18n keys count:', htmlKeys.length);
console.log('EN keys count:', enKeys.size);
console.log('FR keys count:', frKeys.size);
console.log('UA keys count:', uaKeys.size);
console.log('\\nMissing from EN:', missingEn.length);
console.log('Missing from FR:', missingFr.length);
console.log('Missing from UA:', missingUa.length);

if (missingEn.length > 0) {
  console.log('\\nEN missing examples:', missingEn.slice(0, 10));
}
if (missingFr.length > 0) {
  console.log('\\nFR missing examples:', missingFr.slice(0, 10));
}
if (missingUa.length > 0) {
  console.log('\\nUA missing examples:', missingUa.slice(0, 10));
}

// Also check which keys have empty values
console.log('\\n--- Checking for empty values ---');
const allTranslations = { en: enKeys, fr: frKeys, ua: uaKeys };
for (const lang of ['en', 'fr', 'ua']) {
  const sectionMatch = js.match(new RegExp(`(${lang}:\\s*\\{.*?\\})`, 's'));
  if (sectionMatch) {
    const content = sectionMatch[1];
    // Find keys with empty or missing values
    const keyMatches = content.match(/[a-zA-Z_]+:\\s*"/g);
    if (keyMatches) {
      console.log(`\\n${lang} keys with values:`);
      keyMatches.forEach(m => {
        const key = m.replace(':', '').replace('"', '').trim();
        // Check if there's a value after the colon and quote
        const after = js.substring(js.indexOf(m), js.indexOf(m) + 50);
        if (after.includes('"') && after.split('"')[1]) {
          console.log(`  ${key}: value exists`);
        } else {
          console.log(`  ${key}: EMPTY OR MISSING`);
        }
      });
    }
  }
}