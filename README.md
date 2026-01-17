# Application Tracking System (ATS) API

A complete job application lifecycle management system built with Next.js, REST API, and Neon PostgreSQL database. Track applications from submission to final decision with full audit trails.

## Features

### For Job Seekers
- **Browse Open Positions**: View all available jobs in a clean, easy-to-navigate interface
- **Simple Application Process**: Apply with just your name, email, and resume link
- **Track Application Status**: View your application history and current status
- **Automatic Profile Creation**: Your profile is created automatically when you apply

### For Employers
- **Job Management**: Create new job postings and toggle job status (open/closed)
- **Complete Application Management**: View all applications in one centralized dashboard
- **Status-Based Filtering**: Filter applications by status (Applied, Screening, Interview, etc.)
- **Quick Status Updates**: Update application status with validation and notes
- **Full Audit Trail**: See complete history of all status changes with timestamps

### System Features
- **Status Flow Enforcement**: Automated validation prevents skipping stages
- **Email Notifications**: Mock email system triggers on status changes
- **Statistics Dashboard**: Real-time analytics and insights
- **REST API**: Complete set of endpoints for all operations
- **Modern UI**: Clean, bold black and white design with intuitive navigation

## Technology Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Neon PostgreSQL (serverless)
- **ORM**: Drizzle ORM
- **Styling**: Tailwind CSS (classic black & white theme)

## Database Schema

### Tables

1. **candidates**: User profiles with contact information
   - id, name, email, resume_url, created_at

2. **jobs**: Job postings
   - id, title, company, status (open/closed), created_at

3. **applications**: Job applications
   - id, job_id, candidate_id, status, applied_at, updated_at

4. **status_history**: Audit trail for status changes
   - id, application_id, old_status, new_status, changed_at, notes

### Status Flow

```
Applied → Screening → Interview Scheduled → Interview Completed → Offered / Rejected
```

## Business Rules

1. **No Status Reversals**: Cannot revert from "Rejected" to any other status
2. **Sequential Progression**: Cannot skip stages (e.g., Applied → Interview directly)
3. **Complete Audit Trail**: All status changes logged with timestamps
4. **Email Notifications**: Automatic email triggers on status change (mock implementation)

## API Endpoints

### Applications

- `POST /api/applications` - Submit a new application
- `GET /api/applications/{application_id}` - Get application details with full history
- `GET /api/applications/all?status={status}` - Get all applications (with optional status filter)
- `PATCH /api/applications/{application_id}/status` - Update application status
- `GET /api/applications/stats` - Get statistics dashboard data

### Candidates

- `POST /api/candidates` - Create or find candidate by email
- `GET /api/candidates/{candidate_id}/applications` - Get all applications for a candidate

### Jobs

- `GET /api/jobs?status={status}` - Get all jobs (filter by open/closed)
- `POST /api/jobs` - Create a new job posting
- `GET /api/jobs/{job_id}` - Get job details
- `PATCH /api/jobs/{job_id}` - Update job status (open/closed)
- `GET /api/jobs/{job_id}/applications?status={status}` - Get applications for a job (with optional status filter)

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- A Neon database account (free tier available at [neon.tech](https://neon.tech))

### Installation

1. **Clone or navigate to the project**
   ```bash
   cd ats-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:
   ```env
   DATABASE_URL=postgresql://username:password@hostname/database?sslmode=require
   ```

   Get your Neon database connection string from your Neon dashboard.

4. **Initialize the database**

   Option A: Using the SQL script (recommended for first-time setup with sample data)
   - Copy the contents of `scripts/init-db.sql`
   - Run it in your Neon SQL Editor
   - This will create all tables, indexes, and insert sample data

   Option B: Using Drizzle (for schema only, no sample data)
   ```bash
   npm run db:push
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
ats-api/
├── app/                          # Next.js app directory
│   ├── api/                      # API routes
│   │   ├── applications/         # Application endpoints
│   │   │   ├── route.ts         # POST /api/applications
│   │   │   ├── [id]/route.ts    # GET /api/applications/{id}
│   │   │   ├── [id]/status/route.ts  # PATCH status
│   │   │   └── stats/route.ts   # GET stats
│   │   ├── candidates/
│   │   │   └── [id]/applications/route.ts
│   │   └── jobs/
│   │       └── [id]/applications/route.ts
│   ├── applications/             # Application UI pages
│   │   ├── page.tsx             # Search applications
│   │   └── [id]/page.tsx        # Application detail & status update
│   ├── candidates/              # Candidate UI pages
│   │   ├── page.tsx             # Search candidates
│   │   └── [id]/page.tsx        # Candidate profile & applications
│   ├── dashboard/               # Dashboard page
│   │   └── page.tsx
│   ├── browse-jobs/             # Job browsing for candidates
│   │   └── page.tsx             # List all open jobs
│   ├── apply/                   # Application submission
│   │   └── [id]/page.tsx        # Apply for specific job
│   ├── employer/                # Employer dashboard
│   │   └── page.tsx             # View and filter all applications
│   ├── jobs/                    # Job UI pages
│   │   ├── page.tsx             # Search jobs
│   │   └── [id]/page.tsx        # Job details & applications
│   └── page.tsx                 # Home page
├── lib/                         # Shared libraries
│   ├── db.ts                    # Database connection
│   ├── schema.ts                # Drizzle schema & types
│   ├── business-rules.ts        # Status transition validation
│   └── email.ts                 # Mock email service
├── scripts/
│   └── init-db.sql              # Database initialization script
├── drizzle.config.ts            # Drizzle configuration
└── README.md
```

## Usage Guide

### For Job Seekers

1. **Browse Jobs**
   - Click "Browse Jobs" from the home page
   - View all open positions
   - Click "Apply Now" on any job

2. **Submit Application**
   - Fill in your name, email, and resume URL
   - Submit the application
   - You'll receive an application ID to track your status

3. **Track Your Application**
   - Note your application ID after submitting
   - Search for your application using the ID
   - View complete status history

### For Employers

1. **Create Job Postings**
   - Click "Manage Jobs" from the home page
   - Click "+ Create New Job"
   - Enter job title and company name
   - Job will be created with "open" status

2. **Manage Jobs**
   - View all jobs (open and closed)
   - Toggle job status between open/closed
   - View applications for each job

3. **View All Applications**
   - Click "Employer Dashboard" from the home page
   - See all applications across all jobs
   - Filter by status using the overview cards
   - Click on any application to view details

4. **Update Application Status**
   - Click "View Details" on any application
   - Select the next allowed status
   - Add notes (optional)
   - Submit the update (email notification sent automatically)

5. **View Analytics**
   - Click "Stats" in the navigation
   - View statistics dashboard with:
     - Total applications, jobs, and candidates
     - Success rate metrics
     - Status breakdown
     - Top jobs by applications

### Additional Features

- **Search Application by ID**: Direct lookup of any application
- **View Candidate History**: See all applications from a specific candidate
- **View Job Applications**: See all applicants for a specific job

## API Testing

### Using cURL

**Submit an application:**
```bash
curl -X POST http://localhost:3000/api/applications \
  -H "Content-Type: application/json" \
  -d '{"job_id": 1, "candidate_id": 1}'
```

**Get application details:**
```bash
curl http://localhost:3000/api/applications/1
```

**Update application status:**
```bash
curl -X PATCH http://localhost:3000/api/applications/1/status \
  -H "Content-Type: application/json" \
  -d '{"status": "Screening", "notes": "Moving to next stage"}'
```

**Get statistics:**
```bash
curl http://localhost:3000/api/applications/stats
```

**Get candidate's applications:**
```bash
curl http://localhost:3000/api/candidates/1/applications
```

**Get job applications (with filter):**
```bash
curl http://localhost:3000/api/jobs/1/applications?status=Screening
```

## Email Notifications

The system includes a mock email service that logs email notifications to the console. When a status changes, you'll see output like:

```
========== EMAIL NOTIFICATION ==========
To: john.doe@example.com
Subject: Application Status Update: Senior Software Engineer
Sent At: 2026-01-17T10:30:00.000Z
----------------------------------------
Dear John Doe,

We wanted to update you on the status of your application for Senior Software Engineer.

Your application status has been updated from "Applied" to "Screening".

Additional Information:
Moving to next stage

Your application is being reviewed by our hiring team.

Best regards,
The Hiring Team
========================================
```

## Development

### Database Management

**Push schema changes:**
```bash
npm run db:push
```

**Open Drizzle Studio (GUI for database):**
```bash
npm run db:studio
```

### Building for Production

```bash
npm run build
npm start
```

## Sample Data

The database initialization script includes sample data:
- 5 candidates
- 5 jobs (4 open, 1 closed)
- 8 applications in various stages
- Complete status history for all applications

## Error Handling

The API includes comprehensive error handling:
- Invalid status transitions return 400 with error message
- Non-existent resources return 404
- Missing required fields return 400
- Server errors return 500

## License

This project is for educational purposes.

## Support

For issues or questions, please refer to the project documentation or contact the development team.
