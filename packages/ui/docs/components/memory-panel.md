---
component: memory-panel
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: AI Surface
tray: 4
required_aria: [aria-label]
model_baseline: claude-opus-4-8

semantic_parts:
  root: the panel
  fact: a remembered fact
  remove: forget button

token_contract:
  - memory-panel.bg
  - memory-panel.border
  - memory-panel.fg
  - memory-panel.remove

interaction_states: [default]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/ai/MemoryPanel.tsx
    underlying_library: custom
    exports: [MemoryPanel, MemoryPanelProps, MemoryFact]
  storybook:
    path: apps/storybook/stories/ai/MemoryPanel.stories.tsx
  tokens:
    component: packages/tokens/src/components/memory-panel.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [chat]
pages_used_in: [assistant]
---

> Generated from `specs/memory-panel/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: MEMORYPANEL

> **Implementation:** [`packages/ui/src/components/ai/MemoryPanel.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/ai/MemoryPanel.tsx).

The persistent facts an agent holds about the user/context. Viewable and deletable (user control over memory).

| Token | Resolves through | Light |
|---|---|---|
| `memory-panel.bg` | `{surface.elevated}` | `#ffffff` |
| `memory-panel.border` | `{border.default}` | `#d5d3d0` |
| `memory-panel.fg` | `{text.primary}` | `#2a2926` |
| `memory-panel.remove` | `{text.secondary}` | `#65635e` |

**Do:** Make every fact deletable; Show what is remembered plainly; Confirm destructive clears.
**Don't:** Hide what the agent remembers; Make memory un-editable.
