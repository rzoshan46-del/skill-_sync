import { calculateMatch } from '../../../shared/lib/utils';
import { MapPin } from 'lucide-react';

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

interface JobCardProps {
  job: Job;
  userSkills?: string[];
}

export const JobCard: React.FC<JobCardProps> = ({ job, userSkills = [] }) => {
  // Calculate the matching score
  const matchScore = calculateMatch(job?.required_skills || [], userSkills);

  // Helper to set colors based on match quality
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50 border-green-100';
    if (score >= 50) return 'text-orange-600 bg-orange-50 border-orange-100';
    return 'text-slate-500 bg-slate-50 border-slate-100';
  };

  return (
    <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-lg transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
            {job?.title || 'Untitled Position'}
          </h3>
          <p className="text-blue-600 font-semibold">{job?.company || 'Company'}</p>
          {job?.location && (
            <div className="flex items-center gap-1 text-slate-600 text-sm mt-1">
              <MapPin size={14} />
              {job.location}
            </div>
          )}
        </div>

        {/* The Smart Match Badge */}
        <div
          className={`px-3 py-1 rounded-full text-xs font-bold border ${getScoreColor(
            matchScore
          )}`}
        >
          {matchScore}% Match
        </div>
      </div>

      {/* Skill Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {job?.required_skills && job.required_skills.length > 0 ? (
          job.required_skills.map((skill, index) => (
            <span
              key={index}
              className="text-xs bg-slate-100 px-2.5 py-1 rounded-md text-slate-600 font-medium"
            >
              {skill}
            </span>
          ))
        ) : (
          <span className="text-xs text-slate-400">No skills listed</span>
        )}
      </div>

      {/* Visual Match Bar */}
      <div className="w-full bg-slate-100 h-1.5 rounded-full mb-6 overflow-hidden">
        <div
          className="bg-blue-600 h-full transition-all duration-700 ease-out"
          style={{ width: `${matchScore}%` }}
        ></div>
      </div>

      {/* Job Description */}
      {job?.description && (
        <p className="text-sm text-slate-600 mb-4 line-clamp-2">{job.description}</p>
      )}

      <button className="w-full py-2.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-blue-600 transition-all transform active:scale-95">
        View Opportunity
      </button>
    </div>
  );
};
