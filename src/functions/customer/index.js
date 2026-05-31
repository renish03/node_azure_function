const { createLogger } = require('../../utils/logger');
const { getConfig } = require('../../config/appconfig');
const { buildCustomerPayload } = require('../../services/customerService');

const logger = createLogger('CustomerFunction');

module.exports = async function (context, req) {
  const config = getConfig();

  logger.info('Customer function triggered', {
    correlationId: context.traceContext && context.traceContext.traceparent,
    customerName: req.query.name || (req.body && req.body.name) || 'N/A'
  });

  try {
    const customerName = req.query.name || (req.body && req.body.name) || 'Guest';
    const customerDescription = req.query.description || (req.body && req.body.description) || 'No description provided';

    logger.debug('Processing customer data', {
      customerName,
      customerDescription
    });

    const payload = buildCustomerPayload(customerName, customerDescription, config);

    context.res = {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      },
      body: payload
    };

    logger.info('Customer function completed successfully', {
      customerName: payload.customer.name
    });
  } catch (error) {
    logger.error('Error processing customer', error);
    context.res = {
      status: 500,
      body: {
        success: false,
        error: 'Internal server error'
      }
    };
  }
};
