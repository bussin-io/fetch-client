import { createFetchClient } from '@bussin/fetch-client';
import { loggingMiddleware, jsonTransformMiddleware } from '@bussin/fetch-client/middleware';

type HttpBinGet = {
  args: Record<string, string>;
  headers: Record<string, string>;
  origin: string;
  url: string;
};

const client = createFetchClient({
  middleware: [
    loggingMiddleware({ logger: console, bodyPreviewMax: 300 }),
    jsonTransformMiddleware,
  ],
});

async function main() {
  const res = await client<HttpBinGet>({
    base: 'https://httpbin.org',
    path: '/get',
    method: 'GET',
    query: { from: 'middleware', demo: 'json+logging' },
    headers: { accept: 'application/json' },
  });

  // data is parsed by jsonTransformMiddleware
  console.log('args:', res.data?.args);
  console.log('origin:', res.data?.origin);
}

main().catch(err => {
  console.error('mw-json-logging error:', err);
  process.exitCode = 1;
});
