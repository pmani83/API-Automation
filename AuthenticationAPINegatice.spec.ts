import { test, expect } from '@playwright/test';

test('POST /auth - Invalid credentials', async ({ request }) => {

  const response = await request.post(
    'https://restful-booker.herokuapp.com/auth',
    {
      data: {
        username: 'wrongUser',
        password: 'wrongPassword'
      },
      headers: {
        'Content-Type': 'application/json'
      }
    }
  );

  // Validate status code
  expect(response.status()).toBe(200);

  // Convert response to JSON
  const responseBody = await response.json();

  console.log(responseBody);

  // Validate failure message
  expect(responseBody.reason).toBe('Bad credentials');
});