import { z } from 'zod';

// Central place to read and VALIDATE environment variables.
// If something required is missing, the server stops at startup with a clear message
// instead of failing later with a confusing error.

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(4000),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  CLIENT_URL: z.string().default('http://localhost:5173'),

  SUPABASE_URL: z.url('SUPABASE_URL must be a URL like https://xxxx.supabase.co'),
  // Publishable key: low-privilege, Row Level Security applies. Used to act AS the signed-in user.
  SUPABASE_PUBLISHABLE_KEY: z.string('is required (starts with sb_publishable_)'),
  // Secret key: bypasses RLS. Only needed from Phase 10 (payments) and Phase 11 (admin).
  SUPABASE_SECRET_KEY: z
    .string()
    .min(1)
    .refine((key) => !key.startsWith('sb_publishable_'), 'is a PUBLISHABLE key — use a SECRET key (starts with sb_secret_)')
    .optional(),
  // Razorpay TEST mode only — live keys (rzp_live_…) are rejected so no real payment can ever be taken.
  RAZORPAY_KEY_ID: z.string().regex(/^rzp_test_/, 'must be a TEST key (starts with rzp_test_)').optional(),
  RAZORPAY_KEY_SECRET: z.string().min(1).optional(),
  // Reminder emails: the scheduler sends CRON_SECRET; Resend delivers the email.
  CRON_SECRET: z.string().min(32, 'must be at least 32 characters').optional(),
  RESEND_API_KEY: z.string().min(1).optional(),
  EMAIL_FROM: z.string().default('JobTrack AI <onboarding@resend.dev>'),
});

// Treat empty values (e.g. `SUPABASE_SECRET_KEY=`) as "not set".
const rawEnv = Object.fromEntries(Object.entries(process.env).filter(([, value]) => value !== ''));

const parsed = envSchema.safeParse(rawEnv);

if (!parsed.success) {
  console.error('\n❌ Invalid or missing server environment variables:');
  for (const issue of parsed.error.issues) {
    console.error(`   • ${issue.path.join('.')}: ${issue.message}`);
  }
  console.error('\n   Copy server/.env.example to server/.env and fill in the values.\n');
  process.exit(1);
}

const values = parsed.data;

const parseOrigins = (value: string): string[] =>
  value
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

export const env = {
  port: values.PORT,
  nodeEnv: values.NODE_ENV,
  clientOrigins: parseOrigins(values.CLIENT_URL),
  supabaseUrl: values.SUPABASE_URL,
  supabasePublishableKey: values.SUPABASE_PUBLISHABLE_KEY,
  supabaseSecretKey: values.SUPABASE_SECRET_KEY,
  razorpayKeyId: values.RAZORPAY_KEY_ID,
  razorpayKeySecret: values.RAZORPAY_KEY_SECRET,
  cronSecret: values.CRON_SECRET,
  resendApiKey: values.RESEND_API_KEY,
  emailFrom: values.EMAIL_FROM,
};

/** Payments work only when the test keys and the Supabase secret key (to write billing rows) are set. */
export const paymentsEnabled = Boolean(env.razorpayKeyId && env.razorpayKeySecret && env.supabaseSecretKey);

export type NodeEnv = typeof env.nodeEnv;

export const isProduction = env.nodeEnv === 'production';
