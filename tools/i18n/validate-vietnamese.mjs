import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const sourcePath = path.join(root, "data/i18n/pt-BR/client-language.txt");
const targetPath = path.join(root, "data/i18n/vi-VN/client-language.txt");

function parse(file) {
  const rows = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "").split(/\r?\n/);
  const entries = [];
  const duplicates = [];
  const seen = new Set();
  for (let i = 0; i < rows.length; i++) {
    const line = rows[i];
    if (!line || line.startsWith("#")) continue;
    const split = line.indexOf(":");
    if (split < 1) continue;
    const key = line.slice(0, split);
    const value = line.slice(split + 1);
    if (seen.has(key)) duplicates.push({ key, line: i + 1 });
    seen.add(key);
    entries.push({ key, value, line: i + 1 });
  }
  return { entries, duplicates };
}

const source = parse(sourcePath);
const target = parse(targetPath);
const targetByKey = new Map(target.entries.map((entry) => [entry.key, entry]));
const sourceKeys = new Set(source.entries.map((entry) => entry.key));
const missing = source.entries.filter((entry) => !targetByKey.has(entry.key));
const extra = target.entries.filter((entry) => !sourceKeys.has(entry.key));
const placeholderPattern = /\{\d+\}|%\d+\$[sd]|\$\{[^}]+\}/g;
const markupPattern = /<\/?[a-zA-Z][^>]*>/g;
const placeholderErrors = [];
const markupErrors = [];
const untranslated = [];

for (const entry of source.entries) {
  const translated = targetByKey.get(entry.key);
  if (!translated) continue;
  const sourceTokens = (entry.value.match(placeholderPattern) ?? []).sort();
  const targetTokens = (translated.value.match(placeholderPattern) ?? []).sort();
  if (JSON.stringify(sourceTokens) !== JSON.stringify(targetTokens)) {
    placeholderErrors.push({ key: entry.key, source: sourceTokens, target: targetTokens });
  }
  const sourceMarkup = (entry.value.match(markupPattern) ?? []).sort();
  const targetMarkup = (translated.value.match(markupPattern) ?? []).sort();
  if (JSON.stringify(sourceMarkup) !== JSON.stringify(targetMarkup)) {
    markupErrors.push({ key: entry.key, source: sourceMarkup, target: targetMarkup });
  }
  if (translated.value.trim() === entry.value.trim()) untranslated.push(entry.key);
}

console.log(JSON.stringify({
  sourceEntries: source.entries.length,
  targetEntries: target.entries.length,
  sourceDuplicateKeys: source.duplicates.length,
  targetDuplicateKeys: target.duplicates.length,
  missingKeys: missing.length,
  extraKeys: extra.length,
  placeholderErrors: placeholderErrors.length,
  markupErrors: markupErrors.length,
  untranslatedEntries: untranslated.length,
  samples: {
    missing: missing.slice(0, 10),
    extra: extra.slice(0, 10),
    placeholderErrors: placeholderErrors.slice(0, 10),
    markupErrors: markupErrors.slice(0, 10),
    untranslated: untranslated.slice(0, 20)
  }
}, null, 2));

if (missing.length || extra.length || placeholderErrors.length || markupErrors.length) {
  process.exitCode = 1;
}
