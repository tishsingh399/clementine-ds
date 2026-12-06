---
component: fieldset
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: [role]

semantic_parts:
  root: the fieldset
  legend: the group title
  body: grouped controls

token_contract:
  - fieldset.bg
  - fieldset.border
  - fieldset.legend
  - fieldset.radius

interaction_states: [default, disabled]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/Fieldset.tsx
    underlying_library: mantine
    exports: [Fieldset, FieldsetProps]
  storybook:
    path: apps/storybook/stories/Fieldset.stories.tsx
  tokens:
    component: packages/tokens/src/components/fieldset.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [forms]
pages_used_in: []
---

> Generated from `specs/fieldset/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: FIELDSET

> **Implementation:** [`packages/ui/src/components/Fieldset.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/Fieldset.tsx). Wraps Mantine `Fieldset`.

Visually and semantically group related form controls under a legend.

| Token | Resolves through | Light |
|---|---|---|
| `fieldset.bg` | `{surface.default}` | `#f6f6f4` |
| `fieldset.border` | `{border.default}` | `#d5d3d0` |
| `fieldset.legend` | `{text.primary}` | `#2a2926` |
| `fieldset.radius` | `{radius.md}` | `6px` |

**Do:** Give every fieldset a meaningful legend; Use to chunk long forms into scannable groups.
**Don't:** Nest fieldsets deeply; Use as a generic container (that is Card).
