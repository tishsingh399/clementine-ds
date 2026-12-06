---
component: session-device-list
ds_version: clementine-ds@0.1.0 (2026-12-06 verified)
status: AI-Ready
last_verified: 2026-12-06
verified_commit: fb2a984b
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Enterprise
required_aria: []

semantic_parts:
  item: a session/device
  current: the current device badge
  revoke: revoke action

token_contract:
  - session-device-list.bg
  - session-device-list.border
  - session-device-list.fg
  - session-device-list.meta
  - session-device-list.revoke

interaction_states: [default, current]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/SessionDeviceList.tsx
    underlying_library: custom
    exports: [SessionDeviceList, SessionDeviceListProps, DeviceSession]
  storybook:
    path: apps/storybook/stories/SessionDeviceList.stories.tsx
  tokens:
    component: packages/tokens/src/components/session-device-list.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [data-table, faceted-search]
pages_used_in: [console, settings]
---

> Generated from `specs/session-device-list/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: SESSIONDEVICELIST

> **Implementation:** [`packages/ui/src/components/SessionDeviceList.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/SessionDeviceList.tsx).

Active sessions/devices for a principal, each revocable. A privileged-access staple.

| Token | Resolves through | Light |
|---|---|---|
| `session-device-list.bg` | `{surface.elevated}` | `#ffffff` |
| `session-device-list.border` | `{border.default}` | `#d5d3d0` |
| `session-device-list.fg` | `{text.primary}` | `#2a2926` |
| `session-device-list.meta` | `{text.tertiary}` | `#6e6b65` |
| `session-device-list.revoke` | `{feedback.error}` | `#c1332f` |

**Do:** Mark the current device; protect it from revoke; Show location + last-active; Confirm revoke.
**Don't:** Let users revoke their current session by accident; Hide where/when a session was active.
