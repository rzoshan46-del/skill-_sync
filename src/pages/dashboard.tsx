import { useEffect, useState } from 'react';
import { supabase } from '../shared/lib/supabase';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ErrorMessage } from '../shared/components/ErrorMessage';
import { Skeleton } from '../shared/components/Skeleton';

interface Profile {
  id: string;
  skills: string[];
  [key: string]: any;
}

interface ChartData {
  name: string;
  market: number;
  user: number;
}

export default function DashboardPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        // 1. Get current user
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
          setError('User not found');
          return;
        }

        // 2. Fetch profile skills
        const { data: userProfile, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        if (profileError) {
          setProfile(null);
        } else {
          setProfile(userProfile as Profile);
        }

        // 3. Mock logic for Skill Gap
        const marketData: ChartData[] = [
          {
            name: 'React',
            market: 90,
            user: userProfile?.skills?.includes('React') ? 90 : 20,
          },
          {
            name: 'Node.js',
            market: 70,
            user: userProfile?.skills?.includes('Node.js') ? 70 : 10,
          },
          {
            name: 'PostgreSQL',
            market: 80,
            user: userProfile?.skills?.includes('PostgreSQL') ? 80 : 0,
          },
          {
            name: 'Tailwind',
            market: 60,
            user: userProfile?.skills?.includes('Tailwind') ? 60 : 30,
          },
        ];
        setChartData(marketData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Error loading dashboard:', err);
      } finally {
        setLoading(false);
      }
    };

    getDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-8 py-6">
        <header>
          <h1 className="text-3xl font-bold text-slate-900">Your Skill Analysis</h1>
          <p className="text-slate-500">Comparing your profile to current market demand</p>
        </header>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <Skeleton height="320px" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 py-6">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Your Skill Analysis</h1>
        <p className="text-slate-500">Comparing your profile to current market demand</p>
      </header>

      {error && <ErrorMessage message={error} />}

      {/* THE CHART SECTION */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="market" fill="#3b82f6" name="Market Demand" />
              <Bar dataKey="user" fill="#10b981" name="Your Skill Level" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Profile Info */}
      {profile && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Your Profile</h2>
          <div className="space-y-2">
            <p className="text-slate-700">
              <span className="font-semibold">Skills:</span> {profile.skills?.join(', ') || 'No skills added'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
