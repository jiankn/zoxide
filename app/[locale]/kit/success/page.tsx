import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { verifyStripeCheckoutSession } from '@/lib/kit/stripe';
import { KIT_CONFIG } from '@/lib/kit/config';
import {
  KIT_BUNDLE_BYTES,
  KIT_BUNDLE_FILE_COUNT,
  KIT_BUNDLE_FILENAME,
  KIT_BUNDLE_SHA256,
} from '@/lib/kit/bundle-data.generated';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: `Download ${KIT_CONFIG.name} — zoxide.org`,
  robots: { index: false, follow: false },
};

interface SuccessPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ session_id?: string }>;
}

export default async function KitSuccessPage({ params, searchParams }: SuccessPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const { session_id: sessionId } = await searchParams;
  const result = await verifyStripeCheckoutSession(sessionId);

  return (
    <div className="bg-[var(--background)] py-14">
      <div className="container mx-auto max-w-3xl px-5">
        {result.ok ? (
          <div className="space-y-8 rounded-xl border border-rule bg-paper p-6 md:p-8">
            <div className="space-y-2 border-b border-rule pb-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wide text-[var(--line-zsh)]">
                Payment verified via Stripe
              </p>
              <h1 className="text-2xl font-extrabold text-ink md:text-3xl">
                Your {KIT_CONFIG.name} is ready
              </h1>
              {result.customerEmail && (
                <p className="text-sm text-ink-soft">
                  Receipt email: <span className="font-mono text-ink">{result.customerEmail}</span>
                </p>
              )}
            </div>

            <div className="rounded-lg border border-rule bg-[var(--background)] p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 space-y-1">
                  <p className="font-mono text-sm font-bold text-ink">{KIT_BUNDLE_FILENAME}</p>
                  <p className="font-mono text-xs text-ink-soft">
                    v{KIT_CONFIG.version} · {KIT_BUNDLE_FILE_COUNT} files · {(KIT_BUNDLE_BYTES / 1024).toFixed(1)} KB
                  </p>
                </div>
                <a
                  href={`/api/kit/download/?session_id=${encodeURIComponent(result.sessionId)}`}
                  className="shrink-0 rounded-md bg-ink px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                >
                  Download ZIP →
                </a>
              </div>
              <p className="mt-4 break-all font-mono text-[11px] text-ink-soft">
                SHA-256: {KIT_BUNDLE_SHA256}
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-ink">Quick start after unzipping</h2>
              <pre className="overflow-x-auto rounded-lg bg-[var(--code-bg)] p-4 font-mono text-xs leading-6 text-[var(--code-fg)]">
                <code>{`# macOS (zsh)
bash ./scripts/install-deps-macos.sh --dry-run
bash ./scripts/apply-safe.sh --shell zsh

# Ubuntu / WSL (bash or zsh)
bash ./scripts/install-deps-ubuntu.sh --dry-run
bash ./scripts/apply-safe.sh --shell bash

# Windows 11 (PowerShell 7)
pwsh -File .\\scripts\\install-deps-windows.ps1 -WhatIf
pwsh -File .\\scripts\\apply-safe.ps1`}</code>
              </pre>
            </div>

            <div className="rounded-lg border border-rule bg-[var(--background)] p-4 text-sm leading-6 text-ink-soft">
              <strong className="text-ink">Tip:</strong> Bookmark this page URL to re-download anytime. If you ever lose this link or hit an issue on a listed tested environment, contact me via{' '}
              <Link href={KIT_CONFIG.supportUrl} className="font-semibold text-ink underline">
                zoxide.org/contact
              </Link>{' '}
              with your Stripe receipt email.
            </div>
          </div>
        ) : (
          <div className="space-y-5 rounded-xl border border-rule bg-paper p-6 md:p-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-wide text-[var(--state-caution)]">
              Download verification required
            </p>
            <h1 className="text-2xl font-bold text-ink">
              Could not unlock download automatically
            </h1>
            <p className="text-base leading-7 text-ink-soft">{result.message}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/kit"
                className="rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Back to Starter Kit
              </Link>
              <Link
                href={KIT_CONFIG.supportUrl}
                className="rounded-md border border-rule bg-[var(--background)] px-4 py-2.5 text-sm font-semibold text-ink hover:border-ink"
              >
                Contact Support
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
