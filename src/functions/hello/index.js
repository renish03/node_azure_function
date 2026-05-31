const { createHelloResponse } = require('../../services/helloService');

module.exports = async function (context, req) {
  context.log('Hello function triggered.');

  const name = req.query.name || (req.body && req.body.name) || 'world';
  context.res = createHelloResponse(name);
};
