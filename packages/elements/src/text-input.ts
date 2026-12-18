import { LitElement, css, html, nothing } from 'lit';
import { live } from 'lit/directives/live.js';
import { base, define, forward } from './shared.js';

/**
 * <cl-text-input label="Search notes" type="search"> : spec specs/text-input.
 * Form-associated, so it submits with a light-DOM <form> like a native input.
 * `input` events bubble out of the shadow root on their own; `change` is re-sent from the host.
 *
 * @csspart control - the inner input
 */
export class ClTextInput extends LitElement {
  static formAssociated = true;
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  static properties = {
    value: {},
    name: { reflect: true },
    type: {},
    placeholder: {},
    label: {},
    description: {},
    size: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    invalid: { type: Boolean, reflect: true },
  };

  declare value: string;
  declare name: string | undefined;
  declare type: 'text' | 'search' | 'email' | 'url' | 'tel' | 'number' | 'date' | 'password';
  declare placeholder: string | undefined;
  /** Accessible name. Required unless a visible <label for> is wired up by the app. */
  declare label: string | undefined;
  /** Hint read with the field (aria-describedby inside the shadow root). Shown under the input. */
  declare description: string | undefined;
  declare size: 'sm' | 'md' | 'lg';
  declare disabled: boolean;
  declare required: boolean;
  declare invalid: boolean;
  #internals = this.attachInternals();

  constructor() {
    super();
    this.value = '';
    this.type = 'text';
    this.size = 'md';
    this.disabled = false;
    this.required = false;
    this.invalid = false;
  }

  updated() {
    this.#internals.setFormValue(this.value);
  }

  formResetCallback() {
    this.value = '';
  }

  static styles = [
    base,
    css`
      :host {
        display: block;
      }
      input {
        width: 100%;
        height: var(--cl-text-input-height-md);
        padding: 0 var(--cl-spacing-sm-md);
        border: 1px solid var(--cl-text-input-border-default);
        border-radius: var(--cl-text-input-radius);
        background: var(--cl-text-input-bg-default);
        color: var(--cl-text-input-fg-value);
        font: inherit;
        font-size: var(--cl-typography-font-size-sm);
      }
      :host([size='sm']) input {
        height: var(--cl-text-input-height-sm);
      }
      :host([size='lg']) input {
        height: var(--cl-text-input-height-lg);
      }
      input::placeholder {
        color: var(--cl-text-input-fg-placeholder);
      }
      input:hover {
        border-color: var(--cl-text-input-border-hover);
      }
      input:focus-visible {
        outline-color: var(--cl-text-input-ring);
        border-color: var(--cl-text-input-border-focus);
      }
      :host([invalid]) input {
        border-color: var(--cl-text-input-border-error);
      }
      input:disabled {
        background: var(--cl-text-input-bg-disabled);
        color: var(--cl-text-input-fg-disabled);
      }
      .description {
        margin: var(--cl-spacing-xs) 0 0;
        color: var(--cl-text-secondary);
        font-size: var(--cl-typography-font-size-xs);
      }
    `,
  ];

  render() {
    return html`<input
        part="control"
        .value=${live(this.value)}
        type=${this.type}
        name=${this.name ?? nothing}
        placeholder=${this.placeholder ?? nothing}
        aria-label=${this.label ?? nothing}
        aria-describedby=${this.description ? 'description' : nothing}
        aria-invalid=${this.invalid ? 'true' : nothing}
        aria-required=${this.required ? 'true' : nothing}
        ?required=${this.required}
        ?disabled=${this.disabled}
        @input=${(e: Event) => (this.value = (e.target as HTMLInputElement).value)}
        @change=${() => forward(this, 'change')}
      />${this.description ? html`<p id="description" class="description">${this.description}</p>` : nothing}`;
  }
}

define('cl-text-input', ClTextInput);

declare global {
  interface HTMLElementTagNameMap {
    'cl-text-input': ClTextInput;
  }
}
