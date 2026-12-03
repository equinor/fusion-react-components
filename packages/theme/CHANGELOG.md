# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.1.10](https://github.com/equinor/fusion-web/compare/@equinor/fusion-web-theme@0.1.9...@equinor/fusion-web-theme@0.1.10) (2024-03-14)


### Bug Fixes

* **theme:** removing type module from package.json ([a5e5ac0](https://github.com/equinor/fusion-web/commit/a5e5ac0ab215199bcc364c740be8f3239e870117))





## [0.1.9](https://github.com/equinor/fusion-web/compare/@equinor/fusion-web-theme@0.1.8...@equinor/fusion-web-theme@0.1.9) (2024-03-11)

**Note:** Version bump only for package @equinor/fusion-web-theme





## [0.1.10](https://github.com/equinor/fusion-web/compare/@equinor/fusion-web-theme@0.1.9...@equinor/fusion-web-theme@0.1.10) (2024-03-11)

**Note:** Version bump only for package @equinor/fusion-web-theme

## [0.1.9](https://github.com/equinor/fusion-web/compare/@equinor/fusion-web-theme@0.1.8...@equinor/fusion-web-theme@0.1.9) (2024-03-11)

**Note:** Version bump only for package @equinor/fusion-web-theme

## 0.2.0

### Minor Changes

- 0b9fdfb: Follow the EDS colour scheme instead of forcing light mode: the `color-scheme: only light` declaration is removed. Most colour properties now resolve to an EDS 2.x `--eds-color-*` CSS variable (from `@equinor/eds-tokens/css/variables`) without a literal fallback, so the host must load the EDS colour variables. Infographic, logo and overlay colours stay static. Typography colours resolve to EDS 2.x text variables in the same way. The new `colorSchemeVariables` export documents the colour mapping.
  
  Ref: equinor/fusion-core-tasks#2755
- 0b9fdfb: Theme the Material (MWC) internals of `fwc-select`, `fwc-searchable-dropdown` and the context selector with EDS colour variables, so they follow light and dark mode.
  
  - `@equinor/fusion-web-theme` exports `mdcColorSchemeVariables` and `mdcColorVariables`, which map the `--mdc-theme-text-*`, `--mdc-select-*` and `--mdc-checkbox-*` properties to `--eds-color-*` variables.
  - `ThemeProvider` from `@equinor/fusion-react-styles` declares them on `:root`, on every `[data-color-scheme]` element and on `fwc-theme`, which covers `fwc-select` app-wide.
  - `Dropdown` and `SearchableDropdown` add them to `fwc-searchable-dropdown`, so the list text, section titles, icons and check boxes are themed outside a `ThemeProvider` too. The context selector inherits this.

## 0.1.12

### Patch Changes

- 23eb174: Temporarily include `color-scheme: only light` in the generated color declarations
  so consuming root styles keep browser-native controls light until Fusion supports
  dark mode. Existing theme variables and their order are unchanged. Importing the
  package does not inject CSS or select the modern EDS token palette.

## 0.1.11

### Patch Changes

- 407cb4f: Move `@equinor/fusion-web-theme` from fusion-web into the fusion-react-components monorepo. `@equinor/fusion-react-styles` now consumes it from the workspace.

## 0.1.8 (2022-02-09)

### Bug Fixes

- expose src folder for source mapping ([6ce228b](https://github.com/equinor/fusion-web/commit/6ce228b8df88b778efb371fd8a12bb1ad100605a))

## [0.1.7](https://github.com/equinor/fusion-web/compare/@equinor/fusion-web-theme@0.1.6...@equinor/fusion-web-theme@0.1.7) (2021-11-16)

### Bug Fixes

- fix typing of theme ([3be20f3](https://github.com/equinor/fusion-web/commit/3be20f3183b64714822ce09dd8bb627d793964fc))

## [0.1.6](https://github.com/equinor/fusion-web/compare/@equinor/fusion-web-theme@0.1.5...@equinor/fusion-web-theme@0.1.6) (2021-09-27)

### Bug Fixes

- resolves css property typing error ([c6e84ac](https://github.com/equinor/fusion-web/commit/c6e84acb052e84e6c2cd8b32397b35859bdb6446))

## [0.1.5](https://github.com/equinor/fusion-web/compare/@equinor/fusion-web-theme@0.1.4...@equinor/fusion-web-theme@0.1.5) (2021-09-16)

### Bug Fixes

- added missing attributes and used correct typing ([7a4ff6f](https://github.com/equinor/fusion-web/commit/7a4ff6fa0653a5ca989c6e2e16b55ad8461bd68b))
- added missing typography attributes ([63ff51d](https://github.com/equinor/fusion-web/commit/63ff51d5910a07af7c1503a6edd39f51a8ed06bb))

## [0.1.4](https://github.com/equinor/fusion-web/compare/@equinor/fusion-web-theme@0.1.3...@equinor/fusion-web-theme@0.1.4) (2021-09-15)

### Bug Fixes

- exclude absolute css props ([bb3cd1f](https://github.com/equinor/fusion-web/commit/bb3cd1f186e83ba1ac3c8088f4fdb6e5903b091f))

## [0.1.3](https://github.com/equinor/fusion-web/compare/@equinor/fusion-web-theme@0.1.2...@equinor/fusion-web-theme@0.1.3) (2021-09-14)

### Bug Fixes

- fixed wrong var naming for spacing ([a0d0b0e](https://github.com/equinor/fusion-web/commit/a0d0b0e1767a150bc2905cb4cb9fb253f845aa2b))

## [0.1.2](https://github.com/equinor/fusion-web/compare/@equinor/fusion-web-theme@0.1.1...@equinor/fusion-web-theme@0.1.2) (2021-06-02)

**Note:** Version bump only for package @equinor/fusion-web-theme

## [0.1.1](https://github.com/equinor/fusion-web/compare/@equinor/fusion-web-theme@0.1.0...@equinor/fusion-web-theme@0.1.1) (2021-05-11)

### Bug Fixes

- typeings ([c72ce95](https://github.com/equinor/fusion-web/commit/c72ce9596e055e3fb1a9be5e659ff0dd683750ff))

# [0.1.0](https://github.com/equinor/fusion-web/compare/@equinor/fusion-web-theme@0.1.0-alpha.4...@equinor/fusion-web-theme@0.1.0) (2021-05-11)

### Bug Fixes

- allow attribute extraction ([3792608](https://github.com/equinor/fusion-web/commit/379260833899bcf33af48643dcbda1b8fae8a699))

# [0.1.0-alpha.4](https://github.com/equinor/fusion-web/compare/@equinor/fusion-web-theme@0.1.0-alpha.3...@equinor/fusion-web-theme@0.1.0-alpha.4) (2021-03-18)

### Bug Fixes

- class name for spacing ([da7dff8](https://github.com/equinor/fusion-web/commit/da7dff8f02c16bfe10bc925677747ccd84133550))

# [0.1.0-alpha.3](https://github.com/equinor/fusion-web/compare/@equinor/fusion-web-theme@0.1.0-alpha.2...@equinor/fusion-web-theme@0.1.0-alpha.3) (2021-03-18)

### Features

- add spacing ([335f5f2](https://github.com/equinor/fusion-web/commit/335f5f2b571bda58fc419af5874bf778412b1add))

# [0.1.0-alpha.2](https://github.com/equinor/fusion-web/compare/@equinor/fusion-web-theme@0.1.0-alpha.1...@equinor/fusion-web-theme@0.1.0-alpha.2) (2021-03-18)

### Bug Fixes

- style property as css properties ([1ab144a](https://github.com/equinor/fusion-web/commit/1ab144a0264e3319053d8645541aa40fa7fe0d64))

# [0.1.0-alpha.1](https://github.com/equinor/fusion-web/compare/@equinor/fusion-web-theme@0.1.0-alpha.0...@equinor/fusion-web-theme@0.1.0-alpha.1) (2021-03-18)

### Bug Fixes

- set fixed version of eds tokens ([ea965f6](https://github.com/equinor/fusion-web/commit/ea965f62953d7955c14c094a0ce1ab65507eae80))

# 0.1.0-alpha.0 (2021-03-18)

### Features

- add eds theme tokens ([0780338](https://github.com/equinor/fusion-web/commit/07803389f64f886df9a5e67024b064a45d326edc))
