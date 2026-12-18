# @clementine-ds/elements

Clementine as web components, built with Lit. They work in any framework or in plain HTML, and their look comes entirely from Clementine's tokens, so a brand change is one CSS file.

Components move here from the React/Mantine package only when a real app needs them. Each one's spec (`specs/<name>/index.md`) lists `sources.web` once it exists.

| Element | Spec | Notes |
|---|---|---|
| `<cl-button>` | button | Variants: `filled`, `brand`, `outline`, `subtle`, `destructive`. Supports `pill` and `href` (renders a link). When disabled it stays focusable and is announced as disabled. |
| `<cl-icon-button>` | icon-button | `label` is required. It is the accessible name and the tooltip. |
| `<cl-text-input>` | text-input | Form-associated. Takes `label` and `description` (read out with the field). |
| `<cl-select>` | select | A native select, styled. Give `options` as a property or `<option>` children. |
| `<cl-segmented-control>` | segmented-control | A radio group: arrow keys, Home and End. Put icons in `slot="icon-<value>"`. |
| `<cl-alert>` | alert | Has a brand variant and `layout="banner"`. Add `live` to announce it when it appears. |
| `<cl-badge>`, `<cl-kbd>` | badge, kbd | |

## Use

```html
<link rel="stylesheet" href="node_modules/@clementine-ds/tokens/dist/css/clementine.css" />
<script type="module">import '@clementine-ds/elements';</script>

<cl-button variant="brand" pill>Start</cl-button>
```

- **Brands:** load `noodle.css` (or your own `brands/<name>.json`, built with `pnpm tokens:css`) instead of `clementine.css`.
- **Themes:** set `data-theme="light"` or `"dark"` on `<html>` to fix the theme. Leave it off to follow the system setting.
- **Server rendering:** importing during server rendering is safe. Elements register in the browser only.

Size: all elements together with Lit come to about 10 KB gzipped (budget 15 KB). One element on its own is about 7 KB.
React apps: use `@clementine-ds/react`.
