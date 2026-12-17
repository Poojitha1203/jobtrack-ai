import { Router } from 'express';
import { sendDueReminderEmails } from '../services/reminderEmails.service.js';

// Mounted behind requireCronSecret: called by the Supabase scheduler, not by users.
const router = Router();

router.post('/reminder-emails', async (_req, res) => {
  res.json(await sendDueReminderEmails());
});

export default router;
