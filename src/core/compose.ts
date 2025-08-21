import type { Middleware, StdRequest, StdResponse } from './types';

export type Terminal = (req: StdRequest) => Promise<StdResponse<any>>;

export function compose(middleware: Middleware[], terminal: Terminal) {
  return function run(initialReq: StdRequest): Promise<StdResponse<any>> {
    let idx = -1;
    async function dispatch(i: number, req: StdRequest): Promise<StdResponse<any>> {
      if (i <= idx) throw new Error('next() called multiple times');
      idx = i;
      const fn = middleware[i];
      if (fn) {
        return fn(req, nextReq => dispatch(i + 1, nextReq ?? req));
      }
      return terminal(req);
    }
    return dispatch(0, initialReq);
  };
}
