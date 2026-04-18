import { useEffect, useState } from 'react';
import { authService } from '../services/auth.service';

interface Session {
  user: { id: string; email: string };
  access_token: string;
}

export const useSession = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authService.getSession().then((sess) => {
      setSession(sess);
      setLoading(false);
    });

    const subscription = authService.onAuthStateChange((_event, sess) => {
      setSession(sess);
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  return { session, loading };
};
