---
component: rating
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: [role, aria-label]

semantic_parts:
  root: the symbol group
  symbol: one star/unit

token_contract:
  - rating.symbol-empty
  - rating.symbol-filled

interaction_states: [empty, hover, selected, readonly]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/Rating.tsx
    underlying_library: mantine
    exports: [Rating, RatingProps]
  storybook:
    path: apps/storybook/stories/Rating.stories.tsx
  tokens:
    component: packages/tokens/src/components/rating.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [forms]
pages_used_in: []
---

> Generated from `specs/rating/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: RATING

> **Implementation:** [`packages/ui/src/components/Rating.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/Rating.tsx). Wraps Mantine `Rating`.

Capture or display a star rating (feedback score, quality).

| Token | Resolves through | Light |
|---|---|---|
| `rating.symbol-empty` | `{border.strong}` | `#83807a` |
| `rating.symbol-filled` | `{feedback.warning}` | `#855905` |

**Do:** Label what is being rated; support fractions for display; Allow keyboard selection; Use readOnly for display-only.
**Don't:** Use color alone to mean "good/bad"; Make a display-only rating look interactive.
