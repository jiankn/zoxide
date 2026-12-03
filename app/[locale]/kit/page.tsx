import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import SampleTabs from '@/components/Kit/SampleTabs';
import {
  KIT_CONFIG,
  KIT_DIRECTORY_GROUPS,
  KIT_FAQS,
  KIT_TEST_MATRIX,
} from '@/lib/kit/config';
import {
  KIT_BUNDLE_BYTES,
  KIT_BUNDLE_FILE_COUNT,
  KIT_BUNDLE_FILENAME,
  KIT_BUNDLE_FILES,
  KIT_BUNDLE_SHA256,
} from '@/lib/kit/bundle-data.generated';
import cobalt from '../cobalt.module.css';

interface KitPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: KitPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';

  return {
    title: `${KIT_CONFIG.name} (v${KIT_CONFIG.version}) — zoxide.org`,
    description:
      'Independent modular dotfiles, fzf preview configs, safe backup/rollback scripts, and 8 daily workflows for zoxide across macOS (zsh), Ubuntu/WSL (bash & zsh), and Windows PowerShell 7.',
    alternates: {
      canonical: 'https://zoxide.org/kit/',
    },
    robots: isEn ? { index: true, follow: true } : { index: false, follow: true },
  };
}

function formatBytes(bytes: number): string {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export default async function KitPage({ params }: KitPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const checkoutUrl = KIT_CONFIG.stripePaymentLink;
  const hasCheckoutUrl = Boolean(checkoutUrl);
  const useCobalt = locale === 'en';

  return (
    <div className={useCobalt ? `${cobalt.kit} pb-20` : 'bg-[var(--background)] pb-20'}>
      {locale !== 'en' && (
        <div className="border-b border-rule bg-paper">
          <div className="container mx-auto max-w-5xl px-5 py-3 text-sm text-ink-soft">
            {locale === 'zh'
              ? '提示：Terminal Navigation Starter Kit v1.0 当前仅提供英文版本（配置文件与脚本全英文注释）。'
              : '注意：Terminal Navigation Starter Kit v1.0 は現在英語版のみ提供しています。'}
          </div>
        </div>
      )}

      {/* Hero */}
      <section className={useCobalt ? cobalt.hero : 'border-b border-rule bg-paper'}>
        <div className={useCobalt ? cobalt.frame : 'container mx-auto max-w-5xl px-5 py-12 md:py-16'}>
          <div className={useCobalt ? cobalt.kitIntro : 'contents'}>
            <div className={useCobalt ? cobalt.kitBadges : 'flex flex-wrap items-center gap-2 font-mono text-xs font-semibold'}>
              <span className="rounded border border-[var(--line-zsh)] px-2.5 py-1 text-[var(--line-zsh)]">
                zsh
              </span>
              <span className="rounded border border-[var(--line-bash)] px-2.5 py-1 text-[var(--line-bash)]">
                bash
              </span>
              <span className="rounded border border-[var(--line-powershell)] px-2.5 py-1 text-[var(--line-powershell)]">
                PowerShell 7
              </span>
              <span className="text-ink-soft">
                · v{KIT_CONFIG.version} · {KIT_BUNDLE_FILE_COUNT} plain-text files ({formatBytes(KIT_BUNDLE_BYTES)} zip)
              </span>
            </div>

            <h1 className={useCobalt ? cobalt.display : 'mt-5 max-w-[24ch] text-3xl font-extrabold leading-tight tracking-tight text-ink md:text-5xl'}>
              {KIT_CONFIG.name}
            </h1>

            <p className={useCobalt ? cobalt.lede : 'mt-4 max-w-2xl text-lg leading-8 text-ink-soft'}>
              Modular, non-destructive shell configs for{' '}
              <code className="rounded bg-[var(--background)] px-1.5 py-0.5 font-mono text-sm text-ink">zoxide</code>,{' '}
              <code className="rounded bg-[var(--background)] px-1.5 py-0.5 font-mono text-sm text-ink">fzf</code>,{' '}
              <code className="rounded bg-[var(--background)] px-1.5 py-0.5 font-mono text-sm text-ink">eza</code>,{' '}
              <code className="rounded bg-[var(--background)] px-1.5 py-0.5 font-mono text-sm text-ink">bat</code>, and{' '}
              <code className="rounded bg-[var(--background)] px-1.5 py-0.5 font-mono text-sm text-ink">fd</code> —
              with timestamped profile backups, one-command rollback, and isolated verification scripts.
            </p>

            <p className={useCobalt ? cobalt.guideNote : 'mt-3 text-sm text-ink-soft'}>
              Independent project by{' '}
              <Link href="/about" className="font-semibold text-ink underline">
                Jacky Jian (zoxide.org)
              </Link>
              . Not affiliated with{' '}
              <a
                href={KIT_CONFIG.githubUpstreamUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                ajeetdsouza/zoxide
              </a>
              . All upstream CLI tools remain free and open source.
            </p>
          </div>

          <div className={useCobalt ? cobalt.kitSpotlight : 'contents'}>
            <div className={useCobalt ? cobalt.kitBuy : 'mt-8 flex flex-wrap items-center gap-4'}>
              {hasCheckoutUrl ? (
                <a
                  href={checkoutUrl}
                  className="inline-flex items-center justify-center rounded-md bg-ink px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-blue-800"
                >
                  Buy v{KIT_CONFIG.version} with Stripe — ${KIT_CONFIG.priceUsd}
                </a>
              ) : (
                <a
                  href="#checkout"
                  className="inline-flex items-center justify-center rounded-md bg-ink px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-blue-800"
                >
                  v{KIT_CONFIG.version} — ${KIT_CONFIG.priceUsd} one-time
                </a>
              )}
              <a
                href="#free-samples"
                className="inline-flex items-center justify-center rounded-md border border-rule bg-[var(--background)] px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                Inspect free sample configs ↓
              </a>
              <span className={useCobalt ? cobalt.kitPrice : 'font-mono text-xs text-ink-soft'}>
                Launch price <strong className={useCobalt ? undefined : 'font-normal'}>${KIT_CONFIG.priceUsd}</strong> (regular ${KIT_CONFIG.standardPriceUsd}) · One-time payment · Instant ZIP download
              </span>
              {useCobalt && (
                <span data-nosnippet="" className={cobalt.purchaseHelp}>
                  <a href="#kit-download-help">Already purchased?</a>
                </span>
              )}
            </div>
            {useCobalt && (
              <div data-nosnippet="" className={cobalt.kitPreview}>
                <figure className={cobalt.previewFrame}>
                  <figcaption className={cobalt.previewCaption}>
                    <span>Directory preview with <code>zi</code></span>
                    <span>Illustrative session</span>
                  </figcaption>
                  <div className={cobalt.terminal}>
                    <div className={cobalt.terminalHeader}>
                      <span className={cobalt.terminalLights} aria-hidden="true"><i /><i /><i /></span>
                      <span>zsh · ~/work</span>
                    </div>
                    <div className={cobalt.terminalBody}>
                      <code>~/work <span className={cobalt.terminalAccent}>$</span> zi</code>
                      <div className={cobalt.terminalPanes}>
                        <div>
                          <span>Filter</span>
                          <code>› api</code>
                          <code className={cobalt.terminalSelected}>› api-gateway</code>
                          <code>  api-client</code>
                        </div>
                        <div>
                          <span>Directory tree</span>
                          <code>api-gateway/</code>
                          <code>├─ src/</code>
                          <code>└─ README.md</code>
                        </div>
                      </div>
                      <code className={cobalt.terminalAccent}>↳ ~/work/api-gateway</code>
                    </div>
                  </div>
                </figure>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className={useCobalt ? `${cobalt.frame} ${cobalt.kitDetails} space-y-16 pt-12` : 'container mx-auto max-w-5xl space-y-16 px-5 pt-12'}>
        {/* Free Sample Configs */}
        <section id="free-samples" className="scroll-mt-24 space-y-4">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-wide text-[var(--line-zsh)]">
              Inspect Before You Buy
            </p>
            <h2 className="text-2xl font-bold text-ink md:text-3xl">
              Two complete sample files from the kit (free to copy)
            </h2>
            <p className="max-w-3xl text-base leading-7 text-ink-soft">
              Because digital source files cannot be refunded once downloaded, read the actual code first. Both files below are included verbatim in the archive — paste them into your zsh setup right now to judge the style and quality.
            </p>
          </div>
          <SampleTabs />
        </section>

        {/* What's Inside */}
        <section id="whats-inside" className="scroll-mt-24 space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-ink md:text-3xl">
              What is inside <span className="font-mono text-xl">{KIT_BUNDLE_FILENAME}</span>
            </h2>
            <p className="max-w-3xl text-base leading-7 text-ink-soft">
              Every module is plain text with zero external runtime dependencies. Nothing overwrites your existing{' '}
              <code className="font-mono text-sm text-ink">.zshrc</code>,{' '}
              <code className="font-mono text-sm text-ink">.bashrc</code>, or{' '}
              <code className="font-mono text-sm text-ink">$PROFILE</code> —{' '}
              <code className="font-mono text-sm text-ink">apply-safe</code> creates a timestamped backup and appends a single commented loader block.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {KIT_DIRECTORY_GROUPS.map((group) => (
              <div
                key={group.folder}
                className="rounded-xl border border-rule bg-paper p-5"
                style={{ borderLeftWidth: '5px', borderLeftColor: group.accent }}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-mono text-base font-bold text-ink">{group.folder}</h3>
                  <span className="font-mono text-xs text-ink-soft">{group.tag}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{group.description}</p>
              </div>
            ))}
          </div>

          <details className="rounded-xl border border-rule bg-paper p-5">
            <summary className="cursor-pointer font-mono text-sm font-semibold text-ink">
              View complete file list ({KIT_BUNDLE_FILE_COUNT} files · {formatBytes(KIT_BUNDLE_BYTES)} · SHA-256: {KIT_BUNDLE_SHA256.slice(0, 16)}…)
            </summary>
            <pre className="mt-4 overflow-x-auto rounded-lg bg-[var(--code-bg)] p-4 font-mono text-xs leading-6 text-[var(--code-fg)]">
              <code>{KIT_BUNDLE_FILES.join('\n')}</code>
            </pre>
          </details>
        </section>

        {/* Tested Environments Receipt */}
        <section id="tested-scope" className="scroll-mt-24 space-y-5">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-ink md:text-3xl">
              Tested scope and honest limits
            </h2>
            <p className="max-w-3xl text-base leading-7 text-ink-soft">
              Following the same verification standard as zoxide.org tutorials, we separate archived baseline runtime evidence from environments not yet tested in v1.0.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-rule bg-paper">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-rule bg-[var(--background)] font-mono text-xs uppercase text-ink-soft">
                  <th className="px-4 py-3">Platform</th>
                  <th className="px-4 py-3">Shell</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Evidence &amp; notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {KIT_TEST_MATRIX.map((row) => (
                  <tr key={row.platform} className="align-top">
                    <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-ink">
                      {row.platform}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-semibold" style={{ color: row.shellColor }}>
                      {row.shell}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <span
                        className={`inline-block rounded px-2 py-0.5 font-mono text-xs font-semibold ${
                          row.status === 'tested'
                            ? 'bg-emerald-50 text-[var(--line-zsh)]'
                            : 'bg-slate-100 text-[var(--state-untested)]'
                        }`}
                      >
                        {row.statusLabel}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 leading-6 text-ink-soft">
                      {row.evidence}{' '}
                      {row.evidenceHref && (
                        <a
                          href={row.evidenceHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs font-semibold text-ink underline"
                        >
                          [raw json]
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Good Fit / Not For */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-rule bg-paper p-6">
            <h2 className="text-lg font-bold text-ink">Good fit if you…</h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-6 text-ink-soft">
              <li>• Just installed zoxide and want fzf previews, editor/tmux jumps, and modern CLI fallbacks wired cleanly in 5 minutes.</li>
              <li>• Work across macOS, Ubuntu/WSL, or Windows PowerShell 7 and want consistent commands without rewriting scripts per OS.</li>
              <li>• Want safe, reversible profile changes with automatic backups instead of cloning a stranger&apos;s entire dotfiles repo.</li>
            </ul>
          </div>
          <div className="rounded-xl border border-rule bg-paper p-6">
            <h2 className="text-lg font-bold text-ink">Skip this if you…</h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-6 text-ink-soft">
              <li>• Only need basic <code className="font-mono text-ink">z</code> installation — all free zoxide.org guides already cover that completely.</li>
              <li>• Already maintain a mature custom dotfiles setup you enjoy tuning by hand.</li>
              <li>• Primarily rely on <code className="font-mono text-ink">fish</code>, <code className="font-mono text-ink">nushell</code>, NixOS, or legacy Windows PowerShell 5.1 (not tested in v1.0).</li>
            </ul>
          </div>
        </section>

        {/* Pricing + Strict No-Refund Policy */}
        <section id="checkout" className="scroll-mt-24 rounded-xl border border-rule bg-paper p-6 md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="max-w-xl space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-wide text-[var(--line-zsh)]">
                One-Time Purchase · No Subscription
              </p>
              <h2 className="text-2xl font-bold text-ink">
                {KIT_CONFIG.name} — v{KIT_CONFIG.version}
              </h2>
              <ul className="space-y-1.5 text-sm leading-6 text-ink-soft">
                <li>• {KIT_BUNDLE_FILE_COUNT} modular config files, workflow guides, and safe install/rollback/verify scripts</li>
                <li>• Instant verified ZIP download right after Stripe checkout</li>
                <li>• Includes all v1.x maintenance fixes for listed tested environments</li>
              </ul>
            </div>

            <div className="shrink-0 rounded-lg border border-rule bg-[var(--background)] p-5 md:w-72">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-ink">${KIT_CONFIG.priceUsd}</span>
                <span className="font-mono text-xs text-ink-soft line-through">
                  ${KIT_CONFIG.standardPriceUsd}
                </span>
                <span className="font-mono text-xs text-ink-soft">USD one-time</span>
              </div>

              {hasCheckoutUrl ? (
                <a
                  href={checkoutUrl}
                  className="mt-4 block w-full rounded-md bg-ink px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                >
                  Buy with Stripe (${KIT_CONFIG.priceUsd}) →
                </a>
              ) : (
                <div className="mt-4 rounded-md border border-rule bg-paper px-4 py-3 text-center font-mono text-xs text-ink-soft">
                  Stripe checkout link is being finalized. Check back shortly.
                </div>
              )}

              <p className="mt-3 text-center font-mono text-[11px] text-ink-soft">
                Cards, Apple Pay &amp; Link via Stripe
              </p>
            </div>
          </div>

          {/* Explicit No-Refund Notice */}
          <div className="mt-6 rounded-lg border border-rule border-l-4 border-l-[var(--state-caution)] bg-[var(--background)] p-4 text-sm leading-6 text-ink-soft">
            <p className="font-semibold text-ink">
              Digital download — all sales are final (no refunds).
            </p>
            <p className="mt-1">
              Because you receive immediate access to all unencrypted configuration files and scripts, refunds are not offered. Please review the full file list, tested environments, and both free sample scripts above before purchasing. If a script fails on one of the listed tested environments, send your{' '}
              <code className="font-mono text-xs text-ink">verify-kit</code> output via the{' '}
              <Link href={KIT_CONFIG.supportUrl} className="font-semibold text-ink underline">
                Contact page
              </Link>{' '}
              and I will fix it.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-bold text-ink">Frequently asked questions</h2>
          <div className="divide-y divide-rule rounded-xl border border-rule bg-paper">
            {KIT_FAQS.map((item) => (
              <details key={item.q} className="group p-5 open:bg-[var(--background)]">
                <summary className="cursor-pointer text-base font-semibold text-ink">
                  {item.q}
                </summary>
                <p id={useCobalt && 'id' in item ? item.id : undefined} className="mt-2.5 max-w-3xl text-sm leading-6 text-ink-soft">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
