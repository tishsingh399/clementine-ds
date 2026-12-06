---
component: hitl-gate
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens]

category: AI Surface
tray: 4
required_aria: [role, aria-label]
model_baseline: claude-opus-4-8
prompt_version: tools@2026-06-10

semantic_parts:
  root:    Caution-styled container (role=group)
  title:   What needs approval
  preview: The action awaiting the decision
  actions: Approve / Deny / Edit

token_contract:
  - hitl.bg
  - hitl.border
  - hitl.title
  - hitl.body
  - hitl.approve-bg
  - hitl.approve-destructive-bg
  - hitl.deny-bg
  - hitl.radius

interaction_states: [pending, approved, denied]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/ai/HITLGate.tsx
    underlying_library: mantine
    exports: [HITLGate, HITLGateProps, HITLStatus]
  storybook:
    path: apps/storybook/stories/ai/HITLGate.stories.tsx
  tokens:
    component: packages/tokens/src/components/hitl-gate.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [tool-use, wizard]
pages_used_in: [assistant]
---

> Generated from `specs/hitl-gate/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: HITL GATE

> **Implementation:** [`packages/ui/src/components/ai/HITLGate.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/ai/HITLGate.tsx).

A human-in-the-loop checkpoint that pauses an agent before a consequential action runs (write, delete, send, spend). Caution-styled on `feedback.warning` with Approve / Deny / Edit. The gated action's preview goes in the body.

| Part | Token | Light |
|---|---|---|
| container | `hitl.bg` → `{feedback.warning-subtle}` | `#ffebcf` |
| border | `hitl.border` → `{feedback.warning}` | `#855905` |
| approve | `hitl.approve-bg` → `{action.primary}` | `#305eb7` |
| approve (destructive) | `hitl.approve-destructive-bg` → `{action.destructive}` | `#c1332f` |

**Do** require a gate for destructive/irreversible actions; show what will happen. **Don't** rely on color alone for "destructive". Set `destructive` AND use the verb ("Revoke").
