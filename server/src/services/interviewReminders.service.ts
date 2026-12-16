import type { SupabaseClient } from '@supabase/supabase-js';
import {
  planReminderChanges,
  planReminders,
  type InterviewSchedule,
  type PlannedReminder,
} from '../lib/reminders/interviewReminders.js';
import type { InterviewResponse } from '../types/api.js';

const toSchedule = (interview: InterviewResponse): InterviewSchedule => ({
  scheduledAt: interview.scheduledAt,
  round: interview.round,
  companyName: interview.application.company.name,
  result: interview.result,
});

async function insertReminders(
  supabase: SupabaseClient,
  userId: string,
  interview: InterviewResponse,
  reminders: PlannedReminder[],
): Promise<void> {
  if (reminders.length === 0) return;
  const { error } = await supabase.from('reminders').insert(
    reminders.map((reminder) => ({
      user_id: userId,
      application_id: interview.applicationId,
      interview_id: interview.id,
      type: 'interview',
      title: reminder.title,
      remind_at: reminder.remindAt,
    })),
  );
  if (error) throw new Error(error.message);
}

// The interview is already saved at this point, so a reminder failure is logged instead of
// failing the request (a retry would create the interview twice).
async function logFailure(work: () => Promise<void>): Promise<void> {
  try {
    await work();
  } catch (error) {
    console.error('Automatic interview reminders failed:', error);
  }
}

export const addInterviewReminders = (supabase: SupabaseClient, userId: string, interview: InterviewResponse) =>
  logFailure(() => insertReminders(supabase, userId, interview, planReminders(toSchedule(interview))));

export const syncInterviewReminders = (
  supabase: SupabaseClient,
  userId: string,
  before: InterviewResponse,
  after: InterviewResponse,
) =>
  logFailure(async () => {
    const { data, error } = await supabase
      .from('reminders')
      .select('id, title, remind_at')
      .eq('interview_id', after.id)
      .eq('is_completed', false)
      .returns<{ id: string; title: string; remind_at: string }[]>();
    if (error) throw new Error(error.message);

    const { removeIds, add } = planReminderChanges(
      toSchedule(before),
      toSchedule(after),
      data.map((row) => ({ id: row.id, title: row.title, remindAt: row.remind_at })),
    );
    if (removeIds.length > 0) {
      const { error: deleteError } = await supabase.from('reminders').delete().in('id', removeIds);
      if (deleteError) throw new Error(deleteError.message);
    }
    await insertReminders(supabase, userId, after, add);
  });
