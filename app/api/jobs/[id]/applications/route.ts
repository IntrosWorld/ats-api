import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { applications, jobs, ApplicationStatus } from '@/lib/schema';
import { eq, and } from 'drizzle-orm';

// GET /api/jobs/{job_id}/applications - Job's applications (filter by status)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const jobId = parseInt(id);

    if (isNaN(jobId)) {
      return NextResponse.json(
        { error: 'Invalid job ID' },
        { status: 400 }
      );
    }

    // Get status filter from query params
    const { searchParams } = new URL(request.url);
    const statusFilter = searchParams.get('status') as ApplicationStatus | null;

    // Validate status filter if provided
    if (statusFilter) {
      const validStatuses: ApplicationStatus[] = [
        'Applied',
        'Screening',
        'Interview Scheduled',
        'Interview Completed',
        'Offered',
        'Rejected',
      ];

      if (!validStatuses.includes(statusFilter)) {
        return NextResponse.json(
          { error: `Invalid status filter. Valid statuses: ${validStatuses.join(', ')}` },
          { status: 400 }
        );
      }
    }

    // Check if job exists
    const job = await db.query.jobs.findFirst({
      where: eq(jobs.id, jobId),
    });

    if (!job) {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      );
    }

    // Build query condition
    const whereCondition = statusFilter
      ? and(eq(applications.jobId, jobId), eq(applications.status, statusFilter))
      : eq(applications.jobId, jobId);

    // Fetch applications for the job
    const jobApplications = await db.query.applications.findMany({
      where: whereCondition,
      with: {
        candidate: true,
        statusHistory: {
          orderBy: (statusHistory, { desc }) => [desc(statusHistory.changedAt)],
          limit: 1, // Get only the latest status change
        },
      },
      orderBy: (applications, { desc }) => [desc(applications.appliedAt)],
    });

    return NextResponse.json(
      {
        job,
        applications: jobApplications,
        total: jobApplications.length,
        filter: statusFilter || 'all',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching job applications:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
