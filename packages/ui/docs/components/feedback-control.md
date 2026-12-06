---
component: feedback-control
ds_version: clementine-ds@0.1.0 (2026-12-06 verified)
status: AI-Ready
last_verified: 2026-12-06
verified_commit: fb2a984b
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Feedback
tray: 8
required_aria: [aria-pressed, aria-label]

semantic_parts:
  root:     Group of two toggles
  positive: Thumbs up
  negative: Thumbs down

token_contract:
  - feedback-control.idle
  - feedback-control.positive
  - feedback-control.negative

interaction_states: [idle, positive, negative]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/feedback/FeedbackControl.tsx
    underlying_library: mantine
    exports: [FeedbackControl, FeedbackControlProps, FeedbackValue]
  storybook:
    path: apps/storybook/stories/feedback/FeedbackControl.stories.tsx
  tokens:
    component: packages/tokens/src/components/feedback-control.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [chat]
pages_used_in: [assistant]
---

> Generated from `specs/feedback-control/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: FEEDBACK CONTROL

> **Implementation:** [`packages/ui/src/components/feedback/FeedbackControl.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/feedback/FeedbackControl.tsx). The loop: [feedback/README.md](https://github.com/tishsingh399/clementine-ds/blob/main/feedback/README.md).

Thumbs up/down on an AI response. The first link in the evaluation loop. Toggleable, exposes `aria-pressed`, each button labelled for AT.

| State | Token | Light |
|---|---|---|
| idle | `feedback-control.idle` → `{text.tertiary}` | `#6e6b65` |
| positive | `feedback-control.positive` → `{feedback.success}` | `#198044` |
| negative | `feedback-control.negative` → `{feedback.error}` | `#c1332f` |

**Do** capture model + prompt version with the rating (see registry). **Don't** block the UI on feedback, and keep it reversible.
