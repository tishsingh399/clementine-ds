---
component: slider
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: [role, aria-valuenow, aria-valuemin, aria-valuemax]

semantic_parts:
  track: the rail
  filled: the filled portion
  thumb: the draggable handle
  mark: a tick
  label: value bubble

token_contract:
  - slider.track
  - slider.track-filled
  - slider.thumb
  - slider.thumb-border
  - slider.mark
  - slider.label

interaction_states: [default, focus, dragging, disabled]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/Slider.tsx
    underlying_library: mantine
    exports: [Slider, SliderProps]
  storybook:
    path: apps/storybook/stories/Slider.stories.tsx
  tokens:
    component: packages/tokens/src/components/slider.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [forms]
pages_used_in: []
---

> Generated from `specs/slider/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: SLIDER

> **Implementation:** [`packages/ui/src/components/Slider.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/Slider.tsx). Wraps Mantine `Slider`.

Select a value from a continuous range by dragging (thresholds, volume, sensitivity).

| Token | Resolves through | Light |
|---|---|---|
| `slider.track` | `{surface.subtle}` | `#efeeec` |
| `slider.track-filled` | `{action.primary}` | `#305eb7` |
| `slider.thumb` | `{surface.elevated}` | `#ffffff` |
| `slider.thumb-border` | `{action.primary}` | `#305eb7` |
| `slider.mark` | `{border.default}` | `#d5d3d0` |
| `slider.label` | `{text.on-action}` | `#ffffff` |

**Do:** Show the current value (bubble or adjacent text); Support keyboard (arrows, Home/End); Add marks for meaningful stops.
**Don't:** Use when the exact value matters; Rely on position alone with no value readout.
