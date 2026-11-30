
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 1,
  duration: '10s',

  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
    checks: ['rate>0.99'],
  },
};

export default function () {
  const url = 'https://dummyjson.com/products';

  const response = http.get(url);

  check(response, {
    'status code é 200': (r) => r.status === 200,
    'resposta contém produtos': (r) => {
      const body = r.json();
      return body.products && body.products.length > 0;
    },
    'resposta é JSON': (r) =>
      r.headers['Content-Type'] &&
      r.headers['Content-Type'].includes('application/json'),
  });

  sleep(1);
}

