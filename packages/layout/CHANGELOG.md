# @equinor/fusion-react-layout

## 1.0.1

### Patch Changes

- 05f41d6: Update development dependency versions.
- Updated dependencies [05f41d6]
  - @equinor/fusion-react-utils@3.0.8

## 1.0.0

### Major Changes

- 0b9fdfb: Depend on the colour-scheme-aware major versions of the Fusion web components, so they follow light and dark mode.
  
  - `@equinor/fusion-wc-theme` 2: `<fwc-theme>` no longer forces light mode and follows the document `data-color-scheme`.
  - `@equinor/fusion-wc-avatar` 4, `-chip` 2, `-list` 2, `-markdown` 2, `-page` 1, `-people` 3, `-person` 4, `-searchable-dropdown` 5, `-skeleton` 3 and `-textarea` 2 use EDS CSS colour variables without fallbacks.
  
  **Breaking:** the web components no longer carry fallback colours, so the host must load the `@equinor/eds-tokens` 2.x CSS variables (`@equinor/eds-tokens/css/variables`). `ThemeProvider` from `@equinor/fusion-react-styles` does this. Without it, the components render without colours. `ThemeProvider` and `<fwc-theme>` also stop forcing light mode and follow the document colour scheme; set `data-color-scheme="light"` on `<html>`, or `colorScheme="light"` on `ThemeProvider`, to keep the previous look.
  
  Ref: equinor/fusion-core-tasks#2755

## 0.1.5

### Patch Changes

- 033c69f: Declare the utils workspace dependency used by Page props so consumers receive the required package and workspace builds account for the dependency.

## 0.1.4

### Patch Changes

- e5185f5: Raise `@equinor/fusion-wc-*` dependencies to releases requiring `@equinor/fusion-web-theme` `^0.1.12`, which temporarily keeps native browser controls in light mode.
  
  Ref: equinor/fusion-core-tasks#2120

## 0.1.3

### Patch Changes

- a094571: Rename the layout and page web component tags to their `fwc-app-*` names and update the underlying web component dependencies.

## 0.1.2

### Patch Changes

- 934e52c: Forward props from `Page` and its compound slot components to their underlying elements.
  
  Update the underlying layout and page web components to constrain content to the available height, preventing nested content from expanding the viewport and allowing main content to scroll correctly.

## 0.1.1

### Patch Changes

- d0437e6: Upgraded to TypeScript 7.0.2.

## 0.1.0

### Minor Changes

- 060f792: Add React layout and page components for Fusion applications.

  - Exposes slot-based `Layout` and `Page` wrappers backed by Fusion web components.
