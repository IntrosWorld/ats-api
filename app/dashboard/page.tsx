'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Stats {
  overview: {
    totalApplications: number;
    totalJobs: number;
    totalCandidates: number;
    openJobs: number;
    recentApplications: number;
    successRate: string;
  };
  statusBreakdown: Array<{
    status: string;
    count: number;
    percentage: string;
  }>;
  topJobs: Array<{
    jobId: number;
    title: string;
    company: string;
    applications: number;
  }>;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/applications/stats')
      .then((res) => res.json())
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching stats:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
        <div className="text-3xl font-bold">Loading statistics...</div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
        <div className="text-3xl font-bold">Error loading statistics</div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-80px)]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h1 className="text-5xl font-black mb-4">Statistics Dashboard</h1>
          <p className="text-xl text-gray-600">
            Overview and analytics of the application tracking system
          </p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
          <div className="border-4 border-black p-8 bg-white">
            <h3 className="text-sm font-bold mb-2 text-gray-600">TOTAL APPLICATIONS</h3>
            <p className="text-5xl font-black">{stats.overview.totalApplications}</p>
          </div>
          <div className="border-4 border-black p-8 bg-white">
            <h3 className="text-sm font-bold mb-2 text-gray-600">OPEN JOBS</h3>
            <p className="text-5xl font-black">{stats.overview.openJobs}</p>
          </div>
          <div className="border-4 border-black p-8 bg-white">
            <h3 className="text-sm font-bold mb-2 text-gray-600">TOTAL CANDIDATES</h3>
            <p className="text-5xl font-black">{stats.overview.totalCandidates}</p>
          </div>
          <div className="border-4 border-black p-8 bg-white">
            <h3 className="text-sm font-bold mb-2 text-gray-600">RECENT (30 DAYS)</h3>
            <p className="text-5xl font-black">{stats.overview.recentApplications}</p>
          </div>
          <div className="border-4 border-black p-8 bg-white">
            <h3 className="text-sm font-bold mb-2 text-gray-600">SUCCESS RATE</h3>
            <p className="text-5xl font-black">{stats.overview.successRate}</p>
          </div>
          <div className="border-4 border-black p-8 bg-white">
            <h3 className="text-sm font-bold mb-2 text-gray-600">TOTAL JOBS</h3>
            <p className="text-5xl font-black">{stats.overview.totalJobs}</p>
          </div>
        </div>

        {/* Status Breakdown */}
        <div className="border-4 border-black p-8 mb-12 bg-white">
          <h2 className="text-3xl font-black mb-6">Application Status Breakdown</h2>
          <div className="space-y-4">
            {stats.statusBreakdown.map((item) => (
              <div key={item.status}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-lg">{item.status}</span>
                  <span className="font-bold">
                    {item.count} ({item.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 h-6 border-2 border-black">
                  <div
                    className="bg-black h-full transition-all duration-500"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Jobs */}
        <div className="border-4 border-black p-8 bg-white">
          <h2 className="text-3xl font-black mb-6">Top Jobs by Applications</h2>
          {stats.topJobs.length === 0 ? (
            <p className="text-xl text-gray-600">No jobs found</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-4 border-black">
                    <th className="text-left py-4 font-black text-lg">Job Title</th>
                    <th className="text-left py-4 font-black text-lg">Company</th>
                    <th className="text-right py-4 font-black text-lg">Applications</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.topJobs.map((job) => (
                    <tr key={job.jobId} className="border-b-2 border-gray-300 hover:bg-gray-50">
                      <td className="py-4">
                        <Link
                          href={`/jobs/${job.jobId}`}
                          className="font-bold text-lg hover:underline"
                        >
                          {job.title}
                        </Link>
                      </td>
                      <td className="py-4 text-lg">{job.company}</td>
                      <td className="py-4 text-right">
                        <span className="px-4 py-2 bg-black text-white font-black text-lg">
                          {job.applications}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
