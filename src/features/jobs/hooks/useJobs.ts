import { useEffect, useState } from 'react';
import { jobsService } from '../services/jobs.service';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary?: string;
  description?: string;
  required_skills: string[];
  created_at: string;
}

interface UseJobsReturn {
  jobs: Job[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useJobs = (): UseJobsReturn => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    const result = await jobsService.getJobs();

    if (result.error) {
      setError(result.error);
      setJobs([]);
    } else {
      setJobs((result.data as Job[]) || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return {
    jobs,
    loading,
    error,
    refetch: fetchJobs,
  };
};
