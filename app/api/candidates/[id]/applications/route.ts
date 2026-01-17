import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { applications, candidates } from '@/lib/schema';
import { eq } from 'drizzle-orm';

// GET /api/candidates/{candidate_id}/applications - Candidate's all applications
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const candidateId = parseInt(id);

    if (isNaN(candidateId)) {
      return NextResponse.json(
        { error: 'Invalid candidate ID' },
        { status: 400 }
      );
    }

    // Check if candidate exists
    const candidate = await db.query.candidates.findFirst({
      where: eq(candidates.id, candidateId),
    });

    if (!candidate) {
      return NextResponse.json(
        { error: 'Candidate not found' },
        { status: 404 }
      );
    }

    // Fetch all applications for the candidate
    const candidateApplications = await db.query.applications.findMany({
      where: eq(applications.candidateId, candidateId),
      with: {
        job: true,
        statusHistory: {
          orderBy: (statusHistory, { desc }) => [desc(statusHistory.changedAt)],
          limit: 1, // Get only the latest status change
        },
      },
      orderBy: (applications, { desc }) => [desc(applications.appliedAt)],
    });

    return NextResponse.json(
      {
        candidate,
        applications: candidateApplications,
        total: candidateApplications.length,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching candidate applications:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
