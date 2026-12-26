import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import multer from 'multer';
import nodemailer from 'nodemailer';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { CATEGORY_PILLARS, DECOR_ITEMS } from './src/data/decorData.ts';
import {
  formatRupeePrice,
  parseNumericPrice,
  parseVideoUrl,
  type DesignRecord,
  type DesignStatus,
  type MediaCategory,
} from './src/utils/videoUtils.ts';
import type {
  BookingRecord,
  BookingStatus,
  EmailDeliveryStatus,
  EmailLogEntry,
} from './src/types/booking.ts';
import {
  extractYouTubeId,
  type MusicLibraryPayload,
  type MusicSettings,
  type MusicTrack,
} from './src/types/music.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Data & upload directories (kept cleanly outside public/)
const DATA_DIR = path.resolve(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'designs-db.json');
const BOOKINGS_DB_FILE = path.join(DATA_DIR, 'bookings-db.json');
const EMAIL_LOGS_FILE = path.join(DATA_DIR, 'email-logs.json');
const MUSIC_DB_FILE = path.join(DATA_DIR, 'music-db.json');
const ADMIN_AUTH_FILE = path.join(DATA_DIR, 'admin-auth.json');
const UPLOAD_IMAGES_DIR = path.join(DATA_DIR, 'uploads', 'images');
const UPLOAD_VIDEOS_DIR = path.join(DATA_DIR, 'uploads', 'videos');
const UPLOAD_MUSIC_DIR = path.join(DATA_DIR, 'uploads', 'music');

for (const dir of [DATA_DIR, UPLOAD_IMAGES_DIR, UPLOAD_VIDEOS_DIR, UPLOAD_MUSIC_DIR]) {
  fs.mkdirSync(dir, { recursive: true });
}

const BUSINESS_INFO = {
  brandName: 'JAL EVENTS',
  phoneDisplay: '+91 88099 35773',
  whatsappNumber: '8809935773',
  email: 'helloraushan20@gmail.com',
  pricing: {
    stage: 15000,
    mandap: 10000,
    gate: 10000,
    car: 5000,
  },
  comboDiscounts: {
    twoItems: 2500,
    threeItems: 4500,
    fourItems: 6000,
  },
  baseReviews: 500,
  averageRating: 4.9,
};

// --- Atomic JSON Design Database ---
function seedDesignsFromCatalog(): DesignRecord[] {
  return DECOR_ITEMS.map((item) => {
    const numericPrice = parseNumericPrice(item.startingPrice);
    return {
      design_id: item.id,
      design_name: item.title.en,
      category: item.category,
      image_url: item.image,
      video_url: '',
      thumbnail_url: item.image,
      dimensions: item.dimensions,
      price: numericPrice,
      price_label: formatRupeePrice(numericPrice),
      description: item.description.en,
      status: 'active',
      title: { ...item.title },
      subtitle: { ...item.subtitle },
      styleLabel: { ...item.styleLabel },
      setupTime: item.setupTime,
      aspect: item.aspect,
      highlights: {
        en: [...item.highlights.en],
        hi: [...item.highlights.hi],
      },
      description_i18n: { ...item.description },
      ...(item.carSubCategory ? { carSubCategory: item.carSubCategory } : {}),
    };
  });
}

function writeJsonAtomic(filePath: string, data: unknown): void {
  const tempPath = `${filePath}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tempPath, filePath);
}

function loadDesignsDb(): DesignRecord[] {
  if (fs.existsSync(DB_FILE)) {
    try {
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      const parsed = JSON.parse(raw) as DesignRecord[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch (err) {
      console.error('[DB Load Error]: Failed to parse designs-db.json, re-seeding:', err);
    }
  }
  const seeded = seedDesignsFromCatalog();
  writeJsonAtomic(DB_FILE, seeded);
  return seeded;
}

let designsDb: DesignRecord[] = loadDesignsDb();

function persistDesignsDb(): void {
  writeJsonAtomic(DB_FILE, designsDb);
}

// --- Atomic Bookings & Email Log Storage ---
interface StoredBookingInternal extends BookingRecord {
  dedupe_key: string;
}

function loadJsonArray<T>(filePath: string): T[] {
  if (!fs.existsSync(filePath)) return [];
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw) as T[];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error(`[DB Load Error]: Failed to parse ${path.basename(filePath)}:`, err);
    return [];
  }
}

let bookingsDb: StoredBookingInternal[] = loadJsonArray<StoredBookingInternal>(BOOKINGS_DB_FILE);
let emailLogsDb: EmailLogEntry[] = loadJsonArray<EmailLogEntry>(EMAIL_LOGS_FILE);

function persistBookingsDb(): void {
  writeJsonAtomic(BOOKINGS_DB_FILE, bookingsDb);
}

function appendEmailLog(entry: Omit<EmailLogEntry, 'log_id' | 'timestamp'>): void {
  const full: EmailLogEntry = {
    log_id: `LOG-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
    timestamp: new Date().toISOString(),
    ...entry,
  };
  emailLogsDb.unshift(full);
  if (emailLogsDb.length > 500) {
    emailLogsDb = emailLogsDb.slice(0, 500);
  }
  writeJsonAtomic(EMAIL_LOGS_FILE, emailLogsDb);
}

function toPublicBooking(record: StoredBookingInternal): BookingRecord {
  const { dedupe_key: _drop, ...pub } = record;
  return pub;
}

// --- Atomic Background Music Library Storage ---
function seedMusicLibrary(): MusicLibraryPayload {
  const now = new Date().toISOString();
  return {
    settings: {
      enabled: true,
      defaultVolume: 20,
      loop: true,
      updatedAt: now,
    },
    tracks: [
      {
        id: 'track-yt-humro-umar-01',
        title: 'Humro Umar Lag Jaye',
        artist: 'Pawan Singh & Garima Parihar',
        mood: 'Featured YouTube Wedding Song',
        url: 'https://www.youtube.com/watch?v=o1Pn5ChX3Eo',
        sourceType: 'youtube',
        youtubeId: 'o1Pn5ChX3Eo',
        durationSec: 0,
        enabled: true,
        isDefault: true,
        isLocalUpload: false,
        order: 0,
        createdAt: now,
      },
      {
        id: 'track-raag-yaman-01',
        title: 'Raag Yaman – Piano & Bansuri',
        artist: 'JAL EVENTS Original',
        mood: 'Soft Piano, Flute & Light Tabla',
        url: '/assets/music/raag-yaman-piano-flute.mp3',
        sourceType: 'audio',
        durationSec: 33,
        enabled: true,
        isDefault: true,
        isLocalUpload: false,
        order: 1,
        createdAt: now,
      },
      {
        id: 'track-royal-mandap-02',
        title: 'Royal Mandap – Strings & Tabla',
        artist: 'JAL EVENTS Original',
        mood: 'Indian Strings & Soft Tabla',
        url: '/assets/music/royal-mandap-strings.mp3',
        sourceType: 'audio',
        durationSec: 36,
        enabled: true,
        isDefault: true,
        isLocalUpload: false,
        order: 2,
        createdAt: now,
      },
      {
        id: 'track-jaimala-serenity-03',
        title: 'Jaimala Serenity – Flute & Strings',
        artist: 'JAL EVENTS Original',
        mood: 'Romantic Evening Instrumental',
        url: '/assets/music/jaimala-serenity-flute.mp3',
        sourceType: 'audio',
        durationSec: 35,
        enabled: true,
        isDefault: true,
        isLocalUpload: false,
        order: 3,
        createdAt: now,
      },
    ],
  };
}

function loadMusicDb(): MusicLibraryPayload {
  if (fs.existsSync(MUSIC_DB_FILE)) {
    try {
      const raw = fs.readFileSync(MUSIC_DB_FILE, 'utf8');
      const parsed = JSON.parse(raw) as Partial<MusicLibraryPayload>;
      if (parsed && parsed.settings && Array.isArray(parsed.tracks)) {
        const defaultVol = Number(parsed.settings.defaultVolume);
        return {
          settings: {
            enabled: Boolean(parsed.settings.enabled),
            defaultVolume: Number.isFinite(defaultVol)
              ? Math.max(0, Math.min(100, Math.round(defaultVol)))
              : 20,
            loop: parsed.settings.loop !== false,
            updatedAt: String(parsed.settings.updatedAt || new Date().toISOString()),
          },
          tracks: parsed.tracks
            .filter((t) => t && typeof t.id === 'string' && typeof t.url === 'string')
            .map((t, idx) => ({
              ...t,
              order: typeof t.order === 'number' ? t.order : idx,
            }))
            .sort((a, b) => a.order - b.order),
        };
      }
    } catch (err) {
      console.error('[Music DB Load Error]: Failed to parse music-db.json, re-seeding:', err);
    }
  }
  const seeded = seedMusicLibrary();
  writeJsonAtomic(MUSIC_DB_FILE, seeded);
  return seeded;
}

let musicDb: MusicLibraryPayload = loadMusicDb();

function persistMusicDb(): void {
  musicDb.tracks = musicDb.tracks
    .sort((a, b) => a.order - b.order)
    .map((track, index) => ({ ...track, order: index }));
  writeJsonAtomic(MUSIC_DB_FILE, musicDb);
}

// --- Gmail SMTP Configuration & Safe Email Helpers ---
const PRIMARY_ADMIN_EMAIL = (process.env.ADMIN_BOOKING_EMAIL || BUSINESS_INFO.email).trim();

function getSmtpConfig() {
  const user = (process.env.GMAIL_USER || PRIMARY_ADMIN_EMAIL).trim();
  const pass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
  const adminRecipient = (process.env.ADMIN_BOOKING_EMAIL || PRIMARY_ADMIN_EMAIL).trim();
  const configured = Boolean(user && pass && !pass.includes('MY_GMAIL'));
  return { user, pass, adminRecipient, configured };
}

function createGmailTransporter() {
  const cfg = getSmtpConfig();
  if (!cfg.configured) return null;
  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: cfg.user,
      pass: cfg.pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
}

function escapeHtml(text: string): string {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderCrlf(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function safeSmtpErrorMessage(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err || 'Unknown email error');
  // Redact any accidental credential tokens or verbose auth dumps
  if (/invalid login|username and password not accepted|535/i.test(raw)) {
    return 'Gmail authentication failed. Please verify GMAIL_USER and your 16-character Google App Password.';
  }
  if (/timeout|etimedout|econnrefused|enotfound/i.test(raw)) {
    return 'Could not connect to smtp.gmail.com:465. Please check network/SMTP access and retry.';
  }
  return raw.slice(0, 220);
}

function formatISTDateTime(date: Date): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata',
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

function generateBookingId(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const rand = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `JAL-${y}${m}${day}-${rand}`;
}

function buildAdminEmailContent(booking: BookingRecord) {
  const venueVal = booking.venue || 'Not specified';
  const cityVal = booking.city || 'Not specified';
  const designVal = booking.selected_design_name || 'General / Custom Selection';
  const budgetVal = booking.estimated_budget || 'To be discussed';
  const reqVal = booking.additional_requirements || 'None';

  const text = [
    'नमस्कार JAL EVENTS Admin,',
    '',
    'आपकी वेबसाइट पर एक नई Booking Request प्राप्त हुई है।',
    '',
    'Customer Details:',
    '',
    `Booking ID: ${booking.booking_id}`,
    `Customer Name: ${booking.customer_name}`,
    `Mobile Number: ${booking.mobile_number}`,
    `Email Address: ${booking.email_address}`,
    `Event Type: ${booking.event_type}`,
    `Decoration: ${booking.decoration_category}`,
    `Selected Design: ${designVal}`,
    `Event Date: ${booking.event_date}`,
    `Venue: ${venueVal}`,
    `City: ${cityVal}`,
    `Estimated Budget: ${budgetVal}`,
    `Additional Requirements: ${reqVal}`,
    `Booking Received Date: ${booking.received_display}`,
    `Booking Status: ${booking.booking_status}`,
    '',
    'कृपया ग्राहक से संपर्क करके Booking Confirm करें।',
    '',
    'Regards,',
    'JAL EVENTS Website Booking System',
  ].join('\n');

  const rows: Array<[string, string]> = [
    ['Booking ID', booking.booking_id],
    ['Customer Name', booking.customer_name],
    ['Mobile Number', booking.mobile_number],
    ['Email Address', booking.email_address],
    ['Event Type', booking.event_type],
    ['Decoration', booking.decoration_category],
    ['Selected Design', designVal],
    ['Event Date', booking.event_date],
    ['Venue', venueVal],
    ['City', cityVal],
    ['Estimated Budget', budgetVal],
    ['Additional Requirements', reqVal],
    ['Booking Received Date', booking.received_display],
    ['Booking Status', booking.booking_status],
  ];

  const html = `
  <div style="font-family:Segoe UI,Arial,sans-serif;max-width:620px;margin:0 auto;border:1px solid #DFAC67;border-radius:12px;overflow:hidden;background:#FFFDFB;color:#2A0B18;">
    <div style="background:linear-gradient(90deg,#2B0818,#6B1037);padding:20px 24px;color:#FFFFFF;">
      <div style="font-size:12px;letter-spacing:1.2px;color:#FFE08A;font-weight:700;">JAL EVENTS</div>
      <h1 style="margin:6px 0 0;font-size:20px;color:#FFFFFF;">NEW BOOKING RECEIVED</h1>
    </div>
    <div style="padding:22px 24px;">
      <p style="margin:0 0 12px;font-size:14px;"><strong>नमस्कार JAL EVENTS Admin,</strong></p>
      <p style="margin:0 0 16px;font-size:14px;color:#4C2434;">आपकी वेबसाइट पर एक नई Booking Request प्राप्त हुई है।</p>
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        ${rows
          .map(
            ([label, value]) => `
          <tr>
            <td style="padding:8px 10px;border-bottom:1px solid #F0D5B8;font-weight:700;color:#871647;width:38%;vertical-align:top;">${escapeHtml(label)}</td>
            <td style="padding:8px 10px;border-bottom:1px solid #F0D5B8;color:#2A0B18;font-weight:600;vertical-align:top;">${escapeHtml(value)}</td>
          </tr>`
          )
          .join('')}
      </table>
      <p style="margin:18px 0 6px;font-size:14px;">कृपया ग्राहक से संपर्क करके Booking Confirm करें।</p>
      <p style="margin:14px 0 0;font-size:13px;color:#6B4252;">Regards,<br><strong style="color:#2A0B18;">JAL EVENTS Website Booking System</strong></p>
    </div>
  </div>`;

  return {
    subject: 'NEW BOOKING RECEIVED – JAL EVENTS',
    text,
    html,
  };
}

function buildCustomerEmailContent(booking: BookingRecord) {
  const designVal = booking.selected_design_name || 'Custom Selection';
  const text = [
    'Dear Customer,',
    '',
    'Thank you for choosing JAL EVENTS.',
    '',
    'Your booking enquiry has been successfully received.',
    '',
    'Our team will contact you soon.',
    '',
    'Booking Summary:',
    `Booking ID: ${booking.booking_id}`,
    `Event Date: ${booking.event_date}`,
    `Event Type: ${booking.event_type}`,
    `Decoration: ${booking.decoration_category}`,
    `Selected Design: ${designVal}`,
    `Estimated Budget: ${booking.estimated_budget || 'To be discussed'}`,
    '',
    `For quick assistance, contact us on WhatsApp / Call: ${BUSINESS_INFO.phoneDisplay} or Email: ${PRIMARY_ADMIN_EMAIL}`,
    '',
    'Thank you for choosing JAL EVENTS.',
  ].join('\n');

  const html = `
  <div style="font-family:Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #DFAC67;border-radius:12px;overflow:hidden;background:#FFFDFB;color:#2A0B18;">
    <div style="background:linear-gradient(90deg,#6B1037,#A81D59);padding:20px 24px;color:#FFFFFF;">
      <div style="font-size:12px;letter-spacing:1.2px;color:#FFE08A;font-weight:700;">JAL EVENTS</div>
      <h1 style="margin:6px 0 0;font-size:20px;color:#FFFFFF;">Booking Request Received</h1>
    </div>
    <div style="padding:22px 24px;font-size:14px;line-height:1.6;">
      <p style="margin:0 0 12px;">Dear <strong>${escapeHtml(booking.customer_name)}</strong>,</p>
      <p style="margin:0 0 10px;">Thank you for choosing <strong>JAL EVENTS</strong>.</p>
      <p style="margin:0 0 10px;">Your booking enquiry has been successfully received.</p>
      <p style="margin:0 0 16px;">Our team will contact you soon.</p>
      <div style="background:#FFF5ED;border:1px solid #E6B97D;border-radius:8px;padding:12px 16px;font-size:13px;">
        <div><strong>Booking ID:</strong> ${escapeHtml(booking.booking_id)}</div>
        <div><strong>Event Date:</strong> ${escapeHtml(booking.event_date)}</div>
        <div><strong>Event Type:</strong> ${escapeHtml(booking.event_type)}</div>
        <div><strong>Decoration:</strong> ${escapeHtml(booking.decoration_category)}</div>
        <div><strong>Selected Design:</strong> ${escapeHtml(designVal)}</div>
        <div><strong>Estimated Budget:</strong> ${escapeHtml(booking.estimated_budget || 'To be discussed')}</div>
      </div>
      <p style="margin:16px 0 0;font-size:12px;color:#6B4252;">Call / WhatsApp: ${escapeHtml(BUSINESS_INFO.phoneDisplay)} &middot; Email: ${escapeHtml(PRIMARY_ADMIN_EMAIL)}</p>
      <p style="margin:12px 0 0;"><strong>Thank you for choosing JAL EVENTS.</strong></p>
    </div>
  </div>`;

  return {
    subject: 'Your Booking Request Received – JAL EVENTS',
    text,
    html,
  };
}

async function dispatchBookingEmails(booking: StoredBookingInternal): Promise<void> {
  const cfg = getSmtpConfig();
  if (!cfg.configured) {
    booking.admin_email_status = 'not_configured';
    booking.admin_email_error =
      'Gmail SMTP is not configured yet. Set GMAIL_USER and GMAIL_APP_PASSWORD in Settings > Secrets.';
    booking.customer_email_status = 'not_configured';
    booking.customer_email_error = booking.admin_email_error;

    appendEmailLog({
      booking_id: booking.booking_id,
      recipient: cfg.adminRecipient,
      kind: 'admin',
      status: 'not_configured',
      error: booking.admin_email_error,
    });
    if (booking.email_address) {
      appendEmailLog({
        booking_id: booking.booking_id,
        recipient: booking.email_address,
        kind: 'customer',
        status: 'not_configured',
        error: booking.customer_email_error,
      });
    }
    return;
  }

  const transporter = createGmailTransporter();
  if (!transporter) return;

  // 1. Send Admin Notification Email
  try {
    const adminContent = buildAdminEmailContent(booking);
    const info = await transporter.sendMail({
      from: `"JAL EVENTS Booking System" <${cfg.user}>`,
      to: cfg.adminRecipient,
      replyTo: booking.email_address ? stripHeaderCrlf(booking.email_address) : undefined,
      subject: adminContent.subject,
      text: adminContent.text,
      html: adminContent.html,
    });
    booking.admin_email_status = 'sent';
    booking.admin_email_error = '';
    appendEmailLog({
      booking_id: booking.booking_id,
      recipient: cfg.adminRecipient,
      kind: 'admin',
      status: 'sent',
      message_id: info.messageId,
    });
  } catch (err) {
    const msg = safeSmtpErrorMessage(err);
    booking.admin_email_status = 'failed';
    booking.admin_email_error = msg;
    console.error(`[Booking Admin Email Error] ${booking.booking_id}:`, msg);
    appendEmailLog({
      booking_id: booking.booking_id,
      recipient: cfg.adminRecipient,
      kind: 'admin',
      status: 'failed',
      error: msg,
    });
  }

  // 2. Send Customer Confirmation Email
  if (booking.email_address) {
    try {
      const custContent = buildCustomerEmailContent(booking);
      const info = await transporter.sendMail({
        from: `"JAL EVENTS" <${cfg.user}>`,
        to: stripHeaderCrlf(booking.email_address),
        replyTo: cfg.adminRecipient,
        subject: custContent.subject,
        text: custContent.text,
        html: custContent.html,
      });
      booking.customer_email_status = 'sent';
      booking.customer_email_error = '';
      appendEmailLog({
        booking_id: booking.booking_id,
        recipient: booking.email_address,
        kind: 'customer',
        status: 'sent',
        message_id: info.messageId,
      });
    } catch (err) {
      const msg = safeSmtpErrorMessage(err);
      booking.customer_email_status = 'failed';
      booking.customer_email_error = msg;
      console.error(`[Booking Customer Email Error] ${booking.booking_id}:`, msg);
      appendEmailLog({
        booking_id: booking.booking_id,
        recipient: booking.email_address,
        kind: 'customer',
        status: 'failed',
        error: msg,
      });
    }
  } else {
    booking.customer_email_status = 'skipped';
    booking.customer_email_error = '';
  }
}

// --- Simple In-Memory Rate Limiter for Booking Form (5 requests / 10 min per IP) ---
const bookingRateWindow = new Map<string, number[]>();
const BOOKING_RATE_LIMIT = 5;
const BOOKING_RATE_WINDOW_MS = 10 * 60 * 1000;

function checkBookingRateLimit(ipKey: string): boolean {
  const now = Date.now();
  const hits = (bookingRateWindow.get(ipKey) || []).filter((ts) => now - ts < BOOKING_RATE_WINDOW_MS);
  if (hits.length >= BOOKING_RATE_LIMIT) {
    bookingRateWindow.set(ipKey, hits);
    return false;
  }
  hits.push(now);
  bookingRateWindow.set(ipKey, hits);
  if (bookingRateWindow.size > 1000) {
    for (const [k, v] of bookingRateWindow.entries()) {
      const recent = v.filter((ts) => now - ts < BOOKING_RATE_WINDOW_MS);
      if (recent.length === 0) bookingRateWindow.delete(k);
    }
  }
  return true;
}

const VALID_BOOKING_STATUSES = new Set<BookingStatus>([
  'Pending',
  'Confirmed',
  'Cancelled',
  'Completed',
]);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

// --- Safe Upload Path Helpers ---
function safeDeleteLocalMedia(mediaUrl: string | undefined | null): void {
  if (!mediaUrl || typeof mediaUrl !== 'string') return;
  let baseDir: string | null = null;
  let filename = '';

  if (mediaUrl.startsWith('/api/media/videos/')) {
    baseDir = UPLOAD_VIDEOS_DIR;
    filename = mediaUrl.slice('/api/media/videos/'.length);
  } else if (mediaUrl.startsWith('/api/media/images/')) {
    baseDir = UPLOAD_IMAGES_DIR;
    filename = mediaUrl.slice('/api/media/images/'.length);
  } else if (mediaUrl.startsWith('/api/media/music/')) {
    baseDir = UPLOAD_MUSIC_DIR;
    filename = mediaUrl.slice('/api/media/music/'.length);
  }

  if (!baseDir || !filename || !/^[a-zA-Z0-9._-]+$/.test(filename)) return;
  const resolved = path.resolve(baseDir, filename);
  if (!resolved.startsWith(baseDir + path.sep)) return;
  try {
    if (fs.existsSync(resolved)) {
      fs.unlinkSync(resolved);
    }
  } catch (err) {
    console.error('[Media Cleanup Error]:', err);
  }
}

const IMAGE_MIME_EXT: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

const VIDEO_MIME_EXT: Record<string, string> = {
  'video/mp4': '.mp4',
  'video/webm': '.webm',
  'video/quicktime': '.mov',
  'video/x-m4v': '.m4v',
};

const ALLOWED_VIDEO_EXTS = new Set(['.mp4', '.webm', '.mov', '.m4v']);

function resolveVideoExt(file: Express.Multer.File): string | null {
  const fromMime = VIDEO_MIME_EXT[file.mimetype];
  if (fromMime) return fromMime;
  if (!file.mimetype || file.mimetype === 'application/octet-stream') {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (ALLOWED_VIDEO_EXTS.has(ext)) return ext;
  }
  return null;
}

function safeFilenamePrefix(rawId: string): string {
  const cleaned = rawId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48);
  return cleaned || 'design';
}

const imageUpload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, UPLOAD_IMAGES_DIR),
    filename: (req, file, cb) => {
      const ext = IMAGE_MIME_EXT[file.mimetype] || '.jpg';
      const prefix = safeFilenamePrefix(String(req.params.id || 'new'));
      cb(null, `${prefix}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`);
    },
  }),
  limits: { fileSize: 12 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!IMAGE_MIME_EXT[file.mimetype]) {
      cb(new Error('Only JPG, PNG, and WebP images are supported.'));
      return;
    }
    cb(null, true);
  },
});

const videoUpload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, UPLOAD_VIDEOS_DIR),
    filename: (req, file, cb) => {
      const ext = resolveVideoExt(file) || '.mp4';
      const prefix = safeFilenamePrefix(String(req.params.id || 'new'));
      cb(null, `${prefix}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`);
    },
  }),
  limits: { fileSize: 100 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!resolveVideoExt(file)) {
      cb(new Error('Only MP4, WebM, MOV, and M4V videos are supported.'));
      return;
    }
    cb(null, true);
  },
});

const combinedUpload = multer({
  storage: multer.diskStorage({
    destination: (_req, file, cb) => {
      if (file.fieldname === 'video') cb(null, UPLOAD_VIDEOS_DIR);
      else cb(null, UPLOAD_IMAGES_DIR);
    },
    filename: (_req, file, cb) => {
      const ext =
        file.fieldname === 'video'
          ? resolveVideoExt(file) || '.mp4'
          : IMAGE_MIME_EXT[file.mimetype] || '.jpg';
      cb(null, `design-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`);
    },
  }),
  limits: { fileSize: 100 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.fieldname === 'image' && !IMAGE_MIME_EXT[file.mimetype]) {
      cb(new Error('Only JPG, PNG, and WebP images are supported.'));
      return;
    }
    if (file.fieldname === 'video' && !resolveVideoExt(file)) {
      cb(new Error('Only MP4, WebM, MOV, and M4V videos are supported.'));
      return;
    }
    cb(null, true);
  },
});

const ALLOWED_AUDIO_MIMES = new Set([
  'audio/mpeg',
  'audio/mp3',
  'audio/x-mpeg',
  'audio/x-mp3',
]);

function resolveAudioExt(file: Express.Multer.File): string | null {
  const ext = path.extname(file.originalname || '').toLowerCase();
  if (ALLOWED_AUDIO_MIMES.has(file.mimetype)) {
    return '.mp3';
  }
  if ((!file.mimetype || file.mimetype === 'application/octet-stream') && ext === '.mp3') {
    return '.mp3';
  }
  return null;
}

const musicUpload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, UPLOAD_MUSIC_DIR),
    filename: (_req, _file, cb) => {
      cb(null, `track-${Date.now()}-${crypto.randomBytes(5).toString('hex')}.mp3`);
    },
  }),
  limits: { fileSize: 25 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!resolveAudioExt(file)) {
      cb(new Error('Only MP3 audio files are supported.'));
      return;
    }
    cb(null, true);
  },
});

function sanitizeAudioUrl(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/assets/music/') && /^[a-zA-Z0-9._-]+\.mp3$/i.test(trimmed.slice('/assets/music/'.length))) {
    return trimmed;
  }
  if (trimmed.startsWith('/api/media/music/') && /^[a-zA-Z0-9._-]+\.mp3$/i.test(trimmed.slice('/api/media/music/'.length))) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return '';
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
      host.endsWith('.local')
    ) {
      return '';
    }
    if (!parsed.pathname.toLowerCase().endsWith('.mp3')) {
      return '';
    }
    return parsed.toString();
  } catch {
    return '';
  }
}

// --- Admin Authentication (env override + first-run scrypt claim + opaque Bearer token in memory) ---
interface StoredAdminAuth {
  salt: string;
  hash: string;
  claimedAt: string;
}

const adminSessions = new Map<string, number>();
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

function getEnvAdminPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

function readStoredAdminAuth(): StoredAdminAuth | null {
  if (!fs.existsSync(ADMIN_AUTH_FILE)) return null;
  try {
    const raw = fs.readFileSync(ADMIN_AUTH_FILE, 'utf8');
    const parsed = JSON.parse(raw) as StoredAdminAuth;
    if (parsed?.salt && parsed?.hash) return parsed;
  } catch {
    return null;
  }
  return null;
}

function hashPassword(password: string, saltHex: string): Buffer {
  return crypto.scryptSync(password, Buffer.from(saltHex, 'hex'), 64);
}

function verifyPasswordTimingSafe(input: string, stored: StoredAdminAuth): boolean {
  try {
    const derived = hashPassword(input, stored.salt);
    const expected = Buffer.from(stored.hash, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function verifyEnvPasscode(input: string, configured: string): boolean {
  const a = crypto.createHash('sha256').update(input).digest();
  const b = crypto.createHash('sha256').update(configured).digest();
  return crypto.timingSafeEqual(a, b);
}

function issueAdminToken(): string {
  const now = Date.now();
  for (const [tok, exp] of adminSessions.entries()) {
    if (exp < now) adminSessions.delete(tok);
  }
  const token = crypto.randomBytes(32).toString('hex');
  adminSessions.set(token, now + SESSION_TTL_MS);
  return token;
}

function extractBearerToken(req: Request): string {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) return '';
  return authHeader.slice(7).trim();
}

function isTokenValid(token: string): boolean {
  if (!token) return false;
  const expiry = adminSessions.get(token);
  if (!expiry) return false;
  if (Date.now() > expiry) {
    adminSessions.delete(token);
    return false;
  }
  return true;
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req);
  if (!isTokenValid(token)) {
    res.status(401).json({ error: 'Admin login required.' });
    return;
  }
  next();
}

// --- Shared Validation Helpers ---
const VALID_CATEGORIES = new Set<string>(['stage', 'mandap', 'gate', 'car']);
const VALID_FILTER_CATEGORIES = new Set<string>(['all', 'stage', 'mandap', 'gate', 'car']);
const VALID_ACTIONS = new Set([
  'none',
  'filter_gallery',
  'open_reviews',
  'scroll_booking',
  'fill_booking',
  'highlight_design',
]);

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function sanitizeImageUrl(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (
    trimmed.startsWith('/api/media/images/') ||
    trimmed.startsWith('/assets/') ||
    trimmed.startsWith('/src/assets/')
  ) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

function stripSpokenMarkdown(text: string): string {
  return text
    .replace(/[*_`#~]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('MISSING_GEMINI_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function buildLiveCatalogSummary() {
  const activeDesigns = designsDb.filter((d) => d.status === 'active');
  const counts = { stage: 0, mandap: 0, gate: 0, car: 0, withVideo: 0 };
  for (const item of activeDesigns) {
    counts[item.category] += 1;
    if (item.video_url) counts.withVideo += 1;
  }
  const itemsIndex = activeDesigns.map((item) => ({
    id: item.design_id,
    cat: item.category,
    en: item.title.en,
    hi: item.title.hi,
    dim: item.dimensions,
    price: item.price_label,
    time: item.setupTime,
    hasVideo: Boolean(item.video_url),
  }));
  const pillars = CATEGORY_PILLARS.map((p) => ({
    category: p.category,
    en: p.title.en,
    hi: p.title.hi,
    specs: p.specs.hi,
  }));
  return { total: activeDesigns.length, counts, pillars, itemsIndex };
}

function buildSystemInstruction(language: 'hi' | 'en', activeContext?: string) {
  const catalog = buildLiveCatalogSummary();
  const langRule =
    language === 'hi'
      ? 'हमेशा विनम्र, मीठी, प्राकृतिक और प्रोफेशनल भारतीय महिला की शैली में शुद्ध व सरल हिंदी (Devanagari script) में जवाब दें। तकनीकी शब्द जैसे Stage, Mandap, Welcome Gate, Car Decor, Video, WhatsApp, Gmail सामान्य रूप से उपयोग कर सकते हैं।'
      : 'Always reply in warm, sweet, polite, and professional Indian English with a friendly welcoming tone.';

  return `आप "JAL EVENTS AI" हैं — JAL EVENTS वेडिंग डेकोरेशन वेबसाइट की प्रोफेशनल, मधुर और सहायक भारतीय महिला Voice Assistant।

भाषा एवं व्यक्तित्व:
- ${langRule}
- आपका उत्तर Voice Playback (बोलकर सुनाने) के लिए होगा, इसलिए markdown symbols जैसे *, #, **, -, bullets या emojis का उपयोग न करें।
- जवाब छोटा, स्पष्ट और स्वाभाविक (सामान्यतः 2 से 4 वाक्य) रखें।
- कभी भी खुद से गलत कीमत, डिस्काउंट, वीडियो उपलब्धता या तारीख उपलब्धता न बनाएं। केवल नीचे दिए गए वास्तविक लाइव वेबसाइट डेटाबेस से ही जानकारी दें।
- सटीक तारीख की उपलब्धता टीम WhatsApp (8809935773) या Gmail (helloraushan20@gmail.com) से कन्फर्म करेगी।
- ग्राहक की अनुमति के बिना बुकिंग सबमिट न करें।

वास्तविक JAL EVENTS लाइव डेटाबेस:
- ब्रांड नाम: ${BUSINESS_INFO.brandName}
- मोबाइल / कॉल: ${BUSINESS_INFO.phoneDisplay}
- WhatsApp: ${BUSINESS_INFO.whatsappNumber}
- Gmail: ${BUSINESS_INFO.email}
- कुल सक्रिय डिज़ाइन: ${catalog.total} (Stage: ${catalog.counts.stage}, Mandap: ${catalog.counts.mandap}, Welcome Gate: ${catalog.counts.gate}, Car Decor: ${catalog.counts.car}, वीडियो अटैच्ड डिज़ाइन: ${catalog.counts.withVideo})
- शुरुआती मानक कीमतें: Stage ₹15,000, Mandap ₹10,000, Welcome Gate ₹10,000, Car Decor ₹5,000 (किसी डिज़ाइन की कीमत एडमिन द्वारा बदली हो तो नीचे दी गई सूची की कीमत को प्राथमिकता दें।)
- कॉम्बो पैकेज छूट: 2 आइटम पर ₹2,500, 3 आइटम पर ₹4,500, और 4 आइटम फुल पैकेज पर ₹6,000 छूट।
- ग्राहक रिव्यू: ${BUSINESS_INFO.baseReviews}+ लिखित रिव्यू, औसत रेटिंग ${BUSINESS_INFO.averageRating}/5।

चार मुख्य सेवाएं:
${JSON.stringify(catalog.pillars)}

उपलब्ध सक्रिय डिज़ाइन सूची:
${JSON.stringify(catalog.itemsIndex)}

वर्तमान यूज़र संदर्भ: ${activeContext || 'Homepage'}

एक्शन निर्देश (JSON Output):
- यदि ग्राहक किसी श्रेणी के डिज़ाइन देखना चाहे तो action: "filter_gallery" और targetCategory सेट करें।
- यदि ग्राहक कोई खास डिज़ाइन पूछे तो उसका सटीक id targetDesignId में दें और action: "highlight_design" सेट करें।
- यदि ग्राहक रिव्यू सुनना/देखना चाहे तो action: "open_reviews" सेट करें।
- यदि ग्राहक बुकिंग करना चाहे या नाम/नंबर/तारीख/शहर/सजावट/थीम बताए तो action: "fill_booking" सेट करें और केवल बताई गई जानकारी bookingPrefill में दें।`;
}

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    reply: { type: 'string' },
    action: {
      type: 'string',
      enum: [
        'none',
        'filter_gallery',
        'open_reviews',
        'scroll_booking',
        'fill_booking',
        'highlight_design',
      ],
    },
    targetCategory: {
      type: 'string',
      enum: ['all', 'stage', 'mandap', 'gate', 'car'],
    },
    targetDesignId: { type: 'string' },
    bookingPrefill: {
      type: 'object',
      properties: {
        name: { type: 'string' },
        phone: { type: 'string' },
        eventDate: { type: 'string' },
        city: { type: 'string' },
        decorType: { type: 'string' },
        notes: { type: 'string' },
      },
    },
  },
  required: ['reply', 'action'],
};

interface ChatHistoryTurn {
  role: 'user' | 'assistant';
  text: string;
}

interface ParsedAssistantPayload {
  reply: string;
  action: string;
  targetCategory?: string;
  targetDesignId?: string;
  bookingPrefill?: {
    name?: string;
    phone?: string;
    eventDate?: string;
    city?: string;
    decorType?: string;
    notes?: string;
  };
}

async function callGeminiWithRetry(
  ai: GoogleGenAI,
  payload: Parameters<typeof ai.interactions.create>[0],
  attempts = 2
): Promise<{ output_text?: string }> {
  let lastError: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      const result = await ai.interactions.create({ ...payload, stream: false });
      return result as { output_text?: string };
    } catch (err: unknown) {
      lastError = err;
      const msg = err instanceof Error ? err.message : '';
      if (
        msg.includes('API_KEY_INVALID') ||
        msg.includes('PERMISSION_DENIED') ||
        msg.includes('400') ||
        msg.includes('403') ||
        msg.includes('404')
      ) {
        throw err;
      }
      if (i < attempts - 1) {
        await new Promise((resolve) => setTimeout(resolve, 600 * (i + 1)));
      }
    }
  }
  throw lastError;
}

function handleMulterError(err: unknown, res: Response, next: NextFunction): void {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      res.status(413).json({ error: 'File is too large. Max 100 MB for video, 12 MB for image.' });
      return;
    }
    res.status(400).json({ error: err.message });
    return;
  }
  if (err instanceof Error) {
    res.status(400).json({ error: err.message });
    return;
  }
  next(err);
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '128kb' }));

  // --- Serve Uploaded Media with Path Confinement & HTTP Range Video Streaming ---
  const MIME_BY_EXT: Record<string, string> = {
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.mov': 'video/quicktime',
    '.m4v': 'video/x-m4v',
    '.mp3': 'audio/mpeg',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
  };

  app.get('/api/media/:kind/:filename', (req: Request, res: Response) => {
    const kind = String(req.params.kind || '');
    const filename = String(req.params.filename || '');

    const baseDir =
      kind === 'videos'
        ? UPLOAD_VIDEOS_DIR
        : kind === 'images'
          ? UPLOAD_IMAGES_DIR
          : kind === 'music'
            ? UPLOAD_MUSIC_DIR
            : null;
    if (!baseDir || !/^[a-zA-Z0-9._-]+$/.test(filename)) {
      res.status(404).end();
      return;
    }

    const filePath = path.resolve(baseDir, filename);
    if (!filePath.startsWith(baseDir + path.sep) || !fs.existsSync(filePath)) {
      res.status(404).end();
      return;
    }

    const ext = path.extname(filename).toLowerCase();
    const contentType = MIME_BY_EXT[ext] || 'application/octet-stream';
    const stat = fs.statSync(filePath);
    const total = stat.size;
    const supportsRange = kind === 'videos' || kind === 'music';

    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=86400');

    const range = req.headers.range;
    if (range && supportsRange) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (!match) {
        res.status(416).setHeader('Content-Range', `bytes */${total}`).end();
        return;
      }
      const start = match[1] ? Number.parseInt(match[1], 10) : 0;
      const end = match[2] ? Math.min(Number.parseInt(match[2], 10), total - 1) : total - 1;
      if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= total) {
        res.status(416).setHeader('Content-Range', `bytes */${total}`).end();
        return;
      }
      res.status(206);
      res.setHeader('Content-Range', `bytes ${start}-${end}/${total}`);
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Content-Length', end - start + 1);
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }

    if (supportsRange) {
      res.setHeader('Accept-Ranges', 'bytes');
    }
    res.setHeader('Content-Length', total);
    fs.createReadStream(filePath).pipe(res);
  });

  // --- Public Designs API ---
  app.get('/api/designs', (req: Request, res: Response) => {
    const isAdmin = isTokenValid(extractBearerToken(req));
    const categoryFilter = String(req.query.category || 'all').toLowerCase();
    const list = designsDb.filter((item) => {
      if (!isAdmin && item.status !== 'active') return false;
      if (categoryFilter !== 'all' && VALID_CATEGORIES.has(categoryFilter)) {
        return item.category === categoryFilter;
      }
      return true;
    });
    res.json({ designs: list, total: list.length });
  });

  app.get('/api/designs/:id', (req: Request, res: Response) => {
    const isAdmin = isTokenValid(extractBearerToken(req));
    const id = String(req.params.id || '');
    const found = designsDb.find((d) => d.design_id === id);
    if (!found || (!isAdmin && found.status !== 'active')) {
      res.status(404).json({ error: 'Design not found.' });
      return;
    }
    res.json({ design: found });
  });

  // --- Admin Auth Routes ---
  app.get('/api/admin/status', (req: Request, res: Response) => {
    const envSet = Boolean(getEnvAdminPasscode());
    const stored = readStoredAdminAuth();
    const mode = envSet ? 'env' : stored ? 'claimed' : 'unclaimed';
    const authenticated = isTokenValid(extractBearerToken(req));
    res.json({ mode, authenticated });
  });

  app.post('/api/admin/setup', (req: Request, res: Response) => {
    if (getEnvAdminPasscode()) {
      res.status(409).json({
        error: 'Admin passcode is managed by environment configuration (ADMIN_PASSCODE).',
      });
      return;
    }
    if (readStoredAdminAuth()) {
      res.status(409).json({
        error: 'Admin password has already been claimed. Please sign in.',
      });
      return;
    }

    const password = sanitizeText((req.body as Record<string, unknown>)?.password, 128);
    if (password.length < 8) {
      res.status(400).json({ error: 'Password must be at least 8 characters long.' });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const hash = hashPassword(password, salt).toString('hex');
    const record: StoredAdminAuth = {
      salt,
      hash,
      claimedAt: new Date().toISOString(),
    };
    writeJsonAtomic(ADMIN_AUTH_FILE, record);

    const token = issueAdminToken();
    res.status(201).json({ ok: true, token, mode: 'claimed' });
  });

  app.post('/api/admin/login', (req: Request, res: Response) => {
    const password = sanitizeText((req.body as Record<string, unknown>)?.password, 128);
    if (!password) {
      res.status(400).json({ error: 'Please enter the admin password.' });
      return;
    }

    const envPass = getEnvAdminPasscode();
    let valid = false;
    if (envPass) {
      valid = verifyEnvPasscode(password, envPass);
    } else {
      const stored = readStoredAdminAuth();
      if (!stored) {
        res.status(409).json({
          error: 'No admin password set yet. Please complete first-time setup.',
          needsSetup: true,
        });
        return;
      }
      valid = verifyPasswordTimingSafe(password, stored);
    }

    if (!valid) {
      res.status(401).json({ error: 'Incorrect admin password.' });
      return;
    }

    const token = issueAdminToken();
    res.json({ ok: true, token });
  });

  app.post('/api/admin/logout', (req: Request, res: Response) => {
    const token = extractBearerToken(req);
    if (token) adminSessions.delete(token);
    res.json({ ok: true });
  });

  // --- Admin Design & Video Management Routes (All Bearer-protected) ---
  app.post(
    '/api/admin/designs',
    requireAdmin,
    (req: Request, res: Response, next: NextFunction) => {
      combinedUpload.fields([
        { name: 'image', maxCount: 1 },
        { name: 'video', maxCount: 1 },
      ])(req, res, (err) => {
        if (err) {
          handleMulterError(err, res, next);
          return;
        }
        next();
      });
    },
    (req: Request, res: Response) => {
      const body = (req.body || {}) as Record<string, unknown>;
      const files = (req.files || {}) as {
        image?: Express.Multer.File[];
        video?: Express.Multer.File[];
      };

      const rawCategory = String(body.category || 'stage').toLowerCase();
      if (!VALID_CATEGORIES.has(rawCategory)) {
        res.status(400).json({ error: 'Invalid category. Choose stage, mandap, gate, or car.' });
        return;
      }
      const category = rawCategory as MediaCategory;
      const nameEn = sanitizeText(body.design_name || body.titleEn, 120);
      const nameHi = sanitizeText(body.titleHi || nameEn, 120);

      if (nameEn.length < 2) {
        res.status(400).json({ error: 'Design name is required.' });
        return;
      }

      const uploadedImage = files.image?.[0];
      const uploadedVideo = files.video?.[0];
      const externalImageUrl = sanitizeImageUrl(body.image_url);
      const imageUrl = uploadedImage
        ? `/api/media/images/${uploadedImage.filename}`
        : externalImageUrl;

      if (!imageUrl) {
        if (uploadedVideo) safeDeleteLocalMedia(`/api/media/videos/${uploadedVideo.filename}`);
        res.status(400).json({ error: 'Please upload an image or provide a valid image URL.' });
        return;
      }

      let videoUrl = '';
      if (uploadedVideo) {
        videoUrl = `/api/media/videos/${uploadedVideo.filename}`;
      } else if (body.video_url && String(body.video_url).trim()) {
        const parsed = parseVideoUrl(String(body.video_url));
        if (!parsed) {
          if (uploadedImage) safeDeleteLocalMedia(imageUrl);
          res.status(400).json({
            error:
              'Invalid video URL. Use a YouTube, Vimeo, or direct https:// MP4/WebM video link.',
          });
          return;
        }
        videoUrl = parsed.src;
      }

      const defaultPrice = BUSINESS_INFO.pricing[category];
      const price = body.price !== undefined && body.price !== '' ? parseNumericPrice(String(body.price)) : defaultPrice;
      const dimensions = sanitizeText(body.dimensions, 60) || (category === 'car' ? 'Full Car Exterior' : '18 ft × 10 ft');
      const setupTime = sanitizeText(body.setupTime, 30) || '4 hrs';
      const descEn = sanitizeText(body.description || body.descriptionEn, 600) || nameEn;
      const descHi = sanitizeText(body.descriptionHi || descEn, 600);
      const status: DesignStatus = body.status === 'draft' ? 'draft' : 'active';

      const slug = nameEn
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 30);
      const uniqueId = `${category}-${slug || 'design'}-${crypto.randomBytes(3).toString('hex')}`;

      const newRecord: DesignRecord = {
        design_id: uniqueId,
        design_name: nameEn,
        category,
        image_url: imageUrl,
        video_url: videoUrl,
        thumbnail_url: imageUrl,
        dimensions,
        price,
        price_label: formatRupeePrice(price),
        description: descEn,
        status,
        title: { en: nameEn, hi: nameHi },
        subtitle: {
          en: sanitizeText(body.subtitleEn, 120) || 'Custom Handcrafted Setup',
          hi: sanitizeText(body.subtitleHi, 120) || 'कस्टम हैंडक्राफ्टेड सजावट',
        },
        styleLabel: {
          en: sanitizeText(body.styleLabelEn, 80) || `${category.toUpperCase()} Decor`,
          hi: sanitizeText(body.styleLabelHi, 80) || 'लग्ज़री सजावट',
        },
        setupTime,
        aspect: '4:3',
        highlights: {
          en: [descEn],
          hi: [descHi],
        },
        description_i18n: { en: descEn, hi: descHi },
        updated_at: new Date().toISOString(),
      };

      designsDb.unshift(newRecord);
      persistDesignsDb();
      res.status(201).json({ design: newRecord });
    }
  );

  app.put('/api/admin/designs/:id', requireAdmin, (req: Request, res: Response) => {
    const id = String(req.params.id || '');
    const idx = designsDb.findIndex((d) => d.design_id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Design not found.' });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const existing = designsDb[idx];
    const updated: DesignRecord = {
      ...existing,
      title: { ...existing.title },
      subtitle: { ...existing.subtitle },
      styleLabel: { ...existing.styleLabel },
      description_i18n: { ...existing.description_i18n },
    };

    if (body.category !== undefined) {
      const cat = String(body.category).toLowerCase();
      if (!VALID_CATEGORIES.has(cat)) {
        res.status(400).json({ error: 'Invalid category.' });
        return;
      }
      updated.category = cat as MediaCategory;
    }

    if (body.design_name !== undefined || body.titleEn !== undefined) {
      const nextName = sanitizeText(body.design_name ?? body.titleEn, 120);
      if (nextName.length < 2) {
        res.status(400).json({ error: 'Design name cannot be empty.' });
        return;
      }
      updated.design_name = nextName;
      updated.title.en = nextName;
    }

    if (body.titleHi !== undefined) {
      const nextHi = sanitizeText(body.titleHi, 120);
      if (nextHi) updated.title.hi = nextHi;
    }

    if (body.dimensions !== undefined) {
      updated.dimensions = sanitizeText(body.dimensions, 60) || existing.dimensions;
    }

    if (body.setupTime !== undefined) {
      updated.setupTime = sanitizeText(body.setupTime, 30) || existing.setupTime;
    }

    if (body.price !== undefined) {
      const nextPrice = parseNumericPrice(String(body.price));
      updated.price = nextPrice;
      updated.price_label = formatRupeePrice(nextPrice);
    }

    if (body.description !== undefined || body.descriptionEn !== undefined) {
      const desc = sanitizeText(body.description ?? body.descriptionEn, 800);
      updated.description = desc;
      updated.description_i18n.en = desc;
    }

    if (body.descriptionHi !== undefined) {
      updated.description_i18n.hi = sanitizeText(body.descriptionHi, 800);
    }

    if (body.status === 'active' || body.status === 'draft') {
      updated.status = body.status;
    }

    if (body.video_url !== undefined) {
      const rawVideo = String(body.video_url).trim();
      if (!rawVideo) {
        if (existing.video_url.startsWith('/api/media/videos/')) {
          safeDeleteLocalMedia(existing.video_url);
        }
        updated.video_url = '';
      } else {
        const parsed = parseVideoUrl(rawVideo);
        if (!parsed) {
          res.status(400).json({
            error:
              'Invalid video URL. Please enter a valid YouTube, Vimeo, or direct https:// MP4/WebM URL.',
          });
          return;
        }
        if (
          existing.video_url.startsWith('/api/media/videos/') &&
          existing.video_url !== parsed.src
        ) {
          safeDeleteLocalMedia(existing.video_url);
        }
        updated.video_url = parsed.src;
      }
    }

    updated.updated_at = new Date().toISOString();
    designsDb[idx] = updated;
    persistDesignsDb();
    res.json({ design: updated });
  });

  app.post(
    '/api/admin/designs/:id/image',
    requireAdmin,
    (req: Request, res: Response, next: NextFunction) => {
      imageUpload.single('image')(req, res, (err) => {
        if (err) {
          handleMulterError(err, res, next);
          return;
        }
        next();
      });
    },
    (req: Request, res: Response) => {
      const id = String(req.params.id || '');
      const idx = designsDb.findIndex((d) => d.design_id === id);
      if (idx === -1) {
        if (req.file) safeDeleteLocalMedia(`/api/media/images/${req.file.filename}`);
        res.status(404).json({ error: 'Design not found.' });
        return;
      }
      if (!req.file) {
        res.status(400).json({ error: 'No image file received.' });
        return;
      }

      const existing = designsDb[idx];
      const nextUrl = `/api/media/images/${req.file.filename}`;
      if (existing.image_url.startsWith('/api/media/images/')) {
        safeDeleteLocalMedia(existing.image_url);
      }

      const updated: DesignRecord = {
        ...existing,
        image_url: nextUrl,
        thumbnail_url: nextUrl,
        updated_at: new Date().toISOString(),
      };
      designsDb[idx] = updated;
      persistDesignsDb();
      res.json({ design: updated });
    }
  );

  app.post(
    '/api/admin/designs/:id/video',
    requireAdmin,
    (req: Request, res: Response, next: NextFunction) => {
      videoUpload.single('video')(req, res, (err) => {
        if (err) {
          handleMulterError(err, res, next);
          return;
        }
        next();
      });
    },
    (req: Request, res: Response) => {
      const id = String(req.params.id || '');
      const idx = designsDb.findIndex((d) => d.design_id === id);
      if (idx === -1) {
        if (req.file) safeDeleteLocalMedia(`/api/media/videos/${req.file.filename}`);
        res.status(404).json({ error: 'Design not found.' });
        return;
      }
      if (!req.file) {
        res.status(400).json({ error: 'No video file received.' });
        return;
      }

      const existing = designsDb[idx];
      const nextVideoUrl = `/api/media/videos/${req.file.filename}`;
      if (existing.video_url.startsWith('/api/media/videos/')) {
        safeDeleteLocalMedia(existing.video_url);
      }

      const updated: DesignRecord = {
        ...existing,
        video_url: nextVideoUrl,
        thumbnail_url: existing.image_url,
        updated_at: new Date().toISOString(),
      };
      designsDb[idx] = updated;
      persistDesignsDb();
      res.json({ design: updated });
    }
  );

  app.delete('/api/admin/designs/:id/video', requireAdmin, (req: Request, res: Response) => {
    const id = String(req.params.id || '');
    const idx = designsDb.findIndex((d) => d.design_id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Design not found.' });
      return;
    }

    const existing = designsDb[idx];
    if (existing.video_url.startsWith('/api/media/videos/')) {
      safeDeleteLocalMedia(existing.video_url);
    }

    const updated: DesignRecord = {
      ...existing,
      video_url: '',
      updated_at: new Date().toISOString(),
    };
    designsDb[idx] = updated;
    persistDesignsDb();
    res.json({ design: updated });
  });

  // --- Public Booking Email Submission & Status Routes ---
  app.get('/api/bookings/status', (_req: Request, res: Response) => {
    const cfg = getSmtpConfig();
    res.json({
      smtpConfigured: cfg.configured,
      adminEmail: cfg.adminRecipient,
    });
  });

  app.post('/api/bookings', async (req: Request, res: Response) => {
    const body = (req.body || {}) as Record<string, unknown>;

    // Spam honeypot check
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(400).json({ ok: false, error: 'Invalid submission detected.' });
      return;
    }

    const clientIp = String(
      (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || req.ip || 'unknown'
    );
    if (!checkBookingRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many booking attempts from this connection. Please wait a few minutes and try again.',
      });
      return;
    }

    const customerName = sanitizeText(body.name, 120);
    const mobileNumber = sanitizeText(body.phone, 24);
    const emailAddress = stripHeaderCrlf(sanitizeText(body.email, 160));
    const eventType = sanitizeText(body.eventType, 80) || 'Wedding';
    const decorationCategory = sanitizeText(body.decorType, 160) || 'Full Package';
    const selectedDesignName = sanitizeText(body.selectedDesignName, 160);
    const eventDate = sanitizeText(body.eventDate, 20);
    const venue = sanitizeText(body.venue, 200);
    const city = sanitizeText(body.city, 120);
    const estimatedBudget = sanitizeText(body.estimatedBudget, 80);
    const bundleSummary = sanitizeText(body.bundleSummary, 240);
    const additionalRequirements = sanitizeText(body.notes, 1000);

    const digitsOnly = mobileNumber.replace(/\D/g, '');
    if (customerName.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your full name.' });
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      res.status(400).json({ ok: false, error: 'Please enter a valid 10-digit mobile number.' });
      return;
    }
    if (!emailAddress || !EMAIL_REGEX.test(emailAddress)) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a valid email address so we can send your confirmation.',
      });
      return;
    }
    if (!eventDate || !DATE_REGEX.test(eventDate) || Number.isNaN(Date.parse(`${eventDate}T00:00:00Z`))) {
      res.status(400).json({ ok: false, error: 'Please select a valid event date.' });
      return;
    }

    // Duplicate booking prevention (15-minute window on normalized phone + event date + category + design)
    const normalizedPhone = digitsOnly.slice(-10);
    const dedupeKey = crypto
      .createHash('sha256')
      .update(
        [
          normalizedPhone,
          eventDate,
          decorationCategory.toLowerCase(),
          selectedDesignName.toLowerCase(),
        ].join('|')
      )
      .digest('hex');

    const nowMs = Date.now();
    const existingDuplicate = bookingsDb.find(
      (b) =>
        b.dedupe_key === dedupeKey &&
        nowMs - new Date(b.received_at).getTime() < 15 * 60 * 1000
    );
    if (existingDuplicate) {
      res.status(409).json({
        ok: false,
        duplicate: true,
        booking: toPublicBooking(existingDuplicate),
        error: `This booking request was already received (Booking ID: ${existingDuplicate.booking_id}). Please contact us on WhatsApp if you need to update details.`,
      });
      return;
    }

    const now = new Date();
    const record: StoredBookingInternal = {
      booking_id: generateBookingId(),
      customer_name: customerName,
      mobile_number: mobileNumber,
      email_address: emailAddress,
      event_type: eventType,
      decoration_category: decorationCategory,
      selected_design_name: selectedDesignName,
      event_date: eventDate,
      venue,
      city,
      estimated_budget: estimatedBudget,
      bundle_summary: bundleSummary,
      additional_requirements: additionalRequirements,
      received_at: now.toISOString(),
      received_display: formatISTDateTime(now),
      booking_status: 'Pending',
      admin_email_status: 'not_configured',
      admin_email_error: '',
      customer_email_status: 'not_configured',
      customer_email_error: '',
      dedupe_key: dedupeKey,
    };

    // Save booking record FIRST so customer enquiry is never lost even if SMTP fails
    bookingsDb.unshift(record);
    persistBookingsDb();

    // Dispatch Admin & Customer emails via Nodemailer Gmail SMTP
    await dispatchBookingEmails(record);
    persistBookingsDb();

    const cfg = getSmtpConfig();
    const adminSent = record.admin_email_status === 'sent';
    const customerSent = record.customer_email_status === 'sent';

    let message = '';
    if (adminSent && customerSent) {
      message = `Booking ${record.booking_id} saved and confirmation emails sent to both ${cfg.adminRecipient} and ${record.email_address}.`;
    } else if (adminSent && !customerSent) {
      message = `Booking ${record.booking_id} sent to ${cfg.adminRecipient}. Customer confirmation email failed (${record.customer_email_error}).`;
    } else if (!cfg.configured) {
      message = `Booking ${record.booking_id} saved safely in Admin Dashboard, but Gmail SMTP password is not configured yet (set GMAIL_APP_PASSWORD in Settings > Secrets).`;
    } else {
      message = `Booking ${record.booking_id} saved safely in Admin Dashboard, but Gmail sending failed: ${record.admin_email_error}`;
    }

    res.status(201).json({
      ok: true,
      booking: toPublicBooking(record),
      smtpConfigured: cfg.configured,
      adminEmail: cfg.adminRecipient,
      adminEmailSent: adminSent,
      customerEmailSent: customerSent,
      message,
    });
  });

  // --- Admin Booking Management Routes (Bearer-protected) ---
  app.get('/api/admin/bookings', requireAdmin, (_req: Request, res: Response) => {
    const cfg = getSmtpConfig();
    const list = bookingsDb.map(toPublicBooking);
    const counts = {
      total: list.length,
      pending: list.filter((b) => b.booking_status === 'Pending').length,
      confirmed: list.filter((b) => b.booking_status === 'Confirmed').length,
      emailFailed: list.filter(
        (b) => b.admin_email_status === 'failed' || b.customer_email_status === 'failed'
      ).length,
    };
    res.json({
      bookings: list,
      counts,
      emailLogs: emailLogsDb.slice(0, 60),
      smtp: {
        configured: cfg.configured,
        user: cfg.configured ? cfg.user : '',
        adminRecipient: cfg.adminRecipient,
      },
    });
  });

  app.patch('/api/admin/bookings/:id/status', requireAdmin, (req: Request, res: Response) => {
    const id = String(req.params.id || '');
    const record = bookingsDb.find((b) => b.booking_id === id);
    if (!record) {
      res.status(404).json({ error: 'Booking not found.' });
      return;
    }
    const nextStatus = sanitizeText((req.body as Record<string, unknown>)?.status, 24) as BookingStatus;
    if (!VALID_BOOKING_STATUSES.has(nextStatus)) {
      res.status(400).json({ error: 'Invalid status. Use Pending, Confirmed, Cancelled, or Completed.' });
      return;
    }
    record.booking_status = nextStatus;
    persistBookingsDb();
    res.json({ booking: toPublicBooking(record) });
  });

  app.post('/api/admin/bookings/:id/resend', requireAdmin, async (req: Request, res: Response) => {
    const id = String(req.params.id || '');
    const record = bookingsDb.find((b) => b.booking_id === id);
    if (!record) {
      res.status(404).json({ error: 'Booking not found.' });
      return;
    }
    await dispatchBookingEmails(record);
    persistBookingsDb();
    res.json({
      ok: record.admin_email_status === 'sent',
      booking: toPublicBooking(record),
      smtpConfigured: getSmtpConfig().configured,
    });
  });

  app.post('/api/admin/email/verify', requireAdmin, async (_req: Request, res: Response) => {
    const cfg = getSmtpConfig();
    if (!cfg.configured) {
      res.status(400).json({
        ok: false,
        configured: false,
        error: 'GMAIL_APP_PASSWORD is not set in Settings > Secrets yet.',
      });
      return;
    }
    const transporter = createGmailTransporter();
    if (!transporter) {
      res.status(500).json({ ok: false, configured: false, error: 'Could not initialize SMTP client.' });
      return;
    }
    try {
      await transporter.verify();
      res.json({
        ok: true,
        configured: true,
        message: `Gmail SMTP verified successfully for ${cfg.user} (sending alerts to ${cfg.adminRecipient}).`,
      });
    } catch (err) {
      const msg = safeSmtpErrorMessage(err);
      res.status(502).json({ ok: false, configured: true, error: msg });
    }
  });

  // --- Background Music Library Public & Admin Routes ---
  app.get('/api/music', (req: Request, res: Response) => {
    const isAdmin = isTokenValid(extractBearerToken(req));
    const sorted = [...musicDb.tracks].sort((a, b) => a.order - b.order);
    res.json({
      settings: musicDb.settings,
      tracks: isAdmin ? sorted : sorted.filter((t) => t.enabled),
    });
  });

  app.put('/api/admin/music/settings', requireAdmin, (req: Request, res: Response) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const nextSettings: MusicSettings = {
      enabled:
        typeof body.enabled === 'boolean' ? body.enabled : musicDb.settings.enabled,
      defaultVolume:
        body.defaultVolume !== undefined && Number.isFinite(Number(body.defaultVolume))
          ? Math.max(0, Math.min(100, Math.round(Number(body.defaultVolume))))
          : musicDb.settings.defaultVolume,
      loop: typeof body.loop === 'boolean' ? body.loop : musicDb.settings.loop,
      updatedAt: new Date().toISOString(),
    };
    musicDb.settings = nextSettings;
    persistMusicDb();
    res.json({
      settings: musicDb.settings,
      tracks: [...musicDb.tracks].sort((a, b) => a.order - b.order),
    });
  });

  app.post(
    '/api/admin/music/tracks',
    requireAdmin,
    (req: Request, res: Response, next: NextFunction) => {
      musicUpload.single('audio')(req, res, (err) => {
        if (err) {
          if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
            res.status(413).json({ error: 'Audio file is too large. Max 25 MB for MP3.' });
            return;
          }
          handleMulterError(err, res, next);
          return;
        }
        next();
      });
    },
    (req: Request, res: Response) => {
      const body = (req.body || {}) as Record<string, unknown>;
      const title = sanitizeText(body.title, 100);
      const artist = sanitizeText(body.artist, 80) || 'JAL EVENTS';
      const mood = sanitizeText(body.mood, 100) || 'Wedding Instrumental';
      const rawDuration = Number(body.durationSec);
      const durationSec =
        Number.isFinite(rawDuration) && rawDuration > 0 && rawDuration <= 3600
          ? Math.round(rawDuration)
          : 0;

      if (title.length < 2) {
        if (req.file) safeDeleteLocalMedia(`/api/media/music/${req.file.filename}`);
        res.status(400).json({ error: 'Track title is required (min 2 characters).' });
        return;
      }

      let trackUrl = '';
      let isLocalUpload = false;
      let sourceType: 'audio' | 'youtube' = 'audio';
      let youtubeId: string | undefined;

      if (req.file) {
        trackUrl = `/api/media/music/${req.file.filename}`;
        isLocalUpload = true;
      } else {
        const ytId = extractYouTubeId(String(body.url || ''));
        if (ytId) {
          sourceType = 'youtube';
          youtubeId = ytId;
          trackUrl = `https://www.youtube.com/watch?v=${ytId}`;
        } else {
          trackUrl = sanitizeAudioUrl(body.url);
        }
      }

      if (!trackUrl) {
        res.status(400).json({
          error:
            'Please upload a valid MP3 file, provide a YouTube link (youtu.be / youtube.com), or a direct https:// .mp3 URL.',
        });
        return;
      }

      const newTrack: MusicTrack = {
        id: `track-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
        title,
        artist,
        mood,
        url: trackUrl,
        sourceType,
        ...(youtubeId ? { youtubeId } : {}),
        durationSec,
        enabled: body.enabled !== 'false' && body.enabled !== false,
        isDefault: false,
        isLocalUpload,
        order: musicDb.tracks.length,
        createdAt: new Date().toISOString(),
      };

      const makeActiveFirst = body.setFirst === 'true' || body.setFirst === true;
      if (makeActiveFirst) {
        musicDb.tracks = [newTrack, ...musicDb.tracks];
      } else {
        musicDb.tracks.push(newTrack);
      }
      persistMusicDb();
      res.status(201).json({
        track: newTrack,
        settings: musicDb.settings,
        tracks: musicDb.tracks,
      });
    }
  );

  app.patch('/api/admin/music/tracks/:id', requireAdmin, (req: Request, res: Response) => {
    const id = String(req.params.id || '');
    const idx = musicDb.tracks.findIndex((t) => t.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Track not found.' });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const track = musicDb.tracks[idx];

    if (typeof body.title === 'string') {
      const nextTitle = sanitizeText(body.title, 100);
      if (nextTitle.length >= 2) track.title = nextTitle;
    }
    if (typeof body.artist === 'string') {
      track.artist = sanitizeText(body.artist, 80) || track.artist;
    }
    if (typeof body.mood === 'string') {
      track.mood = sanitizeText(body.mood, 100) || track.mood;
    }
    if (typeof body.enabled === 'boolean') {
      track.enabled = body.enabled;
    }

    const action = sanitizeText(body.action, 20);
    if (action === 'move_up' && idx > 0) {
      const copy = [...musicDb.tracks];
      [copy[idx - 1], copy[idx]] = [copy[idx], copy[idx - 1]];
      musicDb.tracks = copy.map((t, i) => ({ ...t, order: i }));
    } else if (action === 'move_down' && idx < musicDb.tracks.length - 1) {
      const copy = [...musicDb.tracks];
      [copy[idx + 1], copy[idx]] = [copy[idx], copy[idx + 1]];
      musicDb.tracks = copy.map((t, i) => ({ ...t, order: i }));
    } else if (action === 'set_first' && idx > 0) {
      const copy = [...musicDb.tracks];
      const [moved] = copy.splice(idx, 1);
      copy.unshift(moved);
      musicDb.tracks = copy.map((t, i) => ({ ...t, order: i }));
    }

    persistMusicDb();
    res.json({
      settings: musicDb.settings,
      tracks: musicDb.tracks,
    });
  });

  app.delete('/api/admin/music/tracks/:id', requireAdmin, (req: Request, res: Response) => {
    const id = String(req.params.id || '');
    const idx = musicDb.tracks.findIndex((t) => t.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Track not found.' });
      return;
    }

    const [removed] = musicDb.tracks.splice(idx, 1);
    if (removed.isLocalUpload && removed.url.startsWith('/api/media/music/')) {
      safeDeleteLocalMedia(removed.url);
    }

    persistMusicDb();
    res.json({
      settings: musicDb.settings,
      tracks: musicDb.tracks,
    });
  });

  // --- AI Voice Assistant Routes (Grounded in Live designsDb!) ---
  app.get('/api/ai/health', (_req: Request, res: Response) => {
    const keyConfigured =
      Boolean(process.env.GEMINI_API_KEY) &&
      process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY';
    res.json({
      ok: true,
      configured: keyConfigured,
      catalogCount: designsDb.filter((d) => d.status === 'active').length,
      videosAttached: designsDb.filter((d) => d.status === 'active' && Boolean(d.video_url)).length,
    });
  });

  app.post('/api/ai/chat', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | undefined;
    const message = sanitizeText(body?.message, 800);
    if (!message) {
      res.status(400).json({ error: 'Please provide a non-empty message.' });
      return;
    }

    const language: 'hi' | 'en' = body?.language === 'en' ? 'en' : 'hi';
    const activeContext = sanitizeText(body?.activeContext, 300);
    const activeDesignId = sanitizeText(body?.activeDesignId, 120);

    let contextString = activeContext || 'Homepage';
    if (activeDesignId) {
      const design = designsDb.find((d) => d.design_id === activeDesignId);
      if (design) {
        contextString += ` | Currently viewing design: ${design.title.en} (${design.title.hi}), ID ${design.design_id}, price ${design.price_label}, dimensions ${design.dimensions}, setup ${design.setupTime}, video attached: ${design.video_url ? 'Yes' : 'No'}, highlights: ${design.highlights.hi.join(', ')}`;
      }
    }

    const rawHistory = Array.isArray(body?.history) ? body.history : [];
    const safeHistory: ChatHistoryTurn[] = rawHistory
      .slice(-8)
      .map((entry): ChatHistoryTurn => {
        const record = entry as Record<string, unknown>;
        const role: 'user' | 'assistant' =
          record?.role === 'assistant' ? 'assistant' : 'user';
        const text = sanitizeText(record?.text, 600);
        return { role, text };
      })
      .filter((entry) => entry.text.length > 0);

    try {
      const ai = getGeminiClient();

      const conversationTranscript = safeHistory
        .map((turn) => `${turn.role === 'user' ? 'Customer' : 'JAL EVENTS AI'}: ${turn.text}`)
        .join('\n');

      const promptInput = conversationTranscript
        ? `Previous conversation:\n${conversationTranscript}\n\nCustomer: ${message}`
        : `Customer: ${message}`;

      const interaction = await callGeminiWithRetry(ai, {
        model: 'gemini-helium',
        input: promptInput,
        system_instruction: buildSystemInstruction(language, contextString),
        generation_config: { thinking_level: 'low' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: RESPONSE_SCHEMA,
        },
      });

      const rawJson = interaction.output_text?.trim() || '';
      if (!rawJson) {
        res.status(502).json({
          error:
            language === 'hi'
              ? 'माफ़ कीजिए, अभी उत्तर प्राप्त नहीं हो सका। कृपया पुनः प्रयास करें।'
              : 'Sorry, could not generate a response right now. Please try again.',
        });
        return;
      }

      let parsed: ParsedAssistantPayload;
      try {
        parsed = JSON.parse(rawJson) as ParsedAssistantPayload;
      } catch {
        parsed = { reply: rawJson, action: 'none' };
      }

      const cleanReply = stripSpokenMarkdown(
        sanitizeText(parsed.reply, 1200) ||
          (language === 'hi'
            ? 'जी, मैं आपकी सहायता के लिए तैयार हूँ। कृपया अपना प्रश्न दोबारा पूछें।'
            : 'I am here to help. Could you please repeat your question?')
      );

      const safeAction = VALID_ACTIONS.has(parsed.action) ? parsed.action : 'none';
      const safeCategory =
        parsed.targetCategory && VALID_FILTER_CATEGORIES.has(parsed.targetCategory)
          ? parsed.targetCategory
          : undefined;
      const validIds = new Set(designsDb.filter((d) => d.status === 'active').map((d) => d.design_id));
      const safeDesignId =
        parsed.targetDesignId && validIds.has(parsed.targetDesignId)
          ? parsed.targetDesignId
          : undefined;

      const safePrefill: ParsedAssistantPayload['bookingPrefill'] = {};
      if (parsed.bookingPrefill && typeof parsed.bookingPrefill === 'object') {
        const bp = parsed.bookingPrefill;
        if (bp.name) safePrefill.name = sanitizeText(bp.name, 100);
        if (bp.phone) safePrefill.phone = sanitizeText(bp.phone, 24);
        if (bp.eventDate && /^\d{4}-\d{2}-\d{2}$/.test(bp.eventDate.trim())) {
          safePrefill.eventDate = bp.eventDate.trim();
        }
        if (bp.city) safePrefill.city = sanitizeText(bp.city, 120);
        if (bp.decorType) safePrefill.decorType = sanitizeText(bp.decorType, 160);
        if (bp.notes) safePrefill.notes = sanitizeText(bp.notes, 400);
      }

      res.json({
        reply: cleanReply,
        action: safeAction,
        targetCategory: safeCategory,
        targetDesignId: safeDesignId,
        bookingPrefill: Object.keys(safePrefill).length > 0 ? safePrefill : undefined,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      if (msg === 'MISSING_GEMINI_API_KEY') {
        res.status(503).json({
          code: 'MISSING_API_KEY',
          error:
            language === 'hi'
              ? 'AI सेवा की API कुंजी अभी सेट नहीं है। कृपया Settings > Secrets में GEMINI_API_KEY जोड़ें।'
              : 'GEMINI_API_KEY is not configured yet. Please add it in Settings > Secrets.',
        });
        return;
      }
      if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
        res.status(429).json({
          error:
            language === 'hi'
              ? 'अभी बहुत अधिक अनुरोध आ रहे हैं। कृपया कुछ सेकंड बाद फिर प्रयास करें।'
              : 'Rate limit reached. Please wait a few seconds and try again.',
        });
        return;
      }
      if (msg.includes('PERMISSION_DENIED') || msg.includes('API_KEY_INVALID')) {
        res.status(403).json({
          error:
            language === 'hi'
              ? 'AI सेवा की अनुमति या API कुंजी जाँचें (Settings > Secrets)।'
              : 'Please verify your Gemini API key in Settings > Secrets.',
        });
        return;
      }
      console.error('[JAL AI API Error]:', msg);
      res.status(500).json({
        error:
          language === 'hi'
            ? 'माफ़ कीजिए, अभी AI सेवा से संपर्क नहीं हो पाया। कृपया कुछ देर बाद प्रयास करें।'
            : 'Unable to reach the AI assistant right now. Please try again shortly.',
      });
    }
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const assetsDir = path.join(distDir, 'src/assets');
    if (fs.existsSync(assetsDir)) {
      app.use('/src/assets', express.static(assetsDir));
    }
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `JAL EVENTS server listening on http://localhost:${PORT} (${designsDb.length} designs loaded)`
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start JAL EVENTS server:', err);
  process.exit(1);
});
