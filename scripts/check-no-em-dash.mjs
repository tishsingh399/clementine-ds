#!/usr/bin/env node
// Clementine copy never uses em dashes (a common tell of machine-written text).
// Fails with file:line for every one found in tracked text files.
// Rewrite with a full stop, a comma, a colon after a label, or brackets around an aside.
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const EM = '\u2014';
const SKIP = [/^pnpm-lock\.yaml$/, /(^|\/)\.turbo\//, /\.(png|jpe?g|gif|webp|ico|woff2?|ttf|zip|pdf)$/i];

const files = execSync('git ls-files', { encoding: 'utf8' }).split('\n').filter((f) => f && !SKIP.some((re) => re.test(f)));
const hits = [];
for (const file of files) {
  let text;
  try {
    text = readFileSync(file, 'utf8');
  } catch {
    continue; // deleted in the working tree
  }
  if (!text.includes(EM)) continue;
  text.split('\n').forEach((line, i) => {
    if (line.includes(EM)) hits.push(`${file}:${i + 1}: ${line.trim().slice(0, 120)}`);
  });
}

if (hits.length) {
  console.error(`✘ ${hits.length} em dash${hits.length === 1 ? '' : 'es'} found. Rewrite with a full stop, comma, colon (after a label) or brackets:\n`);
  console.error(hits.join('\n'));
  process.exit(1);
}
console.log(`✔︎ no em dashes in ${files.length} tracked files`);
