
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 5 },
    { duration: '20s', target: 10 },
    { duration: '10s', target: 0 },
  ],

  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
    checks: ['rate>0.99'],
  },
};

export default function () {
  const response = http.get('https://dummyjson.com/products');

  check(response, {
    'status é 200': (r) => r.status === 200,
    'tempo de resposta abaixo de 1 segundo': (r) =>
      r.timings.duration < 1000,
    'resposta contém produtos': (r) =>
      r.json('products')?.length > 0,
  });

  sleep(1);
}
