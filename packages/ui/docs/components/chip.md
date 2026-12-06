---
component: chip
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: [role, aria-checked]

semantic_parts:
  root: the toggle
  label: chip text
  group: ChipGroup wrapper (single/multi)

token_contract:
  - chip.bg
  - chip.bg-checked
  - chip.fg
  - chip.fg-checked
  - chip.border
  - chip.border-checked
  - chip.radius

interaction_states: [unchecked, checked, hover, focus, disabled]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/Chip.tsx
    underlying_library: mantine
    exports: [Chip, ChipGroup, ChipProps]
  storybook:
    path: apps/storybook/stories/Chip.stories.tsx
  tokens:
    component: packages/tokens/src/components/chip.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: []
---

> Generated from `specs/chip/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: CHIP

> **Implementation:** [`packages/ui/src/components/Chip.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/Chip.tsx). Wraps Mantine `Chip`.

A compact, toggleable selection. Filter chips and multi-choice pickers. Distinct from Badge (read-only status).

| Token | Resolves through | Light |
|---|---|---|
| `chip.bg` | `{surface.subtle}` | `#efeeec` |
| `chip.bg-checked` | `{action.primary}` | `#305eb7` |
| `chip.fg` | `{text.primary}` | `#2a2926` |
| `chip.fg-checked` | `{text.on-action}` | `#ffffff` |
| `chip.border` | `{border.default}` | `#d5d3d0` |
| `chip.border-checked` | `{action.primary}` | `#305eb7` |
| `chip.radius` | `{radius.xl}` | `99px` |

**Do:** Use ChipGroup for single/multi selection; Keep labels to 1-2 words; Show selected state with fill AND the checked affordance.
**Don't:** Use chips for status (that is Badge); Rely on color alone for selected; Overflow a row with 20 chips. Group or filter.

**Figma mapping (component set `84:69`, Checked × Removable × Size):** Checked and Size map to `checked` and `size`. Removable has no code equivalent; Mantine Chip is a toggle with no remove button. Decide whether Removable belongs in Figma or a removable chip belongs in code.
