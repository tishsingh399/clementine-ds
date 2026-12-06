---
component: agent-picker
ds_version: clementine-ds@0.1.0 (2026-12-06 verified)
status: AI-Ready
last_verified: 2026-12-06
verified_commit: fb2a984b
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: AI Surface
tray: 4
required_aria: [role, aria-expanded]
model_baseline: claude-opus-4-8

semantic_parts:
  trigger: current agent
  dropdown: agent options

token_contract:
  - agent-picker.bg
  - agent-picker.border
  - agent-picker.fg
  - agent-picker.icon

interaction_states: [default, open, disabled]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/ai/AgentPicker.tsx
    underlying_library: custom
    exports: [AgentPicker, AgentPickerProps]
  storybook:
    path: apps/storybook/stories/ai/AgentPicker.stories.tsx
  tokens:
    component: packages/tokens/src/components/agent-picker.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [chat]
pages_used_in: [assistant]
---

> Generated from `specs/agent-picker/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: AGENTPICKER

> **Implementation:** [`packages/ui/src/components/ai/AgentPicker.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/ai/AgentPicker.tsx).

Choose or route between agents. Distinct from ModelSelector (which picks a model).

| Token | Resolves through | Light |
|---|---|---|
| `agent-picker.bg` | `{surface.elevated}` | `#ffffff` |
| `agent-picker.border` | `{border.default}` | `#d5d3d0` |
| `agent-picker.fg` | `{text.primary}` | `#2a2926` |
| `agent-picker.icon` | `{text.secondary}` | `#65635e` |

**Do:** Show the active agent clearly; Pair with AgentCard detail on selection.
**Don't:** Offer agents the user can't use; Switch agents silently mid-task.
