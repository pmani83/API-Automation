import { test, expect } from '@playwright/test';

test('PUT /booking - Positive Test', async ({ request }) => {

  // Step 1: Create Booking
  const createResponse = await request.post(
    'https://restful-booker.herokuapp.com/booking',
    {
      data: {
        firstname: 'Mani',
        lastname: 'K',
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

  // Step 2: Generate Token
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

  // Step 3: Update Booking
  const updateResponse = await request.put(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`,
    {
      headers: {
        Cookie: `token=${token}`
      },
      data: {
        firstname: 'UpdatedMani',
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

  // Verify status
  expect(updateResponse.status()).toBe(200);

  const updateBody = await updateResponse.json();

  console.log(updateBody);

  // Verify updated value
  expect(updateBody.firstname).toBe('UpdatedMani');

});