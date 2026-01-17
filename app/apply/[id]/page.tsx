'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

interface Job {
  id: number;
  title: string;
  company: string;
  status: string;
}

export default function ApplyPage() {
  const params = useParams();
  const router = useRouter();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    resume_url: '',
  });

  useEffect(() => {
    if (params.id) {
      fetchJob();
    }
  }, [params.id]);

  const fetchJob = async () => {
    try {
      const res = await fetch(`/api/jobs/${params.id}/applications`);
      if (res.ok) {
        const data = await res.json();
        setJob(data.job);
      }
    } catch (error) {
      console.error('Error fetching job:', error);
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Step 1: Create or find candidate
      const candidateRes = await fetch('/api/candidates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!candidateRes.ok) {
        alert('Error creating candidate profile');
        setSubmitting(false);
        return;
      }

      const { candidate } = await candidateRes.json();

      // Step 2: Submit application
      const applicationRes = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          job_id: params.id,
          candidate_id: candidate.id,
        }),
      });

      const applicationData = await applicationRes.json();

      if (applicationRes.ok) {
        alert(`Application submitted successfully! Your application ID is ${applicationData.application.id}`);
        router.push(`/applications/${applicationData.application.id}`);
      } else {
        alert(`Error: ${applicationData.error}`);
      }
    } catch (error) {
      console.error('Error submitting application:', error);
      alert('Error submitting application');
    }
    setSubmitting(false);
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
        <div className="text-3xl font-bold">Loading...</div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
        <div className="text-center">
          <div className="text-3xl font-bold mb-4">Job not found</div>
          <Link href="/browse-jobs" className="px-6 py-3 bg-black text-white font-bold">
            Browse Jobs
          </Link>
        </div>
      </div>
    );
  }

  if (job.status === 'closed') {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
        <div className="text-center border-4 border-black p-12 bg-white">
          <div className="text-3xl font-bold mb-4">This position is closed</div>
          <p className="text-xl text-gray-600 mb-6">This job is no longer accepting applications</p>
          <Link href="/browse-jobs" className="px-6 py-3 bg-black text-white font-bold inline-block">
            Browse Other Jobs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-80px)]">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <Link href="/browse-jobs" className="inline-block mb-8 font-bold hover:underline">
          ← Back to Jobs
        </Link>

        <div className="border-4 border-black p-8 bg-white mb-8">
          <h1 className="text-4xl font-black mb-2">{job.title}</h1>
          <p className="text-2xl text-gray-700">{job.company}</p>
        </div>

        <div className="border-4 border-black p-8 bg-white">
          <h2 className="text-3xl font-black mb-6">Submit Your Application</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-lg font-bold mb-2">Full Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-gray-600 text-lg"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-lg font-bold mb-2">Email *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-gray-600 text-lg"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-lg font-bold mb-2">Resume URL (optional)</label>
              <input
                type="url"
                value={formData.resume_url}
                onChange={(e) => setFormData({ ...formData, resume_url: e.target.value })}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:border-gray-600 text-lg"
                placeholder="https://example.com/resume.pdf"
              />
              <p className="text-sm text-gray-600 mt-2">
                Link to your resume (Google Drive, Dropbox, personal website, etc.)
              </p>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full px-8 py-4 bg-black text-white font-bold text-xl hover:bg-gray-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>
          </form>

          <div className="mt-8 p-4 border-2 border-gray-300 bg-gray-50">
            <p className="text-sm text-gray-600">
              <strong>Note:</strong> If you've applied before with the same email, your existing profile will be used.
              After submission, you'll receive a confirmation email and can track your application status.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
