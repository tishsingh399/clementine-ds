---
component: maintenance-banner
ds_version: clementine-ds@0.1.0 (2026-11-05 verified)
status: AI-Ready
last_verified: 2026-12-01
verified_commit: 6685592e
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]

category: Enterprise
required_aria: [role]

semantic_parts:
  root: the banner
  icon: severity icon
  message: the message

token_contract:
  - maintenance-banner.info-bg
  - maintenance-banner.degraded-bg
  - maintenance-banner.down-bg
  - maintenance-banner.fg

interaction_states: [info, degraded, down]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/MaintenanceBanner.tsx
    underlying_library: custom
    exports: [MaintenanceBanner, MaintenanceBannerProps, MaintenanceSeverity]
  storybook:
    path: apps/storybook/stories/MaintenanceBanner.stories.tsx
  tokens:
    component: packages/tokens/src/components/maintenance-banner.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json

patterns_used_in: [data-table, faceted-search]
pages_used_in: [console, settings]
---

> Generated from `specs/maintenance-banner/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: MAINTENANCEBANNER

> **Implementation:** [`packages/ui/src/components/MaintenanceBanner.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/MaintenanceBanner.tsx).

A full-width system banner for maintenance / degraded / down states. Severity by color + icon + text.

| Token | Resolves through | Light |
|---|---|---|
| `maintenance-banner.info-bg` | `{surface.subtle}` | `#efeeec` |
| `maintenance-banner.degraded-bg` | `{feedback.warning-subtle}` | `#ffebcf` |
| `maintenance-banner.down-bg` | `{feedback.error-subtle}` | `#fee8e5` |
| `maintenance-banner.fg` | `{text.primary}` | `#2a2926` |

**Do:** Carry severity with icon + text, not color alone; State impact + ETA if known; Keep it dismissible only when safe.
**Don't:** Use color alone for severity; Leave a stale banner up after recovery.
