import { LitElement, css, html, nothing } from 'lit';
import { base, define } from './shared.js';

/**
 * <cl-icon-button label="Zoom in"><svg …/></cl-icon-button> : spec specs/icon-button.
 * `label` is required: an icon alone has no accessible name. It also becomes the tooltip.
 *
 * @slot - the icon (decorative; mark it aria-hidden)
 * @csspart control - the inner button
 */
export class ClIconButton extends LitElement {
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  static properties = {
    label: {},
    size: { reflect: true },
    pressed: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  declare label: string;
  declare size: 'sm' | 'md';
  /** Set for toggle buttons; announced as aria-pressed. Leave undefined for plain actions. */
  declare pressed: boolean | undefined;
  declare disabled: boolean;

  constructor() {
    super();
    this.label = '';
    this.size = 'md';
    this.disabled = false;
    this.addEventListener(
      'click',
      (e) => {
        if (this.disabled) {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
      },
      { capture: true },
    );
  }

  static styles = [
    base,
    css`
      :host {
        display: inline-flex;
      }
      button {
        all: unset;
        box-sizing: border-box;
        display: grid;
        place-items: center;
        width: 32px;
        height: 32px;
        border-radius: var(--cl-radius-md);
        color: var(--cl-icon-button-fg);
        cursor: pointer;
      }
      :host([size='md']) button {
        width: var(--cl-button-height-md);
        height: var(--cl-button-height-md);
      }
      :host([size='sm']) button {
        width: var(--cl-button-height-sm);
        height: var(--cl-button-height-sm);
      }
      button:hover,
      :host([pressed]) button {
        background: var(--cl-icon-button-bg-hover);
      }
      button:focus-visible {
        outline-color: var(--cl-icon-button-border-focus);
      }
      :host([disabled]) button {
        color: var(--cl-text-tertiary);
        cursor: not-allowed;
        background: none;
      }
    `,
  ];

  render() {
    return html`<button
      part="control"
      type="button"
      aria-label=${this.label}
      title=${this.label}
      aria-pressed=${this.pressed === undefined ? nothing : String(this.pressed)}
      aria-disabled=${this.disabled ? 'true' : nothing}
    >
      <slot></slot>
    </button>`;
  }
}

define('cl-icon-button', ClIconButton);

declare global {
  interface HTMLElementTagNameMap {
    'cl-icon-button': ClIconButton;
  }
}
