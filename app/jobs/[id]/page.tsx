'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

interface Job {
  id: number;
  title: string;
  company: string;
  status: string;
  createdAt: string;
}

interface Application {
  id: number;
  status: string;
  appliedAt: string;
  candidate: {
    id: number;
    name: string;
    email: string;
  };
}

export default function JobDetail() {
  const params = useParams();
  const [job, setJob] = useState<Job | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    if (params.id) {
      fetchJobApplications();
    }
  }, [params.id, statusFilter]);

  const fetchJobApplications = async () => {
    setLoading(true);
    try {
      const url = statusFilter
        ? `/api/jobs/${params.id}/applications?status=${statusFilter}`
        : `/api/jobs/${params.id}/applications`;

      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setJob(data.job);
        setApplications(data.applications);
      } else {
        alert('Job not found');
      }
    } catch (error) {
      console.error('Error fetching job applications:', error);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <div className="text-lg font-medium text-slate-600">Loading details...</div>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl font-bold text-slate-800">Job not found</div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-display font-bold text-slate-900 mb-2">Job Details</h1>
          <nav className="flex items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-indigo-600 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/manage-jobs" className="hover:text-indigo-600 transition-colors">Manage Jobs</Link>
            <span>/</span>
            <span className="text-slate-900 font-medium">{job.title}</span>
          </nav>
        </div>
        <div className="flex gap-4">
          <Link
            href="/manage-jobs"
            className="px-6 py-2.5 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all shadow-sm"
          >
            ← Back
          </Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Job Info */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8">
              <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold tracking-wide ${job.status === 'open'
                  ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                  : 'bg-slate-100 text-slate-600 border border-slate-200'
                }`}>
                <span className={`w-2 h-2 rounded-full mr-2 ${job.status === 'open' ? 'bg-emerald-500' : 'bg-slate-400'}`}></span>
                {job.status.toUpperCase()}
              </span>
            </div>

            <h2 className="text-3xl font-display font-bold text-slate-900 mb-2 pr-24">{job.title}</h2>
            <div className="flex items-center gap-2 text-xl text-slate-600 mb-6">
              <span className="font-medium text-indigo-600">{job.company}</span>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-slate-500 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Posted on {new Date(job.createdAt).toLocaleDateString()}
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {applications.length} Applications
              </div>
            </div>
          </div>

          {/* Applications List */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900">
                Applicants
              </h3>
              <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm font-bold">
                {applications.length}
              </span>
            </div>

            {applications.length === 0 ? (
              <div className="p-16 text-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <p className="text-slate-900 font-medium text-lg">No applications yet</p>
                <p className="text-slate-500 mt-1">Candidates will appear here once they apply.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="p-6 hover:bg-slate-50 transition-colors group"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                            {app.candidate.name}
                          </h4>
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">
                            {app.status}
                          </span>
                        </div>
                        <p className="text-slate-600 mb-2">{app.candidate.email}</p>
                        <p className="text-xs text-slate-400">
                          Applied {new Date(app.appliedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link
                          href={`/candidates/${app.candidate.id}`}
                          className="px-4 py-2 text-sm font-bold text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                        >
                          Profile
                        </Link>
                        <Link
                          href={`/applications/${app.id}`}
                          className="px-4 py-2 text-sm font-bold text-white bg-slate-900 hover:bg-indigo-600 rounded-lg transition-colors shadow-sm"
                        >
                          Review
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Filters */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Filter Applications</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Status
                </label>
                <div className="relative">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none transition-all cursor-pointer hover:bg-slate-100"
                  >
                    <option value="">All Statuses</option>
                    <option value="Applied">Applied</option>
                    <option value="Screening">Screening</option>
                    <option value="Interview Scheduled">Interview Scheduled</option>
                    <option value="Interview Completed">Interview Completed</option>
                    <option value="Offered">Offered</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
