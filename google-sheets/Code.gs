/**
 * ISFD — Google Sheets data collector
 * ===================================
 * Two jobs in one web app:
 *   1. Lead collector — booking requests and contact-form messages are appended
 *      to the "Leads" sheet of the linked spreadsheet.
 *   2. Certificate registry — the ISFD desktop software pushes every generated
 *      certificate here ("Certificates" sheet), and the website /verifier page
 *      reads it back by certificate number so employers can check authenticity.
 *
 * SETUP (2 minutes):
 * 1. Open your spreadsheet in the browser:
 *    https://docs.google.com/spreadsheets/d/16NjYxTRHgkJe83MtwF7jGuazxjGhKcRnDZH3ndFVKWQ
 * 2. Menu: Extensions → Apps Script (a new tab opens with this editor).
 * 3. Replace the default code with this file and save (Ctrl+S).
 * 4. Click Deploy → Manage deployments → Edit the existing deployment →
 *    Version: "New version" → Deploy.
 * 5. Copy the Web app URL (https://script.google.com/macros/s/.../exec)
 *    and paste it into:
 *      - website  : src/config.js → SHEET_URL
 *      - software : Paramètres → Documents → "URL de synchronisation des certificats"
 */

// Paste your spreadsheet ID here (open the spreadsheet → the ID is in the URL
// between /d/ and /edit). Using openById() makes this work even when the script
// is deployed as a standalone web app, where getActiveSpreadsheet() returns null.
var SPREADSHEET_ID = '16NjYxTRHgkJe83MtwF7jGuazxjGhKcRnDZH3ndFVKWQ';

var LEAD_HEADERS = [
  'Timestamp',
  'Type',
  'Full Name',
  'Phone',
  'Email',
  'Course',
  'Preferred Start Date',
  'Notes / Message',
  'Subject',
  'Message body',
];

var CERT_HEADERS = [
  'Timestamp',
  'Certificate Number',
  'Verify Token',
  'Status',
  'Student Full Name',
  'Student Matricule',
  'Date of Birth',
  'Place of Birth',
  'Formation Title',
  'Duration Days',
  'Total Hours',
  'Session Start',
  'Session End',
  'Issue Date',
  'Template',
  'Notes',
];

function getSheet() {
  return SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet();
}

function getCertSheet() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sheet = ss.getSheetByName('Certificates');
  if (!sheet) {
    sheet = ss.insertSheet('Certificates');
    sheet.appendRow(CERT_HEADERS);
    sheet.getRange(1, 1, 1, CERT_HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

function doGet(e) {
  var params = (e && e.parameter) || {};
  if (params.code) {
    return verifyCertificate(String(params.code).trim());
  }
  return ContentService
    .createTextOutput('ISFD lead collector and certificate verifier is running.')
    .setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  var data = {};
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    data = { raw: e.postData.contents };
  }

  if (data.type === 'certificate') {
    return appendCertificate(data);
  }

  var sheet = getSheet();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(LEAD_HEADERS);
  }
  sheet.appendRow([
    new Date(),
    data.type || '',
    data.name || '',
    data.phone || '',
    data.email || '',
    data.course || '',
    data.startDate || '',
    data.notes || '',
    data.subject || '',
    data.message || '',
  ]);

  return json({ ok: true });
}

// ---------- Certificate registry ----------

function appendCertificate(data) {
  var sheet = getCertSheet();
  var lastRow = sheet.getLastRow();
  var number = String(data.certificateNumber || '').trim();

  // Idempotent: if this certificate number already exists, skip (update nothing).
  if (number && lastRow >= 2) {
    var existing = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
    for (var i = 0; i < existing.length; i++) {
      if (String(existing[i][0]).trim() === number) {
        return json({ ok: true, duplicated: true });
      }
    }
  }

  sheet.appendRow([
    new Date(),
    number,
    data.verifyToken || '',
    data.status || 'active',
    data.studentName || '',
    data.studentMatricule || '',
    data.dateOfBirth || '',
    data.placeOfBirth || '',
    data.formationTitle || '',
    data.durationDays || '',
    data.totalHours || '',
    data.sessionStart || '',
    data.sessionEnd || '',
    data.issueDate || '',
    data.template || 'certificat_formation',
    data.notes || '',
  ]);
  return json({ ok: true });
}

function verifyCertificate(code) {
  var sheet = getCertSheet();
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return json({ ok: false, error: 'NOT_FOUND' });
  }
  var values = sheet.getRange(1, 1, lastRow, CERT_HEADERS.length).getValues();
  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    if (String(row[1]).trim() === code) {
      var status = String(row[3] || 'active').toLowerCase();
      if (status === 'revoked' || status === 'annule' || status === 'revoked_invalid') {
        return json({ ok: false, error: 'REVOKED', certificate: rowToObject(row) });
      }
      return json({ ok: true, certificate: rowToObject(row) });
    }
  }
  return json({ ok: false, error: 'NOT_FOUND' });
}

function rowToObject(row) {
  var keys = ['timestamp', 'certificateNumber', 'verifyToken', 'status', 'studentName',
    'studentMatricule', 'dateOfBirth', 'placeOfBirth', 'formationTitle', 'durationDays',
    'totalHours', 'sessionStart', 'sessionEnd', 'issueDate', 'template', 'notes'];
  var obj = {};
  for (var i = 0; i < keys.length; i++) obj[keys[i]] = fmtCell(row[i]);
  return obj;
}

// Normalise cell values: dates are returned by the sheet as Date objects with a
// timezone offset; format them back to the plain yyyy-MM-dd the software sent.
function fmtCell(value) {
  if (value instanceof Date) {
    return Utilities.formatDate(value, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  }
  return value;
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
