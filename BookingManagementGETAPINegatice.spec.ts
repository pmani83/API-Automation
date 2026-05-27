import { test, expect } from '@playwright/test';

test('Negative Test - Invalid Booking Endpoint', async ({ request }) => {

  // Send GET request with invalid endpoint
  const response = await request.get(
    'https://restful-booker.herokuapp.com/bookings'
  );

  // Verify status code
  expect(response.status()).toBe(404);

  // Print status
  console.log('Status Code:', response.status());

});