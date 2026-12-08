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

const change = { onChange: 'change' as EventName<Event> };

export const Button = createComponent({ tagName: 'cl-button', elementClass: ClButton, react: React });
export const IconButton = createComponent({ tagName: 'cl-icon-button', elementClass: ClIconButton, react: React });
export const TextInput = createComponent({
  tagName: 'cl-text-input',
  elementClass: ClTextInput,
  react: React,
  events: { ...change, onInput: 'input' as EventName<InputEvent> },
});
export const Select = createComponent({ tagName: 'cl-select', elementClass: ClSelect, react: React, events: change });
export const Kbd = createComponent({ tagName: 'cl-kbd', elementClass: ClKbd, react: React });
export const Badge = createComponent({ tagName: 'cl-badge', elementClass: ClBadge, react: React });
export const Alert = createComponent({ tagName: 'cl-alert', elementClass: ClAlert, react: React });
export const SegmentedControl = createComponent({
  tagName: 'cl-segmented-control',
  elementClass: ClSegmentedControl,
  react: React,
  events: change,
});

export type { AlertVariant, BadgeVariant, ButtonVariant, SegmentOption, SelectOption } from '@clementine-ds/elements';
