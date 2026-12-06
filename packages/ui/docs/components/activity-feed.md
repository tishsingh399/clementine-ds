---
component: activity-feed
ds_version: clementine-ds@0.1.0 (2026-11-16 verified)
status: AI-Ready
last_verified: 2026-11-16
verified_commit: cb299743
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Enterprise
required_aria: []

semantic_parts:
  item: an activity
  actor: who
  action: what
  meta: when

token_contract:
  - activity-feed.actor
  - activity-feed.action
  - activity-feed.meta

interaction_states: [default]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/ActivityFeed.tsx
    underlying_library: custom
    exports: [ActivityFeed, ActivityFeedProps, ActivityItem]
  storybook:
    path: apps/storybook/stories/ActivityFeed.stories.tsx
  tokens:
    component: packages/tokens/src/components/activity-feed.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [data-table, faceted-search]
pages_used_in: [console, settings]
---

> Generated from `specs/activity-feed/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: ACTIVITYFEED

> **Implementation:** [`packages/ui/src/components/ActivityFeed.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/ActivityFeed.tsx).

A chronological stream of who-did-what-when (audit-adjacent, human-readable).

| Token | Resolves through | Light |
|---|---|---|
| `activity-feed.actor` | `{text.primary}` | `#2a2926` |
| `activity-feed.action` | `{text.primary}` | `#2a2926` |
| `activity-feed.meta` | `{text.tertiary}` | `#6e6b65` |

**Do:** Attribute each item to an actor + time; Order consistently (newest first).
**Don't:** Drop attribution; Mix orderings.
