/**
 * Local Development Server
 * Runs Azure Functions locally during development
 */

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 7071;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mock context object for local development
class AzureContext {
  constructor(traceId = '00-' + '0'.repeat(32) + '-' + '0'.repeat(16) + '-01') {
    this.traceContext = {
      traceparent: traceId
    };
    this.res = null;
  }

  log(...args) {
    console.log('[LOG]', ...args);
  }
}

// Load functions
const helloFunction = require('./src/functions/hello/index');
const customerFunction = require('./src/functions/customer/index');

// Route handlers
app.get('/api/hello', async (req, res) => {
  const context = new AzureContext();
  await helloFunction(context, { query: req.query, body: req.body });
  res.status(context.res.status || 200)
    .set(context.res.headers || {})
    .json(context.res.body);
});

app.post('/api/hello', async (req, res) => {
  const context = new AzureContext();
  await helloFunction(context, { query: req.query, body: req.body });
  res.status(context.res.status || 200)
    .set(context.res.headers || {})
    .json(context.res.body);
});

app.get('/api/customer', async (req, res) => {
  const context = new AzureContext();
  await customerFunction(context, { query: req.query, body: req.body });
  res.status(context.res.status || 200)
    .set(context.res.headers || {})
    .json(context.res.body);
});

app.post('/api/customer', async (req, res) => {
  const context = new AzureContext();
  await customerFunction(context, { query: req.query, body: req.body });
  res.status(context.res.status || 200)
    .set(context.res.headers || {})
    .json(context.res.body);
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Azure Functions local server running at http://localhost:${PORT}`);
    console.log(`\nAvailable endpoints:`);
    console.log(`  GET  http://localhost:${PORT}/api/hello`);
    console.log(`  POST http://localhost:${PORT}/api/hello`);
    console.log(`  GET  http://localhost:${PORT}/api/customer`);
    console.log(`  POST http://localhost:${PORT}/api/customer`);
    console.log(`\nExample:`);
    console.log(`  curl "http://localhost:${PORT}/api/customer?name=John&description=This+is+a+test+description"`);
  });
}

module.exports = app;
