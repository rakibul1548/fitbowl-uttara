import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';

const ADMIN_SESSION_KEY = 'fitbowl_admin_session_v1';

export async function loginAdmin(email: string, password: string): Promise<{ success: boolean; error?: string }> {
  // 1. If Supabase is configured with real auth
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (!error && data.user) {
        if (typeof window !== 'undefined') {
          localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify({ email: data.user.email, role: 'admin' }));
        }
        return { success: true };
      }
    } catch (e: any) {
      console.warn('Supabase auth failed, checking admin credentials:', e);
    }
  }

  // 2. Default Administrator Credentials for store managers
  if (
    (email === 'admin@fitbowl.com' && password === 'Fitbowl2026!') ||
    (email === 'admin@fitbowl-uttara.com' && password === 'Fitbowl2026!')
  ) {
    if (typeof window !== 'undefined') {
      localStorage.setItem(
        ADMIN_SESSION_KEY,
        JSON.stringify({
          email,
          role: 'admin',
          name: 'Fitbowl Manager',
          loginTime: new Date().toISOString(),
        })
      );
    }
    return { success: true };
  }

  return { success: false, error: 'Invalid email or password. Use admin@fitbowl.com / Fitbowl2026!' };
}

export function logoutAdmin(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(ADMIN_SESSION_KEY);
  }
  if (isSupabaseConfigured && supabase) {
    supabase.auth.signOut().catch(() => {});
  }
}

export function isAdminLoggedIn(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const session = localStorage.getItem(ADMIN_SESSION_KEY);
    return Boolean(session);
  } catch {
    return false;
  }
}
