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

export default function BrowseJobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await fetch('/api/jobs?status=open');
      if (res.ok) {
        const data = await res.json();
        setJobs(data.jobs);
      }
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
        <div className="text-3xl font-bold">Loading jobs...</div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-80px)]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h1 className="text-5xl font-black mb-4">Open Positions</h1>
          <p className="text-xl text-gray-600">
            Browse available jobs and submit your application
          </p>
        </div>

        {jobs.length === 0 ? (
          <div className="border-4 border-black p-16 text-center bg-white">
            <p className="text-2xl font-bold text-gray-600">
              No open positions at the moment
            </p>
            <p className="text-gray-500 mt-2">Please check back later</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="border-4 border-black p-8 bg-white hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h2 className="text-3xl font-black mb-2">{job.title}</h2>
                    <p className="text-xl text-gray-700 mb-4">{job.company}</p>
                    <p className="text-sm text-gray-500">
                      Posted {new Date(job.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex flex-col gap-3">
                    <span className="px-6 py-2 bg-black text-white font-bold text-center">
                      {job.status.toUpperCase()}
                    </span>
                    <Link
                      href={`/apply/${job.id}`}
                      className="px-6 py-3 border-4 border-black font-bold text-center hover:bg-black hover:text-white transition-colors"
                    >
                      Apply Now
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
