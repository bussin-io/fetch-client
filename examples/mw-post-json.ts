import { createFetchClient } from '@bussin/fetch-client';
import {
  loggingMiddleware,
  jsonTransformMiddleware,
  errorMiddleware,
} from '@bussin/fetch-client/middleware';

class HttpError extends Error {}

const client = createFetchClient({
  middleware: [
    loggingMiddleware({ logger: console }),
    jsonTransformMiddleware,
    errorMiddleware((_req, res) => !res.ok, HttpError),
  ],
});

async function main() {
  const res = await client<{ json: any }>({
    base: 'https://httpbin.org',
    path: '/post',
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    // You can still pre-stringify, or let a JSON-stringify middleware do it if you add one later
    body: JSON.stringify({ hello: 'middleware', n: 42 }),
  });

  console.log('echoed json:', res.data?.json);
}

main().catch(err => {
  console.error('mw-post-json error:', err);
  process.exitCode = 1;
});
