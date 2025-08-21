import { compose, type Terminal } from './compose';
import type { ClientOptions, FetchLike, StdRequest, StdResponse } from './types';
import { buildUrl, toHeaderObject } from './utils';

function makeCoreTerminal(fetchImpl?: FetchLike): Terminal {
  const fetchFn: FetchLike = fetchImpl ?? (globalThis.fetch as any);
  if (!fetchFn) {
    throw new Error(
      'No fetch implementation found. Provide one via ClientOptions.fetch or use Node 18+.',
    );
  }

  return async (req: StdRequest): Promise<StdResponse<any>> => {
    const url = buildUrl(req.base, req.path || '', req.query);

    const hasTimeout = typeof req.timeoutMs === 'number' && req.timeoutMs! > 0;
    const upstreamSignal = req.signal ?? null;
    let controller: AbortController | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    let signal: AbortSignal | null = upstreamSignal;

    if (hasTimeout) {
      controller = new AbortController();
      if (upstreamSignal) {
        if ((upstreamSignal as any).aborted) controller.abort((upstreamSignal as any).reason);
        else
          upstreamSignal.addEventListener(
            'abort',
            () => controller!.abort((upstreamSignal as any).reason),
            { once: true },
          );
      }
      timeoutId = setTimeout(() => controller!.abort(new Error('Request timeout')), req.timeoutMs);
      signal = controller.signal;
    }

    const init: RequestInit = {
      ...(req.fetchOptions || {}),
      method: (req.method || 'GET').toUpperCase(),
      headers: req.headers,
      body: req.body ?? null,
      signal: signal ?? undefined,
    };

    try {
      const response = await fetchFn(url, init);

      let bodyText = '';
      try {
        bodyText = await response.clone().text();
      } catch {}

      const std: StdResponse<any> = {
        url: url.href,
        status: response.status,
        statusText: response.statusText,
        ok: response.ok,
        headers: toHeaderObject(response.headers),
        bodyText,
      };

      return std;
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  };
}

export function createFetchClient(options: ClientOptions = {}) {
  const terminal = makeCoreTerminal(options.fetch);
  const chain = options.middleware ?? [];
  const runner = compose(chain, terminal);

  return function fetchClient<T = unknown>(request: StdRequest): Promise<StdResponse<T>> {
    return runner(request) as Promise<StdResponse<T>>;
  };
}
