# Quick Start Guide

## Setup (5 minutes)

1. **Get your Neon database**
   - Go to [neon.tech](https://neon.tech) and create a free account
   - Create a new project
   - Copy your connection string

2. **Configure the app**
   ```bash
   cd ats-api
   ```

   Edit `.env.local`:
   ```
   DATABASE_URL=your_neon_connection_string_here
   ```

3. **Initialize database with sample data**
   - Open Neon SQL Editor in your browser
   - Copy all content from `scripts/init-db.sql`
   - Paste and run in SQL Editor
   - You should see 5 candidates, 5 jobs, 8 applications created

4. **Start the app**
   ```bash
   npm run dev
   ```

5. **Open browser**
   - Go to [http://localhost:3000](http://localhost:3000)

## Quick Tour of the Application

### For Job Seekers

1. **Browse Jobs**
   - Click "Browse & Apply" from home page
   - You'll see all open positions
   - Try: Click "Apply Now" on "Senior Software Engineer"

2. **Submit an Application**
   - Fill in the form:
     - Name: Your Name
     - Email: your.email@example.com
     - Resume URL (optional)
   - Click "Submit Application"
   - Note your Application ID (e.g., #9)

3. **Track Your Application**
   - Click "Search Application" from home
   - Enter your application ID
   - View your application status and history

### For Employers

1. **View All Applications**
   - Click "Employer Dashboard" from home page
   - See all applications in one place
   - Try: Click on status filters at the top to filter (e.g., "Applied", "Screening")

2. **Review & Update Status**
   - Click "View Details" on any application
   - Select next status from the dropdown
   - Add notes (optional)
   - Click "Update Status"
   - Check terminal to see mock email notification

3. **View Statistics**
   - Click "Stats" in the navigation
   - See analytics dashboard with:
     - Total counts
     - Status breakdown charts
     - Top jobs by applications

## Main Features

### Navigation Bar
- **Browse Jobs**: For candidates to find and apply for jobs
- **Employer**: Dashboard to manage all applications
- **Stats**: Analytics and statistics

### Key Pages

| Page | URL | Purpose |
|------|-----|---------|
| Home | / | Navigation hub with overview |
| Browse Jobs | /browse-jobs | List of open positions |
| Apply | /apply/{job_id} | Submit application for a job |
| Employer Dashboard | /employer | Manage all applications |
| Statistics | /dashboard | View analytics |
| Application Detail | /applications/{id} | View/update single application |

## Sample Data Overview

After running the SQL script, you'll have:

**Jobs (5)**
1. Senior Software Engineer @ Tech Corp (OPEN)
2. Frontend Developer @ StartupXYZ (OPEN)
3. Backend Developer @ Enterprise Inc (OPEN)
4. Full Stack Developer @ Innovation Labs (CLOSED)
5. DevOps Engineer @ Cloud Solutions (OPEN)

**Candidates (5)**
- John Doe, Jane Smith, Bob Johnson, Alice Williams, Charlie Brown

**Applications (8)** - In various statuses from "Applied" to "Offered/Rejected"

## Status Flow

The system enforces this progression:

```
Applied → Screening → Interview Scheduled → Interview Completed → Offered/Rejected
```

**Rules:**
- ✅ Can only move to the next status
- ❌ Cannot skip stages
- ❌ Cannot revert from "Rejected"

## Testing the System

### As a Candidate

1. Go to [http://localhost:3000/browse-jobs](http://localhost:3000/browse-jobs)
2. Click "Apply Now" on any open job
3. Fill the form and submit
4. Save your application ID
5. Search for it later to check status

### As an Employer

1. Go to [http://localhost:3000/employer](http://localhost:3000/employer)
2. Browse all applications
3. Click "View Details" on Application ID: 3 (status: Applied)
4. Update status to "Screening"
5. Check terminal for email notification
6. Try updating again to "Interview Scheduled"
7. Try skipping to "Offered" - should fail with error message

### API Testing

```bash
# Get all open jobs
curl http://localhost:3000/api/jobs

# Get all applications
curl http://localhost:3000/api/applications/all

# Get applications filtered by status
curl http://localhost:3000/api/applications/all?status=Screening

# Get application details
curl http://localhost:3000/api/applications/1

# Get statistics
curl http://localhost:3000/api/applications/stats
```

## Troubleshooting

**Database connection error?**
- Check your `.env.local` file has the correct DATABASE_URL
- Ensure your Neon database is active

**No data showing?**
- Make sure you ran the `init-db.sql` script in Neon SQL Editor
- Check terminal for any errors

**Port 3000 already in use?**
- Stop other Next.js apps or change port: `npm run dev -- -p 3001`

**Application submission fails?**
- Make sure the database is initialized
- Check that the job status is "open" (not "closed")

## Next Steps

✅ Apply for jobs as different candidates
✅ Update application statuses through the employer dashboard
✅ Watch email notifications in terminal
✅ Try to skip stages (should fail with validation error)
✅ Try to update "Rejected" application (should fail)
✅ Check statistics dashboard to see metrics update in real-time
✅ Filter applications by status in employer dashboard
✅ View candidate history and job applications
