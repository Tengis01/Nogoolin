'use server';

import { createClient } from '@/lib/supabase/server';

const invalidCredentials = { error: 'И-мэйл эсвэл нууц үг буруу байна' };

function adminDestination(next: string | undefined): string {
  if (typeof next !== 'string' || !next.startsWith('/') || next.startsWith('//')) return '/admin';
  const base = 'https://nogoolin.invalid';
  const url = new URL(next, base);
  if (url.origin !== base || (url.pathname !== '/admin' && !url.pathname.startsWith('/admin/'))) {
    return '/admin';
  }
  return `${url.pathname}${url.search}${url.hash}`;
}

export async function signInAdmin(email: string, password: string, next?: string) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) return invalidCredentials;

  const { data: profile } = await supabase
    .from('users')
    .select('role')
    .eq('id', data.user.id)
    .single();
  if (profile?.role !== 'admin') {
    await supabase.auth.signOut({ scope: 'local' });
    return invalidCredentials;
  }

  return { destination: adminDestination(next) };
}