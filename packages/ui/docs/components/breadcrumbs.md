---
component: breadcrumbs
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: [aria-label, aria-current]

semantic_parts:
  root: nav landmark
  item: a breadcrumb link
  current: the current page (aria-current)
  separator: visual divider

token_contract:
  - breadcrumbs.fg
  - breadcrumbs.fg-current
  - breadcrumbs.separator

interaction_states: [default, hover, current]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/Breadcrumbs.tsx
    underlying_library: mantine
    exports: [Breadcrumbs, BreadcrumbsProps]
  storybook:
    path: apps/storybook/stories/Breadcrumbs.stories.tsx
  tokens:
    component: packages/tokens/src/components/breadcrumbs.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: []
---

> Generated from `specs/breadcrumbs/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: BREADCRUMBS

> **Implementation:** [`packages/ui/src/components/Breadcrumbs.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/Breadcrumbs.tsx). Wraps Mantine `Breadcrumbs`.

A hierarchical trail showing where the current page sits, with one-click jumps to ancestors.

| Token | Resolves through | Light |
|---|---|---|
| `breadcrumbs.fg` | `{text.secondary}` | `#65635e` |
| `breadcrumbs.fg-current` | `{text.primary}` | `#2a2926` |
| `breadcrumbs.separator` | `{text.tertiary}` | `#6e6b65` |

**Do:** Mark the last item as current (not a link); Keep labels short. Match the page titles; Truncate the middle with an ellipsis on small screens.
**Don't:** Link the current page to itself; Use it as the only way back; Rely on the separator glyph alone for structure.
