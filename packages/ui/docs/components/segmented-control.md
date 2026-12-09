---
component: segmented-control
ds_version: clementine-ds@0.1.0 (2026-12-06 verified)
status: AI-Ready
last_verified: 2026-12-06
verified_commit: fb2a984b
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]
verified_gaps: 2

category: Component
required_aria: [role, aria-checked]

semantic_parts:
  root: the track
  item: a segment
  indicator: the sliding active fill

token_contract:
  - segmented-control.bg
  - segmented-control.bg-active
  - segmented-control.fg
  - segmented-control.fg-active
  - segmented-control.radius

interaction_states: [default, active, disabled]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  web:
    path: packages/elements/src/segmented-control.ts
    tag: cl-segmented-control
    underlying_library: lit
  react:
    path: packages/ui/src/components/SegmentedControl.tsx
    underlying_library: mantine
    exports: [SegmentedControl, SegmentedControlProps]
  storybook:
    path: apps/storybook/stories/SegmentedControl.stories.tsx
  tokens:
    component: packages/tokens/src/components/segmented-control.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: []
---

> Generated from `specs/segmented-control/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: SEGMENTEDCONTROL

> **Implementation:** [`packages/ui/src/components/SegmentedControl.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/SegmentedControl.tsx). Wraps Mantine `SegmentedControl`.

Pick one of a small set of mutually-exclusive options. A compact, styled radio group.

| Token | Resolves through | Light |
|---|---|---|
| `segmented-control.bg` | `{surface.subtle}` | `#efeeec` |
| `segmented-control.bg-active` | `{surface.elevated}` | `#ffffff` |
| `segmented-control.fg` | `{text.secondary}` | `#65635e` |
| `segmented-control.fg-active` | `{text.primary}` | `#2a2926` |
| `segmented-control.radius` | `{radius.md}` | `6px` |

**Do:** Keep to 2-5 short options; Default to the most common choice; Use full-width inside narrow containers.
**Don't:** Overflow with long labels; Use for more than ~5 options; Hide the active segment behind color alone.

**Figma mapping:** Code Connect still points at the specimen `16:1041`. The variant set `88:23` (State × Size) is a single segment, not the whole control, so it cannot stand in for `SegmentedControl`. Build a control-level set in Figma, then repoint.
