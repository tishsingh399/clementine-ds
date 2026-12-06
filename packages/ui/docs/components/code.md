---
component: code
ds_version: clementine-ds@0.1.0 (2026-12-06 verified)
status: AI-Ready
last_verified: 2026-12-06
verified_commit: fb2a984b
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: []

semantic_parts:
  root: inline or block monospace

token_contract:
  - code.bg
  - code.fg
  - code.radius

interaction_states: [inline, block]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/Code.tsx
    underlying_library: mantine
    exports: [Code, CodeProps]
  storybook:
    path: apps/storybook/stories/Code.stories.tsx
  tokens:
    component: packages/tokens/src/components/code.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: []
pages_used_in: []
---

> Generated from `specs/code/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: CODE

> **Implementation:** [`packages/ui/src/components/Code.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/Code.tsx). Wraps Mantine `Code`.

Monospace formatting for code, commands, and literal values. Inline or as a block.

| Token | Resolves through | Light |
|---|---|---|
| `code.bg` | `{surface.subtle}` | `#efeeec` |
| `code.fg` | `{text.primary}` | `#2a2926` |
| `code.radius` | `{radius.sm}` | `4px` |

**Do:** Use inline for short literals, block for multi-line; Keep blocks short; lift big output into an ArtifactFrame.
**Don't:** Use for emphasis; Put paragraphs of prose in Code.
