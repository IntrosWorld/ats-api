import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { applications, statusHistory, candidates, jobs } from '@/lib/schema';
import { sendStatusChangeEmail } from '@/lib/email';
import { eq } from 'drizzle-orm';

// POST /api/applications - Submit application
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { job_id, candidate_id } = body;

    // Validate required fields
    if (!job_id || !candidate_id) {
      return NextResponse.json(
        { error: 'job_id and candidate_id are required' },
        { status: 400 }
      );
    }

    // Check if job exists and is open
    const job = await db.query.jobs.findFirst({
      where: eq(jobs.id, job_id),
    });

    if (!job) {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      );
    }

    if (job.status === 'closed') {
      return NextResponse.json(
        { error: 'Job is closed and not accepting applications' },
        { status: 400 }
      );
    }

    // Check if candidate exists
    const candidate = await db.query.candidates.findFirst({
      where: eq(candidates.id, candidate_id),
    });

    if (!candidate) {
      return NextResponse.json(
        { error: 'Candidate not found' },
        { status: 404 }
      );
    }

    // Create application
    const [application] = await db
      .insert(applications)
      .values({
        jobId: job_id,
        candidateId: candidate_id,
        status: 'Applied',
        appliedAt: new Date(),
        updatedAt: new Date(),
      })
      .returning();

    // Create initial status history entry
    await db.insert(statusHistory).values({
      applicationId: application.id,
      oldStatus: null,
      newStatus: 'Applied',
      changedAt: new Date(),
      notes: 'Application submitted',
    });

    // Send email notification
    sendStatusChangeEmail(
      candidate.email,
      candidate.name,
      job.title,
      null,
      'Applied'
    );

    return NextResponse.json(
      {
        message: 'Application submitted successfully',
        application,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating application:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
