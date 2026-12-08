import { LitElement, css, html, nothing } from 'lit';
import { live } from 'lit/directives/live.js';
import { base, chevron, define, forward } from './shared.js';

export type SelectOption = { value: string; label: string; disabled?: boolean };

/**
 * <cl-select label="Show folder"> : spec specs/select.
 * A styled native <select>: the popup is the platform's own, so keyboard, screen-reader and
 * touch behaviour come for free. Give options as a property, or as light-DOM <option> children
 * for plain HTML pages.
 *
 * @csspart control - the inner select
 */
export class ClSelect extends LitElement {
  static formAssociated = true;
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  static properties = {
    value: {},
    name: { reflect: true },
    label: {},
    options: { attribute: false },
    size: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    _light: { state: true },
  };

  declare value: string;
  declare name: string | undefined;
  /** Accessible name. */
  declare label: string | undefined;
  declare options: SelectOption[] | undefined;
  declare size: 'sm' | 'md';
  declare disabled: boolean;
  declare _light: SelectOption[];
  #internals = this.attachInternals();
  #observer?: MutationObserver;

  constructor() {
    super();
    this.value = '';
    this.size = 'md';
    this.disabled = false;
    this._light = [];
  }

  connectedCallback() {
    super.connectedCallback();
    const read = () =>
      (this._light = [...this.querySelectorAll('option')].map((o) => ({ value: o.value, label: o.label, disabled: o.disabled })));
    read();
    this.#observer = new MutationObserver(read);
    this.#observer.observe(this, { childList: true, subtree: true, attributes: true, characterData: true });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.#observer?.disconnect();
  }

  willUpdate() {
    // Like a native select: with no value set, the first option is the value.
    const options = this.options ?? this._light;
    if (!options.some((o) => o.value === this.value) && options.length) this.value = options[0].value;
  }

  updated() {
    this.#internals.setFormValue(this.value);
  }

  static styles = [
    base,
    css`
      :host {
        display: inline-block;
        position: relative;
      }
      select {
        appearance: none;
        width: 100%;
        height: var(--cl-button-height-md);
        padding: 0 calc(var(--cl-spacing-sm-md) + 24px) 0 var(--cl-spacing-sm-md);
        border: 1px solid var(--cl-select-border-default);
        border-radius: var(--cl-select-radius);
        background: var(--cl-select-bg-trigger);
        color: var(--cl-select-fg-value);
        font: inherit;
        font-size: var(--cl-typography-font-size-sm);
        cursor: pointer;
      }
      :host([size='sm']) select {
        height: var(--cl-button-height-sm);
      }
      select:focus-visible {
        outline-color: var(--cl-select-ring);
        border-color: var(--cl-select-border-focus);
      }
      select:disabled {
        background: var(--cl-select-bg-trigger-disabled);
        cursor: not-allowed;
      }
      .chevron {
        position: absolute;
        right: var(--cl-spacing-sm-md);
        top: 50%;
        translate: 0 -50%;
        display: flex;
        pointer-events: none;
        color: var(--cl-text-secondary);
      }
      ::slotted(*) {
        display: none;
      }
    `,
  ];

  render() {
    const options = this.options ?? this._light;
    return html`<select
        part="control"
        .value=${live(this.value)}
        name=${this.name ?? nothing}
        aria-label=${this.label ?? nothing}
        ?disabled=${this.disabled}
        @change=${(e: Event) => {
          this.value = (e.target as HTMLSelectElement).value;
          forward(this, 'change');
        }}
      >
        ${options.map(
          (o) => html`<option value=${o.value} ?disabled=${o.disabled} ?selected=${o.value === this.value}>${o.label}</option>`,
        )}
      </select>
      <span class="chevron">${chevron}</span><slot></slot>`;
  }
}

define('cl-select', ClSelect);

declare global {
  interface HTMLElementTagNameMap {
    'cl-select': ClSelect;
  }
}
