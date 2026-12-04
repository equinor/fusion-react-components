# Change Log

## 1.0.9

### Patch Changes

- 05f41d6: Update development dependency versions.
- Updated dependencies [05f41d6]
  - @equinor/fusion-react-utils@3.0.8

## 1.0.8

### Patch Changes

- e5185f5: Raise `@equinor/fusion-wc-*` dependencies to releases requiring `@equinor/fusion-web-theme` `^0.1.12`, which temporarily keeps native browser controls in light mode.
  
  Ref: equinor/fusion-core-tasks#2120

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

## 0.5.4

### Patch Changes

- 63b7e92: Change to biome linting rules

## 0.5.3

### Patch Changes

- f989cb4: re-release, no changes

## 0.5.2

### Patch Changes

- 0d6c000: update wc-components to latest

## 0.5.1

### Patch Changes

- 54453cb6: build(deps): bump @equinor/fusion-wc-date from 0.2.29 to 1.1.0

## 0.5.0

### Minor Changes

- 60e68683: change package manager from NPM to PNPM

  only code refactor, but deps and peer-deps might change and cause unexpected changes

### Patch Changes

- Updated dependencies [60e68683]
  - @equinor/fusion-react-utils@2.1.0

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 0.4.16 (2023-09-18)

### Bug Fixes

- **react-components:** lint warnings ([959adb4](https://github.com/equinor/fusion-react-components/commit/959adb4f470016f3873733ad60a9317023d3b5a1))

## 0.4.15 (2022-11-21)

**Note:** Version bump only for package @equinor/fusion-react-date

## [0.4.14](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-date@0.4.13...@equinor/fusion-react-date@0.4.14) (2022-06-29)

**Note:** Version bump only for package @equinor/fusion-react-date

## [0.4.13](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-date@0.4.12...@equinor/fusion-react-date@0.4.13) (2022-06-15)

**Note:** Version bump only for package @equinor/fusion-react-date

## 0.4.12 (2022-06-14)

**Note:** Version bump only for package @equinor/fusion-react-date

## [0.4.11](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-date@0.4.10...@equinor/fusion-react-date@0.4.11) (2022-04-19)

**Note:** Version bump only for package @equinor/fusion-react-date

## 0.4.10 (2022-04-13)

**Note:** Version bump only for package @equinor/fusion-react-date

## 0.4.9 (2022-02-21)

**Note:** Version bump only for package @equinor/fusion-react-date

## [0.4.8](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-date@0.4.7...@equinor/fusion-react-date@0.4.8) (2022-02-11)

**Note:** Version bump only for package @equinor/fusion-react-date

## 0.4.7 (2022-02-08)

**Note:** Version bump only for package @equinor/fusion-react-date

## 0.4.6 (2021-11-23)

**Note:** Version bump only for package @equinor/fusion-react-date

## [0.4.5](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-date@0.4.4...@equinor/fusion-react-date@0.4.5) (2021-11-02)

**Note:** Version bump only for package @equinor/fusion-react-date

## [0.4.4](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-date@0.4.3...@equinor/fusion-react-date@0.4.4) (2021-10-29)

### Bug Fixes

- updated packages ([4298c77](https://github.com/equinor/fusion-react-components/commit/4298c778c4c5385398a92d8b71feee3b17ba64c0))

## 0.4.3 (2021-10-29)

**Note:** Version bump only for package @equinor/fusion-react-date

## [0.4.2](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-date@0.4.1...@equinor/fusion-react-date@0.4.2) (2021-10-29)

**Note:** Version bump only for package @equinor/fusion-react-date

## [0.4.1](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-date@0.4.0...@equinor/fusion-react-date@0.4.1) (2021-10-29)

**Note:** Version bump only for package @equinor/fusion-react-date

# 0.4.0 (2021-10-28)

### Features

- **date:** use internal element builder ([e0a3ac7](https://github.com/equinor/fusion-react-components/commit/e0a3ac790b143c658e697af8e010be7c417308a5))

## 0.3.8 (2021-10-13)

**Note:** Version bump only for package @equinor/fusion-react-date

## [0.3.7](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-date@0.3.6...@equinor/fusion-react-date@0.3.7) (2021-10-05)

**Note:** Version bump only for package @equinor/fusion-react-date

## 0.3.6 (2021-09-30)

**Note:** Version bump only for package @equinor/fusion-react-date

## [0.3.5](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-date@0.3.4...@equinor/fusion-react-date@0.3.5) (2021-09-27)

### Bug Fixes

- update to lit create element method ([ec68c08](https://github.com/equinor/fusion-react-components/commit/ec68c08d5cbcba43a1b8ca064cccc73662f17421))

## [0.3.4](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-date@0.3.3...@equinor/fusion-react-date@0.3.4) (2021-09-23)

**Note:** Version bump only for package @equinor/fusion-react-date

## 0.3.3 (2021-09-16)

**Note:** Version bump only for package @equinor/fusion-react-date

## 0.3.2 (2021-09-10)

**Note:** Version bump only for package @equinor/fusion-react-date

## 0.3.1 (2021-09-07)

**Note:** Version bump only for package @equinor/fusion-react-date

# 0.3.0 (2021-09-07)

### Bug Fixes

- fix exports and deps ([b614834](https://github.com/equinor/fusion-react-components/commit/b614834c32db4fbb9b06407e53557109128ec95b))

### Features

- update doc and include readme ([04b2544](https://github.com/equinor/fusion-react-components/commit/04b25443398507b35c3b88bf90a26d56c5b1c460))

# 0.2.0 (2021-08-16)

### Bug Fixes

- import of react utils ([c9f852a](https://github.com/equinor/fusion-react-components/commit/c9f852a3738bfd902298a6fefd9fa30ee90e8b80))

### Features

- added date component ([b32b637](https://github.com/equinor/fusion-react-components/commit/b32b637bfe0aee74db1b372a28b73dea821e7d35))
