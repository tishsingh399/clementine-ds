---
component: diff-view
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: AI Surface
tray: 4
required_aria: []
model_baseline: claude-opus-4-8

semantic_parts:
  line: a diff line
  footer: accept/reject controls

token_contract:
  - diff-view.added-bg
  - diff-view.removed-bg
  - diff-view.fg
  - diff-view.gutter

interaction_states: [added, removed, context]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/ai/DiffView.tsx
    underlying_library: custom
    exports: [DiffView, DiffViewProps, DiffLine]
  storybook:
    path: apps/storybook/stories/ai/DiffView.stories.tsx
  tokens:
    component: packages/tokens/src/components/diff-view.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [chat]
pages_used_in: [assistant]
---

> Generated from `specs/diff-view/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: DIFFVIEW

> **Implementation:** [`packages/ui/src/components/ai/DiffView.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/ai/DiffView.tsx).

A proposed change shown as added/removed lines with accept/reject. Pairs with an agent suggesting an edit.

| Token | Resolves through | Light |
|---|---|---|
| `diff-view.added-bg` | `{feedback.success-subtle}` | `#ddf5e2` |
| `diff-view.removed-bg` | `{feedback.error-subtle}` | `#fee8e5` |
| `diff-view.fg` | `{text.primary}` | `#2a2926` |
| `diff-view.gutter` | `{border.default}` | `#d5d3d0` |

**Do:** Mark add/remove with sign + color (not color alone); Offer per-change accept/reject.
**Don't:** Apply changes silently; Use color as the only signal.
