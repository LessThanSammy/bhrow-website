/**
 * BHROW Website — Contact Form Backend (Google Apps Script Web App)
 *
 * Setup:
 * 1. Create a Google Sheet with a tab named "Contact_Submissions"
 *    (Columns: Timestamp, Name, Email, Topic, Message)
 * 2. Extensions -> Apps Script -> paste this file
 * 3. Deploy -> New deployment -> Web app
 *    - Execute as: Me (webmaster@bhrow.com)
 *    - Who has access: Anyone
 * 4. Copy the Web App URL into Site_Config -> contact_apps_script_url
 */

const RECIPIENT_EMAIL = 'info@bhrow.com';
const LOG_TAB_NAME = 'Contact_Submissions';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || '{}');

    // Honeypot spam check (hidden field "website" must stay empty)
    if (data.website && String(data.website).trim() !== '') {
      return jsonResponse({ ok: true });
    }

    const name = String(data.name || '').trim();
    const email = String(data.email || '').trim();
    const topic = String(data.topic || 'General').trim();
    const message = String(data.message || '').trim();

    if (!name || !email || !message) {
      return jsonResponse({ ok: false, error: 'Missing required fields.' });
    }

    // 1. Log to Google Sheet
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(LOG_TAB_NAME) || ss.insertSheet(LOG_TAB_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Name', 'Email', 'Topic', 'Message']);
    }
    sheet.appendRow([new Date(), name, email, topic, message]);

    // 2. Email club inbox
    MailApp.sendEmail({
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: '[BHROW Website Inquiry] ' + topic + ' — ' + name,
      body:
        'New inquiry from bhrow.com/contact:\n\n' +
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        'Topic: ' + topic + '\n\n' +
        'Message:\n' + message + '\n',
    });

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  }
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
