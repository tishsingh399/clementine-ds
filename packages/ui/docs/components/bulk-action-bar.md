---
component: bulk-action-bar
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Enterprise
required_aria: [role, aria-label]

semantic_parts:
  root: the bar
  count: selection count
  actions: bulk actions

token_contract:
  - bulk-action-bar.bg
  - bulk-action-bar.border
  - bulk-action-bar.fg

interaction_states: [default]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/BulkActionBar.tsx
    underlying_library: custom
    exports: [BulkActionBar, BulkActionBarProps]
  storybook:
    path: apps/storybook/stories/BulkActionBar.stories.tsx
  tokens:
    component: packages/tokens/src/components/bulk-action-bar.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [data-table, faceted-search]
pages_used_in: [console, settings]
---

> Generated from `specs/bulk-action-bar/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: BULKACTIONBAR

> **Implementation:** [`packages/ui/src/components/BulkActionBar.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/BulkActionBar.tsx).

Appears when table rows are selected: shows the count and the bulk actions available.

| Token | Resolves through | Light |
|---|---|---|
| `bulk-action-bar.bg` | `{surface.subtle}` | `#efeeec` |
| `bulk-action-bar.border` | `{border.default}` | `#d5d3d0` |
| `bulk-action-bar.fg` | `{text.primary}` | `#2a2926` |

**Do:** Show the count; offer Clear; Gate destructive bulk actions behind a confirm; Pair with undo.
**Don't:** Hide what is selected; Run destructive bulk actions with no confirm.
