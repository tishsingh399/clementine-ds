// React components for Clementine's web components. Same names as @clementine-ds/ui, so moving
// an app over is a change of import path. Events: onChange and onInput read `e.currentTarget.value`.
import * as React from 'react';
import { createComponent, type EventName } from '@lit/react';
import {
  ClAlert,
  ClBadge,
  ClButton,
  ClIconButton,
  ClKbd,
  ClSegmentedControl,
  ClSelect,
  ClTextInput,
} from '@clementine-ds/elements';

// Events come from the element itself, so currentTarget and target are typed as that element:
// onChange={(e) => setValue(e.currentTarget.value)}.
type From<E> = Event & { readonly currentTarget: E; readonly target: E };

export const Button = createComponent({ tagName: 'cl-button', elementClass: ClButton, react: React });
export const IconButton = createComponent({ tagName: 'cl-icon-button', elementClass: ClIconButton, react: React });
export const TextInput = createComponent({
  tagName: 'cl-text-input',
  elementClass: ClTextInput,
  react: React,
  events: { onChange: 'change' as EventName<From<ClTextInput>>, onInput: 'input' as EventName<From<ClTextInput>> },
});
export const Select = createComponent({
  tagName: 'cl-select',
  elementClass: ClSelect,
  react: React,
  events: { onChange: 'change' as EventName<From<ClSelect>> },
});
export const Kbd = createComponent({ tagName: 'cl-kbd', elementClass: ClKbd, react: React });
export const Badge = createComponent({ tagName: 'cl-badge', elementClass: ClBadge, react: React });
export const Alert = createComponent({ tagName: 'cl-alert', elementClass: ClAlert, react: React });
export const SegmentedControl = createComponent({
  tagName: 'cl-segmented-control',
  elementClass: ClSegmentedControl,
  react: React,
  events: { onChange: 'change' as EventName<From<ClSegmentedControl>> },
});

export type { AlertVariant, BadgeVariant, ButtonVariant, SegmentOption, SelectOption } from '@clementine-ds/elements';
