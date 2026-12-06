---
component: list
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: [role]

semantic_parts:
  root: the list
  item: a list item
  marker: bullet/number

token_contract:
  - list.fg
  - list.marker

interaction_states: [default]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/List.tsx
    underlying_library: mantine
    exports: [List, ListItem, ListProps]
  storybook:
    path: apps/storybook/stories/List.stories.tsx
  tokens:
    component: packages/tokens/src/components/list.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: []
---

> Generated from `specs/list/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: LIST

> **Implementation:** [`packages/ui/src/components/List.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/List.tsx).

Ordered or unordered lists with consistent markers and spacing.

| Token | Resolves through | Light |
|---|---|---|
| `list.fg` | `{text.primary}` | `#2a2926` |
| `list.marker` | `{text.tertiary}` | `#6e6b65` |

**Do:** Use semantic ul/ol; Keep items parallel in structure.
**Don't:** Fake a list with divs; Nest deeply.
