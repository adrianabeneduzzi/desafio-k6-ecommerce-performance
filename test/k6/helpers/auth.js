import http from 'k6/http';
import { check } from 'k6';
import { BASE_URL, USER_EMAIL, USER_PASSWORD } from '../config/env.js';

export function authenticate() {
  const response = http.post(
    `${BASE_URL}/auth/login`,
    JSON.stringify({
      email: USER_EMAIL,
      password: USER_PASSWORD,
    }),
    {
      headers: { 'Content-Type': 'application/json' },
      tags: { endpoint: 'login' },
    }
  );

  check(response, {
    'login realizado com status 200': (r) => r.status === 200,
    'login retornou token JWT': (r) => Boolean(r.json('token')),
  });

  if (response.status !== 200 || !response.json('token')) {
    throw new Error(`Falha na autenticação: HTTP ${response.status}`);
  }

  return response.json('token');
}

export function authHeaders(token) {
  return {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  };
}
