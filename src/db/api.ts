import { supabase } from './supabase';
import type { Application, ApplicationInsert, Notification, NotificationInsert, ApplicationStats } from '@/types/types';

// ============================================================================
// USER ID MANAGEMENT
// ============================================================================

export function getUserId(): string {
  let userId = localStorage.getItem('ai_scheme_user_id');
  if (!userId) {
    userId = crypto.randomUUID();
    localStorage.setItem('ai_scheme_user_id', userId);
  }
  return userId;
}

// ============================================================================
// APPLICATIONS API
// ============================================================================

export async function createApplication(data: Omit<ApplicationInsert, 'user_id' | 'application_id'>): Promise<Application | null> {
  try {
    const userId = getUserId();
    
    // Generate application ID
    const { data: appIdData, error: appIdError } = await supabase
      .rpc('generate_application_id');
    
    if (appIdError) {
      console.error('Error generating application ID:', appIdError);
      return null;
    }
    
    const applicationId = appIdData as string;
    
    const { data: application, error } = await supabase
      .from('applications')
      .insert({
        ...data,
        user_id: userId,
        application_id: applicationId,
      })
      .select()
      .single();
    
    if (error) {
      console.error('Error creating application:', error);
      return null;
    }
    
    return application;
  } catch (error) {
    console.error('Error in createApplication:', error);
    return null;
  }
}

export async function getApplications(): Promise<Application[]> {
  try {
    const userId = getUserId();
    
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching applications:', error);
      return [];
    }
    
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error in getApplications:', error);
    return [];
  }
}

export async function getApplicationById(applicationId: string): Promise<Application | null> {
  try {
    const userId = getUserId();
    
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .eq('user_id', userId)
      .eq('application_id', applicationId)
      .maybeSingle();
    
    if (error) {
      console.error('Error fetching application:', error);
      return null;
    }
    
    return data;
  } catch (error) {
    console.error('Error in getApplicationById:', error);
    return null;
  }
}

export async function updateApplicationStatus(
  applicationId: string,
  status: Application['status']
): Promise<boolean> {
  try {
    const userId = getUserId();
    
    const { error } = await supabase
      .from('applications')
      .update({ status })
      .eq('user_id', userId)
      .eq('application_id', applicationId);
    
    if (error) {
      console.error('Error updating application status:', error);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error in updateApplicationStatus:', error);
    return false;
  }
}

// ============================================================================
// NOTIFICATIONS API
// ============================================================================

export async function createNotification(data: Omit<NotificationInsert, 'user_id'>): Promise<Notification | null> {
  try {
    const userId = getUserId();
    
    const { data: notification, error } = await supabase
      .from('notifications')
      .insert({
        ...data,
        user_id: userId,
      })
      .select()
      .single();
    
    if (error) {
      console.error('Error creating notification:', error);
      return null;
    }
    
    return notification;
  } catch (error) {
    console.error('Error in createNotification:', error);
    return null;
  }
}

export async function getNotifications(): Promise<Notification[]> {
  try {
    const userId = getUserId();
    
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching notifications:', error);
      return [];
    }
    
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error in getNotifications:', error);
    return [];
  }
}

export async function markNotificationAsRead(notificationId: string): Promise<boolean> {
  try {
    const userId = getUserId();
    
    const { error } = await supabase
      .from('notifications')
      .update({ read: true })
      .eq('user_id', userId)
      .eq('id', notificationId);
    
    if (error) {
      console.error('Error marking notification as read:', error);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error in markNotificationAsRead:', error);
    return false;
  }
}

export async function markAllNotificationsAsRead(): Promise<boolean> {
  try {
    const userId = getUserId();
    
    const { error } = await supabase
      .from('notifications')
      .update({ read: true })
      .eq('user_id', userId)
      .eq('read', false);
    
    if (error) {
      console.error('Error marking all notifications as read:', error);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error in markAllNotificationsAsRead:', error);
    return false;
  }
}

export async function deleteNotification(notificationId: string): Promise<boolean> {
  try {
    const userId = getUserId();
    
    const { error } = await supabase
      .from('notifications')
      .delete()
      .eq('user_id', userId)
      .eq('id', notificationId);
    
    if (error) {
      console.error('Error deleting notification:', error);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error in deleteNotification:', error);
    return false;
  }
}

export async function deleteAllNotifications(): Promise<boolean> {
  try {
    const userId = getUserId();
    
    const { error } = await supabase
      .from('notifications')
      .delete()
      .eq('user_id', userId);
    
    if (error) {
      console.error('Error deleting all notifications:', error);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error in deleteAllNotifications:', error);
    return false;
  }
}

export async function getUnreadNotificationCount(): Promise<number> {
  try {
    const userId = getUserId();
    
    const { count, error } = await supabase
      .from('notifications')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('read', false);
    
    if (error) {
      console.error('Error fetching unread notification count:', error);
      return 0;
    }
    
    return count || 0;
  } catch (error) {
    console.error('Error in getUnreadNotificationCount:', error);
    return 0;
  }
}

// ============================================================================
// STATISTICS API
// ============================================================================

export async function getApplicationStats(): Promise<ApplicationStats> {
  try {
    const userId = getUserId();
    
    // Get all applications for the user
    const { data: applications, error } = await supabase
      .from('applications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching application stats:', error);
      return {
        total_applications: 0,
        unique_applicants: 0,
        pending_applications: 0,
        approved_applications: 0,
        rejected_applications: 0,
        applications_by_category: [],
        applications_by_status: [],
        recent_applications: [],
      };
    }
    
    const apps = Array.isArray(applications) ? applications : [];
    
    // Calculate statistics
    const total_applications = apps.length;
    const pending_applications = apps.filter(a => a.status === 'submitted' || a.status === 'under_review').length;
    const approved_applications = apps.filter(a => a.status === 'approved').length;
    const rejected_applications = apps.filter(a => a.status === 'rejected').length;
    
    // Count unique applicants
    const uniqueApplicants = new Set(apps.map(a => a.applicant_name)).size;
    
    // Group by category
    const categoryMap = new Map<string, number>();
    apps.forEach(app => {
      const category = app.scheme_category || 'Other';
      categoryMap.set(category, (categoryMap.get(category) || 0) + 1);
    });
    const applications_by_category = Array.from(categoryMap.entries()).map(([category, count]) => ({
      category,
      count,
    }));
    
    // Group by status
    const statusMap = new Map<string, number>();
    apps.forEach(app => {
      statusMap.set(app.status, (statusMap.get(app.status) || 0) + 1);
    });
    const applications_by_status = Array.from(statusMap.entries()).map(([status, count]) => ({
      status,
      count,
    }));
    
    // Get recent applications (last 5)
    const recent_applications = apps.slice(0, 5);
    
    return {
      total_applications,
      unique_applicants: uniqueApplicants,
      pending_applications,
      approved_applications,
      rejected_applications,
      applications_by_category,
      applications_by_status,
      recent_applications,
    };
  } catch (error) {
    console.error('Error in getApplicationStats:', error);
    return {
      total_applications: 0,
      unique_applicants: 0,
      pending_applications: 0,
      approved_applications: 0,
      rejected_applications: 0,
      applications_by_category: [],
      applications_by_status: [],
      recent_applications: [],
    };
  }
}
