---
component: divider
ds_version: clementine-ds@0.1.0 (2026-12-06 verified)
status: AI-Ready
last_verified: 2026-12-06
verified_commit: fb2a984b
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: [role, aria-orientation]

semantic_parts:
  line: the rule
  label: optional inline label

token_contract:
  - divider.line
  - divider.label

interaction_states: [default, labelled]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/Divider.tsx
    underlying_library: mantine
    exports: [Divider, DividerProps]
  storybook:
    path: apps/storybook/stories/Divider.stories.tsx
  tokens:
    component: packages/tokens/src/components/divider.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: []
---

> Generated from `specs/divider/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: DIVIDER

> **Implementation:** [`packages/ui/src/components/Divider.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/Divider.tsx). Wraps Mantine `Divider`.

A thin rule that separates content groups, optionally with a centered or aligned label.

| Token | Resolves through | Light |
|---|---|---|
| `divider.line` | `{border.default}` | `#d5d3d0` |
| `divider.label` | `{text.tertiary}` | `#6e6b65` |

**Do:** Use spacing first; reach for a line only when grouping is ambiguous; Label it when the split has meaning ("or").
**Don't:** Stack multiple dividers; Use as a decorative flourish.
