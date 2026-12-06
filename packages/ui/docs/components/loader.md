---
component: loader
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-11-05
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: [role, aria-label]

semantic_parts:
  root: the animated indicator

token_contract:
  - loader.color

interaction_states: [spinning]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/Loader.tsx
    underlying_library: mantine
    exports: [Loader, LoaderProps]
  storybook:
    path: apps/storybook/stories/Loader.stories.tsx
  tokens:
    component: packages/tokens/src/components/loader.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: []
---

> Generated from `specs/loader/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: LOADER

> **Implementation:** [`packages/ui/src/components/Loader.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/Loader.tsx). Wraps Mantine `Loader`.

An indeterminate spinner for work of unknown duration. For known progress, use Progress; for content placeholders, use Skeleton.

| Token | Resolves through | Light |
|---|---|---|
| `loader.color` | `{action.primary}` | `#305eb7` |

**Do:** Pair with aria-busy on the region and a text label; Respect prefers-reduced-motion; Keep it brief; escalate to Skeleton/Progress for longer waits.
**Don't:** Use as the only signal for a long operation; Animate when reduced motion is requested.
