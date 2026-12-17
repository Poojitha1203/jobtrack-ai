export class EmailSendError extends Error {
  constructor(
    message: string,
    /** True for rate limits and server errors, which are worth trying again later. */
    readonly retryable: boolean,
  ) {
    super(message);
    this.name = 'EmailSendError';
  }
}

export async function sendEmail(
  apiKey: string,
  email: { from: string; to: string; subject: string; text: string; html: string },
): Promise<void> {
  let response: Response;
  try {
    response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(email),
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    throw new EmailSendError('Could not reach Resend', true);
  }
  if (response.ok) return;
  const body = (await response.json().catch(() => null)) as { message?: string } | null;
  throw new EmailSendError(
    `Resend rejected the email (${response.status}): ${body?.message ?? response.statusText}`,
    response.status === 429 || response.status >= 500,
  );
}
