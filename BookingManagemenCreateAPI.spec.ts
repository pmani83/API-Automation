import { test, expect } from '@playwright/test';

test('POST /booking - Positive Test', async ({ request }) => {

  const response = await request.post(
    'https://restful-booker.herokuapp.com/booking',
    {
      data: {
        firstname: 'Manikandan',
        lastname: 'P',
        totalprice: 1000,
        depositpaid: true,
        bookingdates: {
          checkin: '2026-05-27',
          checkout: '2026-05-30'
        },
        
      }
    }
  );

  // Verify status code
  expect(response.status()).toBe(200);

  // Convert response to JSON
  const responseBody = await response.json();

  console.log(responseBody);

  // Verify booking id generated
  expect(responseBody.bookingid).toBeTruthy();

});