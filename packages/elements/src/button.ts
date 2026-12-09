import { LitElement, css, html, nothing } from 'lit';
import { base, define } from './shared.js';

export type ButtonVariant = 'filled' | 'brand' | 'outline' | 'subtle' | 'destructive';

/**
 * <cl-button> : spec specs/button. A native <button> (or <a> when href is set) inside.
 *
 * Disabled buttons stay focusable and announce aria-disabled, so keyboard and screen-reader
 * users can still find them and learn why; clicks are swallowed instead.
 *
 * @slot - label
 * @slot start - leading icon
 * @slot end - trailing icon
 * @csspart control - the inner button or link
 */
export class ClButton extends LitElement {
  static formAssociated = true;
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  static properties = {
    variant: { reflect: true },
    size: { reflect: true },
    pill: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    href: {},
    type: {},
    label: {},
  };

  declare variant: ButtonVariant;
  declare size: 'sm' | 'md' | 'lg';
  declare pill: boolean;
  declare disabled: boolean;
  /** Renders a link instead of a button. */
  declare href: string | undefined;
  declare type: 'button' | 'submit' | 'reset';
  /** Accessible name when the visible label is an icon only. */
  declare label: string | undefined;
  #internals = this.attachInternals();

  constructor() {
    super();
    this.variant = 'filled';
    this.size = 'md';
    this.pill = false;
    this.disabled = false;
    this.type = 'button';
    this.addEventListener(
      'click',
      (e) => {
        if (this.disabled) {
          e.preventDefault();
          e.stopImmediatePropagation();
          return;
        }
        // The inner button is in shadow DOM, so it cannot submit a light-DOM form by itself.
        if (!this.href && this.type === 'submit') this.#internals.form?.requestSubmit();
        if (!this.href && this.type === 'reset') this.#internals.form?.reset();
      },
      { capture: true },
    );
  }

  static styles = [
    base,
    css`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }
      .control {
        all: unset;
        box-sizing: border-box;
        display: inline-flex;
        flex: 1;
        align-items: center;
        justify-content: center;
        gap: var(--cl-spacing-sm);
        height: var(--cl-button-height-md);
        padding: 0 var(--cl-spacing-md);
        border: 1px solid transparent;
        border-radius: var(--cl-button-radius);
        background: var(--cl-button-bg-default);
        color: var(--cl-button-fg-on-filled);
        font: inherit;
        font-size: var(--cl-typography-font-size-sm);
        font-weight: 500;
        line-height: 1;
        white-space: nowrap;
        text-decoration: none;
        cursor: pointer;
        transition: background-color var(--cl-motion-duration-fast) var(--cl-motion-easing-standard);
      }
      .control:hover {
        background: var(--cl-button-bg-hover);
      }
      .control:active {
        background: var(--cl-button-bg-active);
      }
      .control:focus-visible {
        outline-color: var(--cl-button-border-focus);
      }
      :host([size='sm']) .control {
        height: var(--cl-button-height-sm);
        padding: 0 var(--cl-spacing-sm-md);
      }
      :host([size='lg']) .control {
        height: var(--cl-button-height-lg);
        padding: 0 var(--cl-spacing-lg);
      }
      :host([pill]) .control {
        border-radius: var(--cl-button-radius-pill);
      }
      :host([variant='brand']) .control {
        background: var(--cl-button-bg-brand-default);
        color: var(--cl-button-fg-on-brand);
      }
      :host([variant='brand']) .control:hover {
        background: var(--cl-button-bg-brand-hover);
      }
      :host([variant='outline']) .control {
        background: var(--cl-button-bg-outline-default);
        color: var(--cl-button-fg-on-outline);
        border-color: var(--cl-button-border-default);
      }
      :host([variant='outline']) .control:hover {
        background: var(--cl-button-bg-outline-hover);
        border-color: var(--cl-button-border-hover);
      }
      :host([variant='subtle']) .control {
        background: transparent;
        color: var(--cl-button-fg-on-subtle);
      }
      :host([variant='subtle']) .control:hover {
        background: var(--cl-button-bg-outline-hover);
      }
      :host([variant='destructive']) .control {
        background: var(--cl-button-bg-destructive-default);
      }
      :host([variant='destructive']) .control:hover {
        background: var(--cl-button-bg-destructive-hover);
      }
      :host([disabled]) .control,
      :host([disabled]) .control:hover {
        background: var(--cl-button-bg-disabled);
        color: var(--cl-button-fg-disabled);
        border-color: transparent;
        cursor: not-allowed;
      }
      ::slotted(svg) {
        flex: none;
      }
    `,
  ];

  render() {
    const inner = html`<slot name="start"></slot><slot></slot><slot name="end"></slot>`;
    if (this.href) {
      return html`<a
        class="control"
        part="control"
        href=${this.href}
        aria-label=${this.label ?? nothing}
        aria-disabled=${this.disabled ? 'true' : nothing}
        >${inner}</a
      >`;
    }
    return html`<button
      class="control"
      part="control"
      type="button"
      aria-label=${this.label ?? nothing}
      aria-disabled=${this.disabled ? 'true' : nothing}
    >
      ${inner}
    </button>`;
  }
}

define('cl-button', ClButton);

declare global {
  interface HTMLElementTagNameMap {
    'cl-button': ClButton;
  }
}
