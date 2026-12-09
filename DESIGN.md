---
version: alpha
name: Clementine DS
description: An agentic design system. Three-tier tokens (primitive, semantic, component) with a machine-readable spec per component, so AI agents can read the contract and build without inventing tokens.
colors:
  action-primary: "#305eb7"
  action-primary-hover: "#224fa7"
  action-destructive: "#c1332f"
  accent-brand: "#fd7920"
  accent-brand-subtle: "#ffe9de"
  surface-default: "#f6f6f4"
  surface-elevated: "#ffffff"
  surface-subtle: "#efeeec"
  surface-inverse: "#2a2926"
  text-primary: "#2a2926"
  text-secondary: "#65635e"
  text-tertiary: "#6e6b65"
  text-on-action: "#ffffff"
  text-link: "#3960ab"
  border-default: "#d5d3d0"
  border-strong: "#83807a"
  border-input: "#83807a"
  border-focus: "#305eb7"
  focus-ring: "#e86800"
  feedback-error: "#c1332f"
  feedback-success: "#198044"
  feedback-warning: "#855905"
  feedback-info: "#305eb7"
  risk-critical: "#a9352f"
  risk-high: "#9e4502"
  risk-medium: "#855905"
  risk-low: "#267542"
typography:
  sans:
    fontFamily: Inter
  mono:
    fontFamily: JetBrains Mono
  display:
    fontFamily: Inter
    fontSize: 40px
    lineHeight: 48px
    fontWeight: 600
    letterSpacing: -0.8px
  h1:
    fontFamily: Inter
    fontSize: 32px
    lineHeight: 40px
    fontWeight: 600
    letterSpacing: -0.5px
  h2:
    fontFamily: Inter
    fontSize: 24px
    lineHeight: 32px
    fontWeight: 600
    letterSpacing: -0.3px
  h3:
    fontFamily: Inter
    fontSize: 20px
    lineHeight: 28px
    fontWeight: 600
    letterSpacing: -0.2px
  h4:
    fontFamily: Inter
    fontSize: 18px
    lineHeight: 26px
    fontWeight: 600
    letterSpacing: 0px
  body-large:
    fontFamily: Inter
    fontSize: 18px
    lineHeight: 28px
    fontWeight: 400
  body-default:
    fontFamily: Inter
    fontSize: 16px
    lineHeight: 24px
    fontWeight: 400
  body-strong:
    fontFamily: Inter
    fontSize: 16px
    lineHeight: 24px
    fontWeight: 600
  body-small:
    fontFamily: Inter
    fontSize: 14px
    lineHeight: 20px
    fontWeight: 400
  label-default:
    fontFamily: Inter
    fontSize: 14px
    lineHeight: 20px
    fontWeight: 500
  label-strong:
    fontFamily: Inter
    fontSize: 14px
    lineHeight: 20px
    fontWeight: 600
  label-small:
    fontFamily: Inter
    fontSize: 12px
    lineHeight: 16px
    fontWeight: 500
    letterSpacing: 0.1px
  caption:
    fontFamily: Inter
    fontSize: 12px
    lineHeight: 16px
    fontWeight: 400
  code-default:
    fontFamily: JetBrains Mono
    fontSize: 14px
    lineHeight: 20px
    fontWeight: 400
  code-small:
    fontFamily: JetBrains Mono
    fontSize: 12px
    lineHeight: 16px
    fontWeight: 500
rounded:
  xs: 2px
  sm: 4px
  md: 6px
  lg: 8px
  lg-xl: 12px
  xl: 99px
spacing:
  2xs: 2px
  xs: 4px
  xs-sm: 6px
  sm: 8px
  sm-md: 12px
  md: 16px
  md-lg: 20px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px
  5xl: 128px
---

## Overview

Clementine is an agentic design system: every component ships with a spec that declares its allowed tokens, required ARIA and interaction states, and agents treat that spec as the source of truth before writing code. The default brand, Clementine, pairs warm neutrals with an ink-blue action color and a clementine-orange brand accent.

## Colors

Tokens cascade in three tiers: primitives hold raw values, semantic tokens express intent, and component tokens bind a component's parts to semantic tokens. A component may use only the component-tier tokens listed in its spec's token contract. If a value is missing, extend the component token file (and the semantic tier beneath it if needed), then add it to the spec's `tokens.json`.

Bind component tokens to semantic tokens, never directly to primitives. Use the custom properties emitted by the theme for semantic values in custom styles.

Primary actions use the action color; destructive actions (delete, revoke, terminate) use the destructive color. Clementine orange is the brand accent and the focus ring, not the action color.

Risk levels map to fixed treatments: critical is red filled, high and medium are orange light, low is green light. Set risk through the component's risk prop instead of choosing color and variant by hand.

## Themes

Light is the default. Dark applies under `prefers-color-scheme: dark` or `[data-theme="dark"]`. Alternate brands (Noodle) override semantic tokens only; anything a brand does not list stays Clementine's.

| Token | Light | Dark |
|---|---|---|
| action-primary | #305eb7 | #305eb7 |
| action-primary-hover | #224fa7 | #3967c1 |
| action-destructive | #c1332f | #c1332f |
| accent-brand | #fd7920 | #fd7920 |
| accent-brand-subtle | #ffe9de | #301608 |
| surface-default | #f6f6f4 | #100f0f |
| surface-elevated | #ffffff | #1f1e1d |
| surface-subtle | #efeeec | #161515 |
| surface-inverse | #2a2926 | #eeedea |
| text-primary | #2a2926 | #eeedea |
| text-secondary | #65635e | #c0bdb9 |
| text-tertiary | #6e6b65 | #c0bdb9 |
| text-on-action | #ffffff | #ffffff |
| text-link | #3960ab | #9bbefe |
| border-default | #d5d3d0 | #383735 |
| border-strong | #83807a | #83807a |
| border-input | #83807a | #83807a |
| border-focus | #305eb7 | #9bbefe |
| focus-ring | #e86800 | #ff8741 |
| feedback-error | #c1332f | #ffa196 |
| feedback-success | #198044 | #91cfa1 |
| feedback-warning | #855905 | #e5b46e |
| feedback-info | #305eb7 | #9bbefe |
| risk-critical | #a9352f | #ffa196 |
| risk-high | #9e4502 | #fea576 |
| risk-medium | #855905 | #e5b46e |
| risk-low | #267542 | #91cfa1 |

## Typography

Machine data (IPs, session IDs, timestamps, hashes) is set in the monospace family.

## Layout

Space elements with the layout components' gap prop: vertical stacks and horizontal groups. Constrain content width with the container component.

## Components

Every token a component uses must target one of the semantic parts its spec declares. Before changing a component, read its spec's checks; a state the spec marks missing gets added in code or the spec is updated.

Buttons use the existing variants only: filled, outline, light and subtle. Form inputs always carry a label, report validation through their error prop, mark required fields with an asterisk and put helper text in the description. Modals always have a title and a close button; confirmation dialogs are centered, and multi-field forms use the large size. Tabs use the default variant for page navigation and pills for section filters.

## Do's and Don'ts

- Don't inline a hex value or hardcode a color; every color comes from the theme.
- Don't reference a primitive from a component token file.
- Don't create custom button styles or new button variants.
- Don't use a raw HTML element when a Clementine component exists.
- Don't skip labels on form inputs.
- Don't use inline styles for spacing.
