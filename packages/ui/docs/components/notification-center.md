---
component: notification-center
ds_version: clementine-ds@0.1.0 (2026-12-06 verified)
status: AI-Ready
last_verified: 2026-12-06
verified_commit: fb2a984b
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Enterprise
required_aria: []

semantic_parts:
  root: the panel
  item: a notification
  unread: unread marker

token_contract:
  - notification-center.bg
  - notification-center.unread-bg
  - notification-center.title
  - notification-center.body
  - notification-center.dot
  - notification-center.meta

interaction_states: [read, unread]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/NotificationCenter.tsx
    underlying_library: custom
    exports: [NotificationCenter, NotificationCenterProps, NotificationItem]
  storybook:
    path: apps/storybook/stories/NotificationCenter.stories.tsx
  tokens:
    component: packages/tokens/src/components/notification-center.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [data-table, faceted-search]
pages_used_in: [console, settings]
---

> Generated from `specs/notification-center/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: NOTIFICATIONCENTER

> **Implementation:** [`packages/ui/src/components/NotificationCenter.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/NotificationCenter.tsx).

A panel of system/activity notifications, unread first, each markable.

| Token | Resolves through | Light |
|---|---|---|
| `notification-center.bg` | `{surface.elevated}` | `#ffffff` |
| `notification-center.unread-bg` | `{surface.subtle}` | `#efeeec` |
| `notification-center.title` | `{text.primary}` | `#2a2926` |
| `notification-center.body` | `{text.secondary}` | `#65635e` |
| `notification-center.dot` | `{action.primary}` | `#305eb7` |
| `notification-center.meta` | `{text.tertiary}` | `#6e6b65` |

**Do:** Show unread distinctly (dot + weight); Group/sort by recency; Let users mark read / clear.
**Don't:** Rely on color alone for unread; Lose notifications silently.
