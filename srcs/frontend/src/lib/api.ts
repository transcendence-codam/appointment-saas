import { useEffect, useState } from 'react';
import { isApiError } from '@appointment-saas/shared';

export class ApiRequestError extends Error {
  readonly code?: string;

  constructor(message: string, code?: string) {
    super(message);
    this.name = 'ApiRequestError';
    this.code = code;
  }
}

/**
 * method sends a request to a server (fetch)
 * awaits for response and tries to read it as JSON (or sets null)
 * throws ApiRequestError if server unreachable, or returns error
 */
async function request<T>(url: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, init);
  } catch {
    throw new ApiRequestError('Could not reach the server, please check your connection');
  }

  const json: unknown = await res.json().catch(() => null);

  if (!res.ok) {
    if (isApiError(json)) {
      throw new ApiRequestError(json.message, json.code);
    }
    throw new ApiRequestError(res.statusText || `Request failed with status ${res.status}`);
  }

  return json as T;
}

/**
 * helper for GET calls to server and track loading/error state
 * returns data/error/loading
 */
export function useApi<T>(url: string) {
  const [result, setResult] = useState<{
    url: string;
    data?: T;
    error?: ApiRequestError;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;

    request<T>(url)
      .then((data) => !cancelled && setResult({ url, data }))
      .catch((error: ApiRequestError) => !cancelled && setResult({ url, error }));

    return () => {
      cancelled = true;
    };
  }, [url]);

  const current = result?.url === url ? result : null;
  return { data: current?.data ?? null, error: current?.error ?? null, loading: !current };
}

/**
 * helper to make POST calls to server
 * sends fprm data to server and returns server response
 */
export function postJson<T>(url: string, body: unknown): Promise<T> {
  return request<T>(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}
