import type { ErrorCtor, Middleware, StdRequest, StdResponse } from '@bussin/fetch-client';

export function errorMiddleware(
  predicate: (req: StdRequest, res: StdResponse<any>) => boolean,
  ErrorType: ErrorCtor = Error,
): Middleware {
  return async (req, next) => {
    const res = await next(req);
    if (predicate(req, res)) {
      const message = `HTTP ${res.status} ${res.statusText} for ${res.url}`;
      const err = new ErrorType(message, { cause: res.data ?? res.bodyText }) as Error & {
        status?: number;
        response?: StdResponse<any>;
      };
      err.status = res.status;
      err.response = res;
      throw err;
    }
    return res;
  };
}
