---
component: sparkline
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: [img role with trend summary label]

semantic_parts:
  line: the trend stroke
  fill: optional area under the stroke

token_contract:
  - sparkline.stroke
  - sparkline.fill
  - sparkline.stroke-trend-up
  - sparkline.stroke-trend-down

interaction_states: [default]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/Sparkline.tsx
    underlying_library: mantine-charts (recharts)
    exports: [Sparkline, SparklineProps]
  storybook:
    path: apps/storybook/stories/Sparkline.stories.tsx
  tokens:
    component: packages/tokens/src/components/sparkline.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: [dashboard]
---

> Generated from `specs/sparkline/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: SPARKLINE

> **Implementation:** [`packages/ui/src/components/Sparkline.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/Sparkline.tsx). Axis-less inline trend from `@mantine/charts`, sized for table cells and [Stat](stat.md) cards.

## 1. Purpose & Intent

Shape-of-the-trend at a glance. No axes, no labels, no tooltip. If the reader needs values, it's a [Chart](chart.md).

**Sparkline must:**
- carry an `aria-label` summarizing the trend ("Revenue up 12% over 30 days"). The SVG alone is invisible to AT
- default to `sparkline.stroke`; use `stroke-trend-up`/`stroke-trend-down` ONLY when the up/down judgment is part of the message
- never exceed ~48px height. Taller means you want a Chart

## 2. Agent notes

1. Pair with a [Stat](stat.md) for the number + trend combination; don't add text inside the sparkline.
2. Trend colors imply judgment (green=good). For neutral metrics where down is fine (latency!), keep the neutral stroke.
