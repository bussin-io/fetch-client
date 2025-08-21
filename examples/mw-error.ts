import { createFetchClient } from '@bussin/fetch-client';
import {
  errorMiddleware,
  jsonTransformMiddleware,
  loggingMiddleware,
} from '@bussin/fetch-client/middleware';

class HttpError extends Error {}

const client = createFetchClient({
  middleware: [
    loggingMiddleware({ logger: console }),
    jsonTransformMiddleware,
    // Throw for any non-2xx/3xx status:
    errorMiddleware((_req, res) => !res.ok, HttpError),
  ],
});

async function good() {
  const res = await client({
    base: 'https://httpbin.org',
    path: '/status/200',
    method: 'GET',
  });
  console.log('good:', res.status, res.ok);
}

async function bad() {
  // This endpoint returns 404; error middleware will throw HttpError
  await client({
    base: 'https://httpbin.org',
    path: '/status/404',
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

async function main() {
  await good();

  try {
    await bad();
  } catch (err: any) {
    console.log('Caught HttpError:', err?.message);
    // You still have access to the normalized response on err.response if your implementation attaches it
    if (err?.response) {
      console.log('status on error:', err.response.status);
      console.log('body on error:', err.response.bodyText?.slice(0, 200));
    }
  }
}

main().catch(err => {
  console.error('mw-error top-level:', err);
  process.exitCode = 1;
});
