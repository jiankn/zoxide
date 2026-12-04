import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import SampleTabs from '@/components/Kit/SampleTabs';
import KitView from '@/components/Kit/KitView';
import KitStickyCheckout from '@/components/Kit/KitStickyCheckout';
import {
  KIT_CONFIG,
  KIT_DIRECTORY_GROUPS,
  KIT_FAQS,
  KIT_REFUND_POLICY,
  KIT_TEST_MATRIX,
} from '@/lib/kit/config';
import {
  KIT_BUNDLE_BYTES,
  KIT_BUNDLE_FILE_COUNT,
  KIT_BUNDLE_FILENAME,
  KIT_BUNDLE_FILES,
  KIT_BUNDLE_SHA256,
} from '@/lib/kit/bundle-manifest.generated';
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
      <KitView />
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
      <section id="kit-hero" className={useCobalt ? cobalt.hero : 'border-b border-rule bg-paper'}>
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
            <p className={useCobalt ? cobalt.lede : 'mt-3 font-semibold text-ink'}>
              Preview folders before you jump, open projects in your editor, and undo the setup if you change your mind.
            </p>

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
                  data-pvuv-event="kit_checkout_click"
                  data-pvuv-placement="kit_hero"
                  className="inline-flex items-center justify-center rounded-md bg-ink px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-blue-800"
                >
                  Get the kit — ${KIT_CONFIG.priceUsd}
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
                <strong className={useCobalt ? undefined : 'font-normal'}>${KIT_CONFIG.priceUsd}</strong> · One-time payment · Instant ZIP download
              </span>
              <a href="#kit-refunds" className="text-sm font-semibold text-blue-700 underline">
                No refunds after download
              </a>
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
                    <span>Recorded in PowerShell 7</span>
                  </figcaption>
                  <picture>
                    <source media="(prefers-reduced-motion: reduce)" srcSet="/kit/zi-powershell-still.webp" />
                    <img
                      src="/kit/zi-powershell.webp"
                      alt="PowerShell: zi filters two project directories, previews src and README.md, and jumps to api-client."
                      width={840}
                      height={326}
                      decoding="async"
                      className={cobalt.terminal}
                    />
                  </picture>
                </figure>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className={useCobalt ? `${cobalt.frame} ${cobalt.kitDetails} space-y-16 pt-12` : 'container mx-auto max-w-5xl space-y-16 px-5 pt-12'}>
        <section id="kit-workflows" className="scroll-mt-24 space-y-5">
          <h2 className="text-2xl font-bold text-ink md:text-3xl">Eight workflows you can put to use</h2>
          <p className="max-w-3xl text-base leading-7 text-ink-soft">
            Bring the prewired modules into your existing shell, choose the workflows you want, and keep a backup of your profile.
          </p>
          <ul className="grid gap-x-8 gap-y-3 border-y border-rule py-4 text-ink sm:grid-cols-2">
            <li>Preview a directory before jumping with <code>zi</code></li>
            <li>Jump to a project and open it in your editor</li>
            <li>Pick a project and switch to its tmux session</li>
            <li>Jump straight to the top of your Git repository</li>
            <li>Keep work and personal directory histories separate</li>
            <li>Try replacing <code>cd</code> with a reversible setup</li>
            <li>Move or merge your zoxide history between machines</li>
            <li>Measure shell startup time before and after changes</li>
          </ul>
        </section>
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
              These two zsh files are included in the archive. Read them here to see how the kit initializes zoxide and adds directory previews.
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

        {/* Pricing and refund policy */}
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
                <span className="font-mono text-xs text-ink-soft">USD one-time</span>
              </div>
              <a href="#kit-refunds" className="mt-2 inline-block text-xs font-semibold text-blue-700 underline">
                No refunds after download
              </a>

              {hasCheckoutUrl ? (
                <a
                  href={checkoutUrl}
                  data-pvuv-event="kit_checkout_click"
                  data-pvuv-placement="kit_price"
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

          <div id="kit-refunds" className="mt-6 scroll-mt-24 rounded-lg border border-rule bg-[var(--background)] p-4 text-sm leading-6 text-ink-soft">
            <p className="font-semibold text-ink">
              Digital download refund policy
            </p>
            <p className="mt-1">
              {KIT_REFUND_POLICY} Review the{' '}
              <a href="#free-samples" className="font-semibold text-ink underline">free sample configurations</a>{' '}
              before buying.
            </p>
            <p className="mt-1">
              If you need to request a refund before downloading, use the{' '}
              <Link href={KIT_CONFIG.supportUrl} className="font-semibold text-ink underline">
                Contact page
              </Link>{' '}
              using the email on your Stripe receipt.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-bold text-ink">Frequently asked questions</h2>
          <div className="divide-y divide-rule rounded-xl border border-rule bg-paper">
            {KIT_FAQS.map((item) => (
              <details key={item.q} id={'id' in item ? item.id : undefined} open={'id' in item || undefined} className="group p-5 open:bg-[var(--background)]">
                <summary className="cursor-pointer text-base font-semibold text-ink">
                  {item.q}
                </summary>
                <p className="mt-2.5 max-w-3xl text-sm leading-6 text-ink-soft">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
      {useCobalt && hasCheckoutUrl && (
        <KitStickyCheckout href={checkoutUrl} price={KIT_CONFIG.priceUsd} />
      )}
    </div>
  );
}
