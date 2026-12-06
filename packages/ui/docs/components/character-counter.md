---
component: character-counter
ds_version: clementine-ds@0.1.0 (2026-11-18 verified)
status: AI-Ready
last_verified: 2026-11-18
verified_commit: 50c62062
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: ["aria-live=polite"]

semantic_parts:
  root: the count text
  over: the over-limit color

token_contract:
  - character-counter.fg
  - character-counter.over

interaction_states: [default, near-limit, over-limit]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/CharacterCounter.tsx
    underlying_library: custom (Mantine primitives + tokens)
    exports: [CharacterCounter, CharacterCounterProps]
  storybook:
    path: apps/storybook/stories/CharacterCounter.stories.tsx
  tokens:
    component: packages/tokens/src/components/character-counter.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: []
---

> Generated from `specs/character-counter/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: CHARACTERCOUNTER

> **Implementation:** [`packages/ui/src/components/CharacterCounter.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/CharacterCounter.tsx).

A live character count for text inputs, with an over-limit state.

| Token | Resolves through | Light |
|---|---|---|
| `character-counter.fg` | `{text.secondary}` | `#65635e` |
| `character-counter.over` | `{text.error}` | `#a9352f` |

**Do:** Show current and max ("12 / 280"); Bold near the limit; turn red when over.
**Don’t:** Signal over-limit by color alone (bold + value also change); Hide the limit until exceeded.
