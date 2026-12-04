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

## 1.0.7

### Patch Changes

- d0437e6: Upgraded to TypeScript 7.0.2.
- Updated dependencies [d0437e6]
  - @equinor/fusion-react-utils@3.0.7

## 1.0.6

### Patch Changes

- 3ee997a: Fix stale internal `workspace:*` dependency versions in published packages. The publish script now resolves
  `workspace:*` to concrete versions from each sibling's on-disk `package.json` before packing, working around a Bun bug
  (oven-sh/bun#18906) where `bun pm pack` used outdated versions from `bun.lock`.
- Updated dependencies [3ee997a]
  - @equinor/fusion-react-utils@3.0.6

## 1.0.5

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

## 1.0.4

### Patch Changes

- 2e87d5f: Patch release to make sure all workspace dependencies are resolved.

  - Make sure all workspace packages have `workspace:*` imports

- Updated dependencies [2e87d5f]
  - @equinor/fusion-react-utils@3.0.4

## 1.0.3

### Patch Changes

- 5906962: Fix Storybook docs component names in production

  When Storybook is built for production, code examples now keep readable component names instead of showing generic values like `<no />`.

  This combines two fixes:
  - React wrapper components created with `createComponent(...)` now set explicit `displayName` values across packages so runtime JSX serialization uses meaningful names.
  - Storybook Vite production build sets `esbuild.keepNames: true` to ensure function and class names are preserved during minification (removing the need for a separate Terser configuration).

  Fixes [#836](https://github.com/equinor/fusion/issues/836)

## 1.0.2

### Patch Changes

- 445bd76: Remove sourcemap generation from build output. Published packages no longer ship broken `.js.map` files that referenced missing source files, eliminating console warnings for consumers.
- 445bd76: Update `@equinor/fusion-wc-*` dependencies to latest versions which no longer ship broken sourcemaps.
- Updated dependencies [445bd76]
  - @equinor/fusion-react-utils@3.0.2

## 1.0.1

### Patch Changes

- e942e21: Remove the "ignoreDeprecations" tsconfig property and fix build errors
- Updated dependencies [e942e21]
  - @equinor/fusion-react-utils@3.0.1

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

## 0.6.5

### Patch Changes

- 63b7e92: Change to biome linting rules

## 0.6.4

### Patch Changes

- f989cb4: re-release, no changes

## 0.6.3

### Patch Changes

- 0d6c000: update wc-components to latest

## 0.6.2

### Patch Changes

- 1e9192e: update fusion-wc-searchable-dropdown and fusion-wc-textarea deps

## 0.6.1

### Patch Changes

- 754204ef: build(deps): bump @equinor/fusion-wc-textarea from 0.4.22 to 1.1.0

## 0.6.0

### Minor Changes

- 60e68683: change package manager from NPM to PNPM

  only code refactor, but deps and peer-deps might change and cause unexpected changes

### Patch Changes

- Updated dependencies [60e68683]
  - @equinor/fusion-react-utils@2.1.0

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 0.5.16 (2023-09-18)

**Note:** Version bump only for package @equinor/fusion-react-textarea

## 0.5.15 (2022-11-21)

**Note:** Version bump only for package @equinor/fusion-react-textarea

## [0.5.14](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-textarea@0.5.13...@equinor/fusion-react-textarea@0.5.14) (2022-06-29)

**Note:** Version bump only for package @equinor/fusion-react-textarea

## [0.5.13](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-textarea@0.5.12...@equinor/fusion-react-textarea@0.5.13) (2022-06-15)

**Note:** Version bump only for package @equinor/fusion-react-textarea

## [0.5.12](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-textarea@0.5.11...@equinor/fusion-react-textarea@0.5.12) (2022-06-14)

**Note:** Version bump only for package @equinor/fusion-react-textarea

## 0.5.11 (2022-05-31)

### Bug Fixes

- **textarea:** add charCounter prop ([dbf76de](https://github.com/equinor/fusion-react-components/commit/dbf76dea811b1a5ddbc71b91d0ec17a0700e6e82))

## [0.5.10](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-textarea@0.5.9...@equinor/fusion-react-textarea@0.5.10) (2022-04-19)

**Note:** Version bump only for package @equinor/fusion-react-textarea

## 0.5.9 (2022-04-13)

**Note:** Version bump only for package @equinor/fusion-react-textarea

## 0.5.8 (2022-02-21)

**Note:** Version bump only for package @equinor/fusion-react-textarea

## [0.5.7](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-textarea@0.5.6...@equinor/fusion-react-textarea@0.5.7) (2022-02-11)

**Note:** Version bump only for package @equinor/fusion-react-textarea

## 0.5.6 (2022-02-08)

**Note:** Version bump only for package @equinor/fusion-react-textarea

## 0.5.5 (2021-11-23)

**Note:** Version bump only for package @equinor/fusion-react-textarea

## [0.5.4](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-textarea@0.5.3...@equinor/fusion-react-textarea@0.5.4) (2021-11-02)

**Note:** Version bump only for package @equinor/fusion-react-textarea

## [0.5.3](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-textarea@0.5.2...@equinor/fusion-react-textarea@0.5.3) (2021-10-29)

### Bug Fixes

- updated packages ([4298c77](https://github.com/equinor/fusion-react-components/commit/4298c778c4c5385398a92d8b71feee3b17ba64c0))

## 0.5.2 (2021-10-29)

**Note:** Version bump only for package @equinor/fusion-react-textarea

## 0.5.1 (2021-10-13)

**Note:** Version bump only for package @equinor/fusion-react-textarea

# [0.5.0](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-textarea@0.4.2...@equinor/fusion-react-textarea@0.5.0) (2021-10-05)

### Features

- **textarea:** create wrapper for element ([0353d0b](https://github.com/equinor/fusion-react-components/commit/0353d0bf7aef2647698f819dd927350c3bd25848))

## 0.4.2 (2021-09-30)

**Note:** Version bump only for package @equinor/fusion-react-textarea

## [0.4.1](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-textarea@0.4.0...@equinor/fusion-react-textarea@0.4.1) (2021-09-27)

### Bug Fixes

- update to lit create element method ([ec68c08](https://github.com/equinor/fusion-react-components/commit/ec68c08d5cbcba43a1b8ca064cccc73662f17421))

# [0.4.0](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-textarea@0.3.2...@equinor/fusion-react-textarea@0.4.0) (2021-09-23)

### Features

- **textarea:** expose validation ([99a8842](https://github.com/equinor/fusion-react-components/commit/99a88423d79829f7e499d3d8a3f5ec1be105adb3))

## 0.3.2 (2021-09-16)

**Note:** Version bump only for package @equinor/fusion-react-textarea

## 0.3.1 (2021-09-07)

**Note:** Version bump only for package @equinor/fusion-react-textarea

# 0.3.0 (2021-09-07)

### Bug Fixes

- fix exports and deps ([b614834](https://github.com/equinor/fusion-react-components/commit/b614834c32db4fbb9b06407e53557109128ec95b))

### Features

- update doc and include readme ([04b2544](https://github.com/equinor/fusion-react-components/commit/04b25443398507b35c3b88bf90a26d56c5b1c460))

## 0.2.5 (2021-08-16)

**Note:** Version bump only for package @equinor/fusion-react-textarea

## 0.2.4 (2021-08-16)

**Note:** Version bump only for package @equinor/fusion-react-textarea

## [0.2.3](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-textarea@0.2.2...@equinor/fusion-react-textarea@0.2.3) (2021-08-05)

**Note:** Version bump only for package @equinor/fusion-react-textarea

## 0.2.2 (2021-08-03)

### Bug Fixes

- fixed typing, readme and updated packages ([fbaf25f](https://github.com/equinor/fusion-react-components/commit/fbaf25f7539d349c5f0fb3bd3a1a22b2b055b754))

## 0.2.1 (2021-07-20)

**Note:** Version bump only for package @equinor/fusion-react-textarea

# 0.2.0 (2021-07-07)

### Bug Fixes

- fixed readme ([4600f39](https://github.com/equinor/fusion-react-components/commit/4600f3918add9940729328c19396000b5da1e870))

### Features

- added text area component ([f245775](https://github.com/equinor/fusion-react-components/commit/f245775348b06a5a5095a719a5b8540411a94567))
