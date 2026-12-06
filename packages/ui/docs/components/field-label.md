---
component: field-label
ds_version: clementine-ds@0.1.0 (2026-11-18 verified)
status: AI-Ready
last_verified: 2026-11-18
verified_commit: 50c62062
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: ["htmlFor association", "visually-hidden (required) text"]

semantic_parts:
  root: the label element
  required: the required asterisk (with SR text)
  optional: the muted optional marker

token_contract:
  - field-label.fg
  - field-label.required
  - field-label.optional

interaction_states: [default, required, optional]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/FieldLabel.tsx
    underlying_library: custom (Mantine primitives + tokens)
    exports: [FieldLabel, FieldLabelProps]
  storybook:
    path: apps/storybook/stories/FieldLabel.stories.tsx
  tokens:
    component: packages/tokens/src/components/field-label.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: []
---

> Generated from `specs/field-label/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: FIELDLABEL

> **Implementation:** [`packages/ui/src/components/FieldLabel.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/FieldLabel.tsx).

A form field label with optional required or optional markers.

| Token | Resolves through | Light |
|---|---|---|
| `field-label.fg` | `{text.primary}` | `#2a2926` |
| `field-label.required` | `{text.error}` | `#a9352f` |
| `field-label.optional` | `{text.secondary}` | `#65635e` |

**Do:** Associate via htmlFor and the control id; Mark required with the asterisk AND screen-reader text.
**Don’t:** Use color (red asterisk) as the only required cue; Hide labels for sighted users.
