---
component: autocomplete
ds_version: clementine-ds@0.1.0 (2026-11-16 verified)
status: AI-Ready
last_verified: 2026-11-16
verified_commit: cb299743
verified_by: [contract, honesty, token-parity, runtime-tokens, painted-dom]
verified_gaps: 2

category: Component
required_aria: [role, aria-expanded, aria-controls, aria-activedescendant, aria-autocomplete]

semantic_parts:
  input:   The text field (role=combobox)
  popover: The suggestion list (role=listbox)
  option:  A suggestion (role=option)
  label:   Field label
  error:   Validation message

token_contract:
  - autocomplete.bg
  - autocomplete.border
  - autocomplete.border-focus
  - autocomplete.fg
  - autocomplete.placeholder
  - autocomplete.popover-bg
  - autocomplete.option-bg-hover
  - autocomplete.radius

interaction_states: [default, focus, typing, open, disabled, error]

checks:
  aria_correct: true
  structure_correct: true
  states_complete: true
  tokens_valid: true
  no_invented_styles: true

sources:
  react:
    path: packages/ui/src/components/Autocomplete.tsx
    underlying_library: mantine
    exports: [Autocomplete, AutocompleteProps]
  storybook:
    path: apps/storybook/stories/Autocomplete.stories.tsx
  tokens:
    primitives: packages/tokens/src/primitives.json
    semantic_light: packages/tokens/src/semantic-light.json
    semantic_dark: packages/tokens/src/semantic-dark.json
    component: packages/tokens/src/components/autocomplete.json

patterns_used_in: [forms, search, assignee-picker]
pages_used_in: [settings, list-view]
---

> Generated from `specs/autocomplete/index.md` for `@clementine-ds/ui@0.1.0`. Do not edit here: edit the spec, then run `pnpm docs:package`.

# AGENTIC DOCUMENTATION: AUTOCOMPLETE

> **Implementation:** [`packages/ui/src/components/Autocomplete.tsx`](https://github.com/tishsingh399/clementine-ds/blob/main/src/components/Autocomplete.tsx). Wraps Mantine `Autocomplete` (combobox pattern, free text allowed).

## 1. Purpose & Intent

A text input that suggests matching options as you type but still allows free text. Use **Select** when the value must be one of the options; use **Autocomplete** when free text is valid.

**Autocomplete must:** expose `role="combobox"` with `aria-expanded` on the input · point `aria-controls` at the listbox · track the highlighted option with `aria-activedescendant` · be fully keyboard operable (↑/↓, Enter, Esc).

## 2. Token bindings

| Part | State | Token | Resolves (light) |
|---|---|---|---|
| input fill | default | `autocomplete.bg` → `{surface.elevated}` | `#ffffff` |
| input border | default | `autocomplete.border` → `{border.default}` | `#d5d3d0` |
| input border | focus | `autocomplete.border-focus` → `{focus.ring}` | `#e86800` |
| value text | default | `autocomplete.fg` → `{text.primary}` | `#2a2926` |
| placeholder | default | `autocomplete.placeholder` → `{text.tertiary}` | `#6e6b65` |
| listbox fill | open | `autocomplete.popover-bg` → `{surface.elevated}` | `#ffffff` |
| option | hover/active | `autocomplete.option-bg-hover` → `{surface.subtle}` | `#efeeec` |
| corners | None | `autocomplete.radius` → `{radius.md}` | `6px` |

## 3. States
`default` · `focus` (ring) · `typing` (filtering) · `open` (listbox shown) · `disabled` · `error` (message + red border).

## 4. Do / Don't
**Do** debounce large data sets; show an empty state when nothing matches. **Don't** use for must-be-valid values (use Select), and don't hide the typed value's meaning behind color alone.
