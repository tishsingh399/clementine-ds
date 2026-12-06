---
component: agent-status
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
  indicator: dot or spinner
  label: state text

token_contract:
  - agent-status.idle
  - agent-status.busy
  - agent-status.waiting
  - agent-status.done
  - agent-status.error

interaction_states: [idle, thinking, tool, waiting, done, error, refused]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/ai/AgentStatus.tsx
    underlying_library: custom
    exports: [AgentStatus, AgentStatusProps, AgentState]
  storybook:
    path: apps/storybook/stories/ai/AgentStatus.stories.tsx
  tokens:
    component: packages/tokens/src/components/agent-status.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [chat]
pages_used_in: [assistant]
---

> Generated from `specs/agent-status/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: AGENTSTATUS

> **Implementation:** [`packages/ui/src/components/ai/AgentStatus.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/ai/AgentStatus.tsx).

The agent's current state, idle / thinking / calling tool / waiting on you / done / error / refused, shown with an indicator AND text.

| Token | Resolves through | Light |
|---|---|---|
| `agent-status.idle` | `{text.tertiary}` | `#6e6b65` |
| `agent-status.busy` | `{action.primary}` | `#305eb7` |
| `agent-status.waiting` | `{feedback.warning}` | `#855905` |
| `agent-status.done` | `{feedback.success}` | `#198044` |
| `agent-status.error` | `{feedback.error}` | `#c1332f` |

**Do:** Pair the indicator with text; Announce changes politely; Distinguish waiting-on-you clearly.
**Don't:** Use a bare color/spinner with no label; Conflate error with refusal.
