---
component: theme-icon
ds_version: clementine-ds@0.1.0 (2026-12-06 verified)
status: AI-Ready
last_verified: 2026-12-06
verified_commit: fb2a984b
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: [aria-hidden]

semantic_parts:
  root: the filled container
  icon: the glyph inside

token_contract:
  - theme-icon.bg
  - theme-icon.fg
  - theme-icon.radius

interaction_states: [default]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/ThemeIcon.tsx
    underlying_library: mantine
    exports: [ThemeIcon, ThemeIconProps]
  storybook:
    path: apps/storybook/stories/ThemeIcon.stories.tsx
  tokens:
    component: packages/tokens/src/components/theme-icon.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: []
---

> Generated from `specs/theme-icon/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: THEMEICON

> **Implementation:** [`packages/ui/src/components/ThemeIcon.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/ThemeIcon.tsx). Wraps Mantine `ThemeIcon`.

A filled container that gives an icon a consistent shape and background. For feature bullets, list leading icons, stat tiles.

| Token | Resolves through | Light |
|---|---|---|
| `theme-icon.bg` | `{action.primary}` | `#305eb7` |
| `theme-icon.fg` | `{text.on-action}` | `#ffffff` |
| `theme-icon.radius` | `{radius.md}` | `6px` |

**Do:** Treat as decorative. Put the meaning in adjacent text; Keep size in step with the text it accompanies.
**Don't:** Make it the only carrier of meaning; Use as an interactive control.
