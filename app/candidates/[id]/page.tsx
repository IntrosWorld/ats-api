'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

interface Candidate {
  id: number;
  name: string;
  email: string;
  resumeUrl: string | null;
  createdAt: string;
}

interface Application {
  id: number;
  status: string;
  appliedAt: string;
  job: {
    id: number;
    title: string;
    company: string;
  };
}

export default function CandidateDetail() {
  const params = useParams();
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      fetchCandidateApplications();
    }
  }, [params.id]);

  const fetchCandidateApplications = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/candidates/${params.id}/applications`);
      if (res.ok) {
        const data = await res.json();
        setCandidate(data.candidate);
        setApplications(data.applications);
      } else {
        alert('Candidate not found');
      }
    } catch (error) {
      console.error('Error fetching candidate applications:', error);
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

  if (!candidate) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-2xl font-bold">Candidate not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between border-b-2 border-black pb-6 mb-8">
          <h1 className="text-4xl font-bold text-black">Candidate Profile</h1>
          <div className="flex gap-4">
            <Link href="/candidates" className="px-4 py-2 border-2 border-black hover:bg-black hover:text-white transition-colors">
              Back
            </Link>
            <Link href="/" className="px-4 py-2 border-2 border-black hover:bg-black hover:text-white transition-colors">
              Home
            </Link>
          </div>
        </div>

        {/* Candidate Info */}
        <div className="border-2 border-black p-6 mb-8">
          <h2 className="text-3xl font-bold mb-4">{candidate.name}</h2>
          <div className="space-y-2">
            <p className="text-lg">
              <span className="font-bold">Email:</span> {candidate.email}
            </p>
            {candidate.resumeUrl && (
              <p className="text-lg">
                <span className="font-bold">Resume:</span>{' '}
                <a
                  href={candidate.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-gray-600"
                >
                  View Resume
                </a>
              </p>
            )}
            <p className="text-sm text-gray-600">
              Registered: {new Date(candidate.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Applications */}
        <div className="border-2 border-black p-6">
          <h3 className="text-2xl font-bold mb-4">
            Application History ({applications.length})
          </h3>

          {applications.length === 0 ? (
            <p className="text-gray-600 text-center py-8">
              No applications found
            </p>
          ) : (
            <div className="space-y-4">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="border-2 border-gray-300 p-4 hover:border-black transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-lg font-bold mb-1">{app.job.title}</p>
                      <p className="text-gray-700 mb-2">{app.job.company}</p>
                      <p className="text-sm text-gray-600">
                        Applied: {new Date(app.appliedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="px-3 py-1 bg-black text-white text-sm font-bold">
                        {app.status}
                      </span>
                      <div className="mt-3 flex gap-2">
                        <Link
                          href={`/applications/${app.id}`}
                          className="px-3 py-1 border-2 border-black text-sm hover:bg-black hover:text-white transition-colors"
                        >
                          View Details
                        </Link>
                        <Link
                          href={`/jobs/${app.job.id}`}
                          className="px-3 py-1 border-2 border-black text-sm hover:bg-black hover:text-white transition-colors"
                        >
                          View Job
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
