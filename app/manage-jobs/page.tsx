'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Job {
  id: number;
  title: string;
  company: string;
  status: string;
  createdAt: string;
}

export default function ManageJobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    company: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await fetch('/api/jobs');
      if (res.ok) {
        const data = await res.json();
        setJobs(data.jobs);
      }
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
    setLoading(false);
  };

  const handleCreateJob = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert('Job created successfully!');
        setFormData({ title: '', company: '' });
        setShowForm(false);
        fetchJobs();
      } else {
        const data = await res.json();
        const errorMsg = `Error: ${data.error}\n\n${data.details || ''}\n\nIf you see "relation does not exist", make sure you have run the init-db.sql script in your Neon SQL Editor!`;
        alert(errorMsg);
        console.error('Full error:', data);
      }
    } catch (error) {
      console.error('Error creating job:', error);
      alert('Error creating job');
    }
    setSubmitting(false);
  };

  const handleToggleStatus = async (jobId: number, currentStatus: string) => {
    const newStatus = currentStatus === 'open' ? 'closed' : 'open';

    try {
      const res = await fetch(`/api/jobs/${jobId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        alert(`Job ${newStatus === 'open' ? 'opened' : 'closed'} successfully!`);
        fetchJobs();
      } else {
        const data = await res.json();
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      console.error('Error updating job:', error);
      alert('Error updating job');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <div className="text-lg font-medium text-slate-600">Loading jobs...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-display font-bold text-slate-900 mb-2">Manage Jobs</h1>
          <p className="text-lg text-slate-600">
            Create new job postings and manage existing ones
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className={`px-6 py-3 rounded-full font-bold transition-all shadow-lg hover:scale-105 active:scale-95 ${showForm
              ? 'bg-white text-slate-900 border border-slate-200 hover:bg-slate-50'
              : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200'
            }`}
        >
          {showForm ? 'Cancel Creation' : '+ Create New Job'}
        </button>
      </div>

      {/* Create Job Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 mb-12 animate-fade-in-up">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Create New Job Post</h2>
          <form onSubmit={handleCreateJob} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Job Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  placeholder="e.g., Senior Software Engineer"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Company Name *</label>
                <input
                  type="text"
                  required
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  placeholder="e.g., Tech Corp"
                />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="submit"
                disabled={submitting}
                className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Creating...' : 'Create Job Post'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Jobs List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">
            All Jobs <span className="text-slate-400 font-normal ml-2">({jobs.length})</span>
          </h2>
        </div>

        {jobs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-16 text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <p className="text-xl font-bold text-slate-900">
              No jobs created yet
            </p>
            <p className="text-slate-500 mt-2 max-w-md mx-auto">
              Get started by creating your first job posting. It will appear here once you're done.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg hover:border-indigo-100 transition-all duration-300 group"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {job.title}
                      </h3>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${job.status === 'open'
                            ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                            : 'bg-red-50 text-red-600 border border-red-100'
                          }`}
                      >
                        {job.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-slate-600">
                      <span className="font-medium">{job.company}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                      <span className="text-slate-500 text-sm">
                        Created {new Date(job.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleToggleStatus(job.id, job.status)}
                      className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${job.status === 'open'
                          ? 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                          : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                        }`}
                    >
                      {job.status === 'open' ? 'Close Job' : 'Reopen Job'}
                    </button>
                    <Link
                      href={`/jobs/${job.id}`}
                      className="px-6 py-2 bg-slate-900 text-white rounded-lg font-bold text-sm hover:bg-indigo-600 transition-colors shadow-sm"
                    >
                      View Applications
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
