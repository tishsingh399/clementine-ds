---
name: clementine-ds
description: Build UI with the Clementine design system (@clementine-ds/ui@0.1.0). Use when writing, reviewing or changing React code that imports @clementine-ds/ui, choosing a Clementine component, or styling with Clementine tokens.
---

# Clementine design system (@clementine-ds/ui@0.1.0)

Generated from the specs in the Clementine repo. It ships inside the npm package, so it always matches the version installed in this project.

## Rules

1. **Read the component doc before writing code.** Each component has one at `node_modules/@clementine-ds/ui/docs/components/<name>.md`. Its frontmatter lists the allowed tokens (`token_contract`), required ARIA, parts, states and React exports. The doc wins over anything you remember about Clementine or Mantine.
2. **Token contracts are closed.** Use only the component-tier tokens a doc lists (`button.bg.default`). Never inline a hex value, never use a primitive (`color.blue.6`), never invent a token. If one is missing, say so instead of guessing.
3. **The cascade is one-way.** Component tokens reference semantic tokens, semantic tokens reference primitives. Never skip a tier.
4. **Stay in the part model.** Style only the `semantic_parts` a doc names. If a doc lists `slots`, put only the listed components in each slot.
5. **Accessibility is part of the contract.** Expose every attribute in `required_aria`, keep native elements (a real `<button>`), and cover every state in `interaction_states`, focus included. Clementine does not yet claim WCAG AA or Section 508 conformance, so never state that it does.
6. **Don't trust a Draft.** Check `status` first. Treat anything other than `AI-Ready` as incomplete and say so.
7. **Wrap the app in `ClementineDSProvider`** and import components from `@clementine-ds/ui`, never from `@mantine/core` directly.

## Components (126)

| Doc | Category | Status | Purpose |
|---|---|---|---|
| accordion | Component | AI-Ready | Progressive disclosure for a stack of independent sections. |
| activity-feed | Enterprise | AI-Ready | A chronological stream of who-did-what-when (audit-adjacent, human-readable). |
| agent-card | AI Surface | AI-Ready | A profile card for an agent. |
| agent-picker | AI Surface | AI-Ready | Choose or route between agents. |
| agent-status | AI Surface | AI-Ready | The agent's current state, idle / thinking / calling tool / waiting on you / done / error / refused, shown with an indicator AND text. |
| alert | Component | AI-Ready | Inline status message. |
| anchor | Component | AI-Ready | A text link for navigation. |
| artifact-frame | AI Surface | AI-Ready | A titled container for a substantial generated output (document, code file, rendered preview) lifted out of the chat stream. |
| attachment-pill | AI Surface | AI-Ready | A file attached to a prompt, shown as a removable pill in the Composer. |
| audit-log-viewer | Enterprise | AI-Ready | A chronological, attributable record of actions. |
| autocomplete | Component | AI-Ready | A text input that suggests matching options as you type but still allows free text. |
| avatar | Component | AI-Ready | A compact, recognizable stand-in for a person or entity. |
| badge | Component | AI-Ready | Non-interactive label that communicates status, severity, or count. |
| breadcrumbs | Component | AI-Ready | A hierarchical trail showing where the current page sits, with one-click jumps to ancestors. |
| bulk-action-bar | Enterprise | AI-Ready | Appears when table rows are selected: shows the count and the bulk actions available. |
| button | Component | AI-Ready | Primary action trigger. |
| button-group | Component | AI-Ready | Joins a set of related buttons into one visually-connected control. |
| calendar | Component | AI-Ready | Read-mostly month view for showing dates: availability, scheduled events, activity heat. |
| card | Component | AI-Ready | A surface that groups related content into a single, scannable unit. |
| carousel | Component | AI-Ready | Horizontally swipeable panels where space is tight and content is browsable: image galleries, template pickers, onboarding cards. |
| character-counter | Component | AI-Ready | A live character count for text inputs, with an over-limit state. |
| chart | Component | AI-Ready | Dashboard time-series and category comparison. |
| checkbox | Component | AI-Ready | Binary or tri-state form input. |
| chip | Component | AI-Ready | A compact, toggleable selection. |
| citation-chip | AI Surface | AI-Ready | Inline provenance for an AI claim. |
| code | Component | AI-Ready | Monospace formatting for code, commands, and literal values. |
| code-block | AI Surface | AI-Ready | A copyable code block for model-generated code, with a filename/language header. |
| color-input | Component | AI-Ready | Pick a color via a swatch preview plus an editable hex field. |
| command-palette | Component | AI-Ready | The ⌘K launcher found in issue trackers, dashboards, wikis and agent consoles: one search box over a grouped list of actions and destinations. |
| comment-thread | Enterprise | AI-Ready | A list of comments plus a composer for adding more. |
| composer | AI Surface | AI-Ready | The prompt input. |
| confidence-meter | AI Surface | AI-Ready | Communicates how confident the model is in an answer, with filled bars AND a text label. |
| context-meter | AI Surface | AI-Ready | Shows how much of the context window is consumed (used / total), warning as it nears the limit. |
| conversation-thread | AI Surface | AI-Ready | The scrollable container for a conversation. |
| cost-meter | AI Surface | AI-Ready | Usage transparency for a run. |
| date-input | Component | AI-Ready | Date entry as a form field. |
| date-picker | Component | AI-Ready | Inline calendar for choosing a single date, a range (`type="range"`), or multiple dates (`type="multiple"`). |
| description-list | Component | AI-Ready | Term/detail pairs for record metadata and key-value summaries; renders semantic dl/dt/dd. |
| diff-view | AI Surface | AI-Ready | A proposed change shown as added/removed lines with accept/reject. |
| disclosure-badge | Trust | AI-Ready | A small, consistent marker that content was produced or assisted by AI. |
| divider | Component | AI-Ready | A thin rule that separates content groups, optionally with a centered or aligned label. |
| drawer | Component | AI-Ready | A panel that slides in from a screen edge for a secondary task (filters, record details, create/edit) while keeping the page behind it. |
| empty-state | Component | AI-Ready | A centered placeholder for no-data or cleared-filter views, with an optional next action. |
| error-state | Component | AI-Ready | A centered failure state with a cause and an optional retry. |
| export-menu | Enterprise | AI-Ready | A dropdown of export formats (CSV, JSON, PDF) for a data view. |
| fab | Component | AI-Ready | A floating action button for the single primary action on a surface (e.g. |
| faceted-filter | Enterprise | AI-Ready | Grouped, checkable facets with counts for narrowing a result set. |
| feedback-control | Feedback | AI-Ready | Thumbs up/down on an AI response. |
| field-label | Component | AI-Ready | A form field label with optional required or optional markers. |
| fieldset | Component | AI-Ready | Visually and semantically group related form controls under a legend. |
| file-input | Component | AI-Ready | A control to pick one or more files, showing the chosen file name(s). |
| helper-text | Component | AI-Ready | Supporting hint text shown beneath a form control. |
| hitl-gate | AI Surface | AI-Ready | A human-in-the-loop checkpoint that pauses an agent before a consequential action runs (write, delete, send, spend). |
| hover-card | Component | AI-Ready | Reveal supplementary, non-interactive detail on hover/focus. |
| icon-button | Component | AI-Ready | An icon-only action for toolbars and row actions; always needs an aria-label and ideally a Tooltip. |
| image | Component | AI-Ready | A responsive image with a fallback for load errors. |
| indicator | Component | AI-Ready | A small dot or count overlaid on another element (avatar, icon, tab) to flag new or pending items. |
| inline-message | Component | AI-Ready | A compact inline status line (icon + text) for info, success, warning, or error. |
| json-viewer | Component | AI-Ready | Read-only, collapsible JSON: tool-call arguments and results, span input/output, structured log fields. |
| kanban-board | Component | AI-Ready | Columns of cards for work moving through stages: sprint boards, triage queues, review pipelines. |
| kbd | Component | AI-Ready | Renders a keyboard key or shortcut (⌘, Ctrl, Enter) as a key cap. |
| list | Component | AI-Ready | Ordered or unordered lists with consistent markers and spacing. |
| loader | Component | AI-Ready | An indeterminate spinner for work of unknown duration. |
| loading-state | Component | AI-Ready | A centered spinner with a label for a loading region. |
| maintenance-banner | Enterprise | AI-Ready | A full-width system banner for maintenance / degraded / down states. |
| memory-panel | AI Surface | AI-Ready | The persistent facts an agent holds about the user/context. |
| mention | Enterprise | AI-Ready | An inline @reference to a user or entity within text. |
| menu | Component | AI-Ready | A dropdown list of **actions** triggered by a control. |
| message | AI Surface | AI-Ready | A single turn in a chat thread. |
| message-actions | AI Surface | AI-Ready | The action row on a Message. |
| modal | Component | AI-Ready | Blocking overlay that interrupts the page to demand a decision or show critical content. |
| model-selector | AI Surface | AI-Ready | Pick the active model for a surface; the chosen model + prompt version should be logged with feedback. |
| multi-select | Component | AI-Ready | Pick several values from a list; selections show as removable pills. |
| notification | Component | AI-Ready | A self-contained status card for transient feedback. |
| notification-center | Enterprise | AI-Ready | A panel of system/activity notifications, unread first, each markable. |
| number-input | Component | AI-Ready | A numeric input with optional steppers, min/max, and formatting (seats, quotas, counts). |
| pagination | Component | AI-Ready | Page navigation for long, chunked result sets. |
| password-input | Component | AI-Ready | A masked text input with a visibility toggle, for passwords and secrets. |
| permission-request | AI Surface | AI-Ready | A least-privilege access request. |
| pill | Component | AI-Ready | A compact, often-removable token representing a selected value or applied filter. |
| pin-input | Component | AI-Ready | A segmented input for short codes. |
| plan-steps | AI Surface | AI-Ready | An agent's task decomposition with live per-step status. |
| popover | Component | AI-Ready | A floating panel anchored to a trigger, for rich content a Tooltip cannot hold (mini-forms, details, pickers). |
| presence-indicator | Enterprise | AI-Ready | Who is here, as a stack of avatars each with a presence dot. |
| progress | Component | AI-Ready | A determinate bar showing how far a known task has progressed (upload, import, quota used). |
| progress-circle | Component | AI-Ready | A circular determinate progress indicator with a center label. |
| prompt-suggestions | AI Surface | AI-Ready | Clickable starter prompts shown above an empty Composer, tied to real capabilities. |
| radio | Component | AI-Ready | Mutually exclusive choice within a group. |
| rating | Component | AI-Ready | Capture or display a star rating (feedback score, quality). |
| rbac-matrix | Enterprise | AI-Ready | A role x permission grid of checkboxes for least-privilege access management. |
| reasoning-trace | AI Surface | AI-Ready | A collapsible, de-emphasized view of the model's intermediate thinking. |
| refusal-state | AI Surface | AI-Ready | A clear, non-dead-end refusal. |
| role-picker | Enterprise | AI-Ready | Assign one or more roles to a user or group (a MultiSelect preset for RBAC). |
| saved-views | Enterprise | AI-Ready | Switch between saved filter/column configurations, and save the current one. |
| search-field | Component | AI-Ready | A TextInput preset for search: type=search, a leading search affordance, and a clearable value. |
| segmented-control | Component | AI-Ready | Pick one of a small set of mutually-exclusive options. |
| select | Component | AI-Ready | Single-choice picker for a closed list of options. |
| session-device-list | Enterprise | AI-Ready | Active sessions/devices for a principal, each revocable. |
| session-list | AI Surface | AI-Ready | Past conversations. |
| skeleton | Component | AI-Ready | A placeholder that mimics the shape of content while it loads. |
| slider | Component | AI-Ready | Select a value from a continuous range by dragging (thresholds, volume, sensitivity). |
| sources-panel | AI Surface | AI-Ready | The provenance list behind a cited answer; pairs with inline CitationChip [n] markers. |
| sparkline | Component | AI-Ready | Shape-of-the-trend at a glance. |
| split-button | Component | AI-Ready | A primary action joined to a dropdown of related actions (Save / Save as…). |
| spoiler | Component | AI-Ready | Truncate long content to a max height with a show-more/less toggle. |
| stat | Component | AI-Ready | A KPI/metric tile: a label, a large value, and an optional trend delta. |
| status-dot | Component | AI-Ready | A small colored dot plus a text label for presence or health state. |
| stepper | Component | AI-Ready | Ordered progress through a multi-step flow (wizard, onboarding, guided setup). |
| streaming-text | AI Surface | AI-Ready | Progressively-revealed model output with a blinking caret while streaming. |
| success-state | Component | AI-Ready | A centered confirmation state for a completed flow. |
| switch | Component | AI-Ready | Immediate-effect toggle for a single setting. |
| table | Component | AI-Ready | Display structured records in rows and columns; the workhorse of an enterprise console. |
| tabs | Component | AI-Ready | Switch between sibling views of related content within the same page region. |
| tags-input | Component | AI-Ready | Free-text entry of multiple values as pills (labels, keywords). |
| text-input | Component | AI-Ready | Single-line free-text input. |
| textarea | Component | AI-Ready | Multi-line free-text input. |
| theme-icon | Component | AI-Ready | A filled container that gives an icon a consistent shape and background. |
| time-range-picker | Component | AI-Ready | The "Last 6 hours ▾" control at the top right of dashboards, log explorers and trace explorers. |
| timeline | Component | AI-Ready | Show a sequence of events over time. |
| toast | Component | AI-Ready | Transient, non-blocking status: "Saved", "Copied", "Deleted. |
| tool-call-card | AI Surface | AI-Ready | A transparent record of a tool/function the agent invoked: name + status badge in the header, expandable arguments (as code) and result. |
| tooltip | Component | AI-Ready | Short, supplementary text revealed on hover or keyboard focus. |
| trace-tree | Component | AI-Ready | Nested spans of one trace (an agent run, an LLM pipeline, a distributed request), each with a waterfall bar on a shared time axis. |
| tree | Component | AI-Ready | A hierarchical, expandable node list. |
| undo-bar | AI Surface | AI-Ready | A transient bar confirming an agent action and offering to reverse it. |
| validation-message | Component | AI-Ready | Inline field validation feedback for error, warning, or success. |

Doc path for each: `node_modules/@clementine-ds/ui/docs/components/<Doc>.md`.
