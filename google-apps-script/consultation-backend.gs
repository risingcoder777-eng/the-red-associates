/**
 * ═══════════════════════════════════════════════════════════════════
 * THE RED ASSOCIATES — Unified Backend
 * Google Apps Script — Production (Timezone-Aware IST +05:30)
 * ═══════════════════════════════════════════════════════════════════
 *
 * This single script handles BOTH:
 *   1. Contact Form Enquiries  → "visitors details" sheet
 *   2. Consultation Bookings   → Google Calendar + "Bookings" sheet + Emails
 *
 * ─── CONFIGURATION ─────────────────────────────────────────────────
 */

var CALENDAR_ID = 'primary';                       // Your Google Calendar ID ('primary' for default calendar)
var FIRM_NOTIFICATION_EMAIL = 'risingcoder777@gmail.com';  // Firm admin email for booking alerts
var OFFICE_ADDRESS = 'Connaught Place, New Delhi - 110001';
var GOOGLE_MAPS_LINK = 'https://www.google.com/maps/search/?api=1&query=Connaught+Place+New+Delhi+110001';

/**
 * ─── BLOGS SHEET ───────────────────────────────────────────────────
 * Create a tab named "Blogs" in the same spreadsheet with columns:
 *   A: Medium URL  (required — the article link)
 *   B: Category    (e.g., "Corporate Law", "Litigation")
 *   C: Featured    (yes/true/1 to mark as featured, else leave blank)
 *   D: Custom Title (optional — override Medium's title)
 *   E: Custom Image URL (optional — override Medium's og:image)
 *   F: Custom Excerpt (optional — override Medium's og:description)
 * Row 1 is treated as the header and skipped.
 */
var BLOGS_SHEET_NAME = 'Blogs';

/**
 * ─── API KEY — Reject requests without valid key ───────────────────
 * Set this to match your APPS_SCRIPT_API_KEY in .env.local / Vercel env vars
 * Leave empty string to disable key checking (not recommended for production)
 */
var API_KEY = 'tra-secure-key-2026-change-this-in-production-abc123xyz789';

/**
 * Verify the API key from the request. Returns true if valid or if key checking is disabled.
 */
function verifyApiKey(e) {
  if (!API_KEY) return true; // Key checking disabled
  var params = e ? e.parameter : {};
  return params.apiKey === API_KEY;
}

/**
 * ─── CONSULTATION SETTINGS ─────────────────────────────────────────
 */
var CONSULTATION_SLOTS = [
  { display: '09:30 AM', hour: 9, minute: 30 },
  { display: '10:30 AM', hour: 10, minute: 30 },
  { display: '11:30 AM', hour: 11, minute: 30 },
  { display: '02:00 PM', hour: 14, minute: 0 },
  { display: '03:30 PM', hour: 15, minute: 30 },
  { display: '05:00 PM', hour: 17, minute: 0 }
];

var CONSULTATION_DURATION_MINUTES = 45;
var MAX_LOOKAHEAD_DAYS = 30;
var BUSINESS_DAYS = [1, 2, 3, 4, 5, 6]; // Mon=1 ... Sat=6 (Sunday=0 excluded)
var BOOKINGS_SHEET_NAME = 'Bookings';
var VISITORS_SHEET_NAME = 'visitors details';
var TIMEZONE_OFFSET = '+05:30'; // IST Timezone Offset


/* ════════════════════════════════════════════════════════════════════
 *  UTILITY
 * ════════════════════════════════════════════════════════════════════ */

function createJsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * HTML-encode user input to prevent XSS/HTML injection in emails.
 * Encodes: & < > " ' to their HTML entity equivalents.
 */
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parseSlotDate(dateStr, slotConfig) {
  var h = String(slotConfig.hour).padStart(2, '0');
  var m = String(slotConfig.minute).padStart(2, '0');
  var isoStr = dateStr + 'T' + h + ':' + m + ':00' + TIMEZONE_OFFSET;
  return new Date(isoStr);
}


/* ════════════════════════════════════════════════════════════════════
 *  doGet  — Calendar Availability (Consultation Flow)
 * ════════════════════════════════════════════════════════════════════ */

function doGet(e) {
  try {
    if (!verifyApiKey(e)) {
      return createJsonResponse({ error: 'Unauthorized. Invalid API key.' });
    }

    var params = e ? e.parameter : {};
    var action = params.action;

    if (action === 'availableDates') {
      var month = parseInt(params.month);
      var year  = parseInt(params.year);
      if (isNaN(month) || isNaN(year)) {
        return createJsonResponse({ error: 'Invalid month or year.' });
      }
      return handleGetAvailableDates(month, year);
    }

    if (action === 'availableSlots') {
      var date = params.date;
      if (!date) {
        return createJsonResponse({ error: 'Date parameter is required.' });
      }
      return handleGetAvailableSlots(date);
    }

    if (action === 'getBlogs') {
      return handleGetBlogs();
    }

    if (action === 'createBooking' || params.legalArea) {
      return handleCreateBooking(params);
    }

    return createJsonResponse({ error: 'Invalid action.' });
  } catch (err) {
    Logger.log('GET Error: ' + err.message);
    return createJsonResponse({ error: 'Unable to process request: ' + err.message });
  }
}


/* ════════════════════════════════════════════════════════════════════
 *  doPost — Handles both JSON body & query parameter submissions
 * ════════════════════════════════════════════════════════════════════ */

function doPost(e) {
  try {
    if (!verifyApiKey(e)) {
      return createJsonResponse({ status: 'error', message: 'Unauthorized. Invalid API key.' });
    }

    var params = e ? e.parameter : {};
    var action = params.action;
    var data = null;

    // Parse JSON body if available
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
        Logger.log('Parsed JSON body: ' + JSON.stringify(data));
      } catch (parseErr) {
        Logger.log('JSON parse error: ' + parseErr.message);
      }
    }

    // If no JSON body, use query params
    if (!data || Object.keys(data).length === 0) {
      data = params;
      Logger.log('Using query params: ' + JSON.stringify(params));
    }

    // IMPORTANT: Check action parameter first, then check for legalArea
    Logger.log('Action: ' + action + ', Has legalArea: ' + (data && data.legalArea ? 'YES' : 'NO'));
    
    if (action === 'createBooking' || (data && data.legalArea)) {
      Logger.log('Routing to handleCreateBooking');
      return handleCreateBooking(data);
    }

    Logger.log('Routing to handleContactEnquiry');
    return handleContactEnquiry(e, data);

  } catch (err) {
    Logger.log('POST Error: ' + err.message);
    return createJsonResponse({ status: 'error', message: err.toString() });
  }
}


/* ════════════════════════════════════════════════════════════════════
 *  CONTACT FORM ENQUIRY — Writes to "visitors details"
 * ════════════════════════════════════════════════════════════════════ */

function handleContactEnquiry(e, jsonBody) {
  var sheet = ensureSheet(VISITORS_SHEET_NAME);

  var data;
  if (jsonBody && (jsonBody.fullName || jsonBody.email)) {
    data = jsonBody;
  } else {
    data = e ? (e.parameter || {}) : {};
  }

  sheet.appendRow([
    new Date(),
    data.fullName || '',
    data.phone    || '',
    data.email    || '',
    data.subject  || '',
    data.area     || '',
    data.message  || ''
  ]);

  try {
    if (FIRM_NOTIFICATION_EMAIL && data.email) {
      var enquirySubject = '[NEW ENQUIRY] ' + escapeHtml(data.subject || 'General') + ' — ' + escapeHtml(data.fullName || 'Website Visitor');
      var enquiryHtml =
        '<div style="font-family: Arial, sans-serif; max-width: 600px; color: #1F2937;">' +
          '<h2 style="color: #B91C1C;">New Website Enquiry Received</h2>' +
          '<p><strong>Name:</strong> ' + escapeHtml(data.fullName || 'Not provided') + '</p>' +
          '<p><strong>Phone:</strong> ' + escapeHtml(data.phone || 'Not provided') + '</p>' +
          '<p><strong>Email:</strong> ' + escapeHtml(data.email || 'Not provided') + '</p>' +
          '<p><strong>Subject:</strong> ' + escapeHtml(data.subject || 'Not provided') + '</p>' +
          '<p><strong>Area of Need:</strong> ' + escapeHtml(data.area || 'Not specified') + '</p>' +
          '<p><strong>Message:</strong> ' + escapeHtml(data.message || 'None') + '</p>' +
          '<hr />' +
          '<p style="font-size: 12px; color: #9CA3AF;">Submitted from theredassociates.com contact form</p>' +
        '</div>';

      MailApp.sendEmail({
        to: FIRM_NOTIFICATION_EMAIL,
        subject: enquirySubject,
        htmlBody: enquiryHtml
      });
    }
  } catch (emailErr) {
    Logger.log('Enquiry email failed: ' + emailErr.message);
  }

  return createJsonResponse({ status: 'success' });
}


/* ════════════════════════════════════════════════════════════════════
 *  CONSULTATION BOOKING — Calendar + Sheets + Email
 * ════════════════════════════════════════════════════════════════════ */

function handleCreateBooking(data) {
  var required = ['legalArea', 'date', 'time', 'consultationMode', 'clientName', 'clientPhone', 'clientEmail'];
  for (var i = 0; i < required.length; i++) {
    if (!data[required[i]]) {
      return createJsonResponse({ success: false, error: 'Missing field: ' + required[i] });
    }
  }

  var calendar = CalendarApp.getCalendarById(CALENDAR_ID);
  if (!calendar) {
    return createJsonResponse({ success: false, error: 'Calendar not available.' });
  }

  var slotConfig = findSlotConfig(data.time);
  if (!slotConfig) {
    return createJsonResponse({ success: false, error: 'Invalid time slot.' });
  }

  // ISO Parsing forces exact IST (+05:30) date & time
  var slotStart = parseSlotDate(data.date, slotConfig);
  if (slotStart <= new Date()) {
    return createJsonResponse({ success: false, error: 'This time slot has already passed. Please choose a future slot.' });
  }

  var slotEnd = new Date(slotStart.getTime() + CONSULTATION_DURATION_MINUTES * 60 * 1000);

  var existingBooking = findExistingBooking(data.clientEmail, data.date, data.time);
  if (existingBooking) {
    return createJsonResponse({
      success: true,
      bookingId: existingBooking.bookingId,
      meetLink: existingBooking.meetLink || undefined
    });
  }

  var bookingId = generateBookingId(data.date);
  var eventTitle = 'The Red Associates — ' + escapeHtml(data.legalArea) + ' Consultation (' + escapeHtml(data.clientName) + ')';
  var eventDescription =
    'Booking ID: ' + bookingId + '\n' +
    'Legal Area: ' + data.legalArea + '\n' +
    'Client: ' + data.clientName + '\n' +
    'Phone: ' + data.clientPhone + '\n' +
    'Email: ' + data.clientEmail + '\n' +
    'Mode: ' + (data.consultationMode === 'online' ? 'Online (Google Meet)' : 'In-Person (Office Visit)') + '\n' +
    (data.consultationMode !== 'online' ? 'Directions: ' + GOOGLE_MAPS_LINK + '\n' : '') +
    (data.clientMessage ? 'Message: ' + data.clientMessage + '\n' : '') +
    '\nScheduled via theredassociates.com';

  var event;
  var meetLink = '';

  try {
    if (data.consultationMode === 'online') {
      // Create event first, then add Meet link via Advanced Calendar API
      event = calendar.createEvent(eventTitle, slotStart, slotEnd, {
        description: eventDescription,
        guests: data.clientEmail,
        sendInvites: false // Don't send invite yet — send after Meet link is added
      });

      try {
        var eventId = event.getId().replace('@google.com', '');
        // Use Calendar.Events.patch to add conferenceData with Meet
        var patchBody = {
          conferenceData: {
            createRequest: {
              requestId: bookingId + '-' + Date.now(),
              conferenceSolutionKey: { type: 'hangoutsMeet' }
            }
          }
        };
        var updatedEvent = Calendar.Events.patch(
          patchBody,
          CALENDAR_ID,
          eventId,
          { conferenceDataVersion: 1, sendUpdates: 'all' }
        );
        if (updatedEvent && updatedEvent.conferenceData && updatedEvent.conferenceData.entryPoints) {
          for (var j = 0; j < updatedEvent.conferenceData.entryPoints.length; j++) {
            if (updatedEvent.conferenceData.entryPoints[j].entryPointType === 'video') {
              meetLink = updatedEvent.conferenceData.entryPoints[j].uri;
              break;
            }
          }
        }
        // If Meet link found, also check hangoutLink field
        if (!meetLink && updatedEvent && updatedEvent.hangoutLink) {
          meetLink = updatedEvent.hangoutLink;
        }
      } catch (meetErr) {
        Logger.log('Google Meet generation error: ' + meetErr.message);
        // Fallback: check if calendar auto-added a Meet link
        try {
          var fallbackEvent = Calendar.Events.get(CALENDAR_ID, event.getId().replace('@google.com', ''));
          if (fallbackEvent && fallbackEvent.hangoutLink) {
            meetLink = fallbackEvent.hangoutLink;
          }
        } catch (fbErr) {
          Logger.log('Fallback Meet check failed: ' + fbErr.message);
        }
        meetLink = meetLink || '';
      }

    } else {
      // In-person: create event with location, no Meet link
      event = calendar.createEvent(eventTitle, slotStart, slotEnd, {
        description: eventDescription,
        location: OFFICE_ADDRESS,
        guests: data.clientEmail,
        sendInvites: false // Send after removing Meet link
      });

      // Remove auto-added Google Meet link for in-person bookings
      try {
        var inPersonEventId = event.getId().replace('@google.com', '');
        // Patch with empty conferenceData to remove auto-added Meet
        Calendar.Events.patch(
          { conferenceData: null },
          CALENDAR_ID,
          inPersonEventId,
          { conferenceDataVersion: 1, sendUpdates: 'all' }
        );
      } catch (removeErr) {
        Logger.log('Could not remove auto-added Meet link (non-critical): ' + removeErr.message);
        // Even if removal fails, still send invite
        try {
          Calendar.Events.patch(
            {},
            CALENDAR_ID,
            event.getId().replace('@google.com', ''),
            { sendUpdates: 'all' }
          );
        } catch (inviteErr) {
          Logger.log('Send invite fallback: ' + inviteErr.message);
        }
      }
    }
  } catch (calErr) {
    Logger.log('Calendar error: ' + calErr.message);
    return createJsonResponse({ success: false, error: 'Unable to create appointment.' });
  }

  var calendarEventId = event ? event.getId() : '';

  try {
    var sheet = ensureSheet(BOOKINGS_SHEET_NAME);
    sheet.appendRow([
      bookingId,
      data.legalArea,
      data.date,
      data.time,
      data.consultationMode,
      data.clientName,
      data.clientPhone,
      data.clientEmail,
      data.clientMessage || '',
      'confirmed',
      calendarEventId,
      meetLink,
      new Date().toISOString()
    ]);
  } catch (sheetErr) {
    Logger.log('Bookings sheet write failed: ' + sheetErr.message);
  }

  try {
    sendBookingEmails(data, bookingId, meetLink);
  } catch (emailErr) {
    Logger.log('Booking email error: ' + emailErr.message);
  }

  var result = { success: true, bookingId: bookingId };
  if (meetLink) result.meetLink = meetLink;
  return createJsonResponse(result);
}


/* ════════════════════════════════════════════════════════════════════
 *  AVAILABILITY — Available Dates
 * ════════════════════════════════════════════════════════════════════ */

function handleGetAvailableDates(month, year) {
  var calendar = CalendarApp.getCalendarById(CALENDAR_ID);
  if (!calendar) return createJsonResponse({ error: 'Calendar not found.' });

  var today = new Date();
  today.setHours(0, 0, 0, 0);

  var startDate = new Date(year, month - 1, 1);
  var endDate   = new Date(year, month, 0);

  if (startDate < today) startDate = new Date(today);

  var maxDate = new Date(today);
  maxDate.setDate(maxDate.getDate() + MAX_LOOKAHEAD_DAYS);
  if (endDate > maxDate) endDate = new Date(maxDate);

  var availableDates = [];
  var current = new Date(startDate);

  while (current <= endDate) {
    var dayOfWeek = current.getDay();
    if (BUSINESS_DAYS.indexOf(dayOfWeek) !== -1) {
      var hasAvailableSlot = false;
      for (var i = 0; i < CONSULTATION_SLOTS.length; i++) {
        var slot = CONSULTATION_SLOTS[i];
        var slotStart = parseSlotDate(formatDateString(current), slot);
        if (slotStart <= new Date()) continue;
        var slotEnd = new Date(slotStart.getTime() + CONSULTATION_DURATION_MINUTES * 60 * 1000);
        var events = calendar.getEvents(slotStart, slotEnd);
        if (events.length === 0) {
          hasAvailableSlot = true;
          break;
        }
      }
      if (hasAvailableSlot) {
        availableDates.push(formatDateString(current));
      }
    }
    current.setDate(current.getDate() + 1);
  }

  return createJsonResponse({ dates: availableDates });
}


/* ════════════════════════════════════════════════════════════════════
 *  AVAILABILITY — Available Time Slots for a Date
 * ════════════════════════════════════════════════════════════════════ */

function handleGetAvailableSlots(dateStr) {
  var calendar = CalendarApp.getCalendarById(CALENDAR_ID);
  if (!calendar) return createJsonResponse({ error: 'Calendar not found.' });

  var now = new Date();
  var slots = [];

  for (var i = 0; i < CONSULTATION_SLOTS.length; i++) {
    var slot = CONSULTATION_SLOTS[i];
    var slotStart = parseSlotDate(dateStr, slot);

    if (slotStart <= now) {
      slots.push({ time: slot.display, available: false });
      continue;
    }

    var slotEnd = new Date(slotStart.getTime() + CONSULTATION_DURATION_MINUTES * 60 * 1000);
    var events = calendar.getEvents(slotStart, slotEnd);
    slots.push({ time: slot.display, available: events.length === 0 });
  }

  return createJsonResponse({ slots: slots });
}


/* ════════════════════════════════════════════════════════════════════
 *  EMAIL NOTIFICATIONS — Client + Firm Admin
 * ════════════════════════════════════════════════════════════════════ */

function sendBookingEmails(data, bookingId, meetLink) {
  var isOnline = data.consultationMode === 'online';
  
  // Format date for display
  var dateParts = data.date.split('-');
  var dateObj = new Date(parseInt(dateParts[0]), parseInt(dateParts[1]) - 1, parseInt(dateParts[2]));
  var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var formattedDate = days[dateObj.getDay()] + ', ' + months[dateObj.getMonth()] + ' ' + dateObj.getDate() + ', ' + dateObj.getFullYear();

  // 1. Client Confirmation Email
  var clientSubject = 'Consultation Confirmed — ' + bookingId + ' | The Red Associates';
  var clientHtmlBody =
    '<div style="font-family: \'Segoe UI\', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1F2937; background-color: #F9FAFB;">' +
      '<div style="background: linear-gradient(135deg, #7F1D1D 0%, #991B1B 50%, #B91C1C 100%); padding: 40px 32px; text-align: center; border-radius: 12px 12px 0 0;">' +
        '<h1 style="color: #FFFFFF; margin: 0; font-size: 26px; font-weight: 700; letter-spacing: 0.5px;">The Red Associates</h1>' +
        '<p style="color: #FEE2E2; margin: 8px 0 0 0; font-size: 13px; text-transform: uppercase; letter-spacing: 1.5px;">Advocates &amp; Legal Consultants</p>' +
      '</div>' +
      '<div style="padding: 40px 32px; border: 1px solid #E5E7EB; border-top: none; border-radius: 0 0 12px 12px; background-color: #FFFFFF;">' +
        '<div style="text-align: center; margin-bottom: 28px;">' +
          '<div style="display: inline-block; background-color: #DCFCE7; border-radius: 50%; width: 56px; height: 56px; line-height: 56px; font-size: 24px; margin-bottom: 12px;">&#10003;</div>' +
          '<h2 style="margin: 0; font-size: 22px; color: #1F2937;">Consultation Confirmed</h2>' +
        '</div>' +
        '<p style="font-size: 15px; color: #4B5563; line-height: 1.6;">Dear <strong>' + escapeHtml(data.clientName) + '</strong>,</p>' +
        '<p style="font-size: 15px; color: #4B5563; line-height: 1.6;">Thank you for scheduling a consultation with The Red Associates. Your appointment details are confirmed below:</p>' +
        '<div style="background-color: #FAFAFA; border: 1px solid #E5E7EB; border-radius: 12px; padding: 24px; margin: 24px 0;">' +
          '<table style="width: 100%; border-collapse: collapse; font-size: 14px;">' +
            '<tr><td style="padding: 10px 0; color: #6B7280; border-bottom: 1px solid #F3F4F6;">Booking ID</td><td style="padding: 10px 0; font-weight: 700; text-align: right; color: #B91C1C; border-bottom: 1px solid #F3F4F6;">' + escapeHtml(bookingId) + '</td></tr>' +
            '<tr><td style="padding: 10px 0; color: #6B7280; border-bottom: 1px solid #F3F4F6;">Legal Area</td><td style="padding: 10px 0; font-weight: 600; text-align: right; color: #1F2937; border-bottom: 1px solid #F3F4F6;">' + escapeHtml(data.legalArea) + '</td></tr>' +
            '<tr><td style="padding: 10px 0; color: #6B7280; border-bottom: 1px solid #F3F4F6;">Date</td><td style="padding: 10px 0; font-weight: 600; text-align: right; color: #1F2937; border-bottom: 1px solid #F3F4F6;">' + escapeHtml(formattedDate) + '</td></tr>' +
            '<tr><td style="padding: 10px 0; color: #6B7280; border-bottom: 1px solid #F3F4F6;">Time</td><td style="padding: 10px 0; font-weight: 600; text-align: right; color: #1F2937; border-bottom: 1px solid #F3F4F6;">' + escapeHtml(data.time) + ' IST</td></tr>' +
            '<tr><td style="padding: 10px 0; color: #6B7280;">Mode</td><td style="padding: 10px 0; font-weight: 600; text-align: right; color: #1F2937;">' + (isOnline ? 'Online (Google Meet)' : 'In-Person (Office Visit)') + '</td></tr>' +
          '</table>' +
        '</div>' +
        (isOnline && meetLink ?
          '<div style="text-align: center; margin: 28px 0; padding: 24px; background: linear-gradient(135deg, #FEF2F2 0%, #FFF1F2 100%); border-radius: 12px; border: 1px solid #FECACA;">' +
            '<p style="margin: 0 0 4px 0; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #9CA3AF;">Your Meeting Link</p>' +
            '<p style="margin: 0 0 16px 0; font-size: 15px; font-weight: 700; color: #7F1D1D;">Google Meet Consultation</p>' +
            '<a href="' + meetLink + '" style="background-color: #B91C1C; color: #FFFFFF; padding: 14px 32px; text-decoration: none; border-radius: 8px; font-weight: 700; font-size: 14px; display: inline-block; letter-spacing: 0.3px;">Join Meeting</a>' +
            '<p style="font-size: 12px; color: #9CA3AF; margin: 14px 0 0 0; word-break: break-all;">' + meetLink + '</p>' +
          '</div>' :
          !isOnline ?
          '<div style="text-align: center; margin: 28px 0; padding: 24px; background: linear-gradient(135deg, #FEF2F2 0%, #FFF1F2 100%); border-radius: 12px; border: 1px solid #FECACA;">' +
            '<p style="margin: 0 0 4px 0; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #9CA3AF;">Your Appointment Location</p>' +
            '<p style="margin: 0 0 4px 0; font-size: 15px; font-weight: 700; color: #7F1D1D;">In-Person Office Visit</p>' +
            '<p style="margin: 0 0 16px 0; font-size: 14px; color: #4B5563;">' + OFFICE_ADDRESS + '</p>' +
            '<a href="' + GOOGLE_MAPS_LINK + '" style="background-color: #B91C1C; color: #FFFFFF; padding: 14px 32px; text-decoration: none; border-radius: 8px; font-weight: 700; font-size: 14px; display: inline-block; letter-spacing: 0.3px;">Get Directions &#8594;</a>' +
            '<p style="font-size: 12px; color: #9CA3AF; margin: 14px 0 0 0;">Please arrive 10 minutes before your scheduled time.</p>' +
          '</div>' : ''
        ) +
        '<p style="font-size: 14px; color: #6B7280; line-height: 1.6; margin-top: 24px;">Our legal team will review your matter and may reach out prior to the consultation for any additional information.</p>' +
        '<hr style="border: none; border-top: 1px solid #E5E7EB; margin: 32px 0;" />' +
        '<div style="text-align: center;">' +
          '<p style="font-size: 13px; font-weight: 600; color: #1F2937; margin: 0;">The Red Associates</p>' +
          '<p style="font-size: 12px; color: #9CA3AF; margin: 4px 0 0 0;">Advocates &amp; Legal Consultants &bull; Connaught Place, New Delhi</p>' +
          '<p style="font-size: 11px; color: #D1D5DB; margin: 8px 0 0 0;">This is an automated confirmation. Please do not reply to this email.</p>' +
        '</div>' +
      '</div>' +
    '</div>';

  MailApp.sendEmail({
    to: data.clientEmail,
    subject: clientSubject,
    htmlBody: clientHtmlBody
  });

  // 2. Firm Notification Email — Professional Card Design
  var firmEmail = FIRM_NOTIFICATION_EMAIL || Session.getActiveUser().getEmail();
  if (firmEmail) {
    var firmSubject = '[Consultation Booked] ' + escapeHtml(data.legalArea) + ' — ' + escapeHtml(data.clientName) + ' (' + bookingId + ')';
    var firmHtmlBody =
      '<div style="font-family: \'Segoe UI\', Arial, sans-serif; max-width: 640px; margin: 0 auto; background-color: #F3F4F6; padding: 32px;">' +
        
        // Header
        '<div style="background: linear-gradient(135deg, #7F1D1D 0%, #991B1B 50%, #B91C1C 100%); padding: 28px 32px; border-radius: 12px 12px 0 0; text-align: center;">' +
          '<h1 style="color: #FFFFFF; margin: 0; font-size: 22px; font-weight: 700;">The Red Associates</h1>' +
          '<p style="color: #FEE2E2; margin: 6px 0 0 0; font-size: 12px; text-transform: uppercase; letter-spacing: 1.5px;">New Consultation Booking</p>' +
        '</div>' +
        
        // Main Content
        '<div style="background-color: #FFFFFF; padding: 32px; border: 1px solid #E5E7EB; border-top: none;">' +
          
          // Booking ID Badge
          '<div style="text-align: center; margin-bottom: 28px;">' +
            '<span style="display: inline-block; background-color: #FEF2F2; color: #B91C1C; padding: 8px 20px; border-radius: 20px; font-size: 13px; font-weight: 700; border: 1px solid #FECACA;">' + bookingId + '</span>' +
          '</div>' +
          
          // Booking Details Card
          '<div style="background-color: #FAFAFA; border: 1px solid #E5E7EB; border-radius: 12px; overflow: hidden; margin-bottom: 24px;">' +
            '<div style="background-color: #1F2937; padding: 12px 20px;">' +
              '<p style="margin: 0; color: #FFFFFF; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;">Booking Details</p>' +
            '</div>' +
            '<div style="padding: 20px;">' +
              '<table style="width: 100%; border-collapse: collapse; font-size: 14px;">' +
                '<tr><td style="padding: 10px 0; color: #6B7280; border-bottom: 1px solid #F3F4F6; width: 130px;">Legal Area</td><td style="padding: 10px 0; font-weight: 600; color: #1F2937; border-bottom: 1px solid #F3F4F6;">' + escapeHtml(data.legalArea) + '</td></tr>' +
                '<tr><td style="padding: 10px 0; color: #6B7280; border-bottom: 1px solid #F3F4F6;">Date</td><td style="padding: 10px 0; font-weight: 600; color: #1F2937; border-bottom: 1px solid #F3F4F6;">' + escapeHtml(formattedDate) + '</td></tr>' +
                '<tr><td style="padding: 10px 0; color: #6B7280; border-bottom: 1px solid #F3F4F6;">Time</td><td style="padding: 10px 0; font-weight: 600; color: #1F2937; border-bottom: 1px solid #F3F4F6;">' + escapeHtml(data.time) + ' IST</td></tr>' +
                '<tr><td style="padding: 10px 0; color: #6B7280;">Mode</td><td style="padding: 10px 0; font-weight: 600; color: #1F2937;">' + (isOnline ? 'Online (Google Meet)' : 'In-Person (Office Visit)') + '</td></tr>' +
              '</table>' +
            '</div>' +
          '</div>' +
          
          // Google Meet Link (if online)
          (isOnline && meetLink ?
            '<div style="background: linear-gradient(135deg, #EFF6FF 0%, #F0F9FF 100%); border: 1px solid #BFDBFE; border-radius: 12px; padding: 16px 20px; margin-bottom: 24px; text-align: center;">' +
              '<p style="margin: 0 0 4px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #6B7280;">Meeting Link</p>' +
              '<a href="' + meetLink + '" style="font-size: 14px; color: #1D4ED8; font-weight: 600; text-decoration: none;">' + meetLink + '</a>' +
            '</div>' : '') +
          
          // Client Information Card
          '<div style="background-color: #FAFAFA; border: 1px solid #E5E7EB; border-radius: 12px; overflow: hidden; margin-bottom: 24px;">' +
            '<div style="background-color: #1F2937; padding: 12px 20px;">' +
              '<p style="margin: 0; color: #FFFFFF; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;">Client Information</p>' +
            '</div>' +
            '<div style="padding: 20px;">' +
              '<table style="width: 100%; border-collapse: collapse; font-size: 14px;">' +
                '<tr><td style="padding: 10px 0; color: #6B7280; border-bottom: 1px solid #F3F4F6; width: 130px;">Name</td><td style="padding: 10px 0; font-weight: 600; color: #1F2937; border-bottom: 1px solid #F3F4F6;">' + escapeHtml(data.clientName) + '</td></tr>' +
                '<tr><td style="padding: 10px 0; color: #6B7280; border-bottom: 1px solid #F3F4F6;">Phone</td><td style="padding: 10px 0; color: #1F2937; border-bottom: 1px solid #F3F4F6;"><a href="tel:' + escapeHtml(data.clientPhone) + '" style="color: #1D4ED8; text-decoration: none;">' + escapeHtml(data.clientPhone) + '</a></td></tr>' +
                '<tr><td style="padding: 10px 0; color: #6B7280; border-bottom: 1px solid #F3F4F6;">Email</td><td style="padding: 10px 0; color: #1F2937; border-bottom: 1px solid #F3F4F6;"><a href="mailto:' + escapeHtml(data.clientEmail) + '" style="color: #1D4ED8; text-decoration: none;">' + escapeHtml(data.clientEmail) + '</a></td></tr>' +
                '<tr><td style="padding: 10px 0; color: #6B7280;">Message</td><td style="padding: 10px 0; color: #1F2937;">' + (data.clientMessage ? escapeHtml(data.clientMessage) : '<span style="color: #9CA3AF; font-style: italic;">No message provided</span>') + '</td></tr>' +
              '</table>' +
            '</div>' +
          '</div>' +
          
        '</div>' +
        
        // Footer
        '<div style="padding: 20px 32px; border: 1px solid #E5E7EB; border-top: none; border-radius: 0 0 12px 12px; background-color: #FAFAFA; text-align: center;">' +
          '<p style="margin: 0; font-size: 12px; color: #6B7280;">This is an automated notification from <strong>The Red Associates</strong> booking system.</p>' +
          '<p style="margin: 4px 0 0 0; font-size: 11px; color: #9CA3AF;">Connaught Place, New Delhi - 110001</p>' +
        '</div>' +
        
      '</div>';

    MailApp.sendEmail({
      to: firmEmail,
      subject: firmSubject,
      htmlBody: firmHtmlBody
    });
  }
}


/* ════════════════════════════════════════════════════════════════════
 *  HELPER FUNCTIONS
 * ════════════════════════════════════════════════════════════════════ */

function formatDateString(date) {
  var y = date.getFullYear();
  var m = String(date.getMonth() + 1).padStart(2, '0');
  var d = String(date.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + d;
}

function findSlotConfig(displayTime) {
  for (var i = 0; i < CONSULTATION_SLOTS.length; i++) {
    if (CONSULTATION_SLOTS[i].display === displayTime) return CONSULTATION_SLOTS[i];
  }
  return null;
}

function generateBookingId(dateStr) {
  var datePart = dateStr.replace(/-/g, '');
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(BOOKINGS_SHEET_NAME);
    if (!sheet || sheet.getLastRow() <= 1) return 'TRA-' + datePart + '-001';
    var data = sheet.getDataRange().getDisplayValues();
    var count = 0;
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][2]).trim() === dateStr) count++;
    }
    return 'TRA-' + datePart + '-' + String(count + 1).padStart(3, '0');
  } catch (e) {
    return 'TRA-' + datePart + '-001';
  }
}

function findExistingBooking(email, date, time) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(BOOKINGS_SHEET_NAME);
    if (!sheet || sheet.getLastRow() <= 1) return null;
    var data = sheet.getDataRange().getDisplayValues();
    for (var i = 1; i < data.length; i++) {
      var row = data[i];
      var rowEmail = String(row[7]).trim().toLowerCase();
      var rowDate = String(row[2]).trim();
      var rowTime = String(row[3]).trim();
      if (rowEmail === String(email).trim().toLowerCase() && rowDate === date && rowTime === time) {
        return { bookingId: String(row[0]), meetLink: String(row[12] || '') };
      }
    }
    return null;
  } catch (e) {
    return null;
  }
}

function testAvailability() {
  var e = { parameter: { action: 'availableDates', month: '9', year: '2026' } };
  var result = doGet(e);
  Logger.log(result.getContent());
}



/* ════════════════════════════════════════════════════════════════════
 *  BLOGS — Read from "Blogs" sheet
 *  Columns: A=Medium URL, B=Category, C=Featured, D=Title,
 *           E=Image URL, F=Excerpt, G=Published Date
 *  Row 1 is treated as a header and skipped.
 * ════════════════════════════════════════════════════════════════════ */

function handleGetBlogs() {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(BLOGS_SHEET_NAME);

    // Auto-create the Blogs sheet with headers if it doesn't exist yet
    if (!sheet) {
      sheet = ensureSheet(BLOGS_SHEET_NAME);
    }

    var lastRow = sheet.getLastRow();
    if (lastRow < 2) {
      return createJsonResponse({ blogs: [] });
    }

    // Read from row 2 (skip header). Get columns A through G.
    var values = sheet.getRange(2, 1, lastRow - 1, 7).getValues();
    var blogs = [];

    for (var i = 0; i < values.length; i++) {
      var row = values[i];
      var url = row[0] ? String(row[0]).trim() : '';
      if (!url) continue; // Skip empty rows

      var category = row[1] ? String(row[1]).trim() : 'General';
      var featuredCell = row[2] ? String(row[2]).trim().toLowerCase() : '';
      var featured = featuredCell === 'yes' || featuredCell === 'true' || featuredCell === '1';
      var customTitle = row[3] ? String(row[3]).trim() : '';
      var customImage = row[4] ? String(row[4]).trim() : '';
      var customExcerpt = row[5] ? String(row[5]).trim() : '';
      var publishedDate = row[6] ? formatBlogDate(row[6]) : '';

      blogs.push({
        id: 'blog-' + (i + 1),
        url: url,
        category: category,
        featured: featured,
        customTitle: customTitle || null,
        customImage: customImage || null,
        customExcerpt: customExcerpt || null,
        publishedDate: publishedDate || null,
      });
    }

    return createJsonResponse({ blogs: blogs });
  } catch (err) {
    Logger.log('handleGetBlogs error: ' + err.message);
    return createJsonResponse({ blogs: [], error: err.message });
  }
}

function formatBlogDate(value) {
  if (value instanceof Date) {
    var months = ['January', 'February', 'March', 'April', 'May', 'June',
                  'July', 'August', 'September', 'October', 'November', 'December'];
    return months[value.getMonth()] + ' ' + value.getDate() + ', ' + value.getFullYear();
  }
  return String(value).trim();
}


/* ════════════════════════════════════════════════════════════════════
 *  SHEET AUTO-SETUP — Creates any missing sheet with styled headers.
 *  Existing sheets are never modified.
 * ════════════════════════════════════════════════════════════════════ */

/**
 * Schema for every sheet used by the app.
 * Each entry: { headers: [...], widths: [...], note: '...' }
 */
var SHEET_SCHEMAS = {
  'visitors details': {
    headers: [
      'Timestamp',
      'Full Name',
      'Phone',
      'Email',
      'Subject',
      'Area of Legal Need',
      'Message',
    ],
    widths: [180, 200, 160, 240, 220, 200, 380],
    note:
      'CONTACT FORM ENQUIRIES\n' +
      '─────────────────────\n' +
      'This sheet is written to automatically by the website contact form.\n' +
      'Do not delete the header row or rename the sheet.',
  },
  'Bookings': {
    headers: [
      'Booking ID',
      'Legal Area',
      'Date',
      'Time',
      'Consultation Mode',
      'Client Name',
      'Client Phone',
      'Client Email',
      'Client Message',
      'Status',
      'Calendar Event ID',
      'Meet Link',
      'Created At',
    ],
    widths: [160, 180, 120, 120, 160, 180, 160, 240, 280, 120, 240, 240, 180],
    note:
      'CONSULTATION BOOKINGS\n' +
      '────────────────────\n' +
      'This sheet is written to automatically when a client books a consultation.\n' +
      'Do not delete the header row or rename the sheet.',
  },
  'Blogs': {
    headers: [
      'Medium URL',
      'Category',
      'Featured (yes/no)',
      'Custom Title (optional)',
      'Custom Image URL (optional)',
      'Custom Excerpt (optional)',
      'Published Date (optional)',
    ],
    widths: [320, 160, 130, 240, 240, 280, 160],
    note:
      'HOW TO USE\n' +
      '─────────────\n' +
      'Only Medium URL (col A) and Category (col B) are required.\n' +
      'Set "Featured" to "yes" for the top featured card.\n' +
      'Leave columns D-G blank to auto-fetch title/image/excerpt from Medium.\n' +
      'Fill columns D-G only if you want to override the auto-fetched data.\n' +
      'New rows appear on the website within 10 minutes.',
  },
};

/**
 * Returns the sheet with the given name. If it doesn't exist yet,
 * creates it with styled headers from SHEET_SCHEMAS. Existing sheets
 * are returned as-is — never modified.
 */
function ensureSheet(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(name);
  if (sheet) return sheet;

  var schema = SHEET_SCHEMAS[name];
  if (!schema) {
    // Unknown sheet name — just create an empty sheet
    return ss.insertSheet(name);
  }

  sheet = ss.insertSheet(name);

  // Header row values
  sheet.getRange(1, 1, 1, schema.headers.length).setValues([schema.headers]);

  // Header styling — burgundy background, white bold text
  var headerRange = sheet.getRange(1, 1, 1, schema.headers.length);
  headerRange.setBackground('#7F1D1D');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontWeight('bold');
  headerRange.setFontSize(11);
  headerRange.setHorizontalAlignment('left');
  headerRange.setVerticalAlignment('middle');

  // Freeze header + set row height
  sheet.setFrozenRows(1);
  sheet.setRowHeight(1, 40);

  // Column widths
  if (schema.widths) {
    for (var i = 0; i < schema.widths.length; i++) {
      sheet.setColumnWidth(i + 1, schema.widths[i]);
    }
  }

  // Helper note on cell A1
  if (schema.note) {
    sheet.getRange('A1').setNote(schema.note);
  }

  Logger.log('Created sheet: ' + name);
  return sheet;
}

/**
 * Manually run this once (or trigger via the Apps Script editor)
 * to create ALL required sheets in one go.
 * Safe to run repeatedly — existing sheets are skipped.
 */
function setupAllSheets() {
  var names = Object.keys(SHEET_SCHEMAS);
  var created = [];
  for (var i = 0; i < names.length; i++) {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var existed = ss.getSheetByName(names[i]) !== null;
    ensureSheet(names[i]);
    created.push(names[i] + (existed ? ' (already existed — skipped)' : ' (created)'));
  }
  Logger.log('Setup complete:\n' + created.join('\n'));
  return created;
}
