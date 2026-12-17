import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildReminderEmail } from './reminderEmail.js';

describe('buildReminderEmail', () => {
  it('links to the reminders page and includes the notes', () => {
    const email = buildReminderEmail({ title: 'Interview in 1 hour: Infosys', notes: 'Bring ID', appUrl: 'https://app.example/' });
    assert.equal(email.subject, 'Reminder: Interview in 1 hour: Infosys');
    assert.match(email.text, /Bring ID/);
    assert.match(email.html, /href="https:\/\/app\.example\/reminders"/);
  });

  it('escapes user text in the HTML version', () => {
    const email = buildReminderEmail({ title: '<script>x</script>', notes: '"a" & b', appUrl: 'https://app.example' });
    assert.doesNotMatch(email.html, /<script>/);
    assert.match(email.html, /&lt;script&gt;/);
    assert.match(email.html, /&quot;a&quot; &amp; b/);
  });

  it('keeps the subject on one line', () => {
    assert.equal(buildReminderEmail({ title: 'a\nb', notes: null, appUrl: '' }).subject, 'Reminder: a b');
  });
});
