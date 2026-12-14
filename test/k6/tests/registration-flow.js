import http from 'k6/http';
import { check, sleep } from 'k6';

import { BASE_URL, THINK_TIME } from '../config/env.js';
import { authHeaders } from '../helpers/auth.js';

export const options = {
  vus: 1,
  iterations: 1,
  thresholds: {
    checks: ['rate>0.90'],
    http_req_failed: ['rate<0.05'],
  },
};

export default function () {
  const uniqueId = `${Date.now()}-${__VU}-${__ITER}`;

  const user = {
    name: `QA Performance ${uniqueId}`,
    email: `qa.k6.${uniqueId}@example.test`,
    password: 'K6Test123!',
  };

  // 1. Cadastro com dados únicos
  const registrationResponse = http.post(
    `${BASE_URL}/auth/register`,
    JSON.stringify(user),
    {
      headers: { 'Content-Type': 'application/json' },
      tags: { endpoint: 'register' },
    }
  );

  const registrationOK = check(registrationResponse, {
    'cadastro realizado com status 201': (r) => r.status === 201,
    'cadastro retornou dados da pessoa': (r) => Boolean(r.json('user')),
  });

  if (!registrationOK) {
    return;
  }

  sleep(THINK_TIME);

  // 2. Login com a pessoa recém-cadastrada
  const loginResponse = http.post(
    `${BASE_URL}/auth/login`,
    JSON.stringify({
      email: user.email,
      password: user.password,
    }),
    {
      headers: { 'Content-Type': 'application/json' },
      tags: { endpoint: 'registration_login' },
    }
  );

  const token = loginResponse.json('token');

  const loginOK = check(loginResponse, {
    'login da pessoa cadastrada retornou status 200': (r) => r.status === 200,
    'login retornou token JWT': () => Boolean(token),
  });

  if (!loginOK) {
    return;
  }

  sleep(THINK_TIME);

  // 3. Reutilização do JWT em uma rota protegida
  const profileResponse = http.get(
    `${BASE_URL}/auth/me`,
    {
      ...authHeaders(token),
      tags: { endpoint: 'authenticated_profile' },
    }
  );

  check(profileResponse, {
    'consulta autenticada retornou status 200': (r) => r.status === 200,
  });
}
