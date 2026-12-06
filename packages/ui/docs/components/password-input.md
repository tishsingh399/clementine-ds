---
component: password-input
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: [aria-label]

semantic_parts:
  root: the input
  toggle: show/hide visibility button
  label: field label

token_contract:
  - password-input.bg
  - password-input.border
  - password-input.border-focus
  - password-input.fg
  - password-input.placeholder
  - password-input.radius

interaction_states: [default, focus, disabled, error]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/PasswordInput.tsx
    underlying_library: mantine
    exports: [PasswordInput, PasswordInputProps]
  storybook:
    path: apps/storybook/stories/PasswordInput.stories.tsx
  tokens:
    component: packages/tokens/src/components/password-input.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [forms]
pages_used_in: []
---

> Generated from `specs/password-input/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: PASSWORDINPUT

> **Implementation:** [`packages/ui/src/components/PasswordInput.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/PasswordInput.tsx). Wraps Mantine `PasswordInput`.

A masked text input with a visibility toggle, for passwords and secrets.

| Token | Resolves through | Light |
|---|---|---|
| `password-input.bg` | `{surface.elevated}` | `#ffffff` |
| `password-input.border` | `{border.strong}` | `#83807a` |
| `password-input.border-focus` | `{focus.ring}` | `#e86800` |
| `password-input.fg` | `{text.primary}` | `#2a2926` |
| `password-input.placeholder` | `{text.tertiary}` | `#6e6b65` |
| `password-input.radius` | `{radius.md}` | `6px` |

**Do:** Offer a show/hide toggle; Pair with clear strength/criteria text; Never log or echo the value.
**Don't:** Disable paste; Show the secret by default.
