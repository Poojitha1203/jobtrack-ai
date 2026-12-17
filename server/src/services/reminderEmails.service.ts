import { env } from '../config/env.js';
import { getAdminClient } from '../lib/supabase.js';
import { buildReminderEmail } from '../lib/email/reminderEmail.js';
import { EmailSendError, sendEmail } from '../lib/email/resend.js';
import { HttpError } from '../utils/HttpError.js';

const MAX_PER_RUN = 10;
// Only recently due reminders are emailed, so turning emails on never sends a pile of old ones.
const LOOKBACK_MS = 24 * 60 * 60 * 1000;
// Resend's free plan allows about 2 requests per second.
const GAP_MS = 600;

interface DueReminder {
  id: string;
  title: string;
  notes: string | null;
  profile: { email: string };
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function sendDueReminderEmails(now: Date = new Date()) {
  if (!env.resendApiKey) throw new HttpError(503, 'Email is not configured: set RESEND_API_KEY');
  const admin = getAdminClient();

  const { data: due, error } = await admin
    .from('reminders')
    .select('id, title, notes, profile:profiles!inner(email)')
    .eq('profile.email_reminders', true)
    .eq('is_completed', false)
    .is('email_sent_at', null)
    .lte('remind_at', now.toISOString())
    .gte('remind_at', new Date(now.getTime() - LOOKBACK_MS).toISOString())
    .order('remind_at', { ascending: true })
    .limit(MAX_PER_RUN)
    .returns<DueReminder[]>();
  if (error) throw new Error(`Failed to load due reminders: ${error.message}`);
  if (due.length === 0) return { sent: 0, failed: 0 };

  // Claim them first, so two overlapping runs can't email the same reminder.
  const { data: claimed, error: claimError } = await admin
    .from('reminders')
    .update({ email_sent_at: now.toISOString() })
    .in('id', due.map((r) => r.id))
    .is('email_sent_at', null)
    .select('id');
  if (claimError) throw new Error(`Failed to claim reminders: ${claimError.message}`);
  const claimedIds = new Set(claimed.map((r) => r.id));

  let sent = 0;
  let failed = 0;
  for (const reminder of due.filter((r) => claimedIds.has(r.id))) {
    if (sent + failed > 0) await wait(GAP_MS);
    try {
      await sendEmail(env.resendApiKey, {
        from: env.emailFrom,
        to: reminder.profile.email,
        ...buildReminderEmail({ title: reminder.title, notes: reminder.notes, appUrl: env.clientOrigins[0] ?? '' }),
      });
      sent += 1;
    } catch (sendError) {
      failed += 1;
      console.error(`Reminder email ${reminder.id} failed:`, sendError);
      // Temporary failures are released for the next run; permanent ones are not retried.
      if (sendError instanceof EmailSendError && sendError.retryable) {
        await admin.from('reminders').update({ email_sent_at: null }).eq('id', reminder.id);
      }
    }
  }
  return { sent, failed };
}
