/**
 * Client-side validation utilities for Indian forms.
 * Used for real-time feedback in form fields.
 */

// ─── Indian Phone Number Validation ──────────────────────────────────

/**
 * Validates Indian phone numbers.
 * Accepts: +91 98765 43210, 09876543210, 9876543210, +919876543210
 * Indian mobile: starts with 6-9, 10 digits after country code
 */
export function validateIndianPhone(phone: string): { valid: boolean; error: string } {
  if (!phone || !phone.trim()) {
    return { valid: false, error: 'Phone number is required.' };
  }

  // Remove spaces, dashes, parens
  const cleaned = phone.replace(/[\s\-()]/g, '');

  // Extract digits only
  const digitsOnly = cleaned.replace(/[^\d]/g, '');

  // Check for +91 prefix
  if (cleaned.startsWith('+91')) {
    const numberAfterCode = cleaned.slice(3).replace(/[^\d]/g, '');
    if (numberAfterCode.length !== 10) {
      return { valid: false, error: 'Indian mobile number must be 10 digits after +91.' };
    }
    if (!/^[6-9]/.test(numberAfterCode)) {
      return { valid: false, error: 'Indian mobile numbers start with 6, 7, 8, or 9.' };
    }
    return { valid: true, error: '' };
  }

  // Check for 0-prefix (STD/mobile)
  if (cleaned.startsWith('0')) {
    const numberAfterZero = digitsOnly.slice(1);
    if (numberAfterZero.length !== 10) {
      return { valid: false, error: 'Phone number must be 10 digits after 0.' };
    }
    if (!/^[6-9]/.test(numberAfterZero)) {
      return { valid: false, error: 'Indian mobile numbers start with 6, 7, 8, or 9.' };
    }
    return { valid: true, error: '' };
  }

  // Plain 10-digit number
  if (digitsOnly.length === 10) {
    if (!/^[6-9]/.test(digitsOnly)) {
      return { valid: false, error: 'Indian mobile numbers start with 6, 7, 8, or 9.' };
    }
    return { valid: true, error: '' };
  }

  // 12 digits starting with 91 (without +)
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    const numberPart = digitsOnly.slice(2);
    if (!/^[6-9]/.test(numberPart)) {
      return { valid: false, error: 'Indian mobile numbers start with 6, 7, 8, or 9.' };
    }
    return { valid: true, error: '' };
  }

  return { valid: false, error: 'Enter a valid 10-digit Indian mobile number.' };
}

// ─── Email Validation ────────────────────────────────────────────────

/**
 * Validates email addresses with proper format checking.
 */
export function validateEmail(email: string): { valid: boolean; error: string } {
  if (!email || !email.trim()) {
    return { valid: false, error: 'Email address is required.' };
  }

  const trimmed = email.trim().toLowerCase();

  if (trimmed.length > 254) {
    return { valid: false, error: 'Email address is too long.' };
  }

  // Standard email regex
  const emailRegex = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;

  if (!emailRegex.test(trimmed)) {
    return { valid: false, error: 'Enter a valid email address (e.g., name@example.com).' };
  }

  // Check for common typos in popular domains
  const domain = trimmed.split('@')[1];
  const commonTypos: Record<string, string> = {
    'gmial.com': 'gmail.com',
    'gmal.com': 'gmail.com',
    'gamil.com': 'gmail.com',
    'gmail.co': 'gmail.com',
    'gmaill.com': 'gmail.com',
    'yahooo.com': 'yahoo.com',
    'yaho.com': 'yahoo.com',
    'outllook.com': 'outlook.com',
    'outlok.com': 'outlook.com',
    'hotmal.com': 'hotmail.com',
    'hotmial.com': 'hotmail.com',
  };

  if (commonTypos[domain]) {
    return { valid: false, error: `Did you mean @${commonTypos[domain]}?` };
  }

  return { valid: true, error: '' };
}

// ─── Name Validation ─────────────────────────────────────────────────

/**
 * Validates a person's name.
 */
export function validateName(name: string): { valid: boolean; error: string } {
  if (!name || !name.trim()) {
    return { valid: false, error: 'Full name is required.' };
  }

  const trimmed = name.trim();

  if (trimmed.length < 2) {
    return { valid: false, error: 'Name must be at least 2 characters.' };
  }

  if (trimmed.length > 100) {
    return { valid: false, error: 'Name must be under 100 characters.' };
  }

  // Check for numbers or special characters (allow unicode letters, spaces, dots, hyphens)
  if (/[0-9<>{}[\]\\\/]/.test(trimmed)) {
    return { valid: false, error: 'Name should not contain numbers or special characters.' };
  }

  return { valid: true, error: '' };
}

// ─── Message Validation ──────────────────────────────────────────────

/**
 * Validates message/description text.
 */
export function validateMessage(message: string, minLength: number = 10): { valid: boolean; error: string } {
  if (!message || !message.trim()) {
    return { valid: false, error: 'Message is required.' };
  }

  const trimmed = message.trim();

  if (trimmed.length < minLength) {
    return { valid: false, error: `Message must be at least ${minLength} characters.` };
  }

  if (trimmed.length > 2000) {
    return { valid: false, error: 'Message must be under 2000 characters.' };
  }

  return { valid: true, error: '' };
}

// ─── Subject Validation ──────────────────────────────────────────────

export function validateSubject(subject: string): { valid: boolean; error: string } {
  if (!subject || !subject.trim()) {
    return { valid: false, error: 'Subject is required.' };
  }

  if (subject.trim().length < 2) {
    return { valid: false, error: 'Subject must be at least 2 characters.' };
  }

  if (subject.trim().length > 200) {
    return { valid: false, error: 'Subject must be under 200 characters.' };
  }

  return { valid: true, error: '' };
}
