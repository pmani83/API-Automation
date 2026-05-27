import { test, expect } from '@playwright/test';

test('POST /booking - Negative Test', async ({ request }) => {

  // Send request with missing mandatory fields
  const response = await request.post(
    'https://restful-booker.herokuapp.com/booking',
    {
      data: {
        firstname: '',
        lastname: '',
      }
    }
  );

  // Verify response status
  expect(response.status()).not.toBe(200);

  console.log('Status Code:', response.status());

});