---
component: tree
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: [role, aria-expanded, aria-selected]

semantic_parts:
  root: the tree
  node: a node
  chevron: expand toggle
  guide: indent guide

token_contract:
  - tree.fg
  - tree.bg-selected
  - tree.guide
  - tree.chevron

interaction_states: [collapsed, expanded, selected, focus]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/Tree.tsx
    underlying_library: mantine
    exports: [Tree, TreeProps]
  storybook:
    path: apps/storybook/stories/Tree.stories.tsx
  tokens:
    component: packages/tokens/src/components/tree.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: []
---

> Generated from `specs/tree/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: TREE

> **Implementation:** [`packages/ui/src/components/Tree.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/Tree.tsx).

A hierarchical, expandable node list. File trees, org/permission hierarchies, nested resources.

| Token | Resolves through | Light |
|---|---|---|
| `tree.fg` | `{text.primary}` | `#2a2926` |
| `tree.bg-selected` | `{surface.subtle}` | `#efeeec` |
| `tree.guide` | `{border.default}` | `#d5d3d0` |
| `tree.chevron` | `{text.secondary}` | `#65635e` |

**Do:** Support keyboard nav (arrows expand/collapse/move); Show selection + expansion clearly.
**Don't:** Hide deep nodes with no affordance; Rely on indentation alone.
