export interface StdRequest {
  /** e.g. "https://api.example.com/" */
  base: string;
  /** "/v1/users" (leading "/" replaces base path; otherwise appends) */
  path?: string;
  /** Querystring key/values; undefined/null values are skipped */
  query?: Record<string, any>;
  /** GET/POST/PUT/DELETE/... */
  method?: string;
  headers?: Record<string, string>;
  /** Will be stringified if JSON content-type and not a string */
  body?: any;
  signal?: AbortSignal;
  /** Optional timeout in ms (AbortController) */
  timeoutMs?: number;
  /** Extra options passed to fetch (mode, credentials, etc.) */
  fetchOptions?: RequestInit;
}
