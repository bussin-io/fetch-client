import type { Middleware } from '@bussin/fetch-client';

export const jsonTransformMiddleware: Middleware = async (req, next) => {
  const res = await next(req);

  const ct = res.headers['content-type'] || '';
  const looksJson =
    ct.includes('application/json') ||
    (/^\s*[\[{]/.test(res.bodyText) && /[\]}]\s*$/.test(res.bodyText));

  if (looksJson && typeof res.bodyText === 'string' && res.bodyText.length) {
    try {
      (res as any).data = JSON.parse(res.bodyText);
    } catch {
      (res as any).data = res.bodyText;
    }
  } else {
    (res as any).data = res.bodyText;
  }

  return res;
};
