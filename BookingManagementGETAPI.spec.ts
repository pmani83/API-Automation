import { test, expect } from '@playwright/test';

test('GET /booking - Positive: Get all booking IDs', async ({ request }) => {
  const response = await request.get('https://restful-booker.herokuapp.com/booking');

  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  console.log(responseBody);

  expect(Array.isArray(responseBody)).toBeTruthy();
  expect(responseBody.length).toBeGreaterThan(0);

  for (const booking of responseBody) {
    expect(booking).toHaveProperty('bookingid');
    expect(typeof booking.bookingid).toBe('number');
  }
});