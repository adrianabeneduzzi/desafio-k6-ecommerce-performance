import http from 'k6/http';
import { check } from 'k6';

import { BASE_URL } from '../config/env.js';
import { authenticate, authHeaders } from '../helpers/auth.js';

import {
  ordersResponseTime,
  applicationErrors,
  applicationErrorRate,
  successfulBusinessRequests,
} from '../metrics/custom.js';

export const options = {
  scenarios: {
    orders_error_investigation: {
      executor: 'constant-arrival-rate',
      rate: 35,
      timeUnit: '1s',
      duration: '20s',
      preAllocatedVUs: 10,
      maxVUs: 30,
      gracefulStop: '5s',
    },
  },
  thresholds: {
    checks: ['rate>0.90'],
    application_error_rate: ['rate>0.01'],
  },
};

export function setup() {
  return { token: authenticate() };
}

export default function (data) {
  const response = http.get(
    `${BASE_URL}/orders`,
    {
      ...authHeaders(data.token),
      tags: { endpoint: 'orders_error_investigation' },
    }
  );

  ordersResponseTime.add(response.timings.duration);

  const hasApplicationError = response.status >= 500;
  applicationErrorRate.add(hasApplicationError);

  if (hasApplicationError) {
    applicationErrors.add(1);
  }

  if (response.status === 200) {
    successfulBusinessRequests.add(1);
  }

  check(response, {
    'pedidos retornaram 200 ou erro de aplicação 503': (r) =>
      r.status === 200 || r.status === 503,
  });
}
