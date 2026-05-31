/**
 * Logger Utility
 * Centralized logging with context
 */

const { getConfig } = require('../config/appconfig');

function createLogger(functionName) {
  const config = getConfig();

  return {
    info: (message, data = {}) => {
      console.log(
        JSON.stringify({
          level: 'info',
          function: functionName,
          message,
          timestamp: new Date().toISOString(),
          ...data
        })
      );
    },
    error: (message, error = {}) => {
      console.error(
        JSON.stringify({
          level: 'error',
          function: functionName,
          message,
          error: error.message || error,
          timestamp: new Date().toISOString()
        })
      );
    },
    debug: (message, data = {}) => {
      if (config.logLevel === 'debug') {
        console.log(
          JSON.stringify({
            level: 'debug',
            function: functionName,
            message,
            timestamp: new Date().toISOString(),
            ...data
          })
        );
      }
    }
  };
}

module.exports = {
  createLogger
};
