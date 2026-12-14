import http from 'k6/http';
import { check } from 'k6';

import { BASE_URL } from '../config/env.js';
import { productsResponseTime, applicationErrors, applicationErrorRate } from '../metrics/custom.js';

export const options = {
  scenarios: {
    open_model: {
      executor: 'constant-arrival-rate',
      rate: 65,
      timeUnit: '1s',
      duration: '20s',
      preAllocatedVUs: 70,
      maxVUs: 100,
      gracefulStop: '5s',
    },
  },
  thresholds: {
    checks: ['rate>0.90'],
    http_req_failed: ['rate<0.05'],
    products_response_time: ['avg<3000'],
  },
};

export default function () {
  const response = http.get(`${BASE_URL}/products`, {
    tags: { endpoint: 'products_list' },
  });

  productsResponseTime.add(response.timings.duration);

  const hasApplicationError = response.status >= 500;
  applicationErrorRate.add(hasApplicationError);

  if (hasApplicationError) {
    applicationErrors.add(1);
  }

  check(response, {
    'listagem de produtos retornou status 200': (r) => r.status === 200,
    'listagem retornou uma resposta válida': (r) => r.json() !== null,
  });
}
