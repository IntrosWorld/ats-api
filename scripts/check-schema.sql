-- Check if enums exist
SELECT typname FROM pg_type WHERE typtype = 'e';

-- Check if tables exist
SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';
