"use-strict";

/**
 * Error in module initialization
 */
class InitializationError extends Error {
  /**
   * @param {string} message the error message
   */
  constructor(message) {
    super(message);
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Error in arguments
 */
class IllegalArgumentError extends Error {
  /**
   * @param {string} message the error message
   */
  constructor(message) {
    super(message);
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Error in preference state
 */
class IllegalStateError extends Error {
  /**
   * @param {string} message the error message
   */
  constructor(message) {
    super(message);
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Error while modifying state
 */
class UnModifiableStateError extends Error {
  /**
   * @param {string} message the error message
   */
  constructor(message) {
    super(message);
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = { InitializationError, IllegalStateError, IllegalArgumentError, UnModifiableStateError };
