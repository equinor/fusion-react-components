# Change Log

## 4.0.2

### Patch Changes

- 4796916: Update styled-components to 6.7.0.

## 4.0.1

### Patch Changes

- 05f41d6: Update development dependency versions.

## 4.0.0

### Major Changes

- 0b9fdfb: Use EDS colour-scheme-aware CSS variables (`var(--eds-color-…)`, and `var(--eds-elevation-low)` for the hanging-garden popover shadow) instead of static colours from the `@equinor/eds-tokens` JavaScript `tokens` object or hard-coded values. Components now follow `data-color-scheme` (light/dark). Spacing and typography sizes still come from `tokens`. The hanging-garden canvas (PIXI) colours remain static.
  
  **Breaking:** Hosts must load `@equinor/eds-tokens/css/variables` directly or through `ThemeProvider` from `@equinor/fusion-react-styles`. Without the stylesheet, the migrated styles no longer have fallback colours.
  
  Ref: equinor/fusion-core-tasks#2755

## 3.0.9

### Patch Changes

- d0437e6: Upgraded to TypeScript 7.0.2.

## 3.0.8

### Patch Changes

- 3ee997a: Fix stale internal `workspace:*` dependency versions in published packages. The publish script now resolves
  `workspace:*` to concrete versions from each sibling's on-disk `package.json` before packing, working around a Bun bug
  (oven-sh/bun#18906) where `bun pm pack` used outdated versions from `bun.lock`.

## 3.0.7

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

## 3.0.6

### Patch Changes

- e7c525a: Add display names to various components.

## 3.0.5

### Patch Changes

- 2338333: Bump `styled-components` from 6.4.0 to 6.4.1 — fixes a performance regression in `createGlobalStyle` and updates stale dev-mode error messages.
- 0be8bd4: build(deps): bump @equinor/eds-core-react from 0.45.1 to 2.5.0

  Align peerDependencies with updated eds packages.

- eb99de5: build(deps): bump @equinor/eds-icons from 0.22.0 to 1.4.0

## 3.0.4

### Patch Changes

- 445bd76: Remove sourcemap generation from build output. Published packages no longer ship broken `.js.map` files that referenced missing source files, eliminating console warnings for consumers.

## 3.0.3

### Patch Changes

- e942e21: Remove the "ignoreDeprecations" tsconfig property and fix build errors

## 3.0.2

### Patch Changes

- e3bea9f: Update `@equinor/eds-tokens@2.2.0` and align peerDependency versions.

## 3.0.1

### Patch Changes

- 63af0ef: fix: remove unnecessary dependencies from useEffect in Step component

  This fixes potential infinite re-renders by removing handleChange, stepKey, stepKeys, and isCurrent from the useEffect dependency array, keeping only the essential 'done' dependency.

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

## 2.0.4

### Patch Changes

- 65d1b87: Refactor for Biome linter compliance
  - Update Biome configuration to version 2.2.5
  - Fix useEffect dependencies in Stepper component
  - Refactor SideSheet Top component to fix linter warnings
  - Add proper biome-ignore comments for necessary `any` types

## 2.0.3

### Patch Changes

- 0a46182: - Updated workflows `actions/upload-artifact` version
  - Updated `useEffect` dependencies and logic for step change and scroll handling.

## 2.0.2

### Patch Changes

- 63b7e92: Change to biome linting rules

## 2.0.1

### Patch Changes

- f989cb4: re-release, no changes

## 2.0.0

### Major Changes

- eba9cf6: Changed implementation of the Stepper component from being uncontrolled to having a both an uncontrolled and controlled mode.
  - Required 'activeStepKey' prop removed. Replaced with 'initialStepKey' and 'stepKey' (both optional)
  - If 'stepKey' is set, then the component becomes controlled by that prop.
  - If 'stepKey' is set and 'initialStepKey' is set, then the initial step will be that prop, but otherwise be uncontrolled.
  - If none of these props are set then it will be uncontrolled, and default to the first step of the steps provided as the initial step.
  - Updated 'Stepper' README and Storybook with examples of usage.

  This is a breaking change since the 'activeStepKey' was required, and now needs to be either removed or replaced with one of the two new optional props.

  ## Migration guide:

  ### Uncontrolled usage:

  ```tsx
  import { Stepper } from "@equinor/fusion-react-stepper";

  /** initialStepKey here is optional. If not set it defaults to the first step ('step1') */
  <Stepper
    initialStepKey="step1"
    onChange={(e, k) => console.log("active: ", e, " keys: ", k)}
    props
  >
    <Step title="Title 1" stepKey="step1" props>
      Step content 1
    </Step>
    <Step title="Title 2" stepKey="step2" props>
      Step content 2
    </Step>
    <Step title="Title 3" stepKey="step3" props>
      Step content 3
    </Step>
  </Stepper>;
  ```

  ### Controlled usage:

  ```tsx
  import { Stepper } from "@equinor/fusion-react-stepper";

  const [activeStep, setActiveStep] = useState<string>("step1");
  const onChangeStep = (stepKey: string, allSteps: StepKey[]) => {
    console.log("active: ", stepKey, " keys: ", allSteps);
    if (activeStep !== stepKey) {
      setActiveStep(String(stepKey));
    }
  };

  return (
    <Stepper stepKey={activeStep} onChange={onChangeStep} props>
      <Step title="Title 1" stepKey="step1" props>
        Step content 1
      </Step>
      <Step title="Title 2" stepKey="step2" props>
        Step content 2
      </Step>
      <Step title="Title 3" stepKey="step3" props>
        Step content 3
      </Step>
    </Stepper>
  );
  ```

## 1.0.1

### Patch Changes

- cd87cca: Updating @equinor/eds-core-react to 0.37.0

## 1.0.0

### Major Changes

- e090af2: ### Stepper major update
  - Swap old style with styled-components
  - Usage of EDS tokens
  - Rework of stepper to use context for better passing of data
  - **New feature:** Divider on stepper can be added/removed

## 0.4.4

### Patch Changes

- 13c0ca4: deprecated `@equinor/fusion-react-button`
- 5e10a53: removed `@equinor/fusion-react-icon`

## 0.4.3

### Patch Changes

- 2fee8065: Stepper height

## 0.4.2

### Patch Changes

- 2b4e9e1e: Remove unused property

## 0.4.1

### Patch Changes

- cc41a1a9: build(deps): bump @equinor/eds-core-react from 0.30.0 to 0.34.0

## 0.4.0

### Minor Changes

- 6698455c: **New Feature** - Horizontal Title available in Stepper

## 0.3.0

### Minor Changes

- 60e68683: change package manager from NPM to PNPM

  only code refactor, but deps and peer-deps might change and cause unexpected changes

### Patch Changes

- 60e68683: fixed missing dependencies
- Updated dependencies [60e68683]
  - @equinor/fusion-react-styles@0.6.0

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 0.2.2 (2023-09-21)

**Note:** Version bump only for package @equinor/fusion-react-stepper

## 0.2.1 (2023-09-18)

### Bug Fixes

- **react-components:** lint warnings ([959adb4](https://github.com/equinor/fusion-react-components/commit/959adb4f470016f3873733ad60a9317023d3b5a1))

# 0.2.0 (2023-08-25)

### Bug Fixes

- **stepper:** force order ([a12758a](https://github.com/equinor/fusion-react-components/commit/a12758a893d6e6e670f0f452866c9a68dcd968c2))

### Features

- **stepper:** button and icon from EDS ([5d11aec](https://github.com/equinor/fusion-react-components/commit/5d11aec43c5fbfe9e6a589792bf03a469271d069))
- **stepper:** stepper update ([e2029cc](https://github.com/equinor/fusion-react-components/commit/e2029cc7248c712b98c7d9c6b5e8efc2aca9343d))

## [0.1.3](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-stepper@0.1.2...@equinor/fusion-react-stepper@0.1.3) (2023-08-15)

**Note:** Version bump only for package @equinor/fusion-react-stepper

## 0.1.2 (2023-08-15)

**Note:** Version bump only for package @equinor/fusion-react-stepper

## [0.1.1](https://github.com/equinor/fusion-react-components/compare/@equinor/fusion-react-stepper@0.1.0...@equinor/fusion-react-stepper@0.1.1) (2023-07-13)

**Note:** Version bump only for package @equinor/fusion-react-stepper

# 0.1.0 (2023-07-12)

### Features

- **stepper:** stepper component ([7030995](https://github.com/equinor/fusion-react-components/commit/7030995566b62cc7244f05767f25eea12a2978d2))
