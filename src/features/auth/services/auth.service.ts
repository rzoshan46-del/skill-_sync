import { supabase } from '../../../shared/lib/supabase';

interface AuthResponse {
  data: any;
  error: string | null;
}

interface Session {
  user: any;
  access_token: string;
}

export const authService = {
  async signUp(email: string, password: string): Promise<AuthResponse> {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        return {
          data: null,
          error: error.message || 'Failed to sign up',
        };
      }

      return {
        data: data?.user,
        error: null,
      };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : 'Unknown error occurred',
      };
    }
  },

  async signIn(email: string, password: string): Promise<AuthResponse> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        return {
          data: null,
          error: error.message || 'Failed to sign in',
        };
      }

      return {
        data: data?.user,
        error: null,
      };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : 'Unknown error occurred',
      };
    }
  },

  async signOut(): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        return {
          error: error.message || 'Failed to sign out',
        };
      }

      return { error: null };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : 'Unknown error occurred',
      };
    }
  },

  async getSession(): Promise<Session | null> {
    try {
      const { data } = await supabase.auth.getSession();
      return data?.session || null;
    } catch (err) {
      console.error('Failed to get session:', err);
      return null;
    }
  },

  onAuthStateChange(
    callback: (event: string, session: Session | null) => void
  ) {
    const { data } = supabase.auth.onAuthStateChange((event: string, session: any) => {
      callback(event, session as Session | null);
    });

    return data?.subscription;
  },
};
