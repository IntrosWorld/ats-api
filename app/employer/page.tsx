'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Application {
  id: number;
  status: string;
  appliedAt: string;
  updatedAt: string;
  candidate: {
    id: number;
    name: string;
    email: string;
  };
  job: {
    id: number;
    title: string;
    company: string;
  };
}

const STATUS_COLORS: Record<string, string> = {
  'Applied': 'bg-blue-100 text-blue-800 border-blue-800',
  'Screening': 'bg-yellow-100 text-yellow-800 border-yellow-800',
  'Interview Scheduled': 'bg-purple-100 text-purple-800 border-purple-800',
  'Interview Completed': 'bg-orange-100 text-orange-800 border-orange-800',
  'Offered': 'bg-green-100 text-green-800 border-green-800',
  'Rejected': 'bg-red-100 text-red-800 border-red-800',
};

export default function EmployerDashboard() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    fetchApplications();
  }, [statusFilter]);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const url = statusFilter
        ? `/api/applications/all?status=${statusFilter}`
        : '/api/applications/all';

      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setApplications(data.applications);
      }
    } catch (error) {
      console.error('Error fetching applications:', error);
    }
    setLoading(false);
  };

  const getStatusCounts = () => {
    const counts: Record<string, number> = {
      'Applied': 0,
      'Screening': 0,
      'Interview Scheduled': 0,
      'Interview Completed': 0,
      'Offered': 0,
      'Rejected': 0,
    };

    applications.forEach((app) => {
      counts[app.status] = (counts[app.status] || 0) + 1;
    });

    return counts;
  };

  const statusCounts = getStatusCounts();

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
        <div className="text-3xl font-bold">Loading applications...</div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-80px)]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h1 className="text-5xl font-black mb-4">Employer Dashboard</h1>
          <p className="text-xl text-gray-600">
            Manage and review all job applications
          </p>
        </div>

        {/* Status Overview Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {Object.entries(statusCounts).map(([status, count]) => (
            <button
              key={status}
              onClick={() => setStatusFilter(statusFilter === status ? '' : status)}
              className={`border-2 border-black p-4 transition-all ${
                statusFilter === status ? 'bg-black text-white' : 'bg-white hover:bg-gray-100'
              }`}
            >
              <div className="text-3xl font-black">{count}</div>
              <div className="text-sm font-bold mt-1">{status}</div>
            </button>
          ))}
        </div>

        {/* Filter Controls */}
        <div className="border-2 border-black p-4 mb-8 bg-white flex items-center justify-between">
          <div>
            <span className="font-bold mr-4">
              Showing: {statusFilter || 'All Applications'} ({applications.length})
            </span>
          </div>
          {statusFilter && (
            <button
              onClick={() => setStatusFilter('')}
              className="px-4 py-2 bg-black text-white font-bold hover:bg-gray-800"
            >
              Clear Filter
            </button>
          )}
        </div>

        {/* Applications List */}
        {applications.length === 0 ? (
          <div className="border-4 border-black p-16 text-center bg-white">
            <p className="text-2xl font-bold text-gray-600">
              No applications found
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {applications.map((app) => (
              <div
                key={app.id}
                className="border-2 border-black p-6 bg-white hover:border-4 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-sm font-bold text-gray-500">
                        ID: {app.id}
                      </span>
                      <span className={`px-3 py-1 border-2 font-bold text-sm ${STATUS_COLORS[app.status] || 'bg-gray-100'}`}>
                        {app.status}
                      </span>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-bold text-gray-600 mb-1">CANDIDATE</p>
                        <p className="text-xl font-bold">{app.candidate.name}</p>
                        <p className="text-gray-600">{app.candidate.email}</p>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-600 mb-1">POSITION</p>
                        <p className="text-xl font-bold">{app.job.title}</p>
                        <p className="text-gray-600">{app.job.company}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-6 text-sm text-gray-600">
                      <span>
                        <strong>Applied:</strong> {new Date(app.appliedAt).toLocaleDateString()}
                      </span>
                      <span>
                        <strong>Updated:</strong> {new Date(app.updatedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Link
                      href={`/applications/${app.id}`}
                      className="px-6 py-2 border-2 border-black font-bold text-center hover:bg-black hover:text-white transition-colors whitespace-nowrap"
                    >
                      View Details
                    </Link>
                    <Link
                      href={`/candidates/${app.candidate.id}`}
                      className="px-6 py-2 border-2 border-black font-bold text-center hover:bg-black hover:text-white transition-colors whitespace-nowrap"
                    >
                      Candidate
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
