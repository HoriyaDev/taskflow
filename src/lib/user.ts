import type { Session } from '@supabase/supabase-js';

export function getUserFullName(session: Session | null): string {
  if (!session) return 'Guest';
  return (
    session.user.user_metadata?.full_name ??
    session.user.email?.split('@')[0] ??
    'User'
  );
}

export function getUserInitial(session: Session | null): string {
  return getUserFullName(session).charAt(0).toUpperCase();
}

export function getUserJobTitle(session: Session | null): string {
  if (!session) return '';
  return (
    (session.user.user_metadata?.job_title as string | undefined) ??
    'TaskFlow Member'
  );
}

export function formatCount(value: number): string {
  return value.toLocaleString('en-US');
}
