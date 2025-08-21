import { createFetchClient } from '@bussin/fetch-client';

const client = createFetchClient();

async function demoGet() {
  const res = await client({
    base: 'https://httpbin.org',
    path: '/get',
    method: 'GET',
    query: { from: 'core', demo: 'true' },
    headers: { accept: 'application/json' },
    timeoutMs: 10_000,
  });

  console.log('GET status:', res.status, res.ok, res.url);

  // Core returns raw text (bodyText). You parse if you want JSON:
  const json = JSON.parse(res.bodyText);
  console.log('GET args:', json.args);
}

async function demoPost() {
  // Core does NOT auto-JSON body — you set headers and stringified body yourself
  const body = JSON.stringify({ hello: 'world', from: 'core' });

  const res = await client({
    base: 'https://httpbin.org',
    path: '/post',
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
    },
    body,
    timeoutMs: 10_000,
  });

  console.log('POST status:', res.status, res.ok);

  const json = JSON.parse(res.bodyText);
  console.log('POST json echoed:', json.json); // httpbin echoes your JSON here
}

async function main() {
  await demoGet();
  await demoPost();
}

main().catch(err => {
  console.error('core-basic error:', err);
  process.exitCode = 1;
});
