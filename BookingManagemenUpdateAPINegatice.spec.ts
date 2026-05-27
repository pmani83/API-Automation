import { test, expect } from '@playwright/test';

test('PUT /booking - Negative Test', async ({ request }) => {

  // Invalid booking ID
  const bookingId = 999999;

  // Update booking without authentication token
  const response = await request.put(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`,
    {
      data: {
        firstname: 'Mani',
        lastname: 'K',
        totalprice: 2000,
        depositpaid: true,
        bookingdates: {
          checkin: '2026-06-01',
          checkout: '2026-06-05'
        },
        additionalneeds: 'Lunch'
      }
    }
  );

  // Verify unauthorized response
  expect(response.status()).toBe(403);

  console.log('Status Code:', response.status());

});