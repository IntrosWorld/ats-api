import { NextRequest, NextResponse} from 'next/server';
import { db } from '@/lib/db';
import { jobs } from '@/lib/schema';
import { eq } from 'drizzle-orm';
import { neon } from '@neondatabase/serverless';

// GET /api/jobs - Get all jobs or filter by status
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const statusFilter = searchParams.get('status');

    let allJobs;
    if (statusFilter) {
      allJobs = await db.query.jobs.findMany({
        where: eq(jobs.status, statusFilter as 'open' | 'closed'),
        orderBy: (jobs, { desc }) => [desc(jobs.createdAt)],
      });
    } else {
      // Fetch all jobs (both open and closed)
      allJobs = await db.query.jobs.findMany({
        orderBy: (jobs, { desc }) => [desc(jobs.createdAt)],
      });
    }

    return NextResponse.json(
      {
        jobs: allJobs,
        total: allJobs.length,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching jobs:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/jobs - Create a new job
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, company } = body;

    // Validate required fields
    if (!title || !company) {
      return NextResponse.json(
        { error: 'title and company are required' },
        { status: 400 }
      );
    }

    // Use raw SQL to insert the job
    const sql = neon(process.env.DATABASE_URL!);
    const result = await sql`
      INSERT INTO jobs (title, company, status)
      VALUES (${title.trim()}, ${company.trim()}, 'open')
      RETURNING *
    `;

    const newJob = result[0];

    return NextResponse.json(
      {
        message: 'Job created successfully',
        job: newJob,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating job:', error);
    console.error('Error details:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
