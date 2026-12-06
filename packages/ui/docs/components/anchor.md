---
component: anchor
ds_version: clementine-ds@0.1.0 (2026-11-18 verified)
status: AI-Ready
last_verified: 2026-11-18
verified_commit: 50c62062
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]
verified_gaps: 2

category: Component
required_aria: [role]

semantic_parts:
  root: the native <a> element
  label: link text

token_contract:
  - anchor.fg
  - anchor.fg-hover

interaction_states: [default, hover, focus, visited]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/Anchor.tsx
    underlying_library: mantine
    exports: [Anchor, AnchorProps]
  storybook:
    path: apps/storybook/stories/Anchor.stories.tsx
  tokens:
    component: packages/tokens/src/components/anchor.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: []
---

> Generated from `specs/anchor/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: ANCHOR

> **Implementation:** [`packages/ui/src/components/Anchor.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/Anchor.tsx). Wraps Mantine `Anchor`.

A text link for navigation. Distinct from Button (which performs an action).

| Token | Resolves through | Light |
|---|---|---|
| `anchor.fg` | `{text.link}` | `#3960ab` |
| `anchor.fg-hover` | `{text.link}` | `#3960ab` |

**Do:** Underline on hover/focus. Never color alone (WCAG 1.4.1); Use descriptive link text ("access policy", not "click here"); Add rel="noopener" on target="_blank".
**Don't:** Style a Button as a link or vice versa; Use "here"/"link" as the text; Convey state with color only.
