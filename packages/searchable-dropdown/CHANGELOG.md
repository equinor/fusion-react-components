# Change Log

## 3.0.1

### Patch Changes

- 05f41d6: Update development dependency versions.
- Updated dependencies [05f41d6]
  - @equinor/fusion-react-utils@3.0.8

## 3.0.0

### Major Changes

- 0b9fdfb: Depend on the colour-scheme-aware major versions of the Fusion web components, so they follow light and dark mode.
  
  - `@equinor/fusion-wc-theme` 2: `<fwc-theme>` no longer forces light mode and follows the document `data-color-scheme`.
  - `@equinor/fusion-wc-avatar` 4, `-chip` 2, `-list` 2, `-markdown` 2, `-page` 1, `-people` 3, `-person` 4, `-searchable-dropdown` 5, `-skeleton` 3 and `-textarea` 2 use EDS CSS colour variables without fallbacks.
  
  **Breaking:** the web components no longer carry fallback colours, so the host must load the `@equinor/eds-tokens` 2.x CSS variables (`@equinor/eds-tokens/css/variables`). `ThemeProvider` from `@equinor/fusion-react-styles` does this. Without it, the components render without colours. `ThemeProvider` and `<fwc-theme>` also stop forcing light mode and follow the document colour scheme; set `data-color-scheme="light"` on `<html>`, or `colorScheme="light"` on `ThemeProvider`, to keep the previous look.
  
  Ref: equinor/fusion-core-tasks#2755

### Patch Changes

- 0b9fdfb: Theme the Material (MWC) internals of `fwc-select`, `fwc-searchable-dropdown` and the context selector with EDS colour variables, so they follow light and dark mode.
  
  - `@equinor/fusion-web-theme` exports `mdcColorSchemeVariables` and `mdcColorVariables`, which map the `--mdc-theme-text-*`, `--mdc-select-*` and `--mdc-checkbox-*` properties to `--eds-color-*` variables.
  - `ThemeProvider` from `@equinor/fusion-react-styles` declares them on `:root`, on every `[data-color-scheme]` element and on `fwc-theme`, which covers `fwc-select` app-wide.
  - `Dropdown` and `SearchableDropdown` add them to `fwc-searchable-dropdown`, so the list text, section titles, icons and check boxes are themed outside a `ThemeProvider` too. The context selector inherits this.
- Updated dependencies [0b9fdfb]
- Updated dependencies [0b9fdfb]
  - @equinor/fusion-web-theme@0.2.0

## 2.0.9

### Patch Changes

- e5185f5: Raise `@equinor/fusion-wc-*` dependencies to releases requiring `@equinor/fusion-web-theme` `^0.1.12`, which temporarily keeps native browser controls in light mode.
  
  Ref: equinor/fusion-core-tasks#2120

## 2.0.8

### Patch Changes

- d0437e6: Upgraded to TypeScript 7.0.2.
- Updated dependencies [d0437e6]
  - @equinor/fusion-react-utils@3.0.7

## 2.0.7

### Patch Changes

- 3ee997a: Fix stale internal `workspace:*` dependency versions in published packages. The publish script now resolves
  `workspace:*` to concrete versions from each sibling's on-disk `package.json` before packing, working around a Bun bug
  (oven-sh/bun#18906) where `bun pm pack` used outdated versions from `bun.lock`.
- Updated dependencies [3ee997a]
  - @equinor/fusion-react-utils@3.0.6

## 2.0.6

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

## 2.0.5

### Patch Changes

- 2e87d5f: Patch release to make sure all workspace dependencies are resolved.

  - Make sure all workspace packages have `workspace:*` imports

- Updated dependencies [2e87d5f]
  - @equinor/fusion-react-utils@3.0.4

## 2.0.4

### Patch Changes

- e7c525a: Add display names to various components.

## 2.0.3

### Patch Changes

- 5906962: Fix Storybook docs component names in production

  When Storybook is built for production, code examples now keep readable component names instead of showing generic values like `<no />`.

  This combines two fixes:
  - React wrapper components created with `createComponent(...)` now set explicit `displayName` values across packages so runtime JSX serialization uses meaningful names.
  - Storybook Vite production build sets `esbuild.keepNames: true` to ensure function and class names are preserved during minification (removing the need for a separate Terser configuration).

  Fixes [#836](https://github.com/equinor/fusion/issues/836)

## 2.0.2

### Patch Changes

- 445bd76: Remove sourcemap generation from build output. Published packages no longer ship broken `.js.map` files that referenced missing source files, eliminating console warnings for consumers.
- 445bd76: Update `@equinor/fusion-wc-*` dependencies to latest versions which no longer ship broken sourcemaps.
- Updated dependencies [445bd76]
  - @equinor/fusion-react-utils@3.0.2

## 2.0.1

### Patch Changes

- e942e21: Remove the "ignoreDeprecations" tsconfig property and fix build errors
- Updated dependencies [e942e21]
  - @equinor/fusion-react-utils@3.0.1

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
  - @equinor/fusion-react-utils@3.0.0

## 1.0.6

### Patch Changes

- 9c550a5: Update deps of `@equinor/fusion-wc-searchable-dropdown@4.0.5`

## 1.0.5

### Patch Changes

- 63b7e92: Change to biome linting rules

## 1.0.4

### Patch Changes

- c4c7db2: Update deps @equinor/fusion-wc-searchable-dropdown to 4.0.3

## 1.0.3

### Patch Changes

- f989cb4: re-release, no changes

## 1.0.2

### Patch Changes

- 0d6c000: update wc-components to latest

## 1.0.1

### Patch Changes

- 1e9192e: update fusion-wc-searchable-dropdown and fusion-wc-textarea deps

## 1.0.0

### Major Changes

- e277474: Implementing fixes from searchable-dropdown web component release [44aa0a8](https://github.com/equinor/fusion-web-components/commit/44aa0a8b744e873e19ee6fa9e92da0bd8c3031d8)

  This fixes multiple selections in searchable-dropdown and adding support for using html as meta icons in the result set.

  also fixes using attribute `selectedId` as preselected id, works best with initialItems from resolver.

  Updating to major version to make sure nothing in production brakes.

## 0.5.2

### Patch Changes

- 498d186: Maintenace, update of web component and other dependencies, to make disabled and error list item visible again

## 0.5.1

### Patch Changes

- d07f10a: - Exported various components and types from different files.
  - Updated exports to use the `type` keyword for certain types.

## 0.5.0

### Minor Changes

- 388302a: bump @equinor/fusion-wc-searchable-dropdown to 3.7.0 + update storybook

## 0.4.4

### Patch Changes

- 978356af: Bumping webcomponent to improve click outside

## 0.4.3

### Patch Changes

- ee674c9f: Updating fwc-searchable-dropdown dependency in context-selector and searchabledropdown

## 0.4.2

### Patch Changes

- 02771113: SearchableDropdown - dependencies update

## 0.4.1

### Patch Changes

- f390acb7: Web component update

## 0.4.0

### Minor Changes

- 60e68683: change package manager from NPM to PNPM

  only code refactor, but deps and peer-deps might change and cause unexpected changes

### Patch Changes

- Updated dependencies [60e68683]
  - @equinor/fusion-react-utils@2.1.0

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.3.7](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-searchable-dropdown@0.3.6...@equinor/fusion-react-searchable-dropdown@0.3.7) (2023-10-03)

**Note:** Version bump only for package @equinor/fusion-react-searchable-dropdown

## 0.3.6 (2023-09-29)

**Note:** Version bump only for package @equinor/fusion-react-searchable-dropdown

## 0.3.5 (2023-09-18)

### Bug Fixes

- **react-components:** lint warnings ([959adb4](https://github.com/equinor/fusion-react-components/commit/959adb4f470016f3873733ad60a9317023d3b5a1))

## [0.3.4](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-searchable-dropdown@0.3.3...@equinor/fusion-react-searchable-dropdown@0.3.4) (2023-02-24)

**Note:** Version bump only for package @equinor/fusion-react-searchable-dropdown

## [0.3.3](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-searchable-dropdown@0.3.2...@equinor/fusion-react-searchable-dropdown@0.3.3) (2023-02-14)

**Note:** Version bump only for package @equinor/fusion-react-searchable-dropdown

## [0.3.2](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-searchable-dropdown@0.3.1...@equinor/fusion-react-searchable-dropdown@0.3.2) (2023-02-10)

### Bug Fixes

- **searchable-dropdown:** type exports and stories ([e0f2e92](https://github.com/equinor/fusion-react-components/commit/e0f2e92d4513cc542ce38f1b7ae0eb0f3bbb9636))

## 0.3.1 (2023-02-07)

### Bug Fixes

- **searchable-dropdown:** expose SearchableDropdown ([a81fa87](https://github.com/equinor/fusion-react-components/commit/a81fa87afdffd0dcc76652743f87d7191d6a8eb0))

# 0.3.0 (2023-01-19)

### Features

- **searchabledropdown:** extracting property autofocus from fwc ([72d75a2](https://github.com/equinor/fusion-react-components/commit/72d75a2738dd21ea4bd134ae8fc30b89336d7566))

# [0.2.0](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-searchable-dropdown@0.1.8...@equinor/fusion-react-searchable-dropdown@0.2.0) (2022-12-13)

### Features

- **contextselector:** splitting comp to provider an element ([ef5eeca](https://github.com/equinor/fusion-react-components/commit/ef5eeca2dc5fb76c670e1d1fd089c56d36466e82))

## [0.1.8](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-searchable-dropdown@0.1.7...@equinor/fusion-react-searchable-dropdown@0.1.8) (2022-12-02)

### Bug Fixes

- **searchabledropdown:** bumping extended webcomponent ([f14e386](https://github.com/equinor/fusion-react-components/commit/f14e38673a1ee48996d6e705a9ab666a0796828f))

## [0.1.7](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-searchable-dropdown@0.1.6...@equinor/fusion-react-searchable-dropdown@0.1.7) (2022-11-29)

### Bug Fixes

- **searchabledropdown:** typehinting for SelectEvent in react ([7b13d22](https://github.com/equinor/fusion-react-components/commit/7b13d22a752c43d54036fc5ac74d5c8a3fbfef52))

## 0.1.6 (2022-11-25)

### Bug Fixes

- **searchable-dropown:** bumping fwc-searchable-dropdown ([1893ebd](https://github.com/equinor/fusion-react-components/commit/1893ebdec7915d13db5a37b4f75d2919ee8b37a4))

## 0.1.5 (2022-11-25)

### Bug Fixes

- **searchabledropdown:** bumping version from webcomponents ([4c95065](https://github.com/equinor/fusion-react-components/commit/4c9506576b02151feedd2d794e9d75c861da7a7a))
- updated contextselector and sdd to match webcomponent and storybook ([24ae5f4](https://github.com/equinor/fusion-react-components/commit/24ae5f4e7ff6468f9a046a9e3d5ea955a2258c1d))

## [0.1.4](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-searchable-dropdown@0.1.3...@equinor/fusion-react-searchable-dropdown@0.1.4) (2022-11-21)

**Note:** Version bump only for package @equinor/fusion-react-searchable-dropdown

## [0.1.3](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-searchable-dropdown@0.1.2...@equinor/fusion-react-searchable-dropdown@0.1.3) (2022-11-14)

**Note:** Version bump only for package @equinor/fusion-react-searchable-dropdown

## [0.1.2](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-searchable-dropdown@0.1.1...@equinor/fusion-react-searchable-dropdown@0.1.2) (2022-11-09)

### Bug Fixes

- updating webcomponent renaming contextsel type ([5c7bf8d](https://github.com/equinor/fusion-react-components/commit/5c7bf8d19535b4448f5cfc57c8317bc3715699df))

## 0.1.1 (2022-11-09)

### Bug Fixes

- **searchable-dropdown:** exporting types and simplifying ([38a208d](https://github.com/equinor/fusion-react-components/commit/38a208dc73ed0a4695b1bf77fa24eec2400766d0))

# 0.1.0 (2022-10-27)

### Features

- **searchabledropdown:** Added component in packages ([281b744](https://github.com/equinor/fusion-react-components/commit/281b7448e09f47c3fa18568bce26d5b32bc4591e))
