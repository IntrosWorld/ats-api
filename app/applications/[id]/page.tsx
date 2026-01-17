'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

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
    resumeUrl: string | null;
  };
  job: {
    id: number;
    title: string;
    company: string;
    status: string;
  };
  statusHistory: Array<{
    id: number;
    oldStatus: string | null;
    newStatus: string;
    changedAt: string;
    notes: string | null;
  }>;
}

const ALLOWED_TRANSITIONS: Record<string, string[]> = {
  'Applied': ['Screening'],
  'Screening': ['Interview Scheduled'],
  'Interview Scheduled': ['Interview Completed'],
  'Interview Completed': ['Offered', 'Rejected'],
  'Offered': [],
  'Rejected': [],
};

export default function ApplicationDetail() {
  const params = useParams();
  const [application, setApplication] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (params.id) {
      fetchApplication();
    }
  }, [params.id]);

  const fetchApplication = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/applications/${params.id}`);
      if (res.ok) {
        const data = await res.json();
        setApplication(data.application);
      } else {
        alert('Application not found');
      }
    } catch (error) {
      console.error('Error fetching application:', error);
    }
    setLoading(false);
  };

  const handleUpdateStatus = async () => {
    if (!newStatus || !application) return;

    setUpdating(true);
    try {
      const res = await fetch(`/api/applications/${params.id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: newStatus,
          notes: notes || undefined,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert('Status updated successfully!');
        setNewStatus('');
        setNotes('');
        fetchApplication();
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Error updating status');
    }
    setUpdating(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-2xl font-bold">Loading...</div>
      </div>
    );
  }

  if (!application) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-2xl font-bold">Application not found</div>
      </div>
    );
  }

  const allowedStatuses = ALLOWED_TRANSITIONS[application.status] || [];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between border-b-2 border-black pb-6 mb-8">
          <h1 className="text-4xl font-bold text-black">
            Application #{application.id}
          </h1>
          <div className="flex gap-4">
            <Link href="/applications" className="px-4 py-2 border-2 border-black hover:bg-black hover:text-white transition-colors">
              Back
            </Link>
            <Link href="/" className="px-4 py-2 border-2 border-black hover:bg-black hover:text-white transition-colors">
              Home
            </Link>
          </div>
        </div>

        {/* Application Details */}
        <div className="border-2 border-black p-6 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">{application.job.title}</h2>
              <p className="text-xl text-gray-700">{application.job.company}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 font-bold mb-1">CURRENT STATUS</p>
              <span className="px-4 py-2 bg-black text-white font-bold text-lg">
                {application.status}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-6 border-t-2 border-gray-300">
            <div>
              <p className="text-sm text-gray-600 font-bold mb-2">CANDIDATE</p>
              <p className="text-lg font-bold">{application.candidate.name}</p>
              <p className="text-gray-700">{application.candidate.email}</p>
              {application.candidate.resumeUrl && (
                <a
                  href={application.candidate.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm underline mt-1 inline-block"
                >
                  View Resume
                </a>
              )}
            </div>
            <div>
              <p className="text-sm text-gray-600 font-bold mb-2">JOB STATUS</p>
              <p className="text-lg font-bold capitalize">{application.job.status}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 font-bold mb-2">APPLIED ON</p>
              <p className="text-lg font-medium">
                {new Date(application.appliedAt).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 font-bold mb-2">LAST UPDATED</p>
              <p className="text-lg font-medium">
                {new Date(application.updatedAt).toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Update Status */}
        {allowedStatuses.length > 0 && (
          <div className="border-2 border-black p-6 mb-8">
            <h3 className="text-2xl font-bold mb-4">Update Status</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">NEW STATUS</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-black focus:outline-none"
                >
                  <option value="">Select a status</option>
                  {allowedStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">NOTES (OPTIONAL)</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 border-2 border-black focus:outline-none"
                  placeholder="Add any notes about this status change..."
                />
              </div>
              <button
                onClick={handleUpdateStatus}
                disabled={!newStatus || updating}
                className="px-6 py-3 bg-black text-white hover:bg-gray-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed font-bold"
              >
                {updating ? 'Updating...' : 'Update Status'}
              </button>
            </div>
          </div>
        )}

        {allowedStatuses.length === 0 && application.status !== 'Rejected' && (
          <div className="border-2 border-black p-6 mb-8 bg-gray-100">
            <p className="text-lg font-medium">
              This application is in final status. No further updates available.
            </p>
          </div>
        )}

        {application.status === 'Rejected' && (
          <div className="border-2 border-black p-6 mb-8 bg-gray-100">
            <p className="text-lg font-medium">
              This application has been rejected and cannot be updated.
            </p>
          </div>
        )}

        {/* Status History */}
        <div className="border-2 border-black p-6">
          <h3 className="text-2xl font-bold mb-4">Status History</h3>
          <div className="space-y-4">
            {application.statusHistory.map((history, index) => (
              <div
                key={history.id}
                className={`border-l-4 border-black pl-4 ${
                  index !== application.statusHistory.length - 1 ? 'pb-4' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-bold text-lg">
                      {history.oldStatus ? (
                        <>
                          {history.oldStatus} → {history.newStatus}
                        </>
                      ) : (
                        history.newStatus
                      )}
                    </p>
                    <p className="text-sm text-gray-600">
                      {new Date(history.changedAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                {history.notes && (
                  <p className="text-gray-700 mt-2 border-t border-gray-300 pt-2">
                    {history.notes}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
