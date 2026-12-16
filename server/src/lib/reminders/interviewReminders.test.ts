import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { planReminderChanges, planReminders, type InterviewSchedule } from './interviewReminders.js';

const NOW = new Date('2026-12-16T09:00:00.000Z');
const interview: InterviewSchedule = {
  scheduledAt: '2026-12-18T09:30:00+00:00',
  round: 'Technical round 1',
  companyName: 'Infosys',
  result: 'pending',
};
const DAY = { id: 'day', title: 'Interview in 1 day: Infosys — Technical round 1', remindAt: '2026-12-17T09:30:00+00:00' };
const HOUR = { id: 'hour', title: 'Interview in 1 hour: Infosys — Technical round 1', remindAt: '2026-12-18T08:30:00+00:00' };

describe('planReminders', () => {
  it('plans reminders 1 day and 1 hour before', () => {
    assert.deepEqual(planReminders(interview, NOW), [
      { title: DAY.title, remindAt: '2026-12-17T09:30:00.000Z' },
      { title: HOUR.title, remindAt: '2026-12-18T08:30:00.000Z' },
    ]);
  });

  it('skips times that have already passed', () => {
    const at = (scheduledAt: string) => planReminders({ ...interview, scheduledAt }, NOW).length;
    assert.equal(at('2026-12-16T12:00:00Z'), 1);
    assert.equal(at('2026-12-16T09:30:00Z'), 0);
    assert.equal(at('2026-12-10T09:00:00Z'), 0);
  });

  it('plans nothing for a finished or cancelled interview', () => {
    assert.deepEqual(planReminders({ ...interview, result: 'cancelled' }, NOW), []);
  });

  it('keeps titles within the database limit', () => {
    const [first] = planReminders({ ...interview, companyName: 'x'.repeat(150) }, NOW);
    assert.equal(first?.title.length, 150);
  });
});

describe('planReminderChanges', () => {
  it('moves reminders when the interview is rescheduled', () => {
    const after = { ...interview, scheduledAt: '2026-12-20T09:30:00Z' };
    const changes = planReminderChanges(interview, after, [DAY, HOUR], NOW);
    assert.deepEqual(changes.removeIds, ['day', 'hour']);
    assert.deepEqual(changes.add.map((r) => r.remindAt), ['2026-12-19T09:30:00.000Z', '2026-12-20T08:30:00.000Z']);
  });

  it('leaves reminders the user wrote or edited alone', () => {
    const own = { ...DAY, id: 'own', title: 'Revise React hooks' };
    const moved = { ...HOUR, id: 'moved', remindAt: '2026-12-18T07:00:00Z' };
    const after = { ...interview, scheduledAt: '2026-12-20T09:30:00Z' };
    assert.deepEqual(planReminderChanges(interview, after, [own, moved], NOW).removeIds, []);
  });

  it('removes reminders when the interview is cancelled and restores them when reopened', () => {
    const cancelled: InterviewSchedule = { ...interview, result: 'cancelled' };
    assert.deepEqual(planReminderChanges(interview, cancelled, [DAY, HOUR], NOW), { removeIds: ['day', 'hour'], add: [] });
    assert.equal(planReminderChanges(cancelled, interview, [], NOW).add.length, 2);
  });

  it('retitles without recreating a reminder the user deleted', () => {
    const changes = planReminderChanges(interview, { ...interview, round: 'HR round' }, [HOUR], NOW);
    assert.deepEqual(changes.removeIds, ['hour']);
    assert.deepEqual(changes.add.map((r) => r.title), ['Interview in 1 hour: Infosys — HR round']);
  });
});
