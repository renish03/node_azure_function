/**
 * Application Configuration
 * Loads and exports environment variables and configuration
 */

function getConfig() {
  return {
    environment: process.env.NODE_ENV || 'development',
    logLevel: process.env.LOG_LEVEL || 'info',
    appInsightsKey: process.env.APPINSIGHTS_INSTRUMENTATION_KEY || null,
    customerServiceUrl: process.env.CUSTOMER_SERVICE_URL || 'http://localhost:3000',
    apiTimeout: parseInt(process.env.API_TIMEOUT || '5000', 10)
  };
}

module.exports = {
  getConfig
};
