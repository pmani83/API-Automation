import { test, expect } from '@playwright/test';

test('POST /auth - Generate token successfully', async ({ request }) => {
  const response = await request.post('https://restful-booker.herokuapp.com/auth', {
    data: {
      username: 'admin',
      password: 'password123'
    },
    headers: {
      'Content-Type': 'application/json'
    }
  });

  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  console.log(responseBody);

  expect(responseBody).toHaveProperty('token');
  expect(responseBody.token).not.toBe('');
});