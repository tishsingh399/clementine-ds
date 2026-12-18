import { LitElement, css, html } from 'lit';
import { base, define } from './shared.js';

/** <cl-kbd>⌘K</cl-kbd> : spec specs/kbd. A keyboard key; renders a real <kbd>. */
export class ClKbd extends LitElement {
  static styles = [
    base,
    css`
      :host {
        display: inline-flex;
      }
      kbd {
        display: inline-flex;
        align-items: center;
        min-width: 1.5em;
        height: 20px;
        padding: 0 var(--cl-spacing-xs);
        border: 1px solid var(--cl-kbd-border);
        border-bottom-width: 2px;
        border-radius: var(--cl-kbd-radius);
        background: var(--cl-kbd-bg);
        color: var(--cl-kbd-fg);
        font: inherit;
        font-size: var(--cl-typography-font-size-xs);
        justify-content: center;
      }
    `,
  ];
  render() {
    return html`<kbd><slot></slot></kbd>`;
  }
}

export type BadgeVariant = 'neutral' | 'success' | 'error' | 'warning' | 'info';

/** <cl-badge variant="success">Shipped</cl-badge> : spec specs/badge. Status by text, never colour alone. */
export class ClBadge extends LitElement {
  static properties = { variant: { reflect: true } };
  declare variant: BadgeVariant;
  constructor() {
    super();
    this.variant = 'neutral';
  }
  static styles = [
    base,
    css`
      :host {
        display: inline-flex;
        align-items: center;
        height: var(--cl-badge-height-md);
        padding: 0 var(--cl-spacing-sm);
        border-radius: var(--cl-badge-radius);
        background: var(--cl-badge-bg-neutral);
        color: var(--cl-badge-fg-default);
        font-size: var(--cl-typography-font-size-xs);
        font-weight: 500;
        letter-spacing: 0.02em;
        white-space: nowrap;
      }
      :host([variant='success']) {
        background: var(--cl-badge-bg-success);
      }
      :host([variant='error']) {
        background: var(--cl-badge-bg-error);
      }
      :host([variant='warning']) {
        background: var(--cl-badge-bg-warning);
      }
      :host([variant='info']) {
        background: var(--cl-badge-bg-info);
      }
    `,
  ];
  render() {
    return html`<slot></slot>`;
  }
}

define('cl-kbd', ClKbd);
define('cl-badge', ClBadge);

declare global {
  interface HTMLElementTagNameMap {
    'cl-kbd': ClKbd;
    'cl-badge': ClBadge;
  }
}
