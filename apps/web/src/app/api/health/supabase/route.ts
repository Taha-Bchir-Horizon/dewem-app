import { getSupabasePublicEnv } from '@formora/database';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { url, anonKey } = getSupabasePublicEnv();
  let response: Response;

  try {
    response = await fetch(new URL('/auth/v1/health', url), {
      headers: {
        apikey: anonKey,
      },
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    });
  } catch (error) {
    if (
      error instanceof TypeError ||
      (error instanceof Error &&
        (error.name === 'AbortError' || error.name === 'TimeoutError'))
    ) {
      return Response.json({ status: 'unavailable' }, { status: 503 });
    }

    throw error;
  }

  if (!response.ok) {
    return Response.json({ status: 'unavailable' }, { status: 503 });
  }

  return Response.json({ status: 'ok' });
}
