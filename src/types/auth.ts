// types/auth.ts
import type { User } from '@supabase/supabase-js';

export interface AuthFormValues {
  email: string;
  password: string;
}

export type AuthUser = User;
