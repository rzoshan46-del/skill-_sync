import { useState } from 'react';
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

type JobFormData = Omit<Job, 'id' | 'created_at'>;

interface UsePostJobReturn {
  submit: (data: JobFormData) => Promise<{ error: string | null }>;
  loading: boolean;
  error: string | null;
}

export const usePostJob = (): UsePostJobReturn => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (data: JobFormData) => {
    setLoading(true);
    setError(null);

    const result = await jobsService.createJob(data);

    if (result.error) {
      setError(result.error);
      setLoading(false);
      return { error: result.error };
    }

    setLoading(false);
    return { error: null };
  };

  return {
    submit,
    loading,
    error,
  };
};
