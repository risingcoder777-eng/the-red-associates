/**
 * Input Sanitization & Validation Utilities
 * Prevents XSS, injection attacks, and ensures data integrity.
 */

// ─── Sanitization ────────────────────────────────────────────────────

/**
 * Strip HTML tags and script content from a string.
 * Prevents stored XSS when data is rendered elsewhere (emails, etc.)
 */
export function stripHtml(input: string): string {
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]*>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .trim();
}

/**
 * Sanitize a generic text field — strip HTML, limit length, trim whitespace.
 */
export function sanitizeText(input: unknown, maxLength: number = 500): string {
  if (typeof input !== 'string') return '';
  const cleaned = stripHtml(input).slice(0, maxLength);
  return cleaned;
}

/**
 * Sanitize and validate an email address.
 * Returns the sanitized email or null if invalid.
 */
export function sanitizeEmail(input: unknown): string | null {
  if (typeof input !== 'string') return null;
  const email = input.trim().toLowerCase().slice(0, 254);
  // RFC 5322 simplified — covers 99% of real-world emails
  const emailRegex = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/;
  return emailRegex.test(email) ? email : null;
}

/**
 * Sanitize and validate an Indian phone number.
 * Accepts: +91 98765 43210, 09876543210, 9876543210
 * Indian mobile: starts with 6-9, 10 digits after country code
 */
export function sanitizePhone(input: unknown): string | null {
  if (typeof input !== 'string') return null;
  // Remove all non-digit/plus characters
  const cleaned = input.replace(/[^\d+]/g, '').trim().slice(0, 15);

  // Extract digits only
  const digitsOnly = cleaned.replace(/[^\d]/g, '');

  // +91XXXXXXXXXX (12 digits starting with 91) or 91XXXXXXXXXX
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    const number = digitsOnly.slice(2);
    if (/^[6-9]\d{9}$/.test(number)) return '+91' + number;
    return null;
  }

  // 0XXXXXXXXXX (11 digits starting with 0)
  if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
    const number = digitsOnly.slice(1);
    if (/^[6-9]\d{9}$/.test(number)) return '+91' + number;
    return null;
  }

  // Plain 10-digit Indian mobile
  if (digitsOnly.length === 10) {
    if (/^[6-9]\d{9}$/.test(digitsOnly)) return '+91' + digitsOnly;
    return null;
  }

  return null;
}

/**
 * Sanitize a date string (YYYY-MM-DD format).
 */
export function sanitizeDate(input: unknown): string | null {
  if (typeof input !== 'string') return null;
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  const trimmed = input.trim().slice(0, 10);
  if (!dateRegex.test(trimmed)) return null;
  // Verify it's a real date
  const d = new Date(trimmed + 'T00:00:00');
  if (isNaN(d.getTime())) return null;
  return trimmed;
}

/**
 * Sanitize a time string (HH:MM format or "HH:MM AM/PM" or time range).
 */
export function sanitizeTime(input: unknown): string | null {
  if (typeof input !== 'string') return null;
  const trimmed = input.trim().slice(0, 30);
  // Allow common time formats: "10:00", "10:00 AM", "10:00 AM - 11:00 AM"
  const timeRegex = /^[\d:APMapm\s\-–]+$/;
  return timeRegex.test(trimmed) ? trimmed : null;
}

// ─── Validation Schemas ──────────────────────────────────────────────

export interface ContactFormData {
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  area: string;
  message: string;
}

export interface ConsultationFormData {
  legalArea: string;
  date: string;
  time: string;
  consultationMode: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  clientMessage?: string;
}

export interface ValidationResult<T> {
  valid: boolean;
  data: T | null;
  errors: string[];
}

/**
 * Validate and sanitize contact form submission.
 */
export function validateContactForm(body: unknown): ValidationResult<ContactFormData> {
  const errors: string[] = [];

  if (!body || typeof body !== 'object') {
    return { valid: false, data: null, errors: ['Invalid request body.'] };
  }

  const raw = body as Record<string, unknown>;

  const fullName = sanitizeText(raw.fullName, 100);
  if (!fullName || fullName.length < 2) {
    errors.push('Full name is required (2-100 characters).');
  }

  const phone = sanitizePhone(raw.phone);
  if (!phone) {
    errors.push('A valid 10-digit Indian mobile number is required (starting with 6-9).');
  }

  const email = sanitizeEmail(raw.email);
  if (!email) {
    errors.push('A valid email address is required.');
  }

  const subject = sanitizeText(raw.subject, 200);
  if (!subject || subject.length < 2) {
    errors.push('Subject is required (2-200 characters).');
  }

  const area = sanitizeText(raw.area, 100);
  const message = sanitizeText(raw.message, 2000);
  if (!message || message.length < 10) {
    errors.push('Message must be at least 10 characters.');
  }

  if (errors.length > 0) {
    return { valid: false, data: null, errors };
  }

  return {
    valid: true,
    data: {
      fullName,
      phone: phone!,
      email: email!,
      subject,
      area,
      message,
    },
    errors: [],
  };
}

/**
 * Validate and sanitize consultation booking submission.
 */
export function validateConsultationForm(body: unknown): ValidationResult<ConsultationFormData> {
  const errors: string[] = [];

  if (!body || typeof body !== 'object') {
    return { valid: false, data: null, errors: ['Invalid request body.'] };
  }

  const raw = body as Record<string, unknown>;

  const legalArea = sanitizeText(raw.legalArea, 100);
  if (!legalArea) errors.push('Legal area is required.');

  const date = sanitizeDate(raw.date);
  if (!date) errors.push('A valid date (YYYY-MM-DD) is required.');

  const time = sanitizeTime(raw.time);
  if (!time) errors.push('A valid time slot is required.');

  const consultationMode = sanitizeText(raw.consultationMode, 20);
  if (!consultationMode || !['online', 'in-person'].includes(consultationMode)) {
    errors.push('Consultation mode must be "online" or "in-person".');
  }

  const clientName = sanitizeText(raw.clientName, 100);
  if (!clientName || clientName.length < 2) {
    errors.push('Client name is required (2-100 characters).');
  }

  const clientPhone = sanitizePhone(raw.clientPhone);
  if (!clientPhone) errors.push('A valid 10-digit Indian mobile number is required (starting with 6-9).');

  const clientEmail = sanitizeEmail(raw.clientEmail);
  if (!clientEmail) errors.push('A valid email address is required.');

  const clientMessage = sanitizeText(raw.clientMessage, 1000);

  if (errors.length > 0) {
    return { valid: false, data: null, errors };
  }

  return {
    valid: true,
    data: {
      legalArea,
      date: date!,
      time: time!,
      consultationMode,
      clientName,
      clientPhone: clientPhone!,
      clientEmail: clientEmail!,
      clientMessage: clientMessage || undefined,
    },
    errors: [],
  };
}

// ─── Request Size Check ──────────────────────────────────────────────

/**
 * Check if a request body exceeds the maximum allowed size.
 * Default max: 10KB
 */
export function isBodyTooLarge(bodyText: string, maxBytes: number = 10240): boolean {
  return new TextEncoder().encode(bodyText).length > maxBytes;
}
