---
component: saved-views
ds_version: clementine-ds@0.1.0 (2026-11-18 verified)
status: AI-Ready
last_verified: 2026-11-18
verified_commit: 50c62062
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Enterprise
required_aria: [aria-current]

semantic_parts:
  view: a saved view
  active: the current view
  save: save-view action

token_contract:
  - saved-views.active-fg
  - saved-views.fg

interaction_states: [default, active]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/SavedViews.tsx
    underlying_library: custom
    exports: [SavedViews, SavedViewsProps, SavedView]
  storybook:
    path: apps/storybook/stories/SavedViews.stories.tsx
  tokens:
    component: packages/tokens/src/components/saved-views.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [data-table, faceted-search]
pages_used_in: [console, settings]
---

> Generated from `specs/saved-views/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: SAVEDVIEWS

> **Implementation:** [`packages/ui/src/components/SavedViews.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/SavedViews.tsx).

Switch between saved filter/column configurations, and save the current one.

| Token | Resolves through | Light |
|---|---|---|
| `saved-views.active-fg` | `{text.link}` | `#3960ab` |
| `saved-views.fg` | `{text.secondary}` | `#65635e` |

**Do:** Mark the active view (aria-current); Let users save the current config.
**Don't:** Lose the active indicator; Overwrite a shared view without confirm.
