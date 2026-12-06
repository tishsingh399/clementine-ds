---
component: comment-thread
ds_version: clementine-ds@0.1.0 (2026-11-16 verified)
status: AI-Ready
last_verified: 2026-12-01
verified_commit: cb299743
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Enterprise
required_aria: []

semantic_parts:
  comment: one comment
  composer: add-comment input

token_contract:
  - comment-thread.author
  - comment-thread.body
  - comment-thread.meta

interaction_states: [default]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/CommentThread.tsx
    underlying_library: custom
    exports: [CommentThread, CommentThreadProps, Comment]
  storybook:
    path: apps/storybook/stories/CommentThread.stories.tsx
  tokens:
    component: packages/tokens/src/components/comment-thread.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [data-table, faceted-search]
pages_used_in: [console, settings]
---

> Generated from `specs/comment-thread/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: COMMENTTHREAD

> **Implementation:** [`packages/ui/src/components/CommentThread.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/CommentThread.tsx).

A list of comments plus a composer for adding more.

| Token | Resolves through | Light |
|---|---|---|
| `comment-thread.author` | `{text.primary}` | `#2a2926` |
| `comment-thread.body` | `{text.primary}` | `#2a2926` |
| `comment-thread.meta` | `{text.tertiary}` | `#6e6b65` |

**Do:** Attribute + timestamp each comment; Support @mentions; Disable submit on empty.
**Don't:** Lose draft text; Allow empty comments.
