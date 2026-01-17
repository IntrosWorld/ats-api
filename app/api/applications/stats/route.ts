import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { applications, jobs, candidates, ApplicationStatus } from '@/lib/schema';
import { sql, eq, and, gte } from 'drizzle-orm';

// GET /api/applications/stats - Statistics dashboard data
export async function GET(request: NextRequest) {
  try {
    // Total counts
    const [totalApplications] = await db
      .select({ count: sql<number>`count(*)` })
      .from(applications);

    const [totalJobs] = await db
      .select({ count: sql<number>`count(*)` })
      .from(jobs);

    const [totalCandidates] = await db
      .select({ count: sql<number>`count(*)` })
      .from(candidates);

    const [openJobs] = await db
      .select({ count: sql<number>`count(*)` })
      .from(jobs)
      .where(eq(jobs.status, 'open'));

    // Applications by status
    const applicationsByStatus = await db
      .select({
        status: applications.status,
        count: sql<number>`count(*)`,
      })
      .from(applications)
      .groupBy(applications.status);

    // Recent applications (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const [recentApplications] = await db
      .select({ count: sql<number>`count(*)` })
      .from(applications)
      .where(gte(applications.appliedAt, thirtyDaysAgo));

    // Success rate (Offered / (Offered + Rejected))
    const [offeredCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(applications)
      .where(eq(applications.status, 'Offered'));

    const [rejectedCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(applications)
      .where(eq(applications.status, 'Rejected'));

    const totalConcluded = Number(offeredCount.count) + Number(rejectedCount.count);
    const successRate = totalConcluded > 0
      ? ((Number(offeredCount.count) / totalConcluded) * 100).toFixed(2)
      : '0.00';

    // Applications by job (top 10)
    const applicationsByJob = await db
      .select({
        jobId: applications.jobId,
        jobTitle: jobs.title,
        company: jobs.company,
        count: sql<number>`count(*)`,
      })
      .from(applications)
      .leftJoin(jobs, eq(applications.jobId, jobs.id))
      .groupBy(applications.jobId, jobs.title, jobs.company)
      .orderBy(sql`count(*) DESC`)
      .limit(10);

    // Status breakdown with percentages
    const statusBreakdown = applicationsByStatus.map((item) => ({
      status: item.status,
      count: Number(item.count),
      percentage: ((Number(item.count) / Number(totalApplications.count)) * 100).toFixed(2),
    }));

    return NextResponse.json(
      {
        overview: {
          totalApplications: Number(totalApplications.count),
          totalJobs: Number(totalJobs.count),
          totalCandidates: Number(totalCandidates.count),
          openJobs: Number(openJobs.count),
          recentApplications: Number(recentApplications.count),
          successRate: `${successRate}%`,
        },
        statusBreakdown,
        topJobs: applicationsByJob.map((job) => ({
          jobId: job.jobId,
          title: job.jobTitle,
          company: job.company,
          applications: Number(job.count),
        })),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching statistics:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
