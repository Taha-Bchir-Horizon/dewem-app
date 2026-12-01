import type { User } from '@supabase/supabase-js';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@formora/database/types';

export class AuthenticationRequiredError extends Error {
  constructor() {
    super('An authenticated user is required.');
    this.name = 'AuthenticationRequiredError';
  }
}

export async function getAuthenticatedUser(
  client: SupabaseClient<Database>,
): Promise<User | null> {
  const { data, error } = await client.auth.getUser();

  if (error) {
    throw error;
  }

  return data.user;
}

export async function requireAuthenticatedUser(
  client: SupabaseClient<Database>,
): Promise<User> {
  const user = await getAuthenticatedUser(client);

  if (!user) {
    throw new AuthenticationRequiredError();
  }

  return user;
}
