---
component: icon-button
ds_version: clementine-ds@0.1.0 (2026-12-06 verified)
status: AI-Ready
last_verified: 2026-12-06
verified_commit: fb2a984b
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: [aria-label]

semantic_parts:
  root: the button
  icon: the glyph

token_contract:
  - icon-button.fg
  - icon-button.bg-hover
  - icon-button.border-focus

interaction_states: [default, hover, focus, disabled]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  web:
    path: packages/elements/src/icon-button.ts
    tag: cl-icon-button
    underlying_library: lit
  react:
    path: packages/ui/src/components/IconButton.tsx
    underlying_library: mantine
    exports: [IconButton, IconButtonProps]
  storybook:
    path: apps/storybook/stories/IconButton.stories.tsx
  tokens:
    component: packages/tokens/src/components/icon-button.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: []
---

> Generated from `specs/icon-button/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: ICONBUTTON

> **Implementation:** [`packages/ui/src/components/IconButton.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/IconButton.tsx).

An icon-only action for toolbars and row actions; always needs an aria-label and ideally a Tooltip.

| Token | Resolves through | Light |
|---|---|---|
| `icon-button.fg` | `{text.primary}` | `#2a2926` |
| `icon-button.bg-hover` | `{surface.subtle}` | `#efeeec` |
| `icon-button.border-focus` | `{focus.ring}` | `#e86800` |

**Do:** Always set aria-label; Pair with a Tooltip; Keep a 44x44 hit area.
**Don't:** Ship without an accessible name; Use an ambiguous icon alone.
