import type { InterviewResult } from '../../constants/interview.js';

const HOUR_MS = 60 * 60 * 1000;
const MAX_TITLE_LENGTH = 150;

const OFFSETS = [
  { prefix: 'Interview in 1 day: ', beforeMs: 24 * HOUR_MS },
  { prefix: 'Interview in 1 hour: ', beforeMs: HOUR_MS },
];

export interface InterviewSchedule {
  scheduledAt: string;
  round: string;
  companyName: string;
  result: InterviewResult;
}

export interface PlannedReminder {
  title: string;
  remindAt: string;
}

export interface OpenReminder {
  id: string;
  title: string;
  remindAt: string;
}

const remindAtMs = (scheduledAt: string, beforeMs: number) => new Date(scheduledAt).getTime() - beforeMs;

/** Reminders for a pending interview, skipping any whose time has already passed. */
export function planReminders(interview: InterviewSchedule, now: Date = new Date()): PlannedReminder[] {
  if (interview.result !== 'pending') return [];
  return OFFSETS.map(({ prefix, beforeMs }) => ({
    title: `${prefix}${interview.companyName} — ${interview.round}`.slice(0, MAX_TITLE_LENGTH),
    remindAt: new Date(remindAtMs(interview.scheduledAt, beforeMs)).toISOString(),
  })).filter((reminder) => new Date(reminder.remindAt) > now);
}


export function planReminderChanges(
  before: InterviewSchedule,
  after: InterviewSchedule,
  open: OpenReminder[],
  now: Date = new Date(),
): { removeIds: string[]; add: PlannedReminder[] } {

  const automatic = open.filter((reminder) =>
    OFFSETS.some(
      ({ prefix, beforeMs }) =>
        reminder.title.startsWith(prefix) && new Date(reminder.remindAt).getTime() === remindAtMs(before.scheduledAt, beforeMs),
    ),
  );
  const rescheduled = new Date(before.scheduledAt).getTime() !== new Date(after.scheduledAt).getTime();
  const reopened = before.result !== 'pending' && after.result === 'pending';
  const planned = planReminders(after, now);

  if (rescheduled || reopened || after.result !== 'pending') {
    return { removeIds: automatic.map((r) => r.id), add: planned };
  }

  const replaced = automatic.filter((r) => planned.some((p) => new Date(p.remindAt).getTime() === new Date(r.remindAt).getTime()));
  return {
    removeIds: replaced.map((r) => r.id),
    add: planned.filter((p) => replaced.some((r) => new Date(r.remindAt).getTime() === new Date(p.remindAt).getTime())),
  };
}
