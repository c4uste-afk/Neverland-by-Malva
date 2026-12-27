const fs = require("fs");
const html = fs.readFileSync("index.html", "utf8");
const js = fs.readFileSync("translations.js", "utf8");

// Get all HTML data-i18n keys
const htmlKeys = [...new Set(html.match(/data-i18n="([^"]+)"/g).map(m => m.replace(/data-i18n="/, "").replace('"', "")))];

console.log("HTML keys count:", htmlKeys.length);
console.log("Sample HTML keys:", htmlKeys.slice(0, 15));

// Extract keys from each language block in JS - using the pattern that works
function getKeySet(lang) {
  const sectionMatch = js.match(new RegExp("(" + lang + ":\s*\\{.*?\\})", "s"));
  if (!sectionMatch) return new Set();
  const content = sectionMatch[1];
  // Match "KEY: " patterns (key name followed by colon and quote)
  const matches = content.match(/[a-zA-Z_]+:"?\s*"/g);
  if (matches) {
    return new Set(matches.map(m => m.replace(":", "").replace('"', "").trim()));
  }
  return new Set();
}

const enKeys = getKeySet("en");
const frKeys = getKeySet("fr");
const uaKeys = getKeySet("ua");

console.log("\nEN keys count:", enKeys.size);
console.log("FR keys count:", frKeys.size);
console.log("UA keys count:", uaKeys.size);

// Check which HTML keys are missing from each language
const missingEn = htmlKeys.filter(k => !enKeys.has(k));
const missingFr = htmlKeys.filter(k => !frKeys.has(k));
const missingUa = htmlKeys.filter(k => !uaKeys.has(k));

console.log("\nMissing from EN:", missingEn.length);
console.log("Missing from FR:", missingFr.length);
console.log("Missing from UA:", missingUa.length);

if (missingEn.length > 0) {
  console.log("\nEN missing examples:", missingEn.slice(0, 15));
}
if (missingFr.length > 0) {
  console.log("\nFR missing examples:", missingFr.slice(0, 15));
}
if (missingUa.length > 0) {
  console.log("\nUA missing examples:", missingUa.slice(0, 15));
}