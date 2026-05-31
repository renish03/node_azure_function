const request = require('supertest');
const app = require('../local-server');

describe('Local Azure Functions API', () => {
  describe('GET /api/hello', () => {
    it('returns a hello response for query name', async () => {
      const response = await request(app).get('/api/hello').query({ name: 'Integration' });

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        message: 'Hello, Integration!',
        nodeVersion: expect.any(String)
      });
    });
  });

  describe('POST /api/customer', () => {
    it('returns customer payload from JSON body', async () => {
      const response = await request(app)
        .post('/api/customer')
        .send({ name: 'IntegrationUser', description: 'Integration test description' });

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        success: true,
        message: 'Customer processed: IntegrationUser',
        customer: {
          name: 'IntegrationUser',
          description: 'Integration test description',
          environment: 'test',
          nodeVersion: expect.any(String)
        }
      });
    });
  });
});
