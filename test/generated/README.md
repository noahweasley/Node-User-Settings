# Generated Test Files

This directory contains settings files created while running the Jest test suite.

The test configuration in `test/index.test.js` uses this directory as a fallback
for `NODE_USER_SETTINGS_DIRECTORY` when no `.env` file or environment variables
are provided. It creates `Settings.json` and `Optional.json` for testing default
and optional preference files.

These files are temporary test artifacts. The suite removes them after each test
through `afterEach`, so this directory normally does not need to be committed or
restored manually.
