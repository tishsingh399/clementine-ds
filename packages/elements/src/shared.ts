import { css, html, type LitElement } from 'lit';

/**
 * Register a custom element once, and only in a browser. Importing a Clementine element during
 * server rendering (Next.js, Astro) must not throw, and two copies on one page must not collide.
 */
export function define(tag: string, ctor: CustomElementConstructor): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tag)) customElements.define(tag, ctor);
}

/** Every element: hidden works, text uses the app's own typeface, focus shows the brand ring. */
export const base = css`
  :host([hidden]) {
    display: none !important;
  }
  * {
    box-sizing: border-box;
  }
  :focus-visible {
    outline: 2px solid var(--cl-focus-ring);
    outline-offset: 2px;
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      transition: none !important;
    }
  }
`;

/** Re-dispatch a native event that does not cross the shadow boundary (change, toggle) from the host. */
export function forward(host: LitElement, type: string): void {
  host.dispatchEvent(new Event(type, { bubbles: true, composed: true }));
}

/** Chevron for selects and disclosure controls; decorative. */
export const chevron = html`<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg>`;
