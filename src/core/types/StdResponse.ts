export interface StdResponse<T = unknown> {
  url: string;
  status: number;
  statusText: string;
  ok: boolean;
  headers: Record<string, string>;
  /** Raw response body text */
  bodyText: string;
  /** Parsed body (JSON when parse succeeded; otherwise same as bodyText) */
  data?: T;
}
