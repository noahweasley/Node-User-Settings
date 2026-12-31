# Contributing to the codebase

## Setup

Clone the repository and install dependencies:

```sh
git clone https://github.com/noahweasley/Node-User-Settings.git
cd Node-User-Settings
npm install
```

The test suite can run without a `.env` file. By default, its temporary settings files are created under `test/generated/` and cleaned up after each test. A local `.env` may be used to override the test paths.

## Development checks

Run the test suite:

```sh
npm test
```

Run ESLint, Prettier, JavaScript type-checking, and JSDoc declaration generation:

```sh
npm run format
```

Public TypeScript declarations are generated from JSDoc in `src/index.js` and shared typedefs in `src/types.js`. Update the JSDoc source rather than editing generated files. Use `npm run typecheck` to validate the annotations or `npm run generate:types` to regenerate the declarations in `types/`. The `prepare` script generates declarations before packaging.

## Pull requests

Before opening a pull request, run the tests and `npm run format`. Include a clear description of the change and any relevant test results.
