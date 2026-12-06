---
component: attachment-pill
ds_version: clementine-ds@0.1.0 (2026-12-06 verified)
status: AI-Ready
last_verified: 2026-12-06
verified_commit: fb2a984b
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: AI Surface
tray: 4
required_aria: [aria-label]
model_baseline: claude-opus-4-8

semantic_parts:
  root: the pill
  name: file name
  meta: file size
  remove: remove button

token_contract:
  - attachment-pill.bg
  - attachment-pill.border
  - attachment-pill.fg
  - attachment-pill.meta
  - attachment-pill.radius

interaction_states: [default]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/ai/AttachmentPill.tsx
    underlying_library: mantine
    exports: [AttachmentPill, AttachmentPillProps]
  storybook:
    path: apps/storybook/stories/ai/AttachmentPill.stories.tsx
  tokens:
    component: packages/tokens/src/components/attachment-pill.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [chat]
pages_used_in: [assistant]
---

> Generated from `specs/attachment-pill/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: ATTACHMENTPILL

> **Implementation:** [`packages/ui/src/components/ai/AttachmentPill.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/ai/AttachmentPill.tsx).

A file attached to a prompt, shown as a removable pill in the Composer.

| Token | Resolves through | Light |
|---|---|---|
| `attachment-pill.bg` | `{surface.subtle}` | `#efeeec` |
| `attachment-pill.border` | `{border.default}` | `#d5d3d0` |
| `attachment-pill.fg` | `{text.primary}` | `#2a2926` |
| `attachment-pill.meta` | `{text.secondary}` | `#65635e` |
| `attachment-pill.radius` | `{radius.md}` | `6px` |

**Do:** Truncate long names with an ellipsis; show size; Make remove keyboard-reachable + labelled; Show type/size errors before send.
**Don't:** Hide that a file is attached; Make remove unreachable by keyboard.
