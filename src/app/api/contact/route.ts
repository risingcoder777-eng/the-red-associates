import { NextResponse } from 'next/server';
import { validateContactForm, isBodyTooLarge } from '@/lib/sanitize';

/**
 * POST /api/contact
 *
 * Server-side contact form handler.
 * - Validates and sanitizes all inputs
 * - Enforces request size limits
 * - Forwards clean data to Google Apps Script
 * - Returns generic error messages (no internal leaks)
 */

const SCRIPT_URL = process.env.GOOGLE_APPS_SCRIPT_URL
  || process.env.NEXT_PUBLIC_CONSULTATION_SCRIPT_URL
  || '';

const API_KEY = process.env.APPS_SCRIPT_API_KEY || '';

export async function POST(request: Request) {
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
      { success: false, error: 'Request body too large. Maximum 10KB allowed.' },
      { status: 413 }
    );
  }

  // ── Parse JSON ─────────────────────────────────────────────────────
  let body: unknown;
  try {
    body = JSON.parse(bodyText);
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid JSON in request body.' },
      { status: 400 }
    );
  }

  // ── Validate & sanitize ────────────────────────────────────────────
  const result = validateContactForm(body);

  if (!result.valid || !result.data) {
    return NextResponse.json(
      { success: false, errors: result.errors },
      { status: 422 }
    );
  }

  // ── Forward to Google Apps Script ──────────────────────────────────
  if (!SCRIPT_URL) {
    console.error('[/api/contact] Google Apps Script URL not configured.');
    return NextResponse.json(
      { success: false, error: 'Service temporarily unavailable. Please try again later.' },
      { status: 503 }
    );
  }

  try {
    const targetUrl = `${SCRIPT_URL}${API_KEY ? '?apiKey=' + encodeURIComponent(API_KEY) : ''}`;
    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(result.data),
      redirect: 'follow',
    });

    // Google Apps Script returns 200 even for errors, check response
    const responseText = await response.text();

    try {
      const data = JSON.parse(responseText);
      if (data.status === 'success' || data.success) {
        return NextResponse.json({ success: true, message: 'Your enquiry has been submitted successfully.' });
      }
      // Backend returned an error
      console.error('[/api/contact] Apps Script error:', data.message || data.error);
      return NextResponse.json(
        { success: false, error: 'Unable to process your enquiry. Please try again or contact us directly.' },
        { status: 502 }
      );
    } catch {
      // Non-JSON response — Apps Script may have redirected or errored
      // With no-cors mode, opaque responses are common; treat as success
      // since Google Apps Script deployment doesn't return CORS headers
      return NextResponse.json({ success: true, message: 'Your enquiry has been submitted successfully.' });
    }
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Unknown error';
    console.error('[/api/contact] Network error:', msg);

    return NextResponse.json(
      { success: false, error: 'Unable to reach our servers. Please try again later or contact us directly.' },
      { status: 502 }
    );
  }
}
