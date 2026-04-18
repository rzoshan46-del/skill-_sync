import { useJobs } from '../features/jobs/hooks/useJobs';
import { JobCard } from '../features/jobs/components/JobCard';
import { Search, ArrowUpDown, Briefcase } from 'lucide-react';
import { useState } from 'react';
import { ErrorMessage } from '../shared/components/ErrorMessage';
import { EmptyState } from '../shared/components/EmptyState';
import { Skeleton } from '../shared/components/Skeleton';

export default function HomePage() {
  const { jobs, loading, error, refetch } = useJobs();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  // Mock skills - In a real app, fetch from user profile
  const mySkills = ['React', 'JavaScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'];

  // Filtering Logic
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job?.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job?.required_skills?.some((s) => s?.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesTab =
      activeTab === 'All' ||
      (activeTab === 'Remote' && job?.location?.toLowerCase().includes('remote')) ||
      (activeTab === 'On-site' && !job?.location?.toLowerCase().includes('remote'));

    return matchesSearch && matchesTab;
  });

  // Sorting Logic
  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortBy === 'salary') {
      const getVal = (str?: string) => parseInt(str?.replace(/[^0-9]/g, '') || '0') || 0;
      return getVal(b?.salary) - getVal(a?.salary);
    }
    return new Date(b?.created_at).getTime() - new Date(a?.created_at).getTime();
  });

  return (
    <div className="py-8">
      {/* Header */}
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900">Find your next tech role</h1>
        <p className="text-slate-500 mt-2">Personalized job matching based on your skill gap.</p>
      </header>

      {/* Control Panel */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Input */}
          <div className="relative flex-grow">
            <Search
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search by role, company, or skill..."
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Sort Button */}
          <button
            onClick={() => setSortBy(sortBy === 'newest' ? 'salary' : 'newest')}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition"
          >
            <ArrowUpDown size={18} />
            {sortBy === 'newest' ? 'Newest' : 'Salary'}
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-3 mt-4">
          {['All', 'Remote', 'On-site'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Error State */}
      {error && (
        <ErrorMessage message={error} onRetry={refetch} />
      )}

      {/* Loading State */}
      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="p-6 bg-white border border-slate-200 rounded-2xl">
              <Skeleton height="24px" className="mb-4" />
              <Skeleton height="18px" width="70%" className="mb-6" />
              <Skeleton height="32px" className="mb-4" count={2} />
            </div>
          ))}
        </div>
      ) : sortedJobs.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No jobs found"
          description="Try adjusting your search or filters."
        />
      ) : (
        <div>
          <div className="mb-6 flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-900">
              {sortedJobs.length} {activeTab} {sortedJobs.length === 1 ? 'Job' : 'Jobs'}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedJobs.map((job) => (
              <JobCard key={job.id} job={job} userSkills={mySkills} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
