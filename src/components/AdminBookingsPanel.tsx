import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Mail,
  RefreshCw,
  Send,
  ShieldCheck,
  Clock,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import type { Language } from '../data/decorData';
import type { BookingRecord, BookingStatus, EmailLogEntry } from '../types/booking';

interface AdminBookingsPanelProps {
  token: string;
  lang: Language;
  onUnauthorized?: () => void;
}

interface AdminBookingsPayload {
  bookings: BookingRecord[];
  counts: {
    total: number;
    pending: number;
    confirmed: number;
    emailFailed: number;
  };
  emailLogs: EmailLogEntry[];
  smtp: {
    configured: boolean;
    user: string;
    adminRecipient: string;
  };
}

const STATUS_OPTIONS: BookingStatus[] = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

function emailStatusBadge(status: BookingRecord['admin_email_status'], label: string) {
  if (status === 'sent') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#EDF8F3] px-2 py-0.5 text-[10px] font-bold text-[#187250]">
        <Check className="h-3 w-3" aria-hidden="true" />
        {label}: Sent
      </span>
    );
  }
  if (status === 'not_configured') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF3DF] px-2 py-0.5 text-[10px] font-bold text-[#8A5A0A]">
        <Clock className="h-3 w-3" aria-hidden="true" />
        {label}: SMTP Setup Needed
      </span>
    );
  }
  if (status === 'skipped') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#F3EDF0] px-2 py-0.5 text-[10px] font-bold text-[#6B4252]">
        {label}: Skipped
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF0EE] px-2 py-0.5 text-[10px] font-bold text-[#8B2E24]">
      <AlertCircle className="h-3 w-3" aria-hidden="true" />
      {label}: Failed
    </span>
  );
}

export function AdminBookingsPanel({ token, lang, onUnauthorized }: AdminBookingsPanelProps) {
  const [data, setData] = useState<AdminBookingsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [showLogs, setShowLogs] = useState(false);

  const flashToast = useCallback((kind: 'success' | 'error', text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 5000);
  }, []);

  const loadBookings = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/bookings', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        onUnauthorized?.();
        return;
      }
      if (!res.ok) throw new Error('Could not load bookings.');
      const payload = (await res.json()) as AdminBookingsPayload;
      setData(payload);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load bookings.');
    } finally {
      setLoading(false);
    }
  }, [token, onUnauthorized]);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const handleStatusChange = async (bookingId: string, nextStatus: BookingStatus) => {
    setBusyId(bookingId);
    try {
      const res = await fetch(`/api/admin/bookings/${encodeURIComponent(bookingId)}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || 'Could not update status.');
      }
      await loadBookings();
      flashToast(
        'success',
        lang === 'hi'
          ? `${bookingId} की स्थिति ${nextStatus} अपडेट हो गई।`
          : `${bookingId} status updated to ${nextStatus}.`
      );
    } catch (err) {
      flashToast('error', err instanceof Error ? err.message : 'Status update failed.');
    } finally {
      setBusyId(null);
    }
  };

  const handleResendEmail = async (bookingId: string) => {
    setBusyId(bookingId);
    try {
      const res = await fetch(`/api/admin/bookings/${encodeURIComponent(bookingId)}/resend`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const payload = (await res.json()) as {
        ok?: boolean;
        booking?: BookingRecord;
        smtpConfigured?: boolean;
      };
      await loadBookings();
      if (payload.ok) {
        flashToast(
          'success',
          lang === 'hi'
            ? `${bookingId} का ईमेल दोबारा भेज दिया गया।`
            : `Email resent successfully for ${bookingId}.`
        );
      } else if (!payload.smtpConfigured) {
        flashToast(
          'error',
          lang === 'hi'
            ? 'पहले Settings > Secrets में GMAIL_APP_PASSWORD सेट करें।'
            : 'Please set GMAIL_APP_PASSWORD in Settings > Secrets first.'
        );
      } else {
        flashToast(
          'error',
          payload.booking?.admin_email_error || 'Email resend failed. Check Email Log below.'
        );
      }
    } catch {
      flashToast('error', 'Network error while retrying email.');
    } finally {
      setBusyId(null);
    }
  };

  const handleVerifySmtp = async () => {
    setVerifying(true);
    try {
      const res = await fetch('/api/admin/email/verify', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const payload = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (res.ok && payload.ok) {
        flashToast('success', payload.message || 'Gmail SMTP connection verified!');
      } else {
        flashToast('error', payload.error || 'Gmail SMTP verification failed.');
      }
    } catch {
      flashToast('error', 'Network error verifying SMTP.');
    } finally {
      setVerifying(false);
    }
  };

  if (loading && !data) {
    return (
      <div className="flex flex-1 items-center justify-center py-16 text-sm font-medium text-[#6B4252]">
        {lang === 'hi' ? 'बुकिंग रिकॉर्ड लोड हो रहे हैं...' : 'Loading booking records...'}
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {/* Summary & SMTP Status Bar */}
      <div className="space-y-3 border-b border-[#DFAC67] bg-[#FFF5ED] px-4 py-3.5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div>
              <span className="text-[#6B4252]">{lang === 'hi' ? 'कुल बुकिंग:' : 'Total:'}</span>{' '}
              <strong className="font-bold text-[#2A0B18] tabular-nums">
                {data?.counts.total ?? 0}
              </strong>
            </div>
            <div>
              <span className="text-[#6B4252]">{lang === 'hi' ? 'पेंडिंग:' : 'Pending:'}</span>{' '}
              <strong className="font-bold text-[#8A5A0A] tabular-nums">
                {data?.counts.pending ?? 0}
              </strong>
            </div>
            <div>
              <span className="text-[#6B4252]">{lang === 'hi' ? 'कन्फर्म:' : 'Confirmed:'}</span>{' '}
              <strong className="font-bold text-[#187250] tabular-nums">
                {data?.counts.confirmed ?? 0}
              </strong>
            </div>
            {(data?.counts.emailFailed ?? 0) > 0 && (
              <div>
                <span className="text-[#8B2E24]">
                  {lang === 'hi' ? 'ईमेल फेल:' : 'Email Failed:'}
                </span>{' '}
                <strong className="font-bold text-[#8B2E24] tabular-nums">
                  {data?.counts.emailFailed ?? 0}
                </strong>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={verifying}
              onClick={handleVerifySmtp}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFAC67] bg-white px-3 py-1.5 text-xs font-bold text-[#871647] transition-colors hover:border-[#871647] disabled:opacity-60"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {verifying
                  ? lang === 'hi'
                    ? 'जाँचा जा रहा...'
                    : 'Verifying...'
                  : lang === 'hi'
                  ? 'Gmail SMTP जाँचें'
                  : 'Verify Gmail SMTP'}
              </span>
            </button>
            <button
              type="button"
              onClick={loadBookings}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFAC67] bg-white px-3 py-1.5 text-xs font-bold text-[#4C2434] transition-colors hover:border-[#871647] hover:text-[#871647]"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'hi' ? 'रिफ्रेश' : 'Refresh'}</span>
            </button>
          </div>
        </div>

        {/* SMTP Configuration Notice */}
        {data && !data.smtp.configured && (
          <div className="rounded-xl border border-[#D49C4D]/60 bg-[#FFF8EA] px-3.5 py-2.5 text-xs text-[#6B4308]">
            <div className="flex items-center gap-1.5 font-bold">
              <Mail className="h-4 w-4 shrink-0 text-[#8A5A0A]" aria-hidden="true" />
              <span>
                {lang === 'hi'
                  ? 'Gmail SMTP App Password अभी सेट नहीं है'
                  : 'Gmail SMTP App Password not configured yet'}
              </span>
            </div>
            <p className="mt-1 leading-relaxed">
              {lang === 'hi'
                ? `सभी बुकिंग अभी यहाँ सुरक्षित सेव हो रही हैं। ${data.smtp.adminRecipient} पर ऑटोमैटिक ईमेल भेजने के लिए Google Account में 2-Step Verification चालू करके 16 अंकों का App Password बनाएं और उसे Settings > Secrets में GMAIL_APP_PASSWORD (और GMAIL_USER=${data.smtp.adminRecipient}) के नाम से जोड़ें।`
                : `All bookings are being saved safely here. To send live emails to ${data.smtp.adminRecipient} automatically, generate a 16-character Google App Password (with 2-Step Verification enabled) and add GMAIL_APP_PASSWORD (and GMAIL_USER=${data.smtp.adminRecipient}) in Settings > Secrets.`}
            </p>
          </div>
        )}

        {data?.smtp.configured && (
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#187250]">
            <span className="inline-flex items-center gap-1 font-bold">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Gmail SMTP Configured
            </span>
            <span className="text-[#5B2E40]">
              ({data.smtp.user} → {data.smtp.adminRecipient})
            </span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-lg border border-[#B94A3E]/40 bg-[#FDF0EE] px-3 py-2 text-xs font-semibold text-[#8B2E24]"
          >
            {error}
          </div>
        )}

        {toast && (
          <div
            role={toast.kind === 'error' ? 'alert' : 'status'}
            className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
              toast.kind === 'success'
                ? 'border-[#187250]/35 bg-[#EDF8F3] text-[#187250]'
                : 'border-[#B94A3E]/35 bg-[#FDF0EE] text-[#8B2E24]'
            }`}
          >
            {toast.text}
          </div>
        )}
      </div>

      {/* Scrollable Bookings List & Email Logs */}
      <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6">
        {!data || data.bookings.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#DFAC67] bg-white/75 py-14 text-center text-sm text-[#6B4252]">
            {lang === 'hi'
              ? 'अभी कोई ग्राहक बुकिंग प्राप्त नहीं हुई है।'
              : 'No customer booking requests received yet.'}
          </div>
        ) : (
          <div className="space-y-3.5">
            {data.bookings.map((b) => {
              const isBusy = busyId === b.booking_id;
              return (
                <article
                  key={b.booking_id}
                  className="rounded-xl border border-[#DFAC67] bg-white p-4 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="font-mono font-bold text-[#871647]">{b.booking_id}</span>
                        <span aria-hidden="true" className="text-[#2A0B18]/25">·</span>
                        <span className="text-[#6B4252]">{b.received_display}</span>
                        <span aria-hidden="true" className="text-[#2A0B18]/25">·</span>
                        <span className="font-semibold text-[#2A0B18]">{b.event_type}</span>
                      </div>
                      <h4 className="mt-1 font-display text-xl font-semibold text-[#2A0B18]">
                        {b.customer_name}
                      </h4>
                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#4C2434]">
                        <span className="font-semibold tabular-nums">{b.mobile_number}</span>
                        <span>{b.email_address}</span>
                        <span className="font-semibold text-[#871647] tabular-nums">
                          {b.event_date}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={b.booking_status}
                        disabled={isBusy}
                        onChange={(e) =>
                          handleStatusChange(b.booking_id, e.target.value as BookingStatus)
                        }
                        aria-label={`Booking status for ${b.booking_id}`}
                        className="rounded-lg border border-[#E2B274] bg-[#FFF5ED] px-2.5 py-1.5 text-xs font-bold text-[#2A0B18] focus:border-[#871647] focus:outline-none"
                      >
                        {STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleResendEmail(b.booking_id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#DFAC67] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#871647] transition-colors hover:border-[#871647] hover:bg-[#FDE2EB] disabled:opacity-50"
                      >
                        <Send className="h-3 w-3" aria-hidden="true" />
                        <span>{lang === 'hi' ? 'ईमेल फिर भेजें' : 'Retry Email'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-2 border-t border-[#F0D5B8] pt-3 text-xs text-[#4C2434] sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                      <span className="text-[#7B4D5F]">Decoration: </span>
                      <span className="font-semibold">{b.decoration_category}</span>
                    </div>
                    <div>
                      <span className="text-[#7B4D5F]">Design: </span>
                      <span className="font-semibold">
                        {b.selected_design_name || 'Custom / General'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#7B4D5F]">Budget: </span>
                      <span className="font-semibold tabular-nums">
                        {b.estimated_budget || '—'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#7B4D5F]">Venue: </span>
                      <span className="font-semibold">{b.venue || '—'}</span>
                    </div>
                    <div>
                      <span className="text-[#7B4D5F]">City: </span>
                      <span className="font-semibold">{b.city || '—'}</span>
                    </div>
                    {b.additional_requirements && (
                      <div className="sm:col-span-2 lg:col-span-3">
                        <span className="text-[#7B4D5F]">Notes: </span>
                        <span className="font-medium text-[#2A0B18]">
                          {b.additional_requirements}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {emailStatusBadge(b.admin_email_status, 'Admin Email')}
                    {emailStatusBadge(b.customer_email_status, 'Customer Email')}
                  </div>
                  {(b.admin_email_error || b.customer_email_error) && (
                    <div className="mt-1.5 text-[11px] text-[#8B2E24]">
                      {b.admin_email_error || b.customer_email_error}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Recent Email Delivery Logs */}
        {data && data.emailLogs.length > 0 && (
          <div className="mt-6 rounded-xl border border-[#DFAC67] bg-white/90">
            <button
              type="button"
              onClick={() => setShowLogs((p) => !p)}
              className="flex w-full items-center justify-between px-4 py-3 text-xs font-bold text-[#2A0B18]"
            >
              <span>
                {lang === 'hi'
                  ? `ईमेल डिलीवरी लॉग (${data.emailLogs.length})`
                  : `Email Delivery Logs (${data.emailLogs.length})`}
              </span>
              {showLogs ? (
                <ChevronUp className="h-4 w-4 text-[#871647]" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4 text-[#871647]" aria-hidden="true" />
              )}
            </button>
            {showLogs && (
              <div className="max-h-60 overflow-y-auto border-t border-[#F0D5B8] px-4 py-2 text-[11px]">
                {data.emailLogs.map((log) => (
                  <div
                    key={log.log_id}
                    className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F7E7D5] py-1.5 last:border-0"
                  >
                    <div className="min-w-0">
                      <span className="font-mono font-bold text-[#871647]">{log.booking_id}</span>{' '}
                      <span className="text-[#5B2E40]">
                        ({log.kind} → {log.recipient})
                      </span>
                      {log.error && (
                        <div className="text-[10px] text-[#8B2E24]">{log.error}</div>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`font-bold ${
                          log.status === 'sent' ? 'text-[#187250]' : 'text-[#8B2E24]'
                        }`}
                      >
                        {log.status}
                      </span>
                      <span className="text-[#7B4D5F] tabular-nums">
                        {new Date(log.timestamp).toLocaleTimeString('en-IN', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
