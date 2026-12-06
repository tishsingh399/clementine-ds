---
component: session-list
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: AI Surface
tray: 4
required_aria: [aria-current]
model_baseline: claude-opus-4-8

semantic_parts:
  item: a session row
  title: conversation title
  meta: timestamp

token_contract:
  - session-list.item-bg-hover
  - session-list.fg
  - session-list.meta

interaction_states: [default, hover, active]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/ai/SessionList.tsx
    underlying_library: custom
    exports: [SessionList, SessionListProps, SessionItem]
  storybook:
    path: apps/storybook/stories/ai/SessionList.stories.tsx
  tokens:
    component: packages/tokens/src/components/session-list.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [chat]
pages_used_in: [assistant]
---

> Generated from `specs/session-list/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: SESSIONLIST

> **Implementation:** [`packages/ui/src/components/ai/SessionList.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/ai/SessionList.tsx).

Past conversations. Searchable and resumable, with the active one marked.

| Token | Resolves through | Light |
|---|---|---|
| `session-list.item-bg-hover` | `{surface.subtle}` | `#efeeec` |
| `session-list.fg` | `{text.primary}` | `#2a2926` |
| `session-list.meta` | `{text.tertiary}` | `#6e6b65` |

**Do:** Mark the active session (aria-current); Truncate long titles; show recency; Make rows keyboard-activatable.
**Don't:** Lose the active indicator; Hide timestamps for long histories.
