export interface ReminderEmailInput {
  title: string;
  notes: string | null;
  appUrl: string;
}

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c);

// Titles and notes are typed by users, so the HTML version escapes them.
export function buildReminderEmail({ title, notes, appUrl }: ReminderEmailInput) {
  const link = `${appUrl.replace(/\/+$/, '')}/reminders`;
  const subject = `Reminder: ${title}`.replace(/\s+/g, ' ').slice(0, 200);
  const text = [title, notes, `Open your reminders: ${link}`, 'Turn these emails off in JobTrack AI → Settings.']
    .filter(Boolean)
    .join('\n\n');
  const html = [
    `<p style="font-size:16px;font-weight:600">${escapeHtml(title)}</p>`,
    notes ? `<p style="white-space:pre-line">${escapeHtml(notes)}</p>` : '',
    `<p><a href="${escapeHtml(link)}">Open your reminders</a></p>`,
    '<p style="color:#6b7280;font-size:12px">Turn these emails off in JobTrack AI → Settings.</p>',
  ].join('');
  return { subject, text, html };
}
