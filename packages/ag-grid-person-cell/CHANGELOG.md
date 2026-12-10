# Change Log

## 6.0.2

### Patch Changes

- 4796916: Update styled-components to 6.7.0.

## 6.0.1

### Patch Changes

- 05f41d6: Update development dependency versions.
- Updated dependencies [05f41d6]
  - @equinor/fusion-react-person@3.0.1
  - @equinor/fusion-react-utils@3.0.8

## 6.0.0

### Major Changes

- 0b9fdfb: Follow `@equinor/fusion-react-person` 3 onto `@equinor/fusion-wc-person` 4, so the person cell and the re-exported person components use the colour-scheme-aware person elements. Both resolve the same `fusion-wc-person` copy as `@equinor/fusion-react-person`, so the custom elements are registered once.
  
  **Breaking:** `@equinor/fusion-wc-person` 4 has no fallback colours, so the host must load the `@equinor/eds-tokens` 2.x CSS variables (`@equinor/eds-tokens/css/variables`), for example through `ThemeProvider` from `@equinor/fusion-react-styles`.
  
  Ref: equinor/fusion-core-tasks#2755

### Patch Changes

- Updated dependencies [0b9fdfb]
  - @equinor/fusion-react-person@3.0.0

## 5.0.3

### Patch Changes

- 04b7c20: Update the Fusion Framework AG Grid peer minimum from 37.1.4 to 37.1.5. The updated framework requires react-module ^4.0.7 and retains AG Grid ~36.2 and React 18/19 compatibility.

## 5.0.2

### Patch Changes

- Updated dependencies [e5185f5]
  - @equinor/fusion-react-person@2.0.17

## 5.0.1

### Patch Changes

- 42b278a: build(deps): bump @equinor/fusion-framework-react-ag-grid from 37.1.1 to 37.1.2

## 5.0.0

### Major Changes

- 22856e9: Separate row data and cell value generics in `agGridPersonCell`.

## 4.0.13

### Patch Changes

- da738bf: Add a default value formatter for person columns that use `dataToSort`.

## 4.0.12

### Patch Changes

- d0437e6: Upgraded to TypeScript 7.0.2.
- Updated dependencies [d0437e6]
- Updated dependencies [d0437e6]
  - @equinor/fusion-react-person@2.0.16
  - @equinor/fusion-react-utils@3.0.7

## 4.0.11

### Patch Changes

- Updated dependencies [0949fd1]
  - @equinor/fusion-react-person@2.0.15

## 4.0.10

### Patch Changes

- Updated dependencies [bead18c]
  - @equinor/fusion-react-person@2.0.14

## 4.0.9

### Patch Changes

- 3ee997a: Fix stale internal `workspace:*` dependency versions in published packages. The publish script now resolves
  `workspace:*` to concrete versions from each sibling's on-disk `package.json` before packing, working around a Bun bug
  (oven-sh/bun#18906) where `bun pm pack` used outdated versions from `bun.lock`.
- Updated dependencies [3ee997a]
  - @equinor/fusion-react-person@2.0.13
  - @equinor/fusion-react-utils@3.0.6

## 4.0.8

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
  - @equinor/fusion-react-person@2.0.12
  - @equinor/fusion-react-utils@3.0.5

## 4.0.7

### Patch Changes

- 2e87d5f: Patch release to make sure all workspace dependencies are resolved.

  - Make sure all workspace packages have `workspace:*` imports

- Updated dependencies [2e87d5f]
  - @equinor/fusion-react-person@2.0.11
  - @equinor/fusion-react-utils@3.0.4

## 4.0.6

### Patch Changes

- e7c525a: Add display names to various components.

## 4.0.5

### Patch Changes

- 2338333: Bump `styled-components` from 6.4.0 to 6.4.1 — fixes a performance regression in `createGlobalStyle` and updates stale dev-mode error messages.
- 0be8bd4: build(deps): bump @equinor/eds-core-react from 0.45.1 to 2.5.0

  Align peerDependencies with updated eds packages.

## 4.0.4

### Patch Changes

- 445bd76: Remove sourcemap generation from build output. Published packages no longer ship broken `.js.map` files that referenced missing source files, eliminating console warnings for consumers.
- Updated dependencies [445bd76]
- Updated dependencies [445bd76]
  - @equinor/fusion-react-person@2.0.4
  - @equinor/fusion-react-utils@3.0.2

## 4.0.3

### Patch Changes

- e942e21: Remove the "ignoreDeprecations" tsconfig property and fix build errors
- Updated dependencies [e942e21]
  - @equinor/fusion-react-person@2.0.3
  - @equinor/fusion-react-utils@3.0.1

## 4.0.2

### Patch Changes

- e3bea9f: Update `@equinor/eds-tokens@2.2.0` and align peerDependency versions.

## 4.0.1

### Patch Changes

- Updated dependencies [f3e9518]
  - @equinor/fusion-react-person@2.0.0

## 4.0.0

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
  - @equinor/fusion-react-person@1.0.0
  - @equinor/fusion-react-utils@3.0.0

## 3.2.1

### Patch Changes

- 83fb492: Remove ag-grid-community and use @equinor/fusion-framework-react-ag-grid instead

## 3.2.0

### Minor Changes

- 8b29782: **AG Grid Person Cell Component Updates**
  - Updated dependencies for both person cell and person component
  - **NEW**: Replaced tooltip functionality with popover-based person cards for better user experience
  - Added `PersonPopover` component that shows detailed person information on hover
  - Better visual alignment and spacing for both single person and array person cells
  - Legacy AgGrid tooltip integration
  - Array person cells now display in a more compact, aligned format with proper hover states

### Patch Changes

- Updated dependencies [8b29782]
  - @equinor/fusion-react-person@0.10.7

## 3.1.1

### Patch Changes

- 0f86802: Fix person cell rendering when there is no data available.

## 3.1.0

### Minor Changes

- 015c8b6: Add automatic array handling for selector functions in PersonCellRender.

  You can now use selectors like `(data: Person) => data.azureUniqueId` and the component will automatically map them over arrays, so you no longer need to manually map through arrays in your selector. This works for `azureId`, `upn`, and `dataSource` selectors.

## 3.0.0

### Major Changes

- c20b0b0: feat: Add support for array data in agGridPersonCell
  - The agGridPersonCell function now automatically detects when the field contains an array of person identifiers.
  - Tooltips are disabled for array fields and now it's using tooltip from EDS.
  - Heading and subHeading functions are not applied to array data.
  - A special CSS class `personnel-table-cell` is applied for array fields, while `person-table-cell` is used for single person fields.
  - Documentation updated to describe array handling in storybook.

### Patch Changes

- Updated dependencies [c20b0b0]
  - @equinor/fusion-react-person@0.10.6

## 2.0.5

### Patch Changes

- 63b7e92: Change to biome linting rules
- Updated dependencies [63b7e92]
  - @equinor/fusion-react-person@0.10.5
  - @equinor/fusion-react-utils@2.2.3

## 2.0.4

### Patch Changes

- Updated dependencies [dcaa3e6]
  - @equinor/fusion-react-person@0.10.4

## 2.0.3

### Patch Changes

- f989cb4: re-release, no changes
- Updated dependencies [f989cb4]
  - @equinor/fusion-react-person@0.10.3
  - @equinor/fusion-react-utils@2.2.2

## 2.0.2

### Patch Changes

- a1c95c3: fixed deps for ag-grid
- Updated dependencies [bdbd574]
- Updated dependencies [0d6c000]
  - @equinor/fusion-react-utils@2.2.1
  - @equinor/fusion-react-person@0.10.2

## 2.0.1

### Patch Changes

- 2606cc9: Update eds-core-react deps

## 2.0.0

### Major Changes

- 80f579c: **Major update:** AgGrid version 33, possible braking changes
  - Updated types and dependencies to newest AgGrid version
  - Now using and depended on _@equinor/fusion-framework-module-ag-grid_

## 1.0.7

### Patch Changes

- Updated dependencies [f461f22]
  - @equinor/fusion-react-person@0.10.1

## 1.0.6

### Patch Changes

- 0a37ed6: AgGrid person cell update of:
  - Storybook
  - Dependencies

  Person update deps

- Updated dependencies [b3c5d1a]
- Updated dependencies [b3c5d1a]
- Updated dependencies [0a37ed6]
  - @equinor/fusion-react-utils@2.2.0
  - @equinor/fusion-react-person@0.10.0

## 1.0.5

### Patch Changes

- Updated dependencies [51067ef]
  - @equinor/fusion-react-person@0.9.5

## 1.0.4

### Patch Changes

- Updated dependencies [b20f7ec]
  - @equinor/fusion-react-person@0.9.4

## 1.0.3

### Patch Changes

- Updated dependencies [6af9c2c]
  - @equinor/fusion-react-utils@2.1.2
  - @equinor/fusion-react-person@0.9.3

## 1.0.2

### Patch Changes

- 49389d4: AgGrid person cell update of:
  - Storybook
  - Dependencies

- Updated dependencies [49389d4]
  - @equinor/fusion-react-person@0.9.2

## 1.0.1

### Patch Changes

- Updated dependencies [f66e689]
  - @equinor/fusion-react-person@0.9.1

## 1.0.0

### Major Changes

- bb95029: ### New component: `agGridPersonCell`

  React component for displaying person details in AgGrid cell and PersonCard on cell hover.
  - Introduced `agGridPersonCell` for integrating person details into AgGrid cells.
  - Customizable `heading`, `subHeading`, `size`, and `showAvatar` options.
  - Allows mapping complex data structures for fields like `azureId`, `upn`, and `dataSource`.
  - Supports custom HTML for `heading` and `subHeading` to enable rich content in cells.
  - Added support for custom sorting logic with `dataToSort`. **_!Note_** Allows only usage of cell's data, not provider data.

### Patch Changes

- Updated dependencies [bb95029]
  - @equinor/fusion-react-person@0.9.0
