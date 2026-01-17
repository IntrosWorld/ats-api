'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Candidates() {
  const [candidateId, setCandidateId] = useState('');

  const handleSearch = () => {
    if (candidateId) {
      window.location.href = `/candidates/${candidateId}`;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between border-b-2 border-black pb-6 mb-8">
          <h1 className="text-4xl font-bold text-black">Candidates</h1>
          <Link href="/" className="px-4 py-2 border-2 border-black hover:bg-black hover:text-white transition-colors">
            Home
          </Link>
        </div>

        <div className="border-2 border-black p-6">
          <h2 className="text-xl font-bold mb-4">Search Candidate by ID</h2>
          <div className="flex gap-4">
            <input
              type="number"
              placeholder="Enter Candidate ID"
              value={candidateId}
              onChange={(e) => setCandidateId(e.target.value)}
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
      </div>
    </div>
  );
}
