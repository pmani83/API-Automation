import { test, expect } from '@playwright/test';

test('DELETE /booking/:id - Negative Test', async ({ request }) => {

  // Invalid Booking ID
  const invalidBookingId = 999999;

  // Delete booking without auth token
  const response = await request.delete(
    `https://restful-booker.herokuapp.com/booking/${invalidBookingId}`
  );

  // Verify unauthorized status
  expect(response.status()).toBe(403);

  console.log('Status Code:', response.status());

});