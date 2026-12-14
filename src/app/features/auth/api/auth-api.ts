export async function checkSession(): Promise<unknown> {
  const response = await fetch('/api/auth/session', { credentials: 'include' });
  if (!response.ok) {
    throw new Error(`Session request failed: ${String(response.status)}`);
  }
  return response.json() as Promise<unknown>;
}
