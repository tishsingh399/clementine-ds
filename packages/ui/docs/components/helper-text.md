---
component: helper-text
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: ["id for aria-describedby"]

semantic_parts:
  root: the hint paragraph

token_contract:
  - helper-text.fg

interaction_states: [default]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/HelperText.tsx
    underlying_library: custom (Mantine primitives + tokens)
    exports: [HelperText, HelperTextProps]
  storybook:
    path: apps/storybook/stories/HelperText.stories.tsx
  tokens:
    component: packages/tokens/src/components/helper-text.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: []
---

> Generated from `specs/helper-text/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: HELPERTEXT

> **Implementation:** [`packages/ui/src/components/HelperText.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/HelperText.tsx).

Supporting hint text shown beneath a form control.

| Token | Resolves through | Light |
|---|---|---|
| `helper-text.fg` | `{text.secondary}` | `#65635e` |

**Do:** Keep it short and persistent; Wire id to the control’s aria-describedby.
**Don’t:** Use for validation errors; Repeat the label verbatim.
