import { useState, FormEvent } from 'react';
import { usePostJob } from '../features/jobs/hooks/usePostJob';
import { ErrorMessage } from '../shared/components/ErrorMessage';
import toast from 'react-hot-toast';

interface FormData {
  title: string;
  company: string;
  location: string;
  salary?: string;
  description?: string;
  skills: string;
}

export default function PostJobPage() {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    company: '',
    location: '',
    salary: '',
    description: '',
    skills: '',
  });
  const [error, setError] = useState<string | null>(null);
  const { submit, loading } = usePostJob();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate required fields
    if (!formData.title.trim() || !formData.company.trim() || !formData.location.trim()) {
      setError('Please fill in all required fields');
      return;
    }

    if (!formData.skills.trim()) {
      setError('Please add at least one skill');
      return;
    }

    const skillsArray = formData.skills.split(',').map((s) => s.trim());

    const result = await submit({
      title: formData.title,
      company: formData.company,
      location: formData.location,
      salary: formData.salary,
      description: formData.description,
      required_skills: skillsArray,
    });

    if (result.error) {
      setError(result.error);
      toast.error('Failed to post job');
    } else {
      toast.success('Job posted successfully!');
      setFormData({
        title: '',
        company: '',
        location: '',
        salary: '',
        description: '',
        skills: '',
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
        <h2 className="text-3xl font-bold text-slate-900 mb-6">Post New Opportunity</h2>

        {error && (
          <div className="mb-6">
            <ErrorMessage message={error} onDismiss={() => setError(null)} />
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Job Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="e.g., Senior React Developer"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Company <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="company"
                required
                value={formData.company}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="e.g., Acme Corp"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Location <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="location"
                required
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="e.g., San Francisco, CA or Remote"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Salary (Optional)
              </label>
              <input
                type="text"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="e.g., $120k - $160k"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Description (Optional)
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="Job description, responsibilities, benefits..."
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Required Skills <span className="text-red-500">*</span>
            </label>
            <textarea
              name="skills"
              required
              value={formData.skills}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="Separate skills with commas (e.g., React, Node.js, PostgreSQL, TypeScript)"
            />
            <p className="text-xs text-slate-500 mt-1">Comma-separated list of required skills</p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-bold text-white transition-all ${
              loading
                ? 'bg-blue-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 active:scale-95'
            }`}
          >
            {loading ? 'Posting Job...' : 'Post Job'}
          </button>
        </form>
      </div>
    </div>
  );
}
