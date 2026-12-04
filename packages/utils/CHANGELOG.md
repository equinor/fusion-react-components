# Change Log

## 3.0.8

### Patch Changes

- 05f41d6: Update development dependency versions.

## 3.0.7

### Patch Changes

- d0437e6: Upgraded to TypeScript 7.0.2.

## 3.0.6

### Patch Changes

- 3ee997a: Fix stale internal `workspace:*` dependency versions in published packages. The publish script now resolves
  `workspace:*` to concrete versions from each sibling's on-disk `package.json` before packing, working around a Bun bug
  (oven-sh/bun#18906) where `bun pm pack` used outdated versions from `bun.lock`.

## 3.0.5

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

## 3.0.4

### Patch Changes

- 2e87d5f: Patch release to make sure all workspace dependencies are resolved.

  - Make sure all workspace packages have `workspace:*` imports

## 3.0.3

### Patch Changes

- c2a474d: Updates `date-fns` to 4.4.0.
- fd142b9: Updates `date-fns` to 4.2.1
- 9094cbb: Updates date-fns to 4.3.0.

## 3.0.2

### Patch Changes

- 445bd76: Remove sourcemap generation from build output. Published packages no longer ship broken `.js.map` files that referenced missing source files, eliminating console warnings for consumers.

## 3.0.1

### Patch Changes

- e942e21: Remove the "ignoreDeprecations" tsconfig property and fix build errors

## 3.0.0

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

## 2.2.3

### Patch Changes

- 63b7e92: Change to biome linting rules

## 2.2.2

### Patch Changes

- f989cb4: re-release, no changes

## 2.2.1

### Patch Changes

- bdbd574: fix typing in `create-element`

## 2.2.0

### Minor Changes

- b3c5d1a: changed web-component to react brigde utility to attach before render

## 2.1.2

### Patch Changes

- 6af9c2c: build(deps): bump date-fns from 3.3.1 to 4.1.0

## 2.1.1

### Patch Changes

- fbf66eb: build(deps): bump date-fns from 2.28.0 to 3.2.0

## 2.1.0

### Minor Changes

- 60e68683: change package manager from NPM to PNPM

  only code refactor, but deps and peer-deps might change and cause unexpected changes

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 2.0.5 (2023-09-18)

### Bug Fixes

- **react-components:** lint warnings ([959adb4](https://github.com/equinor/fusion-react-components/commit/959adb4f470016f3873733ad60a9317023d3b5a1))

## 2.0.4 (2022-11-21)

**Note:** Version bump only for package @equinor/fusion-react-utils

## [2.0.3](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-utils@2.0.2...@equinor/fusion-react-utils@2.0.3) (2022-06-29)

**Note:** Version bump only for package @equinor/fusion-react-utils

## [2.0.2](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-utils@2.0.1...@equinor/fusion-react-utils@2.0.2) (2022-06-15)

**Note:** Version bump only for package @equinor/fusion-react-utils

## 2.0.1 (2022-06-14)

### Bug Fixes

- **utils:** fix re-export of react types ([42fcc6d](https://github.com/equinor/fusion-react-components/commit/42fcc6d13393ec5763398b41b6d2a244f41fe787))

# 2.0.0 (2022-04-13)

### Bug Fixes

- add display name ([f7b5174](https://github.com/equinor/fusion-react-components/commit/f7b51740982a3c905c728208f206f8e4ed751107))

### BREAKING CHANGES

- change of mapping when creating elements

## 1.2.6 (2022-02-08)

**Note:** Version bump only for package @equinor/fusion-react-utils

## 1.2.5 (2021-11-23)

**Note:** Version bump only for package @equinor/fusion-react-utils

## [1.2.4](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-utils@1.2.3...@equinor/fusion-react-utils@1.2.4) (2021-11-02)

### Bug Fixes

- **util:** export shallow-equal ([518bbe4](https://github.com/equinor/fusion-react-components/commit/518bbe4617142dec2387da26e4b2cbb0a1ab8768))

## [1.2.3](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-utils@1.2.2...@equinor/fusion-react-utils@1.2.3) (2021-10-29)

### Bug Fixes

- updated packages ([4298c77](https://github.com/equinor/fusion-react-components/commit/4298c778c4c5385398a92d8b71feee3b17ba64c0))

## 1.2.2 (2021-10-29)

**Note:** Version bump only for package @equinor/fusion-react-utils

## 1.2.1 (2021-10-13)

### Bug Fixes

- **utils:** react attribute translation ([7a2e85a](https://github.com/equinor/fusion-react-components/commit/7a2e85a7c256a97b6e728e42187c86819c6b8931))

# 1.2.0 (2021-10-05)

### Features

- **utils:** create component from element ([37f87f8](https://github.com/equinor/fusion-react-components/commit/37f87f88d0c20dc10e644b3e75b5f6b8e3c4ddc1))

## 1.1.6 (2021-09-27)

### Bug Fixes

- update to lit create element method ([ec68c08](https://github.com/equinor/fusion-react-components/commit/ec68c08d5cbcba43a1b8ca064cccc73662f17421))

## 1.1.5 (2021-09-16)

**Note:** Version bump only for package @equinor/fusion-react-utils

## 1.1.4 (2021-09-07)

### Bug Fixes

- allow style prop to pass threw ([c9d8137](https://github.com/equinor/fusion-react-components/commit/c9d8137b0eaedc07e113af6da1f56141d55167bc))

## 1.1.3 (2021-09-07)

**Note:** Version bump only for package @equinor/fusion-react-utils

## 1.1.2 (2021-08-16)

### Bug Fixes

- added object parser for date support and fixed typing to support both type and interface for generic element attributes ([f78869c](https://github.com/equinor/fusion-react-components/commit/f78869c4ea693be7e6e4e7f4c943c773f6552240))
- disable ban-types for element check ([e5944bc](https://github.com/equinor/fusion-react-components/commit/e5944bc43f1164e99a9cea68ba879b5d942f0d63))
- fixed package.json for utils ([2423ec1](https://github.com/equinor/fusion-react-components/commit/2423ec176b8aed75e5bf5fd025a293718963eb59))
- fixed utils tsconfig ([ca7bece](https://github.com/equinor/fusion-react-components/commit/ca7beceb35369d17849885b2598103cec88f2004))

## [1.1.1](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-utils@1.1.0...@equinor/fusion-react-utils@1.1.1) (2021-08-12)

### Bug Fixes

- update package.json ([3417775](https://github.com/equinor/fusion-react-components/commit/3417775a19439d9b111598c2cbc4af6fa8677b9e))

# 1.1.0 (2021-08-12)

### Features

- add util lib for react components ([ab6be28](https://github.com/equinor/fusion-react-components/commit/ab6be280f4080fe39da258c308ba7831baaf226d))
