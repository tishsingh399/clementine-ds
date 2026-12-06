---
component: success-state
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: ["role=status"]

semantic_parts:
  root: the padded container on a success-subtle wash
  icon: the success glyph
  title: the headline
  description: confirmation detail
  action: optional next-step slot

token_contract:
  - success-state.bg
  - success-state.icon
  - success-state.title
  - success-state.description
  - success-state.radius

interaction_states: [default, with-action]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/SuccessState.tsx
    underlying_library: custom (Mantine primitives + tokens)
    exports: [SuccessState, SuccessStateProps]
  storybook:
    path: apps/storybook/stories/SuccessState.stories.tsx
  tokens:
    component: packages/tokens/src/components/success-state.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: []
---

> Generated from `specs/success-state/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: SUCCESSSTATE

> **Implementation:** [`packages/ui/src/components/SuccessState.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/SuccessState.tsx).

A centered confirmation state for a completed flow.

| Token | Resolves through | Light |
|---|---|---|
| `success-state.bg` | `{feedback.success-subtle}` | `#ddf5e2` |
| `success-state.icon` | `{feedback.success}` | `#198044` |
| `success-state.title` | `{text.primary}` | `#2a2926` |
| `success-state.description` | `{text.secondary}` | `#65635e` |
| `success-state.radius` | `{radius.lg}` | `8px` |

**Do:** Confirm what happened and what is next; Keep it brief and positive.
**Don’t:** Use as a permanent banner; Rely on the green color alone.
