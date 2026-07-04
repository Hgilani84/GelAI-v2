// components/AuthProvider.tsx
// Auth context provider to manage Supabase authentication state.

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  getSession,
  onAuthStateChange,
  resetPasswordForEmail,
  updatePassword,
  signIn,
  signOut,
  signUp,
} from '../services/authService';
import type { User } from '@supabase/supabase-js';

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  sendPasswordReset: (email: string, redirectTo: string) => Promise<void>;
  resetPassword: (password: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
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
      } catch (sessionError) {
        if (isMounted) {
          setError((sessionError as Error).message);
        }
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

  const sendPasswordReset = useCallback(async (email: string, redirectTo: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const { error } = await resetPasswordForEmail(email, redirectTo);
      if (error) {
        throw error;
      }
    } catch (authError) {
      const message = (authError as Error).message || 'Unable to send reset email.';
      setError(message);
      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const resetPassword = useCallback(async (password: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const { data, error } = await updatePassword(password);
      if (error) {
        throw error;
      }
      setUser(data.user ?? null);
    } catch (authError) {
      const message = (authError as Error).message || 'Unable to reset password.';
      setError(message);
      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value = useMemo(
    () => ({ user, isLoading, error, login, register, logout, sendPasswordReset, resetPassword }),
    [user, isLoading, error, login, register, logout, sendPasswordReset, resetPassword],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider.');
  }
  return context;
};
