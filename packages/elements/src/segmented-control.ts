import { LitElement, css, html } from 'lit';
import { base, define, forward } from './shared.js';

export type SegmentOption = { value: string; label: string };

/**
 * <cl-segmented-control label="Theme"> : spec specs/segmented-control.
 * A radio group: one stop in the tab order, arrow keys move and select, Home/End jump.
 * Put an icon in a light-DOM child with slot="icon-<value>".
 *
 * @fires change - after the person picks a segment; read `value`
 * @csspart group, segment
 */
export class ClSegmentedControl extends LitElement {
  static properties = {
    value: {},
    label: {},
    options: { attribute: false },
    size: { reflect: true },
  };
  declare value: string;
  /** Accessible name of the group. */
  declare label: string;
  declare options: SegmentOption[];
  declare size: 'sm' | 'md';

  constructor() {
    super();
    this.value = '';
    this.label = '';
    this.options = [];
    this.size = 'md';
  }

  #pick(i: number, focus: boolean) {
    const o = this.options[(i + this.options.length) % this.options.length];
    if (!o) return;
    if (o.value !== this.value) {
      this.value = o.value;
      forward(this, 'change');
    }
    if (focus) this.updateComplete.then(() => this.renderRoot.querySelector<HTMLElement>('[aria-checked="true"]')?.focus());
  }

  #onKey(e: KeyboardEvent, i: number) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (step) this.#pick(i + step, true);
    else if (e.key === 'Home') this.#pick(0, true);
    else if (e.key === 'End') this.#pick(this.options.length - 1, true);
    else if (e.key === ' ' || e.key === 'Enter') this.#pick(i, false);
    else return;
    e.preventDefault();
  }

  static styles = [
    base,
    css`
      :host {
        display: inline-flex;
      }
      .group {
        display: flex;
        flex: 1;
        gap: 2px;
        padding: 2px;
        border-radius: var(--cl-segmented-control-radius);
        background: var(--cl-segmented-control-bg);
      }
      .segment {
        all: unset;
        box-sizing: border-box;
        display: inline-flex;
        flex: 1;
        align-items: center;
        justify-content: center;
        gap: var(--cl-spacing-xs);
        min-height: 28px;
        padding: 0 var(--cl-spacing-sm-md);
        border-radius: calc(var(--cl-segmented-control-radius) - 2px);
        color: var(--cl-segmented-control-fg);
        font: inherit;
        font-size: var(--cl-typography-font-size-xs);
        cursor: pointer;
        white-space: nowrap;
      }
      :host([size='md']) .segment {
        min-height: 32px;
        font-size: var(--cl-typography-font-size-sm);
      }
      .segment:hover {
        color: var(--cl-segmented-control-fg-active);
      }
      .segment[aria-checked='true'] {
        background: var(--cl-segmented-control-bg-active);
        color: var(--cl-segmented-control-fg-active);
        box-shadow: 0 1px 2px var(--cl-elevation-shadow-sm);
      }
    `,
  ];

  render() {
    const current = this.options.findIndex((o) => o.value === this.value);
    return html`<div class="group" part="group" role="radiogroup" aria-label=${this.label}>
      ${this.options.map(
        (o, i) => html`<div
          class="segment"
          part="segment"
          role="radio"
          aria-checked=${String(o.value === this.value)}
          tabindex=${i === (current < 0 ? 0 : current) ? '0' : '-1'}
          @click=${() => this.#pick(i, false)}
          @keydown=${(e: KeyboardEvent) => this.#onKey(e, i)}
        >
          <slot name=${`icon-${o.value}`}></slot>${o.label}
        </div>`,
      )}
    </div>`;
  }
}

define('cl-segmented-control', ClSegmentedControl);

declare global {
  interface HTMLElementTagNameMap {
    'cl-segmented-control': ClSegmentedControl;
  }
}
