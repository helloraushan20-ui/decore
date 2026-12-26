export type BookingStatus = 'Pending' | 'Confirmed' | 'Cancelled' | 'Completed';
export type EmailDeliveryStatus = 'sent' | 'failed' | 'not_configured' | 'skipped';

export interface BookingRecord {
  booking_id: string;
  customer_name: string;
  mobile_number: string;
  email_address: string;
  event_type: string;
  decoration_category: string;
  selected_design_name: string;
  event_date: string;
  venue: string;
  city: string;
  estimated_budget: string;
  bundle_summary: string;
  additional_requirements: string;
  received_at: string;
  received_display: string;
  booking_status: BookingStatus;
  admin_email_status: EmailDeliveryStatus;
  admin_email_error: string;
  customer_email_status: EmailDeliveryStatus;
  customer_email_error: string;
}

export interface EmailLogEntry {
  log_id: string;
  booking_id: string;
  recipient: string;
  kind: 'admin' | 'customer';
  status: EmailDeliveryStatus;
  message_id?: string;
  error?: string;
  timestamp: string;
}

export interface BookingApiResponse {
  ok: boolean;
  booking: BookingRecord;
  smtpConfigured: boolean;
  adminEmail: string;
  adminEmailSent: boolean;
  customerEmailSent: boolean;
  message: string;
  duplicate?: boolean;
  error?: string;
}
