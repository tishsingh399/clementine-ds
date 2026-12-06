---
component: table
ds_version: clementine-ds@0.1.0 (2026-11-16 verified)
status: AI-Ready
last_verified: 2026-11-16
verified_commit: cb299743
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Component
required_aria: [role, scope]

semantic_parts:
  root: the table
  header: column headers (th, scope=col)
  row: a data row
  cell: a data cell

nesting:
  Table:      [TableThead, TableTbody]
  TableThead: [TableTr]
  TableTbody: [TableTr]
  TableTr:    [TableTh, TableTd]

token_contract:
  - table.header-bg
  - table.header-fg
  - table.row-bg
  - table.row-bg-striped
  - table.row-bg-hover
  - table.border
  - table.fg

interaction_states: [default, hover, striped]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/Table.tsx
    underlying_library: mantine
    exports: [Table, TableProps]
  storybook:
    path: apps/storybook/stories/Table.stories.tsx
  tokens:
    component: packages/tokens/src/components/table.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [data-display]
pages_used_in: []
---

> Generated from `specs/table/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: TABLE

> **Implementation:** [`packages/ui/src/components/Table.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/Table.tsx). Wraps Mantine `Table`.

Display structured records in rows and columns; the workhorse of an enterprise console.

| Token | Resolves through | Light |
|---|---|---|
| `table.header-bg` | `{surface.subtle}` | `#efeeec` |
| `table.header-fg` | `{text.secondary}` | `#65635e` |
| `table.row-bg` | `{surface.elevated}` | `#ffffff` |
| `table.row-bg-striped` | `{surface.default}` | `#f6f6f4` |
| `table.row-bg-hover` | `{surface.subtle}` | `#efeeec` |
| `table.border` | `{border.default}` | `#d5d3d0` |
| `table.fg` | `{text.primary}` | `#2a2926` |

**Do:** Use th with scope for headers; caption the table; Right-align numerals; keep row height stable; Pair with Pagination + a results count.
**Don't:** Use tables for page layout; Pack 12 columns into a phone width; Lose the header on scroll for long tables.
