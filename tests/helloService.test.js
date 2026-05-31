const { createHelloResponse } = require('../src/services/helloService');

describe('helloService', () => {
  it('returns a 200 response with the correct message for a provided name', () => {
    const response = createHelloResponse('TestUser');

    expect(response.status).toBe(200);
    expect(response.headers).toEqual({ 'Content-Type': 'application/json' });
    expect(response.body).toEqual({
      message: 'Hello, TestUser!',
      nodeVersion: expect.any(String)
    });
  });

  it('includes the Node.js version in the response body', () => {
    const response = createHelloResponse('Tester');

    expect(response.body.nodeVersion).toContain('v');
    expect(response.body.message).toBe('Hello, Tester!');
  });
});
