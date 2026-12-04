# Change Log

## 2.0.1

### Patch Changes

- 05f41d6: Update development dependency versions.
- Updated dependencies [05f41d6]
  - @equinor/fusion-react-utils@3.0.8

## 2.0.0

### Major Changes

- 0b9fdfb: Depend on the colour-scheme-aware major versions of the Fusion web components, so they follow light and dark mode.
  
  - `@equinor/fusion-wc-theme` 2: `<fwc-theme>` no longer forces light mode and follows the document `data-color-scheme`.
  - `@equinor/fusion-wc-avatar` 4, `-chip` 2, `-list` 2, `-markdown` 2, `-page` 1, `-people` 3, `-person` 4, `-searchable-dropdown` 5, `-skeleton` 3 and `-textarea` 2 use EDS CSS colour variables without fallbacks.
  
  **Breaking:** the web components no longer carry fallback colours, so the host must load the `@equinor/eds-tokens` 2.x CSS variables (`@equinor/eds-tokens/css/variables`). `ThemeProvider` from `@equinor/fusion-react-styles` does this. Without it, the components render without colours. `ThemeProvider` and `<fwc-theme>` also stop forcing light mode and follow the document colour scheme; set `data-color-scheme="light"` on `<html>`, or `colorScheme="light"` on `ThemeProvider`, to keep the previous look.
  
  Ref: equinor/fusion-core-tasks#2755

## 1.0.9

### Patch Changes

- e5185f5: Raise `@equinor/fusion-wc-*` dependencies to releases requiring `@equinor/fusion-web-theme` `^0.1.12`, which temporarily keeps native browser controls in light mode.
  
  Ref: equinor/fusion-core-tasks#2120

## 1.0.8

### Patch Changes

- d0437e6: Upgraded to TypeScript 7.0.2.
- Updated dependencies [d0437e6]
  - @equinor/fusion-react-utils@3.0.7

## 1.0.7

### Patch Changes

- 3ee997a: Fix stale internal `workspace:*` dependency versions in published packages. The publish script now resolves
  `workspace:*` to concrete versions from each sibling's on-disk `package.json` before packing, working around a Bun bug
  (oven-sh/bun#18906) where `bun pm pack` used outdated versions from `bun.lock`.
- Updated dependencies [3ee997a]
  - @equinor/fusion-react-utils@3.0.6

## 1.0.6

### Patch Changes

- 3197bf7: Fix stale internal `workspace:*` dependency versions in published packages.

  Previously published tarballs pinned outdated versions of sibling workspace
  packages (for example, `@equinor/fusion-react-person` resolving to an old
  `@equinor/fusion-react-utils`, and `@equinor/fusion-react-components` resolving
  to an old `@equinor/fusion-react-person`). This happened because `bun pm pack`
  substitutes `workspace:*` ranges using the versions recorded in `bun.lock`, but
  the lockfile was not refreshed after `changeset version` bumped package
  versions, so the lockfile drifted out of sync with the actual package versions.

  This release republishes all packages so their `workspace:*` dependencies are
  resolved to the correct, current versions. The release workflow now refreshes
  and commits `bun.lock` during the version step (`changeset version && bun
install`), preventing this drift from recurring.

- Updated dependencies [3197bf7]
  - @equinor/fusion-react-utils@3.0.5

## 1.0.5

### Patch Changes

- 2e87d5f: Patch release to make sure all workspace dependencies are resolved.

  - Make sure all workspace packages have `workspace:*` imports

- Updated dependencies [2e87d5f]
  - @equinor/fusion-react-utils@3.0.4

## 1.0.4

### Patch Changes

- 5906962: Fix Storybook docs component names in production

  When Storybook is built for production, code examples now keep readable component names instead of showing generic values like `<no />`.

  This combines two fixes:
  - React wrapper components created with `createComponent(...)` now set explicit `displayName` values across packages so runtime JSX serialization uses meaningful names.
  - Storybook Vite production build sets `esbuild.keepNames: true` to ensure function and class names are preserved during minification (removing the need for a separate Terser configuration).

  Fixes [#836](https://github.com/equinor/fusion/issues/836)

## 1.0.3

### Patch Changes

- 445bd76: Remove sourcemap generation from build output. Published packages no longer ship broken `.js.map` files that referenced missing source files, eliminating console warnings for consumers.
- 445bd76: Update `@equinor/fusion-wc-*` dependencies to latest versions which no longer ship broken sourcemaps.
- Updated dependencies [445bd76]
  - @equinor/fusion-react-utils@3.0.2

## 1.0.2

### Patch Changes

- e942e21: Remove the "ignoreDeprecations" tsconfig property and fix build errors
- Updated dependencies [e942e21]
  - @equinor/fusion-react-utils@3.0.1

## 1.0.1

### Patch Changes

- 0899961: Bump @equinor/fusion-wc-markdown to 1.5.1

## 1.0.0

### Major Changes

- fbc8188: React 19 compatibility fixes
  - Fixed TypeScript errors related to React 19 type changes
  - Updated `useRef` calls to provide initial values when type is explicitly specified
  - Fixed `HTMLDivElement` type usage to use `Partial<HTMLAttributes<HTMLDivElement>>`
  - Fixed `useFilterSelection` observable type handling for `Set<T>` return type
  - Added proper type annotations for web components
  - Updated component prop types to be compatible with React 19's stricter type checking

  Reference https://github.com/equinor/fusion/issues/696

  Devops: AB#65644

  Thanks to @AndreasPrestHammer for reporting this issue!

### Patch Changes

- Updated dependencies [fbc8188]
  - @equinor/fusion-react-utils@3.0.0

## 0.3.6

### Patch Changes

- ed0434d: Update web-component markdown to 1.3.2

## 0.3.5

### Patch Changes

- 63b7e92: Change to biome linting rules

## 0.3.4

### Patch Changes

- f989cb4: re-release, no changes

## 0.3.3

### Patch Changes

- 0d6c000: update wc-components to latest

## 0.3.2

### Patch Changes

- d07f10a: - Exported various components and types from different files.
  - Updated exports to use the `type` keyword for certain types.

## 0.3.1

### Patch Changes

- 8eba21f5: build(deps): bump @equinor/fusion-wc-markdown from 0.3.6 to 1.2.0

## 0.3.0

### Minor Changes

- 60e68683: change package manager from NPM to PNPM

  only code refactor, but deps and peer-deps might change and cause unexpected changes

### Patch Changes

- 60e68683: fixed missing dependencies
- Updated dependencies [60e68683]
  - @equinor/fusion-react-utils@2.1.0

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# 0.2.0 (2023-09-26)

### Features

- **markdown:** add markdown-viewer ([bc13da3](https://github.com/equinor/fusion-react-components/commit/bc13da3dff9724bf19d9f7a5956e716914b8154a)), closes [#716](https://github.com/equinor/fusion-react-components/issues/716)

## 0.1.2 (2023-09-18)

### Bug Fixes

- **react-components:** lint warnings ([959adb4](https://github.com/equinor/fusion-react-components/commit/959adb4f470016f3873733ad60a9317023d3b5a1))

## 0.1.1 (2023-07-12)

### Bug Fixes

- **markdown-editor:** onInput event ([ca641a5](https://github.com/equinor/fusion-react-components/commit/ca641a5b6ddc62cf1b3a3119cfae9d9e7e50f200))

# 0.1.0 (2023-03-28)

### Bug Fixes

- **react-components:** readme ([47a3886](https://github.com/equinor/fusion-react-components/commit/47a3886cdce49a7a4823a46dfe31e03939d168d5))

### Features

- **markdown:** markdown-editor component ([7d700f8](https://github.com/equinor/fusion-react-components/commit/7d700f8f26b92a27e8c2da451f08591b63bb73e9))
