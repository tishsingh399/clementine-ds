import { LitElement, css, html } from 'lit';
import { base, define } from './shared.js';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error' | 'brand';

/**
 * <cl-alert variant="error" live> : spec specs/alert.
 * `layout="banner"` makes it a full-width strip (no radius, bottom border), for page-level notices.
 * `live` announces it when it appears: role="alert" for errors, role="status" otherwise. Leave
 * `live` off for messages that are on screen from the start, so they are not read out on load.
 *
 * @slot - the message
 * @slot icon - leading icon
 * @slot title - bold first line
 * @slot actions - buttons or links, placed at the end
 * @csspart base - the box
 */
export class ClAlert extends LitElement {
  static properties = {
    variant: { reflect: true },
    layout: { reflect: true },
    live: { type: Boolean, reflect: true },
  };
  declare variant: AlertVariant;
  declare layout: 'box' | 'banner';
  declare live: boolean;

  constructor() {
    super();
    this.variant = 'info';
    this.layout = 'box';
    this.live = false;
  }

  updated() {
    if (this.live) this.setAttribute('role', this.variant === 'error' ? 'alert' : 'status');
    else if (this.getAttribute('role') === 'alert' || this.getAttribute('role') === 'status') this.removeAttribute('role');
  }

  static styles = [
    base,
    css`
      :host {
        display: block;
        --bg: var(--cl-alert-bg-info);
        --line: var(--cl-alert-border-info);
        --icon: var(--cl-alert-icon-info);
      }
      :host([variant='success']) {
        --bg: var(--cl-alert-bg-success);
        --line: var(--cl-alert-border-success);
        --icon: var(--cl-alert-icon-success);
      }
      :host([variant='warning']) {
        --bg: var(--cl-alert-bg-warning);
        --line: var(--cl-alert-border-warning);
        --icon: var(--cl-alert-icon-warning);
      }
      :host([variant='error']) {
        --bg: var(--cl-alert-bg-error);
        --line: var(--cl-alert-border-error);
        --icon: var(--cl-alert-icon-error);
      }
      :host([variant='brand']) {
        --bg: var(--cl-alert-bg-brand);
        --line: var(--cl-alert-border-brand);
      }
      .base {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--cl-spacing-sm) var(--cl-spacing-md);
        padding: var(--cl-spacing-sm-md) var(--cl-spacing-md);
        border: 1px solid var(--line);
        border-radius: var(--cl-alert-radius);
        background: var(--bg);
        color: var(--cl-alert-fg-body);
        font-size: var(--cl-typography-font-size-sm);
      }
      :host([layout='banner']) .base {
        border-width: 0 0 1px;
        border-radius: 0;
        padding: var(--cl-spacing-sm) var(--cl-spacing-md);
        color: var(--cl-alert-fg-title);
      }
      ::slotted([slot='icon']) {
        color: var(--icon);
        flex: none;
      }
      .text {
        flex: 1;
        min-width: 12rem;
      }
      ::slotted([slot='title']) {
        display: block;
        color: var(--cl-alert-fg-title);
        font-weight: 600;
      }
      .actions {
        display: flex;
        align-items: center;
        gap: var(--cl-spacing-sm);
      }
    `,
  ];

  render() {
    return html`<div class="base" part="base">
      <slot name="icon"></slot>
      <div class="text"><slot name="title"></slot><slot></slot></div>
      <div class="actions"><slot name="actions"></slot></div>
    </div>`;
  }
}

define('cl-alert', ClAlert);

declare global {
  interface HTMLElementTagNameMap {
    'cl-alert': ClAlert;
  }
}
