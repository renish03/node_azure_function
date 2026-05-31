const { extractFirstFiveWords, sanitizeInput } = require('../utils/generalUtil');

function buildCustomerPayload(name, description, config) {
  const sanitizedName = sanitizeInput(name || 'Guest');
  const sanitizedDescription = sanitizeInput(description || 'No description provided');
  const shortDescription = extractFirstFiveWords(sanitizedDescription);

  return {
    success: true,
    message: `Customer processed: ${sanitizedName}`,
    customer: {
      name: sanitizedName,
      description: shortDescription,
      environment: config && config.environment,
      nodeVersion: process.version
    }
  };
}

module.exports = {
  buildCustomerPayload
};
