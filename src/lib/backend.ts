const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, '');

function missingBackendError(): Error {
  return new Error(
    'The PartyPlay backend is not configured. Set VITE_API_BASE_URL in Vercel and redeploy.'
  );
}

export function getApiUrl(path: string): string {
  if (import.meta.env.PROD && !apiBaseUrl) {
    throw missingBackendError();
  }
  return apiBaseUrl ? `${apiBaseUrl}${path}` : path;
}

export function getWebSocketUrl(): string {
  const configuredUrl = import.meta.env.VITE_WS_URL?.trim();
  if (configuredUrl) return configuredUrl;

  if (apiBaseUrl) {
    const url = new URL('/ws', apiBaseUrl);
    url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:';
    return url.toString();
  }

  if (import.meta.env.PROD) {
    throw missingBackendError();
  }

  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${protocol}//${window.location.host}/ws`;
}

export async function readJsonResponse<T>(response: Response): Promise<T> {
  const body = await response.text();
  try {
    return JSON.parse(body) as T;
  } catch {
    throw new Error(
      `The backend returned a non-JSON response (HTTP ${response.status}). Check VITE_API_BASE_URL and ensure the backend is running.`
    );
  }
}
