/*
# Create Applications and Notifications Tables

## Plain English Explanation
This migration creates the database structure for storing real application data and notifications in the AI Scheme Recommendation system. It enables tracking of user applications to government schemes and system notifications.

## Tables Created

### 1. applications
Stores all scheme applications submitted by users through the chat interface.
- `id` (uuid, primary key): Unique identifier for each application
- `user_id` (text, not null): Anonymous user identifier from localStorage
- `scheme_id` (text, not null): ID of the scheme being applied to
- `scheme_name` (text, not null): Name of the scheme
- `scheme_category` (text): Category of the scheme (Health, Education, etc.)
- `applicant_name` (text, not null): Name of the applicant
- `age` (integer, not null): Age of the applicant
- `gender` (text, not null): Gender of the applicant
- `state` (text): State of residence
- `district` (text): District of residence
- `income` (integer): Annual income in rupees
- `application_id` (text, not null, unique): Human-readable application ID (e.g., APP-2025-001)
- `status` (text, not null, default: 'submitted'): Application status (submitted, under_review, approved, rejected)
- `created_at` (timestamptz, default: now()): Timestamp of application submission

### 2. notifications
Stores system notifications for users.
- `id` (uuid, primary key): Unique identifier for each notification
- `user_id` (text, not null): Anonymous user identifier from localStorage
- `type` (text, not null): Notification type (info, success, warning)
- `title` (text, not null): Notification title
- `message` (text, not null): Notification message content
- `read` (boolean, default: false): Whether notification has been read
- `created_at` (timestamptz, default: now()): Timestamp of notification creation

## Security
- No RLS enabled as this is a public demo application
- All users can read and write their own data based on user_id
- Data is accessible to all for demonstration purposes

## Indexes
- Index on user_id for both tables for fast user-specific queries
- Index on created_at for chronological sorting
- Index on application_id for quick lookup
*/

-- Create applications table
CREATE TABLE IF NOT EXISTS applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text NOT NULL,
  scheme_id text NOT NULL,
  scheme_name text NOT NULL,
  scheme_category text,
  applicant_name text NOT NULL,
  age integer NOT NULL,
  gender text NOT NULL,
  state text,
  district text,
  income integer,
  application_id text NOT NULL UNIQUE,
  status text NOT NULL DEFAULT 'submitted',
  created_at timestamptz DEFAULT now()
);

-- Create notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text NOT NULL,
  type text NOT NULL,
  title text NOT NULL,
  message text NOT NULL,
  read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_applications_user_id ON applications(user_id);
CREATE INDEX IF NOT EXISTS idx_applications_created_at ON applications(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_applications_application_id ON applications(application_id);
CREATE INDEX IF NOT EXISTS idx_applications_status ON applications(status);

CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON notifications(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_notifications_read ON notifications(read);

-- Create a function to generate application IDs
CREATE OR REPLACE FUNCTION generate_application_id()
RETURNS text
LANGUAGE plpgsql
AS $$
DECLARE
  year_part text;
  count_part text;
  new_id text;
BEGIN
  year_part := TO_CHAR(NOW(), 'YYYY');
  
  SELECT LPAD((COUNT(*) + 1)::text, 6, '0')
  INTO count_part
  FROM applications
  WHERE EXTRACT(YEAR FROM created_at) = EXTRACT(YEAR FROM NOW());
  
  new_id := 'APP-' || year_part || '-' || count_part;
  
  RETURN new_id;
END;
$$;