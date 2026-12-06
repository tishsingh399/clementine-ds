---
component: multi-select
ds_version: clementine-ds@0.1.0 (2026-12-06 verified)
status: AI-Ready
last_verified: 2026-12-06
verified_commit: fb2a984b
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]
verified_gaps: 2

category: Component
required_aria: [role, aria-expanded, aria-multiselectable]

semantic_parts:
  root: the input
  pill: a selected value chip
  popover: the option list
  option: a selectable option

token_contract:
  - multi-select.bg
  - multi-select.border
  - multi-select.border-focus
  - multi-select.fg
  - multi-select.placeholder
  - multi-select.pill-bg
  - multi-select.pill-fg
  - multi-select.option-bg-hover
  - multi-select.radius

interaction_states: [default, focus, open, disabled, error]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/MultiSelect.tsx
    underlying_library: mantine
    exports: [MultiSelect, MultiSelectProps]
  storybook:
    path: apps/storybook/stories/MultiSelect.stories.tsx
  tokens:
    component: packages/tokens/src/components/multi-select.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [forms]
pages_used_in: []
---

> Generated from `specs/multi-select/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: MULTISELECT

> **Implementation:** [`packages/ui/src/components/MultiSelect.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/MultiSelect.tsx). Wraps Mantine `MultiSelect`.

Pick several values from a list; selections show as removable pills.

| Token | Resolves through | Light |
|---|---|---|
| `multi-select.bg` | `{surface.elevated}` | `#ffffff` |
| `multi-select.border` | `{border.strong}` | `#83807a` |
| `multi-select.border-focus` | `{focus.ring}` | `#e86800` |
| `multi-select.fg` | `{text.primary}` | `#2a2926` |
| `multi-select.placeholder` | `{text.tertiary}` | `#6e6b65` |
| `multi-select.pill-bg` | `{surface.subtle}` | `#efeeec` |
| `multi-select.pill-fg` | `{text.primary}` | `#2a2926` |
| `multi-select.option-bg-hover` | `{surface.subtle}` | `#efeeec` |
| `multi-select.radius` | `{radius.md}` | `6px` |

**Do:** Make pills removable; support search for long lists; Show a clear empty/no-results state; Cap or scroll very long lists.
**Don't:** Use for single selection; Hide selected count behind color.
