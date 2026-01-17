import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { applications, statusHistory, ApplicationStatus } from '@/lib/schema';
import { canTransitionStatus } from '@/lib/business-rules';
import { sendStatusChangeEmail } from '@/lib/email';
import { eq } from 'drizzle-orm';

// PATCH /api/applications/{application_id}/status - Update status with notes
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const applicationId = parseInt(id);

    if (isNaN(applicationId)) {
      return NextResponse.json(
        { error: 'Invalid application ID' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { status: newStatus, notes } = body;

    // Validate new status
    if (!newStatus) {
      return NextResponse.json(
        { error: 'status is required' },
        { status: 400 }
      );
    }

    const validStatuses: ApplicationStatus[] = [
      'Applied',
      'Screening',
      'Interview Scheduled',
      'Interview Completed',
      'Offered',
      'Rejected',
    ];

    if (!validStatuses.includes(newStatus as ApplicationStatus)) {
      return NextResponse.json(
        { error: `Invalid status. Valid statuses: ${validStatuses.join(', ')}` },
        { status: 400 }
      );
    }

    // Fetch current application with related data
    const application = await db.query.applications.findFirst({
      where: eq(applications.id, applicationId),
      with: {
        candidate: true,
        job: true,
      },
    });

    if (!application) {
      return NextResponse.json(
        { error: 'Application not found' },
        { status: 404 }
      );
    }

    const currentStatus = application.status as ApplicationStatus;

    // Validate status transition
    const transitionCheck = canTransitionStatus(currentStatus, newStatus as ApplicationStatus);
    if (!transitionCheck.valid) {
      return NextResponse.json(
        { error: transitionCheck.error },
        { status: 400 }
      );
    }

    // Update application status
    const [updatedApplication] = await db
      .update(applications)
      .set({
        status: newStatus as ApplicationStatus,
        updatedAt: new Date(),
      })
      .where(eq(applications.id, applicationId))
      .returning();

    // Create status history entry
    await db.insert(statusHistory).values({
      applicationId: applicationId,
      oldStatus: currentStatus,
      newStatus: newStatus as ApplicationStatus,
      changedAt: new Date(),
      notes: notes || null,
    });

    // Send email notification
    sendStatusChangeEmail(
      application.candidate.email,
      application.candidate.name,
      application.job.title,
      currentStatus,
      newStatus as ApplicationStatus,
      notes
    );

    return NextResponse.json(
      {
        message: 'Application status updated successfully',
        application: updatedApplication,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error updating application status:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
