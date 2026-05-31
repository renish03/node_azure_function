function createHelloResponse(name) {
  return {
    status: 200,
    headers: {
      'Content-Type': 'application/json'
    },
    body: {
      message: `Hello, ${name}!`,
      nodeVersion: process.version
    }
  };
}

module.exports = {
  createHelloResponse
};
