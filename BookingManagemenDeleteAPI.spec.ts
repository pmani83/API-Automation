import { test, expect } from '@playwright/test';

test('DELETE /booking/:id - Positive Test', async ({ request }) => {

  // Step 1: Create Booking
  const createResponse = await request.post(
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
        additionalneeds: 'Breakfast'
      }
    }
  );

  const createBody = await createResponse.json();
  const bookingId = createBody.bookingid;

  // Step 2: Generate Auth Token
  const authResponse = await request.post(
    'https://restful-booker.herokuapp.com/auth',
    {
      data: {
        username: 'admin',
        password: 'password123'
      }
    }
  );

  const authBody = await authResponse.json();
  const token = authBody.token;

  // Step 3: Delete Booking
  const deleteResponse = await request.delete(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`,
    {
      headers: {
        Cookie: `token=${token}`
      }
    }
  );

  // Verify Status Code
  expect(deleteResponse.status()).toBe(201);

  console.log('Booking Deleted Successfully');

});