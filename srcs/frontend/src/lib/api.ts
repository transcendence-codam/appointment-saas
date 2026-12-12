import { useEffect, useState } from 'react';
import { isApiError } from '@appointment-saas/shared';
import { ApiRequestError } from './types';

// GET a JSON endpoint and track loading/error state
export function useApi<T>(url: string) {
  const [result, setResult] = useState<{ url: string; data?: T; error?: string } | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch(url)
      .then(async (res) => {
        if (!res.ok) {
          throw new Error((await res.json().catch(() => null))?.message ?? res.statusText);
        }

        return res.json() as Promise<T>;
      })
      .then((data) => !cancelled && setResult({ url, data }))
      .catch((err: Error) => !cancelled && setResult({ url, error: err.message }));

    return () => {
      cancelled = true;
    };
  }, [url]);

  const current = result?.url === url ? result : null;
  return { data: current?.data ?? null, error: current?.error ?? null, loading: !current };
}

// POST a JSON body and return the JSON response
export async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const json: unknown = await res.json().catch(() => null);

  if (!res.ok) {
    if (isApiError(json)) {
      throw new ApiRequestError(json.message, json.code);
    }

    throw new ApiRequestError(res.statusText);
  }

  return json as T;
}
