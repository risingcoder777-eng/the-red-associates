/**
 * ════════════════════════════════════════════════════════════════
 * TEST FUNCTION — Run this ONCE from the Apps Script editor
 * to trigger ALL required authorization prompts.
 * 
 * After running, check the Execution Log at the bottom.
 * ════════════════════════════════════════════════════════════════
 */
function testAllServices() {
  var results = [];

  // 1. Test Spreadsheet Access
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    results.push('✅ Spreadsheet: ' + ss.getName());
  } catch (e) {
    results.push('❌ Spreadsheet: ' + e.message);
  }

  // 2. Test Calendar Access
  try {
    var calendar = CalendarApp.getCalendarById('primary');
    if (calendar) {
      results.push('✅ Calendar: ' + calendar.getName());
      
      // Test creating and immediately deleting an event
      var now = new Date();
      var testStart = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000); // 7 days from now
      testStart.setHours(10, 0, 0, 0);
      var testEnd = new Date(testStart.getTime() + 30 * 60 * 1000); // 30 min
      
      var testEvent = calendar.createEvent('TEST - DELETE ME', testStart, testEnd, {
        description: 'Automated test from The Red Associates backend. Safe to delete.'
      });
      results.push('✅ Calendar Event Created: ' + testEvent.getId());
      
      // Delete the test event
      testEvent.deleteEvent();
      results.push('✅ Calendar Event Deleted (cleanup)');
    } else {
      results.push('❌ Calendar: getCalendarById returned null');
    }
  } catch (e) {
    results.push('❌ Calendar: ' + e.message);
  }

  // 3. Test Calendar Advanced Service (for Google Meet)
  try {
    var calList = Calendar.CalendarList.list();
    results.push('✅ Calendar Advanced Service: Found ' + calList.items.length + ' calendars');
  } catch (e) {
    results.push('❌ Calendar Advanced Service: ' + e.message);
    results.push('   → Go to Services (+) → Add Google Calendar API');
  }

  // 4. Test Mail Access
  try {
    var remaining = MailApp.getRemainingDailyQuota();
    results.push('✅ MailApp: ' + remaining + ' emails remaining today');
    
    // Send a real test email to yourself
    var userEmail = Session.getActiveUser().getEmail();
    if (userEmail) {
      MailApp.sendEmail({
        to: userEmail,
        subject: 'Test Email — The Red Associates Backend',
        htmlBody: '<h2 style="color: #B91C1C;">Email Service Working!</h2><p>This confirms your Apps Script can send emails.</p>'
      });
      results.push('✅ Test email sent to: ' + userEmail);
    }
  } catch (e) {
    results.push('❌ MailApp: ' + e.message);
  }

  // 5. Test doGet simulation
  try {
    var fakeEvent = { parameter: { action: 'availableDates', month: String(new Date().getMonth() + 1), year: String(new Date().getFullYear()) } };
    var getResult = doGet(fakeEvent);
    var getContent = getResult.getContent();
    var parsed = JSON.parse(getContent);
    if (parsed.dates) {
      results.push('✅ doGet availableDates: Found ' + parsed.dates.length + ' available dates');
    } else if (parsed.error) {
      results.push('❌ doGet availableDates: ' + parsed.error);
    }
  } catch (e) {
    results.push('❌ doGet test: ' + e.message);
  }

  // Print all results
  Logger.log('\n═══════════════════════════════════════');
  Logger.log('  THE RED ASSOCIATES — SERVICE TEST');
  Logger.log('═══════════════════════════════════════');
  for (var i = 0; i < results.length; i++) {
    Logger.log(results[i]);
  }
  Logger.log('═══════════════════════════════════════\n');
}
