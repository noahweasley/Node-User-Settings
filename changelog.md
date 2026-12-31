# Changelog

All notable changes to this project are documented here. Release entries are derived from the repository's Git history and tags.

## [2.0.0] - 2026-12-31

### Added

- Added asynchronous, synchronous, and callback-based APIs for reading, writing,
  checking, and deleting preference values and files.
- Added APIs for serializing and deserializing complete preference objects.
- Added optional per-operation preference filenames and Electron storage
  initialization options.
- Added argument and object validation helpers with custom error classes.
- Added JSDoc types for initialization options, JSON-compatible settings values,
  callbacks, and the public API.
- Added generated TypeScript declarations via `npm run generate:types` and
  configured npm packaging to generate them automatically.
- Added JavaScript type checking through `npm run typecheck` and integrated
  type-checking and declaration generation into `npm run format`.
- Added test defaults that let the Jest suite run without a local `.env` file,
  and documented generated test files.

### Changed

- Refactored the project structure and settings implementation.
- Improved preference-file path handling and initialization error reporting.
- Corrected optional filename handling across the API.
- Corrected synchronous and callback-based key deletion to persist changes and
  honor the selected preference file.
- Updated JSDoc and project documentation.
- Updated ESLint to use `.gitignore` and exclude example scripts; aligned
  formatter and linter line endings.

### Removed

- Removed obsolete strict-mode declarations and redundant project files.

## [1.5.3] - 2023-01-24

### Added

- Added support for Electron applications that initialize with no explicit preference file path.
- Added project configuration and formatting files.

### Changed

- Updated library description and project documentation.
- Updated npm package configuration.

## [1.5.2] - 2023-01-24

### Changed

- Updated project configuration and documentation.
- Improved test coverage and project tooling.

## [1.5.1] - 2023-01-05

### Fixed

- Removed extra documentation header lines.
- Updated documentation and test-related references.

## [1.5.0] - 2023-01-05

### Changed

- Removed deprecation for the `preferenceFileName` option.
- Updated README notices and examples.

## [1.4.4] - 2023-01-02

### Changed

- Added coverage exclusions.
- Updated the package version.

## [1.4.3] - 2023-01-02

### Added

- Added license headers to source files.

### Changed

- Updated library implementation and version.

## [1.4.2] - 2022-12-26

### Changed

- Optimized library code and documentation.
- Removed an unnecessary require.

### Fixed

- Fixed file handling and callback behavior.

## [1.4.1] - 2022-12-15

### Added

- Added usage examples and supporting documentation.

### Fixed

- Fixed library bugs reported across settings APIs.
- Removed unnecessary return values.

### Changed

- Refined settings file handling and project documentation.

## [1.4.0] - 2022-12-08

### Changed

- Optimized library code.
- Updated JSDoc return values and documentation.
- Added project examples and contributing guidance.

## [1.3.1] - 2022-12-06

### Fixed

- Fixed callback and file-delete return behavior.
- Added missing tests and fixed initialization errors.

## [1.3.0] - 2022-12-06

### Added

- Added custom error classes and utility methods.
- Added tests for general utilities.
- Added new settings APIs and callback support.

### Changed

- Refactored `index.js` and project documentation.

## [1.2.4] - 2022-11-24

### Changed

- Refactored callback and anonymous function usage.
- Removed redundant whitespace and package configuration issues.

## [1.2.3] - 2022-11-23

### Changed

- Updated the module's main execution entry point.
- Updated npm and project configuration.

## [1.2.2] - 2022-11-22

### Fixed

- Fixed incomplete package files published to npm.
- Updated initialization documentation.

## [1.1.3] - 2022-11-06

### Fixed

- Fixed the funding link.

## [1.1.2] - 2022-09-08

### Changed

- Bumped the package version to 1.1.2.

## [1.1.1] - 2022-09-04

### Changed

- Bumped the package version to 1.1.1.

## [1.1.0] - 2022-09-03

### Deprecated

- Deprecated the `preferenceFileName` initialization option.

## [1.0.1] - 2022-08-27

### Changed

- Bumped the package version to 1.0.1.

## [0.0.3] - 2022-08-17

### Changed

- Updated the project to version 0.0.3.

## [0.0.2] - 2022-08-17

### Added

- Updated the library to return a single function.
- Added license and project documentation.

## [0.0.1] - 2022-07-17

### Added

- Added the initial Node User Settings library implementation.
