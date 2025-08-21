import type { Logger, Middleware } from '@bussin/fetch-client';
import { buildUrl } from '@bussin/fetch-client';

export interface LoggingOptions {
  logger?: Logger;
  bodyPreviewMax?: number;
  redactHeaders?: (h?: Record<string, string>) => Record<string, string> | undefined;
}

/** Default simple redactor: hides Authorization header */
function defaultRedact(h?: Record<string, string>) {
  if (!h) return h;
  const clone = { ...h };
  for (const k of Object.keys(clone)) {
    if (k.toLowerCase() === 'authorization') clone[k] = 'REDACTED';
  }
  return clone;
}

export function loggingMiddleware(opts: LoggingOptions = {}): Middleware {
  const log = opts.logger ?? { debug: (...a: any[]) => console.debug(...a) };
  const previewMax = opts.bodyPreviewMax ?? 1000;
  const redact = opts.redactHeaders ?? defaultRedact;

  return async (req, next) => {
    const started = Date.now();
    const url = buildUrl(req.base, req.path || '', req.query).href;

    log.debug('HTTP request', {
      method: (req.method || 'GET').toUpperCase(),
      url,
      headers: redact(req.headers),
      hasBody: !!req.body,
    });

    const res = await next(req);

    const durationMs = Date.now() - started;
    const bodyPreview =
      typeof res.bodyText === 'string' ? res.bodyText.slice(0, previewMax) : undefined;

    log.debug('HTTP response', {
      url: res.url,
      status: res.status,
      ok: res.ok,
      durationMs,
      bodyPreview,
      // headers: res.headers, // enable if safe
    });

    return res;
  };
}
