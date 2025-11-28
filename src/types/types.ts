// Database types matching the SQL schema

export interface Application {
  id: string;
  user_id: string;
  scheme_id: string;
  scheme_name: string;
  scheme_category: string | null;
  applicant_name: string;
  age: number;
  gender: string;
  state: string | null;
  district: string | null;
  income: number | null;
  application_id: string;
  status: 'submitted' | 'under_review' | 'approved' | 'rejected';
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: 'info' | 'success' | 'warning';
  title: string;
  message: string;
  read: boolean;
  created_at: string;
}

// Insert types (without auto-generated fields)
export interface ApplicationInsert {
  user_id: string;
  scheme_id: string;
  scheme_name: string;
  scheme_category?: string;
  applicant_name: string;
  age: number;
  gender: string;
  state?: string;
  district?: string;
  income?: number;
  application_id: string;
  status?: 'submitted' | 'under_review' | 'approved' | 'rejected';
}

export interface NotificationInsert {
  user_id: string;
  type: 'info' | 'success' | 'warning';
  title: string;
  message: string;
  read?: boolean;
}

// Statistics types
export interface ApplicationStats {
  total_applications: number;
  unique_applicants: number;
  pending_applications: number;
  approved_applications: number;
  rejected_applications: number;
  applications_by_category: { category: string; count: number }[];
  applications_by_status: { status: string; count: number }[];
  recent_applications: Application[];
}
