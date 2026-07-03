// services/authService.ts
// Authentication-related API and business logic.

import { getSupabaseClient } from '../lib/supabase';
import type { AuthResponse, Session, User } from '@supabase/supabase-js';

export type AuthSession = Session | null;

export const signIn = async (email: string, password: string) => {
  const supabase = getSupabaseClient();
  return await supabase.auth.signInWithPassword({ email, password });
};

export const signUp = async (email: string, password: string) => {
  const supabase = getSupabaseClient();
  return await supabase.auth.signUp({ email, password });
};

export const signOut = async () => {
  const supabase = getSupabaseClient();
  return await supabase.auth.signOut();
};

export const getSession = async (): Promise<AuthSession> => {
  const supabase = getSupabaseClient();
  const { data } = await supabase.auth.getSession();
  return data?.session ?? null;
};

export const onAuthStateChange = (
  callback: (event: string, session: Session | null) => void,
) => {
  const supabase = getSupabaseClient();
  return supabase.auth.onAuthStateChange(callback);
};
