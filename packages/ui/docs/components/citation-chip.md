---
component: citation-chip
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-12-01
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens]

category: AI Surface
tray: 4
required_aria: [aria-label]
model_baseline: claude-opus-4-8
prompt_version: cite@2026-06-10

semantic_parts:
  chip:    Superscript reference [n]
  tooltip: Source + snippet on hover/focus

token_contract:
  - citation.bg
  - citation.fg
  - citation.border
  - citation.radius

interaction_states: [default, hover, focus]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/ai/CitationChip.tsx
    underlying_library: mantine
    exports: [CitationChip, CitationChipProps]
  storybook:
    path: apps/storybook/stories/ai/CitationChip.stories.tsx
  tokens:
    component: packages/tokens/src/components/citation-chip.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [chat]
pages_used_in: [assistant]
---

> Generated from `specs/citation-chip/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: CITATION CHIP

> **Implementation:** [`packages/ui/src/components/ai/CitationChip.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/ai/CitationChip.tsx).

Inline provenance for an AI claim. A small superscript `[n]` that links to its source and reveals source + snippet on hover/focus. Accessible name is "Source N: <source>".

| Part | Token | Light |
|---|---|---|
| chip fill | `citation.bg` → `{surface.subtle}` | `#efeeec` |
| chip text | `citation.fg` → `{text.secondary}` | `#65635e` |
| chip border | `citation.border` → `{border.default}` | `#d5d3d0` |

**Do** attach a real source to every factual claim that has one. **Don't** fabricate citations or link to a source that doesn't support the claim.
