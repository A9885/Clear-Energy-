// For Android emulator, use http://10.0.2.2:4000
// For physical device, use your machine's LAN IP (e.g. http://192.168.1.6:4000)
const BASE_URL = 'http://localhost:4000';

function generateIdempotencyKey(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 10)}`;
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit & { signal?: AbortSignal } = {},
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) ?? {}),
  };

  const method = (options.method ?? 'GET').toUpperCase();

  if (method === 'POST' || method === 'PATCH' || method === 'PUT') {
    headers['Idempotency-Key'] = generateIdempotencyKey();
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}
