-- Application Tracking System Database Schema
-- This script initializes the database with all required tables and sample data

-- Create enums
CREATE TYPE application_status AS ENUM ('Applied', 'Screening', 'Interview Scheduled', 'Interview Completed', 'Offered', 'Rejected');
CREATE TYPE job_status AS ENUM ('open', 'closed');

-- Create candidates table
CREATE TABLE IF NOT EXISTS candidates (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    resume_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Create jobs table
CREATE TABLE IF NOT EXISTS jobs (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    company VARCHAR(255) NOT NULL,
    status job_status DEFAULT 'open' NOT NULL,
    created_at TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Create applications table
CREATE TABLE IF NOT EXISTS applications (
    id SERIAL PRIMARY KEY,
    job_id INTEGER NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
    candidate_id INTEGER NOT NULL REFERENCES candidates(id) ON DELETE CASCADE,
    status application_status DEFAULT 'Applied' NOT NULL,
    applied_at TIMESTAMP DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Create status_history table
CREATE TABLE IF NOT EXISTS status_history (
    id SERIAL PRIMARY KEY,
    application_id INTEGER NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
    old_status application_status,
    new_status application_status NOT NULL,
    changed_at TIMESTAMP DEFAULT NOW() NOT NULL,
    notes TEXT
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_applications_job_id ON applications(job_id);
CREATE INDEX IF NOT EXISTS idx_applications_candidate_id ON applications(candidate_id);
CREATE INDEX IF NOT EXISTS idx_applications_status ON applications(status);
CREATE INDEX IF NOT EXISTS idx_status_history_application_id ON status_history(application_id);

-- Insert sample data

-- Sample candidates
INSERT INTO candidates (name, email, resume_url) VALUES
('John Doe', 'john.doe@example.com', 'https://example.com/resumes/john-doe.pdf'),
('Jane Smith', 'jane.smith@example.com', 'https://example.com/resumes/jane-smith.pdf'),
('Bob Johnson', 'bob.johnson@example.com', 'https://example.com/resumes/bob-johnson.pdf'),
('Alice Williams', 'alice.williams@example.com', 'https://example.com/resumes/alice-williams.pdf'),
('Charlie Brown', 'charlie.brown@example.com', NULL);

-- Sample jobs
INSERT INTO jobs (title, company, status) VALUES
('Senior Software Engineer', 'Tech Corp', 'open'),
('Frontend Developer', 'StartupXYZ', 'open'),
('Backend Developer', 'Enterprise Inc', 'open'),
('Full Stack Developer', 'Innovation Labs', 'closed'),
('DevOps Engineer', 'Cloud Solutions', 'open');

-- Sample applications
INSERT INTO applications (job_id, candidate_id, status, applied_at, updated_at) VALUES
(1, 1, 'Interview Completed', NOW() - INTERVAL '10 days', NOW() - INTERVAL '1 day'),
(1, 2, 'Screening', NOW() - INTERVAL '8 days', NOW() - INTERVAL '2 days'),
(2, 3, 'Applied', NOW() - INTERVAL '3 days', NOW() - INTERVAL '3 days'),
(2, 4, 'Interview Scheduled', NOW() - INTERVAL '7 days', NOW() - INTERVAL '1 day'),
(3, 5, 'Rejected', NOW() - INTERVAL '15 days', NOW() - INTERVAL '5 days'),
(3, 1, 'Offered', NOW() - INTERVAL '20 days', NOW() - INTERVAL '1 day'),
(4, 2, 'Applied', NOW() - INTERVAL '5 days', NOW() - INTERVAL '5 days'),
(5, 3, 'Screening', NOW() - INTERVAL '6 days', NOW() - INTERVAL '2 days');

-- Sample status history
INSERT INTO status_history (application_id, old_status, new_status, changed_at, notes) VALUES
(1, NULL, 'Applied', NOW() - INTERVAL '10 days', 'Application submitted'),
(1, 'Applied', 'Screening', NOW() - INTERVAL '8 days', 'Initial screening passed'),
(1, 'Screening', 'Interview Scheduled', NOW() - INTERVAL '5 days', 'Interview scheduled for next week'),
(1, 'Interview Scheduled', 'Interview Completed', NOW() - INTERVAL '1 day', 'Interview completed successfully'),

(2, NULL, 'Applied', NOW() - INTERVAL '8 days', 'Application submitted'),
(2, 'Applied', 'Screening', NOW() - INTERVAL '2 days', 'Moving to screening stage'),

(3, NULL, 'Applied', NOW() - INTERVAL '3 days', 'Application submitted'),

(4, NULL, 'Applied', NOW() - INTERVAL '7 days', 'Application submitted'),
(4, 'Applied', 'Screening', NOW() - INTERVAL '5 days', 'Screening in progress'),
(4, 'Screening', 'Interview Scheduled', NOW() - INTERVAL '1 day', 'Interview scheduled'),

(5, NULL, 'Applied', NOW() - INTERVAL '15 days', 'Application submitted'),
(5, 'Applied', 'Screening', NOW() - INTERVAL '12 days', 'Initial review'),
(5, 'Screening', 'Interview Scheduled', NOW() - INTERVAL '9 days', 'Interview scheduled'),
(5, 'Interview Scheduled', 'Interview Completed', NOW() - INTERVAL '7 days', 'Interview completed'),
(5, 'Interview Completed', 'Rejected', NOW() - INTERVAL '5 days', 'Not a good fit for the role'),

(6, NULL, 'Applied', NOW() - INTERVAL '20 days', 'Application submitted'),
(6, 'Applied', 'Screening', NOW() - INTERVAL '17 days', 'Screening started'),
(6, 'Screening', 'Interview Scheduled', NOW() - INTERVAL '14 days', 'Interview scheduled'),
(6, 'Interview Scheduled', 'Interview Completed', NOW() - INTERVAL '10 days', 'Interview went well'),
(6, 'Interview Completed', 'Offered', NOW() - INTERVAL '1 day', 'Offer extended'),

(7, NULL, 'Applied', NOW() - INTERVAL '5 days', 'Application submitted'),

(8, NULL, 'Applied', NOW() - INTERVAL '6 days', 'Application submitted'),
(8, 'Applied', 'Screening', NOW() - INTERVAL '2 days', 'Under review');

-- Verification queries (optional - comment out if not needed)
SELECT 'Candidates:' as table_name, COUNT(*) as count FROM candidates
UNION ALL
SELECT 'Jobs:', COUNT(*) FROM jobs
UNION ALL
SELECT 'Applications:', COUNT(*) FROM applications
UNION ALL
SELECT 'Status History:', COUNT(*) FROM status_history;
