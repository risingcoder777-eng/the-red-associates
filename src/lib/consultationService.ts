import { TimeSlot, ConsultationFormData, BookingResult } from '@/types';

/**
 * Consultation Service
 * Communicates via the Next.js API Proxy (/api/consultation) to eliminate browser CORS errors.
 */

export async function getAvailableDates(month: number, year: number): Promise<string[]> {
  try {
    const url = `/api/consultation?action=availableDates&month=${month}&year=${year}`;
    const res = await fetch(url, { method: 'GET' });

    if (res.ok) {
      const data = await res.json();
      if (data.error) {
        console.error('Backend error:', data.error);
        return generateBusinessDates(month, year);
      }
      if (Array.isArray(data.dates)) {
        return data.dates;
      }
    }
  } catch (error) {
    console.warn('Could not fetch available dates from backend:', error);
  }

  return generateBusinessDates(month, year);
}

export async function getAvailableSlots(date: string): Promise<TimeSlot[]> {
  try {
    const url = `/api/consultation?action=availableSlots&date=${encodeURIComponent(date)}`;
    const res = await fetch(url, { method: 'GET' });

    if (res.ok) {
      const data = await res.json();
      if (data.error) {
        console.error('Backend error:', data.error);
        return getDefaultSlots(date);
      }
      if (Array.isArray(data.slots) && data.slots.length > 0) {
        return data.slots;
      }
    }
  } catch (error) {
    console.warn('Could not fetch time slots from backend:', error);
  }

  return getDefaultSlots(date);
}

export async function createBooking(data: ConsultationFormData): Promise<BookingResult> {
  try {
    const url = `/api/consultation?action=createBooking`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      const result = await res.json();

      if (result.success && result.bookingId) {
        return {
          success: true,
          bookingId: result.bookingId,
          meetLink: result.meetLink || undefined,
        };
      }

      const backendError = result.error || result.message || (typeof result === 'string' ? result : null);
      return {
        success: false,
        error: backendError || 'This time slot is no longer available. Please select another slot.',
      };
    }

    const errorText = await res.text();
    console.error('Booking API error:', res.status, errorText);

    // Parse error text to get more specific message
    try {
      const errorJson = JSON.parse(errorText);
      if (errorJson.error) {
        return {
          success: false,
          error: errorJson.error.includes('Failed to reach backend')
            ? 'Unable to connect to the booking system. Please check your internet connection and try again.'
            : errorJson.error,
        };
      }
    } catch (parseError) {
      // Not JSON, use generic error
    }

    return {
      success: false,
      error: res.status === 502
        ? 'The booking system is temporarily unavailable. Please try again in a moment or contact us directly at +91 11 4567 8900.'
        : 'Unable to connect to the booking system. Please try again or call us directly.',
    };
  } catch (error) {
    console.error('Error creating booking:', error);
    return {
      success: false,
      error: 'Unable to reach the booking system. Please check your internet connection or contact us by phone at +91 11 4567 8900.',
    };
  }
}

// ── Helper: Generate business dates for calendar display ──
function generateBusinessDates(month: number, year: number): string[] {
  const dates: string[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0);
  const current = new Date(startDate < today ? today : startDate);

  while (current <= endDate) {
    const day = current.getDay();
    if (day !== 0) { // Exclude Sundays
      const y = current.getFullYear();
      const m = String(current.getMonth() + 1).padStart(2, '0');
      const d = String(current.getDate()).padStart(2, '0');
      dates.push(`${y}-${m}-${d}`);
    }
    current.setDate(current.getDate() + 1);
  }

  return dates;
}

// ── Helper: Default consultation slots with past-slot filtering ──
function getDefaultSlots(dateStr?: string): TimeSlot[] {
  const allSlots = [
    { time: '09:30 AM', hour: 9, minute: 30 },
    { time: '10:30 AM', hour: 10, minute: 30 },
    { time: '11:30 AM', hour: 11, minute: 30 },
    { time: '02:00 PM', hour: 14, minute: 0 },
    { time: '03:30 PM', hour: 15, minute: 30 },
    { time: '05:00 PM', hour: 17, minute: 0 },
  ];

  const now = new Date();

  return allSlots.map(slot => {
    let available = true;
    if (dateStr) {
      const parts = dateStr.split('-');
      const slotDate = new Date(
        parseInt(parts[0]),
        parseInt(parts[1]) - 1,
        parseInt(parts[2]),
        slot.hour,
        slot.minute, 0, 0
      );
      if (slotDate <= now) {
        available = false;
      }
    }
    return { time: slot.time, available };
  });
}
