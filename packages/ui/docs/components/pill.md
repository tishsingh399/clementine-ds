---
component: pill
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: [aria-label]

semantic_parts:
  root: the pill
  label: text
  remove: remove button

token_contract:
  - pill.bg
  - pill.fg
  - pill.remove
  - pill.radius

interaction_states: [default, removable]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/Pill.tsx
    underlying_library: mantine
    exports: [Pill, PillGroup, PillProps]
  storybook:
    path: apps/storybook/stories/Pill.stories.tsx
  tokens:
    component: packages/tokens/src/components/pill.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: []
---

> Generated from `specs/pill/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: PILL

> **Implementation:** [`packages/ui/src/components/Pill.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/Pill.tsx).

A compact, often-removable token representing a selected value or applied filter.

| Token | Resolves through | Light |
|---|---|---|
| `pill.bg` | `{surface.subtle}` | `#efeeec` |
| `pill.fg` | `{text.primary}` | `#2a2926` |
| `pill.remove` | `{text.secondary}` | `#65635e` |
| `pill.radius` | `{radius.xl}` | `99px` |

**Do:** Make remove keyboard-reachable + labelled; Truncate long values.
**Don't:** Use for status (Badge) or actions (Button).
