const { buildCustomerPayload } = require('../src/services/customerService');

describe('customerService', () => {
  it('returns a structured customer payload with metadata', () => {
    const payload = buildCustomerPayload('Jane Doe', 'A good customer', { environment: 'test' });

    expect(payload).toEqual({
      success: true,
      message: 'Customer processed: Jane Doe',
      customer: {
        name: 'Jane Doe',
        description: 'A good customer',
        environment: 'test',
        nodeVersion: expect.any(String)
      }
    });
  });

  it('shortens long customer descriptions to the first five words', () => {
    const longDescription = 'one two three four five six seven eight nine ten';
    const payload = buildCustomerPayload('Name', longDescription, { environment: 'test' });

    expect(payload.customer.description).toBe('one two three four five');
  });
});
