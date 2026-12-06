---
component: file-input
ds_version: clementine-ds@0.1.0 (2026-12-06 verified)
status: AI-Ready
last_verified: 2026-12-06
verified_commit: fb2a984b
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: [aria-label]

semantic_parts:
  root: the trigger
  value: selected file name(s)
  label: field label

token_contract:
  - file-input.bg
  - file-input.border
  - file-input.border-focus
  - file-input.fg
  - file-input.placeholder
  - file-input.radius

interaction_states: [empty, selected, disabled, error]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/FileInput.tsx
    underlying_library: mantine
    exports: [FileInput, FileInputProps]
  storybook:
    path: apps/storybook/stories/FileInput.stories.tsx
  tokens:
    component: packages/tokens/src/components/file-input.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [forms]
pages_used_in: []
---

> Generated from `specs/file-input/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: FILEINPUT

> **Implementation:** [`packages/ui/src/components/FileInput.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/FileInput.tsx). Wraps Mantine `FileInput`.

A control to pick one or more files, showing the chosen file name(s).

| Token | Resolves through | Light |
|---|---|---|
| `file-input.bg` | `{surface.elevated}` | `#ffffff` |
| `file-input.border` | `{border.strong}` | `#83807a` |
| `file-input.border-focus` | `{focus.ring}` | `#e86800` |
| `file-input.fg` | `{text.primary}` | `#2a2926` |
| `file-input.placeholder` | `{text.tertiary}` | `#6e6b65` |
| `file-input.radius` | `{radius.md}` | `6px` |

**Do:** Show the selected file name; allow clearing; State accepted types + size limits; Validate type/size and surface errors.
**Don't:** Hide what was selected; Accept everything silently then fail on submit.
