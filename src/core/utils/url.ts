export function buildUrl(base: string, path = '', query?: Record<string, any>): URL {
  const url = new URL(path || '', base);
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v === undefined || v === null) continue;
      url.searchParams.set(k, String(v));
    }
  }
  return url;
}

export function toHeaderObject(headers: Headers): Record<string, string> {
  const obj: Record<string, string> = {};
  for (const [k, v] of headers.entries()) obj[k.toLowerCase()] = v;
  return obj;
}

export function redactHeaders(h?: Record<string, string>): Record<string, string> | undefined {
  if (!h) return h;
  const clone = { ...h };
  for (const key of Object.keys(clone)) {
    if (key.toLowerCase() === 'authorization') clone[key] = 'REDACTED';
  }
  return clone;
}
