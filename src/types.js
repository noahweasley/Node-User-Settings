/**
 * Configuration used to create a settings API instance.
 *
 * @typedef {Object} InitializationConfig
 * @property {boolean} [useElectronStorage=true] Whether Electron storage should be used.
 * @property {string} [preferenceFileDir] Directory containing preference files.
 * @property {string} [preferenceFileName] Complete preference file name, including its extension.
 * @property {string} [fileName] Preference file name without the extension.
 * @property {string} [fileExt] Preference file extension without a leading dot.
 * @property {string} [electronFilePath] Electron-relative preference file path.
 */

/**
 * JSON-compatible settings values.
 *
 * @typedef {string | number | boolean | null | JsonArray | JsonObject} JsonValue
 * @typedef {JsonValue[]} JsonArray
 * @typedef {{ [key: string]: JsonValue }} JsonObject
 */

/**
 * Callback receiving an optional error and a boolean result.
 *
 * @callback BooleanCallback
 * @param {Error | null} error
 * @param {boolean} [result]
 * @returns {void}
 */

/**
 * Callback receiving an optional error and a string result.
 *
 * @callback StringCallback
 * @param {Error | null} error
 * @param {string} [result]
 * @returns {void}
 */

/**
 * Callback receiving an optional error and a string array result.
 *
 * @callback StringArrayCallback
 * @param {Error | null} error
 * @param {string[]} [result]
 * @returns {void}
 */

/**
 * Callback receiving an optional error and a settings object.
 *
 * @callback JsonObjectCallback
 * @param {Error | null} error
 * @param {JsonObject} [result]
 * @returns {void}
 */

/**
 * Callback receiving an optional error and key existence result.
 *
 * @callback HasKeyCallback
 * @param {Error | null} error
 * @param {boolean} [result]
 * @returns {void}
 */

module.exports = {};
