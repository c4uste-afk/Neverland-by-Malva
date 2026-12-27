const fs = require('fs');
let html = fs.readFileSync('D:/Website/index.html', 'utf8');

// Fix 1: Add data-i18n to option values in archive filters
// The options text should use translation keys instead of hardcoded English

// Fix 2: Add data-i18n to footer h3
// "Neverland by Malva" should be a translation key

// Let me just check what needs to be fixed and do it manually
// Actually, let me look at the existing pattern and add data-i18n where missing

console.log('Checking for missing data-i18n attributes...');

// The option values without data-i18n
const optionPattern = /<option value="[^"]*">([^<]+)<\/option>/g;
const matches = html.match(optionPattern);
if (matches) {
  console.log('Option elements found:', matches.length);
}

// The footer h3 without data-i18n
if (html.includes('<h3>Neverland by Malva</h3>') && !html.match(/data-i18n="footer_title"/)) {
  console.log('Footer h3 without data-i18n found');
}