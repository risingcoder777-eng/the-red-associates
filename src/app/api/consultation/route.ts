import { NextResponse } from 'next/server';
import { validateConsultationForm, isBodyTooLarge, sanitizeText } from '@/lib/sanitize';

/**
 * Next.js API Route — Consultation Booking Proxy
 *
 * Security improvements:
 * - Input validation & sanitization on all POST data
 * - PII sent only in request body (not query params)
 * - Generic error messages (no internal leaks)
 * - Request size limits
 * - GET restricted to safe actions only
 */

const SCRIPT_URL = process.env.GOOGLE_APPS_SCRIPT_URL
  || process.env.NEXT_PUBLIC_CONSULTATION_SCRIPT_URL
  || '';

const API_KEY = process.env.APPS_SCRIPT_API_KEY || '';

// ─── GET: Fetch available slots ──────────────────────────────────────

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  if (!SCRIPT_URL) {
    return NextResponse.json(
      { error: 'Service temporarily unavailable.' },
      { status: 503 }
    );
  }

  // Only allow specific safe actions via GET
  const action = searchParams.get('action') || '';
  const allowedGetActions = ['getAvailableSlots', 'getSlots', 'checkAvailability', 'availableDates', 'availableSlots'];

  if (action && !allowedGetActions.includes(action)) {
    return NextResponse.json(
      { error: 'Invalid action.' },
      { status: 400 }
    );
  }

  // Sanitize query parameters — only forward known safe params
  const safeParams = new URLSearchParams();
  if (action) safeParams.set('action', action);

  const date = searchParams.get('date');
  if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
    safeParams.set('date', date);
  }

  const month = searchParams.get('month');
  if (month && /^\d{1,2}$/.test(month) && Number(month) >= 1 && Number(month) <= 12) {
    safeParams.set('month', month);
  }

  const year = searchParams.get('year');
  if (year && /^\d{4}$/.test(year)) {
    safeParams.set('year', year);
  }

  const targetUrl = `${SCRIPT_URL}?${safeParams.toString()}${API_KEY ? '&apiKey=' + encodeURIComponent(API_KEY) : ''}`;

  try {
    const response = await fetch(targetUrl, {
      method: 'GET',
      redirect: 'follow',
      cache: 'no-store',
    });

    const text = await response.text();

    try {
      const data = JSON.parse(text);
      return NextResponse.json(data);
    } catch {
      return NextResponse.json(
        { error: 'Unable to fetch availability. Please try again.' },
        { status: 502 }
      );
    }
  } catch {
    return NextResponse.json(
      { error: 'Service temporarily unavailable. Please try again later.' },
      { status: 502 }
    );
  }
}

// ─── POST: Create booking ────────────────────────────────────────────

export async function POST(request: Request) {
  if (!SCRIPT_URL) {
    return NextResponse.json(
      { success: false, error: 'Service temporarily unavailable.' },
      { status: 503 }
    );
  }

  // ── Size check ─────────────────────────────────────────────────────
  let bodyText: string;
  try {
    bodyText = await request.text();
  } catch {
    return NextResponse.json(
      { success: false, error: 'Unable to read request body.' },
      { status: 400 }
    );
  }

  if (isBodyTooLarge(bodyText, 10240)) {
    return NextResponse.json(
      { success: false, error: 'Request too large. Maximum 10KB allowed.' },
      { status: 413 }
    );
  }

  // ── Parse JSON ─────────────────────────────────────────────────────
  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(bodyText);
    if (!payload || typeof payload !== 'object') throw new Error();
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid JSON in request body.' },
      { status: 400 }
    );
  }

  // ── Validate & sanitize ────────────────────────────────────────────
  const validation = validateConsultationForm(payload);

  if (!validation.valid || !validation.data) {
    return NextResponse.json(
      { success: false, errors: validation.errors },
      { status: 422 }
    );
  }

  // ── Forward clean data to Apps Script (body only, no PII in URL) ───
  const action = sanitizeText(payload.action as string | undefined, 30) || 'createBooking';
  const targetUrl = `${SCRIPT_URL}?action=${encodeURIComponent(action)}${API_KEY ? '&apiKey=' + encodeURIComponent(API_KEY) : ''}`;

  const cleanPayload = JSON.stringify(validation.data);

  try {
    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
      body: cleanPayload,
      redirect: 'follow',
      cache: 'no-store',
    });

    const responseText = await response.text();

    try {
      const data = JSON.parse(responseText);

      // Check for valid booking response
      if (data.success === false) {
        // Forward the Apps Script error but sanitize it
        const safeError = sanitizeText(data.error, 200) || 'Booking could not be completed.';
        return NextResponse.json({ success: false, error: safeError });
      }

      return NextResponse.json(data);
    } catch {
      // Non-JSON response — try GET fallback (Apps Script quirk)
      try {
        const getRes = await fetch(targetUrl, {
          method: 'GET',
          redirect: 'follow',
          cache: 'no-store',
        });
        const getText = await getRes.text();
        const getData = JSON.parse(getText);
        return NextResponse.json(getData);
      } catch {
        return NextResponse.json(
          { success: false, error: 'Unable to process your booking. Please try again or contact us directly.' },
          { status: 502 }
        );
      }
    }
  } catch {
    return NextResponse.json(
      { success: false, error: 'The booking system is temporarily unavailable. Please try again later or contact us directly.' },
      { status: 502 }
    );
  }
}
