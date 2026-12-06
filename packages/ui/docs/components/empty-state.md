---
component: empty-state
ds_version: clementine-ds@0.1.0 (2026-12-06 verified)
status: AI-Ready
last_verified: 2026-12-06
verified_commit: fb2a984b
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: ["role=status"]

semantic_parts:
  root: the padded, centered container
  icon: a decorative glyph (aria-hidden)
  title: the headline
  description: supporting text
  action: optional CTA slot

token_contract:
  - empty-state.bg
  - empty-state.icon
  - empty-state.title
  - empty-state.description
  - empty-state.radius

interaction_states: [default, with-action]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/EmptyState.tsx
    underlying_library: custom (Mantine primitives + tokens)
    exports: [EmptyState, EmptyStateProps]
  storybook:
    path: apps/storybook/stories/EmptyState.stories.tsx
  tokens:
    component: packages/tokens/src/components/empty-state.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: []
---

> Generated from `specs/empty-state/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: EMPTYSTATE

> **Implementation:** [`packages/ui/src/components/EmptyState.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/EmptyState.tsx).

A centered placeholder for no-data or cleared-filter views, with an optional next action.

| Token | Resolves through | Light |
|---|---|---|
| `empty-state.bg` | `{surface.subtle}` | `#efeeec` |
| `empty-state.icon` | `{text.tertiary}` | `#6e6b65` |
| `empty-state.title` | `{text.primary}` | `#2a2926` |
| `empty-state.description` | `{text.secondary}` | `#65635e` |
| `empty-state.radius` | `{radius.lg}` | `8px` |

**Do:** Pair a short title with a clear next action; Keep the icon muted and decorative.
**Don’t:** Blame the user for empty data; Use for error or loading conditions.
