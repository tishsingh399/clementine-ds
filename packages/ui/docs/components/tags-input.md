---
component: tags-input
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: [role, aria-expanded]

semantic_parts:
  root: the input
  pill: an entered tag
  label: field label

token_contract:
  - tags-input.bg
  - tags-input.border
  - tags-input.border-focus
  - tags-input.fg
  - tags-input.placeholder
  - tags-input.pill-bg
  - tags-input.pill-fg
  - tags-input.radius

interaction_states: [default, focus, disabled, error]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/TagsInput.tsx
    underlying_library: mantine
    exports: [TagsInput, TagsInputProps]
  storybook:
    path: apps/storybook/stories/TagsInput.stories.tsx
  tokens:
    component: packages/tokens/src/components/tags-input.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [forms]
pages_used_in: []
---

> Generated from `specs/tags-input/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: TAGSINPUT

> **Implementation:** [`packages/ui/src/components/TagsInput.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/TagsInput.tsx). Wraps Mantine `TagsInput`.

Free-text entry of multiple values as pills (labels, keywords). Optionally with suggestions.

| Token | Resolves through | Light |
|---|---|---|
| `tags-input.bg` | `{surface.elevated}` | `#ffffff` |
| `tags-input.border` | `{border.strong}` | `#83807a` |
| `tags-input.border-focus` | `{focus.ring}` | `#e86800` |
| `tags-input.fg` | `{text.primary}` | `#2a2926` |
| `tags-input.placeholder` | `{text.tertiary}` | `#6e6b65` |
| `tags-input.pill-bg` | `{surface.subtle}` | `#efeeec` |
| `tags-input.pill-fg` | `{text.primary}` | `#2a2926` |
| `tags-input.radius` | `{radius.md}` | `6px` |

**Do:** Confirm a tag on Enter/comma; make pills removable; De-duplicate; optionally validate each tag; Offer suggestions when a known set exists.
**Don't:** Allow invalid/duplicate tags silently; Lose typed text on blur without adding.
