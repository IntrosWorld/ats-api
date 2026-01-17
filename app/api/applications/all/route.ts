import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { applications } from '@/lib/schema';
import { eq } from 'drizzle-orm';

// GET /api/applications/all - Get all applications with optional status filter
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const statusFilter = searchParams.get('status');

    let whereCondition;
    if (statusFilter) {
      whereCondition = eq(applications.status, statusFilter as any);
    }

    const allApplications = await db.query.applications.findMany({
      where: whereCondition,
      with: {
        candidate: true,
        job: true,
      },
      orderBy: (applications, { desc }) => [desc(applications.appliedAt)],
    });

    return NextResponse.json(
      {
        applications: allApplications,
        total: allApplications.length,
        filter: statusFilter || 'all',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching all applications:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
