---
component: undo-bar
ds_version: clementine-ds@0.1.0 (2026-12-06 verified)
status: AI-Ready
last_verified: 2026-12-06
verified_commit: fb2a984b
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: AI Surface
tray: 4
required_aria: [role, aria-live]
model_baseline: claude-opus-4-8

semantic_parts:
  root: the bar
  message: what happened
  action: undo

token_contract:
  - undo-bar.bg
  - undo-bar.fg

interaction_states: [default]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/ai/UndoBar.tsx
    underlying_library: custom
    exports: [UndoBar, UndoBarProps]
  storybook:
    path: apps/storybook/stories/ai/UndoBar.stories.tsx
  tokens:
    component: packages/tokens/src/components/undo-bar.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [chat]
pages_used_in: [assistant]
---

> Generated from `specs/undo-bar/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: UNDOBAR

> **Implementation:** [`packages/ui/src/components/ai/UndoBar.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/ai/UndoBar.tsx).

A transient bar confirming an agent action and offering to reverse it. Reversibility as a core safety affordance.

| Token | Resolves through | Light |
|---|---|---|
| `undo-bar.bg` | `{surface.inverse}` | `#2a2926` |
| `undo-bar.fg` | `{text.on-inverse-strong}` | `#ffffff` |

**Do:** Name what happened + offer Undo; Auto-dismiss after a grace period; Make Undo keyboard-reachable.
**Don't:** Offer Undo for irreversible actions; Dismiss before the user can react.
