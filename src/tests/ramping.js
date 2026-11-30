
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 7,

  stages: [
    { duration: '30s', target: 30 },
    { duration: '90s', target: 92 },
    { duration: '90s', target: 7 },
  ],

  thresholds: {
    http_req_duration: ['p(90)<6800'],
    http_req_failed: ['rate<0.25'],
    checks: ['rate>0.90'],
  },
};

export default function () {
  const response = http.get(
    'https://dummyjson.com/products',
    { timeout: '15s' }
  );

  const statusOk = check(response, {
    'status HTTP 200': (r) => r.status === 200,
  });

  if (statusOk && response.body) {
    check(response, {
      'resposta contém produtos': (r) => {
        try {
          const body = r.json();
          return Array.isArray(body.products) &&
            body.products.length > 0;
        } catch (error) {
          return false;
        }
      },
    });
  }

  sleep(1);
}
