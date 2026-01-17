'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Application {
  id: number;
  jobId: number;
  candidateId: number;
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

export default function Applications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchId, setSearchId] = useState('');

  const handleSearch = async () => {
    if (!searchId) return;

    setLoading(true);
    try {
      const res = await fetch(`/api/applications/${searchId}`);
      if (res.ok) {
        const data = await res.json();
        setApplications([data.application]);
      } else {
        alert('Application not found');
        setApplications([]);
      }
    } catch (error) {
      console.error('Error searching application:', error);
      alert('Error searching application');
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-2xl font-bold">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between border-b-2 border-black pb-6 mb-8">
          <h1 className="text-4xl font-bold text-black">Applications</h1>
          <Link href="/" className="px-4 py-2 border-2 border-black hover:bg-black hover:text-white transition-colors">
            Home
          </Link>
        </div>

        {/* Search */}
        <div className="border-2 border-black p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">Search Application by ID</h2>
          <div className="flex gap-4">
            <input
              type="number"
              placeholder="Enter Application ID"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="flex-1 px-4 py-2 border-2 border-black focus:outline-none"
            />
            <button
              onClick={handleSearch}
              className="px-6 py-2 bg-black text-white hover:bg-gray-800 transition-colors"
            >
              Search
            </button>
          </div>
        </div>

        {/* Results */}
        {applications.length === 0 ? (
          <div className="border-2 border-black p-8 text-center">
            <p className="text-lg text-gray-600">
              Enter an application ID to search
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {applications.map((app) => (
              <div key={app.id} className="border-2 border-black p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">
                      Application #{app.id}
                    </h3>
                    <p className="text-lg font-medium">
                      {app.job.title} at {app.job.company}
                    </p>
                  </div>
                  <span className="px-4 py-2 bg-black text-white font-bold">
                    {app.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-600 font-bold">CANDIDATE</p>
                    <p className="font-medium">{app.candidate.name}</p>
                    <p className="text-sm text-gray-600">{app.candidate.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-bold">APPLIED ON</p>
                    <p className="font-medium">
                      {new Date(app.appliedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Link
                    href={`/applications/${app.id}`}
                    className="px-4 py-2 border-2 border-black hover:bg-black hover:text-white transition-colors"
                  >
                    View Details
                  </Link>
                  <Link
                    href={`/candidates/${app.candidateId}`}
                    className="px-4 py-2 border-2 border-black hover:bg-black hover:text-white transition-colors"
                  >
                    View Candidate
                  </Link>
                  <Link
                    href={`/jobs/${app.jobId}`}
                    className="px-4 py-2 border-2 border-black hover:bg-black hover:text-white transition-colors"
                  >
                    View Job
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
