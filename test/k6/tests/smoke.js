import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';

import { BASE_URL, THINK_TIME } from '../config/env.js';
import { authenticate, authHeaders } from '../helpers/auth.js';

const products = new SharedArray('products', function () {
  return JSON.parse(open('../data/products.json'));
});

const searchTerms = new SharedArray('search terms', function () {
  return JSON.parse(open('../data/search-terms.json'));
});

export const options = {
  vus: 1,
  iterations: 1,
  thresholds: {
    checks: ['rate>0.90'],
    http_req_failed: ['rate<0.05'],
  },
};

export function setup() {
  return { token: authenticate() };
}

export default function (data) {
  const product = products[__ITER % products.length];
  const search = searchTerms[__ITER % searchTerms.length];

  const productResponse = http.get(
    `${BASE_URL}/products/${product.id}`,
    { tags: { endpoint: 'product_detail' } }
  );

  check(productResponse, {
    'produto consultado com sucesso': (r) => r.status === 200,
    'produto possui identificador': (r) => r.json('id') === product.id,
  });

  sleep(THINK_TIME);

  const searchResponse = http.get(
    `${BASE_URL}/search/products?q=${encodeURIComponent(search.term)}`,
    { tags: { endpoint: 'product_search' } }
  );

  check(searchResponse, {
    'busca respondeu com sucesso': (r) => r.status === 200,
    'busca retornou estrutura de resposta': (r) => r.json() !== null,
  });

  sleep(THINK_TIME);

  const ordersResponse = http.get(
    `${BASE_URL}/orders`,
    authHeaders(data.token)
  );

  check(ordersResponse, {
    'pedidos responderam sem erro de aplicação': (r) => r.status === 200,
  });
}
