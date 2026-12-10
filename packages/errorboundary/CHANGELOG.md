# Change Log

## 3.0.2

### Patch Changes

- 4796916: Update styled-components to 6.7.0.
- Updated dependencies [4796916]
  - @equinor/fusion-react-styles@3.0.2

## 3.0.1

### Patch Changes

- 05f41d6: Update development dependency versions.
- Updated dependencies [05f41d6]
- Updated dependencies [05f41d6]
  - @equinor/fusion-react-styles@3.0.1
  - @equinor/fusion-react-utils@3.0.8

## 3.0.0

### Major Changes

- 0b9fdfb: Use EDS colour-scheme-aware CSS variables (`var(--eds-color-…)`, and `var(--eds-elevation-low)` for the hanging-garden popover shadow) instead of static colours from the `@equinor/eds-tokens` JavaScript `tokens` object or hard-coded values. Components now follow `data-color-scheme` (light/dark). Spacing and typography sizes still come from `tokens`. The hanging-garden canvas (PIXI) colours remain static.
  
  **Breaking:** Hosts must load `@equinor/eds-tokens/css/variables` directly or through `ThemeProvider` from `@equinor/fusion-react-styles`. Without the stylesheet, the migrated styles no longer have fallback colours.
  
  Ref: equinor/fusion-core-tasks#2755

### Patch Changes

- Updated dependencies [0b9fdfb]
- Updated dependencies [0b9fdfb]
- Updated dependencies [0b9fdfb]
- Updated dependencies [0b9fdfb]
- Updated dependencies [0b9fdfb]
  - @equinor/fusion-react-styles@3.0.0

## 2.0.14

### Patch Changes

- Updated dependencies [d000b0f]
  - @equinor/fusion-react-styles@2.1.11

## 2.0.13

### Patch Changes

- Updated dependencies [e5185f5]
  - @equinor/fusion-react-styles@2.1.10

## 2.0.12

### Patch Changes

- 16b759f: build(deps): bump react-error-boundary from 6.1.5 to 6.1.6
- Updated dependencies [407cb4f]
  - @equinor/fusion-react-styles@2.1.9

## 2.0.11

### Patch Changes

- Updated dependencies [aa34bea]
  - @equinor/fusion-react-styles@2.1.8

## 2.0.10

### Patch Changes

- d0437e6: Upgraded to TypeScript 7.0.2.
- Updated dependencies [d0437e6]
- Updated dependencies [d0437e6]
  - @equinor/fusion-react-styles@2.1.7
  - @equinor/fusion-react-utils@3.0.7

## 2.0.9

### Patch Changes

- 3ee997a: Fix stale internal `workspace:*` dependency versions in published packages. The publish script now resolves
  `workspace:*` to concrete versions from each sibling's on-disk `package.json` before packing, working around a Bun bug
  (oven-sh/bun#18906) where `bun pm pack` used outdated versions from `bun.lock`.
- Updated dependencies [3ee997a]
  - @equinor/fusion-react-styles@2.1.6
  - @equinor/fusion-react-utils@3.0.6

## 2.0.8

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
  - @equinor/fusion-react-styles@2.1.5
  - @equinor/fusion-react-utils@3.0.5

## 2.0.7

### Patch Changes

- 2e87d5f: Patch release to make sure all workspace dependencies are resolved.

  - Make sure all workspace packages have `workspace:*` imports

- Updated dependencies [2e87d5f]
  - @equinor/fusion-react-utils@3.0.4

## 2.0.6

### Patch Changes

- e7c525a: Add display names to various components.

## 2.0.5

### Patch Changes

- 2338333: Bump `styled-components` from 6.4.0 to 6.4.1 — fixes a performance regression in `createGlobalStyle` and updates stale dev-mode error messages.
- 0be8bd4: build(deps): bump @equinor/eds-core-react from 0.45.1 to 2.5.0

  Align peerDependencies with updated eds packages.

- eb99de5: build(deps): bump @equinor/eds-icons from 0.22.0 to 1.4.0

## 2.0.4

### Patch Changes

- 445bd76: Remove sourcemap generation from build output. Published packages no longer ship broken `.js.map` files that referenced missing source files, eliminating console warnings for consumers.
- Updated dependencies [445bd76]
- Updated dependencies [445bd76]
  - @equinor/fusion-react-styles@2.1.2
  - @equinor/fusion-react-utils@3.0.2

## 2.0.3

### Patch Changes

- e942e21: Remove the "ignoreDeprecations" tsconfig property and fix build errors
- Updated dependencies [e942e21]
  - @equinor/fusion-react-styles@2.1.1
  - @equinor/fusion-react-utils@3.0.1

## 2.0.2

### Patch Changes

- e3bea9f: Update `@equinor/eds-tokens@2.2.0` and align peerDependency versions.
- Updated dependencies [e3bea9f]
  - @equinor/fusion-react-styles@2.1.0

## 2.0.1

### Patch Changes

- Updated dependencies [15eacdf]
- Updated dependencies [15eacdf]
  - @equinor/fusion-react-styles@2.0.0

## 2.0.0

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
  - @equinor/fusion-react-styles@1.0.0
  - @equinor/fusion-react-utils@3.0.0

## 1.0.7

### Patch Changes

- 63b7e92: Change to biome linting rules

## 1.0.6

### Patch Changes

- 0ed5abc: Updating to react-error-boundary@6.0.0

## 1.0.5

### Patch Changes

- f989cb4: re-release, no changes

## 1.0.4

### Patch Changes

- 2606cc9: Update eds-core-react deps

## 1.0.3

### Patch Changes

- 9bb2fde: Updating error boundary to be compatible with typescript 5.7

## 1.0.2

### Patch Changes

- 5e10a53: - In the `packages/errorboundary/package.json` file:
  - The dependency `@equinor/fusion-react-icon` with version `^0.3.0` has been removed.
  - In the `packages/icon/README.md` file:
    - The entire content has been replaced with a deprecation notice.
  - In the `storybook/package.json` file:
    - The dependency `@equinor/fusion-react-icon` with version `^0.3.0` has been removed.
  - In the `storybook/src/stories/button/button-link.stories.mdx` file:
    - The line mentioning `@equinor/fusion-react-icon` has been replaced with a reference to using EDS (Equinor Design System) for icons.
  - In the `storybook/src/stories/button/button-link.stories.tsx` file:
    - The import statement for `@equinor/fusion-react-icon` has been replaced with an import statement for `@equinor/fusion-wc-icon`.
  - In the `storybook/src/stories/button/button.stories.tsx` file:
    - The import statement for `@equinor/fusion-react-icon` has been replaced with an import statement for `@equinor/fusion-wc-icon`.
- 13c0ca4: deprecated `@equinor/fusion-react-button`

## 1.0.1

### Patch Changes

- 8f4b910: - In the `packages/errorboundary/package.json` file:
  - The dependency `@equinor/fusion-react-icon` with version `^0.3.0` has been removed.
  - In the `packages/icon/README.md` file:
    - The entire content has been replaced with a deprecation notice.
  - In the `storybook/package.json` file:
    - The dependency `@equinor/fusion-react-icon` with version `^0.3.0` has been removed.
  - In the `storybook/src/stories/button/button-link.stories.mdx` file:
    - The line mentioning `@equinor/fusion-react-icon` has been replaced with a reference to using EDS (Equinor Design System) for icons.
  - In the `storybook/src/stories/button/button-link.stories.tsx` file:
    - The import statement for `@equinor/fusion-react-icon` has been replaced with an import statement for `@equinor/fusion-wc-icon`.
  - In the `storybook/src/stories/button/button.stories.tsx` file:
    - The import statement for `@equinor/fusion-react-icon` has been replaced with an import statement for `@equinor/fusion-wc-icon`.

## 1.0.0

### Major Changes

- 402ba2a8: aligned package with `react-error-boundary`

## 0.2.0

### Minor Changes

- 60e68683: change package manager from NPM to PNPM

  only code refactor, but deps and peer-deps might change and cause unexpected changes

### Patch Changes

- Updated dependencies [60e68683]
- Updated dependencies [60e68683]
  - @equinor/fusion-react-button@0.9.0
  - @equinor/fusion-react-styles@0.6.0
  - @equinor/fusion-react-utils@2.1.0
  - @equinor/fusion-react-icon@0.3.0

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.1.9](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-errorboundary@0.1.8...@equinor/fusion-react-errorboundary@0.1.9) (2023-10-03)

**Note:** Version bump only for package @equinor/fusion-react-errorboundary

## 0.1.8 (2023-09-29)

**Note:** Version bump only for package @equinor/fusion-react-errorboundary

## 0.1.7 (2023-09-21)

**Note:** Version bump only for package @equinor/fusion-react-errorboundary

## 0.1.6 (2023-09-18)

### Bug Fixes

- **react-components:** lint warnings ([959adb4](https://github.com/equinor/fusion-react-components/commit/959adb4f470016f3873733ad60a9317023d3b5a1))

## [0.1.5](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-errorboundary@0.1.4...@equinor/fusion-react-errorboundary@0.1.5) (2023-08-15)

**Note:** Version bump only for package @equinor/fusion-react-errorboundary

## 0.1.4 (2023-08-15)

**Note:** Version bump only for package @equinor/fusion-react-errorboundary

## 0.1.3 (2023-07-13)

**Note:** Version bump only for package @equinor/fusion-react-errorboundary

## 0.1.2 (2023-07-12)

**Note:** Version bump only for package @equinor/fusion-react-errorboundary

## [0.1.1](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-errorboundary@0.1.0...@equinor/fusion-react-errorboundary@0.1.1) (2023-06-16)

**Note:** Version bump only for package @equinor/fusion-react-errorboundary

# 0.1.0 (2023-05-25)

### Features

- **errorboundary:** adding component ([888219b](https://github.com/equinor/fusion-react-components/commit/888219b2014833ea68fa79d403c6a73ac13be0ce))
- **errorboundary:** exporting types ([fb97da1](https://github.com/equinor/fusion-react-components/commit/fb97da19604b0a3a103469e40765914661611c02))
