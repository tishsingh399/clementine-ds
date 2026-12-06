---
component: audit-log-viewer
ds_version: clementine-ds@0.1.0 (2026-11-16 verified)
status: AI-Ready
last_verified: 2026-11-16
verified_commit: cb299743
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Enterprise
required_aria: [role, scope]

semantic_parts:
  header: columns
  row: an audit entry
  actor: principal
  target: object

token_contract:
  - audit-log-viewer.header-bg
  - audit-log-viewer.row-striped
  - audit-log-viewer.fg
  - audit-log-viewer.meta
  - audit-log-viewer.border

interaction_states: [default]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/AuditLogViewer.tsx
    underlying_library: custom
    exports: [AuditLogViewer, AuditLogViewerProps, AuditEntry]
  storybook:
    path: apps/storybook/stories/AuditLogViewer.stories.tsx
  tokens:
    component: packages/tokens/src/components/audit-log-viewer.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [data-table, faceted-search]
pages_used_in: [console, settings]
---

> Generated from `specs/audit-log-viewer/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: AUDITLOGVIEWER

> **Implementation:** [`packages/ui/src/components/AuditLogViewer.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/AuditLogViewer.tsx).

A chronological, attributable record of actions. Who did what to what, when.

| Token | Resolves through | Light |
|---|---|---|
| `audit-log-viewer.header-bg` | `{surface.subtle}` | `#efeeec` |
| `audit-log-viewer.row-striped` | `{surface.default}` | `#f6f6f4` |
| `audit-log-viewer.fg` | `{text.primary}` | `#2a2926` |
| `audit-log-viewer.meta` | `{text.tertiary}` | `#6e6b65` |
| `audit-log-viewer.border` | `{border.default}` | `#d5d3d0` |

**Do:** Attribute every entry to a principal; Make it sortable/filterable + exportable; Keep timestamps precise.
**Don't:** Allow unattributable entries; Mutate/hide log rows.
