import { supabase } from '../../../shared/lib/supabase';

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

interface JobResponse {
  data: Job[] | Job | null;
  error: string | null;
}

export const jobsService = {
  async getJobs(): Promise<JobResponse> {
    try {
      const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        return {
          data: null,
          error: error.message || 'Failed to fetch jobs',
        };
      }

      return {
        data: (data as Job[]) || [],
        error: null,
      };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : 'Unknown error occurred',
      };
    }
  },

  async getJobById(id: string): Promise<JobResponse> {
    try {
      const { data, error } = await supabase
        .from('jobs')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        return {
          data: null,
          error: error.message || 'Failed to fetch job',
        };
      }

      return {
        data: (data as Job) || null,
        error: null,
      };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : 'Unknown error occurred',
      };
    }
  },

  async createJob(job: Omit<Job, 'id' | 'created_at'>): Promise<JobResponse> {
    try {
      const { data, error } = await supabase
        .from('jobs')
        .insert([job])
        .select()
        .single();

      if (error) {
        return {
          data: null,
          error: error.message || 'Failed to create job',
        };
      }

      return {
        data: (data as Job) || null,
        error: null,
      };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : 'Unknown error occurred',
      };
    }
  },

  async deleteJob(id: string): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase.from('jobs').delete().eq('id', id);

      if (error) {
        return {
          error: error.message || 'Failed to delete job',
        };
      }

      return { error: null };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : 'Unknown error occurred',
      };
    }
  },

  async updateJob(id: string, updates: Partial<Job>): Promise<JobResponse> {
    try {
      const { data, error } = await supabase
        .from('jobs')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) {
        return {
          data: null,
          error: error.message || 'Failed to update job',
        };
      }

      return {
        data: (data as Job) || null,
        error: null,
      };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : 'Unknown error occurred',
      };
    }
  },
};
