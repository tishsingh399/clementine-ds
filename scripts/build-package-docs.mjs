#!/usr/bin/env node
/**
 * Generates the docs and the AI skill that ship inside @clementine-ds/ui,
 * from the one source: specs/<name>/index.md.
 *
 *   packages/ui/docs/components/<name>.md   one per spec, links rewritten for the package
 *   packages/ui/skills/clementine-ds/SKILL.md   Agent Skills entry: rules + component index
 *
 * Every file is stamped with the ui package version, so a consumer's AI tool
 * reads the docs for the version they installed. No server.
 *
 *   node scripts/build-package-docs.mjs          write
 *   node scripts/build-package-docs.mjs --check  fail if the committed files drift
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkgDir = join(root, 'packages', 'ui');
const { name: pkgName, version } = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'));
const REPO = 'https://github.com/tishsingh399/clementine-ds/blob/main/';
const DOCS = 'docs/components';
const SKILL = 'skills/clementine-ds/SKILL.md';

// Spec links are repo-relative (specs/<name>/). Make them work from docs/components/<name>.md.
function rewriteLinks(md) {
  return md
    .replace(/\]\(\.\.\/\.\.\/packages\/ui\//g, '](../../') // into this package
    .replace(/\]\(\.\.\/([a-z0-9-]+)\/index\.md/g, ']($1.md') // sibling spec
    .replace(/\]\(\.\.\/\.\.\/(?!\.\.)/g, `](${REPO}`); // anything else in the repo
}

// Purpose = first sentence of the intent the agentic index already derives from each spec.
const intents = JSON.parse(readFileSync(join(root, 'governance', 'agentic-indexes', 'component-intent-map.json'), 'utf8')).components;
const purpose = (name) => {
  const text = intents[name]?.intent ?? '';
  return (text.match(/^.*?[.!?](\s|$)/)?.[0] ?? text).trim().replace(/[\\|]/g, '\\$&'); // escape backslash and pipe for a table cell
};

function build() {
  const files = new Map();
  const specs = readdirSync(join(root, 'specs'))
    .filter((d) => existsSync(join(root, 'specs', d, 'index.md')))
    .sort();
  const rows = [];
  for (const name of specs) {
    const src = readFileSync(join(root, 'specs', name, 'index.md'), 'utf8');
    const [, fm, body] = src.match(/^(---\n[\s\S]*?\n---\n)([\s\S]*)$/) ?? [null, '', src];
    const stamp = `\n> Generated from \`specs/${name}/index.md\` for \`${pkgName}@${version}\`. Do not edit here: edit the spec, then run \`pnpm docs:package\`.\n`;
    files.set(`${DOCS}/${name}.md`, fm + stamp + rewriteLinks(body));
    rows.push(`| ${name} | ${intents[name]?.category ?? ''} | ${intents[name]?.status ?? ''} | ${purpose(name)} |`);
  }

  files.set(
    SKILL,
    `---
name: clementine-ds
description: Build UI with the Clementine design system (${pkgName}@${version}). Use when writing, reviewing or changing React code that imports ${pkgName}, choosing a Clementine component, or styling with Clementine tokens.
---

# Clementine design system (${pkgName}@${version})

Generated from the specs in the Clementine repo. It ships inside the npm package, so it always matches the version installed in this project.

## Rules

1. **Read the component doc before writing code.** Each component has one at \`node_modules/${pkgName}/docs/components/<name>.md\`. Its frontmatter lists the allowed tokens (\`token_contract\`), required ARIA, parts, states and React exports. The doc wins over anything you remember about Clementine or Mantine.
2. **Token contracts are closed.** Use only the component-tier tokens a doc lists (\`button.bg.default\`). Never inline a hex value, never use a primitive (\`color.blue.6\`), never invent a token. If one is missing, say so instead of guessing.
3. **The cascade is one-way.** Component tokens reference semantic tokens, semantic tokens reference primitives. Never skip a tier.
4. **Stay in the part model.** Style only the \`semantic_parts\` a doc names. If a doc lists \`slots\`, put only the listed components in each slot.
5. **Accessibility is part of the contract.** Expose every attribute in \`required_aria\`, keep native elements (a real \`<button>\`), and cover every state in \`interaction_states\`, focus included. Clementine does not yet claim WCAG AA or Section 508 conformance, so never state that it does.
6. **Don't trust a Draft.** Check \`status\` first. Treat anything other than \`AI-Ready\` as incomplete and say so.
7. **Wrap the app in \`ClementineDSProvider\`** and import components from \`${pkgName}\`, never from \`@mantine/core\` directly.

## Components (${specs.length})

| Doc | Category | Status | Purpose |
|---|---|---|---|
${rows.join('\n')}

Doc path for each: \`node_modules/${pkgName}/docs/components/<Doc>.md\`.
`,
  );
  return files;
}

const files = build();

if (process.argv.includes('--check')) {
  const stale = [];
  for (const [rel, text] of files) {
    const path = join(pkgDir, rel);
    if (!existsSync(path) || readFileSync(path, 'utf8') !== text) stale.push(rel);
  }
  const extra = existsSync(join(pkgDir, DOCS))
    ? readdirSync(join(pkgDir, DOCS)).filter((f) => !files.has(`${DOCS}/${f}`)).map((f) => `${DOCS}/${f} (no spec)`)
    : [];
  if (stale.length || extra.length) {
    console.error(`✘ packaged docs/skill drift from specs (${stale.length + extra.length} file(s)). Run \`pnpm docs:package\` and commit:\n  ${[...stale, ...extra].slice(0, 20).join('\n  ')}`);
    process.exit(1);
  }
  console.log(`✔︎ packaged docs + skill match specs (${files.size} files, ${pkgName}@${version})`);
} else {
  rmSync(join(pkgDir, DOCS), { recursive: true, force: true }); // drop docs for deleted specs
  for (const [rel, text] of files) {
    mkdirSync(dirname(join(pkgDir, rel)), { recursive: true });
    writeFileSync(join(pkgDir, rel), text);
  }
  console.log(`✔︎ wrote ${files.size} files into packages/ui (${pkgName}@${version})`);
}
