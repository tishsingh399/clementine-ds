---
component: button-group
ds_version: clementine-ds@0.1.0 (2026-12-06 verified)
status: AI-Ready
last_verified: 2026-12-06
verified_commit: fb2a984b
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: [role]

semantic_parts:
  root: the group
  button: a member button

token_contract:
  - button-group.divider

interaction_states: [default]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/ButtonGroup.tsx
    underlying_library: mantine
    exports: [ButtonGroup, ButtonGroupProps]
  storybook:
    path: apps/storybook/stories/ButtonGroup.stories.tsx
  tokens:
    component: packages/tokens/src/components/button-group.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: []
---

> Generated from `specs/button-group/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: BUTTONGROUP

> **Implementation:** [`packages/ui/src/components/ButtonGroup.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/ButtonGroup.tsx).

Joins a set of related buttons into one visually-connected control.

| Token | Resolves through | Light |
|---|---|---|
| `button-group.divider` | `{border.strong}` | `#83807a` |

**Do:** Keep members the same size/variant; Limit to a few buttons.
**Don't:** Mix variants within a group; Cram many buttons.
