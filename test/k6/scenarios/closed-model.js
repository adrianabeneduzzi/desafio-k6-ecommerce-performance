import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';

import { BASE_URL, THINK_TIME } from '../config/env.js';
import { authenticate, authHeaders } from '../helpers/auth.js';

import {
  productsResponseTime,
  searchResponseTime,
  ordersResponseTime,
  applicationErrors,
  applicationErrorRate,
  successfulBusinessRequests,
} from '../metrics/custom.js';

const products = new SharedArray('products', function () {
  return JSON.parse(open('../data/products.json'));
});

const searchTerms = new SharedArray('search terms', function () {
  return JSON.parse(open('../data/search-terms.json'));
});

export const options = {
  scenarios: {
    closed_model: {
      executor: 'ramping-vus',
      startVUs: 1,
      stages: [
        { duration: '10s', target: 5 },
        { duration: '15s', target: 10 },
        { duration: '10s', target: 0 },
      ],
      gracefulRampDown: '5s',
    },
  },
  thresholds: {
    checks: ['rate>0.90'],
    http_req_failed: ['rate<0.05'],
    application_error_rate: ['rate<0.05'],
  },
};

export function setup() {
  return { token: authenticate() };
}

export default function (data) {
  const product = products[__ITER % products.length];
  const search = searchTerms[__ITER % searchTerms.length];

  // Consulta de produto
  const productResponse = http.get(
    `${BASE_URL}/products/${product.id}`,
    { tags: { endpoint: 'product_detail' } }
  );

  productsResponseTime.add(productResponse.timings.duration);

  check(productResponse, {
    'produto retornou status 200': (r) => r.status === 200,
    'produto retornou o identificador esperado': (r) =>
      r.json('id') === product.id,
  });

  sleep(THINK_TIME);

  // Busca de produtos
  const searchResponse = http.get(
    `${BASE_URL}/search/products?q=${encodeURIComponent(search.term)}`,
    { tags: { endpoint: 'product_search' } }
  );

  searchResponseTime.add(searchResponse.timings.duration);

  check(searchResponse, {
    'busca retornou status 200': (r) => r.status === 200,
    'busca retornou uma resposta válida': (r) => r.json() !== null,
  });

  sleep(THINK_TIME);

  // Consulta autenticada de pedidos
  const ordersResponse = http.get(
    `${BASE_URL}/orders`,
    {
      ...authHeaders(data.token),
      tags: { endpoint: 'orders' },
    }
  );

  ordersResponseTime.add(ordersResponse.timings.duration);

  const hasApplicationError = ordersResponse.status >= 500;
  applicationErrorRate.add(hasApplicationError);

  if (hasApplicationError) {
    applicationErrors.add(1);
  }

  if (ordersResponse.status === 200) {
    successfulBusinessRequests.add(1);
  }

  check(ordersResponse, {
    'pedidos retornaram status 200': (r) => r.status === 200,
  });

  sleep(THINK_TIME);
}
