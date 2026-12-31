"use-strict";

const { IllegalArgumentError } = require("./error");

/**
 * @throws {IllegalArgumentError} if the callback is undefined
 * @returns {never}
 */
module.exports.requireFunction = function () {
  throw new IllegalArgumentError("Callback function is required");
};

/**
 * Validates a list of strings
 *
 * @param {...string} strings the arguments whose types will be checked
 * @throws {IllegalArgumentError} if an argument is not a string
 * @returns {void}
 */
module.exports.validateStrings = function (...strings) {
  strings.forEach((string) => {
    if (!(typeof string === "string")) {
      throw new IllegalArgumentError(`${string} must be a String`);
    }
  });
};

/**
 * Validates an array
 *
 * @param {*} array the argument to validate
 * @throws {IllegalArgumentError} if the argument is not an array
 * @returns {void}
 */
module.exports.validateArray = function (array) {
  if (!(array && Array.isArray(array))) throw new IllegalArgumentError("array is not of type [Array]");
};

/**
 * Validates an object, the keys and the values. If schema is not provided, the object would only be checked if it exists
 *
 * @param {*} object the object to validate
 * @param {Object<string, (value: *) => boolean>} [schema] optional property validators
 * @throws {IllegalArgumentError} if the object or a schema property is invalid
 * @returns {void}
 */
module.exports.validateObject = function (object, schema) {
  if (!object) throw new IllegalArgumentError("Argument is required");

  if (!schema) return;

  const errors = Object.keys(schema)
    .filter((key) => !schema[key](object[key]))
    .map((key) => new IllegalArgumentError(`${key} is invalid`));

  if (errors.length > 0) {
    errors.forEach((error) => {
      throw error;
    });
  }
};
