// hooks/useAuth.ts
// Auth hook for Supabase session lifecycle and actions.

import { useCallback, useEffect, useState } from 'react';
import { getSession, onAuthStateChange, signIn, signOut, signUp } from '../services/authService';
import type { User } from '@supabase/supabase-js';

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadSession = async () => {
      try {
        const session = await getSession();
        if (!isMounted) {
          return;
        }
        setUser(session?.user ?? null);
      } catch (authError) {
        if (!isMounted) {
          return;
        }
        setError((authError as Error).message || 'Unable to load authentication state.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    const { data } = onAuthStateChange((event, session) => {
      if (!isMounted) {
        return;
      }
      setUser(session?.user ?? null);
      if (event === 'SIGNED_OUT') {
        setError(null);
      }
    });

    loadSession();

    return () => {
      isMounted = false;
      data?.subscription?.unsubscribe?.();
    };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const { data, error } = await signIn(email, password);
      if (error) {
        throw error;
      }
      setUser(data.user ?? null);
      return data;
    } catch (authError) {
      const message = (authError as Error).message || 'Unable to sign in.';
      setError(message);
      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const { data, error } = await signUp(email, password);
      if (error) {
        throw error;
      }
      setUser(data.user ?? null);
      return data;
    } catch (authError) {
      const message = (authError as Error).message || 'Unable to sign up.';
      setError(message);
      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      await signOut();
      setUser(null);
    } catch (authError) {
      const message = (authError as Error).message || 'Unable to sign out.';
      setError(message);
      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    user,
    isLoading,
    error,
    login,
    register,
    logout,
  };
};
