export interface VerifiedStripeSession {
  ok: true;
  sessionId: string;
  customerEmail: string | null;
  amountTotal: number | null;
  currency: string | null;
  createdAt: number | null;
}

export interface FailedStripeSession {
  ok: false;
  reason: 'missing_session' | 'invalid_format' | 'not_configured' | 'not_paid' | 'wrong_product' | 'stripe_error';
  message: string;
}

export type StripeVerificationResult = VerifiedStripeSession | FailedStripeSession;

const SESSION_ID_RE = /^cs_(live|test)_[A-Za-z0-9]+$/;

async function getRuntimeEnv(name: string): Promise<string | undefined> {
  if (process.env[name]) return process.env[name];
  try {
    const mod = await import('@opennextjs/cloudflare');
    const ctx = await mod.getCloudflareContext({ async: true });
    const env = ctx?.env as Record<string, unknown> | undefined;
    const val = env?.[name];
    return typeof val === 'string' && val.length > 0 ? val : undefined;
  } catch {
    return undefined;
  }
}

export async function verifyStripeCheckoutSession(sessionId: string | null | undefined): Promise<StripeVerificationResult> {
  if (!sessionId || typeof sessionId !== 'string') {
    return {
      ok: false,
      reason: 'missing_session',
      message: 'No Stripe checkout session ID was provided in the URL.',
    };
  }

  const trimmed = sessionId.trim();
  if (!SESSION_ID_RE.test(trimmed)) {
    return {
      ok: false,
      reason: 'invalid_format',
      message: 'The checkout session ID format is invalid.',
    };
  }

  const secretKey = await getRuntimeEnv('STRIPE_SECRET_KEY');
  if (!secretKey) {
    return {
      ok: false,
      reason: 'not_configured',
      message: 'Server download verification is not configured yet. Please contact support with your Stripe receipt email.',
    };
  }

  try {
    const res = await fetch(
      `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(trimmed)}`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${secretKey}`,
        },
        cache: 'no-store',
      },
    );

    if (!res.ok) {
      return {
        ok: false,
        reason: 'stripe_error',
        message: 'Could not verify this checkout session with Stripe. Check the link from your checkout redirect or contact support.',
      };
    }

    const data = (await res.json()) as {
      id?: string;
      payment_status?: string;
      status?: string;
      payment_link?: string | null;
      amount_total?: number | null;
      currency?: string | null;
      created?: number | null;
      customer_details?: { email?: string | null } | null;
      customer_email?: string | null;
    };

    const expectedPaymentLinkId =
      (await getRuntimeEnv('STRIPE_KIT_PAYMENT_LINK_ID')) || 'plink_1UibyIGyZFspLS1SgCZjnUno';
    // Only enforce payment_link match when the session came from a live Payment Link
    // (or when explicitly configured via env for test-mode validation).
    if (expectedPaymentLinkId && data.payment_link && data.payment_link !== expectedPaymentLinkId) {
      return {
        ok: false,
        reason: 'wrong_product',
        message: 'This Stripe checkout session does not match the Terminal Navigation Starter Kit.',
      };
    }

    const isPaidOrFreePromo =
      data.payment_status === 'paid' ||
      (data.status === 'complete' && data.payment_status === 'no_payment_required');

    if (!isPaidOrFreePromo) {
      return {
        ok: false,
        reason: 'not_paid',
        message: 'Payment for this session is not marked as paid yet. Refresh in a few seconds if you just completed checkout.',
      };
    }

    return {
      ok: true,
      sessionId: data.id || trimmed,
      customerEmail: data.customer_details?.email || data.customer_email || null,
      amountTotal: typeof data.amount_total === 'number' ? data.amount_total : null,
      currency: data.currency || null,
      createdAt: typeof data.created === 'number' ? data.created : null,
    };
  } catch {
    return {
      ok: false,
      reason: 'stripe_error',
      message: 'Temporary error reaching Stripe verification. Please retry in a moment.',
    };
  }
}
