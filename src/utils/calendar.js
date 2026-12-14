/**
 * Generates and downloads a standards-compliant .ics calendar invite
 * for Saraswati Puja 2026 (Bani Archana 1432) at Officers Club Dhaka.
 */
export function downloadPujaCalendar() {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Officers Club Dhaka//Saraswati Puja 2026//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:saraswati-puja-2026-ocd@ocd.org.bd',
    'DTSTAMP:20260101T000000Z',
    'DTSTART:20260123T013000Z',
    'DTEND:20260123T160000Z',
    'SUMMARY:Saraswati Puja 2026 (Bani Archana 1432) - Officers Club Dhaka',
    'DESCRIPTION:Shukla Panchami (09 Magh 1432)\\nPuja Commencement: 7:30 AM\\nPushpanjali & Hatey Khori: 9:30 AM\\nCeremonial Lamp Lighting: 9:50 AM\\nDiscussion Session: 10:00 AM\\nPrasad Distribution: 11:30 AM\\nSpecial Cultural Program: 6:30 PM\\nEvening Refreshments: 7:30 PM - 10:00 PM\\n\\nNote: Collect complimentary cultural program coupons from Officers Club Office between 18-22 Jan 2026.',
    'LOCATION:Officers Club Dhaka, 26 Baily Road, Ramna, Dhaka-1000, Bangladesh',
    'URL:https://ocd.org.bd/',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Saraswati-Puja-2026-Officers-Club-Dhaka.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
