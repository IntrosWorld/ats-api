import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { candidates } from '@/lib/schema';
import { eq } from 'drizzle-orm';

// POST /api/candidates - Create or find candidate by email
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, resume_url } = body;

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json(
        { error: 'name and email are required' },
        { status: 400 }
      );
    }

    // Check if candidate already exists
    const existingCandidate = await db.query.candidates.findFirst({
      where: eq(candidates.email, email),
    });

    if (existingCandidate) {
      return NextResponse.json(
        { candidate: existingCandidate },
        { status: 200 }
      );
    }

    // Create new candidate
    const [newCandidate] = await db
      .insert(candidates)
      .values({
        name,
        email,
        resumeUrl: resume_url || null,
      })
      .returning();

    return NextResponse.json(
      {
        message: 'Candidate created successfully',
        candidate: newCandidate,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating candidate:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
