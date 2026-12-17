-- Email alerts for due reminders. Off by default: each user turns them on in Settings.
alter table public.profiles add column email_reminders boolean not null default false;
grant update (email_reminders) on public.profiles to authenticated;

-- Set when the reminder email was sent, so it is never sent twice.
alter table public.reminders add column email_sent_at timestamptz;

-- Finds due, unsent reminders quickly.
create index reminders_email_due_idx on public.reminders (remind_at)
  where email_sent_at is null and is_completed = false;
